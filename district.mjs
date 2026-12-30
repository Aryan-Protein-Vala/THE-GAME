import {inside,houses,dist,clear} from './map.mjs'
import {walkable,rooms,desk} from './street.mjs'
import {bond,people,link,maxHP} from './bonds.mjs'
import {deed,say,sees,report} from './hearth.mjs'
import {damage,xp} from './stats.mjs'

// A single world object moves between street, carrier and flight. No inventory copy.
const cargo=[[-3,14],[4,13,0],[8,6,1],[-12,10,2],[12,-10],[18,8,8],[-17,-7],[9,20],[3,24,9],[-7,-11,3],[16,-20],[-20,16,6]]
export const commands=a=>typeof a==='string'&&/^(orderJob(?:[0-9]|1[0-5])|quitJob|turnIn|ship|weigh[234]|lift|castoff|clinch|inspect|resolve[01]|career[0-3]|practice|glyph[0-2]|untrack|tale[0-5]|peace|sweep|lunge)$/.test(a)
const closest=(arr,p,r)=>arr.filter(b=>dist(p,b)<r).sort((a,b)=>dist(p,a)-dist(p,b))[0]
export const held=(w,id)=>w.cargo?.find(o=>o.by===id)
export const nearby=(w,p)=>closest((w.cargo||[]).filter(o=>!o.by&&!o.gone&&!o.fly),p,2.15)
const front=(p,b)=>Math.cos(Math.atan2(b.x-p.x,b.z-p.z)-p.yaw)
function trust(w,p,b,n,text){
 const r=bond(p,b)
 r.trust=Math.max(-10,Math.min(10,r.trust+n))
 r.notes.unshift({text,time:Math.floor(w.time)});r.notes.length=Math.min(r.notes.length,7)
}
function reset(o){Object.assign(o,{x:o.homeX,z:o.homeZ,by:'',gone:0,fly:0,loot:false,taken:false,hp:2})}
function smash(w,o,p){
 o.by='';o.fly=0;o.burst=w.time;o.loot=true;o.gone=0
 if(p){p.broken=(p.broken||0)+1;say(w,p,'Wood splits • Y to collect the contents')}
}
function steal(w,p,id,o){
 if(o.owner==null||o.taken)return
 o.taken=true
 const owner=w.bots[o.owner]
 const witness=closest(people(w).filter(b=>!(b.down>w.time)&&sees(p,b)),p,p.sneaking?3:8)
 if(!witness)return say(w,p,'Nobody saw you take '+owner.name+'’s cargo.')
 witness.bark='Thief! That belongs to '+owner.name+'!';witness.barkUntil=w.time+4
 trust(w,p,owner,-2,'You took my shipment. '+witness.name+' saw it.')
 trust(w,p,w.bots[owner.family],-1,'You stole from my family.')
 deed(w,p,-80,'Witnessed theft');report(w,p,id)
 p.inquiry={owner:o.owner,witness:witness.name}
 say(w,p,witness.name+' raised the alarm. Bring 2 ore to the Watch archive for restitution.')
}
export function district(w,dt){
 w.cargo??=cargo.map(([x,z,owner],i)=>({x,z,homeX:x,homeZ:z,owner,hp:2,weapon:i%3===0}))
 for(const [i,b] of w.bots.entries()){b.family=i^1;b.home=[6,6,5,5,8,8,4,4,7,7][i]}
 for(const o of w.cargo){
 if(o.gone){if(w.time>=o.gone)reset(o);continue}
 if(o.by){
 const p=w.players[o.by]
 if(!p||p.zone!=='alderfall'||inside(p)>=0||p.riding||p.duel){reset(o);continue}
 o.x=p.x;o.z=p.z;continue
 }
 if(o.fly){
 const x=o.x+o.dx*dt,z=o.z+o.dz*dt
 const f=closest(w.foes.filter(f=>!f.dead),{x,z},1.05)
 if(f||!walkable(w,x,z)||inside({x,z})>=0||o.fly<=w.time){
 const p=w.players[o.thrower]
 if(f&&p){f.stun=w.time+1.8;f.wind=0;damage(w,p,f,4)}
 smash(w,o,p)
 }else{o.x=x;o.z=z}
 }
 }
 for(const [id,p] of Object.entries(w.players)){
 const f=w.foes[p.grip]
 if(f&&f.holder===id){
 if(f.dead||p.zone!=='alderfall'||inside(p)>=0||p.riding||p.gripEnd<w.time||dist(p,f)>3){
 f.holder='';delete p.grip
 }else{
 const x=p.x+Math.sin(p.yaw)*1.1,z=p.z+Math.cos(p.yaw)*1.1
 if(clear(x,z)){f.x=x;f.z=z}
 f.stun=w.time+.35;f.wind=0
 }
 }
 if(p.tradePath===2&&p.quarry!=null&&p.zone==='alderfall'&&!p.duel){
 const q=w.foes[p.quarry]
 if(!q||q.dead){delete p.quarry;delete p.snare}
 else if(p.snare&&dist(p.snare,q)<1.7){
 q.stun=w.time+4;q.wind=0;delete p.snare;delete p.quarry
 finish(w,p,2,'Caught a live wisp');p.runes+=2
 }
 }
 }
 for(const f of w.foes)if(f.holder&&!w.players[f.holder])f.holder=''
}
export function impact(w,f,dt){
 if(!f.slam||f.dead)return
 const p=w.players[f.slam]
 if(!p||f.slamEnd<w.time){f.slam='';return}
 const x=f.x+(f.vx||0)*dt,z=f.z+(f.vz||0)*dt
 const o=nearby(w,{x,z})
 if(!walkable(w,x,z)||inside({x,z})>=0||o&&!o.loot&&dist(o,{x,z})<1.15){
 if(o&&!o.loot&&dist(o,{x,z})<1.15)smash(w,o,p)
 f.vx=f.vz=0;f.slam='';damage(w,p,f,4);say(w,p,'Collision • +4 damage')
 }
}
export function crack(w,p,id){
 const o=nearby(w,p)
 if(!o||o.loot||front(p,o)<.2||inside(p)>=0)return
 steal(w,p,id,o)
 o.hp-=p.k>=2?2:1;o.hit=w.time
 if(o.hp<=0)smash(w,o,p)
}
export function clinch(w,p,id){
 const held=w.foes[p.grip]
 if(held&&held.holder===id){
 held.holder='';delete p.grip;p.throws=(p.throws||0)+1
 held.vx=20*Math.sin(p.yaw);held.vz=20*Math.cos(p.yaw)
 held.slam=id;held.slamEnd=w.time+.6;held.stun=w.time+1
 damage(w,p,held,1);return
 }
 const f=closest(w.foes.filter(f=>!f.dead&&!f.holder&&f.max<=3&&front(p,f)>.1),p,2.4)
 if(!f)return say(w,p,'Face a lesser wisp within two metres.')
 if(p.stamina<18)return say(w,p,'Rest before grappling.')
 p.stamina-=18;p.grip=w.foes.indexOf(f);p.gripEnd=w.time+3;f.holder=id;f.wind=0;f.stun=w.time+.35
 say(w,p,'Turn with movement • H again to throw into a wall or crate')
}
export const trades=['Vanguard','Arcanist','Tracker','Blacksmith']
export const tradesInfo=[
 'Perfect guard with F, then hit the staggered wisp before the opening closes.',
 'At the observatory memorize the sequence. Repeat it at the frost chapel.',
 'Scout a live wisp, set a snare with I and lure it across your trap.',
 'Take two ore to Bram’s coals. Strike three times in the gold zone.'
]
function finish(w,p,i,text){
 p.mastery??=[0,0,0,0];const level=++p.mastery[i]
 xp(p,25+Math.min(50,level*5))
 if(i===0)p.oil=w.time+80
 if(i===1){p.runes+=3;p.mana=100}
 if(i===3){if(p.blade)p.blade.dur=p.blade.max;else if(p.tool)p.tool.dur=Math.max(8,p.tool.dur);else p.tool={dur:8}}
 say(w,p,text+' • '+trades[i]+' '+level+' • '+['80s sharpened edge','Mana restored, 3 runes','2 runes','Repaired blade or crafted a pick'][i])
}
export function counter(w,p,f){
 if(p.tradePath===0&&p.guardMark===w.foes.indexOf(f)&&p.riposte>w.time){
 delete p.guardMark;finish(w,p,0,'Counterstrike')
 }
}
export const heat=(w,p)=>.5+.5*Math.sin((w.time-p.heatAt)*(2.4+(p.hits||0)*.55))
export const runes=['Sun','Tide','Thorn']
function practice(w,p,a){
 const room=inside(p),msg=t=>say(w,p,t)
 if(p.tradePath===0)return msg(tradesInfo[0])
 if(p.tradePath===1){
 if(room===9){
 if(!p.pattern)p.pattern=Array.from({length:3+Math.min(4,p.mastery?.[1]||0)},()=>Math.floor(Math.random()*3))
 p.glyphs=0;return msg(p.pattern.map(x=>runes[x]).join(' • '))
 }
 if(room!==8||!p.pattern)return msg('Memorize a constellation at the northeast observatory.')
 if(!a.startsWith('glyph'))return msg('Press 7 Sun, 8 Tide or 9 Thorn in order.')
 if(+a.at(-1)!==p.pattern[p.glyphs]){p.glyphs=0;return msg('The light goes out. Try again from the beginning.')}
 if(++p.glyphs===p.pattern.length){delete p.pattern;return finish(w,p,1,'Constellation restored')}
 return msg('Aligned '+p.glyphs+' / '+p.pattern.length)
 }
 if(p.tradePath===2){
 if(room>=0)return msg('Lay snares outdoors.')
 if(p.quarry==null){
 const list=w.foes.slice(0,6).filter(f=>!f.dead)
 const f=closest(list,p,100)
 if(!f)return msg('All tracks are cold.')
 p.quarry=w.foes.indexOf(f);return msg('Tracks marked • I to lay your snare')
 }
 p.snare={x:p.x,z:p.z};return msg('Snare armed • Lead the marked wisp here')
 }
 if(room!==1||dist(p,desk(1))>2.2)return msg('Stand by the coals inside Bram’s smithy.')
 if(!p.heatAt){
 if(p.ore<2)return msg('You need two ore.')
 p.ore-=2;p.heatAt=w.time;p.hits=0;return msg('Strike with I in the gold zone.')
 }
 if(Math.abs(heat(w,p)-.72)>.14){p.hits=0;return msg('Cold strike • Start the rhythm again')}
 if(++p.hits===3){delete p.heatAt;return finish(w,p,3,'Tempered steel')}
 p.heatAt=w.time;msg('Good strike • '+p.hits+' / 3')
}

