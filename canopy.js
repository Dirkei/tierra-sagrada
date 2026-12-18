import {tree,surfaces,textures} from './woodland.js'
import {build,material} from 'lib/mesh'
import {attributes as base} from 'lib/mesh'
export const attributes={...base,fork:'float16x4'}
export {surfaces,textures}
export const schema='u8',bounds=[13,28,13],lods=[1220,430]
// One compact pivot per tip vertex. Use the viewer, never the shadow
// camera, and measure the resting fork, not its wind-driven position.
// The surface supplies the bark normal and colour, not the weather tag.
export const shader=material(surfaces,textures)
.replace('metalness = s.metalness;', 'metalness = c.material.y;')
.replace('c.at = afloat(toWorld(v.at, k), k);',`
 var localPoint=v.at;
 let falling=abs(rotation_x(k))+abs(rotation_z(k))>.00001 && canopy(k)<28.;
 let cut=.38/max(.01,size_y(k));
 let hinge=vec3f(0.,cut,0.);
 let pivot=v.fork.xyz;
 if(v.fork.w>0.){
   var anchor=toWorld(pivot,k);
   if(falling){anchor=toWorld(pivot-hinge,k)+vec3f(0.,.38,0.);}
   let farTip=v.fork.w*mix(.67,1.,saturate(mainCamera.detail));
   let live=1.-smoothstep(farTip*.54,farTip,distance(mainCamera.at,anchor));
   localPoint=mix(pivot,v.at,live);
 }
 c.at=toWorld(localPoint,k);
 if(falling){c.at=toWorld(select(localPoint-hinge,vec3f(0.),localPoint.y<cut),k)+vec3f(0.,.38,0.);}
 let leaf=v.material.z>.49||abs(v.material.y*255.-29.)<.2;
 if(leaf){let flex=1.-smoothstep(3.,11.,distance(mainCamera.at,c.at));c.at+=flex*vec3f(.012,.028,.016)*sin(dot(localPoint,vec3f(12.,15.,10.))+camera.time*1.9);}
 c.at+=woodBend(c.at,localPoint.y,v.material.z>.49);`)
// Builder paint rows carry the local fork index during baking only. Restore
// bark roughness before writing the vertex. No per-frame branch objects.
export function mesh(m,lod,t){bakeTree(m,lod,t.canopy,t.prune||0)}
export function bakeTree(m,lod,id,trim){
 const D=Math.min(2,lod-1)
 const forks=[[0,0,0,0]]
 function label(g,p,i,j){
  const range=9+((id*7+i*13+j*5)%17)*.25
  forks.push([p[0],p[1],p[2],range]);g.roughness((forks.length-1)/255)
 }
 const bake={bare:m.bare,vertex(x,y,z,nx,ny,nz,tint,r,g,b,a,rough,metal,layer,scale,er,eg,eb,power,u,v){
  if(m.bare){m.vertex(x,y,z);return}
  const pivot=forks[Math.round(rough*255)]||forks[0]
  m.vertex(x,y,z,nx,ny,nz,tint,r,g,b,a,pivot[3]?1:rough,metal,layer,scale,er,eg,eb,power,u,v,pivot[0],pivot[1],pivot[2],pivot[3])
 }}
 build(bake,g=>tree(g,id,D,false,trim,D===0?label:null),surfaces,textures,lod)
}
function dress(o,k){if(k<0){if(o.canopy!==undefined)delete o.canopy;return}
 let n=k*4+(Math.abs(Math.floor(o.at.x*71+o.at.z*231))%4);if(o.canopy!==n)o.canopy=n}
export function step(){
 for(let o of changed('coppiceWood'))dress(o,o.coppiceWood.form===4?-1:o.coppiceWood.form>=5?0:7)
 for(let o of changed('grove'))if(o.grove.kind===6)dress(o,6)
 for(let o of changed('sierra'))if(o.sierra===6||o.sierra===7)dress(o,o.sierra===7?5:1+(Math.floor(o.at.z*3.72)&1))
 for(let o of changed('riparian'))dress(o,3+(Math.floor(o.at.x*14.1)&1))
}
