import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={burn:'f32',glow:'f32',seed:'f32'}
export const bounds=1.5
export const surfaces={charBark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json',splitWood:'cdn/texture-weathered-honey-oak-deep-aged-dark-grain-small-splits.png.pbr.json'}
export function mesh(m){build(m,g=>{
 const ends=[]
 for(let j=0;j<2;j++){
 let points=[];for(let i=0;i<13;i++){
 const a=-.93+i*.5,r=.079+.006*Math.cos(i*13.9+j)
 points.push([(j?1:-1)*(.342+.011*Math.sin(i*7.8+2*j)),Math.min(.046,r*Math.sin(a)),r*Math.cos(a)])}
 ends.push(points)
 }
 g.flat();for(let i=0;i<13;i++){
 let n=(i+1)%13;g.color(.7);g.roughness(ends[0][i][1]>.041?.45:.9);g.quad(ends[0][i],ends[0][n],ends[1][n],ends[1][i]);g.roughness(.12)
 for(let j=0;j<2;j++)g.tri(ends[j][i],ends[j][n],[(j?1:-1)*.347,-.006,0])
 }
})}
export const shader=`
struct VertexOutput { at:vec3f, grain:vec3f, faceType:f32 }
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at,v.material.x);}
fn fragment(c:VertexOutput)->Lit{
 let k=c.thing;let q=c.grain;let h=billet_seed(k);let ash=billet_burn(k);let temp=billet_glow(k);
 let u=vec2f(q.x*1.15,q.y+q.z*.85)+vec2f(h,.15*h);
 let a=grained(u*.118);let b=grained(u*vec2f(.34,1.35)+.25*a.x);let soot=a.r*.5+b.g*.3+.2*a.y;
 let coat=smoothstep(.08,.43,ash+soot*.28-.13);
 let white=smoothstep(.53,.95,ash+.71*(soot-.49));
 let bark=surface(charBark,c,.42);let cut=surface(splitWood,c,.51);
 var wood=mix(cut.color*1.08,bark.color*.8,step(.65,c.faceType));
 let radius=length(q.yz)+a.x*.002;
 if(c.faceType<.28){wood=vec3f(.46,.23,.082)*(1.-.26*sin(950.*radius)-b.y*.23);}
 let coal=mix(vec3f(.015,.006,.004),vec3f(.255,.232,.218),white)*(.55+.85*b.x);
 let fissure=smoothstep(.55,.8,bark.height+a.y*.2)*.6+smoothstep(.70,.95,b.y)*.7;
 let heat=temp*(.79+.1*sin(camera.time*1.85+a.x*3.+h))*(1.-.69*white);
 let light=vec3f(1.,.047,.003)*heat*(.25+1.9*fissure)+vec3f(.9,.32,.015)*heat*heat*fissure*fissure;
 let normal=normalize(mix(c.normal,select(cut.normal,bark.normal,c.faceType>.65),.45));
 return Lit(mix(wood,coal,coat),c.at,normal,.93,0.,light);
}`
