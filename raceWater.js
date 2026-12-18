import {level} from './hydro.js'
export const schema='bool',bounds=12,pointerEvents='none'
export function step(t){t.size.y=level()>9.974?1:.001}
export function mesh(m){
 const line=[[-4.74,.94],[-3.55,.78],[-1.9,.58],[-1.65,.48],[-1.42,.24],[-1.19,-.08]]
 for(let i=1;i<line.length;i++)for(const j of [0,1,3,0,3,2]){const [z,y]=line[i-1+(j>>1)];m.vertex(j%2?.52:-.52,y,z)}
}
export const shader=`
fn keep(c:VertexOutput)->bool{return size_y(c.thing)>.5;}
fn fragment(c:VertexOutput)->Lit{
 let p=c.at.x+45.;let z=c.at.z-137.;let t=camera.time;
 let a=sin(z*18.-t*15.+sin(p*16.+z*3.));let b=cos(z*34.-t*27.+sin(p*22.+t*2.));
 let f=smoothstep(1.,1.94,a+b+.48*abs(p)+smoothstep(-2.,-1.2,z)*.8);
 return Lit(mix(vec3f(.036,.119,.115),vec3f(.62,.73,.67),f),c.at,normalize(c.normal+vec3f(a*.13,0.,b*.17)),.18,0.,vec3f(0.));
}`
