// Only advance a client's baseline after queuing its frame. WebSocket preserves order.
export function changes(prev,next){
 const patch=[]
 function visit(a,b,path){
 if(a===b)return
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b)||(Array.isArray(a)&&a.length!==b.length)){
 patch.push([path,b]);return
 }
 for(const k of Object.keys(a))if(!Object.hasOwn(b,k))patch.push([[...path,k]])
 for(const k of Object.keys(b))if(a[k]!==b[k])visit(a[k],b[k],[...path,k])
 }
 visit(prev,next,[])
 return patch
}
export function apply(world,patch){
 for(const item of patch){
 const keys=item[0]
 if(!keys.length||keys.some(k=>['__proto__','constructor','prototype'].includes(k)))throw Error('Invalid world update')
 let obj=world
 for(let i=0;i<keys.length-1;i++)obj=obj[keys[i]]
 if(item.length===1)delete obj[keys.at(-1)]
 else obj[keys.at(-1)]=item[1]
 }
}
