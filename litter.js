import {build,material} from 'lib/mesh'
import {column} from './land/ground.js'
import {depthAt} from './hydro.js'
import {climate} from './weather.js'
import {sound} from 'lib/sound'
export {attributes} from 'lib/mesh'
export const schema={vx:'f32',vy:'f32',vz:'f32',hit:'u8',wet:'bool'},local=true,pointerEvents='none',shader=material()
export function mesh(m){build(m,g=>{g.color(null);g.sphere([0,0,0],[.52,.38,.49],5)})}
export function step(o,dt){let a=o.litter,p=o.at;if(a.hit===2)return;p.x+=a.vx*dt;p.z+=a.vz*dt;a.vy-=dt*9.81;p.y+=dt*a.vy;o.rotation.z+=dt*7;let y=column(p.x,p.z)+.012+(a.wet?depthAt(p.x,p.z):0);if(p.y<y&&a.vy<0){p.y=y;a.vy*=-.29;a.vx*=.58;a.vz*=.58;a.hit++;if(a.wet)destroy(o)}}
export function impact(x,z,h,m,k,a){let s=Math.sin(a),c=Math.cos(a),n=Math.round((17+17*m)*Math.min(detail,1))
 for(let i=0;i<n;i++){let d=h*(.29+.61*Math.random()),u=x+s*d,v=z+c*d,b=Math.random()*6.28,r=Math.random()*.44*h;u+=r*Math.sin(b);v+=r*Math.cos(b);let y=column(u,v),water=depthAt(u,v),snow=climate(u,v).snow>.15,leaf=i%([4,2,3,2,4,3,5,6][k])===0,scale=.042+.082*Math.random(),speed=(.45+Math.random()*2)*m
 if(!i){sound(water?'cdn/sfx-heavy-log-splashes-into-water.mp3':'cdn/sfx-deep-heavy-tree-trunk-slams-into-forest-floor-branches-snap.mp3',[1,u,y,v],{gain:.54*m,rate:1.35-.32*m});spawn({at:[1,u,y+water+.18,v],passable:true,'fx/emit':{dust:water?0:2*m,mist:water?1:0,out:2,lasts:.59},ends:time.now+.32})}
 spawn({at:[1,u,y+water+.09,v],passable:true,rotation:[0,b,0],size:[scale,scale*(leaf?.14:1),scale*(leaf?(k===1||k===2?.19:.6):1)],color:leaf?[.47,.11,112]:water?[.75,.05,222]:snow?[.93,.02,245]:[.33+.13*Math.random(),.057,58],litter:{vx:s*.55+Math.sin(b)*speed,vz:c*.55+Math.cos(b)*speed,vy:1+Math.random()*3*m,wet:water>0},ends:time.now+2+Math.random()*3})}}
