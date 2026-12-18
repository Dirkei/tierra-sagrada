import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={form:'u8',pieces:'u8'}
export const local=true
export const bounds=20
export const surfaces={bark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json',oak:'cdn/texture-weathered-split-hewn-old-oak-wood-grain-vertical-grey-brown.png.pbr.json'}
export const shader=material(surfaces)
export function mesh(m,lod,t){
 const k=t.coppiceWood.form,far=k>4
 let seed=72144+k*122
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 build(m,g=>{
 function bark(){g.surface('bark',.83);g.color(.93)}
 if(k===4){
 let count=t.coppiceWood.pieces||3,base=count>3?3:count>1?2:1;for(let j=0;j<base;j++)for(let i=0;i<base-j&&count>0;i++,count--){
 let x=.266*(i+.5*j-.5*(base-1)),y=.129+j*.222,z=.48+r()*.07,b=1.21+r()*.19
 bark();g.cylinder([x,y,z],[x,y,b],.135,.127,12)
 for(let q of [z,b]){g.surface('oak',.51);g.color(1,.038,79);g.cylinder([x,y,q-.006],[x,y,q+.006],.117,.119,12)}
 }
 return
 }
 },surfaces)
}
