// Keep touch and keyboard on the same input path. The canvas still handles camera dragging.
export function touchControls(pad,move,send){
 let stick=pad.querySelector('#stick'),thumb=stick.firstElementChild
 function sample(e){
 const r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,z=e.clientY-r.y-r.height/2
 const mag=Math.hypot(x,z),scale=Math.max(mag,r.width*.33)
 thumb.style.transform='translate('+x/scale*31+'px,'+z/scale*31+'px)'
 move(mag<7?0:x/scale,mag<7?0:z/scale,mag>r.width*.38)
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);sample(e)}
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))sample(e)}
 stick.onlostpointercapture=()=>{thumb.style.transform='';move(0,0,false)}
 for(let btn of pad.querySelectorAll('button'))btn.onpointerdown=e=>{e.preventDefault();send(btn.dataset.cmd)}
}
