export const schema='bool'
export const bounds=2
export const detailRange=[.25,1]
export const pointerEvents='none'
export const instances=d=>Math.round(9+11*d)
export const vertexCount=6
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`
struct VertexOutput {at:vec3f, uv:vec2f, params:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let a=hash(i,771u);let b=hash(i,281u);let sec=camera.time;let u=quad(v.vertexIndex).xy-vec2f(.5,0.);let pulse=fract(a.w+sec*(.79+b.y*1.08));
 let height=(.29+.44*a.x)*(.58+.42*sin(3.14159*pulse));
 let x=(a.y-.5)*.61;let z=(a.z-.5)*.33;
 let p=vec3f(x+u.x*(.128+.096*b.x),height*u.y+.061*pulse,z);
 return VertexOutput(toWorld(p,k),u,vec3f(sec*4.+22.*b.z,pulse,a.y));
}
fn fragment(c:VertexOutput)->vec4f{
 let t=c.params.x;let y=c.uv.y;let x=c.uv.x+.136*y*sin(t-y*5.)+.094*y*sin(t*2.3-y*7.);
 let v=1.-smoothstep(.08,.47,abs(x)+.402*y);
 let alpha=v*smoothstep(.0,.145,y)*(1.-smoothstep(.55,1.,y))*.74*sin(3.14159*c.params.y);
 return vec4f(mix(vec3f(4.,2.1,.4),vec3f(2.1,.3,.012),smoothstep(.12,.88,y)),1.)*alpha;
}
fn castShadow(c:VertexOutput)->bool{return false;}
`
