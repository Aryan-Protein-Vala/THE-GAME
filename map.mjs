export const sites=[['Guild',-9,-2],['Forge',9,-2],['Elder',0,-13],['Sunwell',-24,16],['North bell',0,-31],['Watch',21,14]]
export const mines=[[-4,9],[5,10],[-14,14],[14,7],[-23,-1],[22,-8],[-14,-21],[13,-20],[-27,23],[23,24],[0,26],[-6,-27]]
export const houses=[[-9,-6,1.1,0],[9,-6,1.1,1],[-20,-14,1,2],[20,-15,1,0],[-28,8,.93,1],[29,4,1,2],[-12,23,.9,2],[14,25,.88,0],[-22,-26,.9,1],[25,-29,.94,2]]
export const blocks=houses.map(([x,z,s])=>[x,z,3.6*s,2.9*s]).concat([[0,-19,5,3.9],[-6,-18,2,2],[6,-18,2,2],[-19,22,2,2],[0,-35,2,2]])
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function clear(x,z,r=.32){if(x>160)return Math.max(Math.abs(x-196),Math.abs(z))<14-r;if(x>70)return Math.max(Math.abs(x-116),Math.abs(z))<16-r;return Math.max(Math.abs(x),Math.abs(z))<35-r&&!blocks.some(([a,b,w,h])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<h+r)}

// The north terrace rises from the market to the keep.
export function groundY(x,z){
 if(x>70)return 0
 const t=Math.max(0,Math.min(1,(-z-9)/4))
 const hill=Math.max(0,1-((x-10)**2+(z+29)**2)/43)
 const hollow=Math.max(0,1-((x+29)/2.1)**2-((z+4)/8)**2)
 const bridge=Math.abs(z)<1.4&&Math.abs(x+29)<2.6
 return 1.65*t*t*(3-2*t)+3.6*hill*hill-(bridge?0:.56*hollow)
}
export function motion(p,dt,jump){
 const floor=groundY(p.x,p.z)
 p.y??=floor;p.vy??=0;p.vx??=0;p.vz??=0
 if(p.y<=floor+.001&&p.vy<=0)p.grace=.12
 if(jump)p.buffer=.12
 if(p.buffer>0&&p.grace>0&&p.stamina>=8){p.vy=8;p.buffer=0;p.grace=0;p.stamina-=8}
 p.grace=Math.max(0,(p.grace||0)-dt)
 p.buffer=Math.max(0,(p.buffer||0)-dt)
 p.vy-=24*dt;p.y+=p.vy*dt
 if(p.y<=floor){p.y=floor;p.vy=0}
 p.grounded=p.y<=floor+.001
 for(const a of ['x','z']){
 const v='v'+a,next=p[a]+p[v]*dt
 if(clear(a==='x'?next:p.x,a==='z'?next:p.z))p[a]=next
 p[v]*=Math.exp(-7*dt)
 }
}
