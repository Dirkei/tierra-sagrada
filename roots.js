import {reserve,roads,fork,legs} from './circuit.js'
import {bank} from './waters.js'
// Footprints in banks, southBank, grove and coppice; radii in metres.
function plan(){
const bins=new Map()
function store(x,z,r){let k=Math.floor(x/5)*65536+Math.floor(z/5);if(!bins.has(k))bins.set(k,[]);bins.get(k).push([x,z,r])}
for(const a of [[29.57, -32.28, 0.19], [34.16, 26.18, 0.2158], [-6.45, -36.46, 0.2366], [34.03, -9.16, 0.3094], [-34.98, -18.16, 0.2109], [15.09, -36.59, 0.2261], [-32.6, 15.27, 0.2185], [36.63, 11.47, 0.2033], [-21.75, -37.49, 0.1824], [36.49, -25.68, 0.2704], [34.0, -1.6, 0.2704], [-37.81, -31.51, 0.1729], [22.7, -32.68, 0.2912], [-34.84, 7.87, 0.2166], [-10.0, -31.23, 0.195], [-16.33, 35.43, 0.1843], [34.83, -14.62, 0.2678], [-33.27, -11.93, 0.1425], [19.0, 36.06, 0.2185], [9.85, -37.52, 0.1729], [33.83, 5.77, 0.133], [-28.87, -37.19, 0.1843], [33.69, -31.24, 0.195], [34.68, -6.36, 0.2158], [-35.71, -22.4, 0.2626], [18.09, -35.38, 0.2166], [36.41, 14.75, 0.208], [-16.67, -35.03, 0.1872], [36.42, -21.43, 0.1406], [-34.52, -7.35, 0.2071], [24.52, 34.38, 0.1311], [-32.06, -31.47, 0.2886], [27.89, -33.9, 0.273], [-31.62, 4.48, 0.2299], [23.69, 16.24, 0.2185], [22.42, -7.33, 0.2496], [8.39, -23.88, 0.2052], [-23.37, 12.5, 0.2132], [22.43, 5.74, 0.1558], [-14.6, -22.35, 0.2128], [23.01, -18.1, 0.1406], [-22.86, -1.72, 0.2014], [13.68, -22.11, 0.1577], [-22.04, 6.23, 0.1881], [22.62, 11.39, 0.2444], [-9.04, -23.81, 0.1938], [-22.23, -6.66, 0.2166], [-19.48, -22.51, 0.2002], [22.15, -22.85, 0.133], [-15.58, 23.03, 0.1919], [10.63, -23.85, 0.2002], [-23.35, 10.14, 0.2261], [22.04, 7.59, 0.1691], [22.64, -14.99, 0.171], [-23.61, -3.73, 0.2496], [22.64, -0.42, 0.133], [-23.3, -20.56, 0.1501], [-23.05, 4.52, 0.2106], [22.29, 13.6, 0.2886], [-26, 31.4, 0.1444], [-8, 33.8, 0.152], [6, 31, 0.1235], [10.2, 34.6, 0.1463], [23, 33.8, 0.1349], [10, 36, 0.2496], [17, 36, 0.2028], [-11, 35.9, 0.2314], [-6.6, -9, 0.1692], [-7.72, -9.46, 0.1242], [9.53, -8.35, 0.162], [6, -12, 0.2034], [7.34, -12, 0.1656], [-13, -2, 0.1476], [-12, 13, 0.1386], [13.8, 13, 0.153], [18, 14, 0.1296], [-23, 16, 0.1368], [25, 3, 0.153], [19, -24, 0.1926], [4.65, 11.85, 0.34], [8, 12.26, 0.34], [11.83, 11.58, 0.34], [6.08, 15.77, 0.34], [10.53, 15.43, 0.34], [4.32, 18.85, 0.34], [8.27, 18.45, 0.34], [11.8, 19.25, 0.34], [6.57, 21.79, 0.34], [10.12, 22, 0.34], [-11.86, 20.49, 0.34], [-8.16, 21.64, 0.34]])store(...a)
function fits(x,z,r){let k=Math.floor(x/5)*65536+Math.floor(z/5)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){let list=bins.get(k+i*65536+j);if(list)for(const [a,b,w] of list)if((x-a)**2+(z-b)**2<(.65+1.12*(r+w))**2)return false}return true}
function claimRoot(x,z,r){if(!fits(x,z,r))return false;store(x,z,r);return true}
const stands=[]
let seed=79423
function roll(){return (seed=16807*seed%2147483647)/2147483647}
for(let ring=0;ring<6;ring++)for(let j=0;j<44+ring*6;j++){
 let a=6.283*(j+roll()*.78)/(44+ring*6),d=33+ring*7+roll()*5
 if(roll()<.32+.26*Math.cos(5*a+ring*.6))continue
 let x=d*Math.cos(a),z=d*Math.sin(a),s=.79+.84*roll()
 if(reserve(x,z)||!claimRoot(x,z,.255*s)){roll();roll();continue}
 stands.push({coppiceWood:{form:5+j%2},at:[1,x,0,z],size:[s,s*(.83+.42*roll()),s],rotation:[0,roll()*6.28,0],passable:true})
}
let paths=[];for(let i=0;i<roads.length;i++){
 let [,x,z]=roads[i],start=fork(i)[0],d=Math.hypot(x-start,z-37)
 for(let l=84+i*2;l<d-18;l+=86){let pair=legs[i],j=0,r=l;while(j<pair.length-1&&r>pair[j][4])r-=pair[j++][4];let [X,Z,U,V]=pair[j],a=X+U*r,b=Z+V*r,h=i%2?1:-1
 paths.push([a,b,h,U,V,l])
 }}
for(const row of paths){let [a,b,h,,,l]=row,plants=[];row.push(plants)
 for(let j=0;j<6;j++){let x=a+h*(6+j*3.4),z=b+Math.sin(l+j*5)*11,f=.7+.48*Math.abs(Math.cos(l+j));if(bank(x,z)<.6||reserve(x,z))continue
 if(j===3||claimRoot(x,z,(j%2?.19:.255)*f))plants.push([x,z,j,f])}}

return {trail:paths,ridge:stands,spaceFor:fits}}
const plantingPlan=plan()
export const trail=plantingPlan.trail,ridge=plantingPlan.ridge,spaceFor=plantingPlan.spaceFor
