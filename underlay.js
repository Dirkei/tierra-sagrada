// One strike per step, one rolling accent across all rims. Keep axle knocks
// for bumps; even on stone, rolling on the flat should not sound like a blow.
import {sound} from 'lib/sound'
const foot={
 stone:'cdn/sfx-soft-leather-boot-step-on-indoor-stone-floor.mp3',
 shingle:'cdn/sfx-single-footstep-on-loose-river-pebbles.mp3',
 earth:'cdn/sfx-single-boot-footstep-dirt-gravel.mp3',
 frozen:'cdn/sfx-single-short-boot-crack-on-frozen-earth.mp3',
 mud:'cdn/sfx-boot-squelch-in-wet-mud.mp3',
 snow:'cdn/sfx-one-boot-step-in-crunchy-snow.mp3',
 grass:'cdn/sfx-one-boot-step-on-short-wet-grass.mp3',
 water:'cdn/sfx-single-bootstep-in-shallow-stream-quick-splash-river-stones.mp3'
}
const crunch='cdn/sfx-brief-wooden-cart-wheel-crushing-a-thin-crust-of-snow.mp3'
const grit='cdn/sfx-short-wooden-cart-wheel-rolling-over-gritty-dirt-gravel.mp3'
const roll={
 earth:grit,shingle:grit,snow:crunch,frozen:crunch,
 grass:'cdn/sfx-short-swishing-grass-pressed-down-by-rolling-cart-wheel.mp3',
 stone:'cdn/sfx-brief-wooden-cart-wheel-rolling-rumble-on-flagstones.mp3',
 mud:'cdn/sfx-single-wooden-wheel-rolling-through-thick-sticky-mud.mp3',
 water:'cdn/sfx-short-wooden-cart-wheel-rolling-through-water-bow-wave-spray.mp3'
}
function hard(s){return s.kind==='stone'||s.kind==='shingle'||s.kind==='frozen'}
// Contact timing comes from travel, never a second sound clock. Normal
// walk is neutral. Limit fast rig travel and large drops to headroom.
function pace(t){return Math.max(-1,Math.min(1,(Math.hypot(t.motion.move.x,t.motion.move.z)-4)/4))}
export function heel(t,s,y){
 if(!foot[s.kind])return
 t.heelAt=time.now
 const k=t.keeper,load=k.freight&&!k.cart||k.stage===9?1:Math.min(1,(k.armful||0)/6)
 const speed=pace(t),impact=t.landing||0,water=s.kind==='water'
 const base=water?.21+Math.min(.23,s.depth*.32):s.kind==='grass'?.15:.203
 const accent=(t.leftBoot?-.026:.026)+.027*Math.sin(time.now*9)
 const gain=base*(1+.17*load+accent+.18*speed+.53*impact+.12*s.spray-.1*s.wet)
 const rate=1+accent-.046*load-.05*s.yielding-.043*s.wet-.046*s.snow
 const hit=water&&s.depth>.29?'cdn/sfx-single-heavy-leg-wade-deep-water-slosh-splash-short.mp3':foot[s.kind]
 sound(hit,[1,s.x,y+.1,s.z],{gain:gain*1.15,rate:rate+.064*speed-.12*impact})
}
export function rim(t,s,y,weight){
 if(!roll[s.kind]||time.now<(t.grindAt||0))return
 const wet=s.kind==='water'||s.kind==='mud',accent=Math.sin(time.now*4.37)
 const speed=pace(t)
 t.grindAt=time.now+((wet?.68:1.02)+.08*accent)*(1-.18*speed)
 const gain=(wet?.122:hard(s)?.082:.062)*(1+.09*weight+.19*s.spray-.08*s.wet+.06*accent)
 const rate=(hard(s)?1.09:.96)+.06*accent-.026*weight-.052*s.wet-.065*s.yielding-.044*s.snow
 sound(roll[s.kind],[1,s.x,y+.18,s.z],{gain:gain*(1+.23*speed),rate:rate+.09*speed})
}
export function hoofSound(t,s,y){
 // The diagonal pair lands together. Sound one shoe, not two stacked hits.
 if(time.now===t.hoofAt)return
 t.hoofAt=time.now
 const firm=hard(s),water=s.kind==='water'
 const hit=water?'cdn/sfx-one-horse-hoof-plunges-into-shallow-water-short-splash.mp3':firm?'cdn/sfx-single-shod-horse-hoof-clop-on-stone.mp3':'cdn/sfx-single-horse-hoof-thud-on-soft-earth.mp3'
 const accent=.05*Math.sin(time.now*11),speed=pace(t),load=Math.min(4,t.keeper.freight)
 const gain=(firm?.154:.124)*(1+accent+.14*s.spray-.19*s.yielding-.18*s.snow)
 const rate=1+accent-.075*s.wet-.081*s.yielding-.05*s.snow
 sound(hit,[1,s.x,y+.1,s.z],{gain:gain*(1+.15*speed+.04*load),rate:rate+.07*speed-.012*load})
}
