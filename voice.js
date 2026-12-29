// Small-room voice. Signed PCM, mono, 8 kHz. Only mic-enabled clients send samples.
let ctx,stream,source,processor,mode=1,listening=false,pending=false,revision=0
const blocked=new Set(),ends=new Map()
const modes=['Whisper · 3m','Talk · 18m','Shout · 35m']
export function silence(){
 revision++
 stream?.getTracks().forEach(t=>t.stop());source?.disconnect();processor?.disconnect()
 stream=source=processor=null
}
export function leaveAudio(){
 silence();listening=false;ctx?.close();ctx=null;ends.clear()
}
window.addEventListener('pagehide',leaveAudio)
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
export function voicePanel(ws,w,id,close){
 const modal=document.getElementById('modal')
 const draw=()=>{
 modal.hidden=false
 modal.innerHTML='<small>Shared village　 /　 Voice</small><h2>Nearby voices</h2><p>Audio passes through the relay and host Mac. Nearby listeners can hear you while the mic is on. The game does not save speech. Hiding this tab stops your mic.</p><button id=listen>'+(listening?'Disconnect audio':'Listen')+'</button> <button id=mic '+(pending?'disabled':'')+'>'+(stream?'Stop microphone':'Enable microphone')+'</button> <button id=range>'+modes[mode]+'</button><p id=voiceError></p><div id=listeners></div><button id=close class=gold>Return</button>'
 const el=k=>modal.querySelector('#'+k)
 el('close').onclick=close
 el('listen').onclick=async()=>{
 if(listening){leaveAudio();ws.send(JSON.stringify({listen:false}))}
 else await listen()
 draw()
 }
 async function listen(){
 ctx??=new AudioContext()
 await ctx.resume();listening=true;ws.send(JSON.stringify({listen:true}))
 }
 el('range').onclick=()=>{mode=(mode+1)%3;draw()}
 el('mic').onclick=async()=>{
 if(stream){silence();draw();return}
 const token=++revision
 pending=true;draw()
 const current=el('mic')
 let error=''
 try{
 await listen()
 const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})
 if(revision!==token||!current.isConnected||modal.hidden||ws.readyState!==1){input.getTracks().forEach(t=>t.stop());return}
 stream=input;source=ctx.createMediaStreamSource(stream)
 processor=ctx.createScriptProcessor(2048,1,1)
 let phase=0,index=1,frame=new Uint8Array(321)
 processor.onaudioprocess=e=>{
 if(!stream||!ctx||ws.readyState!==1)return
 const samples=e.inputBuffer.getChannelData(0)
 for(const v of samples){
 phase+=8000
 if(phase<ctx.sampleRate)continue
 phase-=ctx.sampleRate
 frame[index++]=Math.max(0,Math.min(255,128+Math.round(v*127)))
 if(index===321){frame[0]=mode;if(ws.bufferedAmount<4096)ws.send(frame);index=1}
 }
 }
 source.connect(processor);processor.connect(ctx.destination)
 }catch{silence();error='Microphone unavailable. Check browser permissions.'}
 finally{pending=false;if(current.isConnected&&!modal.hidden){draw();el('voiceError').textContent=error}}
 }
 for(const key of Object.keys(w.players))if(key!==id){
 const b=document.createElement('button')
 b.textContent=(blocked.has(key)?'Unmute ':'Mute ')+key
 b.onclick=()=>{if(blocked.has(key))blocked.delete(key);else blocked.add(key);ws.send(JSON.stringify({mute:key,on:blocked.has(key)}));draw()}
 el('listeners').append(b)
 }
 }
 draw()
}
export const audioLabel=()=>stream?'● MIC · '+modes[mode]:listening?'Listening · N':'Voice · N'
export function hear(packet,w,id,yaw){
 if(!listening||!ctx||blocked.has(packet.from))return
 const me=w.players[id],them=w.players[packet.from]
 if(!me||!them)return
 const dx=them.x-me.x,dz=them.z-me.z,d=Math.hypot(dx,dz)
 const buffer=ctx.createBuffer(1,320,8000)
 const samples=buffer.getChannelData(0)
 for(let i=0;i<320;i++)samples[i]=(packet.audio[i]-128)/128
 const src=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner()
 gain.gain.value=Math.max(0,1-d/packet.range)**1.3
 pan.pan.value=Math.max(-1,Math.min(1,(dx*Math.cos(yaw)+dz*Math.sin(yaw))/Math.max(1,d)))
 src.buffer=buffer;src.connect(gain).connect(pan).connect(ctx.destination)
 let t=Math.max(ctx.currentTime+.01,ends.get(packet.from)||0)
 if(t>ctx.currentTime+.25)t=ctx.currentTime+.01
 src.start(t);ends.set(packet.from,t+.04)
}
