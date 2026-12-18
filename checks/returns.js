// Desktop copies only. Staged travel; no writes to the shared build room.
import {roads,bonus,rank,legs} from '../circuit.js'
import {districts} from '../cantons.js'
import {at} from './growth.js'
import {plot} from '../register.js'
const all=(...p)=>having(...p),player=()=>having('keeper').find(o=>o.player===me)
function graves(t){const k=t.keeper;k.legacy=152;k.laidOut=true;k.burials=153;for(let n=0;n<153;n++)k.records[n]=1+n%3}
function intact(k){for(let n=0;n<153;n++)if(k.records[n]!==1+n%3)return false;return k.burials===153}
const cloths=()=>all('stations','verge').filter(o=>o.verge===2)
const marks=()=>all('watchpiece','procession').filter(o=>o.procession>=6&&o.procession<=18)
const people=()=>all('life','bearer').filter(o=>o.bearer>=12)
export async function visits(hand,clock,check,rounds=2){
 const t=player(),k=t.keeper,fail=[],peaks=[0,0,0,0],cash=k.coins,slips=k.slipNext
 k.stage=0;k.cart=0;k.freight=0;k.received=0;k.assigned=1;k.armful=0;k.wildCount=0;graves(t)
 const assert=(ok,name)=>{if(!ok&&fail.length<20)fail.push(name)}
 const clerks=all('stations','bearer').filter(o=>o.bearer>=4&&o.bearer<=7)
 const desk=(x,z)=>clerks.filter(o=>Math.hypot(o.at.x+.22-x,o.at.z-.74-z)<.01)
 let n=0,visits=0,released=0,prev=[],rest=[]
 const move=async(x,z,wait=.58)=>{at(t,x,z,Math.PI,-.22);await clock.wait(wait)}
 const sample=()=>{let counts=[all('life').length,all('wilds').length,cloths().length,all('wilds','visitor').length];counts.forEach((v,i)=>peaks[i]=Math.max(peaks[i],v));return counts}
 const staticProps=()=>all('life','at').filter(o=>o.upland!==undefined||o.quarter>=0&&o.quarter<=26||o.quarter>=31&&o.quarter<=38).map(o=>[o.quarter??'hut',o.at.x,o.at.z].join(':')).sort()
 const near=(o,x,z)=>Math.hypot(o.at.x-x,o.at.z-z)<19
 for(let r=0;r<rounds;r++)for(let i=0;i<24;i++){
  const [,x,z,pay]=roads[i],label=r+':'+i
  // Stage one active signed contract at its own table, then leave its district.
  k.phaseRoad=1;k.route=i;k.signedRate=pay;k.signedBonus=bonus(i);k.wish=1;k.rite=0;k.sealStage=1;k.sealRow=153;k.sealRoad=i
  const safe=()=>intact(k)&&k.route===i&&k.phaseRoad===1&&k.signedRate===pay&&k.signedBonus===bonus(i)&&k.coins===cash&&k.slipNext===slips
  let [,,dx,dz]=legs[i][legs[i].length-1];await move(x-dx*31,z-dz*31,.46)
  let base,workers
  for(let j=0;j<2;j++){
   await move(x,z-1.4);visits++;sample()
   let crew=people().filter(o=>near(o,x,z)),props=staticProps(),c=desk(x,z)
   assert(c.length===1&&c[0].serving&&c[0].cloth?.at&&cloths().length===1,label+' clerk '+cloths().length)
   assert(all('stations','procession').filter(o=>o.procession===rank[i]&&near(o,x,z)).length===1,label+' desk')
   assert(crew.length===districts[i][2],label+' crew '+crew.length)
   assert(props.length>0&&props.length===new Set(props).size,label+' duplicate structure')
   assert(safe()&&marks().length===0,label+' contract / graves')
   if(j===0){base=props.join('|');workers=crew.map(o=>o.bearer).sort().join(',');prev=[...all('life'),...all('wilds'),...cloths()];n+=crew.length}
   else {assert(base===props.join('|')&&workers===crew.map(o=>o.bearer).sort().join(','),label+' drift');continue}
   // Parish and Las Eras overlap, so unload at a far-away point instead.
   await move(950,1250,.63);sample()
   let left=prev.filter(o=>o.at);assert(!left.length,label+' leftovers '+left.length);released+=prev.length-left.length;prev=[]
   assert(!cloths().length&&!people().length&&!c[0].serving&&safe(),label+' release')
  }
  if(i===23){await move(16,0,1.2);rest.push([...sample(),all('stations').length]);assert(marks().length===4&&safe(),label+' old field')}
 }
 check('all staged returns',!fail.length);return {visits,fail,n,peaks,rest,released}
}
export async function harvest(hand,clock,check){
 const t=player(),k=t.keeper;k.phaseRoad=0;k.freight=0;k.assigned=1;k.stage=0;k.cart=0;k.armful=0;k.wildCount=0;graves(t)
 t.contactReplayOffset=18080-time.now
 const beds=()=>having('wilds','sierra').filter(o=>o.sierra<6||o.sierra>10)
 const id=o=>[o.at.x,o.at.z,o.sierra].join(':')
 at(t,20,263);await clock.wait(3.4);const chosen=beds().filter(o=>o.sierra<6)[0];if(!chosen)return 'no bed'
 const x=chosen.at.x,z=chosen.at.z,h=chosen.sierra,tag=id(chosen),n=k.plants[h]
 const back=async()=>{at(t,x,z+1,0,-.8);await clock.wait(3.6);return beds().filter(o=>Math.hypot(o.at.x-x,o.at.z-z-1)<=23).map(id).sort()}
 const before=await back();await hand.tap('KeyE',1.6);await clock.wait(.25)
 check('one picked',!chosen.at&&k.wildCount===1&&k.plants[h]===n+1)
 const left=k.wildCuts[0];at(t,16,0);await clock.wait(1.2);check('old graves only',marks().length===4&&intact(k)&&!beds().length)
 const after=await back();check('same site, no early regrowth',!after.includes(tag)&&k.wildCount===1&&k.wildCuts[0]<left&&k.plants[h]===n+1)
 check('other beds restored once',after.join('|')===before.filter(v=>v!==tag).join('|')&&new Set(after).size===after.length)
 const [a,b]=plot(152,k);at(t,a,b+1);await clock.wait(1.5);const matching=()=>marks().filter(o=>Math.hypot(o.at.x-a,o.at.z-b)<.01&&o.procession===6+k.records[152]-1)
 const saved=matching();check('overflow grave',saved.length===1);if(k.wildCount===1)k.wildCuts[0]=.35
 await clock.wait(.8);const final=await back();check('one regrowth after expiry away',final.filter(v=>v===tag).length===1&&k.plants[h]===n+1&&!k.wildCount&&saved.every(o=>!o.at))
 at(t,a,b+1);await clock.wait(1.4);check('same overflow marker',matching().length===1&&intact(k));return [tag,before.length,after.length,final.length,left]
}
export async function sign(hand,clock,check){
 const t=player(),k=t.keeper;k.stage=0;k.phaseRoad=0;k.assigned=1;k.met=false;k.route=0;k.cart=0;k.freight=0;k.armful=0
 const n=k.coins,slip=k.slipNext
 const desk=async()=>{at(t,0,108.5,Math.PI,-.16);await clock.wait(.85)}
 const hold=async(fn)=>{hand.down('KeyE');await clock.until(fn,4);hand.up('KeyE');await clock.wait(.18)}
 await desk();await hold(()=>k.met);await hold(()=>k.phaseRoad===1);check('signed at Las Eras',k.phaseRoad===1&&k.signedRate===9)
 at(t,950,1250);await clock.wait(.8);check('linen gone',!cloths().length)
 await desk();check('one cloth on return',cloths().length===1&&k.phaseRoad===1)
 await hand.tap('KeyE',(k.gear&4?.8:1)*(.53+.042*(k.wish-1))*2);await clock.wait(.16);await hold(()=>k.phaseRoad===2);await hold(()=>k.phaseRoad===3)
 check('one passenger and no early pay',k.freight===1&&k.phaseRoad===3&&k.coins===n&&k.slipNext===slip)
 return [k.phaseRoad,k.freight,k.signedRate,k.route]
}
