export const listed=['geometrySway']
export const shader=`
struct FootPath { samples:array<vec4f,16> }
var<uniform> hoofTrail:FootPath;
fn woodBend(p:vec3f,h:f32,leaf:bool)->vec3f{
 let height=max(0.,h-.5);let phase=dot(p.xz,vec2f(.33,.22))+camera.time*1.73;
 let tip=select(0.,.018*sin(3.1*phase+h)*saturate(1.-distance(camera.at,p)/43.),leaf);
 let bend=(height*.011*(.44+sin(phase-.23*height))+tip)*squall.wind.xy*.24;
 return vec3f(bend.x,0.,bend.y);
}
fn geometrySway(at:vec3f,foot:vec3f,up:f32,high:f32,tall:f32,soft:f32,holds:f32,layer:vec4f,near:bool)->vec3f{
 if(layer.x<.04){return woodBend(at,up,soft>.5);}
 let phase=dot(foot.xz,vec2f(.95,.46))+camera.time*layer.y;
 let push=layer.x*max(0.,up)*high*(.33+.43*sin(phase))* (vec2f(.65,.37)+.085*squall.wind.xy);
 var lean=vec2f(0.);var flatten=0.;
 if(up>0. && distance(at,camera.at)<10.){
 for(var i=0u;i<16u;i++){let o=hoofTrail.samples[i];let gap=foot.xz-o.xy;var age=squall.clock.x+1.-o.z;if(age<0.){age+=3600.;}
 let amt=(1.-smoothstep(.04,o.w+.04,length(gap)))*(1.-smoothstep(.15,2.5,age))*select(0.,1.,o.z>0.);
 if(amt>flatten){flatten=amt;lean=gap*2.8+vec2f(.18,.29);}}
 }
 let delta=lean*flatten*up;
 return vec3f(push.x+delta.x,-.69*flatten*up,push.y+delta.y);
}`
