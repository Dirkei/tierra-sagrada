import {build,material} from 'lib/mesh'
import {surfaces} from './relics.js'
export {surfaces}
export {attributes} from 'lib/mesh'
export const schema='u8'
export const bounds=2
export const shader=material(surfaces)
export function mesh(m,lod,t){let k=t.tinder;build(m,g=>{
 if(k===1){ // curled dry fibre under a low tent of oak splints
  for(let i=0;i<45;i++){let a=i*2.399;g.color(.63+.16*Math.sin(i*21),.088,70);g.tube([[.17*Math.cos(a),.014,.108*Math.sin(a)],[.073*Math.cos(a+.65),.028+.03*Math.sin(i*72),.04*Math.sin(a+.65)],[.04*Math.sin(a),.031+.026*Math.sin(a),.044*Math.cos(a)]],.0037,4)}
  g.surface('relicOak',.29);for(let i=0;i<11;i++){let x=.195*Math.cos(i*1.5),z=.116*Math.sin(i*1.5);g.color(.94,.039,68);g.cylinder([x,.004,z],[-x*.5,.077+.025*Math.cos(i),-.42*z],.012,.005,6)}
 }else if(k===2){g.surface('relicRock',.17);g.color(.48,.037,67);g.hull([[-.084,-.03,.012],[-.063,.035,0],[-.012,.04,-.033],[.052,.018,-.015],[.046,.012,.014],[-.034,-.04,.026],[-.057,-.018,-.031]])}
 else if(k===3){g.surface('relicIron',.15);g.color(.77,.03,66);g.metalness(.73);g.box([-.057,-.039,-.012],[.065,-.016,.012],.005);g.tube([[-.041,.011,0],[-.022,.024,0],[.039,.037,0],[.064,.005,0],[.057,-.027,0]],.009,8)}
 else if(k===4){g.color(.85,.14,45);g.emissive(.82,.154,43,5);g.sphere([0,0,0],[.005,.011,.005],6)}
 else if(k===5){for(let i=0;i<48;i++){g.color(.37+.2*Math.sin(i*7.1),.012,77);g.sphere([.36*Math.cos(i*6.75),.007,.19*Math.sin(i*11)],[.055,.012+.009*Math.sin(i),.043],6)}}
 else if(k===6){for(let i=0;i<31;i++){g.color(.44,.12,28);g.emissive(.66,.136,37,1.25+Math.sin(i*7)*.96);g.sphere([.257*Math.cos(i*6.75),.014,.113*Math.sin(i*11)],[.029,.016,.022],6)}}
},surfaces,undefined,lod)}
