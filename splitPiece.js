export const local=true
export const schema={parent:'thing',index:'u8'}
export function step(t){let p=t.splitPiece.parent;if(!p?.at||p.coppiceWood?.form!==4||p.shown<=t.splitPiece.index)destroy(t)}
