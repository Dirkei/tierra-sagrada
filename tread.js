import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
import {contact} from './footingWeather.js'
import {heel,rim,hoofSound} from './underlay.js'
import {spray} from './spatter.js'
import {ring} from './wade.js'
import {level} from './hydro.js'
import {column} from './land/ground.js'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material(),pointerEvents='none'
export function mesh(m,lod,t){let k=t.tread;build(m,g=>{
 g.color(null);g.roughness(.97);g.metalness(31/255)
 if(k===1){g.sphere([0,0,-.146],[.459,.255,.326],10);g.sphere([0,0,.315],[.378,.254,.15],8)}
 else if(k===2){
  // Pressed central furrow, broken ridges on either side.
  for(let side of [-1,1])for(let j=0;j<5;j++){
   const V=(i,r)=>{const a=Math.sin(i*14.45+side*2.6)
    return [side*[0,.29+.047*a,.41+.054*a,.526+.06*a][r],[.013,.065,.307+.15*a,-.13][r],i*.2-.5]}
   for(let r=0;r<3;r++)g.quad(V(j,r),V(j,r+1),V(j+1,r+1),V(j+1,r))
  }
 }else{g.torus([0,0,0],[0,1,0],.35,.093,10)}
})}
import {skyAt,frontTime} from './cells.js'
export function step(o,dt){if(!o.at||!o.ends||time.now<(o.weatherCheck||0))return;o.weatherCheck=time.now+1.5
 let w=skyAt(o.at.x,o.at.z,frontTime(time.now));let loss=Math.min(.3,w.flurry*.19+w.rain*.1);if(loss>0){o.size.y*=1-loss;o.size.x*=1-loss*.28;o.ends-=loss*12}}
