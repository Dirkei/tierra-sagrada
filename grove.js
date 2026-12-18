import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const lods=[88]
export const schema={kind:'u8'}
export const surfaces={
 oak:'cdn/texture-weathered-split-hewn-old-oak-wood-grain-vertical-grey-brown.png.pbr.json',
 bark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json',
 stone:'cdn/texture-worn-rugged-grey-ochre-limestone-green-lichen.png.pbr.json',
 clay:'cdn/texture-aged-red-terracotta-clay-stained-ochre-moss.png.pbr.json',
 roof:'cdn/texture-old-spanish-curved-terracotta-roof-tiles.png.pbr.json',
 wall:'cdn/texture-crumbling-old-lime-whitewash-adobe-wall.png.pbr.json',
 soil:'cdn/texture-realistic-rustic-castilian-dark-chestnut-soil-clods-pebbles-sparse-straw.png.pbr.json',
 green:'cdn/texture-dark-olive-green-dense-cypress-foliage.png.pbr.json'}
export const shader=material(surfaces).replace('c.normal = worldNormal',`if(grove_kind(k)==5. && abs(rotation_x(k))+abs(rotation_z(k))>.00001){c.at=toWorld(select(v.at-vec3f(0.,.38,0.),vec3f(0.),v.at.y<.38),k)+vec3f(0.,.38,0.);}c.normal = worldNormal`)
export function mesh(m,lod,t){const k=t.grove.kind;build(m,g=>{
 let seed=712+k
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 function paint(name,l=1,s=1){g.surface(name,s);g.color(l)}
 function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function place(x,y,z,a=0,b=0,c=0){g.save();g.translate(x,y,z);g.rotate(a,b,c)}
 const end=()=>g.restore()
 if(k===1){ // roof: tied frames, thrust braces, capping tiles over continuous pan bed
 for(const x of [-10.29,-5.98]){
 const h=x<-8?3.73:2.66
 paint('oak',.85,1.4);box(x,h-.1,4.5,.16,.21,x<-8?5.98:7.98,.014)
 for(const z of (x<-8?[1.96,7.04]:[.74,8.22])){
 paint('stone');box(x,.12,z,x<-8?.32:.16,.3,.29,.044)
 paint('oak',.96,1.35);box(x,h/2,z,.158,h-.09,.188,.013)
 box(x,h-.263,z,.16,.14,.34,.012)
 place(x,h-.51,z+(z<4?.31:-.31),z<4?.77:-.77);box(0,0,0,.124,1,.136,.009);end()
 paint(null,.32);g.metalness(.75);box(x,.35,z,.17,.078,.2,.007);g.cylinder([x-.11,h-.258,z],[x+.11,h-.258,z],.025,.026,7);g.metalness(0)
 }}
 place(-8.13,3.195,4.5,0,0,-.243)
 for(let j=-4;j<=4;j++){paint('oak',.85+r()*.15);box(0,.078,j*.698,5.18,.16,.134,.01)}
 for(let j=-11;j<=11;j++){paint('oak',.73+r()*.27);box(j*.225,.18,0,.219,.052,6.02,.003)}
 paint('clay');box(0,.227,0,5.25,.052,6.09)
 for(let j=0;j<23;j++) for(let i=0;i<12;i++){
 paint('clay',.8+r()*.2,.7);let x=-2.61+i*.44,z=-2.94+j*.267,y=.24+r()*.009
 for(let a=0;a<5;a++){
 function p(v,u){return [x+u*.47,y+(.081+.029*u)*Math.sin(v*.628),z+(.084+.023*u)*Math.cos(v*.628)]}
 g.quad(p(a,0),p(a,1),p(a+1,1),p(a+1,0))
 if(i===11||j===0||j===22)g.tri(p(a,1),p(a+1,1),[x+.47,y,z])
 }}end()
 // plank backing and pegs
 for(let j=0;j<19;j++){paint('oak',.68+r()*.23,1.6);box(-10.43,1.7,2.15+j*.26,.071,3.48+r()*.18,.255,.006)}
 paint('oak');for(const y of [.45,1.64,2.93])box(-10.35,y,4.5,.11,.118,4.94,.01)
 for(let i=0;i<8;i++){const z=2.37+i*.6;g.cylinder([-10.36,1.63,z],[-10.085,1.7,z],.02,.03,8)}
 for(let i=0;i<5;i++){g.save();g.color(.46+i*.036,.071,73);g.surface(null);g.torus([-10.23+i*.021,1.41,3.57],[1,0,0],.242+i*.005,.016,20);end()}
 // split billets, pale cut ends and ringed earthen jar
 for(let j=0;j<5;j++)for(let i=0;i<7-j;i++){let z=4.34+(i+j*.49)*.16,y=.068+j*.14,x=-9.58+r()*.14;paint('bark');g.cylinder([-10.26,y,z],[x,y,z],.08,.081,7);paint('oak');g.cylinder([x,y,z],[x+.006,y,z],.079,.076,7)}
 place(-9.87,0,6.31);paint('clay');g.lathe([[.17,0],[.29,.3],[.308,.53],[.285,.66],[.14,.81],[.14,.86],[.17,.88],[.17,.9],[.126,.9],[.116,.8],[.24,.63],[.25,.36],[0,.1]],20);for(let y of [.54,.58,.62])g.torus([0,y,0],[0,1,0],.311-(y-.54)*.17,.008,20);end()
 for(let z of [2.405,6.595]){
 place(-8.45,2.44,z);paint(null,.29);g.metalness(.62);g.cylinder([0,.19,0],[0,.83,0],.009,.009,6);g.torus([0,.224,0],[1,0,0],.048,.008,12)
 g.lathe([[0,-.16],[.132,-.16],[.132,-.129],[.109,-.116],[.109,.107],[.148,.113],[.144,.13],[.066,.19],[.055,.219],[0,.22]],8)
 for(let j=0;j<8;j++){place(0,0,0,0,j*.785);box(.112,0,0,.014,.27,.014);end()}
 g.metalness(0);g.color(.95,.08,76);g.emissive(.86,.14,66,7);g.cylinder([0,-.124,0],[0,.11,0],.111,.111,8);end()
 }}else if(k<5){
 paint('soil');g.sphere([.8,-.048,0],[1.02,.147,.37],12)
 for(let i=0;i<14;i++){paint('stone',.72+r()*.24);let a=i*.449;g.sphere([.8+.96*Math.cos(a),.006,.338*Math.sin(a)],[.063+r()*.12,.045+r()*.055,.065+r()*.053],6)}
 place(0,0,0,-.11+r()*.23,.08,-.15+r()*.24)
 if(k===2||k===4){paint('oak',k===2?.92:.75,.88);box(0,.43,0,.068,1.07,.097,.007);box(.036,.704,0,.064,.081,.55,.006)
 paint(null,.36);g.cylinder([.075,.704,0],[-.046,.704,0],.016,.009,6)
 for(let a of [-.69,.69])for(let i=0;i<3;i++){place(.016,.694+i*.01,0,a);g.color(.53+i*.03,.06,70);g.torus([0,0,0],[0,1,0],.083,.005,10);end()}}
 else{paint('stone');g.rotate(0,1.57,0);g.extrude([[-.19,-.15],[-.201,.24],[-.115,.388],[.072,.423],[.159,.358],[.185,.21],[.162,-.15]],.132,.019)}end()
 }else if(k===5){ // old oak, articulated crooked scaffold and forked twigs
 paint('bark',.96,1.2);g.tube([[0,-.3,0],[0,.27,0],[-.16,1.36,.06],[.12,2.33,.08],[.02,2.94,.15]],[.77,.51,.391,.47,.31],14)
 for(let i=0;i<9;i++){place(0,0,0,0,i*2.4);g.tube([[0,1.54*r()+.43,0],[.38,.37,0],[.65,.095,.085],[1.29,-.09,0]],[.27,.21,.13,.023],7);end()}
 let prune=t.prune||0,skip=false
 function limb(start,a,b,len,w,n){let path=[start],p=start;for(let i=0;i<4;i++){let d=len*.25,h=d*Math.cos(b)*1.27;p=[p[0]+h*Math.cos(a),p[1]+d*Math.sin(b),p[2]+h*Math.sin(a)];path.push(p);a+=r()*.98-.49;b+=(r()-.46)*.77}
 if(!skip)g.tube(path,[w,w*.77,n?w*.45:.002],n>1?8:n?5:3)
 if(n){limb(p,a,b*.67+.47,len*.68,w*.52,n-1);limb(path[2],a+.95,b*.49+r(),len*.67,w*.5,n-1);if(n>1||r()<.44)limb(path[3],a-.94,b*.4+r(),len*.45,w*.39,n-1)}}
 for(let i=0;i<8;i++){skip=i<2*prune;limb([.05,2.29+i*.088,.09],i*2.4,i<4?.38:1.07,1.93+r()*.84,.21+r()*.06,3)}
 }else if(k===6){return
 }else{paint('wall',.92,3);box(0,1,0,6,8,5);g.extrude([[-3,5],[0,6.48],[3,5]],5)
 for(let i of [-1,1]){place(i*1.58,5.75,0,0,0,-i*.46);paint('roof',1,2);box(0,0,0,3.67,.15,5.49);end()}
 if(lod>1)return
 paint('wall',.8,2);box(1,6,1,.67,2.36,.64);paint('clay');box(1,7.14,1,.82,.138,.79);g.cylinder([1,7.14,1],[1,7.49,1],.28,.183,8)
 for(let z of [-2.51,2.51])for(let x of [-1.76,0,1.76]){paint(null,.21);box(x,3.87,z,.62,1.08,.08);paint('oak');box(x,3.31,z,.86,.093,.29);box(x,4.44,z,.78,.125,.13)}
 }
 },surfaces)}
