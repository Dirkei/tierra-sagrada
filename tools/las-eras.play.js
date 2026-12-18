const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
await clock.wait(.6)
function mark(label,ok=true){
 rows.push([label,+t.at.x.toFixed(2),+t.at.z.toFixed(2),k.phaseRoad,k.freight,k.received,k.coins,k.burials,k.stock[0]])
 check(label,!!ok)
 return !!ok
}
async function move(axis,to,key){
 const dir=Math.sign(to-t.at[axis])
 if(Math.abs(t.at[axis]-to)<.4)return true
 const eye=[...having('eye')][0].eye;eye.look.turn=0;await clock.wait(.2);hand.down(key)
 const ok=await clock.until(()=>dir*(to-t.at[axis])<.46,Math.abs(to-t.at[axis])/1.3+5)
 hand.up(key);await clock.wait(.55)
 return mark(key+to,ok)
}
async function hold(seconds){await hand.tap('KeyE',seconds);await clock.wait(.23)}
if(!mark('fresh',!k.coins&&!k.burials&&!k.phaseRoad&&!k.stock[0]))return rows
if(!await move('z',8,'KeyS'))return rows
await hold(1.6);await clock.wait(.9)
if(!mark('gate',k.gateOpen))return rows
if(!await move('z',108.55,'KeyS'))return rows
await hold(1.2)
if(!mark('speak',k.met))return rows
await hold(1.5)
if(!mark('sign',k.phaseRoad===1))return rows
await hold(1.06)
mark('braid',t.sewn)
await hold(3)
if(!mark('bind',k.phaseRoad===2))return rows
await hold(3)
if(!mark('hoist',k.phaseRoad===3&&k.freight===1))return rows
if(!await move('z',6.45,'KeyW'))return rows
await hold(3)
if(!mark('deliver',k.phaseRoad===4&&k.received===1&&k.coins===9))return rows
await hold(1)
mark('no second pay',k.coins===9)
await move('z',-.12,'KeyW')
await move('x',14,'KeyD')
for(let [label,phase] of [['cut',5],['inter',6],['cover',7],['mark',0]]){
 await hold(12)
 if(!mark(label,k.phaseRoad===phase))return rows
}
mark('record',k.burials===1&&k.stock[0]===2&&k.coins===9&&!!k.records[0])
await move('x',7,'KeyA')
await move('x',14,'KeyD')
mark('return',k.records[0]===1&&k.burials===1&&k.stock[0]===2&&k.coins===9)
return rows
