import {alarm} from './visitor.js'
import { sound } from 'lib/sound'
export const schema={kind:'u8'}
export const local=true
const {sin,cos,atan2,PI,min,max}=Math
function ease(a){a=max(0,min(1,a));return a*a*(3-2*a)}
function part(k){return spawn({faunaSkin:k,at:[1,0,-10,0],size:[1,1,1],rotation:[0,0,0],passable:true})}
function pose(t,o,x,y,z,pitch=0,yaw=0,bank=0){
 const a=t.rotation.y,c=cos(a),s=sin(a)
 o.at=[1,t.at.x+x*c+z*s,t.at.y+y,t.at.z+z*c-x*s]
 o.rotation=[pitch,a+yaw,bank]
}
function hare(t,b,dt,h){
 let d=30,dx=0,dz=0
 for(const p of near(t,6,'player')){dx=t.at.x-p.at.x;dz=t.at.z-p.at.z;d=Math.hypot(dx,dz)}
 const flee=d<6&&alarm(t,{x:t.at.x-dx,z:t.at.z-dz,y:t.at.y+1.55},3.1)
 if(b.left<=0 && (h>b.wait||flee)){
 // The open strip between the cottage and the oaks is convex. Pick the clearest line away, even when cornered.
 let best=-100
 for(let i=0;i<16;i++){
 const a=i*PI/8+h,reach=flee?4.9:1.25
 let x=max(-1.6,min(3.21,t.at.x+cos(a)*reach))-t.at.x,z=max(11.94,min(21.9,t.at.z+sin(a)*reach))-t.at.z
 let len=Math.hypot(x,z);if(len<.67)continue
 let score=(flee?(x*dx+z*dz)/len+len*.53:len*.45)+Math.random()*.68
 if(score>best){best=score;b.x=x/len;b.z=z/len;b.left=len}
 }
 b.speed=flee?5.6:1.6;b.stride=b.left/Math.max(1,Math.round(b.left/(flee?1.44:.66)))
 if(flee&&h>b.quiet){sound('cdn/sfx-quick-short-scurry-small-animal-bounding-through-dry-grass.mp3',t,{gain:.32});b.quiet=h+5}
 }
 let leap=0,stretch=0
 if(b.left>0){
 let diff=atan2(-b.x,-b.z)-t.rotation.y
 diff=atan2(sin(diff),cos(diff));t.rotation.y+=max(-dt*22,min(dt*22,diff))
 if(Math.abs(diff)<.34){
 const dist=min(b.left,b.speed*dt);b.left-=dist;t.at.x+=dist*b.x;t.at.z+=dist*b.z
 let f=b.left/b.stride%1
 leap=sin(PI*f);stretch=sin(2*PI*f)
 if(!b.left)b.wait=h+3+Math.random()*8
 }
 }
 let graze=(b.left||d<4.6||h<b.wait-8)?0:ease(.65+sin(h*1.42)*.96)
 b.nod+=(graze-b.nod)*min(1,dt*7)
 let n=b.nod,run=b.left?1:0
 t.at.y=.008+leap*(b.speed>2?.162:.069)
 pose(t,b.body,0,.164+.004*sin(h*6),0,.13*stretch-.18*n)
 pose(t,b.head,0,.265-.154*n+.006*sin(h*6)+n*.008*sin(h*25)-.045*run,-.168-.061*n,-.82*n-.13*run,.31*sin(h*1.85)*(1-run))
 for(let i=0;i<2;i++){
 let s=i*2-1
 pose(t,b.feet[i],s*.06,.15,.097+.04*stretch,-.79*leap)
 pose(t,b.feet[i+2],s*.048,.124,-.119,.61*leap)
 }
}
function owl(t,b,h){
 // Eave to south wall, low hunting pass to the north on the outward leg.
 let u=min(1,max(0,(h-b.wait)/3.25)),q=b.wall?1-u:u
 q=q*q*(3-2*q);let air=sin(PI*q),spread=ease(air*6),flap=sin(36*u)*(.71-.62*ease((air-.44)*2))
 let turn=atan2(-9.38,-(6.53-14.2*cos(PI*q)))+(b.wall?PI:0)
 t.at=[1,-5.62+9.38*q,2.9-.56*q-.96*air+.44*sin(2*PI*q)**2+.064*flap*spread,2.62+6.53*q-4.52*air]
 let perch=b.wall?0:-1.57
 t.rotation.y=perch+atan2(sin(turn-perch),cos(turn-perch))*ease(u*9)
 let land=b.wall?-1.57:0; t.rotation.y+=atan2(sin(land-t.rotation.y),cos(land-t.rotation.y))*ease(10*u-9)
 let tilt=-spread*(.86+.34*cos(u*PI))
 pose(t,b.body,0,.142,0,tilt)
 pose(t,b.head,0,.142+.123*cos(tilt),.123*sin(tilt)-.022,tilt*.15,(1-spread)*1.25*Math.tanh(sin(1.53*h)*3)*cos(h*.34),.14*sin(h*2.4)*(1-spread))
 for(let i=0;i<2;i++){
 let s=2*i-1,w=b.feet[i]
 w.size.x=.43+.57*spread;w.size.z=.53+.47*spread
 pose(t,w,s*.061,.164,.008,-.12,s*(spread-1)*1.51,s*(flap*spread-1.09*(1-spread)))
 }
 if(u>0&&u<1&&!b.aloft){sound('cdn/sfx-brief-quiet-feather-wing-flutter-large-bird-taking-flight.mp3',t,{gain:.26});b.aloft=true}
 if(u===1){b.wall=!b.wall;b.aloft=false;b.wait=h+17+Math.random()*21;if(h>=(b.nextCall||0)){b.call=h+6+Math.random()*7;b.nextCall=h+55+Math.random()*48}}
 if(h>b.call){sound('cdn/sfx-one-distant-wild-barn-owl-raspy-screech-outdoor-night.mp3',t,{gain:.2});b.call=Infinity}
}
export function step(t,dt){
 let rabbit=t.fauna.kind===1,j=rabbit?1:5,h=time.now
 if(!t.homeFlock)t.homeFlock={body:part(j),head:part(j+1),feet:rabbit?[part(3),part(3),part(4),part(4)]:[part(7),part(8)],wait:h+(rabbit?5:13),call:Infinity,left:0,nod:0,quiet:0}
 const b=t.homeFlock,c=mainCamera
 if(c?.at&&c.rotation){
  const x=t.at.x-c.at.x,z=t.at.z-c.at.z,a=c.rotation.y
  const behind=x*Math.sin(a)+z*Math.cos(a)>2&&Math.abs(c.rotation.x)<.62
  // Continue flight, calls and fleeing. Only slow distant idle poses.
  if((behind||x*x+z*z>196)&&!b.left&&!b.aloft&&h<b.wait&&h<b.call&&h<(b.refresh||0))return
  b.refresh=h+.14
 }
 if(rabbit)hare(t,t.homeFlock,dt,h);else {if(!b.aloft&&h<b.wait&&c?.at&&Math.hypot(c.at.x-t.at.x,c.at.z-t.at.z)<2.9)b.wait=Math.min(b.wait,h+.35);owl(t,t.homeFlock,h)}
}
