import {build,material} from 'lib/mesh'
import {surfaces} from './parish.js'
export {surfaces}
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=[13,10,10],shader=material(surfaces)
export function step(t){if(t.bankwork===2)t.rotation=[0,-Math.PI/2,(time.now*.29)%6.2831853]}
export function mesh(m,lod,t){
 const k=t.bankwork
 build(m,g=>{
 const oak=(l=.94)=>{g.surface('tabla',1.7);g.color(l,.04,61)}
 const iron=()=>{g.surface(null);g.color(.27,.017,41);g.metalness(.63)}
 const rock=()=>{g.surface('talla',1.45);g.color(.91,.03,71)}
 const cord=()=>{g.surface(null);g.metalness(0);g.color(.65,.079,80)}
 function block(x,y,z,w,h,d,b=.012){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 const pole=(a,b,r,n=10)=>g.cylinder(a,b,r,r,n)
 function post(x,z,h){oak();pole([x,-1.3,z],[x,h,z],.135);iron();pole([x,h-.16,z],[x,h-.08,z],.144);cord();for(let j=0;j<3;j++)g.torus([x,h-.29+.043*j,z],[0,1,0],.148,.024,10)}
 if(k===1){
  g.rotate(0,-Math.PI/2,0)
  for(let s of [-1,1]){
   const z=s*1.03
   g.surface('sillar',2.3);g.color(.76,.018,76);block(0,-.26,z,3.72,2.08,.71,.04)
   rock();for(let j=-2;j<=2;j++)block(.76*j,.82,z,.756,.23,.87,.029)
   oak(.8);block(0,1.13,z,.69,.46,.46);block(0,1.455,z,1.28,.21,.62);block(0,1.65,z,.57,.28,.5)
   for(let i of [-1,1]){iron();block(i*.48,1.46,z,.085,.232,.65)}
  }
  oak();pole([0,1.68,-1.52],[0,1.68,5.15],.175,14)
  iron();pole([0,1.68,-1.55],[0,1.68,-1.42],.2,14)
  // The shaft runs back through a second bearing to the grinding room.
  rock();block(0,.05,3.19,.69,2.67,.69,.04)
  oak();block(0,1.45,3.19,.76,.25,.69);iron();pole([0,1.68,3.12],[0,1.68,3.27],.245)
 }else if(k===2){
   oak();pole([0,0,-.54],[0,0,.54],.36,16)
  for(let j=0;j<20;j++){
   g.save();g.rotate(0,0,j*Math.PI/10)
   for(let s of [-1,1]){
    oak(.95);block(0,1.51,.41*s,.5,.19,.135,.008)
    if(j%2===0){oak(.86);block(0,.87,.325*s,.136,1.33,.13);iron();pole([0,1.51,.465*s],[0,1.51,.5*s],.045,6)}
   }
   oak(j%3?.91:1);block(0,1.66,0,.083,.47,1.13)
   g.restore()
  }
  for(let s of [-1,1]){iron();pole([0,0,.46*s],[0,0,.525*s],.372,16)}
 }else{
  // Short cargo wharf with a flat-bottomed river punt alongside.
  for(let x of [-3.17,-1.22]){
   oak(.8);block(x,.72,0,.22,.32,4.95)
   for(let s of [-1,1])post(x,2.24*s,1.57)
  }
  for(let j=-7;j<=7;j++){oak(.85+.045*((j+8)%4));block(-2.19,.916,j*.29,2.47,.119,.28)}
  for(let s of [-1,1]){cord();g.tube([[-1.22,1.29,s*2.24],[-.66,.69,s*2.06],[0,.64,s*1.91]],.029,7)}
  const hull=[[-2,.25,.27],[-1.42,.62,.09],[0,.71,0],[1.42,.62,.09],[2,.25,.27]]
  function pt(i,s,h){let [z,w,r]=hull[i];return [w*s*(.69+.31*h),-.18+.59*h+r,z]}
  for(let i=1;i<hull.length;i++){
   oak(.79);g.quad(pt(i-1,1,0),pt(i,1,0),pt(i,-1,0),pt(i-1,-1,0))
   for(let s of [-1,1]){
    for(let j=0;j<3;j++){let h=j/3;oak(.8+j*.086);g.quad(pt(i-1,s,h),pt(i,s,h),pt(i,s,h+1/3),pt(i-1,s,h+1/3))}
    pole(pt(i-1,s,1),pt(i,s,1),.047,7);pole(pt(i,s,0),pt(i,s,1),.042,6)
   }
  }
  for(let j=-5;j<=5;j++){oak(.94);block(0,.075,j*.268,1.02-.004*j*j,.06,.265,.004)}
  for(let i of [0,4])g.quad(pt(i,-1,0),pt(i,1,0),pt(i,1,1),pt(i,-1,1))
  for(let s of [-1,1]){oak();block(0,.33,.9*s,1.28,.07,.27);block(0,.59,1.9*s,.56,.095,.21)}
  oak();pole([-.25,.4,-1.61],[.34,.4,1.61],.035);cord();for(let j=0;j<4;j++)g.torus([.28,.39+.043*j,-.9],[0,1,0],.154,.023,11)
 }
 },surfaces)
}
