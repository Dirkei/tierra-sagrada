// Run with Bun from private repository root. No runtime dependency.
import {roads,legs,order,fork} from "../circuit.js"
import {readFileSync,writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const sample=JSON.parse(JSON.parse(readFileSync("docs/life/sample.txt","utf8").trim().slice(12)))
assert.deepEqual(sample.map(r=>r[0]),roads.map((_,i)=>i))
const x=a=>Math.round(475+a*.248),y=b=>Math.round(408+b*.248)
const parts=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1360 940" font-family="Georgia, serif" fill="#292d28"><rect width="1360" height="940" fill="#f6f0df"/>']
function txt(a,b,t,size=15,c="#292d28",align="start"){
 parts.push('<text x="'+a+'" y="'+b+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+align+'">'+t+'</text>')
}
txt(38,41,"Tierra Sagrada   /   Roads and settlement activity",28)
txt(38,67,"North up   ·   X east, Z south   ·   dots show a staged sample of nearby people in life.js",16)
for(let a=-1500;a<=1500;a+=500){
 parts.push('<path d="M'+x(a)+' 76V805 M60 '+y(a)+'H894" stroke="#e2d9c2" fill="none"/>')
}
for(let i of order){
 let pts=[[0,0],[0,37],fork(i),...legs[i].map(([a,b,u,v,d])=>[a+u*d,b+v*d])]
 parts.push('<polyline points="'+pts.map(([a,b])=>x(a)+','+y(b)).join(" ")+'" fill="none" stroke="#987c55" stroke-width="2"/>')
}
function dot(a,b,i,r=12){
 let n=sample[i][2],color=n===0?"#766f61":n<3?"#497064":n<6?"#23453c":"#853827"
 parts.push('<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+color+'" stroke="#fffbed" stroke-width="1.4"/>')
 txt(a,b+4,i,13,"white","middle")
}
for(let i of order){
 let [name,a,b]=roads[i],X=x(a),Y=y(b)
 let [dx,dy]=({0:[26,-5],4:[-19,-6],5:[11,18]})[i]||[0,0]
 if(dx)parts.push('<path d="M'+X+' '+Y+'l'+dx+' '+dy+'" stroke="#292d28"/>')
 dot(X+dx,Y+dy,i)
}
txt(475,407,"✦",20,"#853827","middle")
txt(492,394,"Parish",14)
txt(925,69,"ID     DESK",14)
txt(1315,69,"PEOPLE",14,"#292d28","end")
order.forEach((i,j)=>{let b=98+30*j;dot(937,b,i,11);txt(962,b+5,roads[i][0],17);txt(1315,b+5,sample[i][2],17,"#292d28","end")})
parts.push('<path d="M60 838h124" stroke="#292d28" stroke-width="4"/>')
txt(192,843,"500 m")
txt(38,879,"Routes follow actual legs. Three labels near the parish are offset. Each sample uses a 22 m radius after 0.86 seconds.",17)
txt(38,906,"Clerks and merchants are excluded from the people count. Grey markers indicate zero matching actors in this sample.",15)
parts.push('</svg>')
let f="docs/life/network.svg",value=parts.join("\n")+"\n"
if(process.argv.includes("--write"))writeFileSync(f,value)
else assert.equal(readFileSync(f,"utf8"),value)
console.log(sample.reduce((a,r)=>a+r[2],0),"actor observations")
