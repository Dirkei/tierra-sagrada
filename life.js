import {legs,roads,fork,road,clearing,hubs} from './circuit.js'
import {districts,yards,workBounds} from './cantons.js'
import {depthAt} from './hydro.js'
import {bank} from './waters.js'
import {column} from './land/ground.js'
import {climate} from './weather.js'
import {sound} from 'lib/sound'
export const schema='bool',local=true
const workLabels=['trade','collect','deliver','home']
const errands=new Map(),history=new Map(),rescued=new Set()
function blocked(o,x,z){for(let b of near(o,7,'at')){let k=b.quarter,U=workBounds[k-32]?.[0]??(b.upland!==undefined?2.55:k>=20&&k<=26?[2.68,2.68,2,2.68,1.8,2.5,1.45][k-20]:0)
 if(!U&&b.canopy===undefined)continue;let dx=x-b.at.x,dz=z-b.at.z;if(!U){if(Math.hypot(dx,dz)<.53) return true;continue}
 let V=workBounds[k-32]?.[1]??(b.upland!==undefined?U:[2.32,2.32,2,3.85,.375,.6,.08][k-20]),a=b.rotation?.y||0,c=Math.cos(a),s=Math.sin(a);if(Math.abs(c*dx-s*dz)<U*b.size.x+.25&&Math.abs(s*dx+c*dz)<V*b.size.x+.25)return true}return false}
