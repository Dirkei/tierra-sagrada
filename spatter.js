// Local only. A bead and its breaking tip share one launch and the same mesh.
import {build,material} from 'lib/mesh'
import {column} from './land/ground.js'
export {attributes} from 'lib/mesh'
export const schema={vx:'f32',vy:'f32',vz:'f32',floor:'f32',life:'f32',r:'f32',pitch:'f32',spin:'f32',tip:'bool'},local=true,pointerEvents='none',shader=material()
export function mesh(m){build(m,g=>{g.color(null);g.roughness(.69);g.sphere([0,0,0],[.49,.57,.43],5)})}
let budget=0,frame=-1
export function spray(s,h,a,side,force){
 if(!(s.spray>0&&force>0))return 0
 if(frame!==time.now){frame=time.now;budget=detail<.68?6:12}
 const wet=s.kind==='water',flake=s.kind==='snow'||s.kind==='frozen',strength=force*s.spray
 // Let weak contacts taper to invisible instead of switching from three
 // solid clods to nothing as the path dries. Keep silhouettes legible.
 const intensity=Math.min(1,s.spray*2.05)
 const n=Math.min(budget,Math.ceil((2+strength*4)*intensity*Math.min(1,detail)))
 if(!n)return 0
 budget-=n
 const c=Math.cos(a),b=Math.sin(a),x=s.x+.047*c*side,z=s.z-.047*b*side
 // One short uphill probe per impact, not terrain queries for every flying fleck.
 const rise=Math.max(0,column(x+.22*c*side+.12*b,z-.22*b*side+.12*c)-h)*4
 for(let i=0;i<n;i++){
  const tip=i%2===1,seed=(s.x*3+s.z*7+(i>>1)*2.4+time.now)*2.61
  const u=.5+.5*Math.sin(seed),v=.5+.5*Math.cos(seed*2.7)
  const r=(wet?.013+.013*u:flake?.019+.016*u:.018+.019*u)*(tip?.56:1)*intensity
  const speed=(wet?1.18:flake?.82:.63)*(.69+.49*strength)
  const out=side*speed*(.38+.51*v),back=speed*(.16+.43*u)
  const vx=out*c+back*b,vz=-out*b+back*c,travel=Math.hypot(out,back)
  const vy=(wet?1.42:flake?1.14:1.06)*(.65+.68*strength+.37*(1-v))
  const life=2*vy/(flake?7.3:9.8)*(tip?.81:1)
  const spin=wet?0:(flake?9:18)*(u*2-1),pitch=rise*travel
  spawn({at:[1,x,h+.024,z],rotation:[wet?Math.atan2(travel,vy):u,Math.atan2(vx,vz),0],spatter:{vx,vy,vz,floor:h,life,r,pitch,spin,tip},passable:true,ends:time.now+life,size:[r,r*(wet?2:flake?.52:.81),r],color:wet?[.6+.18*v,.028,215]:flake?[.72+.12*u,.017,235]:[.29+.14*v,.047,59]})
 }
 return n
}
export function step(o,dt){
 const a=o.spatter,t=a.life-(o.ends-time.now)
 if(t>=a.life||!a.life){destroy(o);return}
 const f=Math.max(0,t/a.life),split=a.tip?Math.min(1,Math.max(0,(t-.035)*25)):0
 // A thin tip peels behind the main bead, never back through the contact.
 const d=dt*(1-.48*split),floor=a.floor+a.pitch*d
 a.floor=floor
 o.at.x+=a.vx*d;o.at.z+=a.vz*d
 o.at.y=floor+.024*(1-f)+a.vy*t*(1-f)
 const r=a.r*Math.min(1,(1-f)*(a.tip?1.6:2.6))
 o.size.x=r;o.size.z=r
 if(a.spin===0){
  o.rotation.x=Math.atan2(Math.hypot(a.vx,a.vz),a.vy*(1-2*f)+a.pitch)
  o.size.y=r*(1+Math.abs(1-2*f))
 }else{
  o.rotation.x+=a.spin*dt
  o.size.y=r*(Math.abs(a.spin)<=9?.52:.81)
 }
}
