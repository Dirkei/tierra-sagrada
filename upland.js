import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {surfaces};export {attributes} from 'lib/mesh'
export const schema='u8',lods=[100],bounds=32,shader=material(surfaces)
export function mesh(m,lod,t){let k=t.upland;build(m,g=>{
 let paint=(s,n=1)=>{g.surface(s,2);g.color(n)}
 if(k===0){paint('oak');for(let z of [-2,2])g.cylinder([0,-.1,z],[0,3,z],.08,.07,8);for(let i of [-1,1]){g.surface(null);g.color(.76,.055,82);g.quad([0,3,-2],[0,3,2],[i*2,0,2],[i*2,0,-2]);g.tri([0,3,2],[i*2,0,2],[i*.72,0,2]);paint('oak');g.box([i*.87-.35,0,2.1],[i*.87+.35,.6,2.7],.04)}return}
 let H=k===2?11:5;paint('stone');if(lod>1){if(k===1)paint('wall');g.box([-2.53,-1,-2.53],[2.53,H,2.53]);for(let s of [-1,1]){paint('roof');g.quad([0,H+2,-3],[0,H+2,3],[s*3,H-.1,3],[s*3,H-.1,-3]);paint('stone');g.tri([0,H+2,s*2.5],[-2.5,H,s*2.5],[2.5,H,s*2.5])}return}g.box([-2.5,-1,-2.5],[2.5,H,2.5],.11);if(k===1){paint('wall');g.box([-2.55,1,-2.55],[2.55,H,2.55],.05)}
 for(let s of [-1,1]){paint('oak',.62);g.box([s*3-.084,H-.24,-3],[s*3+.084,H-.063,3],.014);if(s===1)g.cylinder([0,H+2,-3],[0,H+2,3],.119,.119,7);for(let end of [-3,3])g.cylinder([0,H+1.96,end],[s*3,H-.14,end],.098,.098,6);paint('roof');g.quad([0,H+2,-3],[0,H+2,3],[s*3,H-.1,3],[s*3,H-.1,-3]);paint('stone');g.tri([0,H+2,s*2.5],[-2.5,H,s*2.5],[2.5,H,s*2.5]);paint('oak',.48);if(s===1)g.box([-.68,0,2.5],[.68,2.4,2.67],.05);for(let i=-1;i<=1;i++){g.box([i*1.5-.35,H-2,s*2.64-.11],[i*1.5+.35,H-.7,s*2.64+.11],.035);g.surface(null);g.color(.81,.13,69);g.emissive(.91,.17,68,.78);g.box([i*1.5-.21,H-1.8,s*2.76-.02],[i*1.5+.21,H-.9,s*2.76+.02]);g.emissive(0,0,0,0);paint('oak',.48)}}
},surfaces,undefined,lod)}
