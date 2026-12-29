import {alignment} from './frontier.mjs'
import {grades,phases,target,gauge,anvil,exchange} from './hearth.mjs'
import {dist} from './map.mjs'
const $=id=>document.getElementById(id)
const describe=b=>b?grades[b.tier]+' '+b.name+' #'+b.serial+' · '+b.maker+' · '+b.dur+'/'+b.max+(b.echo?' · '+b.echo+' echoes':'')+(b.cursed?' · Ashbound':''):'Starter sword'
export function sheet(w,p,send,close){
 const button=(a,v)=>'<button data-work="'+a+'">'+v+'</button>'
 const sales=(w.market||[]).map(s=>'<p>'+describe(s.item||null).replace('Starter sword','Sold')+'　'+(s.owner===p.maker?button('collect',s.item?'Reclaim':'Collect '+s.till+' ♢'):s.item?button('order'+s.lot,'Buy for '+s.price+' ♢'):'')+'</p>').join('')
 const history=(p.history||[]).map(h=>'Day '+h.day+'　'+h.reason+'　'+(h.n>0?'+':'')+h.n).join('<br>')
 $('modal').innerHTML='<small>Alderfall　 /　 '+(p.maker||'Visitor')+'</small><h2>Blade exchange</h2><aside>'+describe(p.blade)+'</aside>'+(p.reserve?describe(p.reserve)+' '+button('swap','Equip reserve'):'')+'<p>At Bram’s forge, press B with 2 ore and 1 rune. Press B again in the gold band for each of four steps. A guardian core and precise timing can produce a mythic blade.</p>'+button('forge','Track forge')+' '+button('repair','Repair for 1 ore')+'<p>List at the striped stall southeast of the square. A buyer takes the blade immediately. Return here to collect payment.</p>'+button('stall','Track stall')+' '+button('price','Price · '+(p.price||'Auto'))+' '+button('list','List equipped blade')+'<p>Sales carry a 1.5% duty plus council levy. Fractional fees carry over.</p>'+sales+'<hr><small>Deeds　'+(p.deeds||0)+'</small><p>'+history+'</p><p>V challenges or accepts a nearby player’s duel. V again ends it. A reported assault alerts Finn. Bring 2 ore and 1 rune to the elder for restitution.</p>'+button('settle','Pay restitution')+' <button id=close class=gold>Return</button>'
 $('modal').hidden=false;$('close').onclick=close
 for(let b of $('modal').querySelectorAll('[data-work]'))b.onclick=()=>{close();send(b.dataset.work)}
}
export function status(w,p){
 $('energy').style.width=(p.stamina??100)/(100+(p.stats?.STA||0)*2)*100+'%'
 let d=p.deeds||0
 $('deed').textContent=(p.wanted>w.time?'WANTED · ':p.report?'Witness running · ':alignment(d)+' ')+(d>0?'+':'')+d
 $('fame').style.left=(50+d/200)+'%'
 const f=p.forge
 $('smith').hidden=!f
 if(f){
 $('phase').textContent=(f.phase+1)+' / 4　'+phases[f.phase]
 $('progress').textContent='B　Strike in the gold band　 ·　 '+Math.ceil(16-(w.time-f.start))+'s'
 $('band').style.left=target[f.phase]*100+'%'
 $('needle').style.left=gauge(w.time,f)*100+'%'
 }
 $('gear').textContent=p.duel?'Duel • '+(p.duelHP??8)+' vs '+(w.players[p.duel]?.duelHP??8)+'　V stop':p.blade?describe(p.blade):''
 if(dist(p,anvil)<3&&!f)$('prompt').textContent='B　Forge a blade　 ·　 M　Equipment'
 if(dist(p,exchange)<3)$('prompt').textContent='M　Trade at the blade exchange'
}
