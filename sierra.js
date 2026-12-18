import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {surfaces};export {attributes} from 'lib/mesh'
export const schema='u8',lods=[163,49],bounds=15,shader=material(surfaces)
export function mesh(m,lod,t){const k=t.sierra;build(m,g=>{
 let seed=187+k,r=()=> (seed=seed*16807%2147483647)/2147483647
 const ball=(x,y,z,a,b,c,n=6)=>g.sphere([x,y,z],[a,b,c],n)
 if(k===10){g.surface('stone',.83);for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){if(j===2&&r()<.31)continue;let x=i*.46+.19*(j%2),y=j*.198;g.color(.73+r()*.27);g.box([x-.226,y-.092,-.214],[x+.224,y+.115,.19+r()*.06],.049)}return}
 if(k===11||k===12){for(let n=0;n<10;n++){let a=n*2.4,x=.23*Math.cos(a),z=.23*Math.sin(a),h=(.65+.42*r())*(k===11?.59:1);g.color(.57,.07,128);g.cylinder([0,0,0],[x,h,z],.009,.005,4);for(let j=0;j<6;j++){g.color(.59,.06,131);ball(x*.65+.06*Math.cos(j),h*.56+j*.028,z*.65+.06*Math.sin(j),k===11?.05:.017,.019,.086,5);g.color(.8,.16,k===11?295:91);ball(x+.047*Math.cos(j),h+(k===11?j*.028:0),z+.047*Math.sin(j),.031,.025,.03,5)}}return}
 if(k<6){for(let i=0;i<13;i++){
 let a=i*2.4,h=[.58,.42,.51,.36,.55,.47][k]*(.56+r()*.62),x=Math.sin(a)*.26*r(),z=Math.cos(a)*.26*r()
 g.color(.43,.09,126);g.cylinder([0,0,0],[x,h,z],.009,.004,4)
 for(let j=1;j<7;j++){g.save();g.translate(x*j/8,h*j/8,z*j/8);g.rotate(-.46,a+j*3,0);g.color(.39+r()*.21,.082,118+k*4);let w=[.012,.035,.048,.026,.014,.022][k];g.quad([0,0,0],[w,.018,.059],[0,.02,.125],[-w,.018,.059]);g.restore()}
 for(let j=0;j<5;j++){g.color(.78,.151,[278,350,325,75,290,56][k]);ball(x+.029*Math.sin(j*1.26),h+(k===4?j*.029:.005),z+.029*Math.cos(j*1.26),.028,.023,.028,5)}g.color(.83,.15,85);ball(x,h+.016,z,.019,.016,.019,5)
 }return}
 if(k===9){g.surface('stone',1);g.color(.86);for(let i=0;i<5;i++)ball(r()*2-1,0,r()-.5,.4+r()*.6,.36+r(),.55,6);return}
 if(k!==8)return
 let H=.56
 g.surface('bark',1);g.color(.8);g.cylinder([0,-.46,0],[.08,H,0],H*.054,.056,9)
 for(let i=0;i<14;i++){let a=i*2.4,d=(.72)*(1-i/20),x=d*Math.sin(a),z=d*Math.cos(a),y=H*(.72+i*.037);g.surface('bark',1);g.cylinder([0,y*.69,0],[x,y,z],.043*H,.02,5);g.surface(null);g.metalness(12/255)
 for(let j=0;j<6;j++){
  const a2=a+j*2.4,dx=.36*Math.cos(a2),dz=.36*Math.sin(a2),dy=.05+.39*r(),h=.85+r()*.15
  g.color(.39,.069,71);g.cylinder([x,y,z],[x+dx,y+dy,z+dz],.012,.004,4)
  for(let u=1;u<8;u++){
   const m=u/8,b=a2+(u%2?1:-1)*1.05,X=x+dx*m,Y=y+dy*m,Z=z+dz*m,L=.12+.12*r(),A=L*Math.cos(b),B=L*Math.sin(b),v=.1*r(),mid=[X+.52*A,Y+v+.025,Z+.52*B],tip=[X+A,Y+v,Z+B]
   let light=(.42+.18*r())*h,hue=101+25*r();g.color(light,.082,hue)
   if(lod===1){for(let side of [-1,1]){
    const edge=(t,w)=>[X+A*t+side*B*w,Y+v*t+.014*Math.sin(t*3.14)+side*.008*Math.sin(i+j+u)*w*4,Z+B*t-side*A*w]
    let back=edge(.21,.18),rim=edge(.5,.258),front=edge(.79,.192),root=[X,Y,Z]
    g.tri(root,back,mid);g.tri(back,rim,mid);g.tri(rim,front,mid);g.tri(front,tip,mid)
    g.color(light+.096,.074,hue);const rib=[mid[0]+side*.018*B,mid[1]+.002,mid[2]-side*.018*A];g.tri(root,rib,mid);g.tri(mid,rib,tip);g.color(light,.082,hue)
   }continue}
   if(lod>2){if(u%2===0)continue;g.quad([X,Y,Z],[mid[0]+B*.38,mid[1],mid[2]-A*.38],tip,[mid[0]-B*.38,mid[1],mid[2]+A*.38]);continue}
   for(let side of [-1,1])g.quad([X,Y,Z],mid,tip,[X+.5*A+side*B*.26,Y+v*.72,Z+.5*B-side*A*.26])
  }
  if(j===2) {g.color(.82,.04,84);ball(x+dx,y+dy,z+dz,.028,.024,.028,5)}
 }
 g.metalness(0)}
},surfaces,undefined,lod)}

// Small pieces follow the actual hillside, including the distant tree roots.
import {column} from './land/ground.js'
export function step(t){if(t.grounded||t.sierra<6||t.sierra>10)return;t.grounded=true;const p=t.at;p.y=column(p.x,p.z)}
