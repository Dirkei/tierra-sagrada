import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={burn:'f32',glow:'f32',seed:'f32',wood:'u8',section:'u8'}
export const bounds=1.5
export const surfaces={charBark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json',splitWood:'cdn/texture-weathered-honey-oak-deep-aged-dark-grain-small-splits.png.pbr.json'}
export function mesh(m){build(m,g=>{
 // Irregular split round, raised bark ridges, broken saw ends
 const rings=[];const N=22
 for(let j=0;j<=8;j++){
  const row=[]
  for(let i=0;i<N;i++){
   let a=i*Math.PI*2/N,r=.079+.006*Math.sin(13*i+j*.43)+.004*Math.cos(i*67+j*1.1)
   let y=Math.min(.057+.009*Math.sin(j*.56+i*.34),r*Math.sin(a)),z=r*Math.cos(a)
   row.push([.69*(j/8-.5)+.009*Math.sin(i*13+j),y,z])
  }
  if(j)for(let i=0;i<N;i++){
   let n=(i+1)%N;g.roughness(row[i][1]>.042?.45:.9);g.quad(rings[j-1][i],rings[j-1][n],row[n],row[i])
  }
  rings.push(row)
 }
 g.roughness(.12);for(let j of [0,8])for(let i=0;i<N;i++)g.tri(rings[j][i],rings[j][(i+1)%N],[.69*(j/8-.5),0,0])
})}
export const shader=`
struct VertexOutput { at:vec3f, grain:vec3f, faceType:f32 }
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let h=billet_seed(k);let s=billet_section(k);let p=v.at;
 let g=vec3f(select(p.x,p.x*.333+.231*(s-2.),s>0.),p.yz);
 let mode=u32(h)%5u;
 let taper=.98+.19*sin(h*9.+g.x*4.)+.08*sin(h+g.z*57.);
 let split=select(p.y,min(p.y,.018+abs(g.z)*.52),mode==2u);
 let width=select(p.z,p.z*(.69+5.1*p.y),mode==4u||mode==0u);
 let twist=.65*sin(4.23*h)+g.x*.71;
 let crossY=split*cos(twist)-width*sin(twist);
 let crossZ=split*sin(twist)+width*cos(twist);
 let edge=.012*sin(p.z*123.+h)+.006*cos(p.y*161.+h);
 let shrink=1.-.19*billet_burn(k)*sin(h+g.z*62.);
 return VertexOutput(toWorld(vec3f(p.x+edge,crossY*taper*shrink+.017*sin(h+g.x*8.),crossZ*taper+.011*cos(h*3.+g.x*9.)),k),g,v.material.x);}
fn fragment(c:VertexOutput)->Lit{
 let k=c.thing;let q=c.grain;let h=billet_seed(k);let ash=billet_burn(k);let temp=billet_glow(k);
 let u=vec2f(q.x*1.15,q.y+q.z*.85)+vec2f(h,.15*h);
 let a=grained(u*.118);let b=grained(u*vec2f(.34,1.35)+.25*a.x);let soot=a.r*.5+b.g*.3+.2*a.y;
 let coat=smoothstep(.018,.19,ash+soot*.18-.066-q.y*.8+.095*sin(h*2.1+q.x*9.));
 let white=smoothstep(.53,.95,ash+.71*(soot-.49));
 let bark=surface(charBark,c,.42);let cut=surface(splitWood,c,.51);
 var wood=mix(cut.color*1.08,bark.color*.8,step(.65,c.faceType));
 let radius=length(q.yz)+a.x*.002;
 if(c.faceType<.28){wood=vec3f(.46,.23,.082)*(1.-.26*sin(950.*radius)-b.y*.23);}
 let species=billet_wood(k);
 let knot=length((q.xy-vec2f(.19*sin(h*11.),.012*cos(h)))*vec2f(.62,1.))+.003*b.r;
 wood*=mix(vec3f(.78,.61,.48),vec3f(1.26,1.04,.69),.5+.5*sin(species*2.21+.19*sin(h)));
 wood*=1.-(1.-smoothstep(.008,.031,knot))*(.46+.34*sin(knot*890.));
 let coal=mix(vec3f(.015,.006,.004),vec3f(.255,.232,.218),white)*(.55+.85*b.x);
 let splitUV=fract(vec2f(q.x*(8.+4.*a.y),q.y*28.+q.z*9.)+.18*a+.076*b+h);
 let crack=1.-smoothstep(.009,.062,min(abs(splitUV.x-.5),abs(splitUV.y-.5)));
 let fissure=crack*.89+smoothstep(.66,.91,bark.height+a.y*.2)*.42;
 wood*=.39+.25*sin(h*2.4)+.17*b.x;
 let heat=temp*(.79+.1*sin(camera.time*1.85+a.x*3.+h))*(1.-.69*white);
 let light=vec3f(1.,.047,.003)*heat*(.04+2.3*fissure*fissure)+vec3f(.9,.32,.015)*heat*heat*fissure*fissure;
 let normal=normalize(mix(c.normal,select(cut.normal,bark.normal,c.faceType>.65),.45));
 return Lit(mix(wood,coal,coat)*(1.-.65*crack),c.at,normal,.93,0.,light);
}`
