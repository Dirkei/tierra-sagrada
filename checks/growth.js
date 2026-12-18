// In isolated copies: observe actual deformation inputs. The shader
// applies radial falloff to these, not a persistent terrain change.
import {buffers} from '../lowGrowth.js'
import {column} from '../land/ground.js'
export function at(t,x,z,yaw=0,tilt=-.7){
 const e=having('eye')[0].eye;t.at=[1,x,column(x,z)+.91,z];e.look.turn=yaw;e.look.tilt=tilt
}
export function steps(){
 const a=buffers.hoofTrail
 return Array.from({length:a[0]},(_,i)=>Array.from(a.slice(4+i*4,8+i*4),v=>Math.round(1000*v)/1000))
}
