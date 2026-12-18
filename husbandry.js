import {build,material} from 'lib/mesh'
import {surfaces as plants} from './grove.js'
import {surfaces as hut} from './cottage.js'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=10,surfaces={...plants,linen:hut.linen},shader=material(surfaces)
export function mesh(m,lod,t){let k=t.husbandry;build(m,g=>{
 let seed=3471,r=()=> (seed=seed*16807%2147483647)/2147483647
 const {sin,cos,PI}=Math,paint=(s,l=.86,c=.032,h=61)=>{g.surface(s,1);g.color(l,c,h)},wood=()=>paint('oak',.78+.2*r()),rod=(a,b,w,e=w,n=7)=>g.cylinder(a,b,w,e,n),box=(x,y,z,w,h,d,b=.01)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),place=(x,y,z,a=0)=>{g.save();g.translate(x,y,z);g.rotate(0,a,0)},end=()=>g.restore()
 function fence(x,z,a,L){place(x,0,z,a);for(let j=0;j<=L;j++){wood();rod([j*.32,-.04,0],[j*.32+.035,.51+r()*.12,.01],.033,.023)}for(let i=0;i<10;i++){let h=.04+i*.044;paint('oak',.72+.28*r(),.055,68);g.tube(Array.from({length:L+1},(_,j)=>[.32*j,h+.017*sin(j*3.3),.044*cos((j+i)*PI)]),.021,5)}end()}
 function tub(x,z,s){place(x,0,z);g.scale(s,s,s);for(let i=0;i<18;i++){place(0,0,0,i*PI/9);wood();g.translate(0,.34,.369);g.rotate(.096,0,0);box(0,0,0,.127,.7+r()*.032,.037,.006);end()}paint(null,.285);for(let y of [.12,.56])g.torus([0,y,0],[0,1,0],.36+y*.097,.022,24);paint(null,.31,.041,206);g.roughness(.13);rod([0,.46,0],[0,.471,0],.363,.363,24);g.roughness(.87);end()}
 if(k===0){
 // western kitchen garden in the shelter of the gable
 fence(-.96,-1.92,-PI/2,12);fence(-.96,-1.92,0,6);fence(-.96,1.92,0,6);fence(.96,-1.92,-PI/2,4);fence(.96,.65,-PI/2,4)
 paint('soil');box(0,.016,0,1.91,.114,3.84,.043)
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){let x=(i-1)*.55,z=(j-3.5)*.455;paint('soil',.9);g.sphere([x,.08,z],[.24,.077,.23],7);for(let n=0;n<11;n++){place(x,.11,z,n*2.4);let h=.18+.22*r(),w=i?.063:.016;g.color(.42+r()*.19,.09,108+r()*36);g.surface(null);g.quad([0,0,0],[-w,h*.7,.077],[0,h,.145],[w,h*.7,.077]);g.tri([-w,h*.7,.077],[0,h,.145],[0,h*.85,.24]);end()}}
 for(let i=0;i<4;i++){wood();rod([-.3,.1,i*.72-1.3],[.12,1.24,i*.72-1.3],.019);rod([.55,.1,i*.72-1.3],[.09,1.22,i*.72-1.3],.018)}rod([.09,1.06,-1.6],[.09,1.06,1.23],.024);return}
 if(k===1){
 // oak seasoning under the eaves
 for(let j=0;j<5;j++)for(let i=0;i<8-j;i++){let x=(i-3.5+j*.5)*.18,z=r()*.12,y=.117+j*.157;paint('bark');rod([x,y,z-.31],[x,y,z+.29],.09,.086);paint('oak',1,.068,73);rod([x,y,z-.321],[x,y,z-.31],.079);paint(null,.42);rod([x,y,z-.323],[x+.043,y-.044,z-.323],.004)}
 for(let i of [-1,1]){wood();box(.76*i,.5,.16,.074,1.05,.089)}for(let j=0;j<5;j++){wood();box(0,1.02+.019*j,.32-j*.159,1.71,.058,.157)}return}
 if(k===2){tub(0,0,1);tub(.62,-.36,.48);wood();rod([-.43,.72,0],[.42,.79,.03],.031);paint('clay');g.sphere([.24,.787,0],[.12,.068,.109],10);return}
 if(k===3){for(let s of [-1,1]){wood();rod([0,0,s*1.65],[.05,1.91,1.65*s],.045)}const dip=z=>1.61+.067*z*z;paint('linen',.72);g.tube(Array.from({length:17},(_,i)=>[.05,dip(i*.21-1.68),i*.21-1.68]),.014,6);for(let j=-1;j<=1;j++){paint('linen',j===0?.79:.97,.04,75);const pt=(u,v)=>[.05+.057*sin(u*18+j)+.094*v*v,dip(j+u*.83-.41)-v*(j===0?1.22:.73),j+u*.83-.41];g.parametric(pt,16,5);paint(null,.37,.092,28);g.parametric((u,v)=>{let p=pt(u,.89+v*.025);p[0]+=.005;return p},16,1);for(let i of [-1,1]){wood();box(.049,dip(j+i*.33),j+i*.33,.057,.118,.041)}}return}
 if(k===4){for(let j=-1;j<2;j++)for(let i=-2;i<=2;i++){paint('stone',.73+.23*r());box(i*.398,.007,j*.38,.385,.041+r()*.029,.366,.018)}return}
 if(k===5){paint('bark');rod([0,-.1,0],[0,.41,0],.34,.29,13);paint('oak',.98);rod([0,.41,0],[0,.422,0],.276,.27,13);for(let i=0;i<32;i++){place(0,0,0,i*2.4);wood();box(.37+.6*r(),.023,0,.045+.15*r(),.032,.038);end()}return}
},surfaces,undefined,lod)}
