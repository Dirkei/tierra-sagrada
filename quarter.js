import {build,material} from 'lib/mesh'
import {surfaces} from './grove.js'
export {attributes} from 'lib/mesh'
export {surfaces}
export const schema='u8',bounds=34,lods=[85],shader=material(surfaces)
export function mesh(m,lod,t){const k=t.quarter;build(m,g=>{
const mat=(s,v=.9)=>{g.surface(s,1.85);g.color(v)},box=(x,y,z,w,h,d,b=.016)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],lod>1?0:b),rod=(a,b,r)=>g.cylinder(a,b,r,r,8),dye=(l,h)=>{g.surface(null);g.color(l,.108,h)}
// The same double loop and V-cut tally on the district's ties, not a shipment flag.
if([39,40,41,42,45,46,47].includes(k)){
 g.save();g.translate(k===47?.115:0,k===47?.047:k===41?.44:k<41?.059:.308,k===41?.104:0)
 for(const side of [-1,1]){dye(.46,25);g.torus([side*.034,.013,0],[0,0,1],.034,.011,10);rod([0,0,0],[.048*side,-.08,.017],.01)}
 mat('oak',1.14);box(0,-.041,.019,.069,.092,.018,.004);dye(.28,48)
 for(const side of [-1,1])rod([side*.024,-.013,.029],[0,-.06,.029],.005)
 g.restore()
}
// W03 work surfaces. The front of the bay faces local +Z.
if(k===49){g.color(.83,.058,228);g.roughness(.09);g.sphere([0,0,0],[.009,.033,.009],6);return}
if(k===48){
 g.color(.51,.063,56);g.sphere([0,.059,0],[.047,.048,.076],9);g.sphere([0,.103,-.053],.042,9)
 g.color(.29,.028,44);g.cylinder([0,.1,-.084],[0,.095,-.12],.014,0,6);rod([0,.063,.04],[0,.082,.15],.012)
 for(let s of [-1,1]){g.sphere([.035*s,.11,-.074],.007,6);g.sphere([s*.036,.064,.016],[.016,.032,.068],8);rod([.02*s,0,0],[.02*s,.044,0],.004)}return
}
if(k===39||k===40){
 for(let i=0;i<(k===39?29:11);i++){
 const x=.013*(i%7-3),y=.016*Math.floor(i/7),z=.034*Math.cos(i*7)
 dye(.65+.13*Math.sin(i),81);rod([x,y,z-.29],[x*1.7,y+.026,z+.28],.009)
 g.sphere([x*1.7,y+.03,z+.3],[.014,.016,.067],6)
 }
 for(let j=-1;j<=1;j++){dye(.42,26);g.torus([0,k===39?.03:.009,j*.036],[0,0,1],k===39?.069:.05,.011,10)}return
}
if(k===41||k===43){
 g.color(.71,.069,77);g.parametric((u,v)=>{let a=u*Math.PI*2,r=(.166+.054*Math.sin(v*4)-.073*Math.exp(-((v-.85)**2)*130))*(1+.046*Math.cos(7*a+v));return [r*Math.sin(a),k===41?.52*v:-.69*v,r*Math.cos(a)*(k===41?.83:.23)]},18,13)
 dye(.41,37);g.torus([0,k===41?.433:-.58,0],[0,1,0],.083,.015,12);return
}
if(k===44){mat('oak',.83);box(0,.8,0,.12,1.75,.1);rod([0,1.44,0],[0,1.54,.23],.034);return}
if(k===42||k===45||k===46){
 for(let n=0;n<25;n++){let a=n*2.4,r=.039*Math.sqrt(n);g.color((k===46?.53:.84)+.05*Math.sin(n),.03,75);g.sphere([Math.cos(a)*r,.085+.17*(1-r*4),Math.sin(a)*r],[.10,.097,.117],7)}
 dye(.45,54);g.torus([0,.15,0],[0,0,1],.243,.016,16);return
}
if(k===50||k===51){
 // Both rails run toward the turn at positive local X; +Z points out.
 mat('oak',.68)
 for(const x of [-1.43,1.43])rod([x,-.57,-.074],[x,1.24,.164],.086)
 for(const y of [.42,.98])rod([-1.51,y,.13*y],[1.52,y-.06,.13*y],.074)
 if(k===51){
  // Bent hazel wands splint the broken joint. The wool catches on the inside.
  for(let j=0;j<4;j++){
   dye(.66+.035*j,83);let y=.56+.089*j
   g.tube([[.37,y-.18,.13],[1.23,y,.2],[1.49,y,.21],[1.55,y,.08],[1.5,y,.002],[1.25,y,.016],[.41,y-.19,.038]],.029,7)
  }
  for(let j=-2;j<=2;j++){dye(.52,68);g.torus([1.43,.97+.043*j,.121],[0,1,0],.115,.022,10)}
  for(let n=0;n<14;n++){g.color(.87-.026*(n%4),.028,81);g.sphere([1.31+.052*Math.cos(n*4),.97-n*.021,-.009-.038*Math.sin(n)],[.068-.002*n,.063,.063],7)}
  for(let j=0;j<5;j++)g.tube([[1.32,.77,-.02],[1.33+.012*j,.66,-.05],[1.32+j*.019,.54+j*.019,-.038]],.006,5)
 }
 return
}
if(k===47){
 for(let j=0;j<3;j++){dye(.58,74);g.torus([0,.012*j,0],[0,1,0],.109+.009*j,.009,13)}
 dye(.43,24);g.tube([[.11,.026,0],[.16,.018,.073],[.19,.012,.05],[.24,.012,.12]],.013,7);return
}
if(k===37){
 // A sack hoist at the mill pull-in. Keep the suspended hook inside the frame.
 mat('oak',.68)
 for(const side of [-1,1]){
  box(side*1.07,1.46,0,.19,3.22,.2)
  box(side*1.07,.16,0,.3,.49,.71)
  rod([side*1.07,2.06,0],[side*.37,2.92,0],.078)
 }
 box(0,2.99,0,2.46,.22,.24)
 mat(null,.34)
 g.torus([0,2.58,0],[0,0,1],.32,.052,18)
 rod([0,2.58,0],[0,2.99,0],.065)
 for(const x of [-.32,.32])rod([x,2.58,0],[x,1.21,0],.022)
 g.torus([-.32,1.1,0],[0,0,1],.12,.03,12)
 return
}
if(k===36){
 // Low sorting rack leaves the shepherd visible from the lane.
 mat('oak',.7)
 for(const x of [-1.4,1.4])for(const z of [-.29,.29])box(x,.11,z,.105,.52,.105)
 for(const z of [-.26,0,.26])box(0,.35,z,3.29,.092,.24)
 return
}
if(k===31){
 mat('oak',.89);box(0,.02,-2.29,1.22,.073,.36);for(let x of [-.49,.49]){dye(.31,52);rod([x,.05,-2.29],[x,.066,-2.29],.026)}
 for(let i=0;i<56;i++){let x=Math.cos(7*i)*.43-1.42,z=Math.sin(44*i)*1.26;dye(.68+.11*Math.cos(i),82);rod([x,.028,z],[x+.13,.038,z+.24*Math.sin(i)],.009)}
 mat('stone',.72)
 for(let i=0;i<32;i++){
  if(i%8===0||i%8===7)continue
  const a=i*Math.PI/16
  g.save();g.rotate(0,a,0);box(0,-.036,2.29,.435,.135,.23,.023);g.restore()
 }
 return
}
if(k===33||k===38){
 mat('stone',.68)
 for(const x of [-1.48,1.48])for(const z of [-.59,.59])box(x,.09,z,.42,.55,.43,.036)
 mat('oak',.78)
 for(const x of [-1.48,1.48]){
  box(x,1.51,-.59,.16,2.51,.16)
  box(x,1.38,.59,.16,2.24,.16)
  box(x,.42,0,.19,.19,1.63)
  rod([x,1.64,-.59],[x,2.39,.43],.073)
 }
 for(let n=-3;n<=3;n++)box(0,.57,n*.227,3.52,.112,.218)
 if(k===33)for(let n=0;n<5;n++)box(0,.78+n*.26,-.72,3.48,.235,.094)
 else {
  // Lime over fieldstone. A stepped loss along the left reveals the bond.
  mat('stone',.58)
  box(0,1.19,-.728,3.46,2.55,.16)
  mat('wall',.94)
  const edge=[[-1.71,1.69],[-1.27,1.55],[-1.19,1.31],[-.87,1.26],
   [-.97,1.03],[-.53,.97],[-.36,.72],[.39,.65]]
  for(let i=1;i<edge.length;i++){
   const [x,y]=edge[i-1],[X,Y]=edge[i]
   g.quad([x,y,-.63],[X,Y,-.63],[X,2.46,-.63],[x,2.46,-.63])
  }
  box(1.05,1.555,-.64,1.32,1.81,.02,.004)
  for(const [j,row] of [[.49,.52,.41,.61,.47],[.64,.42,.57],[.39,.5],[.48]].entries()){
   let left=-1.72
   for(const w of row){
    mat('stone',.66+w*.36-j*.021)
    box(left+w/2,.73+j*.245,-.624,w-.014,.234,.084,.028)
    left+=w
   }
  }
  // Fresh right-hand brace with dark, through-pegged ends.
  mat('oak',.72)
  box(.87,1.219,-.57,1.12,.16,.132)
  g.surface(null);g.color(.718,.094,68)
  g.save();g.translate(.91,1.69,-.46);g.rotate(0,0,.81)
  box(0,0,0,1.56,.205,.145,.012)
  for(let i=0;i<8;i++){
   const a=-.75+(i*7%9)*.098,b=-.078+.021*i
   g.color(.59+.036*(i%3),.088,62)
   g.tri([a,b,.073],[a+.69,b+.007,.073],[a+.21,b+.009,.073])
  }
  g.restore()
  box(1.36,1.48,-.535,.17,1.71,.155)
  mat('oak',.46)
  for(const s of [-1,1])rod([.91+s*.448,1.69+s*.471,-.48],[.91+s*.448,1.69+s*.471,-.362],.036)
  // Polished runners wrap the loading lip. Keep the scuffs under the slide.
  for(const x of [-.73,-.09]){
   mat('oak',.54)
   box(x,.638,.1,.218,.048,1.427,.018)
   box(x,.57,.806,.218,.138,.026,.01)
   g.surface(null);g.color(.726,.081,78);g.roughness(.31)
   box(x,.664,.217,.138,.012,1.18,.005)
   box(x,.605,.821,.138,.103,.009,.004)
   g.roughness(1)
   for(let i=0;i<5;i++){
    const a=x-.057+.026*i
    g.color(.49+.046*(i%3),.068,61)
    g.tri([a,.671,.73],[a+.016,.671,.68],[a+.004,.671,.09+.12*((i*3)%5)])
    g.tri([a,.65,.826],[a,.565+.012*i,.826],[a+.014,.65,.826])
   }
  }
  mat('oak',.78)
 }
 for(const z of [-.59,.59])box(0,2.57-.172*z,z,3.54,.17,.17)
 // Project the eave over the loading apron, not just the raised deck.
 for(const x of [-1.48,1.48]){
  rod([x,1.78,.61],[x,2.19,1.97],.066)
  rod([x,2.7,-.94],[x,2.13,2.42],.074)
 }
 g.save();g.translate(0,2.63,.7);g.rotate(.17,0,0)
 for(let n=-4;n<=4;n++)box(n*.43,0,0,.421,.105,3.76)
 g.restore();return
}
if(k===32||k===34){
 mat('oak',.76)
 for(const x of [-.91,.91]){
  for(const v of [-1,1])rod([x,-.12,v*.36],[x,.81,v*.19],.075)
  box(x,.77,0,.14,.11,.85)
 }
 box(0,.31,0,2.06,.12,.12)
 for(let n=-1;n<=1;n++)box(0,.87,n*.28,k===32?2.44:2.28,.09,.27)
 if(k===34){
  // Cantilever within the scale footprint; the approach stays free.
  mat('oak',.74)
  for(const x of [-1.04,1.04]){
   box(x,1.41,.32,.13,3.04,.14);rod([x,1.87,.32],[x,2.59,-.87],.065)
   rod([x,2.93,.73],[x,2.52,-1.47],.079)
  }
  box(0,2.83,.31,2.47,.13,.16)
  g.save();g.translate(0,2.82,-.37);g.rotate(-.184,0,0)
  mat('roof');box(0,0,0,3.07,.135,2.5)
  for(let j=-7;j<=7;j++)rod([j*.2,.07,-1.25],[j*.2,.07,1.25],.062)
  g.restore()
  // Flour in the sheltered strip only, fading at the drip line.
  g.surface(null)
  for(let i=0;i<84;i++){let x=Math.sin(i*37)*1.03,z=-.49+.49*Math.cos(i*8.1);g.color(.8+.08*Math.cos(i),.034,86);g.sphere([x,.007,z],[.016+.023*(1+z),.004,.022],5)}
  mat('oak');box(0,1.55,-.16,.13,1.33,.13)
  mat(null,.41)
  rod([-.96,1.98,0],[.96,2.12,0],.048)
  rod([0,2.05,-.19],[0,2.05,.09],.074)
  for(const v of [-1,1]){
   const y=1.31+.06*v
   for(let n=0;n<3;n++)rod([.81*v,y+.74,0],[.81*v+.31*Math.cos(n*2.094),y,.31*Math.sin(n*2.094)],.014)
   g.cylinder([.81*v,y-.1,0],[.81*v,y,0],.15,.34,16)
  }
 }
 return
}
if(k>=20&&k<=23){const tower=k===22,church=k===23,H=[3,5.8,10,5][k-20],w=tower?2:2.68,d=church?3.85:2.32
 mat('stone');box(0,.05,0,2*w,3.4,2*d,.06);mat(tower?'stone':'wall',k===20?.78:.98);box(0,(H+1.4)/2,0,2*w+.06,H-1.4,2*d+.05,.04)
 for(let s of [-1,1]){mat('stone');if(tower){for(let i=-2;i<=2;i++){box(i*.85,H+.45,s*1.85,.55,.95,.43);if(Math.abs(i)<2)box(s*1.85,H+.45,i*.85,.43,.95,.55)}}else{mat('wall');g.tri([-w,H,s*d],[w,H,s*d],[0,H+1.65,s*d]);mat('roof');g.quad([0,H+1.79,-d-.4],[0,H+1.79,d+.4],[s*(w+.42),H-.08,d+.4],[s*(w+.42),H-.08,-d-.4]);mat('oak');box(s*(w+.27),H-.16,0,.17,.22,2*d+.76);box(s*(w-.09),H*.5,-d-.07,.15,H,.16)}
 if(!tower&&!church&&k===21){mat('oak');box(0,2.96,s*(d+.08),w*2,.26,.17);for(let i=-1;i<=1;i++)box(i*1.31,4.36,s*(d+.08),.135,2.74,.14)}
 for(let j=tower?0:1;j<H-1;j+=3){mat('oak',.54);box(s*w*.55,j+1,-d-.09,.74,1.1,.14);if(lod===1){dye(.72,66);g.emissive(.85,.11,68,.55);box(s*w*.55,j+1,-d-.17,.58,.89,.026);g.emissive(0,0,0,0);mat('oak');for(let i of [-1,0,1])box(s*w*.55+.18*i,j+1,-d-.2,.045,1,.05);box(s*w*.55,j+.45,-d-.24,.94,.09,.35)}}}
 mat('oak',.55);box(0,1,-d-.13,1.33,2.24,.23);mat('stone');box(0,2.24,-d-.2,1.75,.28,.33);if(lod===1){for(let i=-3;i<=3;i++){mat('oak',.72+.04*Math.sin(i));box(i*.17,1,-d-.26,.164,2,.09)}mat('stone');box(0,.04,-d-.43,1.92,.17,.81);g.torus([.41,1,-d-.33],[0,0,1],.086,.02,10)}
 if(church){mat('stone');for(let s of [-1,1])box(s*.51,7,-d,.35,2,.6);box(0,8,-d,1.54,.38,.75);mat('oak');box(0,8.68,-d,.12,1.47,.18);box(0,8.88,-d,.91,.13,.15);dye(.58,74);g.cylinder([0,6.72,-d],[0,7.48,-d],.36,.15,12)}else if(!tower){mat('clay');box(-1.36,H+1,1,.71,2.38,.67);box(-1.36,H+2.1,1,.84,.24,.8)}return}
 if(k===24){mat('stone');box(0,.3,0,3.6,2,.75,.08);for(let i=-2;i<=2;i++)box(i*.68,1.35,0,.62,.25,.81,.04);return}
 if(k===25){mat('stone');box(0,2,0,5,7,1.2);for(let i=-2;i<=2;i++)box(i,6,0,.59,1,1.21);return}
 if(k===26){mat('oak');for(let x of [-1.45,1.45])rod([x,-.6,0],[x,1.26,0],.084);for(let y of [.41,.99])box(0,y,0,3.06,.14,.12);return}
 if(k===27){mat('stone');for(let i=0;i<6;i++)g.sphere([Math.sin(i*4)*.38,.09,Math.cos(i*4)*.29],[.24,.15+.06*i,.21],7);return}
 if(k===28){mat('oak');for(let i=0;i<7;i++)rod([-.84,.14+i%3*.22,Math.floor(i/3)*.23],[.85,.14+i%3*.22,Math.floor(i/3)*.23],.116);return}
 if(k===29){mat('oak');g.cylinder([0,0,0],[0,.9,0],.36,.36,14);for(let h of [.14,.75]){g.surface(null);g.color(.27);g.torus([0,h,0],[0,1,0],.364,.032,16)}return}
 if(k===30){dye(.78,79);for(let i=-1;i<=1;i++)g.sphere([i*.52,.41,0],[.32,.5,.31],10);return}
 if(k===35){
 // Leave the middle of the jar stand open for the carrier.
 mat('oak',.71)
 for(const x of [-.23,.23])for(const z of [-.27,.23])box(x,.36,z,.085,.8,.085)
 for(const x of [-.21,0,.21])box(x,.78,-.03,.204,.08,.73)
 box(0,.5,.21,.54,.11,.08)
}
if(k===0||k===5||k===35){for(let i=0;i<5;i++){if(k===35&&i===2)continue;let x=i*.63-1.26;dye(k===5?.86:.68,k===5?76:85);g.cylinder([x,0,0],[x,.8,0],.39,.23,10);g.cylinder([x,.8,0],[x,1.32,0],.23,.37,10);mat('oak');g.torus([x,.79,0],[0,1,0],.25,.048,12)}return}
 if(k===1||k===14){mat(k===1?'soil':'stone',k===1?.47:1);g.sphere([0,0,0],[2.21,2.1,2.21],17);mat('clay');g.cylinder([0,1.4,0],[0,2.68,0],.58,.45,12);mat('oak',.28);box(0,.42,-2.05,.8,.89,.3);return}
 if([4,10,16].includes(k)){mat('stone');g.torus([0,.4,0],[0,1,0],.95,.23,18);g.cylinder([0,-.5,0],[0,.36,0],1.11,1.11,16);for(let x of [-1,1]){mat('oak');box(x,1.2,0,.19,2.68,.22)}box(0,2.38,0,2.6,.25,.32);rod([0,2.3,0],[0,.74,0],.04);mat('clay');g.cylinder([0,.74,0],[0,1.16,0],.22,.29,12);return}
 if([8,9,15,17,18].includes(k)){mat('stone');box(0,.2,0,1.45,.8,1.45);box(0,1.5,0,.53,2.4,.52);box(0,2.6,0,1,.25,.9);mat('oak');box(0,3.32,0,.16,1.4,.17);box(0,3.55,0,.89,.14,.16);if(k!==18)for(let i=0;i<6;i++){dye(.79,89);let x=i*.21-.53;rod([x,.6,-.49],[x,.89,-.49],.049);g.emissive(.92,.13,58,3);g.sphere([x,.94,-.49],[.034,.083,.034],6);g.emissive(0,0,0,0)}return}
 mat('oak');for(let x of [-1.8,1.8])rod([x,-.5,0],[x,2.55,0],.075);rod([-2,2.43,0],[2,2.43,0],.087)
 for(let j=0;j<7;j++){let x=-1.5+j*.5;if(k===13||k===12){mat('oak');rod([x,2.44,0],[x,1.83,0],.015);dye(.46,k===12?116:58);g.cylinder([x,1.14,0],[x,1.93,0],.23,.05,9)}else{dye(.44+.18*(j%2),[25,245,73,140,34][(j+k)%5]);g.parametric((u,v)=>[x+.46*u,2.44-v*(1.25+.38*Math.sin(j)),.047*Math.sin(18*u+j)+.15*v*v],9,4)}}
},surfaces,undefined,lod)}
