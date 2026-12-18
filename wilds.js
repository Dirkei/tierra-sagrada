import {margin,husbanded,tended} from './heath.js'
import {spaceFor} from './roots.js'
import {bank,district} from './waters.js'
import {column} from './land/ground.js'
import {forestSite,site,stand,sandy} from './geometry/scatter.js'
import {depthAt,level,waterKind} from './hydro.js'
import {climate} from './weather.js'
import {habitat} from './visitor.js'
import {reserve,clearing} from './circuit.js'
import {sound} from 'lib/sound'
export const schema='bool',local=true
let wildTiles=new Map(),scan=0,call=0,harvest=new Map()
// Allow a gradient of four on the steep bends. Reject dry blocks
// at 24, 6 and 2 m, keeping a skirt around the last wet cells.
function waterTile(X,Z){
 if(bank(X+12,Z+12)>72)return false
 for(let x=X+3;x<X+24;x+=6)for(let z=Z+3;z<Z+24;z+=6){
  let b=bank(x,z);if(b>20)continue
  if(b<=1.9)return true
  for(let a=x-2;a<=x+2;a+=2)for(let c=z-2;c<=z+2;c+=2){
   let d=bank(a,c);if(d>8)continue
   if(d<=1.9)return true
   for(let i=a-1;i<=a+1;i++)for(let j=c-1;j<=c+1;j++)if((i!==a||j!==c)&&bank(i,j)<=1.9)return true
  }
 }
 return false
}
const calls=['cdn/sfx-light-pond-lapping-solo-marsh-frog-croaks.mp3','cdn/sfx-gentle-stream-running-over-stones-distant-frogs.mp3','cdn/sfx-wide-deep-river-current-swelling-along-gravel-shore.mp3','cdn/sfx-cold-river-chattering-through-rocks.mp3']
let echo,source
function nearbyWater(x,z,r){
 if(depthAt(x,z)>.035)return [1,x,level(),z]
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,u=x+r*Math.cos(a),v=z+r*Math.sin(a)
  if(depthAt(u,v)>.035)return [1,u,level(),v]
 }
}
function listen(p){
 if(!echo&&time.now<call)return
 let x=p.x,z=p.z,h=level()
 if(bank(x,z)>8||Math.abs(p.y-h)>4||clearing(x,z)<=16||climate(x,z).roof||echo&&Math.hypot(source[1]-x,source[3]-z)>5){
  if(echo){echo.stop(.2);echo=null;call=time.now+1}return
 }
 if(echo&&echo.playing)return
 echo=null
 if(time.now<call)return
 source=nearbyWater(x,z,2)||nearbyWater(x,z,4);call=time.now+1
 if(!source)return
 call=time.now+12
 echo=sound(calls[waterKind(source[1],source[3])],source,{gain:.36})
}
function fill(i,j){let seed=(Math.abs(i*7351+j*19391+71931)%2147483646)+1,r=()=> (seed=seed*16807%2147483647)/2147483647,arr=[]
 function put(x,z,props,f=1){
 // Draw yaw even for rejected sites, keeping the later candidates stable.
 let yaw=r()*6.28,b=bank(x,z),rock=props.sierra===9,shrub=props.sierra===8
 if(margin(x,z,b,(rock?2:shrub?1.32:.43)*f))return
 if(!props.rushes&&husbanded(x,z)&&b>=7)return
 let y=column(x,z)
 if(!rock&&!props.rushes&&Math.hypot(column(x+1,z)-y,column(x,z+1)-y)>(shrub?1.05:.88))return
 let o=spawn({wilds:true,passable:true,at:[1,x,y,z],rotation:[0,yaw,0],size:[f,f,f],...props});arr.push(o);return o}
 let X=i*24,Z=j*24,B=district(X,Z),density=[5,7,5,6,5,5][B]
 for(let l=0;l<density+9;l++){
 let x=X+r()*24,z=Z+r()*24,b=bank(x,z),f=.62+r()*.75,v=r(),a=r(),k=r();if(x*x+z*z<4096||reserve(x,z))continue
 if(b<3.6){
  if(b> -1&&depthAt(x,z)<.17&&nearbyWater(x,z,2.6))put(x,z,{rushes:true},f)
  continue
 }
 if(depthAt(x,z)>0)continue
 if(l<density){
  if(k<.12)put(x,z,{sierra:9},f)
  else if((x*x+z*z<11881||stand(x,z)<-.07)&&spaceFor(x,z,.26*f)&&!blocked(x,z)){
   if(b<7)put(x,z,{riparian:true},f)
   else if(v<.23)put(x,z,{sierra:7},f)
   else if(sandy(x,z)>.12)put(x,z,{sierra:6},f)
   else put(x,z,{coppiceWood:{form:5+(a>.5?1:0)}},f)
  }else r()
 }
 else if(v<.48)put(x,z,{sierra:8},f)
 }
 if(waterTile(X,Z)){
  arr.surface=spawn({wilds:true,passable:true,at:[1,X+12,level(),Z+12],mere:true})
  arr.push(arr.surface)
 }
 arr.checked=6
 return arr
}
// Stream individual trunks on a separate wider ring. Independent seeds preserve other scenery.
const belts=new Map()
function stands(I,J){let rad=detail<.8?4:6,left=detail<.8?3:4
 for(let [key,b] of belts)if(!b.habitat||Math.abs(b.i-I)>rad+1||Math.abs(b.j-J)>rad+1){for(let o of b)destroy(o);belts.delete(key)}
 for(let d=0;d<=rad&&left;d++)for(let i=I-d;i<=I+d&&left;i++)for(let j=J-d;j<=J+d&&left;j++){
 if(Math.max(Math.abs(i-I),Math.abs(j-J))!==d)continue;let key=i+':'+j;if(belts.has(key))continue
 let b=[];b.habitat=true;b.i=i;b.j=j;belts.set(key,b);left--
 let seed=Math.abs(i*7283+j*31957+14321)+1,r=()=> (seed=seed*16807%2147483647)/2147483647
 for(let n=0;n<9;n++){let x=Math.fround(i*24+n%3*8+1+6*r()),z=Math.fround(j*24+Math.floor(n/3)*8+1+6*r()),a=r(),turn=r()*6.28
 if(x*x+z*z<12321||stand(x,z)<.02)continue
 let y=column(x,z),u=forestSite(x,y,z,1/Math.hypot(1,column(x+1,z)-y,column(x,z+1)-y));if(!u||a>u.density)continue
 let f=u.size;b.push(spawn({wilds:true,passable:true,at:[1,x,y,z],rotation:[0,turn,0],size:[f,f,f],canopy:2*u.mesh+1}))}
 }}
