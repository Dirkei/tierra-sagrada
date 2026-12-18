export const listed=['geometrySway']
export const shader=`
struct FootPath { header:vec4f,samples:array<vec4f,32> }
var<uniform> hoofTrail:FootPath;
// Bend only the touched spray on a woody shrub. Never pull its root
// through the collision core. Shadow and colour passes use the same eye.
fn groundFlex(root:vec2f,h:f32,softness:f32)->vec3f{
 let count=u32(hoofTrail.header.x);
 let d=root-mainCamera.at.xz;
 if(h<=0. || count==0u || dot(d,d)>49.){return vec3f(0.);}
 var best=0.;var lean=vec2f(0.);
 for(var i=0u;i<count;i++){
  let o=hoofTrail.samples[i];let gap=root-o.xy;let r=o.w+.12;
  let a=max(0.,1.-dot(gap,gap)/(r*r));let amt=a*a*o.z;
  if(amt>best){best=amt;lean=gap*2.3+vec2f(.29,.31);}
 }
 return vec3f(lean.x,-.70,lean.y)*best*softness*h*(1.-smoothstep(5.,7.,length(d)));
}
fn greenSway(p:vec3f,base:vec3f,woody:bool,reed:bool)->vec3f{
 let h=max(0.,p.y-base.y);
 let gust=.58+.39*sin(camera.time*2.4+dot(p.xz,vec2f(.91,1.34)));
 let wind=squall.wind.xy*gust*h*h*select(.019,.036,reed);
 let softness=select(.67,.24*smoothstep(.27,.65,h),woody);
 return vec3f(wind.x,0.,wind.y)+groundFlex(mix(base.xz,p.xz,select(.49,.89,woody||reed)),h,softness);
}
fn woodBend(p:vec3f,h:f32,leaf:bool)->vec3f{
 let height=max(0.,h-.5);let phase=dot(p.xz,vec2f(.33,.22))+camera.time*1.73;
 let tip=select(0.,.018*sin(3.1*phase+h)*saturate(1.-distance(mainCamera.at,p)/43.),leaf);
 let bend=(height*.011*(.44+sin(phase-.23*height))+tip)*squall.wind.xy*.24;
 return vec3f(bend.x,0.,bend.y);
}
fn geometrySway(at:vec3f,foot:vec3f,up:f32,high:f32,tall:f32,soft:f32,holds:f32,layer:vec4f,near:bool)->vec3f{
 if(layer.x<.04){return woodBend(at,up,soft>.5);}
 let phase=dot(foot.xz,vec2f(.95,.46))+camera.time*layer.y;
 let push=layer.x*max(0.,up)*high*(.33+.43*sin(phase))* (vec2f(.65,.37)+.085*squall.wind.xy);
 return vec3f(push.x,0.,push.y)+groundFlex(foot.xz,up,select(1.,.62,tall>.45));
}`
