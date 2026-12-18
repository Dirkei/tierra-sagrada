import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
export {attributes} from 'lib/mesh'
import {beast} from './anatomy.js'
export const shader=material().replace('c.normal = worldNormal',`if(pollinator(k)==1.){c.at.y+=abs(v.at.x)*sin(camera.time*94.);}else{c.at.x+=smoothstep(.045,.27,v.at.z)*.025*sin(camera.time*6.);}c.normal = worldNormal`),schema='u8',bounds=1,local=true
export function mesh(m,lod,t){let k=t.pollinator;build(m,g=>beast(g,k===1?10:11))}
export function step(t,dt){if(!mainCamera)return;let p=mainCamera.at,b=t.pollinator===1;if(!t.base)t.base=[t.at.x,t.at.z];let [a,z]=t.base,d=Math.hypot(p.x-t.at.x,p.z-t.at.z);if(d>13)return
 let h=time.now;if(h>=(t.stop||0)||d<1.6&&!t.skittish){t.skittish=d<1.6;let A=t.skittish?Math.atan2(z-p.z,a-p.x):Math.random()*6.28;t.goal=[a+Math.cos(A),z+Math.sin(A)];t.stop=h+(b?3:6)+Math.random()*5}
 if(!t.goal)return;let x=t.goal[0]-t.at.x,v=t.goal[1]-t.at.z,l=Math.hypot(x,v);if(l>.02){let r=Math.min(1,dt*(b?.82:1.9)/l);t.at.x+=r*x;t.at.z+=r*v;t.rotation.y=Math.atan2(-x,-v);if(d<3&&!(h<t.nextCall)){sound(b?'cdn/sfx-honeybee-soft-flying-past-flowers.mp3':'cdn/sfx-small-lizard-scurry-dry-leaves.mp3',t,{gain:.18});t.nextCall=h+17}}
 t.at.y=b?.39+.28*Math.min(1,l*3)+.034*Math.sin(h*15):.029}
