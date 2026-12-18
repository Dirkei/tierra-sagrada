import {workBounds} from './cantons.js'
// Keeper radius .30. Resolve only nearby footprints, leaving crowns and leaves free.
function stonePattern(){
const rocks=[]
let seed=196
const r=()=> (seed=seed*16807%2147483647)/2147483647
for(let i=0;i<5;i++)rocks.push([2*r()-1,r()-.5,.4+.6*r(),.36+r()])
return rocks
}
const rocks=stonePattern()
export function footing(t,oldX,oldZ){
 const p=t.at
 let x=p.x,z=p.z
 function disc(a,b,w){let dx=x-a,dz=z-b,d=Math.hypot(dx,dz);if(d>=w)return
 if(d<.00001){dx=oldX-a;dz=oldZ-b;d=Math.hypot(dx,dz);if(!d){dx=1;d=1}}
 x=a+dx*w/d;z=b+dz*w/d}
 function box(a,b,w,h,c=1,s=0){let dx=x-a,dz=z-b,u=dx*c-dz*s,v=dx*s+dz*c
 let i=w+.28-Math.abs(u),j=h+.28-Math.abs(v);if(i<=0||j<=0)return
 if(i<j){let q=u<0?-i:i;x+=c*q;z-=s*q}else{let q=v<0?-j:j;x+=s*q;z+=c*q}}
 for(let o of near(t,3,'canopy','at'))if(!o.grove&&!o.riparian&&o.sierra===undefined&&!o.coppiceWood)disc(o.at.x,o.at.z,.29+.24*o.size.x)
 for(let o of near(t,4.5,'sierra','at')){
 let k=o.sierra;if(k<6||k>10)continue
 let a=o.at.x,b=o.at.z,f=o.size.x
 if(k<9){disc(a,b,.29+f*(k===6?.25:k===7?.22:.65));continue}
 let angle=o.rotation?.y||0,c=Math.cos(angle),s=Math.sin(angle)
 if(k===10)box(a+.09*f*c,b-.09*f*s,1.22*f,.21*f,c,s)
 else for(let [u,v,w,h] of rocks){let X=a+f*(c*u+s*v),Z=b+f*(c*v-s*u),dx=x-X,dz=z-Z
 if(p.y-.9>o.at.y+h*f+.08)continue
 let theta=Math.atan2(dx*s+dz*c,dx*c-dz*s);disc(X,Z,.28+f*.95/Math.hypot(Math.cos(theta)/w,Math.sin(theta)/.55))}
 }
 for(let o of near(t,3,'coppiceWood','at')){let k=o.coppiceWood.form
 if(k>=5)disc(o.at.x,o.at.z,.29+.255*o.size.x)
 if(k===4){let a=o.rotation.y;box(o.at.x+.94*Math.sin(a),o.at.z+.94*Math.cos(a),.45,.51,Math.cos(a),Math.sin(a))}}
 for(let o of near(t,2,"stations","bearer","at"))disc(o.at.x,o.at.z,.54)
 for(let o of near(t,2,"riparian","at"))disc(o.at.x,o.at.z,.29+.24*o.size.x)
 for(let o of near(t,6,"bankwork","at")){let a=o.at.x,b=o.at.z
  if(o.bankwork===1){box(a-3.15,b,1.69,.35);box(a,b,1.51,1.93);box(a,b-3.44,1.06,1.59)}
  if(o.bankwork===3){box(a-2.19,b,1.24,2.46);box(a,b,.69,1.99)}
 }
 disc(1.37,6.46,.53)
 for(let o of near(t,2,"procession","at"))if(o.procession>=6&&o.procession<=10)disc(o.at.x-.9,o.at.z,.39)
 for(let o of near(t,5,"stations","procession","at")){let a=o.at.x,b=o.at.z,i=o.procession;if(i===25)disc(a,b,.42);else if(i>=19)box(a,b,.92,.41);else if(i<4)box(a,b,1.4,.38);else box(a,b,1.67,1.64)}
 for(let o of near(t,7,'quarter','at')){let k=o.quarter,q=o.rotation.y
 const bounds=workBounds[k-32]
 if(bounds)box(o.at.x,o.at.z,bounds[0]*o.size.x,bounds[1]*o.size.x,Math.cos(q),Math.sin(q))
 if(k>=20&&k<=26)box(o.at.x,o.at.z,[2.68,2.68,2,2.68,1.8,2.5,1.45][k-20]*o.size.x,[2.32,2.32,2,3.85,.375,.6,.08][k-20]*o.size.x,Math.cos(q),Math.sin(q))}
 for(let o of near(t,6,"upland","at")){let q=o.rotation.y,r=o.upland?2.55:2;box(o.at.x,o.at.z,r,r,Math.cos(q),Math.sin(q))}
 for(let o of near(t,7,'grove','at')){let k=o.grove.kind,f=o.size.x,a=o.at.x,b=o.at.z
 if(k===7){let q=o.rotation.y;box(a,b,3*f,2.5*f,Math.cos(q),Math.sin(q))}
 else if(k>1)disc(a,b,.29+f*(k===6?.19:k===5?.51:k===3?.17:.08))}
 if(x> -11&&x<22&&z<9&&z> -10){
 // Only the bier at rest by the chapel, never cloth, a load or the moving frame.
 if(t.keeper&&t.keeper.day<4&&(t.keeper.stage<9||t.keeper.stage===15||t.keeper.stage===16))box(0,-5.95,1.29,.34)
 for(let o of near(t,2,'relics','at'))if(o.relics.kind===6&&o.at.y>-.1)disc(o.at.x,o.at.z,.37)
 if(x< -5&&z>0){disc(-9.87,6.31,.58);box(-9.8,4.84,.51,.58);disc(-5.98,.74,.39);disc(-5.98,8.22,.39);disc(-10.29,1.96,.4);disc(-10.29,7.04,.4)}
 }
 if(x<0&&z>10&&z<24){
 for(let o of near(t,4,'husbandry','at')){let k=o.husbandry,a=o.at.x,b=o.at.z,q=o.rotation.y,c=Math.cos(q),s=Math.sin(q)
 if(k===0){box(a-.96,b,.04,1.94);for(let sign of [-1,1]){box(a,b+sign*1.92,.96,.04);box(a+.96,b+sign*1.28,.04,.64)}}
 if(k===1)box(a,b+.02,.83,.37,c,s)
 if(k===2){disc(a,b,.68);disc(a+.62*c-.36*s,b-.62*s-.36*c,.47)}
 if(k===3){disc(a,b-1.65,.33);disc(a,b+1.65,.33)}
 if(k===5)disc(a,b,.59)
 }
 if(z<22.5){disc(-5,22.22,.88);for(let side of [-1,1])box(-5+side*1.45,22.26,.765,.46)}
 }
 p.x=x;p.z=z
}
