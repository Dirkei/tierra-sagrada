import {beast} from './anatomy.js'
import {tools} from './deskTools.js'
import {roads} from './circuit.js'
import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {surfaces};export {attributes} from 'lib/mesh'
export const schema='u8',bounds=10,shader=material(surfaces).replace('c.normal = worldNormal',`if(procession(k)==18.){let flex=sin(3.14159*clamp(-v.at.y/.91,0.,1.))*abs(rotation_x(k));c.at+=rotate(vec3f(0.,flex*.1,flex*.25),k);}c.normal = worldNormal`)
export function mesh(m,lod,t){let k=t.procession;build(m,g=>{
 const box=(x,y,z,w,h,d,b=.009)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),rod=(a,b,r)=>g.cylinder(a,b,r,r,9),wood=()=>{g.surface('oak',.74);g.color(.84)},stone=()=>{g.surface('stone',.68);g.color(.96)},paint=(l,c,h)=>{g.surface(null);g.color(l,c,h)},gold=()=>paint(.79,.14,83)
 const cross=(x,y,h)=>{box(x,y,0,.076,h,.085);box(x,y+h*.21,0,h*.54,.088,.09)}
 wood()
 if(k===25){stone();box(0,.55,0,.33,1.45,.32,.04);wood();box(0,1.38,0,.61,.44,.16);gold();for(let i=-3;i<=3;i++)rod([0,1.23,-.09],[i*.064,1.53-.013*i*i,-.09],.018);return}
 if(k===23||k===24){paint(.88,.09,87);rod([0,0,0],[0,.29,0],.043);paint(.23,.02,33);rod([0,.29,0],[0,.33,0],.007);if(k===24){g.emissive(.9,.15,68,6);g.sphere([0,.36,0],[.025,.064,.025],10)}return}
 if(k>=19){box(0,.42,0,1.75,.9,.8);for(let s of [-1,1]){box(s*.86,1,0,.09,2.24,.1);box(0,.93,s*.37,1.86,.09,.06)}
 // Oak outriggers carry the green cloth out over the customer and merchant.
 for(let s of [-1,1]){
  box(.86*s,2.06,0,.094,.096,2.26)
  for(let v of [-1,1])rod([.86*s,1.72,0],[.86*s,2.05,.73*v],.038)
 }
 paint(.39,.094,158);box(0,2.17,0,2.44,.15,2.36)
 gold();box(0,2.127,-1.18,2.42,.032,.016)
 for(let i=-5;i<=5;i++)box(i*.22,2.05,-1.154,.05,.29,.05)
 if(k===19){for(let i=-2;i<=2;i++)g.sphere([i*.32,1.07,0],[.152,.23,.17],9)}else{g.torus([0,1.54,0],[0,0,1],.47,.048,24);for(let i=0;i<5;i++){g.rotate(0,0,0);let a=i*.628;rod([-.47*Math.cos(a),1.54-.47*Math.sin(a),0],[.47*Math.cos(a),1.54+.47*Math.sin(a),0],.022)}}return}
 if(k<4){let style=Math.floor(Math.abs(t.at.x)*.39+Math.abs(t.at.z)*.71)%5
 // The right leaf as the clerk sees it is occupied by the writ. Keep tools opposite.
 for(const i of [4,5])if(t.at.x===roads[i][1]&&t.at.z===roads[i][2]){
  g.save();g.translate(.66,style===0||style===3?.745:.725,.035);tools(g,i===4);g.restore()
 }
 if(style===0||style===3){
 // The same rain footprint as the other desks. Sloped reed mat or
 // waxed wool under tension, high enough to leave the clerk visible.
 for(let s of [-1,1]){
  wood();rod([s*1.39,-.13,.11],[s*1.39,2.56,.11],.063)
  for(let end of [-1,1])rod([s*1.39,1.87,.11],[s*1.39,2.43-end*.09,end*.8],.034)
  g.save();g.translate(s*1.39,2.467,0);g.rotate(.11,0,0);box(0,0,0,.094,.091,2.09);g.restore()
 }
 g.save();g.translate(0,2.55,0);g.rotate(.11,0,0)
 if(style===0){
  for(let i=-8;i<=8;i++){paint(.635+.045*Math.sin(i*5),.086,78);box(i*.183,0,0,.182,.083,2.025,.014)}
  for(let s of [-1,1]){wood();box(0,.056,s*.84,3.15,.044,.066)}
 }else{
  paint(.52,.11,31);box(0,0,0,3.12,.066,2.02,.016)
  gold();box(0,0,-.92,3.128,.073,.052,.004)
  for(let i=-6;i<=6;i++){paint(.48,.115,32);box(.24*i,-.074,-.996,.238,.18,.046);gold();box(.24*i,-.125,-1.021,.227,.02,.012,.003)}
 }
 g.restore();wood()
 for(let x of [-.91,.91]){box(x,.33,0,.13,.72,.61);rod([x,.18,0],[x*.43,.66,0],.052)}box(0,.68,0,2.33,.13,.81);if(style===3){rod([1.15,-.1,.11],[1.15,2.25,.11],.077);gold();cross(1.15,2.5,.78)}paint(.83,.03,76);box(-.73,.76,0,.49,.028,.4);return}
 for(let i of [-1,1]){rod([i*1.36,-.55,0],[i*1.36,2.56,0],.076);box(i*.69,.31,0,.13,.7,.6);rod([i*1.35,1.52,0],[i*.71,2.32,0],.05)}box(0,.67,0,2.21,.11,.77);box(0,2.37,0,3.1,.14,.16)
 for(let i=-6;i<=6;i++){if(style===1)wood();else if(style===2)paint(.66+.04*(i%2),.052,76);else paint(i%2?.84:.49,.105,i%2?82:[47,155,253,20][k]);box(i*.24,2.52,0,.243,.07,2);if(style!==1){box(i*.24,2.34,-.97,.242,.33,.05);g.sphere([i*.24,2.17,-.97],[.12,.105,.028],8)}}gold();cross(0,2.99,1);box(-.69,.74,-.26,.48,.018,.32);paint(.46,.14,24);g.sphere([-.59,.76,-.33],.051,8);return}
 if(k===4){for(let s of [-1,1]){g.save();g.translate(s*.86,1,0);g.rotate(0,0,s*.72);paint(.7,.063,72);box(0,0,0,.07,2.74,3.6);wood();for(let j of [-1,1])box(0,0,j*1.73,.13,3.15,.13);g.restore()}return}
 if(k===5){stone();box(0,2,0,3.8,6,3.8,.08);for(let i=-1;i<=1;i++)for(let s of [-1,1]){box(i*1.55,5.32,s*1.66,.69,.72,.55);box(s*1.66,5.32,i*1.55,.55,.72,.69)}paint(.47,.16,20);box(0,3,-1.94,1.14,3,.05);gold();box(0,3,-2,.15,2,.07);box(0,3.44,-2,.84,.16,.07);return}
 if(k<12){let i=k-6;g.surface('stone',.7);g.color(.51,.04,68);g.sphere([0,0,0],[1.16,.18,.51],10);g.translate(-.9,0,0);wood();if(i===0)cross(0,.48,.96);else{if(i>1)stone();box(0,.51,0,.19,1.18,.58,.05);g.sphere([0,1.06,0],[.096,.22,.29],10);if(i>=3){box(.9,.17,0,2.17,.19,.93,.05);box(0,.12,0,.44,.29,.89)}g.translate(-.106,.82,0);g.rotate(0,1.57,0);if(i>=3)gold();else paint(.31,.04,61);cross(0,0,.56);if(i===4)for(let j=-2;j<=2;j++)g.sphere([j*.096,.43,0],.061,7)}return}
 if(k===12){for(let i of [-1,1]){box(i*.98,.18,0,.1,.35,1.2);box(0,.18,i*.55,2,.35,.1)}paint(.23,.035,50);box(0,.045,0,2,.06,1);return}
 if(k===16){g.torus([0,0,0],[1,0,0],.47,.056,18);for(let i=0;i<5;i++){g.rotate(.628,0,0);box(0,0,0,.048,.9,.05)}rod([-.13,0,0],[.13,0,0],.108);return}
 if(k>=17){paint(.39,.067,46);if(k===18){g.tube([[0,.22,0],[0,-.26,-.04],[0,-.52,.052],[0,-.793,0]],.062,10);paint(.22,.024,53);g.cylinder([0,-.8,0],[0,-.904,-.047],.072,.094,10);return}beast(g,8);return}
 let w=k===13?.73:1.28;for(let s of [-1,1]){box(s*(w/2-.06),.66,-.97,.084,.105,4.14);for(let h of [.82,1.06])box(s*w/2,h,0,.08,.15,2.14);for(let j of [-1,1])box(s*w/2,.87,j*.9,.08,.58,.09)}box(0,.63,0,w,.12,2.19);if(k===15){paint(.44,.126,19);for(let s of [-1,1])box(s*.63,1.37,0,.04,.6,2.14);gold();box(0,1.7,0,1.38,.05,2.25)}
},surfaces,undefined,lod)}
