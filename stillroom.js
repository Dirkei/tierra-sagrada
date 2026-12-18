import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {surfaces};export {attributes} from 'lib/mesh'
export const schema='u8',bounds=8,shader=material(surfaces)
export function mesh(m,lod,t){let k=t.stillroom;build(m,g=>{
 const paint=(s,l=.82)=>{g.surface(s,1.26);g.color(l,.045,61);g.metalness(0)},metal=()=>{paint(null,.39);g.metalness(.72);g.roughness(.34)},box=(x,y,z,w,h,d,b=.012)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),rod=(a,b,r)=>g.cylinder(a,b,r,r,10),turn=(x,y,z,points)=>{g.save();g.translate(x,y,z);g.lathe(points,24);g.restore()}
 if(k===1){metal();turn(0,0,0,[[0,0],[.24,.04],[.34,.18],[.35,.37],[.38,.39],[.38,.42],[.32,.42],[.3,.2],[0,.09]]);for(let i of [-1,1])rod([i*.33,.37,0],[0,.84,0],.019);for(let i=0;i<3;i++)g.torus([0,.88+.071*i,0],[i%2,0,1-i%2],.05,.011,8);return}
 if(k===2){paint('oak');rod([0,0,0],[0,.37,0],.035);g.sphere([0,.02,0],.068,10);return}
 if(k===3){paint('oak');for(let i of [-1,1]){box(0,i*.102,0,.28,.04,.52);box(0,i*.102,-.31,.08,.04,.23)}paint(null,.35);for(let i=-2;i<=2;i++)g.sphere([0,i*.04,0],[.157,.037,.26],12);return}
 if(k===6){paint('oak');rod([0,0,-.76],[0,0,.24],.078);for(let z of [-.13,.13])rod([0,0,z],[0,0,z+.027],.135);metal();for(let j=0;j<8;j++)g.torus([0,0,-.1+.027*j],[0,0,1],.083,.014,16);rod([0,0,-.84],[0,0,-.61],.039);box(.121,0,-.82,.31,.055,.06);rod([.242,0,-.82],[.242,0,-1.05],.023);paint('oak');rod([.242,0,-.87],[.242,0,-1.04],.04);return}
 if(k===7){metal();for(let i=0;i<10;i++)g.torus([0,.025+.052*i,0],[i%2,0,1-i%2],.038,.009,8);return}
 if(k===8){paint('oak');for(let j of [-.51,.21]){box(0,.265,j,.156,.69,.125);metal();rod([0,0,j-.08],[0,0,j+.08],.101);paint('oak')}box(0,.57,-.16,.18,.15,1.42);metal();rod([-.74,-1.22,-.12],[-.39,-1.65,-.03],.039);return}
 if(k===9||k===10){paint(k===9?'clay':null,.68);if(k===10)g.color(.36,.075,163);turn(0,0,0,[[0,-.15],[.09,-.14],[.127,-.02],[.07,.08],[.044,.1],[.044,.17],[.052,.19],[.032,.19],[.032,.15]]);g.torus([.106,0,0],[0,0,1],.072,.016,12);return}
 if(k===11){g.color(.68,.09,84);rod([0,0,0],[0,1,0],.013);return}
 if(k===12){paint('oak');rod([0,-.33,0],[0,.13,0],.016);g.sphere([0,-.34,0],[.07,.03,.052],10);return}
 if(k===13||k===14){metal();if(k===13)box(0,0,0,.15,.044,.046);else g.sphere([0,0,0],[.071,.047,.048],5);return}
 if(k===4){g.color(.43,.107,101);rod([0,0,0],[0,.014,0],.309);return}
 if(k===5){paint(null,.89);for(let i of [-1,1]){rod([0,i*.14,0],[0,i*.16,0],.09);g.color(.73,.105,73);g.cylinder([0,0,0],[0,i*.14,0],.012,.069,12);rod([i*.076,-.15,0],[i*.076,.15,0],.009)}return}
 paint('stone');box(0,.01,0,4.88,.075,4.22);for(let i of [-1,1]){paint('wall');box(2.38*i,1.27,0,.19,2.54,4);paint('stone');box(i*2.38,.25,0,.29,.56,4);paint('oak');for(let j of [-1,1])box(2.24*i,1.36,j*1.94,.19,2.72,.18);g.save();g.translate(1.32*i,2.98,0);g.rotate(0,0,-i*.34);paint('roof');box(0,0,0,2.86,.15,4.7);paint('oak');for(let j=-2;j<=2;j++)box(0,-.14,j,2.88,.18,.13);g.restore()}
 paint('wall');box(0,1.39,2,4.8,2.78,.21);paint('oak');box(0,2.44,-1.97,4.68,.19,.21);box(0,2.51,1.43,4.65,.17,.19)
 for(let i of [-1,1]){box(i*1.45,.81,1.26,1.53,.12,.91);for(let j of [-1,1])box(i*1.45+j*.59,.37,1,.13,.77,.14);for(let h of [1.49,2]){paint('oak');box(1.42*i,h,1.66,1.54,.064,.42);for(let j=0;j<5;j++){let x=i*(.82+.3*j);paint(null,.85);turn(x,h+.032,1.64,[[0,0],[.1,0],[.115,.05],[.095,.16],[.117,.28],[.074,.31],[.085,.34],[0,.34]]);g.color(.35,.112,249);for(let l of [.09,.26,.315])g.torus([x,h+l,1.64],[0,1,0],.109,.012,12)}}}
 paint('stone');for(let j=0;j<14;j++){let a=j*.449;box(.5*Math.sin(a),.123,1.22+.49*Math.cos(a),.232,.23,.227,.035)}turn(1.06,.88,1.08,[[0,0],[.14,0],[.21,.21],[.15,.21],[.06,.08],[0,.08]])
 paint(null,.59);g.metalness(.61);turn(-1.66,.88,1.27,[[0,0],[.23,0],[.3,.24],[.14,.44],[.25,.5],[.18,.62],[0,.7]]);rod([-1.66,1.49,1.27],[-1.05,1.25,1],.034);paint('clay');turn(-1.05,.88,1,[[.09,0],[.139,.13],[.059,.23],[.06,.32]])
 // A glazed tinaja of spring water, just inside the door
 paint('clay');turn(-1.92,.05,-1.25,[[0,0],[.19,0],[.2,.05],[.296,.36],[.3,.53],[.28,.63],[.202,.72],[.206,.77],[.234,.79],[.229,.825],[.174,.825],[.171,.73],[.24,.615],[0,.55]])
 paint(null);g.color(.37,.112,242);g.roughness(.2)
 for(let h of [.43,.59,.856])g.torus([-1.92,h,-1.25],[0,1,0],h>.8?.228:.296,.016,24)
 for(let i of [-1,1])g.torus([-1.92,.716,-1.25+i*.279],[1,0,0],.089,.022,16)
 g.color(.85,.04,92);for(let h of [.463,.557])g.torus([-1.92,h,-1.25],[0,1,0],.299,.009,24)
 g.color(.56,.08,208);g.roughness(.08);turn(-1.92,.797,-1.25,[[0,0],[.18,0],[.18,.007],[0,.007]])
 for(let i=0;i<6;i++){paint(null,.58);rod([i*.27-1.88,2.42,-1.97],[i*.27-1.88,2.05,-1.97],.008);g.color(.48,.095,99+i*5);for(let j=-1;j<=1;j++)g.cylinder([i*.27-1.88,2.22,-1.97],[i*.27-1.88+j*.07,1.88+.04*j,-1.97],.012,.06,6)}
},surfaces,undefined,lod)}
