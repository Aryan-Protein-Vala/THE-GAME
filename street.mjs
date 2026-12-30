import {trees,inside,houses,mines,clear,dist,groundY} from './map.mjs'
import {bond,maxHP} from './bonds.mjs'
import {deed,say} from './hearth.mjs'
export const rooms=['Guildhall','Bram’s smithy','Stillwater Inn','Watch archive','West dispensary','Weaver’s lodge','South bakery','Caravan house','Frost chapel','Night observatory']
export const furniture=['Read the wage ledger','Heat the iron stamp','Rest by the fire','Read the Watch report','Drink a tonic','Bind wounds','Eat warm bread','Search the parcels','Light the brazier','Read the star chart']
export {inside}
export const desk=i=>({x:houses[i][0],z:houses[i][1]-1.35*houses[i][2]})
const fixed=[[6,8,1.55,.58],[-24,16,1.18,1.18]]
for(const x of [-16,16])for(const z of [6,21])fixed.push([x,z,3.2,.12])
for(const x of [-15,-5,5,15])for(const z of [-2.6,17])fixed.push([x,z,.12,.12])
for(const x of [-1.5,1.5])fixed.push([x,-32,.14,.14])
function solid(x,z,a,b,w,h){return Math.abs(x-a)<w+.32&&Math.abs(z-b)<h+.32}
export function walkable(w,x,z){
 if(x>70)return clear(x,z)&&!(w.stores||[]).some(s=>solid(x,z,s.x,s.z,1.4,.6))
 if(!clear(x,z)){
 let building=false
 for(const [a,b,s] of houses){
 const u=Math.abs(x-a)/s,v=(z-b)/s
 if(u>4.1||Math.abs(v)>3.4)continue
 building=true
 if(u>2.66&&u<3.69&&Math.abs(v)<2.93||v<=-1.93&&v>-2.96&&u<3.69||v>=1.93&&v<2.99&&u>.62&&u<3.69)return false
 if(u<1.58&&Math.abs(v+1.35)<.82||u>1.86&&u<3.1&&Math.abs(v)<1.95)return false
 }
 if(!building)return false
 }
 if(w.cargo?.some(o=>!o.by&&!o.gone&&!o.fly&&!o.loot&&solid(x,z,o.x,o.z,.44,.44)))return false
 for(let i=0;i<mines.length;i++)if(!w.stock[i]&&(x-mines[i][0])**2+(z-mines[i][1])**2<1.12**2)return false
 for(const [a,b,c,d] of fixed)if(solid(x,z,a,b,c,d))return false
 for(const list of [w.shops,w.stores])if(list?.some(s=>solid(x,z,s.x,s.z,1.4,.6)))return false
 if((Math.abs(x)>23||Math.abs(z)>21)&&trees.some(([a,b,s])=>solid(x,z,a,b,.13*s,.13*s)))return false
 if(w.stage>=1&&solid(x,z,-5,4.6,1.42,.5)||w.stage>=2&&solid(x,z,5,4.6,1.42,.5)||w.stage>=3&&solid(x,z,0,2.8,.5,.5))return false
 if(w.stage>=4&&[-14,-10,-6].some(a=>[17,20].some(b=>solid(x,z,a,b,.16,.16))))return false
 if(w.stage>=6&&Math.hypot(x-22,z-15)<1.96)return false
 if(w.cart&&solid(x,z,w.cart.x,w.cart.z,1.16,.76))return false
 return true
}
export function unstick(w,p){
 if(walkable(w,p.x,p.z))return
 for(let r=.25;r<5;r+=.25)for(let j=0;j<16;j++){
 const x=p.x+Math.sin(j*Math.PI/8)*r,z=p.z+Math.cos(j*Math.PI/8)*r
 if(walkable(w,x,z)){p.x=x;p.z=z;p.y=groundY(x,z);return}
 }
}
function remember(w,p,b,delta,line){
 const r=bond(p,b)
 r.trust=Math.min(10,Math.max(-10,r.trust+delta))
 r.notes.unshift({time:Math.floor(w.time),text:line});r.notes.length=Math.min(7,r.notes.length)
}
export function bump(w,p,id,b){
 if(b.angry||b.down>w.time||b.busy>w.time||p.bumpAt>w.time)return
 const r=bond(p,b)
 if(!(r.lastBump>w.time-15))r.bumps=0
 r.lastBump=w.time;r.bumps=(r.bumps||0)+1;p.bumpAt=w.time+1.7
 const friend=r.trust>=3
 b.yaw=Math.atan2(p.x-b.x,p.z-b.z);b.busy=w.time+1.1;b.gesture=w.time+.75
 b.bark=friend?'Easy, friend. Just ask me to move.':b.load?'Watch the cargo, damn it!':b.aggressive?'Watch it. That was your warning.':'Oi! Use the other side of the road!'
 if(r.bumps>1&&!friend){
 remember(w,p,b,-1,'You kept shoving me in the street.')
 b.bark=b.aggressive?'That’s it. Put your hands up!':'Get away from me!'
 b.angry=id;b.until=w.time+5;b.busy=0;b.gesture=0
 p.vx=Math.sin(b.yaw)*8;p.vz=Math.cos(b.yaw)*8
 }
 b.barkUntil=w.time+2
}
export function streetTick(w,dt){
 const c=w.cart??={x:15,z:.85,dir:-1,turn:0}
 const crowd=Object.values(w.players).filter(p=>!p.riding&&Math.abs(p.z-c.z)<1.18&&(p.x-c.x)*c.dir>0&&(p.x-c.x)*c.dir<2.7)
 if(crowd.length){
 c.blocked=(c.blocked||0)+dt
 c.line=c.blocked<1.6?'Mind the wheels!':"Move your damn boots!";c.until=w.time+1
 if(c.blocked>2.8){
 for(const p of crowd){p.vz=p.z>c.z?10:-10;p.stamina=Math.max(0,(p.stamina??100)-6);say(w,p,'The carter shoved you aside.')}
 c.blocked=0
 }
 }else{
 c.blocked=0
 if(!(c.wait>w.time)){
 const dx=c.dir*dt*2.65
 c.x+=dx;c.turn+=dx/.41
 if(Math.abs(c.x)>18){c.dir*=-1;c.wait=w.time+2.4;c.line='Last stop!';c.until=w.time+2}
 }
 }
}
export function streetAction(w,p){
 const c=w.cart,i=inside(p)
 if(p.riding)return 'Step down'
 if(i>=0){
 if(dist(p,desk(i))>2.2)return ''
 if(i===1)return p.case===1?'Heat the iron stamp':p.case===3?'Burn the ledger page':'Sharpen weapon'
 return furniture[i]
 }
 if(p.case===3&&dist(p,w.locals[4])<2.4)return 'Show Lark the evidence'
 if(c&&dist(p,c)<2.55&&!p.duel)return 'Ride the ore cart'
 return ''
}
export function ride(w,p,u){
 if(!p.riding)return false
 const c=w.cart
 if(u.action==='use'||u.action==='jump'||p.zone!=='alderfall'){
 p.riding=false;p.y=0
 if(p.zone==='alderfall'){p.z=c.z+1.65;unstick(w,p)}
 }else{p.x=c.x-.36*c.dir;p.z=c.z;p.y=.99;p.yaw=c.dir*Math.PI/2;p.moving=0}
 return true
}
export function interact(w,p,id){
 const msg=t=>say(w,p,t),i=inside(p)
 if(!streetAction(w,p)||p.riding)return
 if(i<0&&p.case===3&&dist(p,w.locals[4])<2.4){
 if(w.locals[4].down>w.time)return msg('Lark needs healing first.')
 p.case=4;deed(w,p,200,'Exposed the missing wages')
 for(const b of [w.locals[4],w.bots[0],w.bots[1]])remember(w,p,b,2,'You proved the miners were owed back pay.')
 w.news=id+' exposed the missing wages. The miners remember.';w.newsUntil=w.time+7
 return msg('Lark • I knew Tova wasn’t lying. You have friends here.')
 }
 if(i<0){
 if(Object.values(w.players).some(q=>q.riding))return msg('The cart is full')
 p.riding=true;p.vx=p.vz=p.walkX=p.walkZ=0;return msg('East–west ore line • E to step down')
 }
 if(i===0){
 if(p.case===2){p.case=3;return msg('Ledger • Twelve miners signed. Only six were paid. Take the page to Lark or burn it at the forge.')}
 return msg(p.case>=3?'The torn page is missing.':'A stamped iron key opens the payroll ledger.')
 }
 if(i===1&&p.case===1){p.case=2;return msg('Bram • That’s the guild seal. Try the ledger across the square.')}
 if(i===1&&p.case===3){
 p.case=5;p.ore+=3;deed(w,p,-200,'Burned the payroll evidence')
 remember(w,p,w.locals[4],-2,'The ledger turned to ash. I know who stood at the fire.')
 return msg('Three ore in hush money. Lark knows what you did.')
 }
 if(p.houseRest>w.time)return msg('Return in '+Math.ceil(p.houseRest-w.time)+' seconds.')
 p.houseRest=w.time+45
 if(i===1){p.oil=w.time+45;return msg('Honed edge • +2 damage for 45 seconds')}
 if(i===3){p.houseRest=0;return msg('Watch report • Cross the northern ruins at your own risk.')}
 if(i===7){p.ore++;return msg('Salvaged a piece of ore from the scrap box.')}
 if(i>=8){p.runes++;return msg('A hidden rune glints in the embers.')}
 p.hp=maxHP(p);p.stamina=100+2*(p.stats?.STA||0);msg('Rested • Health and stamina restored')
}

// Each visitor hears their own history, even in a crowded shared room.
export function remark(p,b){
 const r=p.bonds?.[b.name]
 if(r?.attacks)return b.aggressive?'Try that again. I dare you.':'Keep those hands where I can see them.'
 if(b.name==='Lark'&&p.case===5)return 'I can smell the ash on you.'
 if(r?.trust<0)return 'I remember you. Keep walking.'
 if(b.name==='Lark')return ['Find the stamp in the blue ore.','Take it to Bram. East side of the square.','You need the guild ledger.','You found the page! Let me see.','Tova asked me to thank you.','I can smell the ash on you.'][p.case||0]
 if(r?.trust>=3)return b.load?'Save me a seat at the inn, friend.':'Good to see a friendly face.'
 if(b.site===1&&p.case===1)return 'Bring that stamp inside. The coals are hot.'
 if(b.site===0&&p.case===2)return 'Payroll? That book is under seal!'
 if(b.task==='Mining')return 'First pick to the vein takes it!'
 if(b.load)return 'Make way! This load is heavy.'
 if(b.job==='Merchant')return p.ore?'Selling that ore?':'Bring me ore. I pay in crowns.'
 return ''
}
