import {quote} from './director.mjs'
import {alignment} from './frontier.mjs'
import {stats,kin,power,stories,threshold,skills} from './stats.mjs'
export function chronicle(w,p,send,close){
 const modal=document.getElementById('modal')
 const [title,quest]=stories[p.k]
 const hidden=Object.keys(p.hidden||{})
 const button=(a,t,off=false)=>'<button data-order="'+a+'" '+(off?'disabled':'')+'>'+t+'</button>'
 modal.innerHTML=`<small>Level ${p.level||0}　 /　 ${p.xp||0} of ${threshold(p.level||0)} XP　 ·　 ${alignment(p.deeds)}</small>
 <h2>${title}</h2><p>${p.originDone?'✓ Origin complete':quest}　${p.points||0} points available</p>
 <div class=allocation>${stats.map((key,i)=>button('stat'+i,key+'　'+power(p,key).toFixed(1)+'　×'+(kin[p.k][key]||1)+'　+',!p.points)).join('')}</div>
 <p>Strength improves damage, stamina raises health, agility increases speed, intellect reduces cooldowns, dexterity aids forging and guards, and magic strengthens spells.</p>
 <small>Kin arts　 ·　 ${Math.floor(p.mana||0)} mana</small><p>${skills[p.k].map((s,i)=>button('skill'+(i+1),(i+1)+'　'+s)).join(' ')}</p>
 ${hidden.length?'<p>Awakened　'+hidden.join(' · ')+'</p>':''}
 <details><summary>Field notes　 ·　 ${p.seen?.length||0} / 6 sites</summary>
 <p>${p.seen?.join(' · ')||'Approach a landmark to record it.'}</p>
 <p>${p.mined||0} veins · ${p.guards||0} perfect guards · ${p.kills} hunts · ${p.works} public works</p>
 <p>At the north bell, Z opens the Rift. Gather ash at violet spires. The north altar grants penance, the eastern forge tempers blades and the western market trades runes for ore. Z at the south gate returns you home. The northern ruins and Rift allow open combat. Defeat costs 40% of ore and runes.</p>
 </details><details><summary>Council　 ·　 ${w.era||'Founding'} era</summary>
 <p>Ruler　${w.ruler||'Vacant'} · Morale ${Math.floor(w.morale??80)}% · Levy ${w.tax||0}%</p>
 <p>Protectors can take the throne at the keep. Each decree changes the levy by three points. Above 12% morale falls. Below 30% anyone can rebel.</p>
 ${button('claim','Claim / decree / rebel')} ${button('bounty','Take bounty at Watch')} ${button('sneak',p.sneaking?'Stand up':'Sneak')}
 <p>Watch · ${w.strike?'On strike':'On patrol'}</p>
 ${w.ruler&&p.maker===w.ruler?'<input id=levy type=range min=0 max=15 value="'+w.tax+'"><output>'+w.tax+'%</output> '+button('levy'+w.tax,'Set tax')+' '+button('wages','Pay watch · 2 ♢')+' '+button('wardens','Extra patrol · 2 ♢'):''}
 <p>Exchange at the keep or Ash Market · ${p.ash||0} ash · ${p.seals||0} seals</p>
 ${w.cash.Reserve?button('buyAsh','1 ♢ → '+quote(w).buy+' ash',!quote(w).buy)+' '+button('sellAsh',quote(w).sell+' ash → 1 ♢',!quote(w).sell):button('seedPool','Ruler · seed reserve for 6 ♢')}
 ${button('buySeal','6 ash → seal')} ${button('spendSeal','Seal → forge core')}
 <p>Siege entry is voluntary. Losing champions above level 10 reset to level 10. Their equipped blade shatters. Other property stays safe.</p>
 ${w.war?p.zone==='arena'?'Capture the seal. Only leaders score occupation in round three.':button('spectate',p.watch?'Leave stands':'Spectate'):button('enlist',p.enlisted?'Withdraw':'Accept risk and enlist')}
 <p>${w.war?'Hold the central seal　'+w.war.light+' vs '+w.war.dark:'Next siege selection in '+Math.ceil((w.nextWar-w.time)/60)+' minutes. A paragon and exile must both be present.'}</p>
 ${(w.chronicle||[]).map(c=>c.era+' · '+c.light+' vs '+c.dark).join('<br>')}</details>
 <details><summary>World epics</summary>${(w.epics||[]).map(e=>'<p>Day '+e.day+' · '+e.text+'</p>').join('')||'<p>Complete the six works to leave a mark.</p>'}</details>
 <p>${button('call','Starcall')} ${button('rift','Cross portal')} <button class=gold id=close>Return</button></p>`
 modal.hidden=false;modal.querySelector('#close').onclick=close
 const levy=modal.querySelector('#levy')
 if(levy)levy.oninput=()=>{levy.nextElementSibling.textContent=levy.value+'%';levy.nextElementSibling.nextElementSibling.dataset.order='levy'+levy.value}
 for(const b of modal.querySelectorAll('[data-order]'))b.onclick=()=>{close();send(b.dataset.order)}
}
