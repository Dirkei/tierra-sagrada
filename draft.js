// A narrow turbulent sheet of warm air outside each opening. Depth tested against the door.
export const schema={flow:'f32',cold:'f32'}
export const pointerEvents='none'
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'one',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const vertexCount=6
export const shader=`
struct VertexOutput {at:vec3f, patch:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=quad(v.vertexIndex).xy;
 return VertexOutput(toWorld(vec3f(p,-.45*p.y),k),p*2.);
}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.patch;let t=camera.time;let a=1.-smoothstep(.19,1.,length(p));
 let x=sin(12.*p.x+4.*p.y+t);let f=sin(19.*p.y-6.*t+2.*x)+.6*sin(34.*p.y-8.*t-3.*p.x);
 let u=c.pixel.xy/camera.resolution;
 let v=scene(u+vec2f(f,.31*x)/camera.resolution).rgb;
 let alpha=.55*a*draft_flow(c.thing)*(1.-smoothstep(9.,16.,distance(camera.at,c.at)));
 let fog=sqrt(draft_cold(c.thing))*(.16+.06*x+.05*f);
 return vec4f(mix(v,vec3f(.75,.81,.88),fog)*alpha,alpha);
}`
