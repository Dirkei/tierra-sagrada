import {press} from './lowGrowth.js'
import {column} from './land/ground.js'
export const schema={active:'f32',left:'vec3f',right:'vec3f',grip:'f32',bend:'f32'}
export const local=true
// Facing inward: local forward follows the rail, local right runs across it.
export function plant(o,side,x,z,rail,dt){
 if(!o.porter){o.porter={active:1};return}
 const p=o.porter,base=column(x,z)
 o.at.y=base-.008
 const state=o.feet||(o.feet={})
 const dx=x-(state.x??x),dz=z-(state.z??z),d=Math.hypot(dx,dz)
 state.x=x;state.z=z
 for(const s of [-1,1]){
  const name=s<0?'left':'right',a=x-side*.031,b=z-side*s*.108
  let f=state[name]
  if(!f||d>.4)f=state[name]={x:a,z:b}
  const gap=Math.hypot(a-f.x,b-f.z)
  if(!state.swing&&gap>.145&&(state.last!==name||gap>.255)){state.swing=name;state.u=0;state.ax=f.x;state.az=f.z}
  let lift=0
  if(state.swing===name){
   const u=state.u=Math.min(1,state.u+Math.max(dt*5,d/.205)),v=u*u*(3-2*u)
   const lead=d>.001?.105/d:0
   f.x=state.ax+(a+dx*lead-state.ax)*v;f.z=state.az+(b+dz*lead-state.az)*v
   lift=.071*Math.sin(Math.PI*u)
   if(u>=1){state.last=name;state.swing=null;press(f.x,f.z,1)}
  }
  const r=Math.hypot(f.x-a,f.z-b)
  if(r>.295){f.x=a+(f.x-a)*.295/r;f.z=b+(f.z-b)*.295/r}
  p[name]=[-side*(f.z-b),column(f.x,f.z)-base+lift,side*(f.x-a)]
 }
 p.grip=rail-o.at.y-.784
 p.bend=Math.min(0,p.grip*.62)
}
