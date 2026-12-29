import {siege,petitions,inArena,siegeHit} from './siege.mjs'
import {dist} from './map.mjs'
import {deed,say,report,sees} from './hearth.mjs'
import {maxHP} from './bonds.mjs'
export const alignment=d=>d<=-5000?'Exile':d<=-1000?'Outlaw':d>=5000?'Paragon':d>=1000?'Protector':'Citizen'
export const danger=p=>p.x>70||p.z<=-23
export const portal={x:116,z:12}
function travel(p,abyss){
 Object.assign(p,{x:abyss?116:0,z:abyss?12:-21,zone:abyss?'abyss':'alderfall',vx:0,vz:0,vy:0,inv:4,y:0})
}
export function frontier(w,p,id,a){
 petitions(w,p,id,a)
 if(inArena(p))return
 p.zone??='alderfall'
 if(p.deeds<=-5000&&p.zone!=='abyss'){
 travel(p,true);w.news=id+' was exiled to the Rift';w.newsUntil=w.time+7
 }
 if(a==='rift'&&!p.duel&&p.left<=0){
 if(p.zone==='abyss'){
 if(dist(p,portal)>3)return say(w,p,'Find the south portal')
 if(p.deeds<=-5000)return say(w,p,'Penance • Deliver 5 ash at the northern altar')
 travel(p,false)
 }else if(dist(p,{x:0,z:-31})<3)travel(p,true)
 else say(w,p,'The portal opens beside the north bell')
 }
 if(p.zone==='abyss'&&a==='use'){
 if(dist(p,{x:116,z:-10})<3){
 if((p.ash||0)<5)return say(w,p,'Gather 5 ash from the violet spires')
 p.ash-=5;deed(w,p,Math.min(5000,Math.max(0,-p.deeds)),'Ash penance');p.runes+=2;return say(w,p,'Penance accepted • 2 runes')
 }
 if(dist(p,{x:106,z:0})<3&&p.runes){p.runes--;p.ore+=2;return say(w,p,'Smuggler • Two ore for one rune')}
 if(dist(p,{x:126,z:0})<3&&p.ore>=2&&p.blade){p.ore-=2;p.blade.cursed=true;return say(w,p,'Ash temper • +2 damage in the Rift')}
 if(Math.abs(Math.abs(p.x-116)-7)<2&&Math.abs(Math.abs(p.z)-7)<2&&!(p.ashAt>w.time)){
 p.ash=(p.ash||0)+1;p.ashAt=w.time+6;return say(w,p,'Ash '+p.ash+' • Spires recharge in 6s')
 }
 say(w,p,'Violet spires yield ash • P shows the map key')
 }
 if(a==='steal'&&!(p.theft>w.time)){
 const shop=w.shops.find(s=>dist(p,s)<2.5&&s.stock)
 if(!shop)return say(w,p,'Move closer to a stocked stall')
 shop.stock--;p.theft=w.time+20;p.runes++
 const seen=!w.strike&&w.bots.some(b=>!(b.down>w.time)&&dist(b,p)<(p.sneaking?3:w.patrol>w.time?9:6)&&sees(b,p)&&Math.cos(Math.atan2(p.x-b.x,p.z-b.z)-b.yaw)>0)
 deed(w,p,seen?-350:-50,'Theft from '+shop.owner)
 if(seen)report(w,p,id)
 say(w,p,seen?'Caught stealing • Watch alerted':'Stolen rune • Unseen')
 }
 if(a==='claim'&&dist(p,{x:0,z:-13})<3){
 if(w.morale<30){w.ruler='';w.tax=0;w.morale=55;return say(w,p,'Rebellion • Tax repealed')}
 if(p.deeds>=1000&&!w.ruler)w.ruler=p.maker
 if(w.ruler&&w.ruler===p.maker){w.tax=((w.tax||0)+3)%18;say(w,p,'Crown levy • '+w.tax+'%')}
 else say(w,p,'A protector may claim an empty throne')
 }
}
export function wildHit(w,p,id){
 if(p.duel||!danger(p)||p.inv>1)return
 for(const [key,q] of Object.entries(w.players)){
 if(q===p||q.duel||q.inv>0||!danger(q)||dist(p,q)>3||!sees(p,q)||Math.cos(Math.atan2(q.x-p.x,q.z-p.z)-p.yaw)<0)continue
 if(q.act==='parry'&&q.left>.24){q.riposte=w.time+2;return}
 if(inArena(p))return siegeHit(w,p,q)
 q.hp-=p.combo===2?3:2;q.inv=.5
 if(q.hp>0)return
 for(const k of ['ore','runes']){const n=Math.floor(.4*q[k]);q[k]-=n;p[k]+=n}
 q.hp=maxHP(q);if(q.zone==='abyss')travel(q,true);else Object.assign(q,{x:0,z:16,inv:4})
 if(p.mark===key&&q.deeds<=-1000&&!(q.pardon>w.time)&&w.cash.Elders>=26){
 w.cash.Elders-=2;p.coins+=2;q.pardon=w.time+216;p.mark=''
 }
 deed(w,p,q.deeds<=-1000?500:q.level<p.level?-800:-400,'Felled '+key)
 say(w,q,'Defeated by '+id+' • Lost 40% of materials')
 return
 }
}
export function council(w,dt){
 w.morale??=80;w.tax??=0
 w.morale=Math.min(100,Math.max(0,w.morale+dt*(w.tax>12?-.6:.04)))
 siege(w,dt)
}
