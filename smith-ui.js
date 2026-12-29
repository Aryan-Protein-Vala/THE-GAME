import {roles,maxStamina} from './roles.mjs'
import {itemCommand,slots,storefront,egoPower} from './items.mjs'
import {alignment} from './frontier.mjs'
import {grades,phases,target,gauge,anvil,exchange} from './hearth.mjs'
import {dist} from './map.mjs'
const $=id=>document.getElementById(id)
const describe=b=>b?grades[b.tier]+' '+b.name+' #'+b.serial+' · '+b.maker+' · '+b.dur+'/'+b.max+(b.echo?' · '+b.echo+' echoes':'')+(b.reinforced?' · Reinforced by '+b.reinforced:'')+(b.cursed?' · Ashbound':''):'Starter sword'
export function sheet(w,p,send,close){
 const button=(a,v)=>'<button data-work="'+a+'">'+v+'</button>'
 const sales=(w.market||[]).map(s=>'<p>'+describe(s.item||null).replace('Starter sword','Sold')+'　'+(s.owner===p.maker?button('collect',s.item?'Reclaim':'Collect '+s.till+' ♢'):s.item?button('order'+s.lot,'Buy for '+s.price+' ♢'):'')+'</p>').join('')
 const history=(p.history||[]).map(h=>'Day '+h.day+'　'+h.reason+'　'+(h.n>0?'+':'')+h.n).join('<br>')
 $('modal').innerHTML='<small>Alderfall　 /　 '+(p.maker||'Visitor')+'</small><h2>Blade exchange</h2><aside>'+roles[p.k].weapon+' · '+(p.blade?'Bound to '+describe(p.blade):'Unbound')+'</aside>'+(p.reserve?describe(p.reserve)+' '+button('swap','Equip reserve'):'')+'<p>At Bram’s forge, press B with 2 ore and 1 rune. Press B again in the gold band for each of four steps. A guardian core and precise timing can produce a mythic blade.</p>'+button('forge','Track forge')+' '+button('repair','Repair for 1 ore')+(p.k===3?' '+button('reinforce','Reinforce once · 3 ore + 1 rune')+'<p>Fully repair and add 25 permanent integrity. Your mark stays with the blade when sold.</p>':'')+'<p>List at the striped stall southeast of the square. A buyer takes the blade immediately. Return here to collect payment.</p>'+button('stall','Track stall')+' '+button('price','Price · '+(p.price||'Auto'))+' '+button('list','List equipped blade')+'<p>Sales carry a 1.5% duty plus council levy. Fractional fees carry over.</p>'+sales+'<hr><small>Deeds　'+(p.deeds||0)+'</small><p>'+history+'</p><p>V challenges or accepts a nearby player’s duel. V again ends it. A reported assault alerts Finn. Bring 2 ore and 1 rune to the elder for restitution.</p>'+button('settle','Pay restitution')+' <button id=close class=gold>Return</button>'
 const b=p.blade,store=storefront(w,p.maker)
 const gear=Object.entries(slots).map(([k,name])=>button(k,name+' · '+(p[k]?.dur||'Craft'))).join(' ')
 const engraving=b?.maker===p.maker&&b?.tier>=4&&!b.lore?'<form id=engrave><input required placeholder="Weapon name" maxlength=22 minlength=2><input required placeholder="One line of lore" maxlength=70><button>Seal inscription</button></form>':''
 $('modal').querySelector('aside').insertAdjacentHTML('afterend',`
 <p>${b?.lore||''} ${b?.rune||''}</p>
 ${b?.ego?'<p>'+b.ego.nature+' · Ego '+b.ego.level+' · '+(egoPower(p)<0?'Refusing bond':b.ego.memories.join(' / '))+'</p>':''}
 ${engraving}
 <details><summary>Workshop · Armor, tools and runes</summary>
 <p>Each piece costs two ore and a rune at the forge. A coat blocks every third hit. Picks gather extra ore. Moonstones add 30 mana.</p>
 ${gear} ${button('salvage','Smelt shards · '+(p.shards||0))}
 <p>Elves can bind a rune for three runes. Trade enchanted blades through the exchange.</p>
 ${['Frost','Leech','Ward'].map((n,i)=>button('enchant'+i,n)).join(' ')}</details>
 <details><summary>My business · ${store?store.owner:'Open a stall'}</summary>
 <p>${store?'Your stall stands at '+store.x+', '+store.z+'. '+(store.paid>w.time?store.clerk+' on duty for '+Math.ceil(store.paid-w.time)+' seconds':'Serve in person or pay a clerk to handle your listings while away.'):'Visit a vacant plot near the exchange (−6, 8), on the south road (±10, 12), or in the Rift.'}</p>
 ${store?button('clerk','Pay one day · 1 ♢')+' '+button('dye','Change awning'):button('charter','Claim plot · 4 ♢')}
 <p>Collected duties · ${w.duties||0} ♢</p></details>`)
 const form=$('engrave')
 if(form)form.onsubmit=e=>{
 e.preventDefault()
 const cmd='inscribe:'+form.elements[0].value+':'+form.elements[1].value
 if(!itemCommand(cmd)){form.elements[1].setCustomValidity('Use letters, digits, spaces or basic punctuation');form.reportValidity();form.elements[1].oninput=()=>form.elements[1].setCustomValidity('');return}
 close();send(cmd)
 }
 $('modal').hidden=false;$('close').onclick=close
 for(let b of $('modal').querySelectorAll('[data-work]'))b.onclick=()=>{close();send(b.dataset.work)}
}
export function status(w,p){
 $('energy').style.width=(p.stamina??100)/maxStamina(p)*100+'%'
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
