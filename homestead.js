import {forestTime,treeJob} from './forest.js'
import {openDial} from './siesta.js'
import {store,rackSlot,splitJob,splitCount} from './timber.js'
import {cutHeight} from './oakSign.js'
import {windows,windowJob} from './postigo.js'
import {homeTier} from "./simples.js"
import {roads,clerks} from "./circuit.js"
export function gateWay(k){return k.assigned===2||k.stage?"Cottage right · oaks left":clerks[k.route]+" · "+roads[k.route][0]}
import {setApertures} from './weather.js'
import {doorStep,doorJob} from './hutdoor.js'
import {prepareFire,hearthJob} from './fireside.js'
import {sound} from 'lib/sound'
const creak='cdn/sfx-old-heavy-oak-double-gate-creak-metal-latch.mp3',cut='cdn/sfx-sharp-axe-chop-into-hardwood-tree.mp3',twine='cdn/sfx-short-heavy-firewood-bundle-pickup.mp3',tumble='cdn/sfx-small-oak-tree-cracking-creaking-falling-branches-crash.mp3',hush='cdn/sfx-cot-straw-bedding-rustle-soft-breath.mp3'

export function homestead(t,k,dt,put,clear,say){
 forestTime(k,dt)
 doorStep(t,k,dt,put,clear)
 windows(t,k,dt,put)
 setApertures(k,dt)
 prepareFire(t,k,dt,put,clear,say)
 if(t.gateDraw!==k.hinge||k.hinge!==(k.gateOpen?1:0)){
 k.hinge=Math.min(1,Math.max(0,k.hinge+dt*(k.gateOpen?1.12:-1.12)))
 for(const s of [-1,1]){const leaf=put('door'+s,{croft:s<0?1:2},s*.955,0,9.15);leaf.rotation.y=s*1.68*(k.hinge*k.hinge*(3-2*k.hinge))}
 // Lift before the leaves separate. Reverse the same arc on closing.
 const a=-1.68*k.hinge*k.hinge*(3-2*k.hinge),c=Math.cos(a),s=Math.sin(a)
 const latch=put('gateLatch',{croft:4},0,1.38,9.05)
 latch.at.x=-.955+.78*c-.099*s
 latch.at.z=9.15-.78*s-.099*c
 latch.rotation.y=a
 latch.rotation.z=1.22*Math.min(1,k.hinge*7)
 if(t.gateDraw!==undefined&&!k.gateOpen&&k.hinge===0)say('Latch fastened',1.3)
 t.gateDraw=k.hinge
 }
 if(t.gateGuide&&t.at.z>10.54){t.gateSeen=true;t.gateGuide=false}
 if(k.rested>0)k.rested=Math.max(0,k.rested-dt)
 if(k.felled)for(let i=0;i<12;i++)if(k.felled&(1<<i)){k.sprout[i]=Math.max(0,k.sprout[i]-dt);if(k.sprout[i]<=120){k.taken|=1<<i;k.oakLeft[i]=0}if(!k.sprout[i]){k.felled&=~(1<<i);k.taken&=~(1<<i)}}
}
export function chores(t,k,primary,say){
 const p=t.at,s=k.stage,door=windowJob(t,k,say)||doorJob(t,k,say)
 if(door)return door
 if(s===9)return null
 const dist=(x,z)=>Math.hypot(x-p.x,z-p.z)
 const job=(at,label,title,tip,duration,sound,fn,targetY=.68,tool=0,repeat=false,reach=2.15)=>({at,label,title,tip,duration,sound,fn,targetY,tool,repeat,reach,dist:dist(...at)})
 const home=[-4,17.25],cot=[-7.45,16.5],doors=[0,9.15]
 if(dist(...doors)<2.14&&(!k.gateOpen||p.z<8.27||p.z>10.54)&&k.hinge===(k.gateOpen?1:0)){
   return job(doors,k.gateOpen?'Close':'Open','South gate',k.gateOpen?'Fasten the latch':'Lift latch · '+gateWay(k),.45,creak,()=>{
     k.gateOpen=!k.gateOpen
     t.gateGuide=k.gateOpen&&!t.gateSeen&&!k.freight&&!k.phaseRoad
     say(k.gateOpen?'Latch lifted':'Closing gate',.78)
   },1.25)
 }
 if(!k.freight&&s!==5&&s!==7&&s!==18){let wood=treeJob(t,k,job,say,cut,tumble,twine);if(wood)return wood}
 if(p.z<8.54||p.z>32||Math.abs(p.x)>18)return null
 if(s===5||s===7||s===18)return null
 const inside=p.x< -2.47&&p.x> -8.53&&p.z>12.95&&p.z<18.1
 let nearest=null,range=Infinity,closest=null,ready=null,d=Infinity,dr=Infinity,score=Infinity
 const room=!k.freight
 if(room)for(const tr of having('coppice','at')){const i=tr.coppice.id-1;if(i<0||i>=12||k.taken&(1<<i))continue
 const a=dist(tr.at.x,tr.at.z);if(a<range){nearest=tr;range=a}let facing=((p.x-tr.at.x)*Math.sin(t.rotation.y)+(p.z-tr.at.z)*Math.cos(t.rotation.y))/Math.max(.01,a)
 if(k.felled&(1<<i)&&a<2.15){const yaw=tr.safe??tr.coppice.yaw
 // Test the whole visible trunk, not three points with blind gaps between
 // them when a cut turns the keeper nearly straight down.
 const sx=Math.sin(yaw),sz=Math.cos(yaw),vx=Math.sin(t.rotation.y),vz=Math.cos(t.rotation.y)
 const rx=p.x-tr.at.x,rz=p.z-tr.at.z,side=rx*vz-rz*vx,run=sx*vz-sz*vx
 const u=Math.abs(run)>.00001?Math.max(0,Math.min(3.22,side/run)):3.22
 const dx=rx-u*sx,dz=rz-u*sz
 facing=Math.max(facing,(dx*vx+dz*vz)/Math.max(.001,Math.hypot(dx,dz)),(rx*vx+rz*vz-3.22*(sx*vx+sz*vz))/Math.max(.001,Math.hypot(rx-3.22*sx,rz-3.22*sz))) }
 const rank=a<2.15&&facing>.82?(t.cutting===i?-1:a*.1+1-facing):Infinity
 if(rank<score){closest=tr;d=a;score=rank}if(k.felled&(1<<i)&&a<dr&&facing>.82){ready=tr;dr=a}}
 if(inside&&k.armful){
 const rack=[-5.37,17.12],d=dist(...rack),face=((p.x-rack[0])*Math.sin(t.rotation.y)+(p.z-rack[1])*Math.cos(t.rotation.y))/Math.max(.01,d)
 if(d<1.96&&face>.76&&dist(...home)>d-.15){
 const full=k.wood>=10
 const j=job(rack,'Stow','Billet rack · '+k.wood+'/10',full?'Full · use a billet at the hearth':k.armful+' held · place one billet',.94,'cdn/sfx-dull-wooden-log-thunk-onto-another-log.mp3',()=>{
 if(!k.armful||k.wood>=10)return
 if(!store(k,1,k.armKind)){k.armful--;k.pileSeed[k.wood-1]=k.armSeed+k.armful;say('Billet rack · '+k.wood+'/10'+(k.armful?' · '+k.armful+' held':''),.85)}
 },rackSlot(Math.min(9,k.wood))[1],0,false,1.96);if(full)j.blocked='Rack full · 10/10';return j
 }
 }
 const restTip=()=>'Choose sleep · 2 to 8 hours'
 const sleep=()=>openDial(t)
 if(inside&&dist(...cot)<2.08&&dist(...cot)<dist(...home)){
   return job(cot,'Rest','Straw bed',restTip(),.48,hush,sleep,.6)
 }
 if(inside){const tending=hearthJob(k,say)
   if(tending)return {...tending,at:home,dist:dist(...home),tool:0,repeat:false,reach:2.33}
   if(k.laid>=5)return job(cot,'Rest','The hearth is full','Bed · '+restTip(),.48,hush,sleep,.55,0,false,2.08)
 }
 if(!inside&&room&&(closest||dr<1.85)&&(d<2.15||!k.wood||p.x>2||p.z>18.3)){
   const tr=ready&&dr<1.85?ready:closest,i=tr.coppice.id-1,bit=1<<i,at=[tr.at.x,tr.at.z]
   if(k.felled&bit&&k.sprout[i]>597.6)return job(at,'Wait','Stand clear','Let the branches settle',2,twine,()=>{},.32,0,false,0)
   if(k.felled&bit)return splitJob(k,job,say,at,.32,512+i,0,k.oakLeft[i]||splitCount(0),cut,twine,left=>{k.oakLeft[i]=left;if(!left)k.taken|=bit},tr.safe??tr.coppice.yaw)
   const action=job(at,'Chop','Holm oak  ·  '+k.chops[i]+' / 4','Dense · 6 billets · 45 min each',.72,cut,()=>{k.chopSide[i]=Math.atan2(p.x-at[0],p.z-at[1]);if(++k.chops[i]>=4){k.limbed[512+i]=0;k.splitHits[512+i]=0;k.felled|=bit;k.chops[i]=0;k.sprout[i]=600;sound(tumble,[1,at[0],1,at[1]],{gain:.66});say('Timber · clear the branches')}},cutHeight,11,true);action.oak=i;return action
 }
 // Guidance only. Never create a work target or replace the active writ.
 if(!room)return null
 if(!nearest){
  let left=600
  for(let i=0;i<12;i++)left=Math.min(left,k.sprout[i])
  return {hint:(left>45?'Shoots in '+Math.ceil(left-45)+'s':'Sprouting')+' · cut in '+Math.ceil(left)+'s'}
 }
 if(!k.wood||range<3.5){
  const a=Math.atan2(p.x-nearest.at.x,p.z-nearest.at.z)-t.rotation.y
  const arrow=['↑','↖','←','↙','↓','↘','→','↗'][Math.round(a*4/Math.PI)&7]
  return {hint:(k.felled&(1<<(nearest.coppice.id-1))?'Felled oak ':'Oak ')+arrow+' '+Math.ceil(range)+' m · pile '+k.wood+'/10'}
 }
 return null
}
