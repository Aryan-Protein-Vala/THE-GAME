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
function pulse(start,end,length,volume,delay=0,tone=false){
 if(!ctx)return
 let s=tone?ctx.createOscillator():ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime+delay
 if(!tone)s.buffer=noise
 filter.type='bandpass';filter.Q.value=.87
 let f=tone?s.frequency:filter.frequency;f.setValueAtTime(start,t);f.exponentialRampToValueAtTime(end,t+length)
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+length)
 if(tone)s.connect(gain);else s.connect(filter).connect(gain)
 gain.connect(ctx.destination);s.start(t);s.stop(t+length+.01)
}
export function sound(name){
 if(name==='step')pulse(320+Math.random()*120,100,.14,.104)
 if(name==='roll')pulse(950,80,.52,.31)
 if(name==='swing')pulse(3800,160,.32,.36,.08)
 if(name==='impact'){pulse(1200,80,.27,.55);pulse(161,49,.21,.22,0,true)}
 if(name==='mine'){pulse(3400,490,.21,.47);pulse(1567,1450,.47,.09,0,true);pulse(2913,2833,.29,.04,.02,true)}
 if(name==='trade'){pulse(4670,1660,.19,.18);pulse(3200,2890,.31,.05,.06,true)}
}
