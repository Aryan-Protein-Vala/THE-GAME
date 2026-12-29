import {rememberKill} from './items.mjs'
import {dist,sites,clear} from './map.mjs'
import {maxHP} from './bonds.mjs'
export const stats=['STR','STA','AGI','INT','DEX','MAG']
export const kin=[{INT:1.35},{MAG:1.45},{STR:1.45,AGI:1.2},{DEX:1.5,STA:1.25}]
export const power=(p,key)=>(p.stats?.[key]||0)*(kin[p.k]?.[key]||1)
export const skills=[['Vanguard thrust','Rally standard','Envoy guard'],['Winter bolt','Frost nova','Mend pulse'],['Fang leap','Blood howl','Siphon'],['Quake','Sentry','Iron guard']]
export const stories=[['Broken Charter','Deliver a guild contract.'],['Severed Leyline','Find the Sunwell.'],['Last of Greyfang','Defeat a creature.'],['Cold Anvil','Forge or temper a blade.']]
export const threshold=lv=>40+lv*15
export function xp(p,n){
 p.level??=0;p.xp??=0;p.points??=0
 if(p.level>=100)return
 p.xp+=n
 while(p.level<100&&p.xp>=threshold(p.level)){p.xp-=threshold(p.level++);p.points+=5}
}
export function grow(w,p,a,dt){
 p.stats??={};p.hidden??={};p.seen??=[];xp(p,0)
 const notify=msg=>{p.msg=msg;p.until=w.time+4}
 if(/^stat[0-5]$/.test(a)&&p.points>0){
 const key=stats[+a[4]];p.stats[key]=(p.stats[key]||0)+1;p.points--
 }
 for(const [name,x,z] of sites)if(dist(p,{x,z})<3&&!p.seen.includes(name)){p.seen.push(name);xp(p,10)}
 if(!p.originDone&&[p.contracts,p.seen.includes('Sunwell'),p.kills,p.smith||p.forged][p.k]){
 p.originDone=true;xp(p,40);notify(stories[p.k][0]+' • +40 XP')
 }
 const unlocks={Composure:p.guards>=5,Indomitable:p.lastStand,Insight:p.seen.length>=5,Dignity:p.works>=2||Object.values(p.bonds||{}).filter(b=>b.trust>=5).length>=3,Persistence:p.mined>=10||p.falls>=3}
 for(const [key,on] of Object.entries(unlocks))if(on&&!p.hidden[key]){p.hidden[key]=true;notify('✦ Awakened • '+key)}
 const cap=(p.accessory?.dur?90:60)+power(p,'INT')*3
 p.mana=Math.min(cap,(p.mana??cap)+dt*(3+power(p,'MAG')*.3))
 const nearby=r=>w.foes.filter(f=>!f.dead&&dist(p,f)<=r).sort((a,b)=>dist(p,a)-dist(p,b))
 const hit=(f,n)=>{if(f&&!f.dead)damage(w,p,f,n+Math.floor(power(p,'MAG')/5))}
 if(p.turret?.until>w.time&&p.turret.next<=w.time){
 const t=p.turret;t.next=w.time+1.5;hit(w.foes.find(f=>!f.dead&&dist(t,f)<8),1)
 }
 if(p.bolt){
 const b=p.bolt;b.x+=b.dx*dt;b.z+=b.dz*dt
 const f=w.foes.find(f=>!f.dead&&dist(b,f)<.95)
 if(f||!clear(b.x,b.z)||w.time>b.until){hit(f,3);delete p.bolt}
 }
 if(!/^skill[1-3]$/.test(a))return
 const i=+a[5]-1,cost=[12,24,18][i]
 if(p.left>0||p.cool>w.time||p.mana<cost)return notify('Recover before casting')
 const f=nearby(8)[0]
 if(p.accessory?.dur)p.accessory.dur--;p.mana-=cost;p.cool=w.time+2/(1+power(p,'INT')*.015);notify(skills[p.k][i])
 if(f)p.yaw=Math.atan2(f.x-p.x,f.z-p.z)
 const dx=Math.sin(p.yaw),dz=Math.cos(p.yaw)
 p.px=p.x;p.pz=p.z;p.pulse=w.time+.8
 switch(p.k*3+i){
 case 0:case 6:
 p.vx=dx*24;p.vz=dz*24
 if(p.k===2)p.vy=4
 if(f&&dist(p,f)<4.6)hit(f,p.k===2?4:3)
 break
 case 1:p.banner={x:p.x,z:p.z,until:w.time+12};break
 case 2:p.diplomat=w.time+5;break
 case 3:p.bolt={x:p.x,z:p.z,dx:dx*14,dz:dz*14,until:w.time+.83};break
 case 4:for(const b of nearby(5)){b.slow=w.time+5;hit(b,2)}break
 case 5:for(const q of Object.values(w.players))if(dist(p,q)<7)q.hp=Math.min(maxHP(q),q.hp+3);break
 case 7:p.fury=w.time+10;for(const b of nearby(5))if(b.max===3)b.stun=w.time+2;break
 case 8:if(f&&dist(p,f)<3.5){hit(f,4);p.hp=Math.min(maxHP(p),p.hp+2)}break
 case 9:for(const b of nearby(4)){b.stun=w.time+2;b.wind=0;hit(b,2)}break
 case 10:p.turret={x:p.x,z:p.z,next:w.time,until:w.time+18};break
 case 11:p.inv=4;break
 }
}
export function damage(w,p,f,n){
 f.hp-=n;f.damage=n;f.flash=.24
 if(f.hp>0){
 if(f.max>3&&f.hp<=f.max/2&&!f.enraged){f.enraged=true;f.cd=0
 for(const j of [-1,1])w.foes[j===-1?7:8]={x:j*3,z:-28,ox:j*3,oz:-28,hp:3,max:3,dead:0,cd:1,yaw:0,kind:'Cinder',summon:true}
 w.news='The bell cracks • Double slam';w.newsUntil=w.time+4}
 return
 }
 f.wind=0;f.dead=f.max>3?65:25;p.kills++;w.hunts=(w.hunts||0)+1;xp(p,f.max>3?100:25)
 if(p.hp<maxHP(p)/4)p.lastStand=true
 if(p.blade?.tier>=4&&p.blade.dur)p.blade.echo=(p.blade.echo||0)+1
 if(f.max>3)p.cores=(p.cores||0)+1
 if(f.kind==='Sentinel')p.shards=(p.shards||0)+1
 if(f.max>3){
 for(const b of w.foes)if(b.summon)b.dead=1
 if(w.invasion){w.invasion=false;w.news='The brood is broken';w.newsUntil=w.time+6}
 }
 p.runes+=f.max>3?3:1;p.msg=f.max>3?'Guardian fallen • +3 runes':'Hunt complete • +1 rune';p.until=w.time+3;rememberKill(w,p,f)
}