let little=[],lastX=Infinity,lastZ=Infinity
// At 1.1 seconds per pick, fewer than 128 sites can be cut in 135 seconds.
export function regrow(k,dt){
 for(let i=k.wildCount-1;i>=0;i--){let left=k.wildCuts[i]-dt
 if(left>0){k.wildCuts[i]=left;continue}
 let j=k.wildCount-1;k.wildCount=j
 if(i!==j){k.wildCuts[i]=k.wildCuts[j];k.wildSites[i]=[k.wildSites[j].x,k.wildSites[j].y]}
 k.wildCuts[j]=0;lastX=Infinity}
}
function cut(k,i,j){for(let n=0;n<k.wildCount;n++)if(k.wildSites[n].x===i&&k.wildSites[n].y===j)return true;return false}
function blocked(x,z){for(const o of near([1,x,column(x,z),z],6,'at')){
 let h=o.sierra,w=h===8?1.32:h===7?1.34:h===9?2:h===6||o.riparian||o.coppiceWood?.form>=5?.36:o.upland!==undefined?3.7:o.grove?.kind===7?4:0
 if(w&&Math.hypot(o.at.x-x,o.at.z-z)<1.22+w*o.size.x)return true
 }return false}
function herbBed(x,z){return bank(x,z)>.65&&depthAt(x,z)===0}
// A site stays the same through a storm or harvest. Soil and drainage, not
// today's shower, decide which herb regrows at the stored grid coordinates.
export function flora(i,j,x,z){
 const h=Math.abs(i*7+j*11+district(x,z))%8,b=bank(x,z),y=column(x,z)
 const grade=Math.hypot(column(x+1,z)-y,column(x,z+1)-y)
 if(grade>.88||tended(x,z)||b<4&&margin(x,z,b,.38))return -1
 if(b<6)return [1,5,7][h%3]
 if(husbanded(x,z)===2)return [3,1,7,5][h%4]
 if(grade>.41||sandy(x,z)>.44)return [0,2,4,6][h%4]
 return h
}
let refreshed=false
export function step(dt){if(!mainCamera||time.now<scan)return;scan=time.now+.15
 let p=mainCamera.at,I=Math.floor(p.x/24),J=Math.floor(p.z/24),radius=detail<.8?2:3,budget=radius
 stands(I,J)
 listen(p)
 if(!refreshed){
  for(let o of little)destroy(o);little=[]
  for(let o of harvest.values())destroy(o);harvest.clear();lastX=Infinity;refreshed=true
 }
 const h=level()
 for(let [key,A] of wildTiles){if(A.checked!==6||Math.abs(A.i-I)>radius||Math.abs(A.j-J)>radius){for(let o of A)destroy(o);wildTiles.delete(key)}else if(A.surface&&Math.abs(A.surface.at.y-h)>.000001)A.surface.at.y=h}
 for(let n=0;n<=radius&&budget;n++)for(let i=I-n;i<=I+n&&budget;i++)for(let j=J-n;j<=J+n&&budget;j++){let key=i+':'+j;if(wildTiles.has(key)||Math.max(Math.abs(i-I),Math.abs(j-J))!==n)continue;let A=fill(i,j);A.i=i;A.j=j;wildTiles.set(key,A);budget--}
 let k;for(let t of having('keeper','player'))if(t.player===me){k=t.keeper;break}
 if(!k)return
 for(let [id,o] of harvest)if(Math.hypot(o.at.x-p.x,o.at.z-p.z)>27||!herbBed(o.at.x,o.at.z)||blocked(o.at.x,o.at.z)||cut(k,o.siteI,o.siteJ)){destroy(o);harvest.delete(id)}
 if(p.x*p.x+p.z*p.z<3969){lastX=Infinity;for(let o of little)destroy(o);little=[];return}
 if(Math.abs(lastX-p.x)+Math.abs(lastZ-p.z)>1){lastX=p.x;lastZ=p.z
 for(let i=Math.floor(p.x/9)-2;i<=Math.floor(p.x/9)+2;i++)for(let j=Math.floor(p.z/9)-2;j<=Math.floor(p.z/9)+2;j++){
 let id=i+':'+j,[x,z]=site(i,j);if(x*x+z*z<4096||!herbBed(x,z)||reserve(x,z)||harvest.has(id)||Math.hypot(x-p.x,z-p.z)>23||cut(k,i,j)||blocked(x,z))continue
 let h=flora(i,j,x,z);if(h<0)continue
 let o=spawn({wilds:true,passable:true,at:[1,x,column(x,z),z],size:[1.32,1.32,1.32],sierra:h<6?h:h+5});o.siteI=i;o.siteJ=j;harvest.set(id,o)}}
 little=little.filter(o=>{if(!o.stranded&&Math.hypot(p.x-o.at.x,p.z-o.at.z)<30)return true;destroy(o);return false})
 if(little.length>=6)return
 let u=time.now*17,x=p.x+14*Math.sin(u),z=p.z+14*Math.cos(u)
 if(x*x+z*z<4096||reserve(x,z))return
 let kind=depthAt(x,z)>0?3:little.length<2?[0,4,5][Math.floor(u)%3]:[1,2,6][Math.floor(u)%3]
 if(!habitat(kind,x,z)||tended(x,z))return
 // Let the grazers start on gentler margins and the fox near cover.
 if(kind===0||kind===4||kind===5){
  const y=column(x,z)
  if(Math.hypot(column(x+1,z)-y,column(x,z+1)-y)>.59)return
  if(kind===5&&(husbanded(x,z)===2||stand(x,z)<-.32)||kind===4&&stand(x,z)<-.19)return
 }
 little.push(spawn({wilds:true,passable:true,at:[1,x,kind===3?h:column(x,z),z],rotation:[0,0,0],size:[1,1,1],visitor:kind}))
}
export function sprig(x,z,k){
 for(let [id,o] of harvest)if(Math.hypot(o.at.x-x,o.at.z-z)<1.55)return {o,take:()=>{
 let n=k.wildCount;if(n>=128||cut(k,o.siteI,o.siteJ)||!herbBed(o.at.x,o.at.z)||blocked(o.at.x,o.at.z))return false
 k.wildSites[n]=[o.siteI,o.siteJ];k.wildCuts[n]=135;k.wildCount=n+1
 destroy(o);harvest.delete(id);return true}}
}
