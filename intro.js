import {stories} from './stats.mjs'
export const lines=[
 ['The wax is broken. A seal alone will never win this town.','The guild pays six crowns for two ore and a rune.','Take your first earnings to the elder. Let the town see what they built.'],
 ['The roots beneath the well have gone quiet.','Follow the western road to the pool under the windmill.','Bind a rune to a blade at the eastern forge and pass it on.'],
 ['Your pack crossed the ice. You alone made the road.','Seek a wisp. When its warning turns gold, guard and strike back.','Return to Sable after your first hunt. She will know the mark.'],
 ['I know that hammer. The last smith of the pass carried it.','Mine a blue vein. A single seam will give your kin enough ore.','At the eastern forge, press B in the gold band four times.']
]
export function awakening(p,age){
 const panel=document.getElementById('origin')
 panel.hidden=age<0||age>=60||p.originDone
 if(panel.hidden)return
 const i=Math.floor(age/20)
 if(panel.dataset.page!==String(i)){
 panel.dataset.page=i
 panel.innerHTML='<small>LARK　 /　 '+stories[p.k][0]+'</small><br>'+lines[p.k][i]+'<small>　 Esc · skip</small>'
 }
}
