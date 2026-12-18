import {impact} from './litter.js'
import {woods,trimStage,splitJob,splitCount,duration,fireTime} from './timber.js'
import {sound} from 'lib/sound'
import {column} from './land/ground.js'
const patches=new Map(),key=(x,z)=>Math.fround(x)+':'+Math.fround(z)
let loaded=false
function tidy(a){for(let o of [a.stump,a.logs,a.scar])if(o?.at)destroy(o);a.stump=a.logs=a.scar=null}
function reset(a){tidy(a);let o=a.o;if(o?.at&&a.size){o.size=a.size;o.rotation=a.rot;o.lopped=false;if(o.prune)o.prune=0}a.o=null}
function attach(a,o){if(a.o===o)return;reset(a);a.o=o;a.size=[o.size.x,o.size.y,o.size.z];if(!o.rotation)o.rotation=[0,0,0];a.rot=[o.rotation.x,o.rotation.y,o.rotation.z]}
function findTree(x,z){for(let o of near([1,x,column(x,z),z],2,'at'))if(key(o.at.x,o.at.z)===key(x,z)&&(o.canopy!==undefined||o.grove?.kind===5)&&!o.coppice)return o}
export function safeYaw(tree,preferred,length){let x=tree.at.x,z=tree.at.z,best=-Infinity,yaw=preferred,obstacles=[]
 for(let o of near(tree,length+6,'at')){if(o===tree)continue;let r=o.cottage||o.parish!==undefined||o.upland!==undefined||o.stillroom?4:o.quarter>=20&&o.quarter<26?3:o.canopy!==undefined||o.coppice?.id?1:0;if(r&&Math.hypot(o.at.x-x,o.at.z-z)>.15)obstacles.push([o.at.x,o.at.z,r])}
 for(let i=0;i<16;i++){let a=preferred+(i%2?-1:1)*Math.ceil(i/2)*.392699,score=-.08*i
 for(let j=1;j<=5;j++){let X=x+Math.sin(a)*j*length*.18,Z=z+Math.cos(a)*j*length*.18;if(X>-10&&X<21&&Z>-10&&Z<9||X>-9&&X<-2&&Z>11&&Z<23)score-=9;for(let [u,v,r] of obstacles)if(Math.hypot(X-u,Z-v)<r+.6)score-=r}
 if(score>best){best=score;yaw=a}if(score===0)break}return yaw}
export function forestTime(k,dt){k.cutClock+=dt
 if(!loaded){loaded=true;for(let i=0;i<512;i++)if(k.cutEnd[i]>k.cutClock){let x=k.cutX[i],z=k.cutZ[i];patches.set(key(x,z),{i,x,z,angle:k.cutAngle[i]})}}
 if(!patches.size)return
 // Arrivals include newly streamed trees. An existing crown only needs one lookup at restore.
 for(const prop of ['canopy','grove'])for(const o of changed(prop,'at')){
 if(o.coppice||o.canopy===undefined&&o.grove?.kind!==5)continue
 let a=patches.get(key(o.at.x,o.at.z));if(a&&!a.o?.at)attach(a,o)
 }
 for(let [id,a] of patches){let {i,x,z}=a,left=k.cutEnd[i]-k.cutClock
 if(left<=0){reset(a);patches.delete(id);k.cutEnd[i]=0;continue}
 if(left<=120&&k.cutState[i]>16)k.cutState[i]=16
 if(!a.o?.at){if(a.stump||a.logs||a.scar)tidy(a);if(a.checked||mainCamera?.at&&Math.hypot(mainCamera.at.x-x,mainCamera.at.z-z)>210)continue;a.checked=true;let tr=findTree(x,z);if(!tr){tidy(a);continue}attach(a,tr)}
 let o=a.o,n=k.cutState[i],y=o.at.y,r=radius(o,a.size[0]),f=r/.24
 if(n<16){if(!a.scar?.at)a.scar=spawn({oakSign:1,at:[1,x,y+.38,z],rotation:[0,a.angle||0,0],size:[f,1,f],passable:true});a.scar.oakSign=Math.min(3,n);a.scar.rotation.y=a.angle||0;continue}
 if(a.scar?.at){destroy(a.scar);a.scar=null}
 if(!a.stump?.at)a.stump=spawn({at:[1,x,y,z],rotation:[0,0,0],size:[f,1,f],coppice:{id:0,yaw:0},passable:true})
 let age=time.now-(a.fall??-10)
 if(a.fall!==undefined&&age<a.span+.5){let u=Math.min(1,age/a.span),b=Math.max(0,age-a.span),tilt=a.tilt*Math.pow(u,a.power)-a.spring*Math.sin(b*12.56)*Math.max(0,1-2*b)
 let yaw=a.angle+Math.PI;// Rotate about the hinge across the cut, keeping the original crown heading.
 let heading=yaw+Math.sin(u*3.14)*a.twist,delta=a.rot[1]-heading,ct=Math.cos(tilt),st=Math.sin(tilt),cd=Math.cos(delta),sd=Math.sin(delta)
 o.rotation=[Math.asin(st*cd),heading+Math.atan2(sd,ct*cd),Math.atan2(st*sd,ct)]
 if(u===1&&!a.hit){a.hit=true;impact(x,z,a.height,a.mass,a.kind,yaw)}continue}
 if(n>16&&trimStage(k,i)<4){
 if(a.logs?.at){destroy(a.logs);a.logs=null}
 if(o.lopped){o.size=a.size;o.lopped=false}
 let trim=trimStage(k,i);if(o.prune!==trim)o.prune=trim
 if(a.resting!==o){let yaw=a.angle+Math.PI,delta=a.rot[1]-yaw,tilt=a.tilt??1.52,ct=Math.cos(tilt),st=Math.sin(tilt),cd=Math.cos(delta),sd=Math.sin(delta)
 o.rotation=[Math.asin(st*cd),yaw+Math.atan2(sd,ct*cd),Math.atan2(st*sd,ct)];a.resting=o}
 continue}
 if(!o.lopped){o.lopped=true;o.size=[.001,.001,.001];if(!a.hit&&age<2)spawn({at:[1,x,y+.2,z],passable:true,'fx/emit':{dust:2,out:1.4,lasts:.5},ends:time.now+.4})}
 if(n>16&&!a.logs?.at)a.logs=spawn({at:[1,x,column(x-.9*Math.sin(a.angle||0),z-.9*Math.cos(a.angle||0)),z],rotation:[0,a.angle+Math.PI,0],size:[1,1,1],coppiceWood:{form:4,pieces:n-16},passable:true})
 if(n>16&&a.logs?.at){let type=o.grove?.kind===5?7:o.canopy>>2;if(k.splitHits[i]<splitCount(type)&&n!==16+splitCount(type))k.cutState[i]=n=16+splitCount(type);let d=a.logs.coppiceWood;d.pieces=n-16;d.species=o.grove?.kind===5?7:o.canopy>>2;d.slot=a.i;d.hits=k.splitHits[a.i]}
 if(n===16&&a.logs?.at){destroy(a.logs);a.logs=null}
 if(left<25){let s=1-left/25;o.size=[s*a.size[0],s*a.size[1],s*a.size[2]];o.rotation=a.rot}
 }}
