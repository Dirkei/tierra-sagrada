import {trimStage,splitCount} from './timber.js'
import {safeYaw} from './forest.js'
import {impact} from './litter.js'
import {reserve} from "./circuit.js"
import "./stations.js"
import "./outlying.js"
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {column} from './land/ground.js'
export const schema={id:'u8',yaw:'f32'}
export const bounds=2
export const surfaces={bark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json'}
export const shader=material(surfaces)
export function mesh(m,lod,t){let id=t.coppice.id;build(m,g=>{
 g.surface('bark',1.13);g.color(.97)
 g.tube([[0,-.48,0],[0,.04,0],[0,.22,0],[0,.39,0]],[.42,.34,.26,.236],17)
 for(let i=0;i<7;i++){
 g.save();g.rotate(0,id*1.73+i*.897+.16*Math.sin(id*7+i*13),0)
 g.tube([[.1,.27,0],[.26,.106,0],[.41,.048,.078],[.58+.16*Math.cos(i*2+id*3),-.09,.04]],[.112,.139,.077,.03],7);g.restore()
 }
 g.surface(null)
 for(let j=0;j<8;j++){
 let a=.222-.027*j,h=.391+j*.0003
 g.color(j===0?.85:.68+.033*(j%2),.078,73);g.cylinder([0,h-.006,0],[0,h,0],a,a-.002,17)
 }
},surfaces)}
// Three stands per ridge, broken by pasture; no per-frame work out here.
import {ridge} from './roots.js'
for(const o of ridge)spawn({...o,at:[1,o.at[1],column(o.at[1],o.at[3])-.08,o.at[3]]})
function flag(k,name,bit){return !!(k[name]&bit)}
export function step(t,dt){if(!t.coppice.id)return
 for(const p of having('keeper')){
 if(!me||p.player!==me)continue
 const id=t.coppice.id,bit=1<<(id-1),cut=flag(p.keeper,"felled",bit),empty=cut&&flag(p.keeper,"taken",bit)
 const trim=trimStage(p.keeper,511+id),status=empty?2:cut?1:0
 const blows=cut?0:p.keeper.chops[id-1]
 if(blows){if(!t.scar?.at)t.scar=spawn({at:[1,t.at.x,.38,t.at.z],rotation:[0,0,0],oakSign:blows,passable:true});t.scar.oakSign=blows;t.scar.rotation.y=p.keeper.chopSide[id-1]}
 else if(t.scar?.at){destroy(t.scar);t.scar=null}
 if(empty&&p.keeper.sprout[id-1]<45){const r=1-p.keeper.sprout[id-1]/45
 if(!t.shoot?.at)t.shoot=spawn({at:[1,t.at.x+.12,.38,t.at.z],rotation:[0,t.coppice.yaw,0],size:[.01,.01,.01],oakSign:4,passable:true})
 if(r>.6){if(!t.sap?.at)t.sap=spawn({at:[1,t.at.x,.38,t.at.z],rotation:[0,t.coppice.yaw,0],size:[.01,.01,.01],coppiceWood:{form:1+id%3},passable:true});let f=(r-.6)/.4,fat=.08+.92*f;t.sap.size=[fat,.09+.91*f,fat]}
 if(!t.nextLeaf||time.now>t.nextLeaf){let q=Math.min(.05+1.65*r,5*(1-r));t.shoot.size=[q,q,q];t.nextLeaf=time.now+.35}
 }else {if(t.shoot?.at){destroy(t.shoot);t.shoot=null}if(t.sap?.at){destroy(t.sap);t.sap=null}}
 if(status===1&&t.crown?.at&&t.crown.coppiceWood.pieces!==(p.keeper.oakLeft[id-1]||splitCount(0)))t.crown.coppiceWood.pieces=p.keeper.oakLeft[id-1]||splitCount(0)
 if(status===1&&t.crown?.at){t.crown.coppiceWood.slot=511+id;t.crown.coppiceWood.hits=p.keeper.splitHits[511+id]}
 if(status===1&&t.crown?.at&&t.crown.coppiceWood.form!==4&&trim<4&&t.crown.prune!==trim)t.crown.prune=trim
 if(t.settled===status&&(!cut||empty||t.crown?.coppiceWood?.form===(trim>=4?4:1+id%3)))return
 if(cut&&!(t.downTime>=0))t.safe=safeYaw(t,t.coppice.yaw,4.5)
 t.settled=-1
 let age=t.downTime
 if(!cut)age=-1
 else if(age===undefined||empty)age=2.4
 else if(age<0)age=0
 else age=Math.min(2.4,age+dt)
 if(age>=1.57&&t.downTime>=0&&t.downTime<1.57)impact(t.at.x,t.at.z,4.5,.88,0,t.safe??t.coppice.yaw)
 t.downTime=age
 const form=empty?0:age>=1.92&&trim>=4?4:1+id%3
 let wood=t.crown
 if(age===-1||age===2.4)t.settled=status
 if(!form){if(wood){destroy(wood);t.crown=null}return}
 if(!wood||!wood.at){
 wood=spawn({at:[1,t.at.x,.38,t.at.z],rotation:[0,t.coppice.yaw,0],size:[1,1,1],coppiceWood:{form},passable:true});t.crown=wood
 }else if(wood.coppiceWood.form===form&&(age<0||age===2.4)&&t.still&&wood.rotation.x===(cut?1.49:0))return
 t.still=age<0||age===2.4
 if(form===4&&wood.coppiceWood.form!==4&&age<2.4)spawn({at:[1,t.at.x+1.4*Math.sin(t.coppice.yaw),.25,t.at.z+1.4*Math.cos(t.coppice.yaw)],'fx/emit':{dust:2,lasts:.55,out:1.5,push:[0,.6,0]},ends:time.now+.45,passable:true})
 if(form!==4&&wood.prune!==(cut?trim:0))wood.prune=cut?trim:0
 wood.coppiceWood.form=form
 const u=Math.max(0,Math.min(1,age/1.57)),bounce=Math.max(0,1-Math.abs(age-1.71)/.14)
 wood.rotation.y=cut?(t.safe??t.coppice.yaw):t.coppice.yaw
 wood.rotation.x=form===4?0:1.49*u*u-.09*bounce
 wood.at.y=form===4?0:.38
 wood.size.y=form===4?1+.18*Math.sin((2.4-age)*13)*(2.4-age):1
 return
 }
}
