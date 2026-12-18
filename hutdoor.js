import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
import {surfaces as tools} from './relics.js'
import {surfaces as clothes} from './bearer.js'
export {attributes} from 'lib/mesh'
export const surfaces={relicOak:tools.relicOak,relicIron:tools.relicIron,hide:clothes.hide}
export const shader=material(surfaces)
export const schema='bool'
export const bounds=5
// West jamb, just proud of the whitewash. Local +X runs from pintle to latch.
const X=-6.436,Z=12.965,W=1.87,R=.389
const angle=h=>1.68*h*h*(3-2*h)
export function mesh(m,lod){build(m,g=>{
 const box=(x,y,z,w,h,d,b=.005)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)
 const oak=l=>{g.surface('relicOak',.93);g.color(l,.048,58)}
 const iron=()=>{g.surface('relicIron',.32);g.color(.69,.019,54)}
 const stud=(x,y,z,s,r=.019)=>g.cylinder([x,y,z],[x,y,z+s*.012],r,r*.57,7)
 const cuts=[0,.234,.449,.703,.942,1.141,1.417,1.632,W]
 for(let i=0;i<8;i++){
  const a=cuts[i],b=cuts[i+1];oak(.79+.077*Math.sin(i*47));box((a+b)/2,1.116,0,b-a-.001,2.087,.081,.007)
 }
 // Recessed tongue behind the fine plank joints keeps the bright yard
 // out of subpixel cracks without filling the bevels on either face.
 oak(.48);box(W/2,1.116,0,W-.03,2.063,.032)
 // Inside, a compression brace rises from the lower hinge.
 oak(.68);g.save();g.translate(.895,1.11,.074);g.rotate(0,0,.75);box(0,0,0,1.81,.124,.064,.009);g.restore()
 for(const y of [.365,1.854]){
  oak(.74);box(.937,y,.074,1.815,.176,.071,.011)
  iron();g.cylinder([0,y-.142,-.049],[0,y+.142,-.049],.039,.039,12)
  for(const s of [-1,1])g.sphere([0,y+s*.139,-.049],.041,9)
  // Hammered strap terminating in a split leaf.
  g.save();g.translate(0,y,-.051)
  g.extrude([[0,-.068],[.215,-.068],[1.125,-.03],[1.219,-.08],[1.34,0],[1.219,.08],[1.125,.03],[.215,.068],[0,.068]],.023,.005);g.restore()
  for(const s of [-1,1])g.tube([[.18,y,-.052],[.32,y+.115*s,-.052],[.439,y+.13*s,-.052],[.482,y+.09*s,-.052],[.454,y+.066*s,-.052]],.013,7)
  g.surface(null);g.color(.39,.028,60);g.metalness(.64)
  for(let i=0;i<8;i++){
   const x=(cuts[i]+cuts[i+1])/2;stud(x,y,.108,1);stud(x,y,i<5?-.062:-.039,-1,.023)
  }
  stud(1.221,y,-.063,-1,.026)
 }
 // Thumbpiece, leather-wound iron bow, and lift bar on the room side.
 iron();box(1.665,1.141,-.051,.142,.369,.023,.009)
 for(const y of [.956,1.326]){g.save();g.translate(1.665,y,-.052);g.rotate(0,0,.785);box(0,0,0,.121,.121,.024);g.restore();stud(1.665,y,-.064,-1)}
 box(1.665,1.263,-.098,.067,.021,.103)
 g.tube([[1.665,1.21,-.05],[1.665,1.19,-.141],[1.665,1.163,-.156],[1.665,1.027,-.156],[1.665,1.003,-.136],[1.665,.981,-.05]],.019,10)
 box(1.53,1.243,.064,.617,.043,.032);box(1.774,1.229,.068,.034,.147,.076);stud(1.253,1.243,.082,1,.031)
 g.surface('hide',.189);g.color(.93,.045,47)
 for(let i=0;i<7;i++){const y=1.028+.019*i;g.cylinder([1.665,y,-.156],[1.665,y+.018,-.156],.022,.024,11)}
 g.tube([[1.63,1.209,.048],[1.63,1.155,.146],[1.63,1.043,.15],[1.63,.996,.046]],.019,9)
 for(const y of [1.209,.996]){box(1.63,y,.055,.068,.073,.026);g.surface(null);g.color(.66,.11,68);g.metalness(.66);stud(1.63,y,.07,1);g.surface('hide',.189);g.color(.93,.045,47)}
},surfaces,undefined,lod)}