let parcels=new Map(),actors=[],scan=0,rollAt=0,episode,previous=-1,voices=0
function make(x,z,q,a=0,f=1){return spawn({life:true,passable:true,at:[1,x,column(x,z),z],size:[f,f,f],rotation:[0,a,0],...q})}
function person(x,z,i,a){return make(x,z,{bearer:12+i%6},a,.93+.032*(i%5))}
// One local work object. Only the stop and carrier index survive a court unload.
const grain={stop:1,carrier:-1},nextStop=[2,0,1]
function loadGrain(arr,X,Z){
 const points=[[32,-.14,.915,0],[35,0,.82,-.12],[38,.38,.626,.53]]
 grain.rest=points.map(([kind,dx,y,dz])=>{
  const [,x,z]=yards[0].pieces.find(p=>p[0]===kind)
  return [X+x+dx,column(X+x,Z+z)+y,Z+z+dz]
 })
 grain.o=make(X,Z,{verge:3})
 grain.arriving=false;grain.active=false;grain.cloth=null;grain.runner=null
 arr.push(grain.o)
 grain.from=null
 placeGrain()
}
function placeGrain(){
 const o=grain.o
 if(!o)return
 const worker=grain.carrier>=0&&actors.find(l=>l.i===0&&l.j===grain.carrier)
 let [x,y,z]=grain.rest[grain.stop],a=0
 if(worker){
  const t=worker.o
  a=t.rotation.y
  x=t.at.x-.38*Math.sin(a);z=t.at.z-.38*Math.cos(a);y=t.at.y+.69*t.size.x
 }
 if(grain.from){
  let u=Math.min(1,(time.now-grain.start)/.64)
  u=u*u*(3-2*u)
  const [X,Y,Z]=grain.from
  x=X+(x-X)*u;y=Y+(y-Y)*u+.118*4*u*(1-u);z=Z+(z-Z)*u
  if(u===1)grain.from=null
 }
 o.at=[1,x,y,z];o.rotation.y=a
 if(grain.cloth){
  const spread=Math.min(1,(time.now-grain.fold)/.75)
  grain.cloth.size.z=Math.max(.01,spread)
  grain.cloth.at=[1,x,y,z-.22*(1-spread)]
  grain.cloth.rotation.y=a
 }
}
function transfer(l,take){
 const p=grain.o.at
 grain.from=[p.x,p.y,p.z];grain.start=time.now
 grain.carrier=take?l.j:-1
 if(take){
  grain.stop=grain.resume??nextStop[grain.stop]
  grain.resume=null
 }
 l.o.size.y=l.o.size.x+(take ? .008 : 0)
 l.wait=time.now+(take ? .82 : 3.2)
}
const foldSound='cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3'
const scrapeSound='cdn/sfx-pick-up-single-oak-billet-from-woodpile-wood-scrape.mp3'
const benchSound='cdn/sfx-dull-wooden-log-thunk-onto-another-log.mp3'
// A storm is a detour. Preserve the unfinished leg, even through an unload.
function stow(){
 if(grain.stop!==2)grain.resume=grain.carrier<0?nextStop[grain.stop]:grain.stop
 grain.stop=2
}
function grainWeather(p,people){
 if(!grain.o)return
 const [,X,Z]=roads[0],h=time.now
 if(Math.hypot(p.x-X,p.z-Z)>43){grain.active=false;return}
 if(grain.active&&h<grain.check)return
 const entering=!grain.active
 const w=climate(X,Z,true),wet=w.rain+w.flurry>.18
 grain.check=h+.4;grain.active=true
 const crew=actors.filter(l=>l.i===0)
 if(entering||wet!==grain.wet){
  grain.wet=wet;grain.runner=null;grain.scrape=h+2
  if(wet&&!grain.cloth){
   grain.cloth=make(X,Z,{verge:4})
   grain.fold=entering?h-1:h
   if(!entering)sound(foldSound,grain.o,{gain:.26})
  }else if(!wet&&grain.cloth){
   destroy(grain.cloth);grain.cloth=null
   if(!entering)sound(foldSound,grain.o,{gain:.19})
  }
  for(const l of crew){
   l.wet=wet
   if(wet||l.sheltered){l.wait=0;l.probe=0}
   if(!wet&&l.sheltered){l.sheltered=false;l.o.size.y=l.o.size.x}
  }
  if(entering&&wet){
   grain.arriving=true;stow();grain.carrier=-1;grain.from=null
   for(const l of crew){
    l.dest=null;l.stand=null;l.exit=null;l.sheltered=false;l.o.size.y=l.o.size.x
   }
  }
 }
 if(!wet)return
 if(grain.carrier<0&&grain.stop!==2&&!grain.runner){
  const [u,v]=yards[0].stops[grain.stop]
  const gap=l=>Math.hypot(l.o.at.x-X-u,l.o.at.z-Z-v)
  const l=crew.sort((a,b)=>gap(a)-gap(b)).find(m=>freeStop(m,[X+u,Z+v],h,people))
  if(l){
   grain.runner=l;l.dest=null;l.wait=0;l.sheltered=false;l.o.size.y=l.o.size.x
  }
 }
 if(grain.carrier<0&&grain.stop===2&&h>=grain.scrape&&crew.some(l=>l.sheltered&&!l.dest)){
  sound(scrapeSound,grain.o,{gain:.16,rate:.88})
  grain.scrape=h+7.5
 }
}
function court(i){let [,x,z]=roads[i],d=districts[i],arr=[],seed=829+i*4513,R=()=>(seed=seed*16807%2147483647)/2147483647
 function put(u,v,k,a=0,f=1){if(k?.upland!==undefined||k>=20&&k<=30){let gap=(k?.upland!==undefined?3:k===23?4.9:k<=22?3.65:k>26?1:2.5)*f+1.65
 if(road(x+u,z+v)<gap){let [,,dx,dz]=legs[i][legs[i].length-1],side=u*dz-v*dx>0?1:-1;for(let n=0;n<18&&road(x+u,z+v)<gap;n++){u+=side*dz*.74;v-=side*dx*.74}if(road(x+u,z+v)<gap)return}}
 if(bank(x+u,z+v)<.48)return;let o=make(x+u,z+v,typeof k==='number'?{quarter:k}:k,a,f);arr.push(o);return o}
 for(let line of d[6].split(';')){let [kind,u,v,a]=line.split(' ');u=+u;v=+v;a=+a
 if(kind==='r'){for(let j=0;j<3;j++)put(u+j*2,v+j,24,-.46,.9-j*.19);continue}
 put(u,v,kind==='t'?{upland:0}:{h:20,b:21,v:22,c:23}[kind],a)
 let X=u-3.2*Math.sin(a)+1.86*Math.cos(a),Z=v-3.2*Math.cos(a)-1.86*Math.sin(a)
 if(Math.abs(X)>2.7&&Math.abs(Z)>2.6)put(X,Z,[28,29,30][(i+Math.floor(R()*3))%3],a,.72+R()*.38)
 }
 if(i===3){for(let s of [-1,1])for(let j=0;j<3;j++)put(s*(10.5+j*5),-12,25);put(-3.9,-9,3,1.45,1)}
 const craft=d[5],side=[1,2,6,7,10,13,15,17,19,20,23].includes(i)?1:-1
 let cx=side*5.4,cz=-3.9
 if([2,3,9,13,17,20,21].includes(i)){cx=-3.2;cz=3.2}
 if(i===19||i===20||i===23){cx=5;cz=3}
 if(i===8){cx=6;cz=-4}
 if(i===6||i===1){cx=5.9;cz=-4.1}
 if(i===14||i===15){cx=4.6;cz=-4.5}
 if(i===4){cx=3;cz=4}
 const yard=yards[i]
 if(yard){
  for(const [kind,u,v,a] of yard.pieces)arr.push(make(x+u,z+v,{quarter:kind},a))
  if(i===4)put(cx,cz,craft,Math.atan2(cx,cz),.93)
 }else{
 let focal=put(cx,cz,craft,Math.atan2(cx,cz),.93);if(focal){cx=focal.at.x-x;cz=focal.at.z-z}
 if(focal&&(craft===1||craft===14))put(cx,cz,{'fx/emit':{smoke:.23,push:[.4,.7,.05],lasts:3}},0).at.y+=2.48
 for(let j=0;j<5;j++){let a=j*1.37+i,u=cx+Math.sin(a)*2.53,v=cz+Math.cos(a)*2.53;if(Math.abs(u)>2&&Math.abs(v)>2.45)put(u,v,[30,28,29,29,30,26,28,29,30,27,29,29,30,28,27,30,28,27,27,27,28,28,27,28][i],a,.45+R()*.48)}
 for(let j=0;j<(i===5?6:3);j++){let a=i*.87+.1*R(),u=Math.sin(a)*10+Math.cos(a)*(j-1)*2.77,v=Math.cos(a)*10-Math.sin(a)*(j-1)*2.77;if(road(x+u,z+v)>3.9&&Math.abs(v)>2&&Math.abs(u)>4.6&&i!==3)put(u,v,i===5||i===0||i===23?26:24,a,.78+R()*.24)}
 }
 for(let j=0;j<d[2];j++){let lane=j%3,u=lane===0?-2.1-(j%5)*.48:lane===1?2.22+(j%4)*.71:0,v=lane===2?4.25:-2.45-1.71*Math.floor(j/3);if(lane===2)u=-4+Math.floor(j/3)*2.6
 if(yard)[u,v]=yard.stops[[3,0,2][j]??3]
 let o=person(x+u,z+v,i+j,0);arr.push(o);actors.push({o,i,j,cx:x+cx,cz:z+cz,x:x+u,z:z+v,a:lane===2?1.57:0,phase:R()*6.28,speed:.59+R()*.41})}
 for(let l of actors)if(l.i===i){let saved=errands.get(i*32+l.j);if(saved){let [u,v,order,goal,bundle,until]=saved;l.o.at=[1,u,column(u,v),v];l.order=order;l.dest=goal;l.until=time.now+until;if(bundle&&i!==0)l.bundle=make(u,v,{verge:2},0,.85);errands.delete(i*32+l.j)}}
 if(i===0){
  for(const l of actors)if(l.i===0&&l.j===grain.carrier)l.o.size.y=l.o.size.x+.008
  loadGrain(arr,x,z)
 }
 if(rescued.has(i))arr.push(make(x+2.6,z+2.5,{quarter:28}))
 return arr}
