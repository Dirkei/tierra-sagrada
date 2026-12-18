// Isolated Spawn play only. Use the existing contact replay offset, never dev.
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
await clock.wait(.6)
const eye=[...having('eye')].find(o=>o.eye.own===t).eye
function sky(front){t.contactReplayOffset=(front-178)*20-time.now}
async function at(x,z,a=0){
 t.at=[1,x,11.7,z];eye.look.turn=a;await clock.wait(.65)
}
const workers=()=>[...having('life','bearer','at')].filter(o=>o.bearer>=12&&o.bearer<=14&&Math.hypot(o.at.x-6,o.at.z-105)<8)
function sample(label){
 const crew=workers()
 rows.push([label,+t.at.x.toFixed(2),+t.at.z.toFixed(2),t.soil.roof,t.soil.wet,t.soil.snow,...crew.map(o=>[o.bearer,+o.at.x.toFixed(2),+o.at.z.toFixed(2),o.errand])])
 return crew
}
sky(80)
await at(6,102.83)
await clock.wait(15)
let crew=sample('occupied')
check('three sheltered despite keeper',crew.length===3&&crew.every(o=>o.at.z<103.55&&o.at.z>102.1&&Math.hypot(o.at.x-t.at.x,o.at.z-t.at.z)>.7))
await at(-.6,108.55,Math.PI)
await clock.wait(12)
sample('release')
check('rain',t.soil.wet>.5)
await hand.tap('KeyE',.28);await clock.wait(.35)
check('cancel speech',!k.met&&!k.phaseRoad)
await hand.tap('KeyE',1.15);await clock.wait(.35)
check('rain speak',k.met)
sky(240)
await at(.65,108.5,Math.PI)
sample('snow')
check('snow',t.soil.snow>.4)
await hand.tap('KeyE',.34);await clock.wait(.35)
check('cancel sign',k.met&&!k.phaseRoad)
await hand.tap('KeyE',1.3);await clock.wait(.35)
check('snow sign',k.phaseRoad===1&&k.signedRate===9)
sky(0)
await at(7.54,105)
await clock.wait(18)
sample('bench')
await at(1,106)
await clock.wait(18)
sample('resume')
return JSON.stringify(rows)
