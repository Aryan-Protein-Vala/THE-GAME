import * as T from 'three'
import {houses,groundY} from './map.mjs'
import {inside} from './street.mjs'
export function town(scene,make,group,batch,box,cyl,rock){
 const timber=0x533426,oak=0x985330,gold=0xffbe59,slate=0x384050,linen=0xf3d3a0
 const rooms=houses.map(([x,z,s,t],i)=>{
 const shell=group(scene),g=group(shell,x,groundY(x,z),z);g.scale.setScalar(s)
 const accent=[0x255970,0xac4422,0x903148,0x29486a,0x1b7160,0x843c73,0xb55d27,0x58722d,0x447aba,0x483e89][i]
 for(let j=-6;j<=6;j++)make(g,j%2?0xb57748:0xae6c43,j*.5,.015,0,.49,.06,5)
 make(g,linen,0,.065,.43,2.66,.022,2.92)
 make(g,accent,0,.081,.43,2.5,.02,2.74)
 for(let j of [-1,1]){
 make(g,gold,j*1.09,.096,.43,.035,.012,2.6)
 make(g,linen,j*3.1,1.42,0,.26,2.84,5.02)
 make(g,timber,j*3.1,2.88,0,.3,.18,5)
 for(let k of [-2.3,0,2.3])make(g,timber,j*3,1.45,k,.19,2.9,.22)
 for(let k of [-1.36,-.45,.46,1.37]){
 make(g,timber,j*2.61,.47,k,.78,.93,.84)
 make(g,oak,j*2.61,.97,k,.85,.12,.87)
 if(j===1&&k>0){
 make(g,linen,2.61,1.1,k,.74,.23,.82)
 make(g,accent,2.61,1.23,k,.78,.07,.84)
 }else for(let n=-1;n<=1;n++)make(g,[0x527c69,0x983833,0xd99636][n+1],j*2.61,1.19,k+n*.22,.35,.38,.15)
 }
 }
 make(g,0xd49c69,0,1.55,-2.43,6.4,3.1,.22)
 for(const j of [-2.9,-1.45,1.45,2.9])make(g,timber,j,1.55,-2.27,.15,3.1,.21)
 for(const j of [-1,1]){
 make(g,timber,j*2.15,1.94,-2.24,1.04,1.36,.1)
 for(const h of [-1,1])make(g,gold,j*2.15+h*.22,1.94,-2.16,.33,1.14,.065)
 }
 make(g,timber,0,3.06,-2.28,6.5,.15,.3)
 make(g,accent,0,1.94,-2.22,1.64,2.13,.13)
 make(g,gold,0,2.16,-2.13,.62,.62,.05,box,.785)
 make(g,accent,0,2.16,-2.09,.36,.36,.05,box,.785)
 for(let j of [-1,1])make(g,timber,j*.99,.48,-1.35,.24,.95,.8)
 make(g,oak,0,.98,-1.35,2.52,.17,1)
 if(i===1||i===8){
 make(g,slate,0,1.13,-1.4,2.22,.2,.82)
 for(let j=-4;j<=4;j++)make(g,j%2?0xf45718:0xffb614,j*.19,1.33,-1.39,.16,.23+.12*Math.cos(j*3),.21,rock)
 }else{
 make(g,0x5d2124,0,1.11,-1.35,1.37,.1,.78)
 for(const j of [-1,1]){
 make(g,0xffedb4,j*.31,1.18,-1.35,.61,.065,.7,box,j*.11)
 for(let n=0;n<4;n++)make(g,timber,j*.31,1.222,-1.61+n*.135,.39,.015,.024)
 }
 make(g,gold,.98,1.24,-1.4,.11,.32,.11,cyl)
 }
 if(i===2||i===7)for(const j of [-1,1]){
 make(g,oak,j*1.77,.55,-1.61,.44,1.1,.44,cyl)
 for(const h of [.2,.87])make(g,slate,j*1.77,h,-1.61,.46,.105,.46,cyl)
 if(i===2)make(g,gold,j*1.77,1.27,-1.61,.116,.33,.116,cyl)
 }
 if(i===9||i===8)for(let k=0;k<13;k++){
 const a=k*2.4,r=.7+Math.sin(k)*.19
 make(g,i===9?gold:0xbdf7ff,Math.cos(a)*r,2.16+Math.sin(a)*r,-2.02,.065,.065,.065,rock)
 }
 if(i===4||i===6||i===5)for(let j=-1;j<=1;j++){
 const c=i===6?0xe09843:i===5?[0xc65643,0x319582,0x6765a1][j+1]:0x43aa94
 make(g,c,j*.42,1.38,-1.26,.2,.25,.19,i===6?rock:cyl)
 if(i===4)make(g,c,j*.42,1.62,-1.26,.074,.3,.074,cyl)
 }
 if(i===3)for(const j of [-1,1])make(g,0xbacbd4,j*.55,2,-2,.095,1.72,.08,box,j*.56)
 batch(shell)
 return shell
 })
 const cart=group(scene),wheels=[]
 for(let i=-4;i<=4;i++)make(cart,i%2?oak:timber,i*.26,.86,0,.25,.19,1.25)
 for(let j of [-1,1]){
 make(cart,timber,j*1.06,1.09,0,.14,.51,1.25)
 for(let k of [-1,1]){
 const wheel=group(cart,k*.77,.45,j*.68);wheels.push(wheel)
 const rim=make(wheel,slate,0,0,0,.46,.15,.46,cyl);rim.rotation.x=Math.PI/2
 for(let m=0;m<4;m++)make(wheel,oak,0,0,j*.085,.78,.067,.066,box,m*.785)
 make(wheel,gold,0,0,j*.13,.15,.15,.11,rock)
 }
 make(cart,gold,0,.78,j*.64,1.45,.048,.04)
 }
 make(cart,0x2e7374,.57,1.34,0,.57,.75,.65,rock)
 make(cart,0xe6ab77,.57,1.79,0,.35,.36,.35,rock)
 make(cart,0x9c4225,.57,2.04,0,.48,.13,.48,cyl)
 make(cart,0x72432a,.57,2.17,0,.35,.27,.35,cyl)
 for(const j of [-1,1])make(cart,0x342725,.872,1.83,j*.12,.042,.046,.046,rock)
 const lamp=new T.PointLight(0xffb45b,0,6);scene.add(lamp)
 return (w,p,fronts)=>{
 const room=p?inside(p):-1
 lamp.intensity=room<0?0:10
 if(room>=0)lamp.position.set(houses[room][0],groundY(p.x,p.z)+2.56,houses[room][1])
 fronts.forEach((front,i)=>{
 const [x,z,s]=houses[i]
 const cut=i===room||p&&Math.abs(x-p.x)<1.38*s&&p.z>z&&p.z<z+3.43*s
 front.visible=!cut;rooms[i].visible=!!cut
 })
 cart.visible=!!w.cart
 if(w.cart){
 const c=w.cart;cart.position.set(c.x,0,c.z);cart.rotation.y=c.dir<0?Math.PI:0
 for(const wheel of wheels)wheel.rotation.z=-c.turn*c.dir
 }
 }
}