let marks=[],cursor=0
const trail=new Float32Array(64)
export const buffers={hoofTrail:trail}
export function press(x,z,k){trail.set([x,z,time.now%3600+1,k===2?.33:.26],cursor*4);cursor=(cursor+1)%16;gpu.writeBuffer(trail)}
function mark(soil,a,k,strength,len){
 const {x,z}=soil
 press(x,z,k)
 if(soil.depth||soil.imprint<.11||soil.base==='Stone'||soil.base==='Tile')return false
 const s=Math.sin(a),d=Math.cos(a),h=column(x,z),span=len*.45
 const pitch=Math.atan((column(x-span*s,z-span*d)-column(x+span*s,z+span*d))/(2*span))
 const roll=Math.atan((column(x+.061*d,z-.061*s)-column(x-.061*d,z+.061*s))/.122)
 const snow=soil.snow>.15,grass=soil.base==='Grass',body=soil.imprint
 if(marks.length>=138){const old=marks.shift();if(old.tread)destroy(old)}
 const buried=grass?.82:1
 const width=(k===1?.127:k===2?.09+strength*.03:.128)*(.55+.45*body)*buried
 const dip=.021*Math.sin(12*x-7*z)+.014*Math.cos(13*z+6*x)
 const color=snow?[.395+.112*soil.snow+dip,.025,246]:grass?[.403-.084*body+dip,.055,82]:[.39-.101*body+dip,.037,56]
 const lifespan=(soil.cover>.12?38:58)*(.45+.55*body)
 marks.push(spawn({at:[1,x,h+.008,z],rotation:[pitch,a,roll],size:[width,k===2?.012+.024*body:.018,len],color,passable:true,tread:k,ends:time.now+lifespan}))
 return true
}
export function boots(t){
 const a=t.rotation.y;t.leftBoot=!t.leftBoot
 const side=t.leftBoot?1:-1,w=.104*side,x=t.at.x+w*Math.cos(a),z=t.at.z-w*Math.sin(a)
 const s=contact(x,z,t.keeper.mended),h=column(x,z),dy=t.at.y-t.size.y*.5-h
 t.lastHeel=s
 if(s.depth&&dy<s.depth+.035){ring(x,z,s.depth);heel(t,s);spray(s,level(),a,side,.51);return}
 if(s.depth||Math.abs(dy)>.18){heel(t,t.soil);return}
 heel(t,s);s.printed=mark(s,a,1,.5,.262)
 s.flecks=spray(s,h,a,side,t.keeper.freight&&!t.keeper.cart?.69:.51)
}
function readRim(o,k){
 const x=o.at.x,z=o.at.z,prev=o.bed
 if(!prev||prev.clock<=time.now||prev.mask!==k.mended||Math.abs(x-prev.x)+Math.abs(z-prev.z)>.039){
   const s=contact(x,z,k.mended);s.mask=k.mended;s.clock=time.now+.24;o.bed=s
 }
 return o.bed
}
export function axle(t,k,wheels,dt,distance){
 const L=wheels[0],R=wheels[1],step=t.roadStep||0
 const width=k.cart===1?.92:1.5,weight=k.freight
 t.rims=wheels.map(o=>readRim(o,k))
 const resistance=weight*.0018+.007
 const left=L.at.y-resistance*t.rims[0].yielding,right=R.at.y-resistance*t.rims[1].yielding
 const h=(left+right)/2-.48,roll=Math.atan2(right-left,width)
 let kick=step?Math.min(.12,Math.abs(h-(t.oldHeight??h))+.55*Math.abs(roll-(t.oldRoll??roll))):0
 t.oldHeight=h;t.oldRoll=roll;t.spring=((t.spring||0)+kick)*Math.exp(-dt*12);let bounce=Math.min(.034,t.spring*.25)*Math.sin(time.now*23)
 // Follow each hub through the turn, not the player's facing. Reject a warp,
 // parking or a new rig: none should draw a chord through the village.
 let strongest=null,force=.71+weight*.095
 for(let i=0;i<t.rims.length;i++){
  const s=t.rims[i],o=wheels[i],x=o.at.x,z=o.at.z
  const dx=x-(o.markX??x),dz=z-(o.markZ??z),span=Math.hypot(dx,dz)
  // Compare hub travel with the keeper's forward step, reject pivots.
  const travel=(o.rolling||0)+step
  if(o.markX===undefined||!step||span>.72||span>travel*1.8+.056){o.markX=x;o.markZ=z;o.rolling=0;continue}
  o.rolling=travel
  if(span<.282)continue
  o.rolling=0
  const mid=contact(x-dx*.5,z-dz*.5,k.mended),a=Math.atan2(-dx,-dz)
  mid.printed=mark(mid,a,2,force,span+.003)
  if(s.depth>.008&&time.now>=(o.surge||0)){ring(x,z,s.depth*.66);o.surge=time.now+.48}
  const accent=mid.spray>.001
  mid.flecks=0
  if(accent&&time.now>=(o.scatter||0)){
   mid.flecks=spray(mid,mid.depth?level():column(mid.x,mid.z),a,i%2?1:-1,force)
   o.scatter=time.now+(mid.kind==='mud'?.19:.27)
  }
  if(!strongest||mid.spray>strongest.spray||mid.spray===strongest.spray&&mid.drag>strongest.drag)strongest=mid
  o.markX=x;o.markZ=z
 }
 if(strongest){t.lastRim=strongest;rim(t,strongest,strongest.depth?level():column(strongest.x,strongest.z),weight)}
 if(step&&time.now>(t.knock||0)&&(kick>.035||distance>(t.rattle||0))){t.knock=time.now+1.38;t.rattle=distance+6.2+1.7*Math.sin(distance)
 const soft=(t.rims[0].yielding+t.rims[1].yielding)*.5
 sound('cdn/sfx-short-wooden-wagon-axle-creak-and-rattle.mp3',L,{gain:(.09+.038*weight+kick)*(1-.33*soft),rate:1.09-.073*weight+.04*Math.sin(distance)})
 if(kick>.035){sound('cdn/sfx-wooden-wheel-dull-clunk.mp3',R,{gain:.19+kick});if(weight&&kick>.052)sound('cdn/sfx-taut-hemp-rope-straining-wood-creak-short.mp3',L,{gain:.15})}}
 return (o,l,y)=>{o.at.y=h+y+l*Math.sin(roll)+bounce;o.rotation.z=roll}}
export function hoof(o,t){
 const s=contact(o.at.x,o.at.z,t.keeper.mended)
 hoofSound(t,s,s.depth?level():o.at.y-.91)
 if(s.depth)ring(s.x,s.z,s.depth*.43)
 mark(s,t.drawbar,3,.8,.15)
 if(s.spray>.001)spray(s,s.depth?level():o.at.y-.91,t.drawbar,o.rotation.x>0?1:-1,.56)
}
