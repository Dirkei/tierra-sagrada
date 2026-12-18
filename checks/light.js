// Staged in copies. Compare the actual weather planes used for shading and
// shelter at each stop. Not a proxy for a picture, collision or human feedback.
import {at} from './growth.js'
import {roads,shops} from '../circuit.js'
import {climate,buffers} from '../weather.js'
export async function survey(clock,check,look){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 const bad=[],seen=new Set(),styles=[0,0,0,0,0],sites={},views=[]
 t.contactReplayOffset=19490-time.now
 const record=(name,x,z,roof=1)=>{
  const c=climate(x,z);sites[name]=(sites[name]||0)+1
  if(c.roof!==roof||roof===1&&(c.rain||c.flurry))bad.push([name,x,z,c.roof,c.rain])
 }
 for(let [name,x,z,roof] of [['chapel',0,-9.81,1],['gate',0,9,1],['shop',-7,4.5,1],['house',-5.5,15,2],['stillroom',-5,20,1],['lane',0,12,0]]){
  at(t,x,z,0,-.25);await clock.wait(.42);record(name,x,z,roof)
 }
 for(const o of having('grove','at'))if(o.grove.kind===7){
  const {x,z}=o.at;at(t,x,z-5,Math.PI,-.1);await clock.wait(.42);record('houseRoof',x,z)
 }
 for(let [i,[name,x,z]] of roads.entries()){
  at(t,x,z-3.65,Math.PI,-.15);await clock.wait(1.21)
  const style=Math.floor(Math.abs(x)*.39+Math.abs(z)*.71)%5;styles[style]++
  record('desk',x,z-.86);record('clerk',x-.22,z+.74)
  const count=buffers.squall[29],a=buffers.awnings
  if(!Array.from({length:count},(_,j)=>j*8).some(j=>Math.abs(a[j]-x)<.01&&Math.abs(a[j+1]-z)<.01&&Math.abs(a[j+7]-([0,3].includes(style)?-.11:0))<.001))bad.push(['plane',i,count])
  for(const [u,v] of shops)if(Math.hypot(x-u,z-v)<10)record('vendor',u,v-.94)
  for(const o of near(t,22,'at')){
   const q=o.quarter,m=q===33||q===38?.7:q===34?-.37:0
   if(m||o.upland!==undefined){let u=o.at.x+m*Math.sin(o.rotation.y),v=o.at.z+m*Math.cos(o.rotation.y),kind=m?'yard':'camp';let key=kind+u+','+v;if(!seen.has(key)){record(kind,u,v);seen.add(key)}}
  }
  if(look&&[0,3].includes(style)&&!views.includes(style)){views.push(style);await look(name+' '+style)}
 }
 check('all planes match',!bad.length);check('all desks and merchants',sites.desk===24&&sites.vendor===12)
 return {bad,styles,sites}
}
export async function interior(clock,check,hand,look){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper,s=buffers.squall
 k.shutters=0;k.hutOpen=false;t.contactReplayOffset=18080-time.now
 at(t,-4.5,14.54,-3.07,-.52);await clock.wait(1.5)
 let prev=null,raw=0,wash=0,peak=0,n=0
 for(let j=0;j<128;j++){
  const f=having('light/lamp').find(o=>o.light.lamp.range>5.59&&o.at.z>16.6&&o.at.z<17.1)
  if(f){let v=f.light.lamp.intensity/1.32;peak=Math.max(peak,v);n++;if(prev){raw+=Math.abs(v-prev[0]);wash+=Math.abs(s[13]-prev[1])}prev=[v,s[13]]}
  await clock.wait(.017)
 }
 check('direct moves more than reflected',n===128&&wash>0&&raw>wash)
 for(let [x,bit] of [[-7.45,1],[-3.55,2],[-5.5,0]]){
  at(t,x,14.28,0,-.16);await clock.wait(.7)
  for(let open of [1,0]){
   await hand.tap('KeyE',.96);await clock.wait(1.5)
   check('opening '+x+' '+open,s[bit?bit+15:14]===open&&s[15]===(bit?.25:.5)*open)
   if(bit===2&&!open&&look)await look('east latched')
  }
 }
 return {n,raw,wash,peak}
}
