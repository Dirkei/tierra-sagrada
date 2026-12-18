// P07. One desktop copy. S11 local storm times, not one global storm.
import {at} from './growth.js'
import {roads} from '../circuit.js'
import {climate} from '../weather.js'
const storm=[4480,11540,4620,4340,4480,4620,19720,4620,4620,4340,4340,12240,11960,5320,5600,20000,4340,148620,206360,33560,127160,48520,148340,191540]
export async function sample(clock,check,look){
 const t=having('keeper').find(o=>o.player===me),bad=[],counts=[0,0],low=[1,1]
 const cloths=()=>having('stations','verge').filter(o=>o.verge===2)
 for(let [i,[name,x,z]] of roads.entries()){
  t.contactReplayOffset=storm[i]-time.now
  let first
  for(const mode of [0,1]){
   at(t,x,z-(mode?1.45:4.3),Math.PI,mode?-.45:-.16);await clock.wait(mode?.66:1.35)
   const clerk=having('stations','bearer').find(o=>Math.hypot(o.at.x-x+.22,o.at.z-z-.74)<.01)
   const q=clerk?.cloth,desk=having('stations','procession').find(o=>Math.hypot(o.at.x-x,o.at.z-z)<.01)
   if(!q?.at||!desk||cloths().length!==1){bad.push([i,mode,'count',cloths().length]);continue}
   if(!mode)first=q
   const sky=climate(x,z,true),a=q.rotation.y,c=Math.cos(a),s=Math.sin(a)
   low[mode]=Math.min(low[mode],sky.rain)
   if(sky.rain<.45||!clerk.rain||!!clerk.serving!==!!mode||first!==q)bad.push([i,mode,'service',sky.rain,clerk.rain,clerk.serving,first===q])
   const style=Math.floor(Math.abs(x)*.39+Math.abs(z)*.71)%5,mat=style===0||style===3
   const dy=q.at.y-desk.at.y-(mat?.774:.725)
   if(Math.abs(dy)>.005)bad.push([i,mode,'height',dy])
   for(const u of [-.23,.23])for(const v of [-.143,.143]){
    const X=q.at.x+c*u+s*v,Z=q.at.z+c*v-s*u,w=climate(X,Z)
    if(w.roof!==1||w.rain||w.flurry||Math.abs(X-x)>(mat?1.165:1.105)||Math.abs(Z-z)>(mat?.405:.385))bad.push([i,mode,'corner',X-x,Z-z,w.roof]);else counts[mode]++
   }
   if(look&&mode&&(i===0||i===3))await look(name)
  }
 }
 check('rainy desk corners waiting and serving',counts[0]===96&&counts[1]===96)
 check('same sheltered stack through approach',!bad.length)
 at(t,950,1250);await clock.wait(.6);check('released',!cloths().length)
 return {counts,low,n:bad.length,bad:bad.slice(0,12)}
}
