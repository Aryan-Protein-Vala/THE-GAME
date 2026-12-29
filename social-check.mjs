import assert from 'node:assert/strict'
import {realm,join,step} from './realm.mjs'
import {people,bond,relation,action,price} from './bonds.mjs'
const w=realm();join(w,'A',2);join(w,'B',0)
const p=w.players.A
function tick(n,action=''){
 for(let i=0;i<n;i++){
 step(w,{A:{action:i===0?action:''}},.05)
 let values=[...Object.values(w.cash),...w.bots.map(b=>b.purse),...Object.values(w.players).map(p=>p.coins)]
 assert.equal(values.reduce((a,b)=>a+b),90);assert.ok(Math.min(...values)>=0)
 }
}
tick(1)
const lark=w.locals.at(-1)
p.ore=10;p.runes=5
tick(20,'hand:14');tick(20,'gift:14')
assert.equal(bond(p,lark).quest,'hunter')
assert.equal(relation(bond(p,lark)),'Friend')
assert.equal(relation(bond(w.players.B,lark)),'Stranger')
p.kills+=2;tick(20,'talk:14');assert.equal(p.talents.hunter,true)
const watch=w.locals[3];p.x=watch.x;p.z=watch.z+1
const witness=w.bots[0]
Object.assign(witness,{x:p.x+2,z:p.z,wait:8})
tick(15,'hurt:13')
assert.equal(watch.vital,4);assert.equal(relation(bond(p,watch)),'Enemy');assert.ok(bond(p,witness).trust<0)
tick(50);assert.ok(p.hp<6)
tick(15,'hurt:13');assert.ok(watch.down>w.time)
assert.ok(p.deeds<0&&p.wanted>w.time);p.inv=5;p.x=watch.x;p.z=watch.z+1
tick(20,'aid:13');assert.equal(watch.vital,8)
tick(20,'reconcile:13');assert.equal(bond(p,watch).quest,'mercy')
tick(20,'reconcile:13');assert.equal(bond(p,watch).attacks,0)
p.x=0;p.z=16;tick(4000);assert.ok(w.shops.length>=2)
for(let i=0;i<2;i++){
 const giver=people(w)[i===0?10:12]
 p.x=giver.x;p.z=giver.z+1
 tick(20,'hand:'+(i===0?10:12));tick(20,'gift:'+(i===0?10:12))
 if(i===0)p.sales=(p.sales||0)+1;else p.works++
 tick(20,'talk:'+(i===0?10:12));assert.ok(p.talents[giver.nature])
}
const s=w.shops.find(s=>s.stock>0)
const owner=w.bots.find(b=>b.name===s.owner)
p.x=s.x;p.z=s.z;let gold=price(p,owner)
w.cash.Elders-=gold;p.coins+=gold
let sales=s.sales;action(w,p,'A',owner,'buy');assert.equal(s.sales,sales+1);assert.equal(p.coins,0);tick(10)
console.log('Three personal quests, witnesses, retaliation, recovery, amends and',w.shops.length,'shops verified.')
import {allies} from './bonds.mjs'
assert.equal(allies(p).length,3)
w.foes[6].dead=25;p.x=0;p.z=-31;p.runes=3;tick(20,'use')
assert.equal(p.covenant.length,3)
p.hp=1;w.foes[0].dead=0;w.foes[0].hp=3;w.foes[0].x=0;w.foes[0].z=-28
tick(2,'call');assert.equal(p.hp,4);assert.ok(w.foes[0].dead)
console.log('Three-ally ending and Starcall verified.')
