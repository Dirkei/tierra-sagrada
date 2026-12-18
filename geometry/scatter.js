import {spaceFor} from '../roots.js'
import {bank} from "../waters.js"
import {road,roads} from "../circuit.js"
import {yardEdge} from "../cantons.js"
function inYard(x,z){
 if(z<98||z>185||x< -64||x>47)return false
 for(const i of [0,4,5]){
  const u=x-roads[i][1],v=z-roads[i][2]
  if(Math.abs(u)<12&&Math.abs(v)<12&&yardEdge(i,u,v)<.18)return true
 }
 return false
}
import {noise2} from 'lib/noise'
function grass(g){for(let i=0;i<15;i++){
 const r=()=>Math.random(),x=.27*(r()-.5),z=.27*(r()-.5),h=.078+r()*.181,a=i*2.4,d=.012*Math.sin(a),f=.012*Math.cos(a),t=h*r()
 g.color(.37+r()*.27,.059,78+r()*43);g.tri([x-d,-.023,z-f],[x+d,-.023,z+f],[x+t*Math.cos(a),h,z-t*Math.sin(a)])}}
// Scatter is baked; use the terrain height provided at the actual root
// with freeboard for changing levels. Only the bank strip can flood.
function flooded(x,y,z){return y<10.3&&bank(x,z)<1.3}
function where(x,y,z,up,lies){if(inYard(x,z)||lies&&lies[1]<.45||x>10&&x<22&&z>-10.5&&z<9.5||flooded(x,y,z)||x>9&&z>37&&z<54||road(x,z,true)<1.24)return 0;const a=Math.abs(x)
 if(a>34||Math.abs(z)>35){if(up<.67||z>36&&drove(x,z)<.87)return 0;const v=noise2(x*.29,z*.29);return {density:.39+.38*v,size:1.29+.56*v}}
 if(z>25&&(Math.abs(z-32.48-.42*Math.sin(x*.47))<.74&&a<29||Math.abs(x-12.45-.24*(z-31))<.86&&z<42||Math.abs(x+19)<.7&&z<33))return 0
 if(x>-7.6&&x< -2.4&&z>18.9&&z<23)return 0
 if(z>9&&(x>-9&&x< -2&&z>12.55&&z<18.5||x> -6&&x<0&&Math.abs(z-10.7+x*.24)<.76||x>0&&x<4&&Math.abs(z-11-x*.48)<.8)||a>55||Math.abs(z)>55||up<.73||a<1.55||Math.abs(z+4)<1.04||z<-9.45&&a<6||x<-5&&x>-11&&z>1&&z<8||a>5&&a<9.25&&z>-6.2&&z<-1.8||a<5.9&&z<8.9&&z>-9.6)return 0
 const f=noise2(x*.72,z*.72);return {density:.49+.52*f,size:.8+f*.42}}
import {drove} from '../land/ground.js'
function blooms(g){for(let i=0;i<7;i++){let a=i*2.4,x=.19*Math.sin(a),z=.19*Math.cos(a),h=.16+.152*Math.random();g.color(.48,.09,108);g.tri([x-.013,0,z],[x+.013,0,z],[x,h,z+.05]);g.color(i%3?.85:.62,.132,i%3?83:325);g.quad([x-.035,h,z+.05],[x,h+.023,z+.085],[x+.035,h,z+.05],[x,h+.021,z+.015])}}
function brush(g){for(let i=0;i<34;i++){let a=i*2.4,x=.38*Math.sin(a),z=.38*Math.cos(a),h=.16+.43*Math.random();g.color(.39+.17*Math.random(),.075,74+Math.random()*49);g.tri([x*.45-.038,0,z*.45],[x*.45+.038,0,z*.45],[x,h,z]);g.tri([x*.45,0,z*.45-.027],[x*.45,0,z*.45+.027],[x,h,z])}}
function verge(x,y,z){return !inYard(x,z)&&!flooded(x,y,z)&&!(x>9&&z>37&&z<54)&&road(x,z)>1.24&&(Math.abs(x)>27||Math.abs(z)>30||x< -8.6&&z>10&&z<19||x> -2.3&&x< -1&&z>14&&z<18)&&!(z>36&&drove(x,z)<1.18)}
export const scatter={grass:{mesh:grass,spacing:.34,light:[.83,1.12],sway:.21,where,passable:true},meadow:{mesh:blooms,spacing:.62,where:(x,y,z,u)=>u>.78&&verge(x,y,z)&&noise2(x*.36,z*.36)>.15?.38:0,sway:.12,passable:true},broom:{mesh:brush,spacing:1.15,where:(x,y,z,u)=>u>.65&&verge(x,y,z)?Math.max(0,.16+noise2(x*.19,z*.19)*.63):0,sway:.14,passable:true}}
import {tree,surfaces,textures} from '../woodland.js'
export {surfaces,textures}
import {reserve} from '../circuit.js'
export function site(i,j){return [i*9+4+3*Math.sin(j*18+i),j*9+4+3*Math.cos(i*42+j)]}
// Divide terrain and streamed root ownership along irregular stand edges.
export function stand(x,z){return noise2(x*.034,z*.034)}
export function sandy(x,z){return noise2(x*.009+45,z*.009)+.54*noise2(z*.046,x*.046)+Math.max(0,1-Math.hypot(x+450,z+90)/145)}
export function forestSite(x,y,z,up){ if(x*x+z*z<12321||up<.75||reserve(x,z)||road(x,z)<5||stand(x,z)<.02||!spaceFor(x,z,.41))return 0
 const i=Math.floor(x/9),j=Math.floor(z/9)
 for(let a=i-1;a<=i+1;a++)for(let c=j-1;c<=j+1;c++){let [u,v]=site(a,c);if((u-x)**2+(v-z)**2<3.24)return 0}
 let b=bank(x,z);if(b<1.6||flooded(x,y,z))return 0
 let v=stand(x,z),u=noise2(z*.093,x*.093),kind=b<7?(u<0?3:4):sandy(x,z)>.12&&up>.84?(u<0?1:2):0
 return {density:.42+.81*v+.29*u,size:Math.max(.74,.99+.27*u+.19*v),mesh:kind*2+(Math.sin(x*33+z*17)>0?1:0)}
}
