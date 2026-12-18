import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const shader=material(surfaces)
export const schema='u8'
export const bounds=32
export function mesh(m,lod,t){const k=t.croft;build(m,g=>{
 const paint=(s,l=1,m=0)=>{g.surface(s,1.2);g.color(l,.036,68);g.metalness(m)}
 const box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)
 if(k===1||k===2){let s=k===1?1:-1
 for(let i=0;i<6;i++){paint('oak',.79+.12*Math.sin(i*6.84));box(s*(.076+.157*i),1.17,0,.155,2.218,.109,.008)}
 for(let j of [.38,1.83]){paint('oak',.71);box(.47*s,j,.086,.94,.131,.07,.01);paint(null,.31,.81);g.cylinder([0,j-.114,0],[0,j+.11,0],.05,.05,8)
 for(let v of [-1,1]){box(s*.393,j,v<0?-.068:.13,.81,.073,.021,.007);for(let i=0;i<4;i++)g.sphere([(.09+i*.208)*s,j,v<0?-.081:.143],.025,7);g.sphere([s*.803,j,v<0?-.068:.13],[.07,.059,.016],8)}}
 paint('oak',.81);g.save();g.translate(.48*s,1.1,.086);g.rotate(0,0,-s*.48);box(0,0,0,.116,1.49,.065,.008);g.restore()
 if(k===2){paint(null,.32,.8);box(-.81,1.331,-.098,.046,.04,.096,.006);box(-.81,1.367,-.144,.046,.103,.019,.005)}
 for(let v of [-1,1]){paint(null,.28,.7);box(s*.777,1.16,v*.066,.164,.22,.022,.018);paint(null,.6,.7);g.sphere([.777*s,1.19,v*.095],.043,9);g.torus([.777*s,1.09,.129*v],[0,0,1],.102,.016,16)}return}
 // Pivot at the left leaf. The polished end rests in the opposite staple.
 if(k===4){
  paint(null,.29,.82);box(.165,0,0,.39,.052,.035,.009)
  g.cylinder([0,0,-.044],[0,0,.028],.043,.04,12)
  paint(null,.66,.67);box(.293,0,-.025,.092,.067,.036,.012)
  return
 }
 if(k===3){let seed=365;const r=()=> (seed=seed*16807%2147483647)/2147483647
 function wall(x,z,a,len){g.save();g.translate(x,0,z);g.rotate(0,a,0);paint('stone',.67);box(len/2,.37,0,len,.85,.46)
 for(let i=0;i<len;i++){let h=.71+r()*.23;paint('stone',.72+r()*.26);box(i+.5,h/2-.02,r()*.05-.025,.992,h,.53+r()*.13,.038);paint('stone',.85);box(i+.49,h-.011,0,1,.109,.66,.026)
 if(i%5===1){paint('oak',.71);box(i,.6,0,.118,1.7,.127,.009)}if(i%5===1&&i+5<len)g.cylinder([i,1.28,0],[i+5,1.28,0],.047,.052,7)}g.restore()}
 wall(-14,24,0,13);wall(2,24,0,12);for(let i of [-1,1]){wall(14*i,24,Math.PI/2,15);wall(11*i,9.28,i>0?0:Math.PI,3)}
 // Tethering rail, a stranded length of rope, two jars catching eaves drip
 for(let i of [-1,1]){paint('oak',.72);box(2.96+i*.82,.5,10.26,.122,1.17,.12,.009)}
 box(2.96,.978,10.26,2.14,.128,.14,.01);paint(null,.61);for(let i=0;i<5;i++)g.torus([2.44+i*.022,.74,10.26],[1,0,0],.325+i*.005,.014,18)
 for(let i of [0,1]){g.save();g.translate(-2.02,0,14.04+i*.62);g.scale(1,1-.37*i,1);paint('clay',.84);g.lathe([[.16,0],[.28,.36],[.26,.52],[.17,.61],[.175,.66],[.21,.67],[.21,.7],[.15,.7],[.15,.6],[.232,.48],[0,.1]],14);paint(null,.29);g.roughness(.14);g.cylinder([0,.478,0],[0,.48,0],.233,.233,14);g.restore()}
 }
},surfaces,undefined,lod)}
