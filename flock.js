import {beast} from './anatomy.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=3,shader=material().replace('toWorld(v.at, k)','toWorld(flockMove(v.at,k), k)')+`
fn flockMove(pt:vec3f,k:Thing)->vec3f{var p=pt;if(flock(k)>0.){p.y+=abs(p.x)*.59*sin(camera.time*15.+at_x(k));}else{p.z+=sign(p.x*p.z)*.11*(1.-smoothstep(.01,.32,p.y))*(size_z(k)-size_x(k))*1000.;}return p;}`
export function mesh(m,lod,t){let bird=t.flock;build(m,g=>beast(g,bird?9:7))}
