export const sites=[['Guild',-9,-2],['Forge',9,-2],['Elder',0,-13],['Sunwell',-24,16],['North bell',0,-31],['Watch',21,14]]
export const mines=[[-4,9],[5,10],[-14,14],[14,7],[-23,-1],[22,-8],[-14,-21],[13,-20],[-27,23],[23,24],[0,26],[-6,-27]]
export const houses=[[-9,-6,1.1,0],[9,-6,1.1,1],[-20,-14,1,2],[20,-15,1,0],[-28,8,.93,1],[29,4,1,2],[-12,23,.9,2],[14,25,.88,0],[-22,-26,.9,1],[25,-29,.94,2]]
export const blocks=houses.map(([x,z,s])=>[x,z,3.6*s,2.9*s]).concat([[0,-19,5,3.9],[-6,-18,2,2],[6,-18,2,2],[-19,22,2,2],[0,-35,2,2]])
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function clear(x,z,r=.32){return Math.max(Math.abs(x),Math.abs(z))<35-r&&!blocks.some(([a,b,w,h])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<h+r)}
