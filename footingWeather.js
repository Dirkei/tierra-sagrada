import {rimHeight} from './cantons.js'
// One contact per sole, rim or hoof. The path edge comes from the same blend
// as the visible soil. No world tiles, cut records or clock writes here.
import {lies} from './land/ground.js'
import {depthAt,level} from './hydro.js'
import {climate} from './weather.js'
const sat=n=>Math.max(0,Math.min(1,n))
const mix=(a,b,u)=>a+(b-a)*u
function rise(u){u=sat(u);return u*u*(3-2*u)}
export function stones(x,z){
 if(rimHeight(x,z))return 'Stone'
 if(Math.abs(x+5.5)<3&&Math.abs(z-15.5)<2.5)return 'Tile'
 if(Math.abs(x+5.5)<.992&&Math.abs(z-12.38)<.566||Math.abs(x+5)<2.44&&Math.abs(z-21)<2.11||Math.abs(x)<2.59&&z>=-10.65&&z< -8.13)return 'Stone'
 return ''
}
export function dressing(mask,x,z){return !!(mask&&z>4.35&&z<7.3&&Math.abs(x)<1.05&&(mask&(1<<((z>5.84?2:0)+(x>0?1:0)))))}
// Physical state, not a forecast. Model a frozen skin only where powder is
// settling; liquid meltwater returns the earth to yielding ground. Never ice
// over a watercourse. These are tuning choices, not a thermometer.
export function response(base,grass,weather,depth,repaired=false){
 const wet=sat(weather.wet),ice=sat(weather.snow),liquid=depth>.008
 const hard=base==='Stone'||base==='Tile',grit=base==='Shingle'
 const chill=rise((ice-.018)/.12)*(1-rise((wet-.13)/.32)),snow=rise((ice-.13)/.41)
 const saturated=rise((wet-.24)/.62),muck=hard||grit||repaired?0:saturated*(1-.64*grass)*(1-.86*chill)*(1-snow)
 const damp=wet>.125,crust=chill>.33&&ice<.285
 const kind=ice>=.285?'snow':crust?'frozen':hard?'stone':grit?'shingle':muck>.31&&grass<.54?'mud':!repaired&&grass>=.54?'grass':'earth'
 const name=kind==='snow'?(wet>.44?'Slush':'Snow'):kind==='frozen'?(hard||grit?'Frost':grass>.52?'Frosted grass':'Frozen earth'):kind==='mud'?'Soft mud':(damp?'Wet ':'')+base.toLowerCase()
 const drag=hard?.043:grit?.091:repaired?.04:mix(.153,.247,grass)
 const soft=hard||grit?0:repaired?.06*saturated:saturated*mix(.79,1,grass)*(1-.86*chill)
 const loss=drag*wet+.33*ice+.039*chill*(1-snow)
 const wheel=.11*soft+.044*snow+.024*chill*(1-snow)
 const print=Math.max(soft,sat((ice-.05)*3.2))
 // Keep the bed's resistance at the waterline, then blend into the
 // ford response. The kept bed is real: non-submerged earth never turns
 // into frictionless shingle just because the water rose by a centimetre.
 if(liquid){
  const bed=1-rise((depth-.008)/.22)
  return {base,name:depth>.14?'Wading':'Shallows',kind:'water',wet:1,snow:0,depth,pace:1-Math.min(.51,loss)*bed,drag:wheel*bed,imprint:0,spray:Math.min(1,.42+depth),yielding:soft*bed}
 }
 const powder=snow*rise((ice-.165)/.21)
 const spray=Math.max(powder,muck*rise((muck-.17)/.49))
 return {base,name:name[0].toUpperCase()+name.slice(1),kind,wet,snow:ice,depth:0,pace:Math.max(.49,1-loss),drag:wheel,imprint:print,spray,yielding:soft}
}
export function contact(x,z,mask,weather=climate(x,z),depth=depthAt(x,z)){
 const paved=stones(x,z),repair=dressing(mask,x,z),[_,g,,shingle]=lies(x,0,z,1,0)
 const base=paved||(repair?'Packed path':shingle?'Shingle':g>.54?'Grass':'Earth')
 const s=response(base,g,weather,depth,repair)
 s.x=x;s.z=z;s.roof=weather.roof;s.cover=weather.flurry
 return s
}
export function underfoot(t,k,c){
 const p=t.at,x=p.x,z=p.z
 // Use actual boot height to reject water below a ledge, not the camera.
 let d=depthAt(x,z)
 if(d>0)d=Math.max(0,Math.min(d,level()-p.y+t.size.y*.5))
 return contact(x,z,k.mended,c,d)
}
// Same resistance curve as the keeper in deep water, evaluated on the rim.
export function immersion(d,cart,loaded){return 1-sat((d-.14)/.71)*(cart===3?.30:cart===2?.54:cart?.50:loaded?.48:.42)}
export function wheelPace(ground,k){
 if(!ground?.length||!k.cart)return 1
 let roll=0
 for(const soil of ground)roll+=soil.drag
 return 1-roll/ground.length*(k.cart===3?.76:1)*(.78+Math.min(4,k.freight)*.15)
}
