// Isolated build replay only. Never import in a world tool.
import {column} from '../land/ground.js'
import {hearing} from 'lib/sound/core'
export async function sample(hand,clock,check,legs){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper,e=having('eye')[0].eye
 k.stage=0;k.day=4;k.burials=75;k.assigned=1;k.gear=0;k.gateOpen=true;k.hinge=1;k.rested=k.rushing=k.armful=0;k.route=0;k.firing=false
 const out=[]
 for(const [x,z,weather,rig,load,sec,key,mod,jump] of legs){
  k.wetness=k.warmth=k.powder=k.fatigue=0;for(let i=0;i<4;i++)k.ail[i]=k.boons[i]=0
  k.phaseRoad=load?3:1;k.cart=rig;k.freight=k.manifest=load;k.received=0
  t.contactReplayOffset=weather-time.now;t.at=[1,x,column(x,z)+.91,z];e.look.turn=Math.PI;t.drawbar=Math.PI;t.grindAt=t.knock=t.rattle=t.hoofAt=0
  await clock.wait(.48)
  const before=t.settle;let now=clock.now,boots=0,hooves=0,rolls=0,creaks=0,splashes=0,peak=0,gap=100,last=-10,land=0,prev=[t.lastHeel,t.hoofAt,t.grindAt,t.knock],seen={},kinds={},steps=0
  if(mod)hand.down(mod);hand.down(key)
  while(clock.now-now<sec){
   if(jump&&clock.now-now>.36&&clock.now-now<.6){if(!t.walk.jump.held)hand.down('Space')}else hand.up('Space')
   await clock.wait(.016)
   if(t.lastHeel!==prev[0]){boots++;let s=t.lastHeel;kinds[s.kind]=(kinds[s.kind]||0)+1;gap=Math.min(gap,clock.now-last);last=clock.now;if(s.depth){splashes++;if(s.flecks)steps++}}
   if(t.hoofAt!==prev[1])hooves++
   if(t.grindAt!==prev[2])rolls++
   if(t.knock!==prev[3])creaks++
   if(t.settle!==before)land=1
   prev=[t.lastHeel,t.hoofAt,t.grindAt,t.knock]
   let many=0
   for(const v of hearing())if(v.once&&/boot|hoof|wheel|leg-wade|footstep|wagon-axle/.test(v.name)){many++;const id=v.name.slice(8,29),s=seen[id]??[Infinity,0,0];s[0]=Math.min(s[0],v.meters);s[1]=Math.max(s[1],v.meters);s[2]=Math.max(s[2],v.level);seen[id]=s}
   peak=Math.max(peak,many)
  }
  hand.up(key);if(mod)hand.up(mod);hand.up('Space');const end=t.at.z
  await clock.wait(.84);const stopped=[t.lastHeel,t.grindAt,t.hoofAt,t.knock];await clock.wait(.4)
  check('No new contacts at rest '+weather+' '+key,stopped.every((v,i)=>v===[t.lastHeel,t.grindAt,t.hoofAt,t.knock][i]))
  for(const id in seen)seen[id]=seen[id].map(n=>+n.toFixed(3))
  out.push({dz:+(end-z).toFixed(2),boots,hooves,rolls,creaks,splashes,steps,land,gap:+gap.toFixed(3),kinds,peak,seen})
 }
 return out
}