function hedges(i,j,x,z,dx,dz,len){let arr=[],seed=83+i*581+j*723,R=()=>(seed=seed*16807%2147483647)/2147483647,d=districts[i],woods=d[3]<.88
 for(let h=0;h<(woods?22:10);h++){let s=R()<.5?-1:1,l=(j+R())*32;if(l>len-14||l<23)continue
 let w=(2.2+R()*(woods?9:4))*s,u=x+l*dx+w*dz,v=z+l*dz-w*dx
 if(v<60&&v> -73||clearing(u,v)<13||road(u,v)<2.05||bank(u,v)<1.4)continue
 if(Math.abs(v)<185&&Math.abs(u)<150&&R()<.59)continue
 let f=R(),q=f<(woods?.47:.12)?{canopy:4*Math.floor(d[4]/4)+Math.floor(R()*4)}:f<.63?{sierra:8}:f<.81?{sierra:11+i%2}:{quarter:[27,28,26,27,27,26,28,29,24,27,27,26,27,26,27,27,28,27,27,27,24,27,27,28][i]}
 if(q.canopy!==undefined&&arr.some(o=>o.canopy!==undefined&&Math.hypot(o.at.x-u,o.at.z-v)<2))continue
 arr.push(make(u,v,q,q.quarter===26?Math.atan2(dx,dz)+1.57:R()*6.28,.66+R()*.63))}
 return arr}
