import {clearing} from './circuit.js'
// Concentrate the bend around the plazas, keeping both approaches tangent.
function bend(x,d){let u=Math.max(0,Math.min(1,(Math.abs(x)-d)/52));return 1-u*u*(3-2*u)}
function streamZ(x){let z=255+16*Math.sin(x*.051)+4*Math.cos(x*.112)
 if(x< -180&&x> -525){let a=bend(x+432,32),b=bend(x+276,32);z+=(220-z+2*Math.cos(.06*x))*a+(225-z+2*Math.cos(.07*x))*b}return z}
function northZ(x){let z=-375+39*Math.sin(x*.029)+10*Math.cos(x*.063);return z-Math.max(0,z+365)*bend(x+1510,32)}
function riverZ(x){return 1000+39*Math.cos(x*.027)+6*Math.sin(x*.069)}
export function channel(x,z){if(Math.abs(z-255)<48&&Math.abs(z-streamZ(x))<4)return 1
 if(Math.abs(z-1000)<60&&Math.abs(z-riverZ(x))<10+2*Math.sin(x*.11))return 2
 if(Math.abs(z+375)<60&&Math.abs(z-northZ(x))<7+2*Math.sin(x*.08))return 3
 return 0}
// Warp the drainage basins in two axes. Leave the home pond and mill/quay
// districts in place. Keep each rim inside its warped catchment.
export function shore(x,z){
 let w=Math.min(1,Math.max(0,(Math.abs(z-114)-65)/180))*Math.min(1,Math.max(0,(Math.max(Math.abs(x-681),Math.abs(z-512))-133)/145))
 let X=x+w*(31*Math.sin(z*.012+x*.003)+20*Math.cos(z*.022-x*.006)),Z=z+w*(26*Math.cos(x*.014+z*.004)-12*Math.sin(z*.008+x*.025))
 let i=Math.floor((X+90)/180),j=Math.floor(Z/180),u=X-180*i-31*Math.sin(j*42+i*17),v=Z-180*j-94-23*Math.cos(i*56+j*35)
 let r=(Math.abs(j)>5?33:j<0?25:j>1?16:10)*(1+w*.22*Math.cos(73*i+419*j))
 let pond=Math.max(Math.hypot(u*.79,v)-r-1.4*Math.sin(u*.3+v*.15)-2*Math.cos(v*.22),Math.abs(X-180*i)-84,Math.abs(Z-180*j-90)-84)
 if(Math.abs(z-255)<110)pond=Math.min(pond,Math.abs(z-streamZ(x))-2.6)
 if(Math.abs(z-1000)<120)pond=Math.min(pond,Math.abs(z-riverZ(x))-9-2*Math.sin(x*.11))
 if(Math.abs(z+375)<120)pond=Math.min(pond,Math.abs(z-northZ(x))-6-2*Math.sin(x*.08))
 // The old feeder brooks end in wider livestock pools, below the tracks.
 // Include the full 32 m bank transition, not just the visible channel.
 if(z>277&&z<535&&x< -15&&x> -172){let t=z-37;let a=-133*t/498+9+2.4*Math.sin(t*.079);pond=Math.min(pond,Math.max(Math.abs(x-a)-2.25,310-z,z-501),Math.hypot(x+108,(z-475)*.75)-8.3)}
 if(x>396&&x<682&&z>280&&z<543){let a=37+x*475/681+10+3*Math.sin(x*.078);pond=Math.min(pond,Math.max(Math.abs(z-a)-2.6,429-x,x-649),Math.hypot((x-634)*.78,z-491)-9.5)}
 return pond
}
function reach(x,z,dx,dz,w){let f=Math.min(1,Math.max(0,(x*dx+z*dz)/(dx*dx+dz*dz)));return Math.hypot(x-f*dx,z-f*dz)-w}
export function inlet(x,z){
 if(x>-67&&x<0&&z>114&&z<274)return Math.min(reach(x+45,z-137,1,27,3.45),reach(x+44,z-164,13,40,2.45),reach(x+31,z-204,-11,44,2.7))
 if(x>665&&x<765&&z>422&&z<545)return Math.min(reach(x-687,z-517,16,3,3.46),reach(x-703,z-520,26,-18,4.9),reach(x-729,z-502,8,-43,5.6))
 return 99
}
export function bank(x,z){if(z<56&&z> -86)return 99;return Math.min(inlet(x,z),Math.max(shore(x,z),z<0?112+z:88-z,17-clearing(x,z)))}
export function district(x,z){return z<50?(Math.floor((x+70*Math.sin(z*.018))/245)+Math.floor(z/305)*3+60000)%6:z>1030?x<0?4:5:z>560?x>0?3:2:z>195?x<0?1:2:0}
