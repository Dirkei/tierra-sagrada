import {skin} from './anatomy.js'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const local=true
export const bounds=1.5
export const pointerEvents='none'
export const shader=material().replace('roughness, metalness, c.emissive','roughness, (19.+7.*powderLayer(c.thing,c.at)) / 255., c.emissive')
export function mesh(m,lod,t){const k=t.faunaSkin
 build(m,g=>{
 const rust=()=>g.color(.56,.092,60),cream=()=>g.color(.86,.035,84),umber=()=>g.color(.365,.049,59),black=()=>g.color(.17,.01,52)
 function oval(x,y,z,a,b,c,n=10){g.sphere([x,y,z],[a,b,c],n)}
 function eye(x,y,z,r){black();oval(x,y,z,r,r,r);cream();oval(x+r*.46*Math.sign(x),y+r*.46,z-r*.68,r*.21,r*.21,r*.21,6)}
 rust()
 if(k===1){
 // Uneven dorsal guard hairs over ochre flanks, white underparts and black flag.
 g.smooth(1.1)
 const rings=[[-.194,.006,.026,.036],[-.146,.078,.083,.021],[-.056,.092,.105,.001],[.028,.103,.125,0],[.122,.106,.123,-.004],[.176,.075,.086,-.019],[.203,.012,.023,-.024]]
 function v(i,j){let [z,x,y,h]=rings[i],a=j*Math.PI/10;return [x*Math.sin(a),h+y*Math.cos(a),z]}
 for(let i=0;i<6;i++)for(let j=0;j<20;j++){
 let s=Math.cos((j+.5)*Math.PI/10);if(s<-.58)cream();else g.color(.55-.081*s+.043*Math.sin(i*43+j*9),.085,64)
 g.quad(v(i,j),v(i,j+1),v(i+1,j+1),v(i+1,j))
 }
 cream();oval(0,-.025,.217,.035,.032,.056);black();oval(0,-.01,.225,.031,.023,.051)
 }else if(k===2){
 skin(g,[[-.129,-.021,.012,.01],[-.083,-.011,.051,.039],[-.035,.001,.069,.062],[.024,.003,.068,.079],[.075,-.022,.037,.051]],18,.016)
 cream();oval(0,-.044,-.079,.05,.027,.048);umber();oval(0,-.017,-.124,.016,.01,.008)
 for(let s of [-1,1]){
 cream();oval(.059*s,.01,-.034,.012,.026,.033);g.color(.68,.136,68);oval(.064*s,.012,-.037,.014,.016,.017);eye(.069*s,.012,-.043,.012)
 g.save();g.translate(s*.021,.045,.021);g.rotate(.42,0,-s*.21)
 rust();skin(g,[[0,0,.012,.009],[.074,0,.027,.014],[.145,0,.023,.011],[.187,0,.002,.001]],12,0,true);black();g.tri([-.021,.145,-.01],[.021,.145,-.01],[0,.187,-.002]);g.color(.695,.063,48);oval(0,.079,-.008,.02,.079,.011);g.restore()
 }
 }else if(k===3||k===4){
 let hind=k===3
 if(hind)oval(0,-.008,0,.056,.097,.093)
 g.cylinder([0,0,0],[0,hind?-.122:-.105,hind?.049:0],hind?.045:.028,.018,9)
 cream();oval(0,hind?-.13:-.104,hind?-.008:-.027,.023,.021,hind?.084:.049)
 }else if(k===5){
 skin(g,[[-.161,.041,.021,.026],[-.104,.018,.059,.069],[.023,.005,.082,.082],[.099,.005,.073,.062],[.135,0,.038,.044]],18,.054,true);cream();skin(g,[[-.123,.016,.017,.031],[-.032,-.025,.064,.061],[.071,-.032,.072,.067],[.116,-.018,.044,.04]],16,.045,true)
 for(let i=0;i<25;i++){umber();let a=Math.sin(i*7)*.048,b=.069-.005*i,c=-.099+a*a*6;g.tri([a,b,c],[a+.004,b,c],[a,b-.007,c])}
 for(let s of [-1,1]){umber();oval(s*.028,-.129,-.02,.016,.014,.039);rust();oval(s*.024,-.102,.064,.04,.111,.026)}
 }else if(k===6){
 oval(0,0,0,.096,.093,.08,16)
 for(let s of [-1,1]){
 g.save();g.translate(s*.035,.004,-.047);g.rotate(0,-s*.29,-s*.37);umber();oval(0,0,0,.061,.083,.039);cream();oval(0,0,-.008,.057,.079,.04,14);eye(0,.005,-.042,.017);g.restore()
 }
 g.color(.73,.06,76);g.cylinder([0,-.008,-.09],[0,-.051,-.103],.012,.002,7)
 }else{
 let s=k===7?-1:1
 for(let i=0;i<14;i++){
 let z=-.098+i*.014,x=.425-.00155*(i-4)**2
 g.color(.56+.08*Math.sin(i*5),.067,68)
 g.quad([0,0,z],[s*x,.008,z+.087],[s*(x-.012),.006,z+.129],[0,0,z+.039]);
 for(let a of [.48,.67,.84]){umber();let d=z+a*.087;g.quad([s*x*a,.009*a,d],[s*x*(a+.043),.009*a,d+.003],[s*x*(a+.043),.009*a,d+.024],[s*x*a,.009*a,d+.02])}
 }
 rust();oval(s*.117,.004,0,.147,.028,.102,14)
 }
 })}
