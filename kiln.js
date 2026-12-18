// Across a valley a faint wind-bent column continues above the local smoke.
export const schema='bool',bounds=[42,38,42],pointerEvents='none',detailRange=[.25,1]
export const instances=d=>Math.round(10+8*d),vertexCount=6
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`
struct VertexOutput {at:vec3f, uv:vec2f, veil:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let base=toWorld(vec3f(0.),k);let r=hash(i,593u);let uv=quad(v.vertexIndex).xy*2.-1.;
 let phase=fract(camera.time*.105+f32(i)*.38197+base.x*.017);
 let gust=clamp(squall.wind.xy,vec2f(-6.),vec2f(6.));
 let offset=gust*phase*phase*1.87+phase*vec2f(sin(phase*7.+camera.time*.7)+r.x,cos(phase*8.+camera.time*.55)+r.y);
 let side=.47+phase*(1.83+r.z*1.2);var p=base+vec3f(offset.x,phase*11.,offset.y);
 var a=smoothstep(16.,50.,distance(base,camera.at))*(1.-smoothstep(.28,1.,phase))*.27;
 // A fine wisp at the cottage lip, before the air spreads the smoke.
 if(size_y(k)<.3 && abs(base.x+4.045)<.1 && abs(base.z-17.236)<.1){
  let age=fract(camera.time*.34+f32(i)*.38197);
  let drift=gust*.19*age*age+vec2f(sin(camera.time*2.+age*6.+r.x),cos(camera.time+age*5.+r.y))*.15*age;
  p=base+vec3f(drift.x,age*3.6,drift.y);
  side=.122+age*(.46+r.z*.51);
  a=clamp(fx_emit_smoke(k)*.71,0.,.34)*(1.-smoothstep(.12,1.,age))*smoothstep(0.,.072,age)*(1.-smoothstep(39.,54.,distance(base,camera.at)));
 }
 return VertexOutput(p+(uv.x*camera.right+uv.y*camera.up*1.33)*side,uv,a);
}
fn fragment(c:VertexOutput)->vec4f{
 let a=c.veil*(1.-smoothstep(.02,1.,dot(c.uv,c.uv)));
 return vec4f(fogged(vec3f(.29,.265,.24),c.at)*a,a);
}`
