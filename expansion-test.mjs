import assert from 'node:assert/strict'
import {realm,join,step,groundY,motion} from './realm.mjs'
import {grow,xp,damage} from './stats.mjs'
import {frontier,wildHit,council} from './frontier.mjs'
import {work} from './hearth.mjs'
import {assertMoney} from './vault.mjs'
const w=realm();join(w,'A',1);join(w,'B',3)
const {A:a,B:b}=w.players
step(w,{},.05)
motion(a,.05,true);assert.ok(a.y>0)
a.vx=4;motion(a,.05,false);assert.ok(a.vx<4)
for(let i=0;i<25;i++)motion(a,.05,false)
assert.equal(a.y,0);assert.ok(groundY(0,-15)>groundY(0,0))
xp(a,40);grow(w,a,'stat1',.05);assert.equal(a.points,4)
a.guards=5;a.mined=10;a.works=2;grow(w,a,'',.05)
assert.ok(a.hidden.Composure&&a.hidden.Persistence&&a.hidden.Dignity)
let f=w.foes[0];Object.assign(a,{x:f.x,z:f.z+4})
grow(w,a,'skill1',.05);assert.ok(a.bolt&&a.mana<60)
for(let i=0;i<8;i++)grow(w,a,'',.05)
assert.ok(f.dead)
const foe=w.foes[1];Object.assign(b,{x:foe.x,z:foe.z+2})
grow(w,b,'skill2',.05);grow(w,b,'',.05);assert.equal(foe.hp,2)
damage(w,a,w.foes[6],6);assert.ok(w.foes[6].enraged)
Object.assign(a,{x:0,z:-31,inv:0,yaw:0})
frontier(w,a,'A','rift');assert.equal(a.zone,'abyss')
Object.assign(b,{deeds:-5000,ore:10,runes:5});frontier(w,b,'B','')
assert.equal(b.zone,'abyss')
Object.assign(b,{inv:0,z:13,hp:2});a.inv=0;wildHit(w,a,'A')
assert.equal(b.ore,6);assert.equal(b.runes,3)
b.ash=5;b.z=-10;frontier(w,b,'B','use');assert.equal(b.deeds,-4500)
b.z=12;frontier(w,b,'B','rift');assert.equal(b.zone,'alderfall')
w.tax=15;council(w,100);assert.ok(w.morale<30)
b.z=-13;b.x=0;frontier(w,b,'B','claim');assert.equal(w.tax,0)
a.maker='Light';b.maker='Dark';a.enlisted=b.enlisted=true;a.deeds=5100;b.deeds=-5500;w.nextWar=w.time;council(w,.05)
assert.equal(w.war.light,'A');a.x=196;a.z=0;w.time+=91;council(w,.05);assert.equal(w.era,'Golden')
a.x=6;a.z=8;a.maker='Smith';a.taxCarry=9900
w.market=[{owner:'Smith',item:null,till:7}];w.cash.Elders-=7;work(w,a,'A','collect')
assert.equal(a.coins,6);assertMoney(w)
console.log('Jump, progression, casting, boss, Rift, loot, penance, tax, rebellion and siege passed')