// Each investigation has a physical trail, a decision, and a personal aftermath.
export const tales=[
 ['The flour tax',6,0,2,0,8,'Tova found black sand in the bread. Someone has been weighing sacks down.','The receipt bears Moss’s mark. His debt comes due tonight.','Expose the false weights','Erase the invoice','The bakers get their flour back.','Moss slips you three ore under the table.'],
 ['A coat for two',5,4,8,3,2,'Iris stitched two names into one coat. The lining smells of medicine.','Oren sold the winter cloth to pay for his sister’s cure.','Give the coat to Iris','Protect Oren’s secret','Iris sends a wool wrap for the pass.','Oren keeps his job and shares his ore.'],
 ['The counterfeit star',9,1,0,5,4,'A brass star spins against the sky. Someone filed off the maker’s name.','Sable forged an omen to keep Pip from the northern ruins.','Show Pip the forgery','Keep the warning alive','Pip redraws a true chart.','Sable packs provisions for your silence.'],
 ['The drowned patrol',3,8,4,6,7,'Edda’s name appears among the dead. She signed the next page herself.','Finn made his sister disappear from the rolls to save her from conscription.','Restore her name','Leave her off the rolls','Edda can hold land again.','Finn entrusts you with the patrol cache.'],
 ['The last delivery',7,2,5,9,8,'An unopened parcel hums when it faces the inn. Vale was paid twice to lose it.','The parcel holds the deed to the weaver’s lodge. Moss has a buyer.','Return the deed','Sell it to Moss','The loom stays in the family.','A buyer claims the old loom.'],
 ['A bell without a tongue',2,9,1,1,3,'A splinter of bronze vibrates under a floorboard at midnight.','Iris hid the bell clapper to stop the guild calling miners back into the dark.','Recast the clapper','Melt it into picks','Rune hears the dawn bell again.','Iris distributes the new tools.']
]
export const caches=[
 [-24,14,'Below the mill','A wet note reads “Moss counts stones as grain.”'],
 [-29,-1,'Bridge keeper','Three toll tokens sit beneath a loose plank.'],
 [2,-31,'Before the bell','A bronze shaving still hums in your palm.'],
 [19,15,'Watch perimeter','A brass badge bears Edda’s name.'],
 [-16,19,'Fence post','Tova scratched six unpaid names into the post.'],
 [14,22,'Caravan gate','An empty sleeve carries the scent of moon tea.'],
 [0,29,'Southern road','A cartwheel hides the old guild seal.'],
 [24,-12,'Fallen lantern','A folded chart shows a star made of brass.'],
 [-10,-24,'Broken ground','A stone marked with both siblings’ initials.'],
 [12,5,'The eastern wall','A merchant’s purse contains a tiny rune.'],
 [-16,-11,'Last call','The innkeeper keeps a list of every fight.'],
 [31,12,'Outer trail','The last page of a child’s atlas.']
]
export function lead(p){
 const t=tales[p.tale]
 if(!t||p.ends?.[p.tale]!=null)return
 const stage=p.chapter||0,i=t[1+Math.min(stage,2)],d=desk(i)
 return {name:t[0],i,stage,...(inside(p)===i?d:{x:houses[i][0],z:houses[i][1]+houses[i][2]*3.22})}
}
export const cacheAt=p=>caches.findIndex(([x,z],i)=>!p.found?.includes(i)&&Math.hypot(x-p.x,z-p.z)<2)
export function investigate(w,p,id,a){
 const msg=t=>say(w,p,t),room=inside(p)
 if(p.zone!=='alderfall'||p.watch||p.duel||p.riding)return msg('Return to the village first.')
 if(a.startsWith('orderJob')||['quitJob','turnIn','ship'].includes(a))return post(w,p,id,a)
 if(a==='untrack'){delete p.tale;delete p.chapter;return}
 if(a.startsWith('career')){
 delete p.snare;delete p.quarry;p.tradePath=+a.at(-1);return msg(trades[p.tradePath]+' • '+tradesInfo[p.tradePath])
 }
 if(a.startsWith('tale')){
 const n=+a.at(-1)
 if(p.ends?.[n]!=null)return msg('That story has ended.')
 p.tale=n;p.chapter=p.pages?.[n]||0
 return msg(tales[n][0]+' • '+rooms[lead(p).i])
 }
 if(a==='practice'||a.startsWith('glyph'))return practice(w,p,a)
 if(a==='peace')return settle(w,p)
 if(a==='inspect'||a.startsWith('resolve')||a.startsWith('weigh')){
 const plant=herbAt(w,p)
 if(room<0&&plant>=0&&a==='inspect'){
 w.picked??={};w.picked[plant]=w.time+75;p.herbs=(p.herbs||0)+1;p.gathered=(p.gathered||0)+1
 p.hp=Math.min(maxHP(p),p.hp+1);return msg('Moonflower • +1 health • '+p.herbs+' gathered')
 }
 if(room===3&&p.inquiry&&a==='inspect'){
 if(p.ore<2)return msg('Restitution requires two ore.')
 const b=w.bots[p.inquiry.owner];p.ore-=2;b.load+=2
 trust(w,p,b,1,'You paid restitution at the archive.')
 delete p.inquiry;p.wanted=0
 if(w.bots[7].angry===id){w.bots[7].angry='';w.bots[7].wind=0}
 return msg('Case closed. '+b.name+' received your ore.')
 }
 const i=cacheAt(p)
 if(i>=0&&a==='inspect'&&room<0){
 p.found??=[];p.found.push(i);p.runes++;xp(p,15)
 if(p.found.length===caches.length){p.cores=(p.cores||0)+2;deed(w,p,250,'Mapped every secret')}
 return msg(caches[i][3])
 }
 if(p.tale===4&&p.chapter===1&&room===7&&dist(p,desk(7))<=2.2&&a==='inspect'){
 p.delivery=w.time+32;return msg('The parcel is warm. Stillwater Inn • 32 seconds.')
 }
 const q=lead(p)
 if(!q)return msg('Choose a story in the field journal • U')
 if(room!==q.i||dist(p,desk(room))>2.2)return msg('Search the table inside '+rooms[q.i])
 const t=tales[p.tale]
 if(q.stage<2){
 if(q.stage===1){
 const h=(8+w.time/9)%24
 if(p.tale===0){
 if(p.retry>w.time)return msg('The clerk is checking your count.')
 if(a!=='weigh3'){
 if(a.startsWith('weigh')){p.retry=w.time+5;return msg('The scales disagree. Count again in five seconds.')}
 return msg(obstacle(w,p))
 }
 }else if(a!=='inspect')return
 if(p.tale===1){if((p.herbs||0)<2)return msg(obstacle(w,p));p.herbs-=2}
 if(p.tale===2&&!p.mastery?.[1]||p.tale===3&&!p.found?.includes(3)||p.tale===4&&!(p.delivery>w.time)||p.tale===5&&h>=5&&h<21)return msg(obstacle(w,p))
 }else{
 if(a!=='inspect')return
 if(p.tale===4)p.delivery=w.time+32
 }
 p.pages??={};p.pages[p.tale]=++p.chapter;xp(p,15)
 return msg(t[6+q.stage])
 }
 if(!a.startsWith('resolve'))return msg('Choose a side • 5 '+t[8]+' or 6 '+t[9])
 const n=+a.at(-1)
 p.ends??={};p.ends[p.tale]=n
 const ally=w.bots[t[4+n]],other=w.bots[t[5-n]]
 trust(w,p,ally,2,t[10+n]);trust(w,p,other,-1,t[8+n])
 link(ally,other,-1);deed(w,p,n?-30:80,t[8+n]);xp(p,65)
 if(n)p.ore+=3;else p.runes+=2
 if(Object.keys(p.ends).length===tales.length){p.cores=(p.cores||0)+1;xp(p,200)}
 delete p.tale;delete p.chapter
 return msg(t[10+n]+' • '+(n?'3 ore':'2 runes'))
 }
 if(room>=0)return msg('Head outdoors first.')
 if(a==='clinch')return clinch(w,p,id)
 const carrying=held(w,id),o=nearby(w,p)
 if(carrying){
 const x=p.x+Math.sin(p.yaw)*1.46,z=p.z+Math.cos(p.yaw)*1.46
 if(a==='castoff'){
 carrying.by='';carrying.fly=w.time+.57;carrying.dx=Math.sin(p.yaw)*13;carrying.dz=Math.cos(p.yaw)*13;carrying.thrower=id
 return
 }
 if(!walkable(w,x,z)||inside({x,z})>=0)return msg('Face open ground to set it down.')
 Object.assign(carrying,{by:'',x,z});return
 }
 if(!o||a!=='lift')return msg('Approach a wooden crate • Y to lift')
 if(o.loot){
 if(o.weapon){
 if(p.blade&&p.reserve)return msg('Free a weapon slot first.')
 if(p.blade)p.reserve=p.blade
 p.blade={name:'Dock knife',maker:'Quartermaster',serial:w.serial=(w.serial||0)+1,tier:0,dur:24,max:24}
 msg('Equipped dock knife • 24 durability')
 }else{p.ore++;p.runes++;msg('Salvaged ore and a rune')}
 o.gone=w.time+110;return
 }
 steal(w,p,id,o);o.by=id;msg('Y set down • H throw • Stay outdoors')
}
export function settle(w,p){
 const b=w.brawl
 if(!b||b.over||inside(p)!==2)return say(w,p,'No dispute here. Visit Stillwater Inn after dusk.')
 const [a,c]=b.pair.map(i=>w.bots[i])
 if(!b.fight)return say(w,p,'Wait for both rivals to arrive.')
 if(p.runes<1)return say(w,p,'Offer a rune to settle their tab.')
 p.runes--;b.over=true;link(a,c,3)
 for(const v of [a,c])trust(w,p,v,1,'You ended our fight at the inn.')
 deed(w,p,60,'Brokered peace');xp(p,30);say(w,p,'The rivals shake hands. Both remember you.')
}

