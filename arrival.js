import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
export {attributes} from 'lib/mesh'
export const shader=material().replace("toWorld(v.at, k)","toWorld(foldWing(v.at,k), k)")+`
fn foldWing(point:vec3f,k:Thing)->vec3f{
 var p=point;
 let wing=max(0.,abs(p.x)-.085);
 let beat=sin(camera.time*13.+at_z(k)*.37+size_z(k)*23.-wing*1.5);
 p.y+=wing*(.85*beat+.12);
 p.x*=1.-.21*beat*beat*smoothstep(.08,.34,abs(p.x));
 return p;
}`
export const schema='bool'
export const local=true
export function mesh(m,lod,t){build(m,g=>{
 g.color(.32,.022,252);g.sphere([0,0,0],[.094,.103,.248],10);g.sphere([0,.065,.208],.093,9);g.cylinder([0,.051,.24],[0,.041,.37],.045,.004,6)
 for(let s of [-1,1]){
 g.tri([0,0,-.08],[s*.112,.035,-.405],[0,.02,-.34]);
 g.color(.36,.029,255);g.hull([[s*.032,0,.15],[s*.035,.02,-.16],[s*.31,.055,.16],[s*.36,.067,-.12],[s*.29,.025,.04]])
 for(let j=0;j<7;j++){let p=.155-.044*j,w=.731-.011*j*j;g.color(.285+j*.009,.021,254);g.quad([s*.29,.06,p],[s*w,.03,p-.133],[s*(w-.025),.01,p-.168],[s*.29,.03,p-.053])}
 }
})}
let start=null,flying=[],bell=false
export function step(dt){
 if(start===null) start=time.now
 let a=time.now-start
 if(a>14&&flying.length===0)return
 if(a>2.8&&!bell){bell=true;sound('cdn/sfx-resonant-heavy-medieval-single-church-bell-toll-long-outdoor-echo.mp3',[1,-1,6,-10],{gain:.83});sound('cdn/sfx-hundreds-crows-crying-and-flapping-wings-passing-overhead.mp3',null,{gain:.52});
 for(let i=0;i<208;i++){
 let u=Math.sin(i*351)*.5+.5,v=(i*.618)%1,b=2.97+3.18*(i/208),w=1.05+.76*v
 let body=spawn({arrival:true,passable:true,at:[1,0,-4,-9],rotation:[0,0,0],size:[w,w,w],ends:time.now+10})
 flying.push({body,u,v,b,w,i})
 }
 }
 if(a>12.6){flying=[];return}
 for(const {body,u,v,b,w,i} of flying){let p=(a-b)*.43;if(p<0||p>2.32)continue;let f=Math.sin(a*24+i*5),h=p<.58?Math.sin(p*2.65):1;
 body.at.x=(u-.5)*(9-6.4*h)+Math.sin(p*4+i)*1.0+2*p-1.64;body.at.z=-9.1+p*9;body.at.y=.2+Math.sin(p*3.85)*.84+1.95*h+v*(1.05+.68*h)+.14*f+Math.max(0,p-.91)*8
 body.rotation.x=-.36*Math.cos(p*5);body.rotation.z=.26*Math.sin(i+p*5);body.rotation.y=.15+.3*Math.cos(p*4+i);body.size.x=w;body.size.y=w
 }
}
