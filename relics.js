import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={kind:'u8'}
export const bounds=3
export const surfaces={
 relicOak:'cdn/texture-weathered-honey-oak-deep-aged-dark-grain-small-splits.png.pbr.json',
 relicFlax:'cdn/texture-natural-ivory-linen-coarse-woven-fine-speckles.png.pbr.json',
 relicIron:'cdn/texture-dark-hammered-forged-iron-worn-blued-steel-pitted-scale.png.pbr.json',
 relicRock:'cdn/texture-warm-pale-weathered-pitted-limestone-lichen.png.pbr.json',
 relicSoil:'cdn/texture-ochre-brown-crumbly-earth-grit-pebbles.png.pbr.json'
}
export const shader=material(surfaces)
const {sin,cos,exp,abs,PI}=Math, tau=PI*2
function oak(g,l=.91){g.surface('relicOak',.58);g.color(l,.024,68)}
function iron(g){g.surface('relicIron',.23);g.color(.93)}
function stone(g,l=.85){g.surface('relicRock',.46);g.color(l,.016,78)}
function solid(g,l,c=0,h=0,m=0){g.surface(null);g.color(l,c,h);g.metalness(m);g.roughness(.44)}
function brass(g){solid(g,.69,.113,78,.72)}
function cord(g){g.surface('relicFlax',.105);g.color(.57,.07,64)}
function beam(g,x,y,z,w,h,d,b=.004){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function rod(g,a,b,r,s=r){g.cylinder(a,b,r,s,12)}
const sides=[-1,1]
// Cross sections: crown, brow, nose, chin, neck, shoulders, folded arms, pelvis, knees, heels, insteps and toes.
const profile=[[-.91,.002,.112,.116],[-.895,.058,.047,.173],[-.86,.09,.013,.212],[-.81,.104,0,.228],[-.777,.103,.002,.215],[-.748,.099,.014,.24],[-.694,.086,.04,.202],[-.655,.082,.048,.172],[-.618,.129,.024,.191],[-.568,.224,.004,.228],[-.504,.261,0,.258],[-.385,.255,0,.28],[-.268,.251,.004,.263],[-.185,.258,.003,.287],[-.101,.235,.002,.304],[-.028,.215,0,.254],[.055,.211,0,.227],[.203,.179,.009,.192],[.34,.152,.028,.187],[.398,.146,.028,.196],[.47,.138,.016,.166],[.555,.141,.004,.157],[.654,.124,.008,.139],[.739,.101,.018,.127],[.79,.109,0,.147],[.837,.124,0,.242],[.871,.131,.009,.255],[.897,.104,.051,.218],[.91,.002,.111,.115]]
const ties=[-.646,-.251,.102,.445,.749]
function burial(g,bound,far){
 const bell=x=>exp(-x*x)
 function cloth(x,a,pad=0){
  let i=1;while(i<profile.length-1&&x>profile[i][0])i++
  const A=profile[i-1],B=profile[i],t=(x-A[0])/(B[0]-A[0])
  let w=A[1]+(B[1]-A[1])*t,b=A[2]+(B[2]-A[2])*t,h=B[3]*t+A[3]*(1-t)
  const u=cos(a),v=sin(a),top=Math.max(u,0),leg=1/(1+exp(-30*(x-.125)))
  let squeeze=0
  if(bound)for(const k of ties)squeeze+=bell((x-k)/.029)
  const seam=a-.36*sin(6*x)-.2
  let d=(.009*sin(12*a+11*x+2*sin(7*x))+.004*sin(19*a-21*x+sin(17*x))+.008*sin(7*a+9*x)+.005*sin(52*x+v*7))*(1-.84*squeeze)
  if(bound)d+=.021*bell(sin(seam*.5)*8)-.012*bell(sin((seam+.19)*.5)*15)-.014*squeeze
  const f=Math.min(1,w*13)
  if(!bound){w+=f*(.035+.134*(1-u)*.5+.041*abs(v));b*=.24;d+=.014*sin(9*a+4*x+.7*sin(11*x))}
  let y=(h+b)/2+u*(h-b)/2
  y-=top*top*(leg*.027*bell(v*4)+.04*v*v+.014*bell((x+.748)/.024)*(1-bell(v*3)))
  if(!bound)y-=.059*Math.pow(abs(v),4)
  return [x,Math.max(.0001,y+u*(d*f+pad)),(w+d*f+pad)*v+.011*sin(x*8)*f]
 }
 g.smooth(1.64);g.surface('relicFlax',.27);g.color(bound?.994:.89,.019,87)
 const n=far?24:48
 g.parametric((u,v)=>cloth(1.82*u-.91,v*tau),far?58:112,n)
 for(const s of sides)for(let j=0;j<n;j++)g.tri([s*.91,.114,0],cloth(.91*s,j*tau/n),cloth(.91*s,(j+1)*tau/n))
 if(bound){
  cord(g)
  for(const x of ties){
   for(const pass of sides){const path=[];for(let j=0;j<n;j++){let a=tau*j/n;path.push(cloth(x+pass*.005+.003*sin(2*a),a,.005))}g.tube(path,.005,6,true)}
   const a=.21*sin(14*x);g.sphere(cloth(x,a,.012),[.018,.012,.014],8)
   for(const s of sides){const path=[];for(let j=0;j<8;j++)path.push(cloth(x+s*j*.009,a+j*.056+.061*s*sin(j),.008));g.tube(path,.0046,5)}
  }
 }else{
  // double madder stripe woven along the loose sheet
  g.color(.51,.11,31)
  for(const s of sides)for(const k of [1.35,1.52])g.parametric((u,v)=>cloth(u*1.75-.875,s*(k+v*.056+.08*sin(9*u)),.004),84,2)
 }
}
function bier(g){
 for(let i=-3;i<=3;i++){oak(g,.84+.043*cos(i*7));beam(g,0,-.016,i*.096,1.966-.012*sin(4*i),.032,.093)}
 for(const s of sides){
  oak(g);const z=s*.261
  beam(g,0,-.075,z,2.04,.086,.074,.01)
  beam(g,.0,-.41,z,1.65,.051,.043)
  for(const t of sides){
   oak(g,.82);rod(g,[t, -.075,z],[1.305*t,-.075,z],.034,.026)
   beam(g,.784*t,-.332,z,.085,.456,.079,.007)
   if(s>0)beam(g,0.784*t,-.161,0,.066,.066,.594)
   iron(g);beam(g,.784*t,-.503,z,.089,.041,.083)
   rod(g,[.784*t,-.075,z],[.784*t,-.075,s*.308],.015)
   rod(g,[1.02*t,-.075,z],[1.058*t,-.075,z],.036)
   cord(g);for(let j=0;j<4;j++)g.torus([t*(1.253+j*.011),-.075,z],[1,0,0],.027,.0055,10)
  }
 }
}
function dig(g,pick){
 oak(g);g.lathe([[0,0],[.015,0],[.023,-.009],[.024,-.036],[.019,-.063],[.017,-.26],[.021,-.67],[.024,-.82],[.022,pick?-1.08:-.92],[0,pick?-1.08:-.92]],16)
 cord(g);for(let i=0;i<8;i++)g.torus([0,-.064-i*.008,0],[0,1,0],.019,.0036,12)
 iron(g);rod(g,[0,-.757,0],[0,-.79,0],.026)
 if(pick){
  rod(g,[0,-.957,0],[0,-1.069,0],.041,.037)
  g.smooth(.55);for(const s of sides){
   const p=(u,v)=>{let a=tau*v+PI/4;return [s*u*(s<0?.21:.243),-1.012+.078*u*u+cos(a)*(.043-.04*u),sin(a)*(s<0?.04+.038*u:.04-.038*u)]}
   g.parametric(p,9,4);g.quad(p(1,0),p(1,.25),p(1,.5),p(1,.75))
  }
 }else{
  rod(g,[0,-.774,0],[0,-.954,0],.024,.032)
  // shallow dished spade, burnished edge
  const point=(u,v,s)=>{const a=u*2-1;return [a*(.103+.012*sin(v*3)), -.861-v*(.239-.072*a**4),.012+.034*a*a+.039*v*v+s*(.007-.006*v)]}
  for(const s of sides){iron(g);g.parametric((u,v)=>point(u,v*.93,s),14,6);solid(g,.56,.018,69,.75);g.parametric((u,v)=>point(u,.93+.07*v,s),14,1)}
  iron(g);for(const t of [0,1]){g.parametric((u,v)=>point(t,u,v*2-1),8,1);g.parametric((u,v)=>point(u,t,v*2-1),14,1)}
  for(const s of sides)beam(g,s*.065,-.864,.029,.086,.016,.047)
  rod(g,[0,-.822,-.029],[0,-.822,.029],.008)
 }
}
function bench(g){
 for(const s of sides){
  oak(g,.81);beam(g,0,.596,s*.741,.832,.112,.111)
  for(const t of sides){beam(g,t*.322,.326,s*.741,.101,.652,.104,.009);if(s>0)beam(g,t*.322,.208,0,.05,.08,1.63)}
 }
 for(let i=-2;i<=2;i++){oak(g,.93-.04*sin(8*i));beam(g,i*.164,.693,0,.16,.082,1.87-.02*cos(i*3),.006)}
 for(const s of sides){
  oak(g,.74);beam(g,s*.18,.866,.252,.081,.265,.148);beam(g,s*.18,.778,.252,.116,.088,.729)
  iron(g);beam(g,s*.18,.996,.252,.09,.055,.154)
 }
 smallTools(g)
}
function wheel(g){stone(g,.76);g.cylinder([-.09,1,.252],[.09,1,.252],.248,.248,44)
 iron(g);rod(g,[-.253,1,.252],[.283,1,.252],.032)
 for(const s of sides)rod(g,[s*.089,1,.252],[s*.105,1,.252],.084,.074)
 beam(g,.277,.914,.252,.033,.201,.033);rod(g,[.27,.828,.252],[.414,.828,.252],.013)
 oak(g);rod(g,[.305,.828,.252],[.415,.828,.252],.022,.019)
}
function smallTools(g){stone(g,.55);beam(g,-.144,.76,-.544,.117,.052,.331,.01)
 for(let i=0;i<3;i++){
  g.save();g.translate(.043+.102*i,.757,-.532);g.rotate(0,i*.18-.16,0);iron(g);rod(g,[0,0,-.2],[0,0,.056],.008,.011);beam(g,0,0,-.18,.036,.011,.086)
  oak(g,.73+.077*i);rod(g,[0,0,.041],[0,0,.194],.016,.023);brass(g);rod(g,[0,0,.036],[0,0,.062],.017);g.restore()
 }
}
function cross(g){
 oak(g,.72);beam(g,0,.36,0,.079,.72,.064,.005);oak(g,.89);beam(g,.003,.506,.038,.424,.076,.043)
 iron(g);for(const t of sides)rod(g,[.011*t,.51+.012*t,.055],[.011*t,.51+.012*t,.067],.008,.006)
 cord(g);for(let i=0;i<3;i++)for(const s of sides)g.tube([[-.049,.456,-.021],[-.05,.457,.058],[.045,.552,.062],[.047,.556,-.017]].map(([x,y,z])=>[x*s,y+.006*(i-1),z]),.0037,6)
}
function ossuary(g){
 stone(g,.65);beam(g,0,.072,0,1,.144,1.45,.019)
 for(const s of sides){
  stone(g);beam(g,.41*s,.36,0,.111,.45,1.36,.012);beam(g,0,.36,.623*s,.72,.45,.109,.012)
  stone(g,.94);beam(g,.417*s,.607,0,.162,.088,1.45,.015);beam(g,0,.607,.643*s,.683,.088,.161,.015)
  for(const t of sides){stone(g,.75);beam(g,.414*s,.352,.619*t,.147,.453,.147,.012)}
  stone(g,.97);beam(g,.472*s,.363,0,.032,.307,.054);beam(g,.472*s,.409,0,.032,.052,.216)
 }
 solid(g,.24,.031,48);beam(g,0,.23,0,.721,.193,1.16)
 for(let i=0;i<16;i++){
  g.save();g.translate((i%4-1.5)*.156,.413+.031*sin(i*7), (Math.floor(i/4)-1.5)*.264);g.rotate(.36*sin(i),i*17,.6*cos(i*3));
  stone(g,.93);g.sphere([0,0,0],[.082,.091,.099],12);beam(g,0,-.04,.076,.091,.065,.059,.015)
  for(const s of sides){solid(g,.23,.038,57);g.sphere([s*.034,-.013,.087],[.023,.023,.012],8)}
  stone(g);rod(g,[-.158,.073,.077],[.125,.06,.149],.014);for(const s of sides)g.sphere([s*.142-.016,.066,.114+s*.036],.024,7);g.restore()
 }
 iron(g);for(let i=-5;i<=5;i++)beam(g,0,.593,i*.105,.716,.023,.021)
 for(const s of sides){beam(g,.261*s,.616,0,.039,.026,1.194);for(let j=-2;j<=2;j++)rod(g,[.261*s,.627,j*.21],[.261*s,.637,j*.21],.009)}
}
function pot(g){
 brass(g);g.lathe([[0,0],[.057,0],[.062,.007],[.052,.016],[.081,.042],[.086,.069],[.071,.101],[.062,.108],[.073,.114],[.073,.12],[.066,.123],[.061,.117],[.055,.104],[.066,.083],[0,.082]],28)
 for(const s of sides)g.torus([0,.085,s*.089],[1,0,0],.025,.005,16)
 solid(g,.38,.068,63);rod(g,[0,.082,0],[0,.108,0],.056)
 for(let j=0;j<12;j++){
  g.save();g.rotate(0,j*2.4,0);g.translate(.022,.101,0);g.rotate(0,0,.42*sin(j*4)-.64);solid(g,.49+.07*cos(j),.075,119);rod(g,[0,0,0],[0,.064,0],.0014)
  for(let i=1;i<=4;i++)for(const s of sides){let y=.012*i;g.quad([0,y,0],[.006,y+.012,s*.013],[0,y+.024,s*.02],[-.004,y+.012,s*.013])}
  if(j%3===0){solid(g,.57,.1,307);g.sphere([0,.065,0],[.006,.014,.006],7)}g.restore()
 }
}
function dirt(g){g.surface('relicSoil',.95);g.color(.94,.04,65);g.smooth(.62);g.parametric((u,v)=>{let a=u*tau,b=v*PI,r=.444+.036*sin(a*7+b*3)+.023*cos(13*a-12*b)+.026*sin(6*b+a*4);return [r*cos(a)*sin(b),.326*cos(b)+.031*sin(9*b+5*a)*sin(b),r*sin(a)*sin(b)]},23,14)}
export function mesh(m,lod,thing){const k=thing.relics.kind;build(m,g=>{
 if(k===1||k===2)burial(g,k===1,lod>2)
 if(k===3)bier(g)
 if(k===4||k===7)dig(g,k===7)
 if(k===5)bench(g)
 if(k===11){g.translate(0,-1,-.252);wheel(g)}
 if(k===6)cross(g)
 if(k===8)ossuary(g)
 if(k===9)pot(g)
 if(k===10)dirt(g)
},surfaces,undefined,lod)}