export const herbs=[[-20,12],[19,20],[-7,24],[16,-11],[-13,-12],[8,17],[2,-11]]
export const herbAt=(w,p)=>herbs.findIndex(([x,z],i)=>!(w.picked?.[i]>w.time)&&Math.hypot(p.x-x,p.z-z)<1.85)
export function obstacle(w,p){
 if(p.chapter!==1)return ''
 const h=(8+w.time/9)%24
 switch(p.tale){
 case 0:return '12 sacks weigh 15 stones. Each should weigh 1. How many extra stones?'
 case 1:return (p.herbs||0)<2?'Gather two moonflowers. Look for violet petals beside the southern roads.':'Brew a remedy with two flowers'
 case 2:return !p.mastery?.[1]?'Restore a constellation as an Arcanist. U → Trades':'Compare the restored constellation'
 case 3:return !p.found?.includes(3)?'Recover Edda’s badge west of the Watch at (19, 15).':'Present the recovered badge'
 case 4:return p.delivery>w.time?'Deliver to the inn in '+Math.ceil(p.delivery-w.time)+'s':'Parcel cold. Search Caravan house again to restart the run.'
 case 5:return h<5||h>=21?'Read the bronze by starlight':'Return between 21:00 and 05:00'
 }
 return ''
}
export function objective(w,p){
 const q=lead(p)
 if(!q||p.chapter!==1)return q
 if(p.tale===3&&!p.found?.includes(3))return {...q,x:19,z:15,detour:'Watch perimeter'}
 if(p.tale===1&&(p.herbs||0)<2){
 const bud=closest(herbs.map(([x,z],i)=>({x,z,i})).filter(o=>!(w.picked?.[o.i]>w.time)),p,100)
 if(bud)return {...q,...bud,detour:'Moonflower'}
 }
 const i=p.tale===4&&!(p.delivery>w.time)?7:p.tale===2&&!p.mastery?.[1]?(p.pattern?8:9):null
 if(i==null)return q
 return {...q,i,...(inside(p)===i?desk(i):{x:houses[i][0],z:houses[i][1]+houses[i][2]*3.22})}
}

