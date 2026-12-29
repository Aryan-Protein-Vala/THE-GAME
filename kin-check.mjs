import assert from 'node:assert/strict'
import {realm,join,step,clear,groundY} from './realm.mjs'
import {duelHit} from './hearth.mjs'
import {frontier,wildHit} from './frontier.mjs'
import {assertMoney,backDeposits} from './vault.mjs'
import {maxStamina} from './roles.mjs'
function pair(k=0){
 const w=realm()
 join(w,'A',k);join(w,'B',0)
 step(w,{},.05)
 return [w,w.players.A,w.players.B]
}
for(const mode of ['duel','wild']){
 function test(blade,str){
 const [w,p,q]=pair()
 Object.assign(p,{x:116,z:1,zone:'abyss',yaw:0,blade,stats:{STR:str}})
 Object.assign(q,{x:116,z:2,zone:'abyss',hp:20,duelHP:20})
 if(mode==='duel'){p.duel='B';q.duel='A';duelHit(w,p,'A');return 20-q.duelHP}
 wildHit(w,p,'A');return 20-q.hp
 }
 const b={tier:5,dur:100}
 assert.equal(test(null,0),2);assert.ok(test(null,10)>2)
 assert.ok(test(b,0)>2);assert.equal(test({...b,cursed:true},0),test(b,0)+2)
}
{
 const [w,p,q]=pair()
 Object.assign(p,{duel:'B',x:0,z:0})
 Object.assign(q,{duel:'A',x:1,z:0,stats:{STA:20},stamina:125,act:'parry',left:.4})
 duelHit(w,p,'A')
 assert.equal(q.stamina,maxStamina(q));assert.equal(q.stamina,140)
}
{
 const [w,p,q]=pair(1)
 Object.assign(p,{duel:'B',x:0,z:8,ready:0,untilDuel:100})
 Object.assign(q,{duel:'A',x:0,z:0,ready:0,untilDuel:100})
 for(let i=0;i<7;i++)step(w,{A:{action:i?'':'strike'}},.05)
 assert.ok(p.shot);assert.equal(q.duelHP,undefined)
 for(let i=0;i<10;i++)step(w,{},.05)
 assert.equal(q.duelHP,6);assert.ok(!p.shot)
}
{
 const [w,p]=pair()
 Object.assign(p,{x:116,z:-10,zone:'abyss',ash:5,deeds:-5000})
 frontier(w,p,'A','use');assert.equal(p.deeds,-4500)
 p.z=12;frontier(w,p,'A','rift');assert.ok(clear(p.x,p.z));assert.equal(p.y,groundY(p.x,p.z))
 const z=p.z;step(w,{A:{z:-1}},.05);assert.ok(p.z<z)
}
{
 const w=realm()
 w.cash.Elders-=48
 w.profiles=Array.from({length:8},(_,i)=>[i,{coins:6}])
 const profiles=w.profiles.map(([,p])=>p)
 backDeposits(w,profiles);backDeposits(w,profiles);assert.equal(w.advanced,48)
 let n=0
 for(let i=0;i<3;i++){
 for(let t=0;t<4000;t++){step(w,{},.05);assertMoney(w)}
 assert.ok(w.trade>n);n=w.trade
 }
 console.log('Eight offline savers, 600 seconds,',w.trade,'shipments,',w.stage,'works')
 w.cash.Elders++;assert.throws(()=>assertMoney(w))
}
console.log('Shared combat, ranged casting, guard, return portal and penance passed')
import {items} from './items.mjs'
{
 const [w,p]=pair(3)
 Object.assign(p,{maker:'Beryl',x:9,z:-2,blade:{dur:14,max:100},ore:6,runes:2})
 items(w,p,'reinforce');items(w,p,'reinforce')
 assert.deepEqual([p.ore,p.runes,p.blade.max,p.blade.dur,p.blade.reinforced],[3,1,125,125,'Beryl'])
}
{
 const [w,p,q]=pair()
 const f=w.foes[0]
 Object.assign(p,{x:f.x,z:f.z+.5,act:'parry',left:.6,stats:{STA:20},stamina:125})
 Object.assign(q,{x:f.x+.8,z:f.z})
 f.wind=.01;f.radius=3
 step(w,{},.05);assert.equal(q.hp,6);assert.equal(p.stamina,140)
}
