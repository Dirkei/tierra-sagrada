// Isolated play only. Stage interrupted transactions, never use in dev.
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper
await clock.wait(.4)
const tick=()=>clock.wait(.24)
async function hold(s){await hand.tap('KeyE',s);await tick()}
t.at=[1,0,11.7,108.7]
await tick()
await hold(1.3)
await hold(.25)
check('interrupted before signing',k.met&&!k.phaseRoad)
await hold(1.6)
check('signed once',k.phaseRoad===1&&k.signedRate===9)
await hold(1.06);await hold(3)
await hold(.6)
check('interrupted before hoist',k.phaseRoad===2&&!k.freight)
await hold(3)
check('hoisted',k.phaseRoad===3&&k.freight===1)
k.freight=0;await tick()
check('sealed load restored',k.phaseRoad===3&&k.freight===1)
t.at=[1,0,.91,6.5];await tick()
await hold(.5)
check('interrupted before delivery',!k.coins&&k.freight===1)
await hold(3)
k.received=0;await tick()
check('sealed receipt restored',k.received===1&&k.coins===9&&k.phaseRoad===4)
await hold(3)
check('no duplicate pay',k.coins===9&&k.slipCount===1)
t.at=[1,14,.91,-.4];await tick()
for(let phase of [5,6,7]){await hold(12);check('phase '+phase,k.phaseRoad===phase)}
await hold(.45)
check('interrupted before mark',!k.burials&&!k.stock[0])
await hold(3);await hold(3)
check('single marker',k.burials===1&&k.stock[0]===2&&k.records[0]===1&&k.coins===9)
k.laidOut=false;k.burials=160;k.phaseRoad=4;k.manifest=2;k.received=2;k.cart=2
await tick()
check('legacy seam protects convoy',k.legacy===162&&k.received===2)
k.burials=65535;k.received=4;k.manifest=4;k.cart=3
await tick()
check('final slot',k.received===1)
k.burials=65537;k.route=100;k.cart=13;k.phaseRoad=9;k.freight=10;k.received=7
await tick()
check('full and repaired',k.burials===65536&&!k.phaseRoad&&!k.received&&!k.freight&&!k.route&&!k.cart&&k.records[0]===1)
return [k.burials,k.phaseRoad,k.received,k.coins,k.stock[0]]
