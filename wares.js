import {build,material} from 'lib/mesh'
import {surfaces} from './relics.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const shader=material(surfaces)
export const schema='u8'
export const bounds=3
export function mesh(m,lod,t){const k=t.wares;build(m,g=>{
 if(k===7){g.color(.67,.083,62);g.box([-.5,-.5,-.5],[.5,.5,.5])}
 if(k<=2){g.scale(1,1,.78);g.color(.67,.09,72);g.lathe([[0,0],[.17,0],[.26,.216],[.238,.216],[.15,.023],[0,.023]],20)
 for(let i=0;i<14;i++){g.color(.63+.065*Math.cos(i*3),.098,74);g.torus([0,.01+i*.016,0],[0,1,0],.176+i*.0065,.01,24)}
 for(let i=0;i<24;i++){let a=Math.PI*i/12,c=Math.cos(a),s=Math.sin(a);g.cylinder([.18*c,.014,.18*s],[.264*c,.212,.264*s],.006,.006,5)}
 for(let s of [-1,1]){g.color(.71,.11,69);g.tube(Array.from({length:11},(_,i)=>[s*(.248+.04*Math.sin(.314*i)),.21+.108*Math.sin(.314*i),.092*Math.cos(.314*i)]),.014,7)}
 if(k===2){g.surface('relicSoil',.62);g.color(.88,.042,54);g.sphere([0,.203,0],[.239,.062,.232],14);for(let i=0;i<9;i++)g.sphere([.12*Math.sin(i*2.4),.24,.106*Math.cos(i*2.4)],.034+.015*Math.sin(i),6)}
 }
 if(k===3){g.surface('relicOak',.53);g.color(.89,.041,55);g.tube([[0,.1,0],[0,-.23,-.017],[0,-.72,.024],[0,-.82,.01]], [.029,.023,.019,.028],9);g.surface('relicIron',.28);g.metalness(.62);g.color(.86,.019,70);g.rotate(0,1.571,0);g.translate(0,-.72,0);g.extrude([[-.16,-.117],[-.06,-.061],[.087,-.048],[.091,.039],[-.049,.049],[-.151,.074],[-.172,-.054]],.051,.009)}
 if(k===4){for(let i=0;i<22;i++){let x=.27*Math.cos(i*2.4),z=.19*Math.sin(i*3.3);g.color(.56,.13,30);g.emissive(.82,.16,37,2+Math.cos(i));g.sphere([x,.024,z],[.062,.024,.047],6)}}
 if(k===5||k===6){g.surface('relicSoil',.83);g.color(k===5?.55:.91,.043,64);for(let s of [-1,1]){g.sphere([s*.21,.006,0],[.133,k===5?.009:.048,.624],11);for(let i=0;i<9;i++){g.color(.74+.18*Math.sin(i),.033,68);g.sphere([s*(.319+.043*Math.sin(i*89)),.016,i*.134-.58],[.032,.033,.052],6)}}}
},surfaces,undefined,lod)}
