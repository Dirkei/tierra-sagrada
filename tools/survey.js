import {roads,legs,road,parcel} from "../circuit.js"
import {bank} from "../waters.js"
import {districts} from "../cantons.js"
import {writeFileSync} from "node:fs"
let s="# W02 Â· Approach survey\n\n[In-game measurements and limits](COURTS.md). Plan view, north up. Existing authoring offsets precede life.js relocation. One cell per metre. C is the desk, R is within 2.5 m of a road centreline, ~ is bank clearance below 0.8. Dots need collision, grade and foliage checks. Never infer a working waterwheel from a district name.\n"
for(const i of [0,4,5]){
 const [town,x,z]=roads[i]
 const [, ,dx,dz]=legs[i].at(-1)
 let distance=Infinity,legacy=Infinity
 // register.plot before the parcel migration, including the first four graves.
 const approaches=[]
 for(const [id,path] of legs.entries())for(const [a,b,u,v,length] of path){
  const dx=x-a,dz=z-b,t=Math.max(0,Math.min(length,dx*u+dz*v))
  const gap=Math.hypot(dx-t*u,dz-t*v)
  if(gap<=12)approaches.push(roads[id][0]+" ("+gap.toFixed(1)+" m)")
 }
 for(let n=0;n<65536;n++){
  const [lx,lz]=n<4?[14+4*(n%2),n<2?-1.99:1.02]:[12+Math.floor(n/8)*3.26,39+n%8*1.9]
  legacy=Math.min(legacy,Math.hypot(lx-x,lz-z))
  const [a,b]=parcel(n)
  distance=Math.min(distance,Math.hypot(a-x,b-z))
 }
 s+="\n## "+town+"\n\nDesk ("+x+", "+z+"). Final direction X "+dx.toFixed(3)+", Z "+dz.toFixed(3)+". Closest new parcel centre "+distance.toFixed(1)+" m. Closest legacy centre "+legacy.toFixed(1)+" m. Road segments within 12 m and nearest distances — "+approaches.join(", ")+". Planned footprints (type, X, Z, yaw) "+districts[i][6].split(";").join(" / ")+".\n\n```text\n"
 for(let v=-12;v<=12;v++){
  for(let u=-12;u<=12;u++){
   s+=!u&&!v?"C":bank(x+u,z+v)<.8?"~":road(x+u,z+v)<2.5?"R":"."
  }
  s+="\n"
 }
 s+="```\n"
}
writeFileSync("docs/life/SURVEY.md",s)
