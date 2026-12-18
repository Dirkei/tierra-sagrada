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
const verge24=planting("stations")
let cursor24=0
export function step(dt){tend(dt);for(let n=0;n<2&&cursor24<trail.length;n++){let [a,b,h,dx,dz,l]=trail[cursor24++],X=a+2*h*dz,Z=b-2*h*dx;if(road(X,Z)>1.48&&bank(X,Z)>0)verge24.put(X,Z,{procession:25})
 for(const [u,v,j,f] of trail[cursor24-1][6])verge24.put(u,v,j===3?{sierra:9}:j%2?{sierra:7}:{coppiceWood:{form:5+j%3%2}},j,f)
 }if(cursor24===trail.length){verge24.finish();cursor24++}}

// A paddle wheel on the east race and a punt tied up by the guild house.
function landing(bankwork,x,y,z){spawn({bankwork,passable:true,at:[1,x,y,z],rotation:[0,0,0],size:[1,1,1]})}
landing(1,-45,10,137)
spawn({raceWater:true,passable:true,at:[1,-45,10,137],size:[1,1,1]})
landing(2,-45,11.68,137)
landing(3,687,10,517)

function tend(dt){let p=mainCamera?.at;if(!p)return;for(let o of near([1,p.x,p.y,p.z],24,'stations','bearer')){if(o.bearer<4||o.bearer>7){let a=Math.atan2(o.at.x-p.x,o.at.z-p.z),b=Math.hypot(o.at.x-p.x,o.at.z-p.z)<3?a:o.bearer===2?Math.PI:.48*Math.sin(time.now*.58+o.at.x);o.rotation.y+=Math.atan2(Math.sin(b-o.rotation.y),Math.cos(b-o.rotation.y))*Math.min(1,dt*3);continue}
 let x=o.at.x,z=o.at.z,d=Math.hypot(p.x-x,p.z-z),a=Math.atan2(x-p.x,z-p.z)
 if(!o.cloth?.at)o.cloth=add(x-.48,z-.64,{verge:2,watchpiece:true})
 if(time.now>(o.observe||0)){o.observe=time.now+1;let c=climate(x,z);o.rain=c.rain+c.flurry>.05}
 // Speak/sign reach is measured from the table, not the clerk behind it.
 const desk=Math.hypot(x-p.x,z-.74-p.z)
 o.serving=Math.min(d,desk)<(o.serving?3.5:3)
 if(!o.serving&&!o.rain)o.linenPhase=(o.linenPhase??x)+dt*.88
 let u=Math.min(1,dt*3);o.fold=(o.fold||0)+((o.serving?0:o.rain?1:.5+.5*Math.sin(o.linenPhase??x))-(o.fold||0))*u
 let f=o.fold;o.rotation.y+=Math.atan2(Math.sin((o.serving?a:1.04*f)-o.rotation.y),Math.cos((o.serving?a:1.04*f)-o.rotation.y))*u
 o.cloth.at=[1,x-.48+.24*f,o.at.y+.785+.13*f,z-.64+.41*f];o.cloth.rotation.y=f*.9
 }}
for(let i=0;i<24;i++){let [,x,z]=roads[i];for(let j=0;j<8;j++){let X=x+Math.cos(j*2.4)*17,Z=z+Math.sin(j*2.4)*17;if(reserve(X,Z)||bank(X,Z)<3||Math.abs(column(X+1,Z)-column(X-1,Z))>.28)continue;add(X,Z,{verge:[1,6,16].includes(i)?0:1},j*2.4);break}}
