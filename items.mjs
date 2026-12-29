import {dist} from './map.mjs'
export const plots=[[-6,8],[10,12],[-10,12],[112,4],[120,4]]
export const slots={armor:'Iron coat',tool:'Vein pick',accessory:'Moonstone'}
export const itemCommand=a=>typeof a==='string'&&/^(armor|tool|accessory|charter|clerk|dye|reinforce|salvage|enchant[012]|inscribe:[a-zA-Z0-9 -]{2,22}:[a-zA-Z0-9 .,!?-]{1,70})$/.test(a)
export function awaken(p,b){
 if(b.tier<4)return
 p.masterpieces=(p.masterpieces||0)+1
 if(p.masterpieces<=3){p.stats??={};p.stats.DEX=(p.stats.DEX||0)+1}
 if(b.tier===5||Math.random()<.2)b.ego={nature:['noble','greedy','bloodthirsty'][b.serial%3],level:1,kills:0,memories:[]}
}
export function egoPower(p){
 const e=p.blade?.ego
 if(!e||!p.blade.dur)return 0
 if(e.nature==='noble'&&p.deeds<0||e.nature==='bloodthirsty'&&p.deeds>0||e.nature==='greedy'&&!p.coins)return -1
 return e.level
}
export function rememberKill(w,p,f){
 const e=p.blade?.ego
 if(!e||!p.blade.dur)return
 e.level=Math.min(6,1+Math.floor(++e.kills/4))
 e.memories.unshift((f.kind||'Wisp')+' · day '+Math.floor(1+w.time/216));e.memories.length=Math.min(5,e.memories.length)
 p.msg=p.blade.name+' whispers “'+(egoPower(p)<0?'Your path defies my oath.':e.nature==='greedy'?'Where is my gold?':e.nature==='noble'?'Stand between them and the dark.':'Again. I hunger.')+'”'
}
export function storefront(w,owner){return w.stores?.find(s=>s.owner===owner)}
export function staffed(w,s){return !s||s.paid>w.time||Object.values(w.players).some(p=>p.maker===s.owner&&dist(p,s)<4)}
export function items(w,p,a){
 const tell=msg=>{p.msg=msg;p.until=w.time+4}
 if(!itemCommand(a)||p.forge||p.left>0)return
 const b=p.blade
 if(a.startsWith('inscribe:')){
 if(!p.maker||b?.maker!==p.maker||b.tier<4||b.lore)return tell('Only the original maker may inscribe a masterpiece once')
 const [,name,lore]=a.split(':')
 b.name=name;b.lore=lore;return tell('Inscription sealed')
 }
 if(a==='charter'||a==='clerk'||a==='dye'){
 if(!p.maker)return tell('Use a persistent character')
 w.stores??=[]
 const s=storefront(w,p.maker)
 if(a==='charter'){
 if(s)return tell('You already hold a charter')
 const spot=plots.map(([x,z])=>({x,z})).find(q=>dist(p,q)<3&&!w.stores.some(v=>dist(q,v)<1))
 if(!spot||p.coins<4)return tell('Visit an open plot with 4 crowns')
 p.coins-=4;w.cash.Elders+=4;w.stores.push({...spot,owner:p.maker,dye:0,paid:0})
 return tell('Charter sealed • List your blade with M')
 }
 if(!s||dist(p,s)>3)return tell('Visit your stall')
 if(a==='dye'){s.dye=(s.dye+1)%3;return tell('Awning changed')}
 if(!p.coins)return tell('A day of wages costs 1 crown')
 const worker=w.bots.find(b=>!w.stores.some(t=>t!==s&&t.clerk===b.name&&t.paid>w.time)&&(!s.clerk||s.paid<=w.time||s.clerk===b.name))
 if(!worker)return tell('No free clerk')
 worker.purse++;p.coins--;s.clerk=worker.name;s.paid=Math.max(w.time,s.paid)+216
 return tell(worker.name+' takes orders for a day')
 }
 if(dist(p,{x:9,z:-2})>3)return tell('Visit the eastern forge')
 if(a==='reinforce'){
 if(p.k!==3)return tell('A blacksmith must wield the forge hammer')
 if(!b||b.reinforced)return tell('Equip an unreinforced blade')
 if(p.ore<3||p.runes<1)return tell('Reinforcement costs 3 ore and 1 rune')
 p.ore-=3;p.runes--;b.max+=25;b.dur=b.max;b.reinforced=p.maker||'Alderfall'
 p.smith=(p.smith||0)+1
 return tell('Hammer sealed • +25 integrity, fully repaired')
 }
 if(a==='salvage'){
 if(!(p.shards>=3))return tell('Three shards make two ore')
 p.shards-=3;p.ore+=2;return tell('Salvage smelted')
 }
 if(a.startsWith('enchant')){
 if(p.k!==1||!b?.dur||p.runes<3)return tell('An elf needs a working blade and 3 runes')
 p.runes-=3;b.rune=['Frost','Leech','Ward'][+a.at(-1)];return tell(b.rune+' bound to '+b.name)
 }
 if(p.ore<2||p.runes<1)return tell('Bring 2 ore and 1 rune')
 if(p[a]?.dur)return tell('That slot already holds working gear')
 p.ore-=2;p.runes--;p[a]={name:slots[a],dur:40};return tell(slots[a]+' equipped')
}
