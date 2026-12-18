import {build,material} from 'lib/mesh'
import {column} from './land/ground.js'
import {depthAt,level} from './hydro.js'
import {bank} from './waters.js'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=2,lods=[86],shader=material().replace('c.normal = worldNormal',`let kind=visitor(k);let close=1.-smoothstep(9.,30.,distance(c.at,camera.at));
 let foot=instinct_stride(k);let low=instinct_bow(k);
 if(kind==1.||kind==2.||kind==6.){c.at+=rotate(vec3f(0.,abs(v.at.x)*.85*sin(camera.time*select(27.,93.,kind==6.)+at_z(k)),0.),k);}
 else if(kind!=3.){let gait=foot*sign(v.at.x*v.at.z)*close*(1.-smoothstep(.03,select(.22,.57,kind==5.),v.at.y));let reach=smoothstep(select(.11,.32,kind==5.),select(.31,.74,kind==5.),-v.at.z);
 c.at+=rotate(vec3f(.018*reach*sin(camera.time*2.),.053*max(gait,0.)-reach*low,.114*gait+sign(v.at.z)*.048*abs(foot)*sin(3.14159*clamp(v.at.y/select(.19,.56,kind==5.),0.,1.))),k);}
 c.normal = worldNormal`).replace('roughness, metalness, c.emissive','roughness, (19.+7.*powderLayer(c.thing,c.at)) / 255., c.emissive')
