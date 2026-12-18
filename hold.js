// Record grips in keeper space, not in world space. The view may turn
// several frames between poses; never interpolate across a corner in world space.
export const schema={carrySway:'range'}
export const local=true
const feel=spawn({hold:{carrySway:{value:22,min:0,max:100}}})
const grips=[]
export function capture(t,k,parts,work,stow){
 grips.length=0
 if(t.doze||t.reverie)return
 const a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),p=t.at
 function bind(id,shoulder=false){const o=parts.get(id);if(!o?.at||!o.rotation)return
 const x=o.at.x-p.x,z=o.at.z-p.z
 grips.push({o,right:c*x-s*z,forward:-s*x-c*z,height:o.at.y-p.y-.72,yaw:o.rotation.y-a,shoulder})}
 if(k.armful)for(let i=0;i<k.armful-(stow?1:0);i++)bind('armSplit'+i)
 if(k.phaseRoad===3&&!k.cart)bind('roadbundle',true)
 if(!work){if(k.stage===5)bind('parcel');if(k.stage===18)bind('load');bind('gauntlet',k.phaseRoad===3&&!k.cart);bind('offhand');bind('hatchet');bind('blade')}
}
let last=0,drift=0,breath=0
export function steady(t,p,r,dt){
 const delta=r.y-last;last=r.y
 if(!grips.length||t.doze||t.reverie){drift=breath=0;return}
 let amount=.22
 if(me.reduceMotion)amount=0
 else for(const setting of having('hold')){amount=setting.hold.carrySway.value*.01;break}
 drift=Math.max(-.078,Math.min(.078,drift-Math.atan2(Math.sin(delta),Math.cos(delta))*.24))*Math.exp(-dt*11)
 breath+=(Math.min(1,Math.hypot(t.velocity?.x||0,t.velocity?.z||0)*.5)-breath)*(1-Math.exp(-dt*6))
 const a=r.y+amount*drift,c=Math.cos(a),s=Math.sin(a),bob=amount*breath*.018*Math.sin(time.now*5)
 for(const g of grips){let o=g.o;if(!o?.at)continue
 const tilt=g.shoulder?0:Math.max(-.38,Math.min(.62,r.x*.74)),u=Math.cos(tilt),v=Math.sin(tilt),f=g.forward*u-g.height*v
 o.at.x=p.x+c*g.right-s*f;o.at.z=p.z-s*g.right-c*f;o.at.y=p.y+g.height*u+g.forward*v+bob
 o.rotation.y=a+g.yaw
 }
}
