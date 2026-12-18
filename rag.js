import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',surfaces={weave:'cdn/texture-natural-ivory-linen-coarse-woven-fine-speckles.png.pbr.json'},shader=material(surfaces)
export function mesh(m){build(m,g=>{g.surface('weave',.2);g.color(.92,.03,80);g.cylinder([0,0,-.11],[0,0,.11],.049,.049,24);for(const z of [-.08,.08]){g.color(.42,.11,30);g.torus([0,0,z],[0,0,1],.05,.004,16)}},surfaces)}
