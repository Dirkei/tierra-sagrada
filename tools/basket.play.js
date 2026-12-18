// Run only in isolated Spawn play. No inventory or worker state writes.
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
await clock.wait(.6)
t.contactReplayOffset=-178*20-time.now
const stock=()=>[k.coins,k.freight,k.received,k.phaseRoad,k.manifest,...Array.from({length:4},(_,i)=>k.stock[i])].join(',')
const start=stock()
const baskets=()=>[...having('life','verge','at')].filter(o=>o.verge===3)
const workers=()=>[...having('life','bearer','at')].filter(o=>o.bearer>=12&&o.bearer<=14&&Math.hypot(o.at.x-6,o.at.z-105)<8)
const carriers=()=>workers().filter(o=>o.size.y-o.size.x>.007)
const stations=[['source',5.95,107.76,6,106.53],['bench',8.43,105,7.54,105],['shelf',6.38,101.53,6,102.54]]
const atRest=s=>baskets().some(o=>Math.hypot(o.at.x-s[1],o.at.z-s[2])<.025)&&!carriers().length
let clean=true,observations=0
function observe(){
 observations++
 const crew=workers()
 if(baskets().length!==1||crew.length!==3||carriers().length>1||stock()!==start)clean=false
}
async function move(x=2,z=106){
 t.at=[1,x,11.7,z];await clock.wait(.8)
}
async function reload(label){
 await move(300,300)
 check(label+' unload',!workers().length&&!baskets().length)
 await move()
 observe()
}
await move()
for(let i=0;i<3;i++){
 const s=stations[i],next=stations[(i+1)%3]
 const arrived=await clock.until(()=>{observe();return atRest(s)},48)
 check(s[0]+' settled',arrived)
 if(!arrived)break
 await reload(s[0])
 check(s[0]+' restored',atRest(s))
 const lifted=await clock.until(()=>{observe();return carriers().length===1},32)
 check(s[0]+' single pickup',lifted)
 if(!lifted)break
 const id=carriers()[0].bearer
 await clock.wait(.85)
 await reload('carrying to '+next[0])
 check(next[0]+' same carrier',carriers().length===1&&carriers()[0].bearer===id)
 await move(next[3],next[4])
 for(let n=0;n<24;n++){await clock.wait(.25);observe()}
 check(next[0]+' occupied',carriers().length===1&&!atRest(next))
 rows.push([next[0],id,baskets().length,carriers().length])
 await move()
}
check('returned to source',rows.length===3&&await clock.until(()=>{observe();return atRest(stations[0])},48))
const former=rows[2]?.[1]
await move(6,106.53)
await clock.wait(6)
check('blocked pickup stays parked',atRest(stations[0])&&workers().every(o=>Math.hypot(o.at.x-6,o.at.z-106.53)>.7))
await move()
const claimed=await clock.until(()=>{observe();return carriers().length===1},30)
check('one worker reclaims after interruption',claimed)
rows.push(['reclaimed',former,carriers()[0]?.bearer])
check('second bench delivery',await clock.until(()=>{observe();return atRest(stations[1])},40))
check('one basket and at most one carrier throughout samples',clean)
check('unchanged inventory and freight',stock()===start)
return JSON.stringify([rows,observations])
