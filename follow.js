import {steady} from './hold.js'
// A tool: where this device's camera (eye.js) stands and looks at each frame, behind walk.js, which has moved its player in that frame, so it goes exactly as they go: at their eyes, turned and tilted as their look is, through a jump too. While they ride it comes round to the way what carries them goes, and turns as that turns.
const EYES = .4; // of their height, how far over their middle their eyes are
// what they ride; the way it goes, eased, and the look's turn they got on with; the doorways' turn it has taken
let ride = null, yaw = 0, held = 0, turned = 0;
const W = new Float64Array(7);
on("frame", (now, dt) => {
  for (const eye of having("eye", "at", "rotation")) {
    const e = eye.eye, own = e.own, look = e.look, p = eye.at, r = eye.rotation;
    if (own === null || own.at === undefined || !worldPosition(own, W)) continue;
    // a doorway that turns who goes through it turns the look with them
    const far = own["portal/turned"] ?? 0; if (far !== turned) { look.turn += far - turned; turned = far; }
    if (own.at.parent !== ride) { const is = yaw + look.turn - held; ride = own.at.parent; if (ride === null) { look.turn = is; yaw = held = 0; } else { yaw = is; held = look.turn; } }
    if (ride !== null) { const by = W[4] - own.rotation.y - yaw; yaw += Math.atan2(Math.sin(by), Math.cos(by)) * Math.min(1, 4 * dt); }
    const u=(time.now-(own.settle??-1))/.34, settle=!own.keeper?.steady&&u>=0&&u<1?.027*Math.sin(u*Math.PI)*(1-u):0; p.space = W[0]; p.x = W[1]; p.y = W[2] + (own.size?.y ?? 0) * EYES - (own.restDip||0)+settle; p.z = W[3]; r.x = look.tilt; r.y = yaw + look.turn - held;r.z=0
    steady(own,p,r,dt)
    const d=own.reverie
    if(d){p.x=d.x;p.y=d.y;p.z=d.z;r.y=d.yaw;r.x=d.pitch;r.z=me.reduceMotion?0:.064*Math.sin(d.a*6.28);continue}
    if(own.doze&&!me.reduceMotion){
      const phase=own.sink, tired=own.tired||0
      const step=(a,b)=>{const v=Math.min(1,Math.max(0,(phase-a)/(b-a)));return v*v*(3-2*v)}
      const sit=step(.05,.39), recline=step(.46,.96),turn=step(.23,.83),drop=step(.08,.34)-step(.42,.63),breath=Math.sin(time.now*3.4)*(.009+.017*tired)
      p.x+=(-7.04-p.x)*sit-.34*recline;p.z+=(16.25-p.z)*sit+.76*recline
      p.y+=(1.23-p.y)*sit-.26*recline-(.04+.09*tired)*drop+breath*sit
      r.y+=Math.atan2(Math.sin(-1-r.y),Math.cos(-1-r.y))*turn
      r.x+=(-.62-r.x)*sit-(.12+.19*tired)*drop+.86*recline+breath*sit
      r.z=.09*drop+1.04*recline-.07*step(.93,1)
    }
  }
  if (ride === null) return "rest"; // until a tick, the hand or a write: whatever moved it, it is laid again
});
