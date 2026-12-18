import {homeTier,recovery} from './simples.js'
import {firePower,embers} from './timber.js'
import {climate,airLoss} from './weather.js'
import {sound} from 'lib/sound'

const unit=x=>Math.max(0,Math.min(1,x))
const load=x=>x>=.75?3:x>=.4?2:x>=.12?1:0
const thermal=x=>x>=.79?3:x>=.53?2:x>=.26?1:0
const cold=['','Chilly','Cold','Shivering'], hot=['','Warm','Hot','Sweltering']
const cloth=['','Damp','Wet','Soaked'], snow=['','Snow dust','Snow coat','Snow caked']
export let woolTip=""
let nextBreath=0
function feel(open,temp,wet,ice,hut,shed,k,d){
 if(open||!(temp||wet||ice||hut&&airLoss()>.04)){
   woolTip=""
   return
 }
 const warm=k.warmth>0,fire=k.roomHeat>.25||k.heat>embers
 if(Math.abs(temp)>=2&&time.now>=nextBreath){
   sound(warm?'cdn/sfx-single-weary-breathy-exhale-from-exertion-close-no-words.mp3':'cdn/sfx-one-man-shivering-in-cold-short-trembling-exhale-close-no-words.mp3',null,{gain:Math.abs(temp)===3?.24:.16,rate:1+.07*Math.sin(time.now)})
   nextBreath=time.now+28+5*Math.cos(time.now)
 }

 const ink=temp>0?'#ffc38c':temp<0?'#cbe9fa':'#f3d29d'
 const status=[(warm?hot:cold)[Math.abs(temp)],cloth[wet],snow[ice]].filter(Boolean).join(' · ')
 const tip=temp>0?(hut&&d<1.8?'Step back from the fire':'Rest away from the fire'):
   !hut?(shed?'Drying under cover':'Seek cover or a warm hearth'):
   k.hutOpen?'Shut the door to keep warm':
   k.shutters?'Latch the shutters for warmth':
   !fire?'Rest or tend the hearth':
   d>=2.35?'Warming in the cottage':
   d<1.45?'Warming · step back soon':
   d<2.35?'Warming by the hearth':'Rest or move nearer the fire'
 woolTip=(status||'Draft')+' · '+tip
}

export function wool(t,k,dt,open){
 const {x,z}=t.at,c=climate(x,z)
 const hut=c.roof===2,shed=c.roof===1
 const tier=homeTier(t,k),rate=recovery(tier),sheltered=Math.max(0,tier)*.25
 const loss=hut?airLoss():0,rest=k.rested>0?(k.sleepRank||4)/4:0
 const d=Math.hypot(x+4,z-17.15)
 // Room warmth and direct radiation are separate. Embers dry wool, not enough to scorch.
 const flame=hut?unit((k.heat-embers)/65)*Math.sqrt(firePower(k.laid)):0
 const heat=hut?.26*unit(k.heat/230)+.74*flame:0
 const near=unit((2.8-d)/1.65),radiant=flame*unit((1.82-d)/.64)
 const drying=heat*near*(1-.4*loss)+(hut?.38*k.roomHeat:0)
 // Powder sits on the outer cloth. Part of the melt runs off instead of soaking in.
 const melt=Math.min(k.powder,dt*(hut?rate*(.052+.048*heat*near):((shed?.016:.018-.015*unit(c.snow+c.flurry))+.02*c.rain)))
 k.powder=unit(k.powder-melt+dt*.023*c.flurry)
 const dry=hut?rate*(1/32+.036*heat*near):shed?.011:.012*(1-.8*c.snow)
 k.wetness=unit(k.wetness+.67*melt+dt*(.028*c.rain-dry*(1-c.rain)))
 // Seek a local thermal equilibrium, not an ever-growing damage counter.
 const wind=unit(Math.hypot(c.windX,c.windZ)/8)
 const chill=hut?(.08+.35*loss)*k.wetness+.12*k.powder+loss*(.13+.12*wind+.22*unit(c.snow+c.flurry))+.22*c.rain+.32*c.flurry:
   shed?.27*k.wetness+.17*k.powder:
   .13*c.rain+.47*unit(c.flurry+c.snow)+.55*k.wetness+.3*k.powder+wind*(.08+.2*k.wetness+.15*c.flurry)
 // Cold-water contact adds chill only on immersed boots. Bank frost isn't a bridge.
 const icy=t.inFord?.16*c.snow*unit(k.wetness*4):0
 const target=(hut?.18*sheltered:0)+1.22*radiant*(1-.38*loss)+.13*drying-(chill+icy)*(1-.18*rest)*(1-.65*sheltered)
 const recovering=Math.abs(target)<Math.abs(k.warmth)||target*k.warmth<0
 const seconds=recovering?(hut?8/(rate*(1+heat*near)):shed?19:23):23
 const tau=rest&&recovering?seconds*(1-.32*rest):seconds
 k.warmth=Math.max(-1,Math.min(1,k.warmth+(target-k.warmth)*(1-Math.exp(-dt/tau))))
 const temp=Math.sign(k.warmth)*thermal(Math.abs(k.warmth)),wet=load(k.wetness),ice=load(k.powder)
 feel(open,temp,wet,ice,hut,shed,k,d)
 // Heavy wool drags on the arms, snow weighs down the stride; cold stiffens hands.
 const pace=[1,.98,.95,.91][wet]*[1,.96,.91,.84][ice]*(temp<0?[1,.98,.95,.91][-temp]:[1,.97,.92,.86][temp])
 const effort=[1,.96,.91,.84][wet]*[1,.98,.95,.91][ice]*(temp<0?[1,.95,.89,.81][-temp]:[1,.97,.93,.87][temp])
 return {pace,effort}
}
