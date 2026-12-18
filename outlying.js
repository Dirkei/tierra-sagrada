import {margin} from './heath.js'
import {reserve} from "./circuit.js"
import {planting} from './planting.js'
import {drove} from './land/ground.js'
export const schema='bool'
const pasture38=planting("outlying")
let todo=[],pastureIndex=0,seed=1486
const r=()=> (seed=seed*16807%2147483647)/2147483647
import {spaceFor} from './roots.js'
function plant(x,z,k,s,a){if(k===6||k===7){const r=(k===6?.26:.19)*s;if(!spaceFor(x,z,r)||todo.some(([u,v,t,f])=>(t===6||t===7)&&Math.hypot(x-u,z-v)<.65+1.12*(r+(t===6?.26:.19)*f)))return}todo.push([x,z,k,s,a])}
export function step(){for(let n=0;n<8&&pastureIndex<todo.length;n++){let [x,z,k,s,a]=todo[pastureIndex++];if(reserve(x,z)||z>84||margin(x,z,99,(k===9?2:k===8?1.3:.55)*s))continue;pasture38.put(x,z,{sierra:k},a,s)}if(pastureIndex===todo.length){pasture38.finish();pastureIndex++}}
// Clumps on the high pasture, rather than another concentric ring of trees.
for(let i=0;i<52;i++){
 const a=i*2.4,d=46+62*r(),x=Math.cos(a)*d,z=Math.sin(a)*d
 for(let j=0;j<5;j++){let X=x+12*r()-6,Z=z+12*r()-6;if(Z>36&&drove(X,Z)<1.7)continue;plant(X,Z,[6,7,8,9,8][j],.65+r()*.65,a+j)}
}
for(let i=0;i<18;i++){
 const a=i*.31,x=53+Math.cos(a)*5.7,z=56+Math.sin(a)*5.7
 if(drove(x,z)>1.55)plant(x,z,10,.87,a+1.57)
}
for(const [x,z,k,s] of [[44,56,8,.71],[42,60,9,.76],[47,55,6,1.2],[56,58,7,1.1],[54,53,9,1.2],[49,62,6,.93],[52,64,8,.85],[45,57,9,.4],[44,63,8,.86],[63,67,6,1.2],[59,61,8,.93]])plant(x,z,k,s,r()*6.28)
