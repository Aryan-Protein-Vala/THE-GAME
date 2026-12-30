import * as T from 'three'
import {inside,groundY,houses,dist} from './map.mjs'
import {rooms,desk} from './street.mjs'
import {orders,units,progress,nearby,held,caches,cacheAt,objective,herbs,herbAt,tales,trades,tradesInfo,heat,runes} from './district.mjs'
const $=s=>document.getElementById(s)
const button=(cmd,title)=>'<button data-do="'+cmd+'">'+title+'</button>'
export function guide(w,p,send,close){
 const m=$('modal')
 m.hidden=false
 let tab=0
 function show(n){
 tab=n
 let html='<div class=field><small>ALDERFALL　 /　 FIELD JOURNAL</small><button style="float:right" id=close>Close ×</button><h2>'+['Loose ends','Apprenticeships','Households','Secret places','Guild commissions'][n]+'</h2><nav>'+['Stories','Trades','Families','Finds','Jobs'].map((s,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'gold':'')+'">'+s+'</button>').join('')+'</nav>'
 if(!n){
 html+='<p>Follow the gold dot. Walk through the south door and search the table with <b>Y</b>. Each choice is permanent.</p>'
 if(p.inquiry)html+='<aside>'+p.inquiry.witness+' saw the theft. Bring two ore to the Watch archive and press Y.</aside>'
 for(const [i,t] of tales.entries()){
 const end=p.ends?.[i],s=p.pages?.[i]||0
 html+='<article>'+(end!=null?'<small>FINISHED</small>':button('tale'+i,p.tale===i?'Following':'Follow'))+'<b>'+t[0]+'</b><br><span>'+(end!=null?t[10+end]:rooms[t[1+s]]+'　·　'+s+' / 3')+'</span>'+(s?'<p>'+t[5+s]+'</p>':'')+'</article>'
 }
 html+=button('untrack','Return to the main story')
 }else if(n===1){
 html+='<p>Choose any trade. Your progress stays with you when you switch. Use <b>I</b> to practice.</p>'
 trades.forEach((t,i)=>html+='<article>'+button('career'+i,p.tradePath===i?'Practicing':'Choose')+'<b>'+t+'　·　'+(p.mastery?.[i]||0)+' completed</b><p>'+tradesInfo[i]+'</p></article>')
 }else if(n===2){
 html+='<p>At 17:00 rivals head to Stillwater Inn. Bring a rune to settle their tab. At 23:00 most workers return home.</p>'
 for(const b of w.bots){
 const rivalry=w.bots.filter(q=>b.affinity?.[q.name]<0).map(q=>q.name)
 html+='<article><b>'+b.name+'</b>　'+b.task+'<br><span>'+rooms[b.home]+' · Sibling of '+w.bots[b.family]?.name+(rivalry.length?' · Rivals '+rivalry.join(', '):'')+'</span></article>'
 }
 }else if(n===3){
 html+='<p>Look for gold sparks. Search with <b>Y</b>. '+(p.found?.length||0)+' / '+caches.length+' found.</p>'
 caches.forEach(([x,z,name,line],i)=>html+='<article><b>'+name+'</b><br><span>'+(p.found?.includes(i)?line:(x<0?'West':x>0?'East':'Centre')+' · '+(z<0?'north':'south')+' of the square')+'</span></article>')
 }
 if(n===4){
 html+='<p>Take a job, then return to the guildhall table to collect two runes, experience and the patron’s trust. Deliver plain crates outside the guild with Y. Red straps mark private cargo. Complete all 16 to earn three cores.</p>'
 if(p.charter)html+=button('quitJob','Abandon active job')
 orders.forEach(([name,patron,req],i)=>{
 const active=p.charter?.index===i
 const lines=active?progress(p).map(([k,v,n])=>v+'/'+n+' '+units[k]):Object.entries(req).map(([k,n])=>n+' '+units[k])
 const record=w.bestRuns?.[i]
 html+='<article>'+(active?'<small>ACTIVE</small>':p.charter?'':button('orderJob'+i,'Accept'))+'<b>'+name+'</b> · '+patron+'<br><span>'+lines.join(' · ')+'</span>'+(record?'<br>Village best '+record.seconds+'s'+(p.records?.[i]?' · Yours '+p.records[i]+'s':''):'')+'</article>'
 })
 }
 html+='<aside>Y lift or drop · H throw or grapple · J thrust · B forge · Shift + J sweep · F guard · X attack a villager</aside></div>'
 m.innerHTML=html;m.scrollTop=0
 $('close').onclick=close
 for(const b of m.querySelectorAll('[data-tab]'))b.onclick=()=>show(+b.dataset.tab)
 for(const b of m.querySelectorAll('[data-do]'))b.onclick=()=>{close();send(b.dataset.do)}
 }
 show(0)
}
export function hints(w,p,id){
 const room=inside(p),q=objective(w,p),o=nearby(w,p),cargo=held(w,id),f=w.foes[p.quarry]
 let h=''
 if(cargo&&cargo.owner==null&&dist(p,{x:-9,z:-2})<3)h=button('ship','Y　Deliver to guild')+button('castoff','H　Throw')
 else if(room===0&&p.charter&&dist(p,desk(0))<2.2&&progress(p).every(([,v,n])=>v>=n))h=button('turnIn','Y　Collect guild reward')
 else if(room===2&&w.brawl?.fight&&!w.brawl.over)h=button('peace','Y　Settle the fight · 1 rune')
 else if(room===3&&p.inquiry)h=button('inspect','Y　Make restitution · 2 ore')
 else if(room>=0&&q?.i===room&&dist(p,desk(room))<=2.2)h=p.tale===0&&q.stage===1?[2,3,4].map(i=>button('weigh'+i,(i+5)+'　'+i+' stones')).join(''):q.stage===2?button('resolve0','5　'+tales[p.tale][8])+button('resolve1','6　'+tales[p.tale][9]):button('inspect','Y　Search for evidence')
 else if(cargo)h=button('lift','Y　Set down')+button('castoff','H　Throw')
 else if(p.grip!=null)h=button('clinch','H　Throw wisp')
 else if(room<0&&o)h=button('lift',o.loot?'Y　'+(o.weapon?'Equip knife':'Salvage'):o.owner!=null&&!o.taken?'Y　Steal '+w.bots[o.owner].name+'’s crate':'Y　Lift crate · Strike to break')
 else if(room<0&&herbAt(w,p)>=0)h=button('inspect','Y　Gather moonflower')
 else if(room<0&&cacheAt(p)>=0)h=button('inspect','Y　Explore '+caches[cacheAt(p)][2])
 else if(room<0&&w.foes.some(v=>!v.dead&&dist(p,v)<3))h=button('lunge','J Thrust')+button('sweep','⇧ J Sweep')+button('clinch','H Grab')
 if(p.tradePath===3&&room===1)h+=button('practice',p.heatAt?'I　Strike '+p.hits+'/3 <span class=heat><i style="left:'+Math.round(heat(w,p)*100)+'%"></i></span>':'I　Temper · 2 ore')
 if(p.tradePath===2&&room<0)h+=button('practice',f?'I　Lay snare · '+Math.round(dist(f,p))+'m':'I　Scout')
 if(p.tradePath===1&&room===9)h+=button('practice','I　Read constellation')
 if(p.tradePath===1&&room===8&&p.pattern)h+=runes.map((t,i)=>button('glyph'+i,(7+i)+' '+t)).join('')
 const bar=$('fieldBar')
 if(p.riding||p.zone!=='alderfall'||p.duel)h=''
 if(bar.dataset.last!==h){bar.dataset.last=h;bar.innerHTML=h}
}
export function props(scene,burst,sound){
 const groups=[],glints=[]
 const box=new T.BoxGeometry(),materials=new Map()
 function piece(g,c,x,y,z,a,b,d,r=0){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.72}))
 const m=new T.Mesh(box,materials.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=r;g.add(m);return m
 }
 function crate(o){
 const root=new T.Group(),body=new T.Group(),loot=new T.Group()
 scene.add(root);root.add(body,loot)
 piece(body,0x744127,0,0,0,.86,.82,.86)
 for(const j of [-1,1]){
 for(const k of [-1,1]){
 piece(body,0xd49650,k*.39,0,.43*j,.09,.91,.07)
 piece(body,0xbb7d42,0,k*.38,.43*j,.78,.1,.065)
 piece(body,0x3e3432,.43*j,k*.29,0,.04,.09,.88)
 }
 piece(body,0xd2995e,0,0,.448*j,.09,1,.06,.785)
 }
 if(o.owner!=null)piece(body,0xc53427,0,.43,0,.18,.05,.87)
 if(o.weapon){
 piece(loot,0xe1f9ff,0,.14,0,.13,.64,.065)
 piece(loot,0xffb941,0,-.18,0,.38,.07,.08)
 piece(loot,0x713e23,0,-.3,0,.08,.24,.08)
 }else piece(loot,0x53e5f6,0,0,0,.27,.42,.27,.7)
 return {body,root,loot}
 }
 const plants=herbs.map(([x,z])=>{
 const g=new T.Group();g.position.set(x,groundY(x,z),z);scene.add(g)
 for(let j=0;j<5;j++){
 const a=j*1.256,b=new T.Group();b.rotation.y=a;g.add(b)
 piece(b,0x43794f,.17,.24,0,.48,.106,.23,.87)
 piece(b,0xbb7aff,.11,.57,0,.28,.19,.16,.6)
 }
 piece(g,0xffda69,0,.63,0,.16,.16,.16)
 return g
 })
 const glow=new T.MeshBasicMaterial({color:0xffdf82}),gem=new T.OctahedronGeometry(.107)
 for(const [x,z] of caches){
 const m=new T.Mesh(gem,glow);m.position.set(x,0,z);scene.add(m);glints.push(m)
 }
 const trap=new T.Mesh(new T.RingGeometry(1.49,1.6,36),new T.MeshBasicMaterial({color:0x68efe7,side:T.DoubleSide}))
 trap.rotation.x=-Math.PI/2;scene.add(trap)
 return (w,p)=>{
 plants.forEach((m,i)=>m.visible=!(w.picked?.[i]>w.time))
 glints.forEach((m,i)=>{
 m.visible=!!p&&!p.found?.includes(i)&&dist(p,m.position)<6
 m.position.y=groundY(m.position.x,m.position.z)+.64+.15*Math.sin(w.time*4+i)
 m.rotation.y=w.time*2
 })
 trap.visible=!!p?.snare
 if(trap.visible){const {x,z}=p.snare;trap.position.set(x,groundY(x,z)+.09,z)}
 w.cargo?.forEach((o,i)=>{
 const g=groups[i]??=crate(o),v=w.players[o.by],t=o.fly?Math.max(0,o.fly-w.time):0
 g.root.visible=!o.gone;g.body.visible=!o.loot;g.loot.visible=!!o.loot
 const x=v?v.x+Math.sin(v.yaw)*.85:o.x,z=v?v.z+Math.cos(v.yaw)*.85:o.z
 g.root.position.set(x,v?(v.y||0)+[1.08,1.12,1.2,.92][v.k]:groundY(x,z)+(t?1.14*t/.57+1.3*Math.sin(t/.57*Math.PI):o.loot?.65+.08*Math.sin(w.time*4):.46),z)
 g.root.rotation.set(t*11,v?v.yaw:o.loot?w.time*2:0,o.hit>w.time-.2?.19:0)
 if(o.burst&&o.burst!==g.last){
 g.last=o.burst
 if(o.burst>w.time-.35&&p&&dist(p,o)<13){burst(x,z,0xf2ad5b,26);sound('impact')}
 }
 })
 }
}
