import {press} from './lowGrowth.js'
import {immersion} from './footingWeather.js'
import {spray} from './spatter.js'
import {heel} from './underlay.js'
// Four wheels can each strike four times during one wake, alongside
// the keeper's stride. Pack only live fronts, once per moving-water tick.
const limit=32,life=1.52,contacts=new Float64Array(limit*4)
export const wakes=new Float32Array((limit+1)*4)
let next=0,count=0
export function ring(x,z,d){
 const j=next*4
 contacts[j]=x;contacts[j+1]=z;contacts[j+2]=time.now;contacts[j+3]=Math.min(1,.38+d)
 next=(next+1)%limit;count=Math.min(limit,count+1)
}
function advance(){
 if(!count)return
 // Absolute time, not the weather clock that wraps every hour.
 for(let i=0;i<count;i++){
  const j=((next+limit-1-i)%limit)*4,age=time.now-contacts[j+2]
  if(age>=life||age<0){count=i;break}
  const k=4+i*4
  wakes[k]=contacts[j];wakes[k+1]=contacts[j+1]
  wakes[k+2]=.12+.93*age;wakes[k+3]=(1-age/life)*contacts[j+3]
 }
 wakes[0]=count;gpu.writeBuffer(wakes)
}
export function splash(t,d){
 t.leftBoot=!t.leftBoot
 const side=t.leftBoot?.12:-.12,yaw=t.rotation.y
 const x=t.at.x+side*Math.cos(yaw),z=t.at.z-side*Math.sin(yaw)
 press(x,z,1);ring(x,z,d)
 const s={...t.soil,x,z},y=t.at.y-t.size.y*.5+d
 t.lastHeel=s;s.flecks=spray(s,y,yaw,Math.sign(side),.76)
 heel(t,s,y)
}
export function ford(t,k,dt){
 const d=t.soil.depth
 if(d>.008){
  const wet=Math.min(1,.04+1.2*d)
  if(k.wetness<wet)k.wetness=Math.min(wet,k.wetness+dt*(.06+.43*d))
  // At 85 cm my picks are 42% drag on foot, 48% with freight, 50–54% with wheels, 30% by horse.
  t.fordPace=immersion(d,k.cart,k.freight)
 }else t.fordPace=1
 const contact=d>.008
 if(contact&&!t.inFord&&(t.roadStep>0||t.landing)){
  // A heel just beside the bank already owns this beat. Keep its wake,
  // let the next measured stride break the surface with spray and sound.
  if(!t.landing&&time.now-(t.heelAt??-1)<.14)ring(t.at.x,t.at.z,d)
  else splash(t,d)
  t.entryStep=true
 }
 advance()
 t.inFord=contact
 return contact?d:0
}
