import {strict as assert} from "node:assert"
import {execFileSync} from "node:child_process"
import {readFileSync,writeFileSync} from "node:fs"
import {posix} from "node:path"
import * as c from "../circuit.js"
import {districts} from "../cantons.js"
import {woods} from "../timber.js"

const git=(...args)=>execFileSync("git",args,{encoding:"utf8"}).trim()
const files=git("ls-files").split("\n").filter(f=>!f.includes("/") || /^(land|geometry|checks)\//.test(f)).filter(f=>!["HANDOFF.md","README.md","JOBS.md","ROADMAP.md"].includes(f))
const read=f=>readFileSync(f,"utf8")
function save(f,s){
  if(process.argv.includes("--write"))writeFileSync(f,s)
  else assert(read(f)===s,f+" needs regeneration")
}
const table=(head,rows)=>[head,head.map(()=>"---"),...rows].map(r=>"| "+r.join(" | ")+" |").join("\n")+"\n"
const link=f=>"["+f+"](../"+f+")"
const unique=a=>[...new Set(a)].sort()
const src=Object.fromEntries(files.map(f=>[f,read(f)]))
const js=files.filter(f=>f.endsWith(".js"))
const parser=new Bun.Transpiler({loader:"js"})
const assets=new Map(),uses={}
for(const f of files){
 const s=src[f]
 assert(!/\b(?:s[ab]k_|ghp_|github_pat_)[\w-]{15,}|BEGIN .*PRIVATE KEY/.test(s),f)
 if(f.endsWith(".js")){
   parser.transformSync(s)
   const {imports,exports}=parser.scan(s)
   const deps=unique(imports.map(x=>x.path).filter(x=>x.startsWith(".")).map(x=>posix.join(posix.dirname(f),x)))
   for(const d of deps)assert(files.includes(d),f+" -> "+d)
   uses[f]=[exports,deps]
 }
 if(/\.ya?ml$/.test(f))Bun.YAML.parse(s)
 if(/\.(js|ya?ml)$/.test(f))for(const path of s.match(/cdn\/[\w./-]+/g)||[]){
   if(!assets.has(path))assets.set(path,new Set())
   assets.get(path).add(f)
 }
}
const arch=JSON.parse(src["architecture.txt"])
save("docs/INDEX.md","# Source atlas\n\n"+files.length+" tracked game and evidence files. "+js.length+" scripts. Only static relative imports are shown. Spawn also discovers components by name and YAML. An empty row does not establish dead code.\n\n"+table(["Path","Exports","Local imports"],files.map(f=>[link(f),uses[f]?.[0].join(", ")||"—",uses[f]?.[1].map(link).join(", ")||"—"]))+"\n## Engine inventory from architecture spec "+arch.basedOnSpecVersion+"\n\n"+["roots","ownership","shared","behaviorFamilies","flows","migrationNotes","probableOrphans"].map(k=>"### "+k+"\n\n"+arch[k].map(v=>"- "+v).join("\n")).join("\n\n")+"\n")
save("docs/ASSETS.md","# Hosted art and sound\n\n"+assets.size+" literal CDN references in game and check scripts and YAML. These are paths, not redistributed files. Dynamic names and underlying PBR layers need separate runtime checks. Record maker, license, permitted uses and replacement before external distribution.\n\n"+table(["Reference","Used by"],[...assets].sort().map(([a,s])=>[a,[...s].map(link).join(", ")])))
const ids=Array.from({length:24},(_,i)=>i)
assert.deepEqual([...c.order].sort((a,b)=>a-b),ids)
for(const a of [c.roads,c.rank,c.clerks,districts])assert.equal(a.length,24)
assert.equal(new Set(c.hubs).size,12)
assert.equal(c.vendors.length,12)
assert.deepEqual(c.lengths.map((_,i)=>ids.filter(j=>c.band(j)===i).length),[3,8,5,8])
const plots=new Set()
for(let i=0;i<65536;i++){
 const p=c.parcel(i)
 assert(p.every(Number.isFinite))
 assert.equal(c.ward(...p),Math.floor(i/64))
 plots.add(p.join(","))
}
assert.equal(plots.size,65536)
const rows=c.order.map(i=>{
 const [town,x,z,rate,act,detail]=c.roads[i],h=c.hubs.indexOf(i)
 assert(detail?.trim(),town+" request")
 for(let n=1;n<=4;n++)assert.equal(c.fare(i,n),rate*n+c.bonus(i))
 assert(c.band(i)===0?c.fare(i)===rate:c.fare(i)>=Math.ceil(4+.068*c.miles[i]))
 return [i,town,c.clerks[i],h<0?"—":c.vendors[h],districts[i][0],districts[i][1],act,detail,x+", "+z,c.lengths[c.band(i)],c.miles[i],[0,3,18,75][c.rank[i]],rate,c.bonus(i),c.fare(i)]
})
assert.equal(c.fare(0,4),36)
save("docs/ROADS.md","# The 24 desks\n\nIn menu order. ID is the saved index. Coordinates are X and Z. Metres are nominal one-way road lengths, excluding the field walk. Gates count marked burials. Rate applies per person, trip money once per delivery. One is their sum. For live signed work check the locked quote.\n\n"+table(["ID","Desk","Clerk","Merchant","Trade","Approach","Preparation","Wish","Position","Band","m","Gate","Rate","Trip","One"],rows)+"\n## Fuel by species\n\n"+table(["Wood","Character","Seconds","Strikes"],woods.map(w=>w.slice(0,4))))
console.log(files.length,"files,",js.length,"scripts,",assets.size,"CDN paths, 24 roads, 96 fare checks,",plots.size,"unique parcels")
const state=[]
for(const [file,key] of [["timber.js","timberFields"],["simples.js","fields"],["register.js","account"],["keeper.js","schema"]]){
 const body=src[file].split("export const "+key+"={")[1].split("}")[0]
 for(const item of body.split(",")){
   if(!item.trim()||item.trim().startsWith("..."))continue
   const m=item.trim().match(/^(\w+)\s*:\s*['"]([^'"]+)['"]$/)
   assert(m,item)
   const [,field,type]=m
   state.push([field,type,link(file),js.filter(f=>f!==file&&src[f].includes("."+field)).map(link).join(", ")||"—"])
 }
}
assert.equal(new Set(state.map(s=>s[0])).size,state.length)
save("docs/STATE.md","# Keeper schema\n\n"+state.length+" declared fields including input bindings. Candidates are text matches for a dotted name, so they can include prefixes and unrelated objects. Check the owning code before migration. Schema membership alone does not prove durability across sessions.\n\n"+table(["Field","Type","Declaration","Other possible users"],state))
// Check the dated Q11 runs separately from the earlier ledger.
const journeyRows=read("docs/COVERAGE.md").split("## Q11 · full journeys")[1]
 .split("\n").filter(line=>/^\|\s*\d+\s*\|/.test(line)).map(line=>line.split("|").slice(1,-1).map(field=>field.trim()))
assert.deepEqual(journeyRows.map(r=>Number(r[0])).sort((a,b)=>a-b),ids)
for(const [id,desk,journey,burial,weather,coins,goods,record] of journeyRows){
 const i=Number(id)
 assert.equal(desk.split(" · ")[0],c.clerks[i])
 assert.equal(Number(coins),c.fare(i))
 assert.equal(goods,"2 "+["axle","iron","silk","gold"][c.rank[i]])
 assert(Number(record)>0&&weather)
 const times=(journey+"/"+burial).split("/").filter(x=>x!=="–").map(Number)
 assert(times.length>=10&&times.every((n,j)=>n>0&&(!j||n>=times[j-1])),desk)
}
console.log("Q11: 24 distinct journey IDs, clerks, fares, goods and timelines checked")
const tracked=new Set(git("ls-files").split("\n"))
for(const f of tracked){
 if(!f.endsWith(".md")||files.includes(f))continue
 const body=read(f)
 for(const [,url] of body.matchAll(/\]\(([^)]+)\)/g)){
   if(!url.startsWith("https://"))assert(tracked.has(posix.join(posix.dirname(f),url)),f+" -> "+url)
 }
}
for(const [file,prefix,count] of [["JOBS.md","Q",19],["JOBS.md","S",19],["docs/IDEAS.md","N",6],["docs/life/WORK.md","W",32],["docs/life/WORK.md","P",24],["docs/life/PLACES.md","D",24]]){
 const ids=read(file).split("\n").filter(l=>l.startsWith("| "+prefix)&&/\d/.test(l[3])).map(l=>l.slice(2,5)).sort()
 assert.deepEqual(ids,Array.from({length:count},(_,i)=>prefix+String(i+(prefix==="D"?0:1)).padStart(2,"0")))
}
for(const row of rows)assert(read("docs/COVERAGE.md").includes("| "+row.slice(0,3).join(" | ")+" |"))
console.log("Local documentation links, 124 work IDs and coverage rows checked")
for(const [i,[town]] of c.roads.entries()){
 const label="| D"+String(i).padStart(2,"0")+" · "
 const line=read("docs/life/PLACES.md").split("\n").find(l=>l.startsWith(label))
 assert(line.includes(town.replace(" · "," ")+" · "+c.clerks[i]+" |"),line)
}
await import("./atlas.js")
