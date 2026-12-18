// S16. Desktop copies only. Compare one steady outdoor source, same radius.
import {at} from './growth.js'
import {sound} from 'lib/sound'
import {hearing} from 'lib/sound/core'
const path='cdn/sfx-honeybee-soft-flying-past-flowers.mp3'
const round=n=>Math.round(n*1e5)/1e5
export async function compare(hand,clock,check){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 await hand.tap('KeyA',.08);t.contactReplayOffset=19490-time.now
 const h=sound(path,[1,-5.5,1.62,11.32],{gain:.55,loop:true}),rows=[]
 for(const [tag,x,z,d,w] of [['field',-1.82,11.32,0,0],['stone',-7.45,14.441,0,0],['shut',-5.5,15,0,0],['door',-5.5,15,1,0],['west',-5.5,15,0,1],['east',-5.5,15,0,2],['both',-5.5,15,0,3],['open',-5.5,15,1,3],['shutAgain',-5.5,15,0,0]]){
  at(t,x,z,0,0);k.hutOpen=!!d;k.shutters=w;await clock.wait(2.45)
  const still=hearing().find(v=>v.name===path&&!v.once)?.level
  at(t,x+.25,z);await clock.wait(.4);at(t,x,z,0,0);await clock.wait(.6)
  const list=hearing(),bee=list.find(v=>v.name===path&&!v.once),rain=list.filter(v=>v.name.includes('rain-on-gravel')),fire=list.filter(v=>v.name.includes('hearth-crackling'))
  rows.push({tag,still:round(still||0),x:round(t.at.x),z:round(t.at.z),m:round(bee?.meters||0),level:round(bee?.level||0),rain:round(rain[0]?.level||0),fire:round(fire[0]?.level||0),counts:[rain.length,fire.length]})
 }
 h.stop();const [field,stone,closed,door,west,east,both,open,back]=rows
 check('same radius',rows.every(o=>Math.abs(o.m-3.68)<.1));check('stone quieter than field',stone.level<field.level&&field.level>0)
 check('outside source through door',door.level>closed.level);check('single shutters admit rain',west.rain>closed.rain&&east.rain>closed.rain);check('open front between sealed and field',open.rain>both.rain&&both.rain>west.rain&&open.rain<field.rain);check('closing restores rain shelter',Math.abs(back.rain-closed.rain)<.001);check('no extra rain or fire loops',rows.every(o=>o.counts.every(n=>n===1)))
 return rows
}
export async function handles(hand,clock,check){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper,rows=[];k.hutOpen=false;k.hutHinge=0;k.shutters=0
 for(const [x,bit] of [[-7.45,1],[-3.55,2],[-5.5,0]]){
  at(t,x,14.28,0,-.16);await clock.wait(1.25)
  for(let i=0;i<2;i++){
   await clock.until(()=>!hearing().some(q=>q.name.includes('thumb-latch')&&q.once),6)
   hand.down('KeyE');let v=null
   for(let j=0;j<25&&!v;j++){await clock.wait(.05);v=hearing().find(q=>q.name.includes('thumb-latch')&&q.once)}
   hand.up('KeyE');await clock.wait(1.7)
   const state=bit?!!(k.shutters&bit):!!k.hutOpen
   rows.push([x,i,v?.meters,v?.level,v?.right,state]);check('positioned latch '+x+' '+i,v?.meters>.5&&v.level>0&&state===(i===0))
  }
 }
 return rows
}
