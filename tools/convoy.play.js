// Use only with isolated spawn play. Staged rigs and positions.
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper
const tick=()=>clock.wait(.32)
async function work(){await hand.tap('KeyE',3);await tick()}
await tick()
k.slipNext=15;k.slipCount=16
for(let n of [1,2,4]){
 k.cart=n===1?1:n===2?2:3;k.phaseRoad=2;k.received=0;k.freight=0;k.manifest=0;k.sealCount=0
 k.route=0;k.signedRate=11;k.signedBonus=7;k.assigned=1
 const balance=k.coins,slot=k.slipNext
 t.at=[1,0,11.7,108.8];await tick();await work()
 for(let j=1;j<n;j++){
  await work();check('bound '+n+'/'+j,k.rite===1&&k.freight===j);await work()
 }
 check('capacity '+n,k.freight===n&&k.phaseRoad===3)
 t.at=[1,0,.91,6.46];await tick();await work();await work()
 check('locked fare '+n,k.coins===balance+11*n+7&&k.received===n&&k.phaseRoad===4)
 check('ring '+n,k.slipNext===(slot+1)%16&&k.slipCount===16&&k.slips[slot*6+3]===n)
}
k.phaseRoad=0;k.sealCount=0;k.received=0;k.manifest=0;k.met=true
t.at=[1,0,11.7,108.8]
for(let day=0;day<4;day++){
 k.day=day;k.stage=1;k.assigned=2;await tick();await work()
 check('chapel blocks signing '+day,!k.phaseRoad&&k.stage===1)
}
k.stage=0;k.day=0;k.assigned=1;k.phaseRoad=5;k.received=1;k.manifest=1;k.route=2;k.burials=0
t.at=[1,14,.91,-.4];await tick()
await hand.tap('KeyE',4);await tick()
check('hard landing',k.rite===2&&k.phaseRoad===5)
await work()
check('rope check',k.phaseRoad===6&&!k.rite)
return [k.coins,k.phaseRoad,k.rite,k.slipNext]
