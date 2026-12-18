import {build,material} from 'lib/mesh'
import {surfaces as church} from './parish.js'
import {surfaces as tools} from './relics.js'
export {attributes} from 'lib/mesh'
export const surfaces={ashlar:church.sillar, lime:church.talla, tile:church.teja, oak:tools.relicOak, linen:tools.relicFlax}
export const shader=material(surfaces)
export const schema='bool'
export const bounds=[6,10,5]
export function mesh(m){build(m,g=>{
 const {sin,cos,PI}=Math,S=[-1,1]
 function paint(s,l,c=.02,h=65,r=1){g.surface(s,r);g.color(l,c,h);g.emissive(null)}
 const oak=(l=.72)=>paint('oak',l,.034,52,.87),lime=(l=.97)=>paint('lime',l,.023,82,2),wall=()=>paint('ashlar',.89,.02,60,2.42),iron=()=>paint(null,.26),clay=(l=.52)=>paint('lime',l,.094,38,.44)
 function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)}
 function rod(a,b,r,t=r,n=9){g.cylinder(a,b,r,t,n)}
 // Footings, red earthen pavers and whitewashed upper walls
 wall();box(0,-.19,0,6,.196,5)
 for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++){
 // Recess mortar joints below the walking face. Narrow dressed edges
 // catch the fire without long, ruler-straight alternating white seams.
 paint('lime',.62+.06*sin(31*i+j*11),.081,49,1.1);box(i*.457,.003,j*.45,.452,.049,.445,.003)}
 for(let s of S){
 wall();box(2.78*s,0,0,.44,.63,4.94,.014)
 lime();box(2.78*s,.63,0,.41,2.03,4.92,.01)
 g.save();g.translate(2.78*s,0,0);g.rotate(0,PI/2,0);g.extrude([[-2.45,2.6],[2.45,2.6],[0,3.82]],.4);g.restore()
 wall();box(s*1.95,0,-2.29,1.94,.63,.396,.014)
 // small barred lights with timber shutters
 for(let y of [.63,1.96]){lime();box(s*1.95,y,-2.29,1.98,y<1?.52:.67,.35,.008)}
 for(let k of S){lime();box(s*1.95+k*.6875,1.15,-2.29,.605,.81,.35);oak();box(s*1.95,1.506+k*.447,-2.29,.96,.092,.42,.012)}
 iron();for(let k=-1;k<=1;k++)rod([s*1.95+k*.16,1.12,-2.31],[s*1.95+k*.16,1.94,-2.31],.017)
 oak(.72);for(let k of S)box(s*1.95+k*.411,1.105,-2.107,.054,.89,.088,.006)
 for(let y of [1.085,1.965])box(s*1.95,y,-2.1,.924,.048,.137,.005)
 oak(.64);box(s*1.06,.303,-2.29,.22,1.887,.414,.015);lime(.79);box(s*1.09,0,-2.29,.32,.32,.456,.018)
 // pitched roof, open rafters and curved crests
 g.save();g.translate(0,3.1,1.21*s);g.rotate(.46*s,0,0)
 oak(.61);box(0,0,0,6,.11,2.75,.009);paint('tile',.92,.043,37,1.45);box(0,.108,0,6,.085,2.69)
 for(let i=-15;i<=15;i++){clay(.53+.045*sin(i*52));rod([i*.192,.18,-1.33*s],[i*.192,.18,1.30*s],.067,.081,8)}
 oak();for(let i=-3;i<=3;i++)box(i*.81,-.145,0,.116,.155,2.55,.009);g.restore()
 }
 clay(.47);rod([-3,3.97,0],[3,3.97,0],.135,.135,14)
 wall();box(0,0,2.29,5.2,.63,.42);lime();box(0,.63,2.29,5.2,2,.37)
 oak(.65);box(0,2.17,-2.29,2.65,.25,.419,.018);lime();box(0,2.42,-2.29,1.94,.21,.34)
 for(let s of S){oak();box(0,2.44,s*2.09,5.22,.17,.18,.009);box(s*1.62,2.59,0,.18,.19,4.29,.01)}
 // Rebated stops behind the outward swing. Leave the inner battens
 // clear (back face z=13.075) and overlap both jambs and the lintel.
 oak(.62)
 for(const side of S){
  box(.939*side,.052,-2.326,.123,2.066,.153,.006)
  // Rebated oak returns meet the closed leaf behind its edges.
  box(.936*side,.048,-2.457,.114,2.112,.114,.003)
 }
 box(0,2.095,-2.457,1.976,.117,.114,.003)
 box(0,2.118,-2.326,1.994,.094,.153,.006)
 wall();box(0,.044,-2.287,1.86,.058,.38,.008)
 // Bed, turned posts and piled linen
 g.save();g.translate(-1.95,0,1)
 for(let s of S){oak();box(.47*s,.29,0,.089,.19,2,.011);box(0,.3,s*.97,1,.2,.075,.01)
 for(let k of S){let x=k*.478,z=s*.98,y=s>0?.96:.68;box(x,.04,z,.108,y,.108,.013);rod([x,y,z],[x,y+.12,z],.068,.035);g.sphere([x,y+.136,z],.061,10)}}
 oak(.83);box(0,.48,.984,.95,.423,.067,.016);box(0,.88,.984,.99,.069,.096,.015)
 paint('linen',.96,.022,83,.32);box(0,.437,0,.927,.133,1.89,.058);g.sphere([0,.66,.715],[.433,.113,.244],20)
 // Draped madder wool with woven stepped bands
 function blanket(u,v){let a=u*2-1,q=Math.abs(a),z=-.97+v*1.43+.027*cos(u*14);return [.535*Math.sin(a*1.57),.666-.298*q**7+.012*cos(30*u+v*4)+.023*sin(3*u+v*15)+.024*cos(v*26+u*17)*q,z]}
 paint('linen',.51,.138,25,.26);g.parametric(blanket,32,20)
 for(let i of [.09,.13,.216,.26,.915,.957]){paint('linen',.91,.074,81,.2);g.parametric((u,v)=>{let p=blanket(u,i+v*.018);p[0]*=1.007;p[1]+=.006;return p},32,2)}
 g.restore()
 // Soot-black throat, hood and chimney above
 g.save();g.translate(1.5,0,1.75)
 lime(.6);box(0,.04,-.078,1.71,.146,1.1,.029);lime(.28);box(0,.18,.285,1.38,1,.115);box(0,.18,-.128,1.24,.025,.72)
 for(let s of S)for(let i=0;i<4;i++){lime(.74+.09*cos(i*4+s));box(s*.695,.183+i*.228,-.095,.26,.228,.86,.016)}
 oak(.7);box(0,1.09,-.102,1.79,.179,.923,.017);lime();box(0,1.26,-.11,1.845,.09,.97,.013)
 g.hull(S.flatMap(s=>S.flatMap(k=>[[s*.844,1.35,-.1+k*.427],[s*.32,2.28,k*.293]])))
 wall();box(0,2.26,0,.65,2.014,.59)
 // P11. A hollow fired-clay crown set into the lime curb. The inner lip
 // and wind-streaked shoulders retain old carbon even when the bed is cold.
 const course=(y,x,z,b)=>[[-x+b,y,-z],[x-b,y,-z],[x,y,-z+b],[x,y,z-b],[x-b,y,z],[-x+b,y,z],[-x,y,z-b],[-x,y,-z+b]]
 let prev=course(4.258,.321,.293,.026)
 for(const [y,x,z,b,l] of [[4.292,.389,.362,.032,.7],[4.358,.389,.362,.032,.81],[4.387,.37,.344,.03,.69],[4.394,.299,.27,.048,.52],[4.427,.281,.254,.045,.71],[4.587,.249,.224,.043,.65],[4.6,.27,.245,.043,.53],[4.654,.27,.245,.043,.56],[4.669,.255,.23,.039,.43],[4.668,.185,.16,.03,.32],[4.636,.174,.149,.03,.21],[4.274,.15,.128,.025,.12]]){
  const rim=course(y,x,z,b)
  if(y<4.39&&y>4.28)lime(l);else if(y>=4.58||y<4.28)paint('lime',l,.047,42,.52);else clay(l)
  for(let i=0;i<8;i++){let j=(i+1)%8;g.quad(prev[i],prev[j],rim[j],rim[i])}
  prev=rim
 }
 paint(null,.116);for(let i=1;i<7;i++)g.tri(prev[0],prev[i],prev[i+1])
 for(let side=0;side<4;side++){
  g.save();g.rotate(0,side*PI*.5,0)
  const z=side%2?.27:.245,w=side%2?.195:.218
  // Uneven deposits just over the rolled edge and runnels on its tapered neck.
  const streak=(i)=>.018+.014*sin(17*i+side)+.015*cos(i*7+side*3)
  for(let i=0;i<15;i++){
   const x=w*(i/7.5-1),X=x+w/7.5
   paint('lime',.285+.042*sin(i*.63+side),.019,50,.41)
   g.quad([x,4.655,z+.002],[X,4.655,z+.002],[X,4.644-streak(i+1),z+.002],[x,4.644-streak(i),z+.002])
   if((i+side)%3===0){let h=.043+.077*(.5+.5*cos(7*i+side));paint('lime',.409,.035,52,.43)
    g.tri([x,4.588,z-.018],[X,4.588,z-.018],[x+.012,4.588-h,z-.018+.20*h])}
  }
  g.restore()
 }
 g.restore()
 // Shoulder-high shelf, carved cross, clay candil
 oak();box(-.49,1.172,1.915,.89,.074,.392,.011)
 for(let s of S){let x=-.49+s*.293;box(x,.855,2.05,.076,.33,.083,.009);rod([x,.884,2.023],[x,1.17,1.784],.04)}
 oak(.61);box(-.49,1.7,2.061,.068,.61,.058,.009);box(-.49,2.07,2.06,.42,.07,.064,.008)
 g.save();g.translate(-.55,1.246,1.839);clay(.46);g.lathe([[0,0],[.083,0],[.124,.059],[.117,.082],[.065,.104],[.064,.124],[.047,.124],[.047,.098]],18);rod([0,.05,0],[0,.11,-.165],.064,.024);iron();rod([0,.1,-.154],[0,.14,-.165],.012);g.emissive(.89,.15,61,6);g.sphere([0,.177,-.165],[.019,.052,.019],10);g.restore()
 // Blacksmith's paired billet stops, with turned finials catching the fire.
 g.save();g.translate(1.5,0,1.75);iron();g.metalness(.78);g.roughness(.47)
 for(let s of S){let x=s*.299
  box(x,.206,-.168,.045,.043,.534,.006)
  for(let j of S)rod([x+.068*j,.207,-.422],[x,.302,-.42],.016)
  rod([x,.263,-.42],[x,.462,-.42],.018)
  for(let y of [.319,.432])g.cylinder([x,y,-.42],[x,y+.016,-.42],.028,.026,10)
  g.sphere([x,.482,-.42],[.038,.045,.038],12)
 }
 g.restore()
 // Oak cradle with splayed feet, mortised cross rails and proud pegs
 g.save();g.translate(.13,0,1.62);oak()
 for(let z of [-.241,.241]){
 box(0,.082,z,.733,.075,.106,.009)
 for(let side of [-1,1]){
 let x=.309*side;box(x,.023,z,.13,.046,.162,.008);box(x,.04,z,.071,.865,.085,.008)
 g.save();g.translate(x,.905,z);g.lathe([[.047,0],[.045,.027],[.034,.046],[.013,.065],[0,.066]],9);g.restore()
 for(let h of [.12,.762]){g.color(.46,.078,66);g.cylinder([x,h,z-.057],[x,h,z+.057],.015,.014,9);oak()}
 }}
 for(let side of [-1,1]){for(let h of [.18,.74])box(.31*side,h,0,.055,.063,.64,.006)}
 for(let i=-2;i<=2;i++)box(.114*i,.15,0,.101,.034,.633,.004)
 g.restore()
 // Water jug and wood stacked in the lee of the fireplace
 g.save();g.translate(-.54,.05,1.74);clay();g.lathe([[0,0],[.12,0],[.19,.17],[.194,.31],[.17,.38],[.084,.46],[.075,.56],[.092,.58],[.091,.602],[.067,.602],[.066,.51]],22);g.torus([.145,.43,0],[0,0,1],.104,.02,16);g.restore()
},surfaces)}
