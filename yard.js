import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const bounds=4
export const surfaces={hewn:'cdn/texture-weathered-honey-oak-deep-aged-dark-grain-small-splits.png.pbr.json',rim:'cdn/texture-worn-rugged-grey-ochre-limestone-green-lichen.png.pbr.json'}
export const shader=material(surfaces)
export function mesh(m,lod,t){let k=t.yard;build(m,g=>{
 const wood=()=>{g.surface('hewn',.6);g.color(.8,.035,60)},rock=()=>{g.surface('rim',.8);g.color(.78,.03,70)},cord=()=>{g.surface(null);g.color(.88,.044,84)}
 const post=(x,z)=>{wood();g.cylinder([x,-.11,z],[x,.33,z],.035,.028,7);cord();for(let i=0;i<4;i++)g.torus([x,.205+i*.014,z],[0,1,0],.031,.007,10);g.color(.54,.2,21);g.quad([x,.312,z],[x+.16,.27,z+.036],[x+.12,.202,z+.058],[x,.25,z])}
 if(k===12){cord();g.sphere([0,0,0],[.25,.114,.14],14);g.color(.41,.06,60);for(let s of [-1,1])g.torus([.12*s,0,0],[1,0,0],.122,.008,12)}
 if(k===13){cord();g.box([0,0,-.16],[.48,.004,.16]);g.color(.38,.09,40);for(let i=0;i<6;i++)g.box([.06,.004,-.12+i*.041],[.38,.006,-.11+i*.041])}
 if(k===14){g.color(.23,.034,45);for(let i=0;i<5;i++)g.cylinder([0,0,0],[.37*Math.sin(i*4),0,.31*Math.cos(i*4)],.014,.001,6)}
 if(k===15){g.color(.65,.09,62);for(let i=0;i<3;i++)g.cylinder([-.29,i===2?.09:0,i===2?0:i*.136-.068],[.29,i===2?.09:0,i===2?0:i*.136-.068],.065,.061,8)}
 if(k===1){for(let s of [-1,1])for(let b of [-1,1]){post(s*1.24,b*.64);cord();g.cylinder([s*1.24,.22,b*.64],[s*1.24,.22,0],.009,.009,7);g.cylinder([s*1.24,.22,b*.64],[0,.22,b*.64],.009,.009,7)}}
 if(k===2){rock();for(let s of [-1,1])for(let j=0;j<5;j++)g.box([s*.39-.09,-.08,j*.48-1.2],[s*.39+.09,.18+.012*Math.sin(j*5),j*.48-.725],.032);g.surface(null);g.color(.26,.03,190);g.roughness(.11);g.box([-.31,-.06,-1.2],[.31,.059,1.2],.01);g.color(.27,.014,45);g.metalness(.76);for(let j=0;j<8;j++)g.cylinder([-.41,.184,.04+j*.13],[.41,.184,.04+j*.13],.024,.024,8)}
 if(k===3){for(let i=0;i<36;i++){let a=i*5.8;g.color(.32+.22*Math.abs(Math.cos(i*47)),.088,53+i%4*10);let x=.29*Math.cos(i*38),z=.6*Math.sin(i*23);g.sphere([x,.16+.1*Math.cos(a),z],[.126,.053,.202],7);wood();g.cylinder([x,.22,z],[x+.15,.28,z+.34],.013,.008,6);g.surface(null)}}
 if(k===4||k===5){g.color(.38,.053,63);g.metalness(.61);g.cylinder([0,0,0],[0,.042,0],.105,.08,16);g.torus([0,.042,0],[0,1,0],.078,.009,16);g.metalness(0);g.color(.94,.04,93);g.cylinder([0,.042,0],[0,.241,0],.041,.034,13);g.color(.22,0,0);g.cylinder([0,.241,0],[0,.258,0],.003,.003,6);if(k===5){g.emissive(.84,.16,68,7);g.sphere([0,.276,0],[.018,.047,.018],9)}}
 if(k===6){cord();for(let x of [-.53,.49])g.tube([[x,.74,-.66],[x,.01,-.26],[x,-.02,0],[x,.01,.26],[x,.74,.66]],.017,8)}
 if(k===7){for(let i=0;i<5;i++){g.color(.82,.035,67);let x=.17*Math.sin(i*73),z=.14*Math.cos(i*43);g.capsule([x,.02,z],[x+.15,.04,z+.14*Math.cos(i)],.019,8)}g.sphere([-.23,.074,0],[.12,.095,.08],10);for(let s of [-1,1]){g.color(.21,.02,66);g.sphere([-.23+s*.044,.08,.069],[.025,.027,.015],8)}}
 if(k===8){wood();for(let s of [-1,1]){g.cylinder([-.66,0,.19*s],[-.66,.94,.19*s],.046,.042,10);g.cylinder([.66,0,.19*s],[.66,.94,.19*s],.046,.042,10)}g.box([-.78,.89,-.26],[.78,.98,.26],.019);cord();g.box([-.53,.98,-.18],[.53,.994,.18],.003);for(let i=0;i<7;i++){g.color(.54,.164,28);g.box([-.4+i*.12,.994,-.13],[-.36+i*.12,.996,-.09],.001)}}
 if(k===10){g.color(.92,.026,225);g.sphere([0,.55,.04],[.22,.038,.053],12);g.sphere([0,.727,0],[.055,.034,.048],9)}
 if(k===11){g.color(.35,.036,52);g.roughness(.12);g.sphere([0,0,0],[.81,.061,1.39],16)}
 if(k===9){cord();g.box([-.92,.026,-.4],[.9,.046,.4],.01);g.color(.54,.16,28);for(let s of [-1,1])g.box([s*.73,.047,-.397],[s*.73+.028,.05,.397],.001)}
},surfaces,undefined,lod)}
