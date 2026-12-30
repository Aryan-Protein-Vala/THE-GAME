import {inside} from './map.mjs'
import {deed,report,sees} from './hearth.mjs'
import {dist,clear,sites} from './map.mjs'
export const stands=[[-10,4],[10,4],[-10,7],[10,7],[-15,4],[15,4]]
export const goods=['Wild honey','Thunder oil','Moon tea']
export const benefits=['Restore all health','+2 damage for 60s','Receive 3 runes']
const stories=[
 ['Tova','I can hear a vein ring through a stone wall.','builder'],
 ['Rune','A warm meal tastes better when someone saved you a seat.','builder'],
 ['Oren','The mountain gives nothing to a closed hand.','builder'],
 ['Iris','I carry letters between the guild and the forge. Some I wish I had never read.','builder'],
 ['Sable','Show me what you do when a wisp comes close.','hunter'],
 ['Pip','One day my name will hang above a shop.','builder'],
 ['Edda','I count the tracks on the road home. There should be two sets.','hunter'],
 ['Finn','The road is safe until the bell falls silent.','hunter'],
 ['Moss','Never sell your last stone. It might be the first brick of your shop.','merchant'],
 ['Vale','I like a bargain. I remember a fair price even longer.','merchant'],
 ['Anwen','Every blade that leaves this guild starts in somebody’s hands.','merchant'],
 ['Bram','I learned my trade at a forge smaller than this anvil.','builder'],
 ['Orla','I remember the winter we built our first hearth.','builder'],
 ['Kest','The northern road is quiet. Too quiet.','hunter'],
 ['Lark','I keep the old names of this valley. Will you help me remember them?','hunter']
]
const fire=(w,p,msg)=>{p.msg=msg;p.until=w.time+4}
export const people=w=>w.bots.concat(w.locals||[])
export function init(w){
 if(!w.locals)w.locals=[0,1,2,5].map((s,i)=>({name:stories[10+i][0],job:sites[s][0],site:s,x:sites[s][1]+(s===0?-1.28:s===1?1.28:0),z:sites[s][2],k:[1,2,3,0][i],yaw:i===3?Math.PI:0})).concat({name:'Lark',job:'Chronicler',x:-1.55,z:14.55,k:1,yaw:.7})
 for(const b of w.locals)if(b.site<2&&b.x===sites[b.site][1])b.x+=b.site===0?-1.28:1.28
 w.shops??=[]
 for(let [i,b] of people(w).entries()){
 if(b.vital==null)Object.assign(b,{vital:8,affinity:{},nature:stories[i][2],line:stories[i][1],aggressive:[2,4,6,7,11,13].includes(i)})
 }
}
export const relation=r=>r?.trust<=-3?'Enemy':r?.trust<0?'Wary':r?.trust>=7?'Sworn ally':r?.trust>=3?'Friend':r?.trust>0?'Familiar':'Stranger'
export const closest=(w,p,range=3.15)=>people(w).filter(b=>dist(p,b)<range).sort((a,b)=>dist(a,p)-dist(b,p))[0]
export function bond(p,b){
 p.bonds??={}
 return p.bonds[b.name]??={trust:0,notes:[],gifts:0,attacks:0}
}
function note(w,r,n,t){
 r.trust=Math.max(-10,Math.min(10,r.trust+n))
 r.notes.unshift({time:Math.floor(w.time),text:t})
 r.notes.length=Math.min(7,r.notes.length)
}
function headline(w,text){w.log.unshift(text);w.log.length=Math.min(9,w.log.length);w.news=text;w.newsUntil=w.time+5}
export function link(a,b,n){
 if(!a.affinity||!b.affinity||a===b)return
 a.affinity[b.name]=b.affinity[a.name]=Math.min(6,Math.max(-6,(a.affinity[b.name]||0)+n))
}
export function price(p,b){let t=p.bonds?.[b.name]?.trust||0;return t<0?5:t>=3||p.hidden?.Dignity?2:3}
const names={merchant:'A fair measure',hunter:'Two sets of tracks',builder:'A roof for winter',mercy:'What the blade broke'}
export function quest(p,b,r){
 if(!r?.quest)return ''
 const q=r.quest
 return names[q]+' · '+({merchant:'Sell ore to Moss or Vale with T, then return',hunter:'Hunt two wisps, then return ('+Math.min(2,p.kills-(r.start||0))+'/2)',builder:'Fund a project at the elder, then return',mercy:'Bring 2 ore and 2 runes to make amends'}[q])
}
export function greeting(w,p,b){
 const r=p.bonds?.[b.name]
 if(b.down>w.time)return 'Please… a rune will get me back on my feet.'
 if(b.name==='Lark'&&p.case===3)return 'You found the missing page! Show it to me out here with E.'
 if(r?.trust<=-3)return 'I remember your blade. You owe me more than an apology.'
 if(r?.quest)return quest(p,b,r)
 if(r?.done&&r.trust>=3)return 'Welcome home. I still remember how you helped me.'
 if(r?.notes.length)return r.notes[0].text
 return b.line
}
export function action(w,p,id,b,cmd){
 if(!b||(dist(p,b)>3.3&&!(cmd==='buy'&&w.shops.some(s=>s.owner===b.name&&dist(s,p)<3.3))))return fire(w,p,'Move closer to speak.')
 let r=bond(p,b),say=msg=>fire(w,p,b.name+'  ·  '+msg)
 if(cmd==='aid'){
 if(b.vital>=8)return say('I am well.')
 if(!p.runes)return say('Bring a rune to heal me.')
 p.runes--;b.vital=8;b.down=0;b.angry='';b.wind=0
 note(w,r,r.attacks?1:3,'You gave me a rune when I needed healing.')
 return say('You helped me back to my feet.')
 }
 if(b.down>w.time)return say('I need a healing rune.')
 if(cmd==='reconcile'){
 if(r.trust>=0&&!r.attacks)return say('There is nothing to forgive.')
 if(!r.quest||r.quest!=='mercy'){r.quest='mercy';b.angry='';b.wind=0;return say(quest(p,b,r))}
 if(p.ore<2||p.runes<2)return say(quest(p,b,r))
 p.ore-=2;p.runes-=2;r.quest='';r.attacks=0;r.trust=0;b.angry='';b.wind=0
 note(w,r,0,'You made amends. I remember both the wound and the apology.')
 return say('We can start again.')
 }
 if(r.trust<=-3||r.attacks)return say('Make amends before asking for favors.')
 if(cmd==='buy'){
 if(p.deeds<=-1000)return say('The watch has banned you from town stalls.')
 let shop=w.shops.find(s=>s.owner===b.name),cost=price(p,b)
 if(!shop||!shop.stock)return say('Out of stock.')
 if(p.coins<cost)return say('That costs '+cost+' crowns.')
 p.coins-=cost;b.purse+=cost;shop.stock--;shop.sales++;shop.revenue+=cost
 if(shop.type===0)p.hp=maxHP(p)
 if(shop.type===1)p.oil=w.time+60
 if(shop.type===2)p.runes+=3
 note(w,r,1,'You came to my shop for '+goods[shop.type].toLowerCase()+'.')
 return say(benefits[shop.type])
 }
 if(cmd==='hand'){
 if(r.trust<0)return say('Give me some space.')
 if(w.time<(r.handAt||0))return say('Good to see you again.')
 r.handAt=w.time+216;note(w,r,1,'You shook my hand on the village road.')
 b.yaw=Math.atan2(p.x-b.x,p.z-b.z);b.gesture=w.time+.85
 say('A hand offered freely. I’ll remember that.')
 }else if(cmd==='gift'){
 if(!p.ore)return say('You have no ore to give.')
 if(w.time<(r.giftAt||0))return say('Keep some for yourself. Come back later.')
 p.ore--;r.giftAt=w.time+25;r.gifts++
 if(b.load!=null&&b.job!=='Guard'&&b.job!=='Courier')b.load++
 note(w,r,2,'You shared your ore with me.')
 say('Thank you for the ore.')
 }else if(cmd==='talk'){
 if(b.name==='Sable'&&p.kills&&!p.secret){p.secret=1;return say('Carry three runes to the north bell.')}
 if(r.quest){
 let ready=r.quest==='builder'?p.works>r.start:r.quest==='hunter'?p.kills>=r.start+2:(p.sales||0)>r.start
 if(!ready)return say(quest(p,b,r))
 let reward={merchant:'Silver tongue · +1 crown per ore sale',hunter:'Wolf oath · +1 blade damage',builder:'Hearthstone · +2 max health'}[r.quest]
 p.talents??={};p.talents[r.quest]=true
 if(r.quest==='builder')p.hp=maxHP(p)
 r.quest='';r.done=true;note(w,r,4,'You kept your word. My door is always open.')
 headline(w,b.name+' swore an oath to '+id+'.');return say(reward)
 }
 if(!r.met&&!r.notes.length){r.met=true;note(w,r,0,'We first spoke in Alderfall.');return say(b.line)}
 say(greeting(w,p,b))
 }
 if(r.trust>=3&&!r.quest&&!r.done){
 r.quest=b.nature;r.start=({merchant:p.sales||0,hunter:p.kills,builder:p.works})[r.quest]
 say('Hidden request • '+quest(p,b,r))
 }
}
export function maxHP(p){return Math.floor((p.stats?.STA||0)*(p.k===3?1.25:1)/2)+(p.craft===2?8:6)+(p.talents?.builder?2:0)}
export function wound(w,p,id,b){
 if(!b||inside(b)!==inside(p)||dist(b,p)>3||b.down>w.time)return
 let r=bond(p,b);r.attacks++;r.quest='';r.trust=Math.min(0,r.trust)
 note(w,r,-5,'You struck me. I know who did it.')
 b.vital=Math.max(0,b.vital-(p.k===2?4:3));b.flinch=w.time+.3;b.angry=id;b.until=w.time+8;b.busy=0
 const kin=w.bots[b.family]
 if(kin&&dist(kin,b)>7)note(w,bond(p,kin),-1,'My sibling told me about your attack.')
 let witnesses=[]
 for(let t of people(w)){
 if(t===b||dist(t,b)>7||t.down>w.time||!sees(t,b))continue
 witnesses.push(t)
 let friend=(t.affinity[b.name]||0)>=2||w.bots[t.family]===b
 note(w,bond(p,t),friend?-3:-1,'I saw you hurt '+b.name+'.')
 if(friend&&t.aggressive){t.angry=id;t.until=w.time+5}
 }
 deed(w,p,witnesses.length?-350:-100,'Assault on '+b.name)
 if(witnesses.length){
 let runner=witnesses.find(t=>w.bots.includes(t)&&!t.aggressive)
 if(runner&&!witnesses.some(t=>t.aggressive)){p.report=runner.name;p.reportExpires=w.time+30}
 else report(w,p,id)
 }
 b.bark=b.aggressive?'You bastard! I’ll make you regret that!':'Help! Someone call the Watch!';b.barkUntil=w.time+3
 if(!b.vital){b.down=w.time+38;b.angry='';b.wind=0;headline(w,b.name+' fell. A healing rune can revive them.')}
 fire(w,p,b.name+'  •  '+(b.vital?'Enemy   '+b.vital+'/8':'Wounded • R to offer aid'))
}
export function openShop(w,b){
 if(b.purse<5||b.deals<2||w.shops.length>=stands.length||w.shops.some(s=>s.owner===b.name))return
 let i=w.shops.length;b.purse-=3;w.cash.Elders+=3
 let type=i%3,shop={owner:b.name,type,stock:4,sales:0,revenue:0,x:stands[i][0],z:stands[i][1]}
 w.shops.push(shop);headline(w,b.name+' opened '+goods[type]+' at the crossroads.')
}
export function life(w,dt){
 for(let b of people(w)){
 b.interrupt=false
 if(b.down>w.time){b.interrupt=true;continue}
 if(!b.vital)b.vital=8
 if(b.busy>w.time||b.flinch>w.time){b.interrupt=true;continue}
 let p=w.players[b.angry]
 if(!p||inside(p)>=0||p.riding||w.time>=b.until||dist(b,p)>10&&b.name!=='Finn'){b.angry='';b.wind=0;continue}
 b.interrupt=true
 let d=dist(b,p),dir=Math.atan2(p.x-b.x,p.z-b.z)
 b.yaw=dir+(b.aggressive?0:Math.PI)
 if(b.wind>0){
 b.wind-=dt
 if(b.wind<=0){
 b.cd=w.time+1.35
 if(d<(b.site!=null?3.1:2.6)&&p.inv<=0){
 if(p.act==='parry'&&p.left>.24){b.until=w.time;fire(w,p,'Guarded • Your opponent backed down')}
 else{p.hp-=2;p.inv=1;if(p.hp<=0){p.hp=maxHP(p);p.x=0;p.z=16;p.inv=3;b.until=w.time;fire(w,p,'The watch broke up the fight.')}}
 }
 }
 }else if(b.aggressive&&d<(b.site!=null?3:1.85)){if(!(b.cd>w.time))b.wind=.75}
 else if((d<6||b.name==='Finn')&&!b.site&&b.site!==0&&b.job!=='Chronicler'){
 let x=b.x+Math.sin(b.yaw)*dt*3,z=b.z+Math.cos(b.yaw)*dt*3
 if(clear(x,z)){b.x=x;b.z=z;b.moving=2;b.path=[];b.task='Regrouping'}
 }
 }
 for(let s of w.shops){
 let owner=w.bots.find(b=>b.name===s.owner)
 if(owner.down>w.time||s.next>w.time)continue
 if(s.stock<1&&owner.purse>=2){owner.purse-=2;w.cash.Elders+=2;s.stock=4}
 let buyer=w.bots.find(b=>b!==owner&&!b.interrupt&&b.purse>1&&dist(b,s)<4&&b.energy<88)
 if(s.stock&&buyer){
 s.stock--;s.sales++;s.revenue++;owner.purse++;buyer.purse--;buyer.energy=100;link(owner,buyer,1);s.next=w.time+14
 }
 }
}

