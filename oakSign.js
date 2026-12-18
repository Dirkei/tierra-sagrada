import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=4,shader=material()
export const cutHeight=.38
export function mesh(m,lod,t){let n=t.oakSign;build(m,g=>{
 if(n===0){g.color(.92,.14,86);g.emissive(.87,.13,80,.52);for(let s of [-1,1])g.cylinder([0,0,0],[s*.042,.043,0],.009,.005,5);return}
 if(n<=3){for(let j=-n*3;j<n*3;j++){
 const edge=(i,y)=>{let a=i*.095,r=.249-y*.16;return [r*Math.sin(a),y,r*Math.cos(a)]},h=i=>.006+.019*n*(1-Math.abs(i/(n*3)))+.003*Math.sin(i*5)
 for(let s of [-1,1]){g.color(s<0?.74:.53,.11,67);g.quad(edge(j,0),edge(j+1,0),edge(j+1,s*h(j+1)),edge(j,s*h(j)))}
 g.color(.31,.05,58);g.quad(edge(j,-.007),edge(j+1,-.007),edge(j+1,.007),edge(j,.007))
 }return}
 for(let i=0;i<5;i++){g.save();g.rotate(0,i*2.4,0);let h=.72+.34*Math.cos(i*5);g.color(.37,.063,69);g.tube([[0,-.04,0],[.16,.28,0],[.26,h,.08]],[.025,.018,.006],6);for(let j=0;j<11;j++){let f=j/11,y=.28+f*(h-.28),x=.16+.1*f,z=.08*f,s=j%2?1:-1;g.color(.49+.1*f,.114,119);g.quad([x,y,z],[x-.052,y+.04,z+s*.078],[x+.024,y+.069,z+s*.154],[x+.047,y+.051,z+s*.07])}g.restore()}
})}