const cries=['cdn/sfx-distant-sheep-bells-and-bleating-outdoors.mp3','cdn/sfx-small-flock-of-crows-flapping-and-cawing.mp3','cdn/sfx-several-distant-medieval-village-voices-murmur-in-spanish.mp3','cdn/sfx-short-lonely-pilgrim-bell-over-fields.mp3','cdn/sfx-bundle-of-wood-falling-from-a-cart.mp3']
function encounter(p,i,x,z,dx,dz){let wet=climate(x,z).rain>.15,kind=wet&&Math.random()<.45?4:(Math.floor(Math.random()*5)+i)%5;let last=history.get(i)||[];for(let j=0;j<4&&(last.includes(kind)||kind===previous);j++)kind=(kind+1)%5;if(clearing(x,z)<10)kind=kind===0?1:kind===4?2:kind;previous=kind
 if(kind!==1){for(let along=-42;along<=5;along+=.75){if(kind===0&&Math.abs(along)>2||kind===4&&along>1)continue;for(let cross of kind===0?[-5,-4,-3,-2,-1,0,1,2,3,4]:[.84,1.17,2.16,2.5]){let U=x+dx*along+dz*cross,V=z+dz*along-dx*cross;if(bank(U,V)<.8||depthAt(U,V)>.01){rollAt=time.now+6;return}}}}
 let objs=[],a=Math.atan2(dx,dz),n=[6,11,3,2,1][kind]
 for(let j=0;j<n;j++){let o=kind<2?make(x,z,{flock:kind},a,.75+.45*Math.random()):person(x,z,i+j,a);objs.push(o)}
 if(kind===4)objs.push(make(x+2.5*dz,z-2.5*dx,{quarter:28},a))
 history.set(i,[kind,last[0]]);episode={i,objs,x,z,dx,dz,a,kind,start:time.now,heard:false,n};rollAt=time.now+42+Math.random()*59}
function animate(p){if(!episode)return;let {x,z,a,dx,dz,kind,start,n,objs}=episode,t=time.now-start,d=Math.hypot(p.x-x,p.z-z)
 if(t>38||d>70||kind===1&&t>9){for(let o of objs)destroy(o);episode=null;return}
 if(!episode.heard&&d<21){episode.heard=true;sound(cries[kind],[1,x,column(x,z)+1,z],{gain:.56});episode.start=time.now;t=0}
 if(!episode.heard)t=0;else if(kind===4&&episode.aided)t+=12
 for(let j=0;j<n;j++){let o=objs[j],s=kind===0?Math.min(7,t*.86)-3-j*.38:kind===1?t*2-j*.33:kind===4?2.16:.84+.33*(j%2),l=kind===0?1.4*Math.sin(j*6.8):kind===1?t*1.56+2*Math.sin(j):kind===4?episode.aided?-(time.now-episode.aided):.6*Math.cos(t):j*1.66-t*(kind===3?.69:1.15),u=x+dx*l+dz*s,v=z+dz*l-dx*s
 let y=column(u,v);if(kind===1)y+=.21+Math.min(24,t*(1.71+j*.12));else if(depthAt(u,v)>.01){episode.start=time.now-39;return}
 o.at=[1,u,y,v];o.rotation.y=kind<2?a-(kind===1?2.23:1.57):kind===4?a+Math.PI:a;o.size.z=o.size.x+.001*Math.sin(t*8+j)*(t>0&&!(kind===0&&t>8.14)?1:0)
 }}
