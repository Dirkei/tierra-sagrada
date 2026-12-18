import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=2,shader=material()
export function mesh(m,lod,t){const kind=t.washbowl;build(m,g=>{
 if(kind===1){
  // Cream glazed earthenware with cobalt bands and a pair of loop ears.
  g.color(.87,.042,82);g.roughness(.25)
  g.lathe([[0,0],[.09,0],[.095,.009],[.095,.02],[.126,.04],[.157,.076],[.182,.133],[.19,.141],[.189,.149],[.18,.154],[.172,.147],[.147,.083],[.118,.05],[.08,.03],[0,.03]],40)
  g.color(.37,.099,255)
  for(const [r,y,w] of [[.094,.018,.003],[.15,.069,.005],[.172,.106,.004],[.177,.118,.002],[.183,.15,.005]])g.torus([0,y,0],[0,1,0],r,w,36)
  for(let i=0;i<18;i++){
   g.rotate(0,Math.PI/9,0)
   g.sphere([0,.089,.161],[.006,.009,.006],7)
  }
  for(let i of [-1,1])g.tube([[i*.151,.093,-.055],[i*.204,.10,-.08],[i*.222,.106,-.034],[i*.222,.106,.034],[i*.204,.10,.08],[i*.151,.093,.055]],.014,9)
  return
 }
 g.color(.68,.072,218);g.roughness(.09);g.emissive(.63,.06,222,.48)
 if(kind===2){
  g.lathe([[0,0],[.07,.001],[.12,0],[.164,.003],[.169,.006]],36)
  g.color(.92,.029,201)
  for(let i=0;i<4;i++){
   const path=[]
   for(let j=0;j<=9;j++){let a=i*2+j*.13,r=.048+i*.031;path.push([r*Math.sin(a),.002,r*Math.cos(a)])}
   g.tube(path,.002,5)
  }
  return
 }
 g.lathe([[.021,0],[.012,.07],[.011,.56],[.014,.91],[.021,1.01]],10)
 g.color(.91,.034,208);g.cylinder([.01,.02,0],[.015,1,0],.003,.005,6)
 for(let i=0;i<9;i++){
  g.rotate(0,2.4,0);g.sphere([.022+i*.005,.035+.032*Math.sin(i*4),0],[.005,.012,.005],6)
 }
},undefined,undefined,lod)}
