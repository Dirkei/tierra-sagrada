let t=[...having('keeper')].find(o=>o.player===me),out=[]
for(let [i,x,z] of [[0,0,110],[1,-276,262],[2,746,722],[3,-1290,935],[4,-52,132],[5,35,173],[6,-432,258],[7,681,512],[8,970,671],[9,-1550,927],[10,-1040,1420],[11,-133,535],[12,-315,580],[13,-82,777],[14,325,1480],[15,588,1510],[16,-450,-90],[17,-820,-605],[18,-210,-1320],[19,310,-245],[20,870,-520],[21,1370,-1080],[22,-1510,-320],[23,60,-695]]){
t.at=[1,x,11.7,z-7];await clock.wait(.86)
let local=[...having("life")].filter(o=>o.at&&Math.hypot(o.at.x-x,o.at.z-z)<22)
out.push([i,local.length,local.filter(o=>o.bearer>=12).length,local.filter(o=>o.errand).length])
}
return JSON.stringify(out)
