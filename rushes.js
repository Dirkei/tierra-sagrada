import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=4,shader=material().replace('c.normal = worldNormal',`c.at+=greenSway(c.at,toWorld(vec3f(0.),k),false,true);c.normal = worldNormal`)
export function mesh(m){build(m,g=>{
 for(let i=0;i<21;i++){
  const a=i*2.4,d=.46*Math.sqrt((i+1)/21),s=Math.sin(a),c=Math.cos(a),x=d*s,z=d*c,h=.68+.34*Math.sin(i*15)
  const section=(u,w)=>[-1,1].map(sign=>[x*(1+.54*u*u)+sign*c*w,h*u,z*(1+.54*u*u)-sign*s*w])
  let [l,r]=section(-.46,.023)
  for(let j=0;j<3;j++){
   const [L,R]=section(j*.34,[.032,.029,.018][j]);g.color(.37+.079*j+.06*c,.086,107+j*2);g.quad(l,r,R,L);l=L;r=R
  }
  g.tri(l,r,section(1,0)[0])
  if(i%4)continue
  // A deep brown female spike tapers to the exposed central stem.
  const ring=(y,radius)=>Array.from({length:9},(_,j)=>[x+radius*Math.cos(j*6.283185/9),y,z+radius*Math.sin(j*6.283185/9)])
  let prev=ring(-.2,.013)
  for(const [y,radius,tone] of [[h-.17,.008,.53],[h-.157,.024,.32],[h-.14,.028,.38],[h+.007,.025,.395],[h+.024,.014,.46],[h+.026,.003,.44],[h+.068,0,.6]]){
   const next=ring(y,radius);g.color(tone+.027*c,.073,radius===.008?104:51)
   for(let j=0;j<9;j++){const n=(j+1)%9;if(radius)g.quad(prev[j],prev[n],next[n],next[j]);else g.tri(prev[j],prev[n],next[j])}prev=next
  }
 }
})}
