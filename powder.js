import {skyAt,frontTime} from './cells.js'
import {climate} from './weather.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,pointerEvents='none'
export const shader=material()+`
fn powderLayer(k:Thing,p:vec3f)->f32{
 let rel=p-vec3f(at_x(k),at_y(k),at_z(k));
 let along=dot(rel,rotate(vec3f(0.,0.,1.),k))/max(.01,size_z(k));
 let mantle=smoothstep(-.11,.13,along+.032*sin(36.*rel.y));
 return mix(coatLoad(k),snowRump(k),mantle);

}`
export function mesh(m){build(m,g=>{g.color(.79,.018,239);g.sphere([0,0,0],[.53,.36,.48],5)})}
export function shed(t,h,n){
 // One wind reading for the whole shake. Keep the tail's remaining dusting.
 const wind=climate(t.at.x,t.at.z,true)
 t.snowRump=(t.snowRump??t.coatLoad??0)*.56
 t.coatLoad=.015;t.scatterAt=time.now
 for(let i=0;i<n;i++){
 const q=.014+.032*Math.random(),a=i*2.4
 let o=spawn({at:[1,t.at.x,h,t.at.z],size:[q,q,q],powder:true,passable:true,ends:time.now+.48})
 o.dx=Math.cos(a)*(.32+Math.random())+.095*wind.windX;o.dz=Math.sin(a)*.77+.095*wind.windZ;o.dy=.16+1.04*Math.random()
 }
}
let last=-1
export function step(dt){
 for(const o of having('powder','at')){if(o.dx===undefined)continue;o.at.x+=o.dx*dt;o.at.z+=o.dz*dt;o.dy-=8*dt;o.at.y+=o.dy*dt;o.size.y*=1-dt*2}
 const c=mainCamera;if(!c?.at)return
 if(time.now<last)return
 last=time.now+.13
 for(const prop of ['visitor','faunaSkin'])for(const o of near([1,c.at.x,c.at.y,c.at.z],37,prop,'at')){
 const k=o.visitor,p=o.at
 if(prop==='faunaSkin'?o.faunaSkin!==1&&o.faunaSkin!==5:![0,3,4,5].includes(k))continue
 // Never count a long absence as a sprint. On return, catch up with the
 // local deposit, not the weather we last saw several valleys away.
 const elapsed=time.now-(o.coatAt??time.now),away=elapsed>1
 const speed=elapsed>0&&!away?Math.hypot(p.x-o.px,p.z-o.pz)/elapsed:0
 o.coatAt=time.now;o.px=p.x;o.pz=p.z
 if(time.now>=(o.sampleAt||0)){
 let a=skyAt(p.x,p.z,frontTime(time.now));o.snowy=a.snow;o.sprinkle=a.flurry;o.sampleAt=time.now+1
 const cover=Math.min(1,a.snow*3)
 if(o.coatLoad===undefined)o.coatLoad=cover
 if(o.snowRump===undefined)o.snowRump=cover
 if(away){
  const recover=(value,rate)=>value<cover?Math.min(cover,value+elapsed*rate):Math.max(cover,value-elapsed*.055)
  o.coatLoad=recover(o.coatLoad,.031);o.snowRump=recover(o.snowRump,.026)
 }
 }
 if(o.coatLoad===undefined)continue
 o.coatLoad=Math.min(1,Math.max(0,o.coatLoad+.13*(o.sprinkle*.031-(o.snowy<.02?.055:0))))
 o.snowRump=Math.min(1,Math.max(0,(o.snowRump??o.coatLoad)+.13*(o.sprinkle*.026-(o.snowy<.02?.055:0))))
 const range=Math.hypot(c.at.x-p.x,c.at.z-p.z),startled=prop==='visitor'&&!!o.fright
 // The domestic hare and owl have separate moving body pieces. Shed on
 // spring or take-off, not simply because a camera passed the perch.
 if((startled&&!o.startled||speed>.86&&!o.fast)&&range<20&&o.snowy>.06&&o.coatLoad>.19&&k!==0){
 const owl=o.faunaSkin===5
 shed(o,p.y+(k===5?1.21:k===4?.47:k===3?.18:.12),k===5?23:owl?9:k===3?7:13)
 }
 o.fast=speed>.86;o.startled=startled
 }
}
