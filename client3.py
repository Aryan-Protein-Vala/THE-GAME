s=open('v2/game.js').read()
s="import {wolf} from './wolf.js'\nimport {hour,projects} from './society.mjs'\n"+s
s=s.replace('??0,w=realm()','??2,w=realm()')
s=s[:s.index(' let head=')]+''' const wag=i===2?wolf(rig):null
 let ward=new T.Mesh(new T.TorusGeometry(.94,.046,6,44),new T.MeshBasicMaterial({color:0x70fafa,transparent:true,opacity:.84}))
 root.add(ward);ward.position.set(0,1,.54)
 let sack=new T.Mesh(new T.DodecahedronGeometry(.32),new T.MeshStandardMaterial({color:0xbb7835,flatShading:true}))
 root.add(sack);sack.position.set(.29,.93,-.41)
'''+s[s.index(' let pick='):]
s=s.replace('let a=p.act||','''wag?.(time,p.moving);ward.visible=p.act==='parry'&&p.left>.24;sack.visible=!!p.load
 let a=p.act||''').replace("if(p.act){next.setLoop","if(p.act&&a!=='parry'){next.setLoop").replace("a!=='roll'&&a!=='use'","a!=='roll'&&a!=='use'&&a!=='parry'")
s=s.replace('Wild strength  ·  Heavy strikes','Greyfang  ·  Lunging strikes and double base damage')
s=s.replace("if(saved?.players.You.k===k)w=saved;else join(w,id,k);begin()",'''if(saved?.players.You.k===k){
 w=saved
 let elapsed=Math.min(600,Math.max(0,(Date.now()-(w.savedAt||Date.now()))/1000)),old=w.stage
 let player=w.players.You;w.players={}
 for(let t=.05;t<=elapsed;t+=.05)step(w,{},.05)
 w.players.You=player
 if(w.stage>old){player.msg='While you were away • '+(w.stage-old)+' projects funded';player.until=w.time+6}
 }else join(w,id,k);begin()''')
s=s.replace("if(playing&&!online)localStorage.setItem(key,JSON.stringify(w))","if(playing&&!online){w.savedAt=Date.now();localStorage.setItem(key,JSON.stringify(w))}")
s=s.replace("if(e.code==='KeyQ')","if(e.code==='KeyF')pending='parry'\n if(e.code==='KeyT')pending='trade'\n if(e.code==='KeyQ')")
s=s.replace("if(stage<3&&w.stage>=3)modal(true);stage=w.stage","if(stage<3&&w.stage>=3&&w.players[id]?.works&&w.players[id].until>w.time&&w.players[id].msg==='The beacon burns')modal(true);stage=w.stage")
s=s.replace("+' NPC shipments", "+' NPC shipments")
s=s.replace(" '<div id=log>'"," '<div id=log>'")
s=s.replace(" $('close').onclick",''' let ranks=[...w.bots,...Object.entries(w.players).map(([name,p])=>({...p,name,job:'Adventurer',task:'Exploring',purse:p.coins}))].sort((a,b)=>(b.works-a.works)||(b.kills-a.kills))
 $('log').insertAdjacentHTML('beforebegin','<small>Village standings · '+w.stage+' funded</small><table><thead><tr><th>Resident</th><th>Activity</th><th>Gold</th><th>Builds</th><th>Kills</th></tr></thead><tbody>'+ranks.map(b=>'<tr><td>'+b.name+'</td><td>'+(b.task||b.job)+'</td><td>'+b.purse+'</td><td>'+b.works+'</td><td>'+b.kills+'</td></tr>').join('')+'</tbody></table><small>Recent events</small>')
 $('close').onclick''')
s=s.replace("let direction=Math.atan2","""let h=hour(w)
 $('area').textContent+='  ·  '+String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0')
 $('news').textContent=w.newsUntil>w.time?w.news:''
 let direction=Math.atan2""")
s=s.replace("w.stage>=3?'Free roam':'Light the beacon　'+w.stage+' / 3'","w.stage>=6?'Patrol fund · '+w.stage:projects[w.stage]+'　'+w.stage+' / 6'")
s=s.replace("$('toast').textContent=p.until>w.time?p.msg:''","""let merchant=w.bots.find(b=>b.job==='Merchant'&&dist(b,p)<3&&b.purse>=2)
 if(merchant&&p.ore)$('action').textContent='E  Interact   ·   T  Sell ore to '+merchant.name+'  +2'
 $('toast').textContent=p.riposte>w.time?'Perfect guard • Strike now':p.until>w.time?p.msg:''""")
s=s.replace("b.name+' · '+b.job","b.name+' · '+(b.task||b.job)")
s=s.replace("f.z,(f.max>3?", "f.z,f.wind>0?'⚠  Guard or dodge':(f.max>3?")
s=s.replace("const clips=",'''const warnings=mobs.map(()=>{
 let m=new T.Mesh(new T.RingGeometry(.91,1,54),new T.MeshBasicMaterial({color:0xff4f31,side:T.DoubleSide,transparent:true,opacity:.85,depthWrite:false}))
 m.rotation.x=-Math.PI/2;scene.add(m);return m
})
const clips=''')
s=s.replace("if(f.flash&&!g.was){burst", """let circle=warnings[i];circle.visible=!f.dead&&f.wind>0
 if(circle.visible){circle.position.set(f.x,.095,f.z);circle.scale.setScalar(f.radius);circle.material.color.setHex(f.wind<.36?0xffda64:0xf44325);g.position.y+=.32}
 if(f.flash&&!g.was){burst""")
s=s.replace("if(playing&&w.players[id]&&dist(w.players[id],f)<6){shake=.15;", """if(playing&&w.players[id]&&dist(w.players[id],f)<6){
 let marker=document.createElement('b'),pt=new T.Vector3(f.x,2,f.z).project(cam)
 marker.className='damage';marker.textContent=f.damage===0?'GUARD':'−'+(f.damage||1);marker.style.left=(1+pt.x)*50+'%';marker.style.top=(1-pt.y)*50+'%';$('labels').appendChild(marker);setTimeout(()=>marker.remove(),690)
 shake=.12;""")
s=s.replace('i!==7)','![4,6,7].includes(i))')
s=s.replace('12.32','12.83')
open('game.js','w').write(s)
s=open('v2/template.html').read().replace('</style>','''#news{position:absolute;bottom:14%;left:3%;color:#ffdf9d;font:17px Georgia}table{width:100%;font-size:13px;text-align:left;border-collapse:collapse;margin:10px 0 17px}td,th{padding:4px;border-bottom:1px solid #ab945544}th{color:#efcf8d}#modal{width:min(595px,95vw)}.damage{position:absolute;color:#ffedaa;font:bold 33px Georgia;text-shadow:0 2px 4px #421505;animation:rise .69s ease-out forwards}@keyframes rise{to{transform:translateY(-64px);opacity:0}}#help{font-size:clamp(10px,1.12vw,14px)}
</style>''').replace('<div id=stats>','<div id=news></div><div id=stats>').replace('Q　Dodge','F　Guard　 ·　 Q　Dodge')
open('template.html','w').write(s)
