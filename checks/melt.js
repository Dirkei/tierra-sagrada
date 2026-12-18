// Isolated build copy only. The front changes, never the clock aging the marks.
import {at,steps} from './growth.js'
import {roads} from '../circuit.js'
export async function returnTrip(hand,clock,check,look){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 const account=()=>[k.mended,k.day,k.burials,k.route,k.coins,k.slipNext,k.felled,k.taken].join(':')
 const start=account(),front=n=>{t.contactReplayOffset=n-time.now}
 const away=()=>at(t,roads[3][1],roads[3][2]+4),back=()=>at(t,0,16,Math.PI,-1.02)
 const trail=()=>having('tread').filter(o=>o.at.z>16&&o.at.z<26&&Math.abs(o.at.x)<.5)
 front(23000);back();await clock.wait(.6);await hand.tap('KeyW',1.85);await clock.wait(.26)
 const snow=trail(),original=snow.map(o=>[o.at.x,o.at.z,o.size.y]),h=()=>snow.map(o=>Math.round((o.size?.y||0)*10000)/10)
 check('fresh snow impressions',snow.length>=2&&snow.every(o=>o.powderBed>.8))
 away();await clock.wait(3.2);back();await clock.wait(.55)
 const returning=h();check('same boots at same coordinates, weathering',snow.length>0&&snow.every((o,i)=>o.at?.x===original[i][0]&&o.at.z===original[i][1]&&o.size.y<original[i][2]))
 check('bent vegetation released',steps().length===0)
 away();front(24000);await clock.wait(2.2);back();await clock.wait(.42)
 const thaw=h();check('partial melt',thaw.length>0&&thaw.every((v,i)=>v>0&&v<returning[i]&&v<7));await look('slush')
 away();front(24600);await clock.wait(2.2);back();await clock.wait(.45)
 check('no powder tracks on earth',!trail().length&&t.soil.snow===0);await look('bare')
 front(19490);await clock.wait(.5);await hand.tap('KeyW',1.65);await clock.wait(.25)
 const mud=trail();check('fresh mud',mud.length>0&&mud.every(o=>!o.powderBed))
 away();front(24600);await clock.wait(3.6);back();await clock.wait(.45)
 check('mud not erased by melting test',mud.length>0&&mud.every(o=>o.tread&&o.at)&&trail().length===mud.length)
 check('keeper work retained',start===account());return {start,original,returning,thaw,mud:mud.length}
}
export async function loaded(hand,clock,check){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 k.day=4;k.stage=0;k.assigned=1;k.phaseRoad=3;k.cart=3;k.freight=k.manifest=4;k.received=0;k.route=0;k.gear=7;k.burials=75
 t.contactReplayOffset=23000-time.now;t.drawbar=Math.PI;at(t,0,80,Math.PI);await clock.wait(.6)
 hand.down('KeyW');let peak=0,first,types=new Set(),samples=[]
 for(let i=0;i<22;i++){
  await clock.wait(.46);const all=having('tread');peak=Math.max(peak,all.length);if(!first)first=all[0]
  for(const o of all)types.add(o.tread);if(i%4===1)samples.push(all.length)
 }
 hand.up('KeyW');await clock.wait(.55)
 check('capped, oldest retired',peak===138&&first&&!first.tread);check('boot, rim and hoof',types.size===3)
 const n=having('tread').length;at(t,0,16,Math.PI);await clock.wait(17)
 check('old road impressions released off site',n>0&&!having('tread').some(o=>o.at.z>65));check('no freight lost',k.freight===4)
 return {peak,samples,n,held:k.freight,remaining:having('tread').length}
}