// Capsule against a finite rotating segment. Resolve along the contact normal,
// retaining sliding motion around the free end. A closing leaf yields instead.
function contact(p,h,oldX,oldZ,closing){
 const a=angle(h),c=Math.cos(a),s=Math.sin(a),x=p.x-X,z=p.z-Z
 const u=Math.min(W,Math.max(0,x*c-z*s)),dx=x-u*c,dz=z+u*s,d=Math.hypot(dx,dz)
 if(d>=R)return false
 if(closing)return true
 const before=(oldX-X)*s+(oldZ-Z)*c,side=before<0?-1:1
 if(d<.0001||u>0&&u<W&&side*(x*s+z*c)<0){p.x=X+u*c+side*s*R;p.z=Z-u*s+side*c*R}
 else {p.x+=dx*(R/d-1);p.z+=dz*(R/d-1)}
 return true
}
export function doorBlock(t,k,prevX,prevZ){
 const p=t.at
 if(k&&Math.abs(p.x-X)<2.4&&Math.abs(p.z-Z)<2.4)contact(p,k.hutHinge,prevX,prevZ,false)
}
export function doorStep(t,k,dt,put,clear){
 if(t.doorDraw===k.hutHinge&&k.hutHinge===(k.hutOpen?1:0))return
 const leaf=put('hutLeaf',{hutdoor:true},X,0,Z),p=t.at
 let h=k.hutHinge
 if(h!==(k.hutOpen?1:0)){
  // Outside, take a short backward step before drawing the leaf through the arc.
  if(!(k.hutOpen&&t.pushingOut)&&p.z<Z&&Math.abs(p.x+5.5)<1.65&&Math.hypot(p.x-X,p.z-Z)<W+R+.055){
    p.z-=Math.min(dt,.05)*2.47
    return
  }
  // Check even a stationary keeper. Substeps keep the tip from crossing a body.
  for(let left=Math.min(dt,1);left>0;left-=.035){
   const next=Math.min(1,Math.max(0,h+Math.min(left,.035)*(k.hutOpen?(t.pushingOut?.76:1.02):-1.13)))
   if(contact(p,next,p.x,p.z,!k.hutOpen)&&!k.hutOpen){k.hutOpen=true;break}
   h=next
   if(h===0||h===1){if(h===0)sound('cdn/sfx-oak-door-shuts-solid-thunk-iron-latch-click.mp3',[1,-4.81,1.2,Z],{gain:.48,rate:.96+.08*Math.random()});break}
  }
  k.hutHinge=h
  if(h===1||!k.hutOpen)t.pushingOut=false
 }
 // Let the sound path follow the actual rotating boards, even at rest.
 leaf.passable=false
 leaf.rotation.y=angle(h);t.doorDraw=k.hutHinge
}
export function doorJob(t,k,say){
 const p=t.at,open=k.hutOpen,inside=p.z>Z
 if(p.z<10.12||p.z>14.48||Math.abs(p.x+5.5)>1.47||k.hutHinge!==(open?1:0))return null
 if(inside&&Math.abs(p.x+5.5)>.99)return null
 // Shut from inside beyond the sill, or from outside beyond the sweep.
 if(open&&inside&&p.z<Z+R+.02)return null
 const at=open?(inside?[-6.33,12.4]:[-6.54,11.42]):[-4.83,Z]
 const dist=Math.hypot(p.x-at[0],p.z-at[1]),reach=open?2.8:2.56
 if(dist>=reach)return null
 return {at,dist,reach,label:open?'Close':'Open',title:'Cottage door',tip:open?'Draw the door to · keep out the cold':'Lift the latch · swings outwards',duration:.52,targetY:1.19,tool:0,repeat:false,
  sound:'cdn/sfx-iron-thumb-latch-clink-short-wooden-door-hinge-creak.mp3',fn:()=>{k.hutOpen=!open;t.pushingOut=inside&&!open;t.walkOut=t.pushingOut?time.now+2.35:0;say(open?'Drawing the door against the wind':'The latch lifts · mind the swing',1.25)}}
}
