import {bank,inlet} from "../waters.js"
import {districts,yardEdge} from "../cantons.js"
import {clearing,road,roads} from "../circuit.js"
import {noise2} from 'lib/noise'
export const surfaces={loam:'cdn/texture-realistic-rustic-castilian-dark-chestnut-soil-clods-pebbles-sparse-straw.png.pbr.json',grass:'cdn/texture-realistic-dry-olive-grass-bare-soil-thin-dead-leaves.png.pbr.json',cut:'cdn/texture-realistic-earth-bank-cut-red-ochre-clay-and-small-rocks-damp-soil.png.pbr.json',shingle:'cdn/texture-wet-riverbed-rounded-light-tan-and-slate-smooth-river-pebbles-gravel-sand.png.pbr.json'}
export const chunkSize=2
export const matter={shingle:'earth',loam:'earth',grass:'grass',cut:'earth'}
export const across={shingle:1.85,loam:2.5,grass:3.3,cut:1.5}
export const dye=[.135,.074,.033]
function ramp(t){t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
function rise(x,z){
 let r=Math.hypot(x,z);if(r<28)return 0
 let blend=ramp((r-105)/100)
 let h=blend*(10+9*noise2(x/95,z/92)+4*noise2(x/44,z/67))
 if(r<205)return h+(1-blend)*(ramp((r-28)/44)*(noise2(x/47,z/47)*5-6)+ramp((r-60)/130)*(19+noise2(x/132,z/113)*32))
 // The mountain belt grows between the valleys, never under the grave terraces.
 if(r<=220||Math.abs(z-45)<18)return h
 let clear=Math.min(road(x,z)-14,Math.abs(z-45)-18)
 if(clear<=0)return h
 let water=z<0?Math.min(bank(x,z),26+Math.abs(z+86)):bank(x,z)
 if(water<=14)return h
 return h+ramp((r-220)/440)*ramp(clear/84)*ramp((water-14)/84)*(20+18*(1-Math.abs(noise2(x/331,z/276)))+5*noise2(x/70,z/70))
}
export function column(x,z){let h=rise(x,z);if(z<54&&z> -56)return h
 // Keep the full height change out of the last few metres before Las Eras.
 // The south ramp starts beyond the last grave and meets the ford at walking grade.
 if(z>54&&z<202&&Math.abs(x)<155){
  const w=ramp((z-54)/43)*ramp((202-z)/78)*ramp((155-Math.abs(x))/55)
  h+=(10-h)*w
 }
 const plaza=clearing(x,z);const flat=z<0?16:10,channel=inlet(x,z);if(plaza<=flat&&channel>=2.6)return 10.8
 const b=bank(x,z);if(b>32&&plaza>=32)return h
 let d=b<0?road(x,z):99
 let bed=Math.max(-.85,Math.min(.92,b*.26));if(b<0&&d<6)bed=Math.max(bed,-.09-.24*Math.max(0,d-1.8))
 let u=ramp((b-3)/(z<0?23:29)),v=Math.max(1-ramp(channel/2.6),ramp((plaza-flat)/(32-flat)));return 10.8*(1-v)+((10+bed)*(1-u)+h*u)*v}
export function land(x,y,z,column){return column-y}
export function lies(x,y,z,up,deep){
 const a=Math.abs(x),r=noise2(x*1.3,z*1.3)*.33
 let way=z>9?Math.min(Math.max(a-.88,z-12),Math.max(-x-6.2,x,Math.abs(z-10.7+x*.24)-.72),Math.max(x-4,-x,Math.abs(z-11-x*.48)-.69)):Math.min(a-1.16,Math.abs(z+4)-.64,Math.abs(z-2)-.6,Math.max(a-5.7,Math.abs(z+1)-3.9)+.55)
 // Two worn wheel lines narrow toward the gate and fan into the close.
 if(z>2&&z<15&&a<1.6){
  const track=.52+.045*Math.abs(z-9.15),wear=Math.max(Math.abs(a-track)-.12,2.7-z,z-14.4)
  way=Math.min(way,wear-.63)
  if(wear+r*.36+.085*noise2(x*4,z*3)<-.024)return [1,0,0,1]
 }
 if(a>11.5||z< -10.6||z>24)way=Math.min(Math.abs(Math.max(a,Math.abs(z-1))-26+1.32*Math.sin((x+z)*.36))-.84,Math.max(a-.93,24-z))
 else if(z>12)way=Math.min(way,a-.87,Math.max(Math.abs(z-19.1+x*.14)-.68,x,-6-x))
 if(x>8&&x<21.5&&z>-10&&z<9)way=Math.min(way,Math.abs(z+.5)-.81,x>11?Math.abs(x-16)-.64:99,x>11?Math.abs(Math.abs(z+.5)-3.25)-.4:99)
 if(z>25)way=Math.min(way,Math.max(Math.abs(z-32.48-.42*Math.sin(x*.47))-.68,a-29),Math.max(Math.abs(x-12.45-.24*(z-31))-.81,z-42),Math.max(Math.abs(x+19)-.68,z-33))
 if(z>36)way=Math.min(way,Math.max(36.5-z,drove(x,z)-.86))
 if(z>23||x*x+z*z>1600)way=Math.min(way,road(x,z,true)-1.14)
 if((z>85||z< -70)&&clearing(x,z)<16){for(let i=0;i<24;i++){
 const u=x-roads[i][1],v=z-roads[i][2];if(Math.abs(u)>16||Math.abs(v)>16)continue
 const crowd=districts[i][2],w=1.65+.33*crowd
 way=Math.min(way,Math.hypot(u,v*1.13)-w+.38*noise2(x*.43,z*.43),Math.max(Math.abs(v+.83+.16*Math.sin(u))-.66,Math.abs(u)-4.6))
 if(crowd>=3)way=Math.min(way,Math.max(Math.abs(u+.46*Math.sin(v*.5))-1.05,Math.abs(v)-8.1),Math.max(Math.abs(v-3.4)-.77,Math.abs(u)-7))
 way=Math.min(way,yardEdge(i,u,v))
 if(i===3)way=Math.min(way,Math.max(Math.abs(u)-2.23,Math.abs(v)-15.5),Math.max(Math.abs(v+6.8)-1.12,Math.abs(u)-14))
 break}}
 if(a>190&&a<3300&&z>59&&z<185&&road(x,z)>5)way=Math.min(way,Math.abs((z-59)%18-1)-.52,Math.abs((a-190)%30-1.9)-.61)
 if(x>=9&&x<=26718&&z>=37.5&&z<=53.775)way=Math.min(way,Math.abs((x-9.37)%3.26-1.01)-.45,Math.abs(z-37.99)-.51,Math.abs(z-53.35)-.46)
 if((z>60||z< -86)&&bank(x,z)<1.55+r*.47)return [1,0,0,1]
 return [1,Math.min(1,Math.max(0,(way+r)*1.65)),Math.min(1,Math.max(0,deep*8)),0]
}
export function drove(x,z){return Math.min(Math.abs(x-13-.98*(z-38)-9*Math.sin((z-38)*.104)),Math.abs(z-55-.38*(x-40)-3*Math.sin((x-40)*.173)))}
