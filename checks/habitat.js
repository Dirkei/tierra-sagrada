// Invoked in isolated play, never in world tools.
import {roads,legs,parcel,road,ward} from '../circuit.js'
import {column,lies} from '../land/ground.js'
import {bank,district} from '../waters.js'
import {scatter,site,forestSite,sandy} from '../geometry/scatter.js'
import {flora} from '../wilds.js'
import {husbanded,tended} from '../heath.js'
export function survey(){
 let bad=[],roots=[0,0,0,0,0],region=Array(6).fill(0),beds=Array(8).fill(0),dry=0,wet=0,farm=0,steep=0,roadCount=0,water=0,courts=0
 function bare(x,z,label){let y=column(x,z),s=Object.values(scatter).some(layer=>{const a=layer.where(x,y,z,1,lies(x,y,z,1,0));return (a?.density??a)>0});if(s&&bad.length<10)bad.push([x,z,label])}
 for(let n=0;n<65536;n++){let [x,z]=parcel(n);if(!tended(x,z)&&bad.length<10)bad.push([x,z,n]);if(n%61===0)bare(x,z,'grave')}
 for(let n=0;n<152;n++)bare(n<4?14+4*(n%2):12+Math.floor(n/8)*3.26,n<4?n<2?-1.99:1.02:39+n%8*1.9,'old')
 bare(-11.79,15.8,'garden')
 for(let i=0;i<roads.length;i++){
  let [,X,Z]=roads[i];for(let x=-8;x<=8;x+=4)for(let z=-8;z<=8;z+=4){bare(X+x,Z+z,'town');courts++}
  for(let [a,b,u,v,L] of legs[i])for(let d=0;d<L;d+=3){let x=a+u*d,z=b+v*d;bare(x,z,'road');roadCount++;if(bank(x,z)<0)water++}
  for(let a=-14;a<=14;a++)for(let b=-14;b<=14;b++){
   const I=Math.floor(X/9)+a,J=Math.floor(Z/9)+b,[x,z]=site(I,J),g=bank(x,z)
   if(road(x,z)<2.5||g<=.65||tended(x,z)||x*x+z*z<4096)continue
   let h=flora(I,J,x,z);if(h<0){steep++;continue}beds[h]++;region[district(x,z)]++
   if(g<6){wet++;if(![1,5,7].includes(h))throw Error('wet')}
   else if(husbanded(x,z)===2){farm++;if(![1,3,5,7].includes(h))throw Error('farm')}
   else if(sandy(x,z)>.44){dry++;if(![0,2,4,6].includes(h))throw Error('sand')}
   let U=x+3,V=z+3,y=column(U,V),up=1/Math.hypot(1,column(U+1,V)-y,column(U,V+1)-y),tree=forestSite(U,y,V,up)
   if(tree){let k=tree.mesh>>1;roots[k]++;if((k>=3)!==(bank(U,V)<7)||up<.75||road(U,V)<5||tended(U,V)||k>0&&k<3&&(up<=.84||sandy(U,V)<=.12))throw Error('tree')}
  }
 }
 return {bad,roots,region,beds,dry,wet,farm,steep,roadCount,water,courts}
}
import {at} from './growth.js'
import {depthAt} from '../hydro.js'
export async function pick(hand,clock,check){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 k.phaseRoad=0;k.freight=0;k.stage=0;k.armful=0;k.wildCount=0
 t.contactReplayOffset=18080-time.now;at(t,20,263,0,-.4);await clock.wait(2.5)
 const herbs=()=>having('wilds','sierra').filter(o=>o.sierra<6||o.sierra>10)
 const bed=herbs().filter(o=>o.sierra<6).sort((a,b)=>bank(a.at.x,a.at.z)-bank(b.at.x,b.at.z))[0]
 if(!bed)return 'no bank bed'
 const x=bed.at.x,z=bed.at.z,h=bed.sierra,n=k.plants[h],count=()=>herbs().filter(o=>o.at.x===x&&o.at.z===z&&o.sierra===h).length
 at(t,x,z+1,0,-.8);await clock.wait(.63);const dry=t.clothWeather.rain
 await hand.tap('KeyE',.36);await clock.wait(.2);check('interrupted',count()===1&&k.plants[h]===n)
 t.contactReplayOffset=19490-time.now;await clock.wait(.6);const rain=t.clothWeather.rain
 check('dry to rain',dry===0&&rain>.2&&count()===1)
 await hand.tap('KeyE',1.6);await clock.wait(.2);check('cut once',count()===0&&k.plants[h]===n+1&&k.wildCount===1)
 const left=k.wildCuts[0];if(k.wildCount===1)k.wildCuts[0]=.35
 await clock.wait(1);check('one matching regrowth',count()===1&&k.wildCount===0&&k.plants[h]===n+1)
 return [x,z,h,bank(x,z),dry,rain,n,k.plants[h],left,depthAt(x,z)]
}
