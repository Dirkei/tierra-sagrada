// Land use shared by the low scatter, hedges, herb beds and woodland.
// Avoid a desk search per blade. Only the adjacent bins can contain a court.
import {roads,ward,road} from './circuit.js'
import {yardEdge} from './cantons.js'
const bins=new Map()
for(let i=0;i<roads.length;i++){
 const [,x,z]=roads[i]
 for(let a=Math.floor((x-34)/64);a<=Math.floor((x+34)/64);a++)for(let b=Math.floor((z-34)/64);b<=Math.floor((z+34)/64);b++){
  const key=a*65536+b
  if(!bins.has(key))bins.set(key,[])
  bins.get(key).push(i)
 }
}
// 1: grazed, 2: cultivated. Rough headlands, not a blanket over all the land around town.
export function husbanded(x,z){
 if(z>73&&z<202&&x>-85&&x<65){
  if((x-35)**2+.62*(z-173)**2<610)return 1
  if((x+.16*(z-110))**2+.56*(z-110)**2<680||(x+52)**2+1.3*(z-132)**2<490)return 2
 }
 if((x-970)**2+.74*(z-671)**2<825||(x+133)**2+.63*(z-535)**2<690)return 2
 return 0
}
export function tended(x,z){
 if(x>9.4&&x<22&&z>-10.5&&z<9.5||x>8&&z>37&&z<55||Math.abs(x+11.79)<1.2&&Math.abs(z-15.8)<2.15)return true
 if(z>58&&z<186&&Math.abs(x)>189&&ward(x,z)!==undefined)return true
 const list=bins.get(Math.floor(x/64)*65536+Math.floor(z/64));if(!list)return false
 for(const i of list){
  const a=x-roads[i][1],b=z-roads[i][2]
  if(yardEdge(i,a,b)<.3)return true
  if(i===3?Math.abs(a)<24&&Math.abs(b)<19:Math.abs(a)<16&&Math.abs(b)<16)return true
 }
 return false
}
// Keep the full spread of shrubs and boulders off wet crossings and wide roads.
export function margin(x,z,b,spread){
 return tended(x,z)||road(x,z)<(b<4?3.2:1.9)+spread
}
