import {build,material} from 'lib/mesh'
import {surfaces} from './hutdoor.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const shader=material(surfaces)
export const schema='bool'
export const bounds=1.8
// Rebated paired postigos on the inner face of the reveal, behind the grille.
export function mesh(m,lod){build(m,g=>{
 function box(x,y,z,w,h,d,r=.003){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
 const iron=()=>{g.surface('relicIron',.23);g.color(.53,.022,68)}
 for(let j=0;j<3;j++){
  g.surface('relicOak',.77);g.color(.805-.046*j,.035,62)
  box(.0655+j*.131,0,0,.1305,.822,.044,.004)
 }
 g.surface('relicOak',.94);g.color(.64,.05,56);box(.196,0,-.02,.393,.812,.012)
 for(let s of [-1,1]){
  let y=s*.277
  g.surface('relicOak',.75);g.color(.71,.034,54);box(.195,y,.035,.386,.078,.03,.006)
  iron();box(.156,y,.055,.316,.032,.012);g.cylinder([0,y-.062,.046],[0,y+.062,.046],.019,.019,10)
  for(let x of [.045,.179,.299])g.sphere([x,y,.062],[.011,.011,.006],7)
  g.sphere([.328,y,.055],[.021,.022,.008],8)
 }
 iron();box(.331,0,.029,.05,.104,.014);g.torus([.331,-.027,.067],[0,0,1],.036,.006,12);box(.331,.014,.05,.016,.014,.05)
},surfaces,undefined,lod)}

const centres=[-7.45,-3.55]
export function windows(t,k,dt,put){
 const house=having('cottage','at')[0]?.at
 const cx=house?.x??-5.5,z=(house?.z??15.5)-2.048
 const moved=t.frameX!==cx||t.frameZ!==z
 t.frameX=cx;t.frameZ=z
 for(let i=0;i<2;i++){
  const key=i?"eastDraw":"westDraw"
  if(!moved&&t[key]===k.swing[i]&&k.swing[i]===(k.shutters&(1<<i)?1:0)&&(k.swing[i]===0||t.at.z<13.4||t.at.z>14.2))continue
  const h=k.swing[i]=Math.max(0,Math.min(1,k.swing[i]+dt*(k.shutters&(1<<i)?1.18:-1.33)))
  t[key]=k.swing[i]
  const theta=h*h*(3-2*h)*1.83
  // Mount on the actual timber reveal, even after a small builder adjustment.
  const x=cx+(i?1.95:-1.95)
  for(let side of [-1,1]){
   const leaf=put('postigo'+i+':'+side,{postigo:true},x+.394*side,1.55,z)
   leaf.at.x=x+.394*side;leaf.at.z=z
   leaf.passable=false
   leaf.size.x=-side;leaf.rotation.y=side*theta
  }
  // Keep heads out of the path of a moving casement, never the threshold.
  const p=t.at
  if(h>0&&Math.abs(p.x-centres[i])<.78&&p.z>13.4&&p.z<14.2)p.z=Math.max(p.z,13.79+.39*Math.sin(theta))
 }
}
export function windowJob(t,k,say){
 const p=t.at,i=p.x< -5.5?0:1,x=centres[i],mask=1<<i
 if(p.z<13.4||p.z>14.86||Math.abs(p.x-x)>.94)return null
 const open=!!(k.shutters&mask),at=[x,13.45]
 return {at,dist:Math.hypot(p.x-x,p.z-13.45),reach:1.84,label:open?'Close':'Open',title:(i?'East':'West')+' shutters',tip:open?'Keep out wind and rain':'Let in daylight and air',duration:.46,targetY:1.55,tool:0,repeat:false,sound:'cdn/sfx-iron-thumb-latch-clink-short-wooden-door-hinge-creak.mp3',fn:()=>{k.shutters^=mask;say(open?'Oak shutters drawn':'Wind through the bars',1.25)}}
}
