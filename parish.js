import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const surfaces={
 sillar:'cdn/texture-medieval-castilian-church-honey-ocher-limestone-blocks-uneven-ashlar-weathered-mortar-dark-crevices.png.pbr.json',
 talla:'cdn/texture-worn-pale-golden-limestone-chisel-marks-weather-stained-black-lichen.png.pbr.json',
 tabla:'cdn/texture-dark-weathered-chestnut-oak-wood-vertical-grain.png.pbr.json',
 teja:'cdn/texture-old-vermillion-red-terracotta-spanish-barrel-roof-tiles.png.pbr.json'
}
export const shader=material(surfaces)
export const schema='u8'
export const bounds=[26,24,25]
export function mesh(m,lod,t){
 const kind=t.parish
 build(m,g=>{
 const pi=Math.PI,cos=Math.cos,sin=Math.sin
 function paint(l,c=0,h=0,mat=null,r=1,metal=0){g.color(l,c,h);g.surface(mat,r);g.metalness(metal);g.roughness(metal?.36:.8);g.emissive(null)}
 const rock=(l=.97)=>paint(l,.022,79,'talla',1.5), wall=()=>paint(.98,.019,75,'sillar',3.2), oak=(l=.95)=>paint(l,.03,48,'tabla',2), iron=()=>paint(.3,.024,51,null,1,.65), bronze=()=>paint(.59,.085,74,null,1,.7)
 function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)}
 function slab(points,z,d,b=0,holes=[]){g.save();g.translate(0,0,z);g.extrude(points,d,b,holes);g.restore()}
 function arc(x,y,r,n=24,a=0,b=pi){return Array.from({length:n+1},(_,i)=>[x+r*cos(a+(b-a)*i/n),y+r*sin(a+(b-a)*i/n)])}
 function arch(x,y,z,r,w,d,n=18){slab([...arc(x,y,r+w,n),...arc(x,y,r,n).reverse()],z,d,.009)}
 function ring(x,y,z,r,w,n=24){g.tube(arc(x,y,r,n,0,2*pi).slice(0,-1).map(p=>[...p,z]),w,7,true)}
 function rod(a,b,r,s=r,n=10){g.cylinder(a,b,r,s,n)}
 function cross(x,y,z,s){box(x,y,z,.105*s,s,.1*s,.009);box(x,y+s*.625,z,.68*s,.1*s,.116*s,.009);for(let i of [-1,0,1])box(x+i*.32*s,y+(i?.59:.91)*s,z,.16*s,.16*s,.125*s,.017)}
 function tile(w,h,z,d,tilt){g.save();g.translate(0,h,z);g.rotate(tilt,0,0);paint(.91,.06,37,'teja',1.55);box(0,0,0,w,.115,d,.018);let count=Math.ceil(w/.22);for(let i=0;i<count;i++){paint(.43+.11*(i*17%7)/7,.11,35);let x=(i+.5-count/2)*w/count;rod([x,.095,-d/2],[x,.095,d/2+.035],.068,.079,7)}g.restore()}
 function pier(x,h,w,z){rock(.85);box(x,-.12,z,w,h+.12,w,.028);rock();box(x,h-.17,z,w+.08,.13,w+.08,.02);box(x,h-.05,z,w+.18,.16,w+.18,.03);box(x,0,z,w+.12,.42,w+.12,.04)}
 function memorial(x){rock(.71);box(x,.32,.013,1.14,1.12,.105,.03);arch(x,1.42,-.04,.31,.26,.13,10);rock();for(let s of [-1,1])box(x+s*.505,.35,.1,.135,1.12,.17,.014);arch(x,1.42,.07,.433,.145,.125,12);box(x,.26,.105,1.29,.18,.29,.03);paint(.33,.03,69,'talla');slab([[x+.43,.44],...arc(x,1.41,.43,12),[x-.43,.44]],.078,.02);rock(.96);cross(x,.93,.11,.76);for(let j=0;j<3;j++)for(let i=-4;i<=4;i++)box(x+i*.066,.59+j*.09,.11,.022+(i*j%3)*.005,.05,.024)}
 function fence(x,w,n){g.save();g.translate(x,0,0);wall();box(0,-.2,-.27,w,2.31,.532);rock(.79);box(0,.015,-.22,w-.08,.23,.61,.018);rock();box(0,2.03,-.27,w-.08,.15,.7,.02);tile(w,2.19,-.27,.84,.13);for(let i=0;i<=n;i++){let a=w*(i/n-.5);pier(a,2.36,.65,-.215);if(i<n&&i%2===0)memorial(a+w/n*.5)}g.restore()}
 if(kind){
 if(kind===4){
  fence(-6,7,2);fence(6,7,2)
  for(let s of [-1,1]){pier(s*2.45,3,.78,-.2);rock();box(s*2.45,3,-.2,.93,.17,.93,.03);iron();cross(s*2.45,3.17,-.2,.76)}
  oak();box(0,2.88,-.2,5.1,.26,.43,.02);tile(5.9,3.18,-.2,1.13,.17);bronze();cross(0,3.28,-.2,1.19)
 }else if(kind===5){
  wall();box(0,-.13,0,1,.97,.34);rock();box(0,.84,0,.99,.116,.45,.018);box(0,.05,0,.996,.14,.4,.01)
 }else if(kind===6){
  rock();box(0,0,0,1.04,.19,1.04,.033);box(0,.18,0,.78,.22,.78,.025);box(0,.4,0,.51,1.04,.51,.03);box(0,1.42,0,.69,.15,.69,.022);cross(0,1.56,0,2.1);ring(0,2.87,0,.45,.052);bronze();rod([0,2.87,-.15],[0,2.87,.15],.14,.14,16)
 }else if(kind===7){
  rock(.79);box(0,0,0,1.06,.23,.48,.037);rock();box(0,.19,0,.68,.67,.26,.046);rod([0,.84,-.13],[0,.84,.13],.34,.34,20);iron();cross(0,.55,.155,.52)
 }else if(kind===8){
  rock();box(0,-.06,0,1,.21,.23,.024)
  for(let i=0;i<10;i++){let x=.088*i-.41,y=.28+.12*sin(i*4);paint(.4,.079,125);rod([x,.12,0],[x,y,.08],.016,.01,5);for(let s of [-1,1])g.sphere([x+.04*s,.22,s*.073],[.059,.062,.105],6);paint(i%3?.79:.63,.131,i%3?82:27);for(let j=0;j<5;j++)g.sphere([x+.031*cos(j*1.26),y+.013,.08+.031*sin(j*1.26)],.025,5)}
 }else if(kind===1)fence(0,19,5)
 else if(kind===3){for(let s of [-1,1])fence(8*s,6,2)}
 else {
 for(let s of [-1,1]){fence(s*6.18,9.64,3);oak();box(s*1.056,0,.032,.204,2.56,.269,.02);rod([s*1.08,1.84,0],[s*.36,2.55,0],.109,.109,6)}
 oak();box(0,2.34,0,3.28,.24,1.44,.03);tile(3.68,2.75,.5,1.28,.42);tile(3.68,2.75,-.5,1.28,-.42);iron();cross(0,3,0,.87)
 }return}
 // P12. Follow the beds of the pier blocks and the radial cuts of the arch.
 // Each pass runs from inside the joint out to the chamfer, with one edge
 // struck back by the trowel. At the ends it recedes into the original bed.
 function limeBed(id,length,at,halfGap,bevel,face,fresh){
  const n=Math.ceil(length/.034),seed=id*17.23,fall=fresh?.004:.011
  let prev
  for(let i=0;i<=n;i++){
   const t=i/n,u=length*t,a=seed+u*31,b=seed*3+u*77
   const end=Math.min(1,Math.min(t,1-t)*n),joint=halfGap(u)
   const depth=(bevel-fall+.0014*sin(a)+.0009*cos(b))*end
   const width=joint+Math.max(0,depth),z=face-bevel+depth
   const lip=(.31+.12*cos(a))*width,skew=.0014*sin(b)
   const row=[at(u,-joint-.002,face-bevel-.008),at(u,-width-.001,z),
    at(u,-lip+skew,z+.0016+.0009*sin(b)),at(u,lip+skew,z+.0007*cos(a)),
    at(u,width+.001,z),at(u,joint+.002,face-bevel-.008)]
   if(prev)for(let k=0;k<5;k++){
    const l=(fresh?1.13:.73)+.027*sin(seed)+.022*cos(b)-(k===2?.015:k===1?.056:.113)
    paint(l,fresh?.013:.032,fresh?92:71,'talla',.34)
    g.quad(prev[k],prev[k+1],row[k+1],row[k])
   }
   prev=row
  }
 }
 // Nave and capillas. Portal cut into the front course.
 wall();box(0,-.25,-5.46,10,5.09,9.84);box(0,4.81,-5.5,5.72,1.87,9.8)
 slab([[-5,-.19],[-1.18,-.19],...arc(0,2.5,1.18,26).reverse(),[1.18,-.19],[5,-.19],[5,4.84],[2.86,4.84],[2.86,6.7],[-2.86,6.7],[-2.86,4.84],[-5,4.84]],-.6,.6)
 for(let s of [-1,1]){
 g.save();g.translate(3.98*s,5.29,-5);g.rotate(0,0,-.43*s);paint(.94,.05,32,'teja',1.55);box(0,0,0,3,.18,10.8);for(let j=0;j<43;j++){paint(.48+.045*cos(j*33),.106,36);rod([-1.47,.16,.39-j*.25],[1.47,.16,.39-j*.25],.084,.084,7)}g.restore()
 rock(.8);box(3.5*s,0,.06,3,.43,.27,.03);rock();box(3.94*s,4.72,.05,2.32,.21,.31,.035)
 pier(4.68*s,4.91,.71,.15);pier(2.68*s,6.59,.62,.16)
 for(let j=0;j<9;j++){rock(.79+.18*((j*3)%7)/7);box(s*2.68,.47+j*.645,.43,.635,.636,.18,.018)}
 // 645 mm pitch minus 636 mm stone. Leave the high work weathered.
 for(let j=1;j<=8;j++){
  const y=.47+j*.645-.0045,fresh=s>0?j<4:j===2
  limeBed(j+10*s,.599,(u,v,z)=>[s*2.68+u-.2995,y+v,z],()=>.0045,.018,.52,fresh)
 }
 // narrow lights in side aisles
 let x=s*3.66;paint(.23,.03,55);slab([[x+.31,2],...arc(x,3.65,.31,12),[x-.31,2]],0,.03);rock();arch(x,3.65,.015,.31,.15,.135);box(x,1.94,.1,1,.14,.28,.02);for(let a of [-1,1])box(x+.38*a,2,.09,.15,1.67,.13,.01);box(x,2,.08,.07,1.94,.09)
 }
 // barrel tile hood and espadaña
 tile(6.19,6.8,-.35,1.52,.24)
 wall();slab([[-1.56,6.74],[1.56,6.74],[1.56,8.98],[0,9.99],[-1.56,8.98]],-1.22,1.22,.02,[[[.89,7.03],...arc(0,8.24,.89),[-.89,7.03]]]);rock();arch(0,8.24,-.06,.89,.26,.25)
 for(let s of [-1,1]){box(s*1.22,6.94,.055,.66,1.3,.19,.02);box(s*1.25,8.14,-.54,.83,.15,1.52,.018);slab([[0,9.9],[s*1.76,8.79],[s*1.76,9.05],[0,10.23]],-1.36,1.51,.017);box(1.48*s,8.93,-.52,.33,.5,.42,.03);rod([s*1.48,9.4,-.52],[s*1.48,9.98,-.52],.21,.025,8)}
 iron();cross(0,10,-.45,1.57);oak();box(0,8.4,-.45,2.01,.21,.32,.025);box(0,8.59,-.45,.85,.22,.32,.03)
 bronze();g.save();g.translate(0,7.32,-.45);g.lathe([[.49,.14],[.65,.05],[.66,.11],[.56,.22],[.47,.39],[.39,.86],[.33,.95],[.13,1.02],[.12,1.14],[0,1.14]],28);rod([0,-.02,0],[0,.76,0],.045);g.sphere([0,.03,0],.117,10);for(let y of [.19,.26,.76,.82])g.torus([0,y,0],[0,1,0],y>.5?.405:.68-y*.56,.022,24);g.restore()
 // voussoirs, jamb shafts, door
 for(let i=0;i<4;i++){
  rock(.82+i*.04);box(0,i*.135,.61-i*.165,5.18-i*.31,.14,2.52-i*.33,.027)
  // P10. Cushions in the sheltered angle at the next riser, then around
  // the feet of the jambs. Keep the two door leaves' approach worn bare.
  const y=.14+i*.135,lip=1.87-i*.33,half=2.59-i*.155
  for(const s of [-1,1]){
   const seam=i===3?.63:lip-.33,stop=i===3?half-.05:half-.185
   const start=[1.78,1.57,1.39,1.23][i]+(s===1?.085:0)
   const n=5+i
   for(let j=0;j<n;j++){
    const a=5*i+j*2.3+s*1.72,u=(j+.5)/n
    const x=s*(start+u*(stop-start)+.014*sin(a*7)),z=seam+.027+.019*sin(a)
    const r=(stop-start)/n*(.52+.62*u+.19*cos(3*a)),d=(.059+.006*i+.031*cos(a))*(.44+.68*u)
    const h=.005+.008*u+.003*sin(2*a)
    // Irregular pad buried at the roots, low velvet rim with ochre tips.
    const root=[],rim=[]
    for(let l=0;l<9;l++){
     const b=2*pi*l/9,f=.86+.32*sin(a*13+l*4),dx=r*cos(b)*f,dz=d*sin(b)*f
     root.push([x+dx,y-.003,z+dz]);rim.push([x+.66*dx,y+h*(.62+.36*sin(a+l*7)),z+.71*dz])
    }
    const crown=[x,y+h*1.23,z]
    for(let l=0;l<9;l++){
     const q=(l+1)%9
     paint(.34+.039*sin(a+l*6),.068,132);g.quad(root[l],root[q],rim[q],rim[l])
     paint(.426+.045*sin(a*7)+.035*cos(l*3),.094,131+9*cos(a));g.tri(rim[l],rim[q],crown)
    }
    if(lod<=1)for(let l=0;l<10;l++){
     const b=a+l*2.4,p=x+.74*r*cos(b),q=z+.91*d*sin(b)+.009
     paint(.443+.065*sin(a+l),.093,120+13*sin(l));g.tri([p-.009,y-.002,q],[p+.008,y-.002,q+.008],[p+.009*cos(b),y+h+.009*sin(7*b),q+.017*sin(b)])
    }
   }
  }
 }
 for(let j=0;j<3;j++){
 let r=1.18+j*.226,z=-.51+j*.27;rock(.83+j*.065);arch(0,2.5,z,r,.23,.42,30);g.tube(arc(0,2.5,r+.095,32).map(p=>[...p,z+.42]),.091,9)
 for(let s of [-1,1]){let x=s*(r+.105);box(x,.51,z+.17,.23,2,.41);rod([x,.65,z+.42],[x,2.32,z+.42],.111,.111,14);for(let y of [.65,2.33]){rod([x,y-.1,z+.42],[x,y+.09,z+.42],y>1?.112:.163,y>1?.163:.112);box(x,y+(y>1?.06:-.15),z+.4,.34,.11,.33,.013)}}}
 for(let i=0;i<21;i++){let a=i*pi/21+.002,b=(i+1)*pi/21-.002;rock(.85+.13*sin(i*4));slab([...arc(0,2.5,2.035,2,a,b),...arc(0,2.5,1.84,2,a,b).reverse()],-.03,.56,.012)}
 // Keep the width angular like the original .002 radian cut on each side.
 for(let i=1;i<21;i++){
  const a=i*pi/21,c=cos(a),s=sin(a),r=1.852
  limeBed(30+i,.171,(u,v,z)=>[(r+u)*c-v*s,2.5+(r+u)*s+v*c,z],u=>(r+u)*Math.tan(.002),.012,.53,i<=4||i===17)
 }
 for(let i=0;i<21;i++){let a=(i+.5)*pi/21;rock(.96);let x=1.935*cos(a),y=2.5+1.935*sin(a);rod([x,y,.53],[x,y,.61],.077,.035,8)}
 for(let i=-7;i<7;i++){let x=(i+.5)*.169,h=2.06+Math.sqrt(1.49-x*x);oak(.85+.13*sin(i*7));box(x,.52,-.48,.168,h,.139,.006)}
 for(let s of [-1,1]){iron();box(.045*s,.54,-.39,.07,3.11,.04,.008);for(let j=0;j<4;j++){let y=.84+j*.65;iron();box(s*.66,y,-.382,j===3?.76:1,.075,.052,.007);for(let dir of [-1,1])g.tube(arc(.452*s,y+dir*.119,.119,13,-dir*pi/2,-dir*pi/2-dir*s*4.85).map(p=>[...p,-.362]),.024,6);for(let k=0;k<5;k++){bronze();rod([s*(.22+k*.19),y+.04,-.36],[s*(.22+k*.19),y+.04,-.332],.031,.016,7)}}bronze();rod([.21*s,1.84,-.395],[.21*s,1.84,-.3],.093,.051);ring(.21*s,1.735,-.288,.115,.022,16)
 // wrought lantern
 let x=2.21*s;iron();box(x,1.37,.12,.17,.68,.25,.018);rod([x,1.4,.17],[x,1.81,.81],.06);rod([x,1.69,.81],[x,1.88,.81],.067,.205,8);rod([x,2.23,.81],[x,2.45,.81],.246,.048,8);for(let i=0;i<6;i++){let a=x+.16*cos(i*pi/3),z=.81+.16*sin(i*pi/3);rod([a,1.85,z],[a,2.24,z],.014,.014,6)}paint(.98,.12,84);g.emissive(.9,.18,68,6);rod([x,1.87,.81],[x,2.23,.81],.142,.14,8)}
 // rose
 paint(.21);rod([0,5.51,0],[0,5.51,.067],1,1,40);rock();ring(0,5.51,.13,1.01,.137,42);ring(0,5.51,.08,1.18,.062,42)
 for(let i=0;i<10;i++){let a=i*pi/5,x=.621*cos(a),y=5.51+.621*sin(a);rock();ring(x,y,.145,.231,.05,14);rod([x,y,.10],[x,y,.135],.19,.19,16);paint(.85,.12,55);g.emissive(.77,.18,i%2?40:73,2.5);rod([x,y,.13],[x,y,.14],.168,.168,16)}
 rod([0,5.51,.1],[0,5.51,.13],.31,.31,22);rock();ring(0,5.51,.18,.326,.054);iron();cross(0,5.23,.175,.54)
 },surfaces)
}
