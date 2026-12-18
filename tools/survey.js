import {roads,legs,road,parcel} from "../circuit.js"
import {bank} from "../waters.js"
import {districts} from "../cantons.js"
import {writeFileSync} from "node:fs"
let s="# W02 · Approach survey (partial)\n\nPlan view, north up. Existing authoring offsets precede life.js relocation. One cell per metre. C is the desk, R is within 2.5 m of a road centreline, ~ is bank clearance below 0.8. Dots need collision, grade and foliage checks. Never infer a working waterwheel from a district name.\n"
for(const i of [0,4,5]){
 const [town,x,z]=roads[i]
 const [, ,dx,dz]=legs[i].at(-1)
 let distance=Infinity
 for(let n=0;n<65536;n++){
  const [a,b]=parcel(n)
  distance=Math.min(distance,Math.hypot(a-x,b-z))
 }
 s+="\n## "+town+"\n\nDesk ("+x+", "+z+"). Final direction X "+dx.toFixed(3)+", Z "+dz.toFixed(3)+". Closest new parcel centre "+distance.toFixed(1)+" m. Check legacy plots separately. Planned footprints (type, X, Z, yaw) "+districts[i][6].split(";").join(" / ")+".\n\n```text\n"
 for(let v=-12;v<=12;v++){
  for(let u=-12;u<=12;u++){
   s+=!u&&!v?"C":bank(x+u,z+v)<.8?"~":road(x+u,z+v)<2.5?"R":"."
  }
  s+="\n"
 }
 s+="```\n"
}
writeFileSync("docs/life/SURVEY.md",s)
