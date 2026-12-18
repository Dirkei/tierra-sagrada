import {margin} from './heath.js'
import {climate} from './weather.js'
import {planting} from "./planting.js"
import {bank} from "./waters.js"
import {fork,road,reserve,roads,hubs,shops,rank} from './circuit.js'
import {column} from './land/ground.js'
export const schema='bool'
function add(x,z,q,a=0,f=1){let y=column(x,z);return spawn({stations:true,passable:true,at:[1,x,y,z],size:[f,f,f],rotation:[0,a,0],...q})}
roads.forEach(([,x,z],i)=>{add(x,z,{procession:rank[i]});add(x-.22,z+.74,{bearer:4+i%4});})
for(let [x,z,type] of shops){add(x,z,{procession:19+type});add(x,z+.79,{bearer:8+type})}

// Steward waits beside the receipt point, facing the southern gate.
add(1.37,6.46,{bearer:2},Math.PI)

// Scallop posts, young oaks and small stony groves along the long ways.
import {trail} from './roots.js'
const verge25=planting("stations")
let cursor25=0
export function step(dt){tend(dt);for(let n=0;n<2&&cursor25<trail.length;n++){let [a,b,h,dx,dz,l]=trail[cursor25++],X=a+2*h*dz,Z=b-2*h*dx;if(road(X,Z)>1.48&&bank(X,Z)>0)verge25.put(X,Z,{procession:25})
 for(const [u,v,j,f] of trail[cursor25-1][6])if(!margin(u,v,bank(u,v),j===3?2*f:.55))verge25.put(u,v,j===3?{sierra:9}:j%2?{sierra:7}:{coppiceWood:{form:5+j%3%2}},j,f)
 }if(cursor25===trail.length){verge25.finish();cursor25++}}

// A paddle wheel on the east race and a punt tied up by the guild house.
function landing(bankwork,x,y,z){spawn({bankwork,passable:true,at:[1,x,y,z],rotation:[0,0,0],size:[1,1,1]})}
landing(1,-45,10,137)
spawn({raceWater:true,passable:true,at:[1,-45,10,137],size:[1,1,1]})
landing(2,-45,11.68,137)
landing(3,687,10,517)

// Only visit active tables on departure. A fast move can skip the entire
// 3.5–24 m ring, so a nearby-only pass cannot release the previous clerk.
const tables=new Set()
let reconciled=false
function tend(dt){let p=mainCamera?.at;if(!p)return
 if(!reconciled){
  reconciled=true
  const held=new Set()
  for(const o of having('stations','bearer'))if(o.bearer>=4&&o.bearer<=7){
   if(o.cloth?.at){tables.add(o);held.add(o.cloth)}
  }
  // Earlier builds saved disposable folded linen in the room. Only retire
  // that exact station prop inside the known sweep of a clerk's hands.
  for(const q of having('stations','verge','at'))if(q.verge===2&&!held.has(q)&&roads.some(([,x,z])=>Math.abs(q.at.x-x+.58)<.14&&Math.abs(q.at.z-z-.305)<.23))destroy(q)
 }
 for(const o of tables)if(!o.at||Math.hypot(p.x-o.at.x,p.z-o.at.z)>26){
  if(o.cloth?.at)destroy(o.cloth)
  o.cloth=null;o.serving=false;tables.delete(o)
 }
 for(let o of near([1,p.x,p.y,p.z],24,'stations','bearer')){if(o.bearer<4||o.bearer>7){let a=Math.atan2(o.at.x-p.x,o.at.z-p.z),b=Math.hypot(o.at.x-p.x,o.at.z-p.z)<3?a:o.bearer===2?Math.PI:.48*Math.sin(time.now*.58+o.at.x);o.rotation.y+=Math.atan2(Math.sin(b-o.rotation.y),Math.cos(b-o.rotation.y))*Math.min(1,dt*3);continue}
 let x=o.at.x,z=o.at.z,d=Math.hypot(p.x-x,p.z-z),a=Math.atan2(x-p.x,z-p.z)
 tables.add(o)
 if(!o.cloth?.at)o.cloth=add(x-.48,z-.64,{verge:2,watchpiece:true})
 // The roof keeps the linen dry. Sense the front outside, not under the canopy.
 if(o.padTop===undefined){
  const X=Math.round(x+.22),Z=Math.round(z-.74)
  const style=Math.floor(Math.abs(X)*.39+Math.abs(Z)*.71)%5
  o.onPad=style===0||style===3
  o.padTop=column(X,Z)+(o.onPad?.774:.725)
 }
 if(o.rain===undefined||time.now>=(o.observe||0)){o.observe=time.now+1;let c=climate(x,z,true);o.rain=c.rain+c.flurry>.05}
 // Speak/sign reach is measured from the table, not the clerk behind it.
 const desk=Math.hypot(x-p.x,z-.74-p.z)
 o.serving=Math.min(d,desk)<(o.serving?3.5:3)
 if(!o.serving&&!o.rain)o.linenPhase=(o.linenPhase??x)+dt*.88
 const u=Math.min(1,dt*3),rest=o.serving||o.rain
 o.fold=(o.fold||0)+((rest?0:.5+.5*Math.sin(o.linenPhase??x))-(o.fold||0))*Math.min(1,rest?dt*10:u)
 let f=o.fold;if(rest&&f<.002)f=o.fold=0
 const turn=o.serving?a:o.rain?.61:1.04*f
 o.rotation.y+=Math.atan2(Math.sin(turn-o.rotation.y),Math.cos(turn-o.rotation.y))*u
 // Return to the pad, or behind the seal on a narrow desk. Keep the dry folding reach.
 const dx=o.onPad?.51:.48,dz=o.onPad?.74:.64
 o.cloth.at=[1,x-dx+(dx-.24)*f,o.padTop+(.915+o.at.y-o.padTop)*f,z-dz+(dz-.23)*f];o.cloth.rotation.y=f*.9
 }}
for(let i=0;i<24;i++){let [,x,z]=roads[i];for(let j=0;j<8;j++){let X=x+Math.cos(j*2.4)*17,Z=z+Math.sin(j*2.4)*17;if(reserve(X,Z)||bank(X,Z)<3||Math.abs(column(X+1,Z)-column(X-1,Z))>.28)continue;add(X,Z,{verge:[1,6,16].includes(i)?0:1},j*2.4);break}}
