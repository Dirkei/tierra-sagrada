// Q11 · isolated desktop play only. No tool or game import. One copy per desk.
import {roads,legs,rank,fare,bonus,clerks} from '../circuit.js'
import {plot,profile,goods,fieldWalk} from '../register.js'
import {forecast} from '../weather.js'
export async function journey(i,hand,clock,check,look,trial){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper,e=having('eye')[0].eye
 const [,X,Z,pay]=roads[i],h=rank[i],n=trial?.start??75,count=trial?.load??1,[px,pz]=plot(n,k),s=k.stock[h],cash=k.coins,slip=k.slipNext
 const start=clock.now,elapsed=()=>Math.round(clock.now-start),log=[],weather=new Set()
 // Fixture only: before first input. All roads open, fresh tools and healthy driver.
 t.at=[1,0,.91,3.65];k.gateOpen=false;k.hinge=0;k.stage=0;k.phaseRoad=0;k.met=false;k.cart=trial?.cart??3;k.gear=trial?.gear??7;k.route=i;k.assigned=1;k.burials=n;k.received=0;k.freight=0;k.manifest=0;k.rite=0;k.approach=0;k.tripTime=0;k.legBest=0;k.edge=100;k.pick=100;k.clean=false;k.fatigue=0;k.wetness=0;k.powder=0;k.warmth=0;k.rested=0;k.signedRate=0;k.signedBonus=0
 for(let a=0;a<4;a++){k.ail[a]=0;k.boons[a]=0}
 // Q16: optional matched baseline. Never change the fixture after input.
 if(trial){
  if(count<1||count>[1,1,2,4][k.cart]||n+count>65536)throw Error('invalid trial')
  t.contactReplayOffset=(trial.weather??17800)-time.now;k.duty=0;k.earned=0;k.sealCount=0;k.sleepRank=0;k.rushing=false
 }
 await clock.wait(.4)
 const p=t.at,D=(x,z)=>Math.hypot(p.x-x,p.z-z),face=(x,z)=>{e.look.turn=Math.atan2(p.x-x,p.z-z);e.look.tilt=-.14}
 let detours=0,tag='gate',side=1
 function stop(){hand.up('KeyW');hand.up('ShiftLeft')}
 async function go(x,z,r=.9,slow=false){
  let last=D(x,z),limit=clock.now+last*1.6+18,stuck=0,best=last
  while(D(x,z)>r){
   if(clock.now>limit||stuck>5)throw Error('blocked toward '+x+','+z)
   weather.add(forecast());face(x,z)
   if(slow&&D(x,z)<4||D(x,z)<1.6)hand.down('ControlLeft');else hand.up('ControlLeft')
   if(!slow&&D(x,z)>7)hand.down('ShiftLeft');else hand.up('ShiftLeft')
   hand.down('KeyW');await clock.wait(Math.min(.34,Math.max(.045,(D(x,z)-r)/16)))
   let d=D(x,z)
   if(d<best-.35){best=d;stuck=0}
   if(d>r&&d>last-.007){
    stop();hand.up('ControlLeft');detours++;stuck++;await clock.wait(.25)
    if(stuck===4)side=-side
    e.look.turn+=side*1.53;await hand.tap('KeyW',.38+stuck*.13);await clock.wait(.12)
   }
   last=D(x,z)
  }
  if(slow){stop();hand.up('ControlLeft');await clock.wait(.6)}
 }
 async function hold(label,until,seconds=3){tag=label;hand.down('KeyE');const success=await clock.until(until,seconds);hand.up('KeyE');await clock.wait(.13);if(!success)throw Error(label);log.push(elapsed())}
 try{
  await go(0,7.85,.34,true);await hold('open',()=>k.hinge>.93);tag='out'
  const path=[[0,12],[0,24],[0,37],...legs[i].map(a=>[a[0],a[1]])]
  if(i<16)path.splice(3,1)
  // Reach the front, not the back of a clerk's stand.
  const [a,b,u,v,len]=legs[i].at(-1)
  if(v<.65){const flank=u>0?-1:1;path.push([X+flank*4.5,Z+3],[X+flank*4.5,Z-4])}
  path.push([X,Z-4.6]);for(const q of path)await go(...q)
  await go(X,Z-1.75,.32,true);face(X,Z);await hold('speak',()=>k.met);await hold('sign',()=>k.phaseRoad===1)
  if(k.signedRate!==pay||k.signedBonus!==bonus(i)||k.route!==i)throw Error('quote')
  if(h)await hold('rite',()=>k.rite===1)
  const center=.29+.042*((k.wish||1)-1)+((i*7+12)%24)*.02
  await hand.tap('KeyE',(k.gear&4?.8:1)*center*(2+h));await clock.wait(.12);await hold('prepare',()=>k.phaseRoad===2,5);await hold('load',()=>k.phaseRoad===3&&k.freight===1)
  for(let j=1;j<count;j++){
   await hold('bind extra',()=>k.rite===1);await hold('load extra',()=>k.freight===j+1)
  }
  const loadedAt=clock.now-start,loadedDuty=k.duty
  tag='home';for(const q of path.reverse())await go(...q)
  await go(0,6.7,.45,true);face(0,6.46);await hold('deliver',()=>k.phaseRoad===4)
  if(k.coins!==cash+fare(i,count)||k.received!==count||k.freight||k.stock[h]!==s||k.slips[6*slip]!==1||k.slips[6*slip+1]!==i||k.slips[6*slip+2]!==fare(i,count))throw Error('receipt')
  const paidAt=clock.now-start,paidDuty=k.duty
  tag='field';await go(0,12);await go(0,24);await go(0,37);await go(px,37);await go(px,pz-1.6,.32,true);face(px,pz)
  for(let j=0;j<count;j++){
  if(j){const [xx,zz]=plot(n+j,k);await go(xx,zz-1.6,.32,true);face(xx,zz)}
  await hold('cut',()=>k.phaseRoad===5,8);await hand.tap('KeyE',1.18);await clock.wait(.16);await hold('inter',()=>k.phaseRoad===6,4);await hold('cover',()=>k.phaseRoad===7,8);await hold('mark',()=>k.burials===n+j+1)
  if(k.records[n+j]!==profile(n+j,h)+1||k.stock[h]!==s+2*(j+1))throw Error('grave or stock')
  }
  const ended=clock.now-start
  await clock.wait(.52)
  const pass=k.coins===cash+fare(i,count)&&k.stock[h]===s+2*count&&k.records[n]===profile(n,h)+1&&t.memorials?.has(n)&&k.slipNext===(slip+1+count)%16&&!k.received&&!k.phaseRoad&&k.burials===n+count
  check(roads[i][0]+' round trip',!!pass)
  if(trial)return {i,n,cart:k.cart,count,loadedAt,loadedDuty,paidAt,paidDuty,ended,duty:k.duty,metres:fieldWalk(n,count,k),coins:k.coins-cash,stock:k.stock[h]-s,weather:[...weather],detours}
  return [i,clerks[i],log,[...weather],k.coins-cash,goods[h],k.stock[h]-s,k.records[n],!!t.memorials?.has(n),detours]
 }catch(err){stop();hand.up('ControlLeft');check(tag,false);if(look)await look(tag);return [i,tag,String(err),elapsed(),p.x,p.y,p.z,k.phaseRoad,k.rite,detours,log]}
}
