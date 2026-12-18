// S19. In isolated play only. Keep the view path independent of frame rate.
import {at} from './growth.js'
const tour=[['gate',0,7.4],['cottage',-5,14.5],['ford',0,251],['oak',-4.58,92.8,2.34],['city',-1290,929],['gate',0,7.4],['floor',-5.5,15.48,0,-.9],['river',0,1050.4,0,-.38],['oak',-4.58,92.8,2.34],['city',-1290,929],['gate',0,7.4]]
const counts=()=>['life','wilds','skyline','stations','canopy','fx/emit'].map(k=>having(k).length)
export async function sweep(clock,check,look,settle=1.4,pan=2,start=2){
 await clock.wait(start)
 const t=having('keeper').find(o=>o.player===me),k=t.keeper,e=having('eye')[0].eye
 const out=[],before=[k.coins,k.burials,k.route,k.freight].join(),ts=clock.now
 let active=false,turn=0,base=0,frames=[],q=[]
 on('frame',(now,dt)=>{if(!active)return
  if(!frames.length)base=now
  e.look.turn=turn+.84*Math.sin((now-base)*2*Math.PI/pan)
  frames.push(Math.round(dt*100000)/100);q.push(Math.round(detail*100)/100)
 })
 k.gateOpen=true;k.shutters=3;k.hutOpen=true
 for(const [name,x,z,yaw=3.14,pitch=-.14] of tour){
  if(name==='floor'){k.sill[0]=.95;k.sill[1]=.95;k.sill[2]=.95}
  t.contactReplayOffset=(name==='floor'?19490:18080)-time.now
  at(t,x,z,yaw,pitch);turn=yaw
  await clock.wait(settle);frames=[];q=[];active=true
  const u=clock.now;await clock.wait(pan);active=false
  frames=frames.slice(1).sort((a,b)=>a-b)
  const n=frames.length
  out.push([name,+(u-ts).toFixed(2),n,frames[n>>1],frames[Math.floor(.95*n)],frames[n-1],Math.min(...q),Math.max(...q),counts()])
  if(look&&['floor','river','oak'].includes(name)&&out.length<9)await look(name)
 }
 check('same money, burials, road, load',before===[k.coins,k.burials,k.route,k.freight].join())
 return [canvas.width,canvas.height,out]
}