export function roadside(p,k,say){
 const e=episode;if(!e||!e.heard||e.aided||e.kind!==4||k.freight||k.phaseRoad||k.stage||k.assigned===2)return null
 const o=e.objs[1],x=o.at.x,z=o.at.z,d=Math.hypot(p.x-x,p.z-z);if(d>3.6)return null
 return {at:[x,z],label:'Help',title:'A woodcutter’s spill',tip:'Optional · lift the fallen bundle',dist:d,reach:2.4,targetY:o.at.y+.3,duration:1.65,sound:'cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3',fn(){if(episode!==e||e.aided)return;e.aided=time.now;destroy(o);e.objs.pop();if(!rescued.has(e.i)&&parcels.has(e.i)){let [,a,b]=roads[e.i];parcels.get(e.i).push(make(a+2.6,b+2.5,{quarter:28}))}rescued.add(e.i);say('Wood bound for '+roads[e.i][0],3)}}
}
// Las Eras has room for alternate stops between the solid bay and the drip edge.
function freeStop(l,goal,h,people){
 if(!goal)return false
 const [x,z]=goal
 if(l.i===0&&people.some(p=>Math.hypot(x-p.x,z-p.z)<.9))return false
 for(const m of actors)if(m!==l&&m.i===l.i){
  if(m.exit&&h<m.release&&Math.hypot(m.exit[0]-x,m.exit[1]-z)<.9)return false
  const stop=m.dest||m.stand
  if(stop&&Math.hypot(stop[0]-x,stop[1]-z)<.78)return false
 }
 return bank(x,z)>.48
}
export function step(dt){let p=mainCamera?.at;if(!p)return
 animate(p)
 // A live save may already have the old court and its disposable bundles.
 if(!grain.o&&parcels.has(0)){
  for(const l of actors)if(l.i===0&&l.bundle){
   destroy(l.bundle);l.bundle=null;l.o.size.y=l.o.size.x
  }
  loadGrain(parcels.get(0),roads[0][1],roads[0][2])
 }
 const people=[]
 for(const t of having("keeper","at"))if(t.at.space===1)people.push(t.at)
 grainWeather(p,people)
 for(let l of actors){let o=l.o;if(!o.at)continue;let x=o.at.x,z=o.at.z,d=Math.hypot(x-p.x,z-p.z);if(d>43)continue
 if(!roads[l.i]){let i=0;for(let j=1;j<roads.length;j++)if(Math.hypot(l.x-roads[j][1],l.z-roads[j][2])<Math.hypot(l.x-roads[i][1],l.z-roads[i][2]))i=j;l.i=i;l.j=actors.indexOf(l);l.cx=roads[i][1]+4;l.cz=roads[i][2]-4}
 let h=time.now,[,X,Z]=roads[l.i]
 const yard=yards[l.i]
 if(yard&&!l.apron){
  const [,u,v,yaw]=yard.pieces.find(([kind])=>kind===38||kind===33)
  if(l.i===0){
   l.cover=[]
   for(const row of [1.83,1.24,2.31])for(const side of [0,-.93,.93,-1.78,1.78])
    l.cover.push([X+u+side,Z+v+row,'shelter'])
  }
  l.shelter=[X+u+(l.j-(districts[l.i][2]-1)/2)*.98,Z+v+1.83*Math.cos(yaw),'shelter'];l.apron=true
 }
 if(!l.shelter){let side=(l.j%2?1:-1);l.shelter=[X+side*.94,Z-.76,'shelter']}
 const rescue=l===grain.runner
 if(l.i===0)l.wet=grain.wet
 else if(h>=(l.weatherAt||0)){let w=climate(X,Z,!!yard);l.wet=w.rain+w.flurry>.18;l.weatherAt=h+2}
 if(l.i===0){
  const target=l.dest||l.stand
  if(target&&people.some(p=>Math.hypot(target[0]-p.x,target[1]-p.z)<.9)||
     l.dest&&(l.wet&&!rescue)!==(l.dest[2]==='shelter')){
   if(l.dest&&l.dest[2]==='collect')l.order=1
   if(l.dest&&l.dest[2]==='trade')l.order=0
   l.dest=null;l.sheltered=false;l.wait=0;l.probe=0
   if(grain.carrier!==l.j)o.size.y=o.size.x
  }
 }
 if(h>=(l.wait||0)&&!l.dest){
 let j=l.j,work=Math.atan2(X-l.cx,Z-l.cz)+.48*(j%3-1),job=(l.order??j)%4
 let places=yard?yard.stops.map(([u,v],n)=>[X+u,Z+v,workLabels[n]]):[[l.cx+1.85*Math.sin(work),l.cz+1.85*Math.cos(work),'trade'],[X+1.72*(j%2?1:-1),Z+1.2,'collect'],[X+(j%3-1)*1.4,Z+5.9,'deliver'],[l.x,l.z,'home']]
 if(l.i===3)places[2]=[X+3.3,Z+2.6,'deliver']
 if(l.i===0){
  job=grain.carrier<0||grain.carrier===j?grain.stop:3
  if(!l.wet&&grain.carrier<0&&l.stand?.[2]===workLabels[job]&&freeStop(l,places[job],h,people)){
   transfer(l,true)
   continue
  }
 }else if(l.bundle)job=2
 else if(job===2)job=1
 let style=Math.floor(Math.abs(X)*.39+Math.abs(Z)*.71)%5;let hide=(yard||style!==0&&style!==3)&&l.wet&&!rescue&&!l.sheltered&&depthAt(l.shelter[0],l.shelter[1])<=0
 let goal=hide?l.shelter:places[job];if(yard&&l.wet&&l.sheltered){l.wait=h+1;continue}
 if(!hide){l.order=job+1;l.sheltered=false}
 if(hide&&l.cover){
  let best=Infinity
  goal=null
  for(const stop of l.cover){
   const cost=(grain.carrier===l.j?Math.hypot(stop[0]-grain.rest[2][0],stop[1]-grain.rest[2][2]):Math.hypot(stop[0]-x,stop[1]-z))+Math.abs(stop[1]-l.shelter[1])*2
   if(cost<best&&freeStop(l,stop,h,people)&&depthAt(stop[0],stop[1])<=0&&!blocked(o,stop[0],stop[1])){
    best=cost;goal=stop
   }
  }
 }
 // Keep the delivery bay clear while a bench or collection stop is busy.
 if(l.i===0&&!hide&&!freeStop(l,goal,h,people)){
  l.order=job
  const [a,b]=places[3]
  const queue=[[a,b-1.08,'queue'],[a,b+1.08,'queue'],[a-1.08,b,'queue']]
  goal=queue.find(stop=>freeStop(l,stop,h,people)&&!blocked(o,stop[0],stop[1]))
  if(goal&&Math.hypot(x-goal[0],z-goal[1])<.1)goal=null
 }
 if(hide&&goal&&grain.arriving&&l.i===0){
  o.at=[1,goal[0],column(goal[0],goal[1]),goal[1]]
  l.stand=goal;l.sheltered=true;o.size.y=o.size.x-.008;o.errand='waiting';o.rotation.y=0
  continue
 }
 if(freeStop(l,goal,h,people)){l.exit=l.stand;l.release=h+1.6;l.stand=null;l.dest=goal;o.errand=goal[2];l.until=h+20}else {l.wait=h+1+l.speed;if(hide&&!yard)l.sheltered=true}
 }
 let step=0,b=o.rotation.y
 if(d<1.7&&(!l.dest||l.i!==0))b=Math.atan2(x-p.x,z-p.z)
 else if(l.dest){let dx=l.dest[0]-x,dz=l.dest[1]-z,L=Math.hypot(dx,dz)
 const reach=l.i===0 ? .075 : .21
 if(h>l.until&&L>=reach){l.dest=null;l.order=l.bundle?2:(o.errand==='collect'?1:0);l.wait=h+.5;o.errand='rerouting'}else if(L<reach){l.stand=l.dest;l.sheltered=l.dest[2]==='shelter';if(l.i!==0&&l.dest[2]==='collect'){o.size.y=o.size.x+.004;l.bundle=make(x,z,{verge:2},0,.85)}if(l.bundle&&l.dest[2]==='deliver'){if(l.i===3){let goods=make(X+3.3,Z+2.6,{verge:2},0,.84);goods.ends=h+7;sound(cries[2],o,{gain:.15})}o.size.y=o.size.x;destroy(l.bundle);l.bundle=null}l.dest=null;l.wait=h+2+l.phase;o.errand='waiting'
 if(l.i===0&&l.sheltered){
  if(grain.carrier===l.j){stow();transfer(l,false);sound(foldSound,o,{gain:.2})}
  o.size.y=o.size.x-.008
 }else if(rescue&&l.stand[2]===workLabels[grain.stop]){
  transfer(l,true);grain.runner=null
 }else if(l.i===0&&!l.wet&&l.stand[2]===workLabels[grain.stop]){
  if(grain.stop===0)sound(benchSound,o,{gain:.21})
  if(grain.carrier===l.j)transfer(l,false)
  else if(grain.carrier<0)l.wait=h+1
 }
 }else{
 for(let m of actors)if(m!==l&&m.i===l.i&&m.o.at){let u=x-m.o.at.x,v=z-m.o.at.z,r=Math.hypot(u,v);if(r<(l.i===0 ? .72 : .79)){dx+=L*u*1.55;dz+=L*v*1.55}}
 if(Math.abs(x-X)<1.91&&Math.abs(z-Z)<1.62&&(l.dest[2]!=='shelter'||z>Z)){if(Math.abs(dx)>Math.abs(dz))dz+=L*(z>Z?2:-2);else dx+=L*(x>X?2:-2)}
 if(l.i===0)for(const person of people){
  const u=x-person.x,v=z-person.z,r=Math.hypot(u,v)
  if(r<.84&&r>.001&&u*dx+v*dz<0){
   const side=u*dz-v*dx>=0?1:-1
   dx+=L*(u-side*v)*.95/r;dz+=L*(v+side*u)*.95/r
  }
 }
 b=Math.atan2(-dx,-dz);step=l.speed*dt;let u=x-step*Math.sin(b),v=z-step*Math.cos(b);if(h>=(l.probe||0)){l.probe=h+.21;l.turn=0;for(let off of [0,.86,-.86,1.59,-1.59,2.36,-2.36]){let A=b+off;if(!blocked(o,x-.49*Math.sin(A),z-.49*Math.cos(A))){l.turn=off;break}l.turn=3.14}}
 b+=l.turn||0;u=x-step*Math.sin(b);v=z-step*Math.cos(b);if(actors.some(m=>m!==l&&m.i===l.i&&m.o.at&&Math.abs(u-m.o.at.x)<.61&&Math.abs(v-m.o.at.z)<.61&&Math.hypot(u-m.o.at.x,v-m.o.at.z)<Math.min(.61,Math.hypot(x-m.o.at.x,z-m.o.at.z)))){step=0;l.until+=dt*.4}else if(bank(u,v)>.2){o.at=[1,u,column(u,v),v];l.phaseWalk=(l.phaseWalk||0)+step*5.9}else{l.dest=null;l.wait=h+1}
 }}
 if(l.i===0&&l.sheltered)b=Math.atan2(x-grain.rest[2][0],z-grain.rest[2][2])
 else if(l.i===0&&!l.dest&&l.stand&&workLabels.includes(l.stand[2])&&l.stand[2]!=='home'){
  const [u,,v]=grain.rest[workLabels.indexOf(l.stand[2])]
  b=Math.atan2(x-u,z-v)
 }
 o.rotation.y+=Math.atan2(Math.sin(b-o.rotation.y),Math.cos(b-o.rotation.y))*Math.min(1,dt*6);o.size.z=o.size.x+(step?.001*Math.sin(l.phaseWalk||0):0)
 if(l.bundle){let a=o.rotation.y;l.bundle.at=[1,o.at.x-.265*Math.sin(a),o.at.y+.89*o.size.y,o.at.z-.265*Math.cos(a)];l.bundle.rotation.y=a}
 }
 grain.arriving=false
 placeGrain()
 if(time.now<scan)return;scan=time.now+.32;let wanted=new Set(),best=9,leg
 function keep(id,fn){wanted.add(id);if(!parcels.has(id))parcels.set(id,fn())}
 for(let i=0;i<24;i++){let [,x,z]=roads[i],dist=Math.hypot(x-p.x,z-p.z)
 if(dist<(i===3?230:138))keep(i,()=>court(i))
 if(dist<19&&!districts[i][2]&&!episode&&time.now>=rollAt){sound(cries[1],[1,x,12,z+6],{gain:.31});let birds=[];for(let n=0;n<7;n++)birds.push(make(x,z+6,{flock:1}));episode={i,objs:birds,x,z:z+6,a:0,dx:0,dz:1,kind:1,start:time.now,heard:true,n:7};rollAt=time.now+86}
 if(dist<23&&!episode&&time.now>=rollAt&&dist>9){
 // Leave room for the whole walking party beyond the cart apron.
 const approach=yards[i]?22:6
 if(bank(x,z-approach)>2)encounter(p,i,x,z-approach,0,1)
 }
 if(dist<24&&districts[i][2]>=3&&time.now>voices){voices=time.now+16;sound(cries[2],[1,x,column(x,z)+1.53,z],{gain:.19})}
 for(let m=0;m<legs[i].length;m++){let [u,w,dx,dz,len]=legs[i][m],l=(p.x-u)*dx+(p.z-w)*dz,b=Math.abs((p.x-u)*dz-(p.z-w)*dx)
 if(b>91||l< -80||l>len+82)continue
 for(let j=Math.max(0,Math.floor((l-77)/32));j<=Math.min(Math.floor(len/32),Math.floor((l+77)/32));j++)keep(100+i*1000+m*100+j,()=>hedges(i,j,u,w,dx,dz,len))
 if(b<best&&l>12&&l<len-11){best=b;leg=[i,u,w,dx,dz,l,len]}}}
 if(leg&&!episode&&time.now>=rollAt){let [i,u,w,dx,dz,l,len]=leg,L=l+(mainCamera.rotation&&Math.cos(mainCamera.rotation.y)*dz+Math.sin(mainCamera.rotation.y)*dx>0?-1:1)*17,x=u+L*dx,z=w+L*dz;if(L>18&&L<len-12&&clearing(x,z)>12&&bank(x,z)>3&&!(z<57&&z> -78)){if(Math.random()<.54)encounter(p,i,x,z,dx,dz);else rollAt=time.now+10}}
 for(let [id,arr] of parcels)if(!wanted.has(id)){if(id===0){
  if(grain.cloth)destroy(grain.cloth)
  grain.cloth=null;grain.o=null;grain.runner=null
 }if(id<24)actors=actors.filter(l=>{if(!arr.includes(l.o))return true;errands.set(l.i*32+l.j,[l.o.at.x,l.o.at.z,l.order,l.dest,!!l.bundle,Math.max(5,(l.until||0)-time.now)]);if(l.bundle)destroy(l.bundle);return false});for(let o of arr)destroy(o);parcels.delete(id)}
}
