import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const shader=material()
export function mesh(m,lod,t){let h=[0,244,83,25][t.thread];build(m,g=>{
 g.color(.46,.12,h)
 for(let x of [-.026,0,.026])g.tube(Array.from({length:21},(_,i)=>[x,.15+.192*Math.sin(i*Math.PI/20),.246*Math.cos(i*Math.PI/20)]),x?.005:.014,6,false)
 g.color(.86,.1,87);for(let j=-3;j<=3;j++)g.sphere([0,.355-.00099*j*j,j*.021],.0055,6)
})}