import {beast} from './anatomy.js'
export function mesh(m,lod,t){let k=t.visitor;build(m,g=>beast(g,k,lod===1))}
// Test the footprint in every heading, including the 41 cm bill reach.
export function habitat(k,x,z){
 if(k===1||k===2||k===6)return true
 const duck=k===3,r=duck?.49:k===0?.4:1.04,b=bank(x,z)
 if(!duck&&b>5)return true
 if(duck?depthAt(x,z)<.17:depthAt(x,z)>0)return false
 for(let i=0;i<8;i++){
  let d=depthAt(x+r*Math.sin(i*Math.PI/4),z+r*Math.cos(i*Math.PI/4))
  if(duck?d<.09:d>0)return false
 }
 return true
}
import {climate} from './weather.js'
import {shed} from './powder.js'
import {reserve} from './circuit.js'
// The weather's own wind vector points from the keeper towards a downwind animal.
export function alarm(t,c,base){
 const p=t.at,h=time.now,d=Math.hypot(c.x-p.x,c.z-p.z)
 if(d>=20)return false
 if(h>=(t.senseAt||0)){
 t.senseAt=h+.21
 const w=climate(p.x,p.z,true),scent=((p.x-c.x)*w.windX+(p.z-c.z)*w.windZ)/(Math.max(1,d)*Math.max(.01,Math.hypot(w.windX,w.windZ)))
 let noise=0,screen=1
 for(let own of having('keeper'))if(own.player===me){
  const k=own.keeper
  if(own.roadStep)noise=k.cart&&(k.phaseRoad>0&&k.phaseRoad<=3||!k.phaseRoad&&(own.at.z>24||own.at.z< -25||Math.abs(own.at.x)>32))?.36:k.rushing?.29:0
  break
 }
 for(let j=1;j<5;j++){let u=j/5,X=p.x+(c.x-p.x)*u,Z=p.z+(c.z-p.z)*u;if(column(X,Z)>p.y+.4+(c.y-p.y-.4)*u){screen=.38;break}
 for(let o of near([1,X,column(X,Z)+1,Z],3,'at'))if(o.quarter>=20&&o.quarter<=25||o.upland!==undefined||o.cottage||o.parish!==undefined){screen=.38;break}}
 t.alarmRange=base*Math.max(.25,screen+noise+.19*scent)
 }
 return d<t.alarmRange
}
export function step(t,dt){
 if(!mainCamera?.at)return
 if(!t.instinct){t.instinct={};return}
 const p=t.at,k=t.visitor,air=k===1||k===2||k===6,duck=k===3,c=mainCamera.at,h=time.now,r=t.instinct
 if(!t.rangeHome)t.rangeHome=[p.x,p.z]
 let [a,b]=t.rangeHome,panic=false,q=c
 panic=alarm(t,c,k===5?10:k===0?6:air?.95:4)
 if(!panic&&(k===0||k===3))for(let v of near(t,6,'visitor'))if(v.visitor===4){panic=true;q=v.at;break}
 if(h>=(t.validUntil||0)){t.validUntil=h+.31;if(!habitat(k,p.x,p.z)){t.stranded=true;return}}
 if(t.target&&h>=(t.checkTarget||0)){t.checkTarget=h+.35;let target=t.target.at;if(!target||panic){t.target=null;t.goal=null;t.nextGoal=h;t.mode=panic?'watch':'search'}else if(t.goal&&Math.hypot(target.x-t.goal[0],target.z-t.goal[1])>.5){t.nextGoal=h}}
 if(panic&&!t.fright){t.fright=true;t.alert=h+.22;t.nextGoal=t.alert;t.goal=null}
 if(!panic){t.fright=false;if(!t.goal)t.alert=0}
 if(h>=(t.nextGoal||0)){
 let angle=panic?Math.atan2(p.z-q.z,p.x-q.x):Math.random()*6.28,L=panic?(air?2:7):air?2:duck?3:k===0?3:7
 t.goal=null;t.mode='watch';t.nextGoal=h+1.5
 if(!panic&&Math.hypot(a-p.x,b-p.z)>6)angle=Math.atan2(b-p.z,a-p.x)
 t.target=null
 if(!panic&&k===4)for(let v of near(t,11,'visitor'))if(v.visitor===0){t.target=v;L=Math.min(7,Math.hypot(v.at.x-p.x,v.at.z-p.z));angle=Math.atan2(v.at.z-p.z,v.at.x-p.x);break}
 if(!panic&&air)for(let v of near(t,6,'sierra'))if(v.sierra<6){t.target=v;angle=Math.atan2(v.at.z-p.z,v.at.x-p.x);L=Math.hypot(v.at.x-p.x,v.at.z-p.z);break}
 for(let turn of [0,.59,-.59,1.2,-1.2,2.6]){let u=Math.cos(angle+turn),v=Math.sin(angle+turn),x=p.x+L*u,z=p.z+L*v
 if(!habitat(k,x,z)||reserve(x,z)||!air&&!duck&&Math.abs(column(x,z)-p.y)>2)continue
 t.goal=[x,z];t.nextGoal=h+13;t.mode=panic?'escape':duck?'dabble':air?'forage':k===4?'hunt':'graze';t.pace=panic?(air?1.8:duck?1.4:4.1):air?.83:duck?.39:k===0?1.12:.82
 if(panic&&k===0&&t.snowy>.06&&t.coatLoad>.19){shed(t,p.y+.26,14);t.coatLoad=.015;t.scatterAt=h}break}
 }
 let x=p.x,z=p.z,advance=0
 if(t.goal){let dx=t.goal[0]-x,dz=t.goal[1]-z,l=Math.hypot(dx,dz),diff=Math.atan2(-dx,-dz)-t.rotation.y;t.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*11)
 if(l>.09){advance=Math.min(l,dt*t.pace);x+=dx*advance/l;z+=dz*advance/l}
 if(l<=.09||!habitat(k,x,z)||!air&&!duck&&Math.abs(column(x,z)-column(p.x,p.z))>.24){x=p.x;z=p.z;advance=0;t.goal=null;t.alert=0;t.nextGoal=h+(panic?.37:2+Math.random()*6);let close=t.target?.at&&Math.hypot(t.target.at.x-x,t.target.at.z-z)<.48;t.mode=panic?'watch':k===4?'sniff':air?(close?'nectar':'hover'):'feed';if(air&&!close||k===4&&t.target)t.nextGoal=h+.44}
 }
 t.beat=(t.beat||0)+advance*(k===0?6:4.8);r.stride=advance?Math.sin(t.beat):0;r.bow+=((!advance&&!panic?(.66+.28*Math.sin(h*3))*(k===5?1.18:k===4?.36:.152):0)-r.bow)*Math.min(1,dt*4)
 let floor=duck?level():air&&depthAt(x,z)>0?level():column(x,z)
 let y=air?floor+(advance||t.mode==='hover'?.74+.13*Math.sin(h*6):.32):floor+(k===0&&advance?.135*Math.abs(r.stride):0)
 t.at=[1,x,air?p.y+(y-p.y)*Math.min(1,dt*6):y,z]
}
