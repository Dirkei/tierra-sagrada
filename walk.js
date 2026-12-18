import {boots} from './tread.js'
import {sound} from 'lib/sound'
import {plot} from "./register.js"
import {footing} from "./footing.js"
import {column} from './land/ground.js'
import {doorBlock} from './hutdoor.js'
// A player's hand on their person (you.yml), and the step that walks them. The stick walks their person the way this device's camera looks, at a walk under a soft push and a run under a full one. This file says where they want to go and how that feels: how quickly they set off and stop, and how a jump goes. The mover takes them there over the land and whatever stands on it, in this step.
import { move } from "lib/motion/move";
export const schema = { move: "stick", jump: "button", slow: "button" };
export const starts = { jump: ["Space", "PadA"], slow: ["ControlLeft", "PadL3"] };
const RUN = 4.6; // meters a second at a full push: a run
const EASE = 7; // how quickly they come to the speed the stick asks, and to a stop: a second, seven times what is left
const LEAP = 6.8; // meters a second a jump leaves the ground at
const HEAVY = 11.2; // meters a second each second a fall gains over the world's gravity: a jump is 1.1 m high and lands in two thirds of a second
const LATE = .1; // seconds a press of the jump still counts before they land, and a jump still counts after they walk off an edge
const SOFT = 3, HARD = 12; // meters a second a landing is felt from in the hand that walks them, softly and hard: a jump lands at LEAP
// `wants`, `stood`: what is left of LATE for a press of the jump, and off a floor
let pad = null, asked = false, wants = 0, stood = 0;
export function step(own, dt) {
  if (!me || own.player !== me) return;
  // `go.x`, `go.z`: m/s they go now. The mover takes them on by it in every step until it says 0, and a doorway that turns them turns it
  const go = own.motion.move;
  const floor=column(own.at.x,own.at.z)
  if(!own.banksChecked){
    own.banksChecked=true
    if((own.at.z>70||own.at.z< -85)&&own.at.y<floor+.3){own.at.y=floor+.91;go.vy=0}
  }
  if(own.at.y<floor-3.5){own.at=[1,0,.91,0];go.vy=go.x=go.z=0;return}
  // the hand is let go of as its player walks on into another game, and while they ride a thing: they stop
  if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  // two keys held push no harder than one, and `slow` held makes a full push a soft one: a walk where a hand has keys and no soft push
  const hand = own.walk, push = Math.max(1, Math.hypot(hand.move.right, hand.move.forward)) * (hand.slow.held && !own.keeper?.dash.held ? 2.6 : 1), right = hand.move.right / push, forward = hand.move.forward / push;
  if (!own.keeper && pointer.touch && !asked) { asked = true; import("./pad.js").then((file) => { pad = file; }); }
  const keeper=own.keeper
  if(keeper){
    if(!own.jumpCost||!keeper.speed||keeper.work.held||keeper.book.pressed||keeper.routes.pressed||go.swims||own.walkOut)wants=0
    else if(hand.jump.pressed||own.tapJump)wants=LATE
    else wants-=dt
    own.tapJump=false
  }else if(pad?.pressed()||hand.jump.pressed)wants=LATE;else if(wants>0)wants-=dt;
  if (!go.airborne) stood = LATE; else if (stood > 0) stood -= dt;
  // An inside push carries the keeper through the clear side of the opening.
  // Feed the normal capsule mover, including its floor, jamb and leaf contacts.
  let exit=own.walkOut,dx=0,dz=0
  if(exit){
    const p=own.at,k=own.keeper
    if(!k?.hutOpen||time.now>=exit||Math.hypot(right,forward)>.12||p.z<=11.79||k.speed===0&&k.hutHinge>.05){
      own.walkOut=0;exit=0;go.x=go.z=0
      if(own.handle?.j?.title==='Cottage door')own.handle=null
    }else{
      const h=k.hutHinge
      dx=-5.39-p.x
      // First clear either jamb, then follow the arc as it opens away.
      const aim=Math.abs(dx)>.33?13.51:Math.max(11.72,13.32-2.34*h)
      dz=Math.min(0,aim-p.z)
      const gain=Math.min(7,2.15/Math.max(.01,Math.hypot(dx,dz)))
      dx*=gain;dz*=gain
    }
  }
  if (!exit && wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne) return;
  const turn = mainCamera?.rotation?.y || 0, sin = Math.sin(turn), cos = Math.cos(turn);
  const wx = exit?dx:(right * cos - forward * sin) * RUN * (own.keeper?.speed ?? 1), wz = exit?dz:(-right * sin - forward * cos) * RUN * (own.keeper?.speed ?? 1), gain = 1 - Math.exp(-dt * (exit?12:EASE) * (own.keeper?.stage===9?.56:1));
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  // within a centimeter a second of what the stick asks they go as it asks
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  // a key let go of early is a short jump
  if (wants > 0 && stood > 0) {
    wants=0
    const cost=own.jumpCost
    if(keeper&&(own.shortOfBreath||keeper.fatigue+cost>100))own.jumpNotice=true
    else {
      stood=0
      go.vy=keeper?5.25-(cost-20)*.062:LEAP
      if(keeper){
        keeper.fatigue=Math.min(100,keeper.fatigue+cost)
        own.jumpRest=time.now+.75
        sound('cdn/sfx-soft-cloth-rustle.mp3',undefined,{gain:.36,rate:1.22})
      }
    }
  }
  else if (go.airborne) { if (!keeper && go.vy > 0 && hand.jump.released) go.vy *= .5; go.vy -= HEAVY * dt; }
  const fell = go.airborne ? -go.vy : 0;
  const oldZ=own.at.z,oldX=own.at.x;move(own, dt);doorBlock(own,own.keeper,oldX,oldZ)
  footing(own,oldX,oldZ)
  // Keep the funeral party within consecrated ground. Leave space for the open leaves.
  const p=own.at,k=own.keeper,gateOpen=k&&k.hinge>.9&&k.stage!==9
  const wall=(x,z,w,d)=>{
   const a=p.x-x,b=p.z-z,i=w-Math.abs(a),j=d-Math.abs(b)
   if(i>0&&j>0){if(i<j)p.x=x+(a<0?-w:w);else p.z=z+(b<0?-d:d)}
  }
  if(k&&(k.phaseRoad===5||k.phaseRoad===6)){const [a,b]=plot(k.burials,k);wall(a,b,1.44,.85)}
  // No artificial stop at the edge of the tended land.
  wall(0,-15.1,5.45,5.98)
  for(const side of [-1,1]){
   if(side<0)wall(-11,-.5,.55,10);else{
    wall(11,-6.5,.62,3.99);wall(11,5.5,.62,3.99);wall(21.5,-.5,.47,9.96);wall(20.6,-.5,.74,.74)
    for(let z of [-10,9])wall(16.25,z,5.55,.48)
    for(let z of [-8.6,7.67])for(let x of [13,15,17,19])wall(x,z,.68,.46)
   }wall(side*8,-10,3.38,.61)
   wall(side*7.46,9.21,6.84,.68);wall(side*14,16.5,.57,7.87)
   wall(side*7.6,24,6.66,.59)
   wall(-5+side*2.38,21,.43,2.12)
  }
  wall(-5,22.46,2.4,.88)
  if(!gateOpen)wall(0,9.21,1,.68)
  if(p.z>=9.93){
    for(const tree of having('coppice','at')){let i=tree.coppice.id;if(!i||i>12)continue
      const dx=p.x-tree.at.x,dz=p.z-tree.at.z,d=Math.hypot(dx,dz),r=(k?.taken&(1<<(i-1))) ? .5 : .52
      if(d<r&&d>.0001){p.x+=dx*(r/d-1);p.z+=dz*(r/d-1)}
    }
  }
  if (fell > SOFT && !go.airborne) {
    haptic(fell > HARD ? "heavy" : "soft");
    if(k&&own.soil){boots(own);own.settle=time.now}
  }
}
