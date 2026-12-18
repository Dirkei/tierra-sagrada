import {warmthTier} from './simples.js'
import {frontTime,stretch} from './cells.js'
import {level} from './hydro.js'
import {column} from './land/ground.js'
import {bank} from './waters.js'
import {skyAt,skyWatch,lightning,windAngle} from './cells.js'
// Nearby awnings and pitched roofs, in their own rotated frames. The same
// planes are used for clothing, particle clipping, ground finish and haze.
const roofs=new Float32Array(12*8)
let refreshAt=0,count=0,rx=Infinity,rz=Infinity
function refresh(x,z){
 if(Math.abs(x-rx)<3&&Math.abs(z-rz)<3&&time.now<refreshAt)return
 refreshAt=time.now+1
 rx=x;rz=z;count=0
 function add(o,w,d,y,slope,front=0){
  if(count>=12)return
  const a=o.rotation?.y||0,f=o.size.x
  roofs.set([o.at.x+front*f*Math.sin(a),o.at.z+front*f*Math.cos(a),Math.cos(a),Math.sin(a),w*f,d*f,o.at.y+y*f,slope],8*count++)
 }
 const at=[1,x,column(x,z),z]
 // Negative slope denotes a single pitch falling toward local +Z.
 for(const o of near(at,23,'quarter'))if(o.quarter===38||o.quarter===33)add(o,1.93,1.85,2.63,-.172,.7)
 else if(o.quarter===34)add(o,1.52,1.21,2.9,-.186,-.37)
 for(const o of near(at,23,'stations','procession')){
  const k=o.procession
  if(k<4){const style=Math.floor(Math.abs(o.at.x)*.39+Math.abs(o.at.z)*.71)%5
   if(style===0||style===3)add(o,1.56,1,2.55,-.11)
   else add(o,1.56,1,2.52,0)
  }
  else if(k===4)add(o,1.76,1.8,1.98,1.14)
  else if(k===5)add(o,1.9,1.9,4.98,0)
  else if(k>=19&&k<=22)add(o,1.22,1.18,2.17,0)
 }
 for(const o of near(at,23,'upland'))add(o,o.upland?3:2,o.upland?3:2,o.upland===2?12.98:o.upland?6.98:2.98,o.upland?.7:1.5)
 for(const o of near(at,23,'grove'))if(o.grove.kind===7)add(o,3.22,2.74,6.53,.496)
 gpu.writeBuffer(roofs)
}
function shelter(x,z){
 // The two tile beds above the south doors and the hood over the church steps.
 if(Math.abs(x)<=1.84&&Math.abs(z-9)<=1.13||Math.abs(x)<=3.095&&Math.abs(z+10.35)<=.76)return 1
 if(Math.abs(x+5.5)<=3&&Math.abs(z-15.5)<=2.5)return 2
 if(Math.abs(x+5)<=2.66&&Math.abs(z-21)<=2.35||Math.abs(x+8.08)<=2.55&&Math.abs(z-4.5)<=3.04)return 1
 for(let i=0;i<count*8;i+=8){
  const dx=x-roofs[i],dz=z-roofs[i+1],c=roofs[i+2],s=roofs[i+3]
  if(Math.abs(dx*c-dz*s)<=roofs[i+4]&&Math.abs(dx*s+dz*c)<=roofs[i+5])return 1
 }
 return 0
}
// Cover the 11 m storm radius at half-metre intervals. Keep the sampled
// origin with the grid: the eye can move again before the draw.
const field=new Float32Array(4+46*46)
let fx=Infinity,fz=Infinity
function patch(x,z){
 const a=Math.floor(x*2)*.5-11,b=Math.floor(z*2)*.5-11
 field[2]=level()
 if(fx===a&&fz===b){gpu.writeBuffer(field,0,16);return}
 const dx=(a-fx)*2,dz=(b-fz)*2
 fx=a;fz=b;field[0]=a;field[1]=b
 // Shift whole rows in place before filling the exposed edges. A half-metre
 // step costs only 46 new columns (91 on a diagonal).
 const first=Math.min(46,Math.max(0,-dx)),last=Math.max(0,Math.min(46,46-dx))
 for(let n=0;n<46;n++){
  const j=dz<0?45-n:n,row=4+j*46,old=row+dz*46
  const reuse=j+dz>=0&&j+dz<46&&first<last
  if(reuse)field.copyWithin(row+first,old+first+dx,old+last+dx)
  for(let i=0;i<46;i++){
   if(reuse&&i===first){i=last-1;continue}
   const u=a+i*.5,v=b+j*.5,h=column(u,v)
   // Wettable ground is near elevation 10. Tag it below the terrain
   // range, retaining the bed itself for interpolation before flooding.
   field[row+i]=h<10.05&&bank(u,v)<=.22?h-64:h
  }
 }
 gpu.writeBuffer(field)
}
const ramp=(x)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// Three independent apertures. The outside cell supplies weather at the
// north wall. The roof still blocks all ordinary world precipitation.
let blocked=true
// The cold part of each watch still governs breath and thaw.
const gap=[0,0,0]
const tileSnapshot=new Float32Array(6)
const centres=[-5.5,-7.45,-3.55]
let loss=0,wallRain=0,wallSnow=0,drift=0
export function airLoss(){return loss}
export function setApertures(k,dt){
 blocked=k.clog
 const c=climate(-5.5,12.86)
 gap[0]=ramp(k.hutHinge);gap[1]=ramp(k.swing[0]);gap[2]=ramp(k.swing[1])
 const gust=ramp(c.windZ/6)
 loss=.5*gap[0]+.25*(gap[1]+gap[2])
 drift=Math.max(-.34,Math.min(.34,c.windX*.084))
 wallRain=c.rain*(.43+.57*gust);wallSnow=c.flurry*(.54+.46*gust)
 settleTiles(k,dt)
}
// My tuning: each Home Warmth threshold doubles evaporation. Melt
// fast enough that even at full heat the snow leaves a visible film.
const meltRate=[.009,.016,.026,.045,.08]
export function settleTiles(k,dt){
 const tier=warmthTier(k),dry=.0025*(1<<tier),tiles=k.sill
 for(let i=0;i<3;i++){
  const snow=wallSnow*gap[i],rain=wallRain*gap[i]
  if(!tiles[i+3]&&!tiles[i]&&!snow&&!rain)continue
  const thaw=Math.min(tiles[i+3],dt*meltRate[tier]*(1-.9*snow))
  tiles[i+3]=Math.min(1,tiles[i+3]-thaw+dt*.09*snow)
  tiles[i]=Math.min(1,Math.max(0,tiles[i]+.68*thaw+dt*(.11*rain-dry)))
 }
 // Climate can be sampled between keepers. Never retain a departed keeper's array.
 for(let i=0;i<6;i++)tileSnapshot[i]=tiles[i]
}
function tongue(x,z,i,reach){
 const dz=Math.max(0,z-13.38),dx=Math.abs(x-centres[i]-drift*dz)
 const width=(i===0?.94:.398)+.15*dz
 return (1-ramp((dx/width-.68)/.43))*(1-ramp(dz/reach))
}
export function climate(x,z,outside=false){
 const {rain,flurry,wet,snow,warning,shade}=skyAt(x,z,frontTime(time.now))
 const roof=outside?0:shelter(x,z)
 const angle=windAngle(frontTime(time.now))+.09*Math.sin(time.now*.23+x*.003)
 const gust=1+.35*Math.sin(time.now*1.3+x*.16)+.14*Math.sin(time.now*3.6-z*.21)
 if(roof===2){
  let fall=0,patch=0,ice=0
  for(let i=0;i<3;i++){
   const at=tongue(x,z,i,wallSnow>0?2.24:1.48)
   fall=Math.max(fall,gap[i]*at);patch=Math.max(patch,tileSnapshot[i]*tongue(x,z,i,1.55));ice=Math.max(ice,tileSnapshot[i+3]*tongue(x,z,i,2.24))
  }
  return {roof,rain:wallRain*fall,flurry:wallSnow*fall,wet:patch,snow:ice,windX:drift*10,windZ:gust*(2+4*rain)}
 }
 const speed=gust*(2.4+rain*4.3+flurry*2.1)
 return {roof,warning,shade,rain:roof?0:rain,flurry:roof?0:flurry,wet:roof?0:wet*(blocked?1:.32+.68*ramp(Math.hypot(x-7.9,z+4)/4)),snow:roof?0:snow,windX:speed*Math.cos(angle),windZ:speed*Math.sin(angle)}
}
export function forecast(){
 const p=mainCamera?.at,c=climate(p?.x||0,p?.z||0,true)
 return c.rain>.45?'Thunderstorm':c.rain>.01?'Rain':c.flurry>.01?'Snowfall':c.warning===1?'Storm approaching':c.warning===2?'Snow clouds':c.snow>.05?'Frost':c.wet>.1?'Damp':'Clear'
}
import {sound} from 'lib/sound'
const state=new Float32Array(36),banks=new Float32Array(140),flow=new Float32Array(8)
export const buffers={squall:state,awnings:roofs,rainBed:field,stormTracks:banks,cloudFlow:flow}
// Wind repeats every 720 s. Integrate one period so late arrivals see the
// same sky; wrap the sampling offsets by whole texture periods, not seconds.
const winds=new Float64Array(1442)
for(let i=1;i<=720;i++){
 const a=windAngle(i-.5)
 winds[2*i]=winds[2*i-2]+Math.cos(a);winds[2*i+1]=winds[2*i-1]+Math.sin(a)
}
let viewTime=-1
on('frame',(now,dt)=>{
 const t=time.now,step=Math.min(.1,dt)*time.scale
 if(viewTime<0||Math.abs(t-viewTime)>1.5)viewTime=t
 else if(step>0)viewTime+=step+Math.max(-.18*step,Math.min(.18*step,(t-viewTime-step)*step*3))
 const u=frontTime(viewTime)%720,i=2*Math.floor(u),f=u%1,n=Math.floor(frontTime(viewTime)/720)
 const x=n*winds[1440]+winds[i]+f*(winds[i+2]-winds[i]),z=n*winds[1441]+winds[i+1]+f*(winds[i+3]-winds[i+1])
 flow.set([(x*40)%1600,(z*40)%1600,(x*50-z*4)%400,(z*50+x*4)%400,(x*55)%640,(z*55)%640,Math.sin(viewTime*Math.PI/36),Math.cos(viewTime*Math.PI/24)])
 gpu.writeBuffer(flow)
})
function sendTracks(now,t){
 const tracks=skyWatch(now)
 for(let i=0;i<10;i++){
  const c=tracks[i]
  banks.set([c.x,c.z,c.vx,c.vz,c.mid,c.radius,c.begin,c.end,c.power,c.speed,0,0],i*12)
  if((i<5)===(t<149)){
   const life=ramp((t-c.begin+16)/20)*ramp((c.end+9-t)/18)
   banks.set([c.x+(t-c.mid)*c.vx,c.z+(t-c.mid)*c.vz,1/c.radius,life*c.power],120+(i%5)*4)
  }
 }
 gpu.writeBuffer(banks)
}
let air=null, shower=null, before=-1
let dx=0,dz=0,quiet=0
const hearth={light:0,door:0}
export function roomLight(light,door){hearth.light=light;hearth.door=door}
export const detailRange=[.25,1]
let strikeAt=-100,strikeX=0,strikeZ=0,strikeD=0
const echoes=[]
export function step(dt){
 const now=time.now,front=frontTime(now),t=front%360,p=mainCamera?.at,x=p?.x||0,z=p?.z||0
 sendTracks(front,t)
 refresh(x,z)
 const c=climate(x,z),o=climate(x,z,true),indoors=c.roof===2
 quiet+=((indoors?1-.75*loss:c.roof?.44:0)-quiet)*(1-Math.exp(-dt*3))
 dx+=dt*o.windX;dz+=dt*o.windZ
 const ground=column(x,z)
 let flash=0,bx=0,bz=0
 if(now<before||now-before>1){echoes.length=0;strikeAt=-100}
 else if(before>=0&&t<137){
  for(const b of lightning(front)){
   const when=now+(b.t-t)*stretch
   if(when<=before||when>now)continue
   const d=Math.hypot(x-b.x,z-b.z,30)
   if(d>900)continue
   // A second valley can thunder during the same stroke. Give both their
   // own delayed sound, but use one visible stroke and let its glow finish.
   if(when-strikeAt>1.1||when===strikeAt&&d<strikeD){strikeX=b.x;strikeZ=b.z;strikeAt=when;strikeD=d}
   echoes.push({when:when+d/343,x:b.x,z:b.z,d})
  }
 }
 before=now
 const age=now-strikeAt
 if(age>=0&&age<.65&&me?.reduceFlashing===false){flash=(Math.exp(-age*11)+.55*Math.exp(-Math.abs(age-.19)*26))*60/(40+strikeD);bx=strikeX;bz=strikeZ}
 for(let i=echoes.length-1;i>=0;i--){
  const e=echoes[i];if(e.when>now)continue
  echoes.splice(i,1)
  const d=Math.hypot(x-e.x,z-e.z,30)
  sound(e.d>85?'cdn/sfx-rolling-distant-thunder-over-mountains.mp3':'cdn/sfx-loud-sharp-thunder-crack-followed-by-long-rumble.mp3',[1,x+(e.x-x)/d*4,ground+4,z+(e.z-z)/d*4],{gain:(1-.66*quiet)*60/(65+e.d)})
 }
 if(!air)air=sound('cdn/sfx-cold-wind-in-the-cypress-trees-loop.mp3',null,{gain:.09,loop:true})
 if(!shower)shower=sound('cdn/sfx-heavy-rain-on-gravel-and-trees-loop.mp3',null,{gain:0,loop:true})
 air.gain=(.09+.024*Math.hypot(o.windX,o.windZ))*(1-.83*quiet)
 shower.gain=.38*c.rain+(.15*o.rain+.016*o.shade)*(1-.55*quiet)
 // All storm state, including thunder and wetness, keeps updating offscreen.
 const closed=x> -8.05&&x< -2.95&&z>13.52&&z<17.54&&p.y<2.42&&p.y>0&&Math.max(...gap)<.01
 // Only send the needed prefix: 16 breath quads, 80 more for a bolt,
 // and falling weather only during a local front. A closed hut needs none.
 const falling=o.rain+o.flurry>0||skyAt(x,z,front,11).falling
 const draws=closed?0:falling?Math.round(4500*Math.max(.25,Math.min(1,detail))):flash>=.015?96:t>145&&t<305&&!c.roof?16:0
 if(falling&&!closed)patch(x,z)
 if(precipitation.weather.draws!==draws)precipitation.weather.draws=draws
 state.set([t,flash,bx,bz,o.windX,o.windZ,dx,dz,o.rain,o.flurry,o.wet,o.snow,time.now%3600,hearth.light,gap[0],loss,
 gap[1],gap[2],wallRain,wallSnow,tileSnapshot[0],tileSnapshot[1],tileSnapshot[2],drift,tileSnapshot[3],tileSnapshot[4],tileSnapshot[5],0,blocked?1:0,count,ground,flash>0?column(bx,bz):0,falling?1:0,0,0,0]);gpu.writeBuffer(state)
}
export const schema={draws:'u16'}
export const local=true
const precipitation=spawn({weather:{draws:0},at:[1,0,0,0],passable:true})
export const vertexCount=6
export const instances='weather_draws'
export const pointerEvents='none'
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`
struct WeatherData { cell: vec4f, wind: vec4f, water: vec4f, clock: vec4f, openings:vec4f, damp:vec4f, powder:vec4f, runoff:vec4f, skyDrift:vec4f }
var<uniform> squall: WeatherData;
var<uniform> awnings:array<vec4f,24>;
var<uniform> rainBed:array<vec4f,530>;
fn bedAt(i:u32)->f32{return rainBed[i/4u][i%4u];}
fn bedY(xz:vec2f)->f32{
 let uv=clamp((xz-rainBed[0].xy)*2.,vec2f(0.),vec2f(44.999));
 let i=4u+u32(uv.x)+u32(uv.y)*46u;
 let samples=vec4f(bedAt(i),bedAt(i+1u),bedAt(i+46u),bedAt(i+47u));
 let wet=samples<vec4f(-40.);
 let h=select(samples,samples+64.,wet);
 let row=mix(h.xz,h.yw,fract(uv.x));
 let bed=mix(row.x,row.y,fract(uv.y));
 return select(bed,max(bed,rainBed[0].z),any(wet));
}
struct StormPath { track:vec4f, span:vec4f, force:vec4f }
struct StormMap { paths:array<StormPath,10>, hoods:array<vec4f,5> }
var<uniform> stormTracks:StormMap;
struct CloudWind { deck:vec4f,scud:vec4f }
var<uniform> cloudFlow:CloudWind;
// x=rain or snow now, y=cloud shade ahead of the drops
fn skyBand(xz:vec2f)->vec2f{
 let t=squall.cell.x;
 var field=vec2f(0.);
 if(t>301.){return field;}
 for(var j=0u;j<5u;j++){
  let b=stormTracks.hoods[j];let r=distance(xz,b.xy)*b.z;
  let c=stormTracks.paths[j+select(0u,5u,t>=149.)];
  let live=c.force.x*smoothstep(c.span.z,c.span.z+14.,t)*(1.-smoothstep(c.span.w-14.,c.span.w,t));
  field=max(field,vec2f(live,b.w)*(1.-smoothstep(vec2f(.48,.56),vec2f(1.,1.36),vec2f(r))));
 }
 return field;
}
fn overhead(xz:vec2f)->f32{
 var k=0.;
 for(var i=0u;i<5u;i++){
  let b=stormTracks.hoods[i];k=max(k,b.w*(1.-smoothstep(.56,1.36,distance(xz,b.xy)*b.z)));
 }
 return k;
}
// x=soil moisture, y=snow depth. Reconstruct deposits along the track,
// not only underneath the moving centre.
fn groundFall(xz:vec2f)->vec2f{
 let t=squall.cell.x;var out=vec2f(0.);
 if(t<18.){return out;}
 for(var i=select(0u,5u,t>=227.);i<select(5u,10u,t>=165.);i++){
  let c=stormTracks.paths[i];let d=xz-c.track.xy;let v=c.track.zw;
  let side=abs(dot(d,vec2f(v.y,-v.x)))/c.force.y;
  let r=c.span.y;
  if(side>=r){continue;}
  let peak=c.span.x+dot(d,v)/(c.force.y*c.force.y);let halfLife=sqrt(max(0.,r*r-side*side))/c.force.y;
  let a=max(c.span.z,peak-halfLife);let b=min(c.span.w,peak+halfLife);
  let h=c.force.x*(1.-smoothstep(.48,1.,side/r))*smoothstep(0.,45.,b-a)*smoothstep(0.,select(33.,84.,i>=5u),min(t,b)-a);
  if(i<5u){out.x=max(out.x,h*(1.-smoothstep(b,b+90.,t)));}
  else{out.y=max(out.y,h*(1.-smoothstep(b-8.,b+48.,t)));out.x=max(out.x,h*smoothstep(b-5.,b+25.,t)*(1.-smoothstep(b+28.,b+68.,t)));}
 }
 return out;
}
// Roof planes just inside the tile beds. For falling weather use the lowest
// edge and the footprint of the whole streak, not its unshifted starting point.
fn underRoof(p:vec3f, margin:vec3f)->bool{
 let hut=abs(p.xz-vec2f(-5.5,15.5))-margin.xz;
 let shed=abs(p.xz-vec2f(-8.08,4.5))-margin.xz;
 let low=p.y-margin.y;
 let gate=abs(p.z-9.)-margin.z;
 if(abs(p.x)-margin.x<=1.84&&gate<=1.13&&low<=3.03-.447*max(0.,gate)){return true;}
 if(abs(p.x)-margin.x<=3.095&&abs(p.z+10.35)-margin.z<=.76&&low<=6.86-.245*(p.z+10.35-margin.z)){return true;}
 let lab=abs(p.xz-vec2f(-5.,21.))-margin.xz;
 if(lab.x<=2.66&&lab.y<=2.35&&low<=3.44-.354*max(0.,lab.x)){return true;}
 for(var j=0u;j<u32(squall.runoff.y)*2u;j+=2u){
  let a=awnings[j];let b=awnings[j+1u];let d=p.xz-a.xy;
  let u=abs(vec2f(d.x*a.z-d.y*a.w,d.x*a.w+d.y*a.z))-
        (abs(a.z)*margin.xz+abs(a.w)*margin.zx);
  if(all(u<=b.xy)){
   // Windblown deposits break up the shadow below the raised floor.
   if(b.w<0. && p.y<b.z-2.2 && margin.y==0.){
    let edge=min(b.x-u.x,b.y-u.y);
    if(edge<.48 && edge<.48*grained(p.xz*.061).x){continue;}
   }
   let rise=select(-b.w*max(0.,u.x),b.w*(d.x*a.w+d.y*a.z-margin.z),b.w<0.);
   if(low<=b.z+rise){return true;}
  }
 }
 return (hut.x<=3. && hut.y<=2.5 && low<=3.82-.495*max(0.,hut.y)) ||
        (shed.x<=2.55 && shed.y<=3.04 && low<=3.38-.248*(p.x+8.13-margin.x));
}
fn covered(p:vec3f)->bool{return underRoof(p,vec3f(0.));}
struct VertexOutput { at:vec3f, dye:vec4f, uv:vec2f, style:f32 }
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let q=quad(v.vertexIndex).xy*2.-1.;let r=hash(i,321u);let t=squall.cell.x;let w=squall.wind;let cold=t>145.&&t<305.;let sec=squall.clock.x;
 if((i>=96u && squall.skyDrift.x<.5) || (i<16u && !cold) || (i>=16u && i<96u && squall.cell.y<.015)){return VertexOutput(camera.at-camera.forward,vec4f(0.),q,0.);}
 if(i<16u){
  if(covered(camera.at)){return VertexOutput(camera.at-camera.forward,vec4f(0.),q,0.);}
  let f=fract(sec*.31+r.y*.135);let s=.03+.21*f;
  let p=camera.at+camera.forward*(.25+f*.93)+camera.right*((r.x-.5)*s*2.+f*f*w.x*.11)+vec3f(0.,-.14+.3*f+s*(r.z-.5),0.);
  return VertexOutput(p+s*(camera.right*q.x+camera.up*q.y),vec4f(.57,.69,.78,select(.0,.022,cold)*sin(f*3.14)),q,1.);
 }
 if(i<96u){
  let h=f32(i-16u);let a=squall.cell.zw;
  let start=vec3f(a.x,squall.runoff.w,a.y);let axis=normalize(vec3f(camera.at.z-a.y,.01,a.x-camera.at.x));
  // Both ends use the same joint. Lengthen the upper reach into the cloud deck.
  let j=h+(q.y+1.)*.5;let u=j/80.;let y=j+200.*u*u*u*u;let b=start+vec3f(0.,y,0.)+axis*(sin(j*.34)*1.2+hash(u32(j),123u).x+q.x*.23);
  return VertexOutput(b,vec4f(6.,7.,10.,squall.cell.y*(1.-smoothstep(215.,280.,y))),q,4.);
 }
 // Trace a short falling arc from a real gap in the front wall, not
 // from the ceiling. A fixed small share of the weather pool does this.
 if(i>=215u && i<407u && distance(camera.at,vec3f(-5.5,1.3,13.4))<11.){
  let slot=i%4u;let door=slot<2u;
  let x0=select(select(-7.45,-3.55,slot==3u),-5.5,door);
  let aperture=select(select(squall.openings.x,squall.openings.y,slot==3u),squall.clock.z,door);
  let load=aperture*select(squall.openings.z,squall.openings.w,cold);
  if(load<=.002 || aperture<.55 || r.w>load){return VertexOutput(camera.at-camera.forward,vec4f(0.),q,0.);}
  let f=fract(sec*select(3.9+r.z*1.7,.65+r.z*.33,cold)+r.y);
  let top=select(1.28+r.y*.6,.41+1.62*r.y,door);
  let fall=select(min(f/.87,1.),f,cold);
  let dz=fall*select(1.09,1.82,cold)*sqrt(top*.58)*(.8+.35*r.z);
  let weave=select(0.,.105*f*sin(sec*4.+r.x*80.),cold);
  let off=(2.*r.x-1.)*select(.345,.846,door);
  if(!cold && f>=.87){
   let age=(f-.87)/.13;
   let strike=vec3f(x0+off+dz*squall.damp.w,.058+.022*sin(age*3.14159),13.491+dz);
   return VertexOutput(strike+camera.right*q.x*(.008+.031*age)+vec3f(0.,.014*q.y,0.),vec4f(.68,.82,1.,.34*(1.-age)),q,3.);
  }
  let pos=vec3f(x0+off+dz*squall.damp.w+weave,mix(top,.069,select(fall,f*.73+f*f*.27,cold)),13.491+dz);
  let axis=normalize(vec3f(-squall.damp.w,top,-1.));
  let sz=select(.0035,.006+.012*r.x,cold);
  let up=select(axis*min(.089,.44*(pos.y-.064)),camera.up*sz,cold);
  let alpha=select(.27,.77,cold)*smoothstep(.06,.22,distance(camera.at,pos))*smoothstep(0.,.07,f)*(1.-smoothstep(.91,1.,f));
  return VertexOutput(pos+camera.right*sz*q.x+up*q.y,vec4f(.81,.9,1.,alpha),q,select(0.,2.,cold));
 }
 let drift=select(.49,.29,cold);let ttl=select(.65,4.+r.x*2.,cold);let f=fract(sec/ttl+r.z);
 var xz=camera.at.xz+22.*(fract(r.xy+(w.zw*drift-camera.at.xz)/22.)-.5);
 let wave=vec2f(sin(sec*1.5+r.w*90.),cos(sec*1.7+r.z*73.));
 if(cold){xz+=.4*wave;}else{xz+=.12*wave;}
 let offset=xz-camera.at.xz;
 let level=skyBand(xz).x;
 if(level<=r.w*.82||dot(offset,offset)>121.){return VertexOutput(camera.at-camera.forward,vec4f(0.),q,0.);}
 let base=bedY(xz);
 var p=vec3f(xz.x,base+(1.-f)*6.,xz.y);var alpha=smoothstep(r.w*.82,r.w*.82+.18,level)*smoothstep(.28,.96,distance(p,camera.at))*(1.-smoothstep(8.,11.,length(offset)));
 var style=0.;var side=camera.right*.006;var up=vec3f(-w.x*.049,.88,-w.y*.049)*.23;
 if(i<215u&&!cold){
  style=1.;let angle=f*6.28+r.x*3.;let driftDir=normalize(vec3f(w.x,.01,w.y));let perp=vec3f(-driftDir.z,0.,driftDir.x);
  p.y=base+.1+.42*sin(f*3.14);p+=driftDir*(cos(angle)*.5+f*1.24)+perp*sin(angle)*.28;
  side=(driftDir*.32+perp*.09*cos(angle))*(.55+f);up=camera.up*.062;alpha*=.105*sin(3.14*f);
 }
 else if(cold){style=2.;let s=.007+r.y*.024;side=camera.right*s;up=camera.up*s;alpha*=.7;}
 else if(f>.944){
   // On soil use a low, torn crown rather than drawing a second flat ring
   // across the road or across the ford's own surface normal ripples.
   style=3.;let age=(f-.944)/.056;
   let spread=.009+.047*age;
   side=camera.right*spread;up=vec3f(0.,.009+.012*age,0.);
   p.y=base+.018+.026*sin(age*3.14159);
   alpha*=.176*(1.-smoothstep(.42,1.,age));
  }
 else {p.y-=.31;alpha*=.21;}
 if(underRoof(p,abs(side)+abs(up))){return VertexOutput(camera.at-camera.forward,vec4f(0.),q,0.);}
 return VertexOutput(p+side*q.x+up*q.y,vec4f(mix(vec3f(.37,.445,.51),vec3f(.68,.76,.85),select(0.,1.,cold)),alpha),q,style);
}
fn fragment(c:VertexOutput)->vec4f{
 let d=dot(c.uv,c.uv);var a=max(0.,1.-d);
 if(c.style==4.){a=1.-smoothstep(.12,1.,abs(c.uv.x));}
 if(c.style==1.){a*=a;}
 if(c.style==2.){let q=c.uv;let b=abs(q.x*(q.x*q.x-3.*q.y*q.y));a*=.48+.52*(1.-smoothstep(.01,.08,b));}
 if(c.style==3.){
  // A few broken beads kick up over the bed, not solid bright hoops.
  let edge=abs(c.uv.x);let bead=fract((.55+c.uv.x)*3.8)-.5;
  let crest=c.uv.y+.36-.57*edge+.22*sin(c.uv.x*18.);
  a=(1.-smoothstep(.06,.42,length(vec2f(bead,crest*.48))))*(1.-smoothstep(.73,1.,edge));
 }
 return vec4f(c.dye.rgb,1.)*(a*c.dye.a);
}
fn castShadow(c:VertexOutput)->bool{return false;}
`
