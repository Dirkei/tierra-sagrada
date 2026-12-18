export const schema='bool'
export const bounds=2
export const detailRange=[.25,1]
export const pointerEvents='none'
export const instances=d=>Math.round(16+24*d)
export const vertexCount=6
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`
struct VertexOutput {at:vec3f, uv:vec2f, params:vec4f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let a=hash(i,771u);let sec=camera.time;let u=quad(v.vertexIndex).xy-vec2f(.5,0.);
 let spark=i%2u==1u;let age=a.w+sec*select(.98+a.y*1.04,.55+a.x*.89,spark);
 let b=hash(i+87u,u32(age));let t=fract(age);let surge=sin(3.14159*t);
 let x=(a.y-.5)*.57+.09*(b.x-.5);let z=(a.z-.5)*.26-.024;
 let side=normalize(vec3f(camera.right.x,0.,camera.right.z));
 let wind=squall.clock.w*clamp(squall.wind.x*.065,-.17,.17);
 if(spark){
  let y=.102+t*(.28+.47*b.y);let lift=vec3f(x+.075*sin(t*6.+a.w*31.)+wind*t,y,z-.09*t);
  let at=toWorld(lift,k)+side*(u.x*.008)+vec3f(0.,u.y*(.008+.021*b.w),0.);
  return VertexOutput(at,u,vec4f(-1.,surge,t,b.z));
 }
 let height=(.23+.42*b.x+.09*(1.-abs(x)*3.))*(.31+.69*surge)*(.76+.24*squall.clock.y);
 let y=height*u.y+.049*t+.052;
 let p=vec3f(x*(1.-y*.69)+wind*y,y,z+.06*y);
 let at=toWorld(p,k)+side*u.x*(.235+.159*a.z);
 return VertexOutput(at,u,vec4f(1.+a.z*31.,surge,t,b.z));
}
fn fragment(c:VertexOutput)->vec4f{
 let y=c.uv.y;let x=c.uv.x;let a=c.params;
 if(a.x<0.){
  let f=a.y*(.35+.65*a.w)*(1.-smoothstep(.03,.26,x*x+(y-.5)*(y-.5)));
  return vec4f(vec3f(8.,3.1-.99*a.z,.27)*f,f);
 }
 // Two scales of rising eddies bend and split a translucent sheet.
 let uv=vec2f(x,y);let t=camera.time;
 let curl=grained(a.xx+(uv*vec2f(2.1,4.1)-vec2f(t*.31,t*5.2))/128.)-.5;
 let lace=grained(a.xx+(uv*vec2f(6.5,10.)+curl*1.65-vec2f(-t*.7,t*10.))/128.)-.5;
 let d=abs(x+(curl.x*.61+lace.y*.21)*(.2+y))+.385*y+(.28*curl.y+.144*lace.x)*(.41+y);
 let body=1.-smoothstep(.227,.377,d);
 let core=(1.-smoothstep(.036,.29,d))*(1.-smoothstep(.08,.62,y));
 let flame=mix(vec3f(1.56,.108,.007),vec3f(3.41,.89,.056),body*(1.-y*.74))+core*vec3f(2.6,2.8,.93);
 let f=(.12*(1.-smoothstep(.24,.47,d))+.55*body)*smoothstep(0.,.115,y)*(1.-smoothstep(.63,1.,y))*a.y;
 return vec4f(flame*f,f);
}
fn castShadow(c:VertexOutput)->bool{return false;}
`