function radius(o,f){return (o.grove?.kind===5?.51:[.255,.26,.26,.24,.24,.19,.18,.23][o.canopy>>2])*f}
export function treeJob(t,k,job,say,cut,tumble,twine){let best=2,o,angle,p=t.at
 for(let v of near(t,3.6,'at')){if(v.canopy===undefined&&v.grove?.kind!==5||v.coppiceWood&&v.coppiceWood.form<5||v.coppice||v.canopy>=28)continue
 let dx=p.x-v.at.x,dz=p.z-v.at.z,d=Math.hypot(dx,dz),face=(dx*Math.sin(t.rotation.y)+dz*Math.cos(t.rotation.y))/Math.max(.01,d),score=d*.11+1-face
 if(d<2.15){let tree=patches.get(key(v.at.x,v.at.z));if(tree&&k.cutState[tree.i]>16){for(let u of [.75,1.5,2.5]){let X=dx+u*Math.sin(tree.angle),Z=dz+u*Math.cos(tree.angle);face=Math.max(face,(X*Math.sin(t.rotation.y)+Z*Math.cos(t.rotation.y))/Math.max(.01,Math.hypot(X,Z)))}score=d*.11+1-face}}
 if(d<2.15&&face>.82&&score<best){best=score;o=v;angle=Math.atan2(dx,dz)}}
 if(!o)return null
 let x=o.at.x,z=o.at.z,y=o.at.y,id=key(x,z),a=patches.get(id),n=a?k.cutState[a.i]:0,kind=o.grove?.kind===5?7:o.canopy>>2,w=woods[kind],f=a?.size?.[0]||o.size.x,r=radius(o,f),height=[6,10,8,6.3,8,3.15,7,5][kind]*(a?.size?.[1]||o.size.y)*(kind===7?1:.89+.068*(o.canopy%4)),hits=Math.min(15,Math.max(2,Math.round(w[3]*f))),count=splitCount(kind),at=[x,z]
 if(n>=16){if(n===16||time.now-(a.fall??-10)<(a.span||1.7)+.5)return null
 return splitJob(k,job,say,at,y+.32,a.i,kind,n-16,cut,twine,left=>{k.cutState[a.i]=16+left},a.angle+Math.PI)}
 let j=job(at,'Chop',w[0]+' · '+n+'/'+hits,w[1]+' · '+fireTime(duration(w)),.52+.002*w[2]+.05*f,cut,()=>{
 if(!a){let i=0;while(i<512&&k.cutEnd[i]>k.cutClock)i++;if(i===512)return say('Let a stand recover');a={i,x,z};patches.set(id,a);attach(a,o);k.cutX[i]=x;k.cutZ[i]=z}
 k.cutAngle[a.i]=a.angle=angle;k.cutEnd[a.i]=k.cutClock+(n+1>=hits?600:150);k.cutState[a.i]=n+1
 if(n+1>=hits){k.limbed[a.i]=0;k.splitHits[a.i]=0;k.cutState[a.i]=16+count;k.cutAngle[a.i]=a.angle=safeYaw(o,angle+Math.PI,height)-Math.PI;a.fall=time.now;a.kind=kind;a.height=[6,10,8,6.3,8,3.15,7,5][kind]*a.size[1]*(kind===7?1:.89+.068*(o.canopy%4));a.mass=Math.min(1.65,.4+a.height*r*r*w[2]/43);a.span=.69+.081*a.height+.16*a.mass;a.power=[2.5,2,2.3,1.75,2.14,1.85,2.6,2.8][kind];a.twist=[.09,-.03,.065,.17,-.12,-.18,.08,-.09][kind];a.spring=[.07,.16,.13,.19,.14,.12,.08,.04][kind];let d=.72*a.height;a.tilt=Math.max(.7,Math.min(1.82,Math.atan2(d,column(x-d*Math.sin(a.angle),z-d*Math.cos(a.angle))-y+.43)));sound(tumble,[1,x,y+1,z],{gain:.66});say('Timber · clear limbs · '+w[0])}},y+.38,11,true);j.oak=id;j.radius=r;return j}
