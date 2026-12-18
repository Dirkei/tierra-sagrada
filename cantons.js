// trade, approach, extra neighbours, street width radius, canopy, focal craft, building footprints in local court coordinates
export const districts=[
['Threshing green','Short and broad, exposed to the rain',3,1.54,8,0,'h -8 3 1.4;c 5 7 -.4'],
['Charcoal camp','Firm cartway until the stream crossing',2,1.36,1,1,'t -7 5 .6;t 6 4 -.7'],
['Olmos cloth town','Broad cloth road, poor shelter on the banks',7,1.61,3,2,'b -8 -6 1.4;b -8 3 1.65;h 8 6 -.7;v 0 9 0;b 10 -6 -1.4'],
['Torrealba · royal city','Wide courier road, a long open climb',13,1.93,24,3,'v -6 -12 0;v 6 -12 0;b -9 -4 1.65;b 10 -4 -1.5;b -10 5 1.43;c 8 6 -.7;b 0 10 0;v -9 13 0;v 12 14 0;b -17 0 1.5;b 18 3 -1.6;h 16 -9 -1;b -17 -10 1.6'],
['Mill race','A quick cut to water, soft at the edge',1,.92,2,4,'b -3 6 .23'],
['Shepherd’s fold','Pasture shortcut, little room for wheels',1,.69,8,5,'h 6 5 -.68'],
['Burners’ hollow','Shaded oak track, narrow under ash',0,.52,0,1,'t -5 4 .93'],
['River landing','Pond beside the towpath · wet approach',3,1.12,1,6,'h -7 0 1.7;b -2 7 .32'],
['Dyers’ hall','Twin ruts through open fields, few windbreaks',4,1.38,24,7,'b 5 7 -.31;b -3 7 .12;c -9 -3 1.64'],
['Toll keep','Good hard shoulder, long exposed bends',2,1.48,8,8,'v -5 3 .58;h 6 -4 -.9'],
['Abbey cloister','Quiet cypress walk, difficult river crossing',5,.95,24,9,'c 0 8 0;b -8 6 1.4;b 8 6 -1.4;h 9 -3 -1.4'],
['Valhondo wine hamlet','Follow the brook to the pool · soft banks',4,1.22,2,10,'h -6 4 .72;h 2 8 -.4;h 8 -5 -1.2'],
['Ferry watch','Near water, grassy banks slow a load',1,.77,1,6,'t 4 5 -.35'],
['Drovers’ inn','Wide traces, last stretch without trees',4,1.65,8,11,'b 1 6 -.1;h -7 3 1.18'],
['Pilgrim sanctuary','Waymarked procession road, far between waters',6,1.16,24,9,'c -5 6 .69;v 6 7 -.36;h -8 -4 1.7;b 9 -4 -1.22'],
['Hospice garden','Sheltered footpath, tight for a carriage',2,.84,24,12,'b -6 3 1.1;c 3 8 -.52'],
['Pine tappers','Soft needle path, deep cover for game',1,.47,4,13,'t 4 -6 -1;t -4 6 .39'],
['Lime burners’ town','Pale stony margins, fast along the middle',6,1.43,8,14,'b 8 -8 -1;h -8 -3 1.82;v -7 7 .6;b 3 9 -.1;h 11 2 -1.4'],
['Hermitage of light','Quiet high pines, the old way almost lost',0,.41,5,15,'c 2 7 -.32'],
['Dry wash','Open sight lines but grass between wheel tracks',2,1.29,8,16,'h -8 -2 2;t 2 6 -.27'],
['Frontier garrison','Wide supply road, exposed beyond the channel',7,1.74,1,8,'v -7 -6 .5;v 8 6 -.6;b -6 5 1.24;t 7 -5 -1;h 0 11 .2'],
['Snow gate','Pine shelter, a long narrow ridge',3,.83,4,17,'v 0 9 0;h -8 2 1.16;t 7 5 -.92'],
['Abandoned watch','Game trails through thick oak, nearly unmarked',0,.35,0,18,'r -6 4 .6'],
['Oak cutters','Sheltered charcoal trace, soft on both sides',1,.64,3,13,'h -6 -2 1.95;t 7 6 -.6']]

// Desk-relative metres. Keep the clerk and the northern cart apron free.
// Pieces are [quarter, x, z, yaw]. Stops run trade, collect, deliver, home.
export const yards={
 0:{
  center:[6,-5],radius:2.46,
  pieces:[[31,6,-5,0],[32,8.57,-5,1.571],[38,6,-9,0],[35,5.95,-2.12,0]],
  stops:[[7.54,-5],[6,-3.47],[6,-7.46],[4.55,-5]]
 },
 4:{
  center:[-6,-2],radius:2.55,
  pieces:[[34,-8,-2,-1.571],[33,-6,-5.36,0],[32,-6,.46,0],[37,6.85,-8,-.91]],
  stops:[[-6.9,-2],[-5.76,-.55],[-6,-3.94],[-4.54,-2]]
 },
 5:{
  center:[-7,0],radius:2.5,
  pieces:[[32,-9,0,-1.571],[33,-7,3.35,3.142],[36,-5.07,.65,1.571],
          [50,-8.88,-3.11,-1.28],[51,-5.48,-3.11,1.28],[26,-5.47,-5.88,1.86],[26,-9.63,-5.92,-1.34],[26,-6.42,-8.56,2.0]],
  stops:[[-7.96,0],[-6.18,.43],[-7,1.95],[-7,-1.65]]
 }
}
// Half extents for solids 32-38. The grain bay shares the mill bay footprint. The threshing rim is flush enough to walk across.
export const workBounds=[[1.22,.43],[1.77,.82],[1.14,.48],[1.65,.39],[1.65,.39],[1.23,.36],[1.77,.82]]

workBounds[18]=workBounds[19]=[1.46,.15]

// Negative inside the worn area. The same edge controls soil and vegetation.
export function yardEdge(i,u,v){
 // Spawn also compiles this function to WGSL. Use scalar branches here.
 if(i!==0&&i!==4&&i!==5)return 99
 const a=i===0?6:i===4?-6:-7,b=i===0?-5:i===4?-2:0
 const radius=i===0?2.46:i===4?2.55:2.5
 let edge=Math.min(Math.hypot(u-a,v-b)-radius,
  Math.max(Math.abs(v-b)-.91,Math.abs(u-a*.5)-Math.abs(a*.5)),
  Math.max(Math.abs(u-a)-1.14,Math.abs(v-b)-3.74))
 if(i===4)edge=Math.min(edge,Math.max(Math.abs(v-.34*u)-.72,-u,u-6.6))
 if(i===5)edge=Math.min(edge,Math.max(Math.abs(u+7+.28*Math.max(0,-6-v))-.97,Math.abs(v+5.5)-5.25))
 return edge
}

// Las Eras, threshing ring. Local X runs along a stone, Z across it.
export const rimRadius=2.29,rubbedBlock=25
export function lipHeight(i,u){
 if(i!==rubbedBlock)return .0315
 const a=Math.abs(u)
 return a<=.055?.012:a>=.129?.0315:.012+.0195*(a-.055)/.074
}
export function rimHeight(x,z){
 if(x<3.5||x>8.5||z<102.5||z>107.5)return 0
 const [cx,cz]=yards[0].center,u=x-cx,v=z-110-cz
 const i=(Math.round(Math.atan2(u,v)*16/Math.PI)+32)%32
 if(i%8===0||i%8===7)return 0
 const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a),along=c*u-s*v
 if(Math.abs(along)>.2175||Math.abs(s*u+c*v-rimRadius)>.115)return 0
 return lipHeight(i,along)
}
