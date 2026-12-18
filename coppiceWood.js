import {splitCount,sectionAt} from './timber.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={form:'u8',pieces:'u8',hits:'u8',slot:'u16',species:'u8'}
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
 let h=t.coppiceWood.hits
 const total=splitCount(t.coppiceWood.species),span=2.87/total
 if(h<total){
 const z=.35+h*span,r=.191-.068*h/total
 bark();g.tube([[.02,.19,z],[.024,.17,(z+3.22)*.5],[-.04,.154,3.22]],[r,(r+.123)*.5,.123],16)
 g.surface('oak',.43);g.cylinder([.02,.19,z-.019],[.02,.19,z+.008],r*.96,r*.97,16)
 for(let i=0;i<5;i++){g.color(.94-i*.055);g.cylinder([.02,.19,z-.021-i*.001],[.02,.19,z-.017],r*(.81-i*.14),r*(.81-i*.14),16)}
 }
 return
 }
 },surfaces)
}

export function step(t){const d=t.coppiceWood;if(d.form!==4)return
 const total=splitCount(d.species),n=Math.min(d.hits,d.pieces,total)
 if(t.shown===n&&t.sections)return;t.shown=n
 t.sections=true
 for(let i=t.visibleCount||0;i<n;i++){
 let x=(i%2?1:-1)*(.09+.035*Math.sin(i*7)),z=sectionAt(i,total),a=t.rotation.y
 spawn({at:[1,t.at.x+x*Math.cos(a)+z*Math.sin(a),t.at.y+.091,t.at.z+z*Math.cos(a)-x*Math.sin(a)],rotation:[.22*i,a+1.57+.18*Math.sin(i*7),.022*i],size:[2.87/total/.73,1,1],passable:true,billet:{seed:32+d.slot*8+i,wood:d.species},splitPiece:{parent:t,index:i}})}
 t.visibleCount=n
}
