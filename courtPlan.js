// One placement pass for the full court and its ridge silhouette. Keep the
// seeded choices in lockstep even where a small prop is skipped by the mesh.
import {roads,road,legs} from './circuit.js'
import {districts,yards} from './cantons.js'
import {bank} from './waters.js'
export function layout(i,place){let [,x,z]=roads[i],d=districts[i],seed=829+i*4513,R=()=>(seed=seed*16807%2147483647)/2147483647
 function put(u,v,k,a=0,f=1){if(k?.upland!==undefined||k>=20&&k<=30){let gap=(k?.upland!==undefined?3:k===23?4.9:k<=22?3.65:k>26?1:2.5)*f+1.65
 if(road(x+u,z+v)<gap){let [,,dx,dz]=legs[i][legs[i].length-1],side=u*dz-v*dx>0?1:-1;for(let n=0;n<18&&road(x+u,z+v)<gap;n++){u+=side*dz*.74;v-=side*dx*.74}if(road(x+u,z+v)<gap)return}}
 if(bank(x+u,z+v)<.48)return;return place(x+u,z+v,typeof k==='number'?{quarter:k}:k,a,f)}
 for(let line of d[6].split(';')){let [kind,u,v,a]=line.split(' ');u=+u;v=+v;a=+a
 if(kind==='r'){for(let j=0;j<3;j++)put(u+j*2,v+j,24,-.46,.9-j*.19);continue}
 put(u,v,kind==='t'?{upland:0}:{h:20,b:21,v:22,c:23}[kind],a)
 let X=u-3.2*Math.sin(a)+1.86*Math.cos(a),Z=v-3.2*Math.cos(a)-1.86*Math.sin(a)
 if(Math.abs(X)>2.7&&Math.abs(Z)>2.6)put(X,Z,[28,29,30][(i+Math.floor(R()*3))%3],a,.72+R()*.38)
 }
 if(i===3){for(let s of [-1,1])for(let j=0;j<3;j++)put(s*(10.5+j*5),-12,25);put(-3.9,-9,3,1.45,1)}
 const craft=d[5],side=[1,2,6,7,10,13,15,17,19,20,23].includes(i)?1:-1
 let cx=side*5.4,cz=-3.9
 if([2,3,9,13,17,20,21].includes(i)){cx=-3.2;cz=3.2}
 if(i===19||i===20||i===23){cx=5;cz=3}
 if(i===8){cx=6;cz=-4}
 if(i===6||i===1){cx=5.9;cz=-4.1}
 if(i===14||i===15){cx=4.6;cz=-4.5}
 if(i===4){cx=3;cz=4}
 const yard=yards[i]
 if(yard){
  for(const [kind,u,v,a] of yard.pieces)place(x+u,z+v,{quarter:kind},a,1)
  if(i===4)put(cx,cz,craft,Math.atan2(cx,cz),.93)
 }else{
 let focal=put(cx,cz,craft,Math.atan2(cx,cz),.93);if(focal){cx=focal.at.x-x;cz=focal.at.z-z}
 for(let j=0;j<5;j++){let a=j*1.37+i,u=cx+Math.sin(a)*2.53,v=cz+Math.cos(a)*2.53;if(Math.abs(u)>2&&Math.abs(v)>2.45)put(u,v,[30,28,29,29,30,26,28,29,30,27,29,29,30,28,27,30,28,27,27,27,28,28,27,28][i],a,.45+R()*.48)}
 for(let j=0;j<(i===5?6:3);j++){let a=i*.87+.1*R(),u=Math.sin(a)*10+Math.cos(a)*(j-1)*2.77,v=Math.cos(a)*10-Math.sin(a)*(j-1)*2.77;if(road(x+u,z+v)>3.9&&Math.abs(v)>2&&Math.abs(u)>4.6&&i!==3)put(u,v,i===5||i===0||i===23?26:24,a,.78+R()*.24)}
 }
 return {cx,cz,R}
}
