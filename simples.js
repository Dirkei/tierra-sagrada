export const herbs=['Rosemary','Mallow','Thyme','Marigold','Lavender','Yarrow','Sage','Fennel'],names=['Pilgrim wash','Vigil syrup','Bell salve','Road cordial'],pairs=[[3,5],[1,2],[3,4],[0,4]],base=['Water','Wine','Oil','Water'],heat=[48,72,45,88]
export const pages=[['Field guide · 1475','Go between the cottage and oaks through the broken wall. Follow the earth track round the church. Hold Pick at flowering clumps. Leave roots for another cutting.','Botica: open shed behind the cottage. Bring split fuel of any species. Wash and cordial use one water measure each. Face the blue jar just inside the shed to refill. Face the cottage jug under the candle to drink for stamina. Cycle recipes with the name button. Lay fuel, kindle and follow the work prompts. Raise for gentle warmth, drop to simmer, pump for fierce heat. Raise before turning for wash or salve. Steeping is automatic in range. Excess heat costs a dose. Feed before it goes dark.'],['The keeper’s purse','', 'On pilgrimage open Pouch and tap a flask to use it, even when healthy. Wash doubles recovery for 5 min. Syrup halves sprint cost for 10 min. Salve adds 17% loaded speed for 5 min. Cordial restores stamina and adds 20% speed for 5 min. Tap Sprint again to walk.\n\nOnly game effects, not real treatments. Pilgrim wash: marigold + yarrow. Vigil syrup: mallow + thyme. Bell salve: marigold + lavender. Road cordial: rosemary + lavender.\n\nA scratch can turn to infection and fever. Long cold exposure raises sickness risk. Sharp stones, oak splinters, repeated work and an overheated pot can hurt you. Bed rest eases strain. For chills, warm up, dry off and wash infection first.'],...herbs.map((h,i)=>[h+'  ·  '+['Romero','Malva','Tomillo','Caléndula','Espliego','Milenrama','Salvia','Hinojo'][i],['Blue flowers on narrow evergreen sprays. The keeper rubs a sprig between tired palms at the end of the walk.','Pink cups and broad leaves on disturbed soil. Children once called the little round fruits cheeses.','Low violet flowers. On warm days the hum gives the bank away before the eye can find it.','Gold heads by the kitchen beds. A strip of colour saved against the grey days.','Purple spikes. Tucked among folded linen in the keeper’s chest, the scent lasts past winter.','Rust coloured heads here mark the parish variety. They say the old muleteer carried a bunch in his belt.','Silver leaves and blue flower towers on the rocky slopes.','Yellow umbels above feathery leaves by the wild lanes.'][i],['Road cordial · eases strain','Vigil syrup · checks sickness','Vigil syrup · checks sickness','Wash for wounds or salve for burns','Salve for burns or cordial for strain','Pilgrim wash · clears infected cuts','Two sage supply a lavender measure','Two fennel supply a thyme measure'][i]])]
export const fields={waterUsed:"u8",wildCount:"u8",wildSites:"vec2f[128]",wildCuts:"f32[128]",wildStock:'u8[2]',plants:'u8[6]',dose:'u8[4]',cuttings:'f32[24]',southCuts:'f32[6]',ail:'f32[4]',recipe:'u8',phase:'u8',coal:'f32',logs:'u8',raised:'bool',blast:'f32',temp:'f32',sand:'f32',spoilt:'bool',strain:'u8'}
// Infection and deep cold drive illness. Established chills need dry wool
// and warmth before they ease, but never require a dose to recover.
// Match the rounded Home Warmth display. Zero is unheated shelter, not a fifth bonus.
export function warmthTier(k){return Math.floor(Math.round(k.roomHeat*100)/25)}
export function homeTier(t,k){
 if(!t||t.at.space!==1||Math.abs(t.at.x+5.5)>3||Math.abs(t.at.z-15.5)>2.5)return -1
 return warmthTier(k)
}
export function recovery(tier){return tier<0?.5:1/(2-tier*.25)}
export function fitToRecover(k){return k.ail[0]<=55&&k.warmth>-.26&&k.wetness<.12&&k.powder<.12}
export function sicknessRate(k,t){
 const tier=homeTier(t,k),boost=2*recovery(tier)
 if(k.ail[0]>55)return .64
 if(k.warmth<-.52)return .38*Math.max(0,1-Math.max(0,tier)*.25)
 return fitToRecover(k)?(k.ail[1]<18?-.21:-.105)*boost:0
}
export function symptoms(k,t){
 const a=k.ail,infected=a[0]>55
 let illness=a[1]>55?'Fever':a[1]?'Chills':''
 if(illness&&!infected){
   const rate=sicknessRate(k,t)
   illness+=rate<0?' easing':rate>0||k.warmth<=-.26?' · warm up':' · dry off'
 }
 return [infected?'Infection → Wash':a[0]?'Cut':'',illness,a[2]?'Burn':'',a[3]?'Strain':''].filter(Boolean).join(' · ')
}
export function inventory(k){return "Water · "+Math.max(0,4-k.waterUsed)+"/4 measures\n"+herbs.map((h,i)=>h+' '+(i<6?k.plants[i]:k.wildStock[i-6])).join(' · ')+'\n\n'+(symptoms(k)||'Fit for work')+'\n'+names.map((n,i)=>n+' × '+k.dose[i]).join('\n')}
export function applyDose(k,i){if(!k.dose[i])return;k.dose[i]--;k.ail[i]=0;k.boons[i]=i===1?600:300;if(i===3)k.fatigue=0}
export function treat(k){for(let i=0;i<4;i++)if(k.dose[i]&&k.ail[i]){applyDose(k,i);return}}

// Summary of actual impairments, not a second damage or death system.
export function health(k){
 const a=k.ail
 return 100-Math.ceil(a[0]*.32+a[1]*.32+Math.min(12,a[2])+Math.min(10,a[3])+Math.max(0,Math.abs(k.warmth)-.52)*25)
}
export function linenReason(k){
 if(k.ail[0]>55)return 'Infection · use Pilgrim wash'
 if(!k.ail[0])return 'No fresh cut'
 if(!k.rolls)return 'Craft linen at the cottage clothesline'
 return ''
}
export function wrapCut(k){
 const blocked=linenReason(k);if(blocked)return blocked
 k.rolls--;k.ail[0]=0;return 'Cut dressed · '+k.rolls+' left'
}
