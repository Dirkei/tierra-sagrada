// Staged observations in desktop copies, from a line of sight to each desk.
import {at} from './growth.js'
import {roads} from '../circuit.js'
import {layout} from '../courtPlan.js'
import {column} from '../land/ground.js'
import {mesh} from '../skyline.js'
export function ridge(i){
 const [,x,z]=roads[i],r=i===3?260:166,y=column(x,z)+3
 let best=-1e6,turn=0
 for(let j=0;j<48;j++){
  let a=j*Math.PI/24,s=Math.sin(a),c=Math.cos(a),h=column(x+r*s,z+r*c)+1.62,score=h-y
  for(let d=5;d<r;d+=5)score-=Math.max(0,column(x+s*d,z+c*d)-y-(h-y)*d/r+1)*3
  if(score>best){best=score;turn=a}
 }
 return turn
}
export function place(t,i,r,a=ridge(i)){
 let [,x,z]=roads[i],u=x+r*Math.sin(a),v=z+r*Math.cos(a)
 at(t,u,v,a,Math.atan2(column(x,z)+2-column(u,v)-1.62,r))
}
export async function survey(clock,check){
 const t=having('keeper').find(o=>o.player===me),bad=[],stats=[];t.contactReplayOffset=18080-time.now
 for(let i=0;i<24;i++){
  const [,x,z]=roads[i],a=ridge(i),d=i===3?230:138,props=[]
  layout(i,(u,v,q,b,f)=>{const k=q.quarter??-1;if(k===-1||k>=20&&k<=26||[1,14,33,34,38,50,51].includes(k))props.push([k,u,v,b,f]);return {at:{x:u,z:v}}})
  const close=(o,u,v)=>Math.hypot(o.at.x-u,o.at.z-v)<.003
  let smoke,vertices=0,peak=-100
  mesh({vertex(u,y,v){vertices++;peak=Math.max(peak,y)}},1,{skyline:i})
  if(!vertices||!Number.isFinite(peak))bad.push([i,'mesh'])
  for(let r of [d+28,d-5,13,d+6]){
   place(t,i,r,a);await clock.wait(.68)
   const far=having('skyline').filter(o=>o.skyline===i),near=having('life','at').filter(o=>o.quarter!==undefined||o.upland!==undefined)
   if(far.length!==(r>d?1:0))bad.push([i,r,'group',far.length])
   for(let [k,u,v,b,f] of props){
    const count=near.filter(o=>close(o,u,v)&&(o.quarter??-1)===k&&Math.abs(o.rotation.y-b)<.001&&Math.abs(o.size.x-f)<.001).length
    if(count!==(r<d?1:0))bad.push([i,r,k,count])
    if(k===1||k===14){let sources=having('kiln','fx/emit').filter(o=>close(o,u,v));if(!smoke)smoke=sources[0];if(sources.length!==1||!smoke||smoke!==sources[0]||smoke['fx/emit'].lasts||!(smoke['fx/emit'].smoke>0))bad.push([i,r,'smoke'])}
   }
  }
  stats.push([i,props.length,vertices,+peak.toFixed(2),!!smoke])
 }
 check('all ridge transitions',!bad.length);return [bad.slice(0,20),stats]
}
export async function walls(hand,clock,check,look){
 const t=having('keeper').find(o=>o.player===me),[,X,Z]=roads[3]
 t.contactReplayOffset=18080-time.now
 // Torrealba curtain: approach normal to the exposed outer face.
 const line=[]
 layout(3,(x,z,q)=>{if(q.quarter===25)line.push([x,z]);return {at:{x,z}}})
 const [wx,wz]=line.sort((a,b)=>a[0]-b[0])[0]
 const stop=async()=>{
  at(t,wx,wz-4.3,Math.PI,-.08);await clock.wait(1)
  const wall=having('life','quarter').filter(o=>o.quarter===25&&Math.hypot(o.at.x-wx,o.at.z-wz)<.01)
  if(wall.length!==1)return [wall.length]
  const o=wall[0],z=o.at.z,initial=z-t.at.z;await hand.tap('KeyW',2);await clock.wait(.32)
  const gap=z-t.at.z;return [initial,gap,t.at.x-o.at.x]
 }
 const a=await stop();place(t,3,246,4.32);await clock.wait(1.5)
 check('no close city wall at ridge',!having('life','quarter').some(o=>o.quarter===25))
 await look('Torrealba ridge');const b=await stop()
 check('same wall contact after return',[a,b].every(r=>r[0]>3&&Math.abs(r[1]-.88)<.04&&Math.abs(r[2])<.1))
 return [a,b]
}
