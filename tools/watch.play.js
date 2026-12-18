// Run only in isolated spawn play. Positions staged, work via keyboard.
const t=[...having('keeper')].find(o=>o.player===me), k=t.keeper, rows=[]
await clock.wait(.6)
function verify(label,ok){
  rows.push([label,k.day,k.stage,k.cut,k.fill,Math.round(k.edge),k.assigned,k.phaseRoad,k.coins,k.burials,k.stock[0]])
  check(label,!!ok)
  return ok
}
async function place(x,z){
  t.at.x=x
  t.at.z=z
  await clock.wait(.35)
}
async function tap(key,seconds=.16){
  await hand.tap(key,seconds)
  await clock.wait(.22)
}
if(!verify('fresh',!k.stock[0]&&!k.mended&&!k.cloth&&!k.day&&!k.stage&&!k.phaseRoad&&!k.coins&&!k.burials))return rows
for(let i=0;i<4;i++){
  await place(1.85,-7.15)
  for(const key of ['KeyK','KeyJ','Digit5'])await tap(key)
  if(!verify('choose '+i,k.assigned===2))return rows
  await tap('KeyE',.85)
  if(!verify('read '+i,k.stage===[1,15,16,1][i]))return rows
  const x=i%2?18:14,z=i<2?-5.45:4.45
  const grave=[x,z-1.15], gate=[0,-5.95]
  async function work(label,at,done){
    if(at)await place(...at)
    hand.down('KeyE')
    const ok=await clock.until(done,6)
    hand.up('KeyE')
    await clock.wait(.18)
    return verify(i+' '+label,ok&&done())
  }
  async function earth(cut){
    const stage=cut?3:12
    while(k.stage===stage){
      if(k.edge<(cut?6:4)){
        if(!await work('clean',[-8,4.6],()=>k.clean))return false
        if(!await work('hone',null,()=>!k.clean&&k.edge===100))return false
      }
      const count=k.cut+k.fill
      if(!await work((cut?'dig ':'fill ')+count,grave,()=>k.cut+k.fill>count))return false
    }
    return true
  }
  if(i===1&&!verify('clogged',k.clog))return rows
  if(i===1&&!await work('drain',[7.9,-4],()=>!k.clog&&k.stage===1))return rows
  if(i===2&&!verify('before linen',!k.cloth))return rows
  if(i===2&&!await work('linen',[14,-6.6],()=>k.cloth&&k.stage===1))return rows
  if(!await work('mark',grave,()=>k.stage===2))return rows
  if(!await work('loosen',null,()=>k.stage===3))return rows
  if(!await earth(true))return rows
  if(i===2){
    if(!verify('reuse stop',k.stage===4&&k.cut===4))return rows
    if(!await work('gather',null,()=>k.stage===5))return rows
    if(!await work('ossuary',[-8,-4],()=>k.stage===3&&k.cut===4))return rows
    if(!await earth(true))return rows
  }
  if(i===3){
    if(!await work('aromatics',[-8,4.6],()=>k.stage===7))return rows
    if(!await work('surgeon',gate,()=>k.stage===8))return rows
  }
  if(!await work('lift',gate,()=>k.stage===9&&k.guided))return rows
  if(!await work('rig',grave,()=>k.stage===10&&!k.guided))return rows
  let pulses=0,peak=0
  while(k.stage===10&&pulses++<50){
    hand.down('KeyE')
    await clock.until(()=>k.v>=.59||k.stage!==10,.8)
    peak=Math.max(peak,k.v)
    hand.up('KeyE')
    await clock.wait(.14)
  }
  if(!verify('gentle '+i+' pulls '+pulses+' peak sampled '+peak.toFixed(3),k.stage===12&&!k.bump&&peak<=.84))return rows
  if(!await earth(false))return rows
  if(!await work('scoop',null,()=>k.stage===18))return rows
  if(!await work('tamp',[i%2 ? .45:-.45,i<2?5.06:6.61],()=>k.stage===13&&k.mended===(2<<i)-1))return rows
  if(!await work('taper',grave,()=>k.day===i+1&&!k.stage&&k.assigned===1))return rows
}
if(!verify('watch',k.day===4&&k.cloth&&!k.clog&&k.mended===15&&!k.coins&&!k.burials&&!k.stock[0]&&!k.route))return rows

// Continue on the same keeper, including the timed braid release.
t.at=[1,0,11.7,108.8]
await clock.wait(.65)
await tap('KeyE',1.2)
if(!verify('speak',k.met))return rows
await tap('KeyE',1.5)
if(!verify('sign',k.phaseRoad===1&&k.signedRate===9))return rows
await tap('KeyE',1.06)
if(!verify('braid',t.sewn))return rows
await tap('KeyE',3)
if(!verify('bind',k.phaseRoad===2))return rows
await tap('KeyE',3)
if(!verify('hoist',k.phaseRoad===3&&k.freight===1))return rows
t.at=[1,0,.91,6.46]
await clock.wait(.65)
await tap('KeyE',3)
if(!verify('fare',k.phaseRoad===4&&k.received===1&&k.coins===9&&!k.freight))return rows
await tap('KeyE',1)
if(!verify('single payment',k.coins===9&&!k.burials&&!k.stock[0]))return rows
await place(14,-.12)
for(const [label,phase] of [['cut',5],['inter',6],['cover',7],['marker',0]]){
  await tap('KeyE',5.5)
  if(!verify('road '+label,k.phaseRoad===phase))return rows
}
await place(7,-.5)
await place(14,-.12)
verify('return',k.day===4&&k.cloth&&k.mended===15&&!k.received&&k.records[0]===1&&k.burials===1&&k.coins===9&&k.stock[0]===2)
return rows
