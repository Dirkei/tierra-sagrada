// Isolated play only. Never inject weather or positions in the build room.
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
await clock.wait(.6)
const sky=n=>{t.contactReplayOffset=(n-178)*20-time.now}
async function move(x=3,z=107){t.at=[1,x,11.7,z];await clock.wait(.9)}
const items=n=>[...having('life','verge','at')].filter(o=>o.verge===n)
const crew=()=>[...having('life','bearer','at')].filter(o=>o.bearer>=12&&o.bearer<=14&&Math.hypot(o.at.x-6,o.at.z-105)<8)
const carrying=()=>crew().filter(o=>o.size.y-o.size.x>.007)
const parked=(x,z)=>items(3).length===1&&!carrying().length&&Math.hypot(items(3)[0].at.x-x,items(3)[0].at.z-z)<.025
const covered=()=>items(4).length===1&&items(4)[0].size.z>.99&&Math.hypot(items(4)[0].at.x-6.38,items(4)[0].at.z-101.53)<.03
const ready=()=>covered()&&parked(6.38,101.53)&&crew().length===3&&crew().every(o=>o.size.x-o.size.y>.007&&o.at.z<103.55&&o.at.z>102.1&&Math.abs(o.at.x-6)<1.93)
const inventory=()=>[k.coins,k.freight,k.phaseRoad,k.manifest,k.received,k.stock[0],k.stock[1],k.stock[2],k.stock[3]].join(',')
const before=inventory()
function mark(label){
 rows.push([label,+time.now.toFixed(1),items(3).length,items(4).length,carrying().length,...crew().map(o=>[o.bearer,+o.at.x.toFixed(2),+o.at.z.toFixed(2)])])
}
// Replace false with true in the input stream for the independent rain-only run.
const rainOnly=false
if(rainOnly){
 sky(80);await clock.wait(1);await move()
 check('fresh rainy arrival',t.soil.wet>.5&&ready())
 mark('fresh rain')
 await clock.wait(12)
 check('stable sheltered crew',ready()&&inventory()===before)
 return JSON.stringify(rows)
}
sky(0);await move()
check('open source',parked(5.95,107.76)&&!items(4).length)
check('towards bench',await clock.until(()=>carrying().some(o=>o.errand==='trade'),24))
mark('carrying')
sky(80);await clock.wait(1.4)
check('rain and cover',t.soil.wet>.5&&items(4).length===1&&items(3).length===1)
check('handoff and sheltered pose',await clock.until(ready,23))
mark('stowed')
await clock.wait(9)
check('storm hold',ready())
sky(0)
check('original bench leg resumed',await clock.until(()=>!items(4).length&&parked(8.43,105),42))
mark('bench')
sky(80)
check('bench recovered',await clock.until(ready,29))
mark('bench to shelter')
await move(300,300)
check('unloaded cloth and basket',!items(4).length&&!items(3).length)
await move()
mark('midstorm entry')
check('already sheltered on entry',ready())
await move(6,102.83)
await clock.wait(9)
check('yield while covered',ready()&&crew().every(o=>Math.hypot(o.at.x-6,o.at.z-102.83)>.7))
await move()
sky(0)
check('source after shelf',await clock.until(()=>!items(4).length&&parked(5.95,107.76),42))
mark('source')
sky(80)
check('source recovered',await clock.until(ready,32))
sky(240);await clock.wait(3)
check('snow keeps cover',t.soil.snow>.4&&ready())
check('inventory unchanged',inventory()===before)
return JSON.stringify(rows)
