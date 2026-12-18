import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool'
export const shader=material()
export function mesh(m){build(m,g=>{for(let i=0;i<13;i++){
 let x=.12*Math.sin(i*2.4),z=.12*Math.cos(i*2.4),y=.15+.07*Math.cos(i*4)
 g.color(.43,.08,122);g.cylinder([0,-.1,0],[x,y,z],.006,.003,5);g.sphere([x*.47,y*.42,z*.47],[.034,.018,.04],6)
 g.color(.9,.06,85);for(let a=0;a<6;a++)g.sphere([x+.021*Math.cos(a*1.047),y,z+.021*Math.sin(a*1.047)],[.016,.012,.016],6)
 g.color(.76,.16,72);g.sphere([x,y+.01,z],.015,6)
}})}
