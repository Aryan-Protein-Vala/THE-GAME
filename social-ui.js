import {finale,people,closest,relation,greeting,goods,price,benefits,quest} from './bonds.mjs'
import {dist,inside} from './map.mjs'
const $=id=>document.getElementById(id)
export function nearby(w,p){
 let store=w.shops?.filter(s=>dist(s,p)<2.25).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 let resident=closest(w,p)
 if(resident&&inside(p)!==inside(resident))resident=null
 if(store&&(!resident||dist(store,p)<dist(resident,p)))return w.bots.find(b=>b.name===store.owner)
 return resident
}
function history(r){
 return r?.notes?.length?r.notes.slice(0,3).map(m=>'<div class="memory">Day '+(1+Math.floor((m.time+72)/216))+'　'+m.text+'</div>').join(''):'<div class="memory">No shared memories yet</div>'
}
export function interactions(w,p,b,send,close){
 let s=w.shops.find(s=>s.owner===b.name),r=p.bonds?.[b.name],enemy=r?.attacks||r?.trust<=-3
 let verbs=[]
 const add=(cmd,title)=>verbs.push('<button data-cmd="'+cmd+'">'+title+'</button>')
 if(dist(b,p)<3.3){
 if(!(b.down>w.time)&&!enemy){
 add('talk',r?.quest?'Discuss request':'Talk')
 add('hand','Shake hands')
 add('gift','Give 1 ore')
 }
 if(b.vital<8)add('aid','Heal · 1 rune')
 if(r?.attacks||r?.trust<0)add('reconcile',r?.quest==='mercy'?'Return supplies':'Make amends')
 if(!(b.down>w.time))add('hurt','Draw blade')
 }
 if(s&&!enemy&&!(b.down>w.time))add('buy','Buy '+goods[s.type]+' · '+price(p,b)+' ♢')
 let panel=$('social')
 panel.innerHTML='<small>✦　 '+b.job+'　 /　 '+relation(r)+'</small><h2>'+b.name+'</h2><div class="redline"><div style="width:'+b.vital*12.5+'%"></div></div><blockquote>“'+greeting(w,p,b)+'”</blockquote>'+(s?'<aside>'+goods[s.type]+' · '+s.stock+' in stock<br>'+benefits[s.type]+'</aside>':'')+'<small>What they remember</small>'+history(r)+'<div class="verbs">'+verbs.join('')+'</div><button id="leave">Leave　 Esc</button>'
 panel.hidden=false
 $('leave').onclick=close
 for(let btn of panel.querySelectorAll('[data-cmd]'))btn.onclick=()=>{close();send(btn.dataset.cmd+':'+people(w).indexOf(b))}
}
export function journal(w,p,track,close){
 const panel=$('modal')
 const score=b=>(p.bonds?.[b.name]?.quest?1000:0)+(p.bonds?.[b.name]?.notes?.[0]?.time??-1)
 const list=people(w).sort((a,b)=>score(b)-score(a)).map(b=>{
 let r=p.bonds?.[b.name],s=w.shops.find(s=>s.owner===b.name)
 const ties=Object.entries(b.affinity).filter(([,n])=>Math.abs(n)>=2).map(([name,n])=>(n>0?'Friend of ':'Rival of ')+name).join(' · ')
 return '<details '+(r?.quest?'open':'')+'><summary>'+b.name+'　<span>'+relation(r)+(s?' · Shopkeeper':'')+(r?.quest?' · Request':'')+'</span></summary><p>'+b.job+'　 ·　'+Math.round(dist(b,p))+'m　 ·　'+(b.down>w.time?'Wounded':b.task||'On duty')+'</p>'+(ties?'<p>'+ties+'</p>':'')+(s?'<p>'+goods[s.type]+' · '+s.sales+' sales · '+s.revenue+' crowns earned</p>':'')+(r?.quest?'<aside>'+quest(p,b,r)+'</aside>':'')+history(r)+'<button data-track="'+b.name+'">Find '+b.name+'</button>'+(s?' <button data-track="@'+b.name+'">Find shop</button>':'')+'</details>'
 })
 panel.innerHTML='<small>✦　 The people of Alderfall</small><h2>Field journal</h2><aside>'+finale(w,p)+'</aside><p>Approach a villager and press R. Friends share hidden requests. X strikes the nearest villager. Witnesses remember.</p><button id=close class=gold>Back to the road</button> <button id=clear>Clear route</button><section>'+list.join('')+'</section>'
 panel.hidden=false;$('close').onclick=close;$('clear').onclick=()=>{track('');close()}
 for(let btn of panel.querySelectorAll('[data-track]'))btn.onclick=()=>{track(btn.dataset.track);close()}
}
