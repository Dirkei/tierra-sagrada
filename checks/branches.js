// Isolated inspection: compare actual generated fan vertices and pivot tags.
import {bakeTree} from '../canopy.js'
export function branches(id,lod,trim=0){
 let vertices=0,leaves=0,folding=0,gone=0,full=0,groups=new Set(),hash=0
 bakeTree({vertex(...v){vertices++;if(v[13]>.49){leaves++;hash+=v[0]*3+v[1]*7+v[2]}
  if(v[24]>0){const [x,y,z,r]=v.slice(-4),d=Math.hypot(x,y-1.24,z-9.5);groups.add(v.slice(-4).join(','));if(d>r)gone++;else if(d<.54*r)full++;else folding++}
 }},lod,id,trim)
 return [vertices,leaves,Math.round(hash*1000),groups.size,full,folding,gone]
}
