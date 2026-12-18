import {rimHeight} from './cantons.js'
import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
import {contact} from './footingWeather.js'
import {heel,rim,hoofSound} from './underlay.js'
import {spray} from './spatter.js'
import {ring} from './wade.js'
import {level} from './hydro.js'
import {depth} from 'lib/land'
import {column} from './land/ground.js'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none'
// Let the soil break through the thinning impression, in world space.
export const shader=material().replace('return c;',`c.color.a=smoothstep(.001,.011,size_y(k));return c;`)+`
fn keep(c:VertexOutput)->bool{return c.color.a>=.06+.93*grained(c.at.xz*.57).x;}`
export function mesh(m,lod,t){let k=t.tread;build(m,g=>{
 g.color(null);g.roughness(.59);g.metalness(31/255)
 if(k===1){
  // A rounded leather sole, pinched instep and separate heel. The bed
  // lies just above the soil; a broken, pushed-up lip runs around it.
  const contour=[[-.28,-.44],[-.1,-.49],[.19,-.47],[.39,-.39],[.48,-.21],[.43,-.04],[.29,.14],[-.27,.14],[-.39,.03],[-.46,-.2],[-.41,-.34]]
  const heel=[[-.33,.21],[.33,.21],[.37,.35],[.26,.45],[.06,.49],[-.18,.47],[-.34,.4]]
  for(const loop of [contour,heel]){
   const z=loop===heel?.34:-.16
   function point(i,j){const [x,w]=loop[i],r=[.72,.94,1.05][j];return [r*x,[-.24,.32+.16*Math.sin(i*7.1),-.48][j],z+r*(w-z)]}
   for(let i=0;i<loop.length;i++){
    const j=(i+1)%loop.length
    g.roughness(.59);g.tri([0,-.28,z],point(i,0),point(j,0))
    for(let b=0;b<2;b++){g.roughness(b?.99:.77);g.quad(point(i,b),point(i,b+1),point(j,b+1),point(j,b))}
   }
  }
 }
 else if(k===2){
  // Pressed central furrow, broken ridges on either side.
  for(let side of [-1,1])for(let j=0;j<5;j++){
   const V=(i,r)=>{const a=Math.sin(i*14.45+side*2.6)
    return [side*[0,.29+.047*a,.41+.054*a,.526+.06*a][r],[.013,.065,.307+.15*a,-.13][r],i*.2-.5]}
   for(let r=0;r<3;r++){g.roughness([.59,.81,.99][r]);g.quad(V(j,r),V(j,r+1),V(j+1,r+1),V(j+1,r))}
  }
 }else{g.torus([0,0,0],[0,1,0],.35,.093,10)}
})}
import {skyAt,frontTime} from './cells.js'
export function step(o,dt){
 if(!o.at||!o.ends||time.now<(o.weatherCheck||0))return
 const remain=o.ends-time.now
 if(o.relief===undefined){o.relief=o.size.y;o.weatherCheck=time.now+1.5;return}
 if(time.now>=(o.nextFront||0)){
  const w=skyAt(o.at.x,o.at.z,frontTime(time.now)),loss=Math.min(.3,w.flurry*.19+w.rain*.1)
  if(loss>0){o.relief*=1-loss*.46;o.ends-=loss*12}
  // A hollow in powder cannot be deeper than the snow left here.
  // Never rebuild an old rim when a second front arrives.
  if(o.powderBed){
   const left=Math.max(0,(w.snow-.05)/(o.powderBed-.05))
   o.relief=Math.min(o.relief,o.freshHeight*left)
   if(left<.2)o.ends=Math.min(o.ends,time.now+8*left)
  }
  o.nextFront=time.now+1.5
 }
 const left=Math.max(0,o.ends-time.now)
 o.size.y=Math.max(.0009,o.relief*Math.min(1,left/8))
 o.weatherCheck=time.now+(remain<10?.15:1.5)
}
import {press} from './lowGrowth.js'
let marks=[]
// Only the new footprint of the actual spade/repair. Never a terrain log.
export function turnEarth(x,z,w,d){
 for(const m of marks)if(m.tread&&m.at&&Math.abs(m.at.x-x)<w/2+.13&&Math.abs(m.at.z-z)<d/2+.13)destroy(m)
}
function mark(soil,a,k,strength,len){
 const {x,z}=soil
 press(x,z,k)
 if(soil.depth||soil.imprint<.11||soil.base==='Stone'||soil.base==='Tile')return false
 const s=Math.sin(a),d=Math.cos(a),h=column(x,z),span=len*.45
 // A wheel or an onlooker at the lip must not print across an open grave.
 const back=column(x-span*s,z-span*d),front=column(x+span*s,z+span*d)
 for(const q of [0,span,-span]){
  const px=x+s*q,pz=z+d*q
  if(depth(1,px,(q===0?h:q>0?front:back)-.025,pz)<0)return false
 }
 const pitch=Math.atan((back-front)/(2*span))
 const roll=Math.atan((column(x+.061*d,z-.061*s)-column(x-.061*d,z+.061*s))/.122)
 const snow=soil.snow>.15,grass=soil.base==='Grass',body=soil.imprint
 if(marks.length>=138){const old=marks.shift();if(old.tread)destroy(old)}
 const buried=grass?.82:1
 const width=(k===1?.127:k===2?.09+strength*.03:.128)*(.55+.45*body)*buried
 const dip=.021*Math.sin(12*x-7*z)+.014*Math.cos(13*z+6*x)
 const color=snow?[.395+.112*soil.snow+dip,.025,246]:grass?[.403-.084*body+dip,.055,82]:[.39-.101*body+dip,.037,56]
 const lifespan=(soil.cover>.12?38:58)*(.45+.55*body)
 const height=k===2?.012+.024*body:.018
 const print=spawn({at:[1,x,h+.008,z],rotation:[pitch,a,roll],size:[width,height,len],color,passable:true,tread:k,ends:time.now+lifespan})
 if(snow){print.powderBed=soil.snow;print.freshHeight=height}
 marks.push(print)
 return true
}
export function boots(t){
 const a=t.rotation.y;t.leftBoot=!t.leftBoot
 const side=t.leftBoot?1:-1,w=.104*side,x=t.at.x+w*Math.cos(a),z=t.at.z-w*Math.sin(a)
 const s=contact(x,z,t.keeper.mended),h=column(x,z),dy=t.at.y-t.size.y*.5-h
 t.lastHeel=s
 if(s.depth&&dy<s.depth+.035){press(x,z,1);ring(x,z,s.depth);heel(t,s,level());s.flecks=spray(s,level(),a,side,.51);return}
 if(s.depth||Math.abs(dy)>.18){t.lastHeel=t.soil;heel(t,t.soil,t.at.y-t.size.y*.5);return}
 heel(t,s,h);s.printed=mark(s,a,1,.5,.262)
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
 // Hub heights are rebuilt from soil each tick. Follow the flush rim too.
 for(const o of wheels)if(o.bed.base==='Stone')o.at.y+=rimHeight(o.at.x,o.at.z)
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
 // Signed spin unwinds in reverse, but bearing wear follows travel both ways.
 if(step)t.rattle=(t.rattle??0)-step
 if(step&&time.now>(t.knock||0)&&(kick>.035||t.rattle<=0)){t.knock=time.now+1.38;t.rattle=6.2+1.7*Math.sin(distance)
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
