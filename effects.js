// Short, non-musical Foley synthesized locally, only after a user gesture.
let ctx,noise
export function activate(){
 if(ctx){ctx.resume();return}
 if(!window.AudioContext)return
 ctx=new AudioContext()
 noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const a=noise.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
}
function pulse(start,end,length,volume,delay=0,tone=false,out=ctx?.destination){
 if(!ctx)return
 let s=tone?ctx.createOscillator():ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime+delay
 if(!tone)s.buffer=noise
 filter.type='bandpass';filter.Q.value=.87
 let f=tone?s.frequency:filter.frequency;f.setValueAtTime(start,t);f.exponentialRampToValueAtTime(end,t+length)
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+length)
 if(tone)s.connect(gain);else s.connect(filter).connect(gain)
 gain.connect(out);s.start(t);s.stop(t+length+.01)
}
export function sound(name){
 if(name==='step')pulse(320+Math.random()*120,100,.14,.104)
 if(name==='roll')pulse(950,80,.52,.31)
 if(name==='swing')pulse(3800,160,.32,.36,.08)
 if(name==='impact'){pulse(1200,80,.27,.55);pulse(161,49,.21,.22,0,true)}
 if(name==='mine'){pulse(3400,490,.21,.47);pulse(1567,1450,.47,.09,0,true);pulse(2913,2833,.29,.04,.02,true)}
 if(name==='trade'){pulse(4670,1660,.19,.18);pulse(3200,2890,.31,.05,.06,true)}
}
let breezeAt=0,forgeAt=0
export function ambience(p,hour,yaw){
 if(!ctx||ctx.state!=='running'||document.hidden)return
 if(ctx.currentTime>breezeAt){
 breezeAt=ctx.currentTime+1.3+Math.random()
 pulse(450,210,.95,.06)
 if(hour<6||hour>18)for(let j=0;j<3;j++)pulse(4800,5400,.065,.008,j*.105,true)
 }
 const d=Math.hypot(9-p.x,-2-p.z)
 if(d<10&&ctx.currentTime>forgeAt){
 forgeAt=ctx.currentTime+2.2
 const pan=ctx.createStereoPanner()
 pan.pan.value=Math.max(-1,Math.min(1,((9-p.x)*Math.cos(yaw)+(-2-p.z)*Math.sin(yaw))/Math.max(1,d)))
 pan.connect(ctx.destination)
 pulse(2180,1690,.31,.035*(1-d/10),0,true,pan)
 pulse(950,360,.18,.3*(1-d/10),0,false,pan)
 setTimeout(()=>pan.disconnect(),600)
 }
}
