import assert from "node:assert/strict"
import {yards,workBounds,yardEdge} from "../cantons.js"
import {roads,road} from "../circuit.js"
import {bank} from "../waters.js"
import {footing} from "../footing.js"

// Use the real keeper solver against the authored pieces. Spawn preview
// covers live scenery, worker motion, wheel positions and the mill bank.
let objects=[]
globalThis.near=(_,radius,...names)=>objects.filter(o=>names.every(k=>k in o))
function clear(x,z){
 const t={at:{x,z}}
 footing(t,x,z)
 return Math.hypot(t.at.x-x,t.at.z-z)<1e-6
}
function path(x,z,start,end,label){
 const n=Math.ceil(Math.hypot(end[0]-start[0],end[1]-start[1])*10)
 for(let j=0;j<=n;j++){
  const u=start[0]+(end[0]-start[0])*j/n,v=start[1]+(end[1]-start[1])*j/n
  assert(clear(x+u,z+v),label+" blocked at "+[u,v])
 }
}
assert.deepEqual(Object.keys(yards),["0","4","5"])
for(const [id,yard] of Object.entries(yards)){
 const [name,x,z]=roads[id]
 // Check the WGSL-compatible branches against the authored dimensions.
 const [a,b]=yard.center
 assert.equal(yardEdge(+id,a,b),-yard.radius)
 for(const dz of [-.1,.1]){
  assert(Math.abs(yardEdge(+id,a+Math.sign(a)*.1,b+dz)-(Math.hypot(.1,dz)-yard.radius))<1e-6)
 }
 objects=yard.pieces.map(([quarter,u,v,y])=>({quarter,at:{x:x+u,z:z+v},size:{x:1},rotation:{y}}))
 for(const {quarter,at,rotation} of objects){
  if(quarter===31){assert(clear(at.x,at.z));continue}
  assert(!clear(at.x,at.z),name+" missing solid "+quarter)
  const [w,h]=quarter===26?[1.45,.08]:workBounds[quarter-32]
  for(const u of [-w,0,w])for(const v of [-h,0,h]){
   const c=Math.cos(rotation.y),s=Math.sin(rotation.y)
   const X=at.x+u*c+v*s,Z=at.z-u*s+v*c
   assert(road(X,Z)>1.65,name+" road "+quarter)
   assert(bank(X,Z)>.8,name+" bank "+quarter)
  }
 }
 if(id==="0"){
  const [west,mid]=yard.stops[3]
  for(const stop of [[west,mid-1.08],[west,mid+1.08],[west-1.08,mid]]){
   path(x,z,stop,yard.stops[3],"Las Eras queue")
   path(x,z,yard.stops[3],stop,"Las Eras return")
  }
  const [,u,v]=yard.pieces.find(([kind])=>kind===38)
  for(const side of [0,-.93,.93,-1.78,1.78])for(const row of [1.24,1.83,2.31]){
   assert(Math.abs(side)+.075<1.93&&Math.abs(row-.7)+.075<1.85)
   const stop=[u+side,v+row]
   path(x,z,stop,yard.center,"Las Eras shelter exit")
   path(x,z,yard.center,stop,"Las Eras shelter approach")
  }
 }
 for(const a of yard.stops){
  assert(clear(x+a[0],z+a[1]))
  for(const b of yard.stops)if(a!==b)path(x,z,a,b,name+" worker")
 }
 for(let u=-1.5;u<=1.5;u+=.25)path(x,z,[u,-13],[u,-.7],name+" approach")
 path(x,z,[0,-1.2],[2.2,-1.2],name+" pull-in")
 if(id==="4")path(x,z,[1.9,.65],[6.5,2.21],"wet edge")
 if(id==="5"){
  path(x,z,[-8.4,-11],[-7,-6],"pasture bend")
  path(x,z,[-7,-6],[-7,1.9],"pasture funnel")
 }
 console.log(name+" · solids, stops, approach and access passed")
}