// A charter records deltas, never spending a veteran's past accomplishments.
export const orders=[
 ['Winter kitchen','Tova', {flowers:3,ore:2}],
 ['Road clearance','Finn',{hunts:3,boxes:2}],
 ['Night school','Pip',{stars:1,flowers:2}],
 ['Ring of iron','Bram',{ore:4,steel:1}],
 ['Live specimens','Edda',{traps:2,hunts:1}],
 ['On the barricade','Kest',{guards:2,counters:1}],
 ['Dock salvage','Vale',{boxes:4,ore:3}],
 ['Brightwater','Orla',{flowers:4,stars:1}],
 ['The apprentice','Iris',{steel:2,forges:1}],
 ['Hunter’s moon','Sable',{traps:3,guards:2}],
 ['Broken chain','Oren',{throws:3,hunts:3}],
 ['A loaded cart','Rune',{cargo:2,ore:4}],
 ['The long watch','Finn',{counters:2,throws:2,traps:1}],
 ['Winter stock','Moss',{cargo:3,flowers:4,steel:1}],
 ['Twin beacons','Anwen',{stars:2,forges:1,hunts:3}],
 ['Keeper of the road','Lark',{steel:1,stars:1,traps:1,counters:1}]
]
export const units={flowers:'flowers gathered',ore:'veins mined',hunts:'kills',boxes:'crates broken',stars:'constellations',steel:'tempers',traps:'captures',guards:'perfect guards',counters:'counters',forges:'blades forged',throws:'wisp throws',cargo:'crates to the guild'}
function totals(p){
 const [counters,stars,traps,steel]=p.mastery||[]
 return {counters,stars,traps,steel,flowers:p.gathered,ore:p.mined,hunts:p.kills,boxes:p.broken,guards:p.guards,forges:p.forged,throws:p.throws,cargo:p.shipped}
}
export function progress(p){
 const c=p.charter
 if(!c)return []
 const current=totals(p)
 return Object.entries(orders[c.index][2]).map(([k,n])=>[k,Math.min(n,(current[k]||0)-(c.start[k]||0)),n])
}
export function post(w,p,id,a){
 if(a.startsWith('orderJob')){
 const i=Number(a.slice(8))
 if(!orders[i])return
 if(p.charter&&p.charter.index!==i)return say(w,p,'Finish this job or abandon it first.')
 p.charter??={index:i,start:totals(p),at:w.time}
 return say(w,p,orders[i][0]+' • U to see the requirements')
 }
 if(a==='quitJob'){delete p.charter;return say(w,p,'Job abandoned')}
 if(a==='ship'){
 const o=held(w,id)
 if(!o||dist(p,{x:-9,z:-2})>3)return say(w,p,'Take an intact crate to the guild entrance.')
 if(o.owner!=null)return say(w,p,'The guild refuses marked cargo.')
 o.by='';o.gone=w.time+125;p.shipped=(p.shipped||0)+1
 w.bots[0].load++;xp(p,10)
 return say(w,p,'Guild received your crate.')
 }
 if(!p.charter||inside(p)!==0||dist(p,desk(0))>2.2)return say(w,p,'Collect your reward at the guildhall table.')
 if(progress(p).some(([,v,n])=>v<n))return say(w,p,'Job unfinished • Check U')
 const {index,at}=p.charter,[name,patron]=orders[index],seconds=Math.ceil(w.time-at)
 p.records??={};p.records[index]=Math.min(p.records[index]??Infinity,seconds)
 w.bestRuns??={}
 if(!w.bestRuns[index]||w.bestRuns[index].seconds>seconds)w.bestRuns[index]={seconds,kin:p.k}
 const b=people(w).find(b=>b.name===patron)
 if(b)trust(w,p,b,1,'You completed '+name+'.')
 delete p.charter
 xp(p,70);p.runes+=2
 if(!p.warden&&Object.keys(p.records).length===orders.length){p.warden=true;p.cores=(p.cores||0)+3;deed(w,p,500,'Ward of Alderfall')}
 say(w,p,name+' • '+seconds+'s • '+patron+' remembers • 2 runes')
}
