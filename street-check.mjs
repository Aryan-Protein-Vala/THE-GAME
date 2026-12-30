import assert from 'node:assert/strict'
import {realm,join,step} from './realm.mjs'
import {mines,houses,trees,inside} from './map.mjs'
import {walkable,streetAction,bump} from './street.mjs'

function setup(){
 const w=realm()
 join(w,'A',3)
 const p=w.players.A
 const tick=(action='',x=0,z=0)=>step(w,{A:{action,x,z,run:true}},.05)
 tick()
 return {w,p,tick}
}
{
 const {w,p,tick}=setup()
 for(const [x,z] of [...trees,...mines])assert(!walkable(w,x,z))
 for(const [i,[x,z,s]] of houses.entries()){
 for(let j=3.25;j>=0;j-=.05)assert(walkable(w,x,z+j*s),'Blocked entrance '+i)
 assert(!walkable(w,x+3*s,z))
 assert(!walkable(w,x,z-1.35*s))
 Object.assign(p,{x,z})
 assert.equal(inside(p),i)
 assert(streetAction(w,p))
 }
 Object.assign(p,{x:-4,z:11})
 for(let j=0;j<14;j++)tick('',0,-1)
 assert(p.z>=10.12&&p.z<10.6)
 tick('use');for(let i=0;i<18;i++)tick()
 assert(walkable(w,-4,9))
 Object.assign(p,{x:-4,z:9})
 w.stock[0]=.01;tick()
 assert(w.stock[0]>0)
}
for(const burn of [true,false]){
 const {w,p,tick}=setup()
 function use(x,z,n){
 Object.assign(p,{x,z,left:0,walkX:0,walkZ:0})
 tick('use');for(let i=0;i<18;i++)tick()
 assert.equal(p.case,n,p.msg)
 }
 use(-4,10.5,1)
 use(9,-6,2)
 use(-9,-6,3)
 if(burn)use(9,-6,5)
 else use(-1.55,13,4)
 assert.equal(p.bonds.Lark.trust,burn?-2:2)
 assert.equal(p.ore,burn?5:2)
}
{
 const {w,p,tick}=setup()
 Object.assign(p,{x:w.cart.x-2,z:w.cart.z})
 for(let i=0;i<58;i++)tick()
 assert(p.vz<0||p.z<.85)
 Object.assign(p,{x:w.cart.x,z:w.cart.z+1.5})
 tick('use');assert(p.riding)
 join(w,'B',1)
 Object.assign(w.players.B,{x:w.cart.x,z:w.cart.z+1.5})
 step(w,{B:{action:'use'}},.05)
 assert(!w.players.B.riding)
 const start=p.x
 for(let i=0;i<15;i++)tick()
 assert(p.riding&&p.x<start)
 tick('use');assert(!p.riding&&walkable(w,p.x,p.z))
}
{
 const {w,p}=setup(),b=w.locals[1]
 bump(w,p,'A',b)
 assert(!b.angry&&b.bark)
 w.time+=2
 bump(w,p,'A',b)
 assert.equal(b.angry,'A')
 assert.equal(p.bonds[b.name].trust,-1)
}
console.log('Solid veins, delayed respawn, ten entrances, both endings, cart, shoves and grudges passed')
