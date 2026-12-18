import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
import {column} from './land/ground.js'
import {bank} from './waters.js'
import {level} from './hydro.js'
import {road,reserve,clearing} from './circuit.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const schema='u8',shader=material(surfaces)
export function mesh(m,lod,t){let k=t.verge;build(m,g=>{
 if(k===4){
  // A bound oilcloth cap with a scalloped skirt below the basket rim.
  g.color(.41,.065,167);g.roughness(.84)
  g.parametric((u,v)=>{
   const a=u*6.283185,r=Math.min(1,v*1.32)*(.247+.009*Math.cos(a*12))
   return [r*Math.cos(a),.337-.061*v*v-Math.max(0,v-.76)*(.37+.081*Math.sin(9*a)),r*Math.sin(a)]
  },36,9)
  g.color(.72,.093,78)
  g.torus([0,.245,0],[0,1,0],.252,.009,32)
  return
 }
 if(k===3){
  // Coiled straw over darker stakes, with a pair of loop grips.
  g.color(.56,.094,63)
  g.cylinder([0,0,0],[0,.24,0],.154,.218,20)
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,c=Math.cos(a),s=Math.sin(a)
   g.cylinder([.154*c,.012,.154*s],[.22*c,.25,.22*s],.009,.011,5)
  }
  for(let i=0;i<9;i++){
   g.color(.685+.047*(i%2),.106,77)
   g.torus([0,.018+i*.028,0],[0,1,0],.16+i*.0075,i===8?.021:.014,20)
  }
  g.color(.57,.1,65)
  for(const side of [-1,1])g.tube([[side*.202,.23,-.07],[side*.232,.306,-.055],[side*.232,.306,.055],[side*.202,.23,.07]],.015,7)
  g.color(.79,.132,83)
  g.sphere([0,.232,0],[.19,.058,.19],14)
  for(let i=0;i<26;i++){
   const a=i*2.4,r=.032*Math.sqrt(i)
   g.sphere([r*Math.cos(a),.288-r*r*1.06,r*Math.sin(a)],[.015,.01,.008],5)
  }
  return
 }
 if(k===2){g.color(.83,.035,82);for(let i=0;i<3;i++)g.box([-.23,.064*i,-.143],[.23,.064*i+.068,.143],.024);return}
 if(k===1){g.surface('stone',.8);for(let i=0;i<2;i++)g.box([-.52,-.17,i*.38-.24],[.52,.36,i*.38-.12],.027);for(let i of [-1,1])g.box([i*.49-.05,-.12,-.14],[i*.49+.05,.36,.15],.02);g.surface(null);g.color(.29,.04,192);g.box([-.44,.1,-.14],[.44,.255,.15]);g.surface('oak',1);for(let i=0;i<3;i++)g.cylinder([.7+i*.41,-.24,.35],[.72+i*.41,.65-i*.11,.34],.064,.048,8);return}
 g.surface('bark',.6);g.color(.32);g.sphere([0,0,0],[.82,.43,.75],13);for(let i=0;i<8;i++){let a=i*2.4;g.cylinder([.89*Math.cos(a),-.11,.81*Math.sin(a)],[.25*Math.cos(a),.44,.25*Math.sin(a)],.074,.061,7)}
},surfaces)}
export function crossing(t,k,p,put,clear,say){let o=t.stranger
 if(o){let d=Math.hypot(p.x-o.x,p.z-o.z);if(clearing(p.x,p.z)<11||d>25||time.now>o.end||k.phaseRoad!==o.q){clear('stranger');t.stranger=null;return}
 let man=put('stranger',{bearer:6},o.x,column(o.x,o.z),o.z);man.rotation.y=Math.atan2(o.x-p.x,o.z-p.z)
 if(d<2.45&&!o.done)return {label:'Guide',at:[o.x,o.z],title:'Traveller at high water',tip:'Point out the ford · optional',reach:2.45,dist:d,duration:1.25,tool:0,sound:'cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3',fn(){o.done=true;o.end=time.now+4;say('The traveller thanks you for the safe crossing.',3)}}
 return}
 if(k.stage||k.freight||k.phaseRoad||k.assigned!==1||time.now<(t.nextFord||0))return
 t.nextFord=time.now+.65;if(clearing(p.x,p.z)<14||bank(p.x,p.z)>7||road(p.x,p.z)>4||level()<10.002)return
 for(let x of [p.x+2,p.x-2])if(bank(x,p.z)>.7&&bank(x,p.z)<7&&column(x,p.z)>level()){t.stranger={x,z:p.z,end:time.now+55,q:0};t.nextFord=time.now+420;say('A traveller needs directions at the ford',3);break}}
