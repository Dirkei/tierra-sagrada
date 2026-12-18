// A district is a single passable shape beyond the working streets. Geometry
// sits at the same surveyed foundations as the close parts, never on a flat pad.
import {layout} from './courtPlan.js'
import {roads} from './circuit.js'
import {column} from './land/ground.js'
import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const schema='u8',bounds=[84,40,84],pointerEvents='none',shader=material(surfaces)
function block(g,x,y,z,w,h,d){
 const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h/2,l=y-h/2
 g.quad([a,t,c],[a,t,e],[b,t,e],[b,t,c]);g.quad([a,l,c],[b,l,c],[b,l,e],[a,l,e])
 for(const [u,v,U,V] of [[a,c,a,e],[a,e,b,e],[b,e,b,c],[b,c,a,c]])g.quad([u,l,v],[U,l,V],[U,t,V],[u,t,v])
}
function stack(g,r,h,R,H){
 const ring=(i,y,f)=>[Math.sin(i*Math.PI/4)*f,y,Math.cos(i*Math.PI/4)*f]
 for(let i=0;i<8;i++){const j=(i+1)%8;g.quad(ring(i,h,r),ring(j,h,r),ring(j,H,R),ring(i,H,R))}
}
function shape(g,k){
 const mat=(s,v=.9)=>{g.surface(s,1.85);g.color(v)},b=(...a)=>block(g,...a)
 if(k===-1){g.color(.76,.055,82);for(let s of [-1,1]){g.quad([0,3,-2],[0,3,2],[s*2,0,2],[s*2,0,-2]);g.tri([0,3,2],[s*2,0,2],[s*.72,0,2])}return}
 if(k===1||k===14){mat(k===1?'soil':'stone',k===1?.47:1);stack(g,2.21,-.5,1.96,1);stack(g,1.96,1,.51,2.1);mat('clay');stack(g,.56,1.94,.45,2.68);return}
 if(k===24||k===25){const high=k===25;mat('stone');b(0,high?2:.3,0,high?5:3.6,high?7:2,high?1.2:.75);for(let i=-2;i<=2;i++)b(i*(high?1:.68),high?6:1.35,0,high?.59:.62,high?1:.25,high?1.21:.81);return}
 if(k===33||k===38||k===34){const mill=k===34;mat('oak',.78);for(let s of [-1,1])b(s*(mill?1.04:1.48),1.31,.44,.17,2.62,.17)
 if(!mill){b(0,.57,0,3.52,.112,1.58);if(k===38)mat('wall');b(0,1.38,-.72,3.48,k===38?2.2:1.44,.16)}
 if(mill)mat('roof');g.save();g.translate(0,mill?2.82:2.63,mill?-.37:.7);g.rotate(mill?-.184:.17,0,0);b(0,0,0,mill?3.07:3.86,.12,mill?2.5:3.76);g.restore();return}
 if(k===26||k===50||k===51){mat('oak');for(let s of [-1,1])b(s*1.44,.33,0,.15,1.86,.15);for(let y of [.42,.99])b(0,y,0,3.06,.14,.12);return}
 if(k===8||k===9||k===15||k===17||k===18){mat('stone');b(0,1,0,.58,3.3,.56);b(0,2.6,0,1,.25,.9);mat('oak');b(0,3.32,0,.16,1.4,.17);b(0,3.55,0,.89,.14,.16);return}
 if(k<20||k>23)return
 const tower=k===22,church=k===23,H=[3,5.8,10,5][k-20],w=tower?2:2.68,d=church?3.85:2.32
 mat('stone');b(0,.05,0,2*w,3.4,2*d);mat(tower?'stone':'wall',k===20?.78:.98);b(0,(H+1.4)/2,0,2*w+.06,H-1.4,2*d+.05)
 for(const s of [-1,1]){
  if(tower){mat('stone');for(let i=-2;i<=2;i++){b(i*.85,H+.45,s*1.85,.55,.95,.43);if(Math.abs(i)<2)b(s*1.85,H+.45,i*.85,.43,.95,.55)}}
  else {mat('wall');g.tri([-w,H,s*d],[w,H,s*d],[0,H+1.65,s*d]);mat('roof');g.quad([0,H+1.79,-d-.4],[0,H+1.79,d+.4],[s*(w+.42),H-.08,d+.4],[s*(w+.42),H-.08,-d-.4]);mat('oak');b(s*(w+.27),H-.16,0,.17,.22,2*d+.76)}
  g.surface(null);g.color(.72,.108,66);g.emissive(.85,.11,68,.39)
  for(let j=tower?0:1;j<H-1;j+=3)g.quad([s*w*.55-.29,j+.55,-d-.17],[s*w*.55+.29,j+.55,-d-.17],[s*w*.55+.29,j+1.45,-d-.17],[s*w*.55-.29,j+1.45,-d-.17])
  g.emissive(0,0,0,0)
 }
 mat('oak',.55);b(0,1,-d-.13,1.33,2.24,.23)
 if(church){mat('stone');for(let s of [-1,1])b(s*.51,7,-d,.35,2,.6);b(0,8,-d,1.54,.38,.75);mat('oak');b(0,8.68,-d,.12,1.47,.18);b(0,8.88,-d,.91,.13,.15)}else if(!tower){mat('clay');b(-1.36,H+1,1,.71,2.38,.67);b(-1.36,H+2.1,1,.84,.24,.8)}
}
export function mesh(m,lod,t){const i=t.skyline,[,X,Z]=roads[i],Y=column(X,Z)
 build(m,g=>{g.flat();layout(i,(x,z,q,a,f)=>{
  g.save();g.translate(x-X,column(x,z)-Y,z-Z);g.rotate(0,a,0);g.scale(f,f,f);shape(g,q.quarter??-1);g.restore()
  return {at:{x,z}}
 })},surfaces)
}
