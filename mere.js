import {bank,channel} from './waters.js'
import {wakes} from './wade.js'
export const schema='bool',local=true,bounds=36,pointerEvents='none',under=true
export const buffers={fordRings:wakes}
export const attributes={run:'float32x2'}
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
// Cut away high ground in the tile. Retain a lip beyond the wet cells so
// that the final edge is where the actual ground intersects the surface.
export function mesh(m,lod,t){
 const X=t.at.x-12,Z=t.at.z-12,rows=[]
 for(let i=0;i<=24;i++)for(let j=0;j<=24;j++){
  let x=X+i,z=Z+j,k=channel(x,z)
  rows.push([bank(x,z),k===3?-.48:k===2?.63:k?.36:0,k===3?-.55*Math.cos(.029*x):k===2?-.62*Math.sin(.027*x):k?.31*Math.cos(.051*x):0])
 }
 for(let i=0;i<24;i++)for(let j=0;j<24;j++){
  let n=i*25+j
  if(Math.min(rows[n][0],rows[n+1][0],rows[n+25][0],rows[n+26][0])>1.9)continue
  for(let a of [0,25,26,0,26,1]){let h=rows[n+a];m.vertex(i+(a>=25?1:0)-12,0,j+a%25-12,h[1],h[2])}
 }
}
export const shader=`
var<uniform> fordRings:array<vec4f,33>;
struct VertexOutput {at:vec3f,run:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.run);}
fn castShadow(c:VertexOutput)->bool{return false;}
fn sdfPaint(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.at.xz;let t=camera.time;let delta=c.at-camera.at;let dist=length(delta);let eye=-delta/max(.01,dist);
 let zone=skyBand(p);let storm=select(zone.x,0.,squall.cell.x>=149.);let cold=groundFall(p).y;
 let uv=c.pixel.xy/camera.resolution;
 let thick=max(.0,depth(uv)-dist);let deep=thick*max(.0,eye.y);
 let river=length(c.run);let breeze=squall.wind.xy;
 let warp=grained(p*.0016)-.5;
 // Advect by two short, overlapping intervals. Never multiply a varying
 // velocity by the age of the room (that stretches ripples into stripes).
 let f=fract(.25*t+warp.x*.12);let g=fract(f+.5);
 let q=(p+.47*warp)*.013-.0016*breeze*sin(.39*t)-vec2f(.0013,.0006)*t;
 let a=mix(grained(q-.052*c.run*f),grained(q-.052*c.run*g+.53),abs(2.*f-1.))-.5;
 let b=grained((p.yx+.21*a+.33*warp)*.036+vec2f(-.0028,.0032)*t)-.5;
 var slope=(a+.66*b)*(.041+.061*river+.042*storm+.002*length(breeze));
 var ring=0.;
 if(dist<7.&&fordRings[0].x>0.){
  let count=u32(fordRings[0].x);
  for(var i=1u;i<=count;i++){
   let r=fordRings[i];let s=p-r.xy;let dd=dot(s,s);
   if(dd>(r.z+.21)*(r.z+.21)||dd<max(0.,r.z-.21)*max(0.,r.z-.21)){continue;}
   let d=sqrt(dd);let wave=d-r.z+.024*warp.x+.018*b.y;
   let arc=sin(wave*36.)*(1.-smoothstep(.0,.21,abs(wave)))*r.w;
   slope+=s*(.126*arc/max(.017,d));ring+=max(.0,arc)*saturate(.44+.6*warp.y+.32*b.y);
  }
 }
 if(storm>.025&&dist<18.){
  let q=p*2.6;let seed=grained((floor(q)+.5)/128.);
  let s=fract(q)-.25-.5*seed;let d=length(s);let age=fract(t*1.61+seed.y);
  let drop=(1.-smoothstep(.0,.055,abs(d-.31*age)))*(1.-age)*storm;
  slope+=s*(.09*drop/max(.01,d));ring+=drop*.24;
 }
 let ice=cold*(1.-smoothstep(.065,.42,deep+.18*warp.x+.12*b.y))*(1.-saturate(river));
 let n=normalize(vec3f(slope.x,1.,slope.y));let ray=reflect(-eye,n);
 let fresnel=.055+.87*pow(1.-saturate(dot(n,eye)),4.);
 var reflected=mix(environment(ray),vec3f(.71,.34,.19),.53*(1.-smoothstep(.0,.24,abs(ray.y))));
 if(ray.y>.01&&dist<115.){
  reflected=lowCloud(clouded(reflected,ray),ray,c.at);
 }
 reflected*=1.-.52*zone.y;
 if(isEye&&fresnel>.105&&dist<42.&&camera.detail>.54){
  let hit=mirrorOver(c.at,vec3f(0.,1.,0.),ray,.022,1.,0.,8);
  reflected=mix(reflected,hit.rgb,hit.a*(1.-smoothstep(31.,42.,dist))*smoothstep(.105,.17,fresnel)*smoothstep(.54,.78,camera.detail));
 }
 let glint=pow(max(dot(ray,sunDirection()),0.),248.);
 let shallows=1.-smoothstep(.11,.47,deep);
 let base=mix(vec3f(.013,.065,.055),vec3f(.021,.104,.124),saturate(river*2.));
 let mirror=fresnel*(1.-.71*shallows);
 let veil=mix(.89,.26,shallows)+.04*a.x;
 var col=mix(base,reflected,mirror)+vec3f(1.6,1.,.56)*glint*(1.-storm)+vec3f(.17,.224,.24)*min(.86,ring);
 // Thin broken mineral line where moving water meets the bank.
 let lace=(1.-smoothstep(.018,.138,deep))*smoothstep(.32,.69,warp.x*.68+b.y*.32)*smoothstep(.018,.066,thick);
 col=mix(col,vec3f(.32,.39,.367),lace*(.14+.27*saturate(river))*(1.-ice));
 col=mix(col,vec3f(.38,.55,.63)*(.81+.31*warp.x+.21*b.y),ice*.72);
 col+=squall.cell.y*vec3f(.29,.36,.51);
 let alpha=saturate(veil+mirror+ice*.39+ring*.32)*smoothstep(.0,.022,thick);
 return vec4f(fogged(col,c.at).rgb*alpha,alpha);
}`
