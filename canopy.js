import {tree,surfaces,textures} from './woodland.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export {surfaces,textures}
export const schema='u8',bounds=[13,28,13],lods=[1220,430]
export const shader=material(surfaces,textures).replace('c.normal = worldNormal',`if(v.material.z>.49||abs(v.material.y*255.-29.)<.2){let d=distance(camera.at,c.at);let flex=1.-smoothstep(3.,11.,d);c.at+=flex*vec3f(.012,.028,.016)*sin(dot(v.at,vec3f(12.,15.,10.))+camera.time*1.9);}
 if(abs(rotation_x(k))+abs(rotation_z(k))>.00001 && canopy(k)<28.){
 let cut=.38/max(.01,size_y(k)); let base=max(v.at.y,cut);let hinge=vec3f(0.,cut,0.);
 c.at=toWorld(vec3f(v.at.x,base,v.at.z)-hinge,k)+vec3f(0.,.38,0.);
 if(v.at.y<cut){c.at=toWorld(vec3f(0.),k)+vec3f(0.,.38,0.);}
 }
 c.at+=woodBend(c.at,v.at.y,v.material.z>.49);c.normal = worldNormal`)
.replace('return meshTexel_',`if(abs(c.material.y*255.-29.)<.2 && distance(c.at,camera.at)>mix(7.,13.,saturate(camera.detail))){return false;}return meshTexel_`)
export function mesh(m,lod,t){let id=t.canopy;build(m,g=>tree(g,id,Math.min(2,lod-1),false,t.prune||0),surfaces,textures,lod)}
function dress(o,k){if(k<0){if(o.canopy!==undefined)delete o.canopy;return}
 let n=k*4+(Math.abs(Math.floor(o.at.x*71+o.at.z*231))%4);if(o.canopy!==n)o.canopy=n}
export function step(){
 for(let o of changed('coppiceWood'))dress(o,o.coppiceWood.form===4?-1:o.coppiceWood.form>=5?0:7)
 for(let o of changed('grove'))if(o.grove.kind===6)dress(o,6)
 for(let o of changed('sierra'))if(o.sierra===6||o.sierra===7)dress(o,o.sierra===7?5:1+(Math.floor(o.at.z*3.72)&1))
 for(let o of changed('riparian'))dress(o,3+(Math.floor(o.at.x*14.1)&1))
}
