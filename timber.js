// Equal volume splits. Seconds and strike counts are game values, not physical units.
export const woods=[
 ['Holm oak','Very dense · lasting coals',90,5,0,9.4],
 ['Maritime pine','Pitch rich · spits sparks',57,3,1,5.4],
 ['Stone pine','Resinous · quick flame',62,3,.62,6.3],
 ['White willow','Light · wet sapwood',38,2,.02,12],
 ['Black alder','Soft · even flame',49,3,.03,8],
 ['Kermes oak','Dense scrub · hot coals',81,4,.05,9],
 ['Quejigo oak','Hard · steady embers',78,4,0,9],
 ['Old holm oak','Knotted · deep coals',96,8,0,10]]
export const timberFields={potStart:'f32',pileKind:'u8[8]',fireKind:'u8[3]',potKind:'u8',cutClock:'f32',cutAngle:'f32[512]',cutX:'f32[512]',cutZ:'f32[512]',cutEnd:'f32[512]',cutState:'u8[512]',oakLeft:'u8[12]'}
export function store(k,n,type){let q=Math.min(n,8-k.wood);for(let i=0;i<q;i++){k.pileKind[k.wood]=type;k.wood++}return n-q}
export function nextWood(k){return woods[k.wood?k.pileKind[k.wood-1]:0]}
export function pileRows(k){return Array.from({length:k.wood},(_,i)=>{let j=k.wood-1-i,w=woods[k.pileKind[j]];return {l:(i?'':'Next · ')+w[0],r:w[2]+' s',blue:true,tap:()=>{if(j>=k.wood)return;let a=k.pileKind[j];k.pileKind[j]=k.pileKind[k.wood-1];k.pileKind[k.wood-1]=a}}})}
