import {skin as cut} from './anatomy.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const bounds=3,lods=[26]
export const surfaces={roughlinen:'cdn/texture-natural-ivory-linen-coarse-woven-fine-speckles.png.pbr.json',hide:'cdn/texture-aged-chestnut-work-glove-leather-small-scuffs-and-seams.png.pbr.json'}
export const shader=material(surfaces).replace('roughness, metalness, c.emissive','roughness, 28. / 255., c.emissive').replace("toWorld(v.at, k)","toWorld(porterFoot(v.at,k), k)")+`
fn porterFoot(point:vec3f,k:Thing)->vec3f{
 var p=point;
 if(porter_active(k)>.5){
  let boot=select(porter_left(k),porter_right(k),point.x>0.);
  let hand=smoothstep(.205,.232,abs(point.x))*(1.-smoothstep(.88,1.32,point.y))*smoothstep(.65,.735,point.y)*(1.-smoothstep(-.29,-.16,point.z));
  p+=boot*(1.-smoothstep(.145,.48,point.y));
  p.y+=mix(porter_bend(k)*smoothstep(.19,.98,point.y),porter_grip(k),hand);
  p.x+=sign(point.x)*.012*hand;
  return p;
 }
 if(bearer(k)>=12.&&size_x(k)-size_y(k)>.007){
  let lean=smoothstep(.72,1.7,p.y);
  p.z-=.15*lean;p.y-=.065*lean;
  let hands=smoothstep(.69,.74,point.y)*(1.-smoothstep(.83,1.26,point.y))*smoothstep(.21,.24,abs(point.x));
  p.z-=.2*hands;p.y+=.12*hands;
 }
 let basket=bearer(k)>=12.&&size_y(k)-size_x(k)>.007;
 if(basket){
  let grip=smoothstep(.69,.735,point.y)*smoothstep(.209,.235,abs(point.x))*(1.-smoothstep(.81,1.23,point.y));
  p.z-=.285*grip;
  p.y+=.222*grip;
 }else if(bearer(k)>=12.&&size_y(k)-size_x(k)>.003&&p.y<1.35){p.z-=.17*smoothstep(.213,.254,abs(p.x))*(1.-smoothstep(.86,1.26,p.y));}
 if((bearer(k)<2.5 && size_y(k)>.99)||bearer(k)>=12.){
  let stride=clamp((size_z(k)-size_x(k))*1000.,-1.,1.)*sign(point.x);
  let foot=1.-smoothstep(.14,.46,p.y);
  p.z+=.19*stride*foot;
  if(bearer(k)>=12.){p.z-=select(stride,0.,basket)*.136*smoothstep(.191,.26,abs(p.x))*(1.-smoothstep(.91,1.37,p.y));p.y+=abs(stride)*.022*(1.-foot);}
  p.y+=.046*max(0.,stride)*foot;
 }
 return p;
}`
export function mesh(m,lod,t){let k=t.bearer;build(m,g=>{
 const skin=()=>{g.surface(null);g.color(.53,.093,48)}
 const cloth=(l=.32)=>{g.surface('roughlinen',.39);g.color(l+(k>3?.045*(k%3):0),k>3?.094:.039,k>3?[36,152,252,80][k%4]:55)}
 const leather=()=>{g.surface('hide',.244);g.color(.76,.012,52)}
 if(k===3){
  // A split leather gauntlet. Its palm lies at the centre of the grip, knuckles around a 45mm shaft.
  cloth(.47);g.tube([[.47,-.54,.52],[.27,-.35,.29],[.13,-.19,.17],[.065,-.079,.082]],.079,13)
  leather();g.cylinder([.142,-.15,.16],[.047,-.04,.05],.091,.061,14);g.sphere([.043,-.006,.027],[.052,.063,.045],14)
  for(let i=0;i<4;i++){let y=i*.026-.039;g.tube([[.056,y,.004],[.04,y,-.028],[.011,y,-.041],[-.021,y,-.033],[-.029,y,-.003]],.015,9)}
  g.capsule([.043,.034,.045],[-.018,.021,.026],.02,10);return
 }
 // The carrying rail sits at waist height. The cowl and robe are cut to the stance, facing -Z.
 for(let s of [-1,1]){leather();g.sphere([s*.108,.072,-.031],[.076,.064,.149],13);cloth(.21);g.cylinder([s*.108,.086,0],[s*.107,.49,0],.059,.087,10)}
 cloth(k===1?.31:.42);g.parametric((u,v)=>{let a=u*6.283185,h=.26+v*1.17,r=.207+Math.max(0,.78-h)*.2+.014*Math.sin(a*12+h)+.011*Math.sin(a*17-h);return [r*Math.sin(a),h+.021*Math.sin(13*a)*(1-v),r*.71*Math.cos(a)-.04*v]},lod===1?36:17,lod===1?10:5)
 leather();g.cylinder([0,.916,-.022],[0,.992,-.022],.221,.212,23);g.color(.66,.124,65);g.surface(null);g.metalness(.62);g.box([-.043,.924,-.245],[.043,.983,-.228],.012);g.metalness(0)
 let N=lod===1?20:10
 const profile=r=>cut(g,r,N,.014,true)
 cloth(.32);profile([[1.24,-.031,.234,.168],[1.34,-.04,.298,.17],[1.425,-.053,.262,.152],[1.486,-.044,.124,.106]])
 skin();profile([[1.38,-.075,.079,.075],[1.49,-.086,.064,.068],[1.535,-.088,.084,.071]])
 // Jaw, cheek plane, temples and brow. Keep the far silhouette under the coif.
 let w=.078+.006*(k%5);g.color(.51+.031*(k%5),.079+.008*(k%3),46+2*(k%4));profile([[1.458+.004*(k%4),-.174,.03+.006*(k%4),.041],[1.495,-.149,w*.77,.078],[1.55,-.134,w,.099],[1.589,-.129,w*1.03,.094],[1.616,-.136,w,.098],[1.666,-.124,w,.093],[1.719,-.114,.052,.065]])
 if(lod===1){profile([[1.548,-.228,.014,.012],[1.56,-.244,.014+.002*(k%4),.018+.004*(k%3)],[1.61,-.223,.009,.011]])
 g.color(.342,.068,28);g.cylinder([-.021,1.522,-.233],[.021,1.522,-.233],.003,.003,6)
 for(let s of [-1,1]){g.color(.21,.025,48);g.cylinder([s*.015,1.611,-.233],[s*.069,1.612,-.207],.005,.007,6);g.sphere([s*.038,1.59,-.217],[.014,.005,.006],7);skin();g.sphere([s*w,1.56,-.114],[.014,.031,.018],8)} }
 if(k<4||k%2){g.color(.247+.03*(k%3),.042,47);profile([[1.415,-.196,.018,.023],[1.481,-.163,.065,.082],[1.512,-.156,.079,.083]])}
 cloth(k>=12?.54:.26);profile([[1.643,-.117,w+.021,.135],[1.705,-.104,.109,.123],[1.749,-.091,.069,.088],[1.762,-.108,.013,.029]])
 if(k<12||k%2===0){for(let s of [-1,1])g.tube([[s*.134,1.39,-.047],[s*.113,1.485,-.091],[s*.104,1.626,-.111],[s*.069,1.72,-.116]],.034,8);g.tube([[0,1.404,.061],[0,1.574,-.013],[0,1.67,-.044]],.106,10)}
 if(k>=12){cloth(.5);g.cylinder([0,1.68,-.12],[0,1.697,-.12],.23,.22,14);if(k%2){leather();g.sphere([0,1.19,.2],[.26,.32,.17],9)}}else if(k>=4){g.surface(null);g.color(.84,.12,79);g.torus([0,1.31,-.24],[0,0,1],.062,.011,12);if(k<8){g.color(.86,.05,85);g.box([-.27,.83,-.48],[.27,.86,-.22],.01);g.color(.47,.17,29);g.sphere([.12,.87,-.41],[.041,.014,.04],9)}else{leather();g.box([-.235,.5,-.235],[.235,1.15,-.184],.02)}}
 for(let s of [-1,1]){let z=k>=12?-.081:-.342;cloth(.31);profile([[.851,z,.059,.067,s*.251],[.929,z*.86,.079,.082,s*.259],[1.06,-.09,.087,.089,s*.266],[1.25,-.053,.089,.103,s*.242],[1.379,-.051,.068,.069,s*.209]]);skin();profile([[.737,z-.04,.019,.021,s*.243],[.784,z-.037,.041,.049,s*.249],[.864,z,.035,.037,s*.25]])}
},surfaces,undefined,lod)}