// The ending depends on living friendships. A broken oath can be restored.
export function allies(p){
 return Object.entries(p.bonds||{}).filter(([,r])=>r.done&&r.trust>=3&&!r.attacks).map(([name])=>name)
}
export function finale(w,p){
 if(p.covenant)return 'Starcall  ·  C to heal and strike nearby wisps'
 let n=allies(p).length
 if(!n)return ''
 if(n<3)return 'The third voice  ·  '+n+'/3 sworn friends'
 if(!w.foes[6].dead)return 'The third voice  ·  Defeat the bell guardian'
 if(p.runes<3)return 'The third voice  ·  Bring three runes'
 return 'The third voice  ·  Ring the north bell with E'
}
export function ring(w,p,id){
 const names=allies(p)
 if(p.covenant||names.length<3||!w.foes[6].dead||p.runes<3)return false
 p.covenant=names.slice(0,3);p.runes-=3;p.secret=2;w.festival=w.time+35
 for(let name of p.covenant)note(w,p.bonds[name],2,'We rang the north bell together. I will answer when you call.')
 headline(w,id+' rang the bell with '+p.covenant.join(', ')+'.')
 fire(w,p,'Starcall awakened  •  Press C to call your allies')
 return true
}
export function call(w,p,id){
 if(!p.covenant)return fire(w,p,'Win three sworn friends and seek the north bell.')
 if(p.nextCall>w.time)return fire(w,p,'Starcall returns in '+Math.ceil(p.nextCall-w.time)+'s')
 const count=allies(p).length
 if(!count)return fire(w,p,'Make amends with a sworn friend first.')
 p.nextCall=w.time+22;p.pulse=w.time+1.1;p.px=p.x;p.pz=p.z
 for(let q of Object.values(w.players))if(dist(q,p)<7)q.hp=Math.min(maxHP(q),q.hp+3)
 for(let f of w.foes)if(!f.dead&&dist(f,p)<7){
 f.damage=2+Math.min(4,count);f.hp-=f.damage;f.wind=0;f.cd=2;f.flash=.22
 if(f.hp<=0){f.dead=f.max>3?65:25;p.kills++;p.runes+=f.max>3?3:1}
 }
 fire(w,p,'Starcall  •  '+count+' friends answered')
}
