(()=>{var Ge=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Xx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ve,se=Ge(()=>{Ve=["web/kin0-c70fe94568f4.glb","web/kin1-dbe05e235bef.glb","web/kin2-ff05e1810263.glb","web/kin3-f33b567f50ab.glb"]});function Xh(n,e,t){let i=e,r=i+t,s=[],o="";for(;i<r;){let a=n[i++];if((a&128)===0)s.push(a);else if((a&224)===192){let l=n[i++]&63;s.push((a&31)<<6|l)}else if((a&240)===224){let l=n[i++]&63,c=n[i++]&63;s.push((a&31)<<12|l<<6|c)}else if((a&248)===240){let l=n[i++]&63,c=n[i++]&63,h=n[i++]&63,u=(a&7)<<18|l<<12|c<<6|h;u>65535&&(u-=65536,s.push(u>>>10&1023|55296),u=56320|u&1023),s.push(u)}else s.push(a);s.length>=Yx&&(o+=String.fromCharCode(...s),s.length=0)}return s.length>0&&(o+=String.fromCharCode(...s)),o}function $x(n,e,t){let i=n.subarray(e,e+t);return jx.decode(i)}function cp(n,e,t){return t>Kx?$x(n,e,t):Xh(n,e,t)}var LS,Yx,jx,Kx,qh=Ge(()=>{se();LS=new TextEncoder,Yx=4096;jx=new TextDecoder,Kx=200});var zr,hp=Ge(()=>{se();zr=class{type;data;constructor(e,t){this.type=e,this.data=t}}});var En,Yh=Ge(()=>{se();En=class n extends Error{constructor(e){super(e);let t=Object.create(n.prototype);Object.setPrototypeOf(this,t),Object.defineProperty(this,"name",{configurable:!0,enumerable:!1,value:n.name})}}});function up(n,e,t){let i=Math.floor(t/4294967296),r=t;n.setUint32(e,i),n.setUint32(e+4,r)}function ll(n,e){let t=n.getInt32(e),i=n.getUint32(e+4);return t*4294967296+i}function dp(n,e){let t=n.getUint32(e),i=n.getUint32(e+4);return t*4294967296+i}var jh=Ge(()=>{se()});function ey({sec:n,nsec:e}){if(n>=0&&e>=0&&n<=Qx)if(e===0&&n<=Jx){let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,n),t}else{let t=n/4294967296,i=n&4294967295,r=new Uint8Array(8),s=new DataView(r.buffer);return s.setUint32(0,e<<2|t&3),s.setUint32(4,i),r}else{let t=new Uint8Array(12),i=new DataView(t.buffer);return i.setUint32(0,e),up(i,4,n),t}}function ty(n){let e=n.getTime(),t=Math.floor(e/1e3),i=(e-t*1e3)*1e6,r=Math.floor(i/1e9);return{sec:t+r,nsec:i-r*1e9}}function ny(n){if(n instanceof Date){let e=ty(n);return ey(e)}else return null}function iy(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength);switch(n.byteLength){case 4:return{sec:e.getUint32(0),nsec:0};case 8:{let t=e.getUint32(0),i=e.getUint32(4),r=(t&3)*4294967296+i,s=t>>>2;return{sec:r,nsec:s}}case 12:{let t=ll(e,4),i=e.getUint32(0);return{sec:t,nsec:i}}default:throw new En(`Unrecognized data size for timestamp (expected 4, 8, or 12): ${n.length}`)}}function ry(n){let e=iy(n);return new Date(e.sec*1e3+e.nsec/1e6)}var Zx,Jx,Qx,fp,pp=Ge(()=>{se();Yh();jh();Zx=-1,Jx=4294967296-1,Qx=17179869184-1;fp={type:Zx,encode:ny,decode:ry}});var cl,mp=Ge(()=>{se();hp();pp();cl=class n{static defaultCodec=new n;__brand;builtInEncoders=[];builtInDecoders=[];encoders=[];decoders=[];constructor(){this.register(fp)}register({type:e,encode:t,decode:i}){if(e>=0)this.encoders[e]=t,this.decoders[e]=i;else{let r=-1-e;this.builtInEncoders[r]=t,this.builtInDecoders[r]=i}}tryToEncode(e,t){for(let i=0;i<this.builtInEncoders.length;i++){let r=this.builtInEncoders[i];if(r!=null){let s=r(e,t);if(s!=null){let o=-1-i;return new zr(o,s)}}}for(let i=0;i<this.encoders.length;i++){let r=this.encoders[i];if(r!=null){let s=r(e,t);if(s!=null){let o=i;return new zr(o,s)}}}return e instanceof zr?e:null}decode(e,t,i){let r=t<0?this.builtInDecoders[-1-t]:this.decoders[t];return r?r(e,t,i):new zr(t,e)}}});function sy(n){return n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer}function Kh(n){return n instanceof Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):sy(n)?new Uint8Array(n):Uint8Array.from(n)}var gp=Ge(()=>{se()});function hl(n){return`${n<0?"-":""}0x${Math.abs(n).toString(16).padStart(2,"0")}`}var xp=Ge(()=>{se()});var oy,ay,ul,yp=Ge(()=>{se();qh();oy=16,ay=16,ul=class{hit=0;miss=0;caches;maxKeyLength;maxLengthPerKey;constructor(e=oy,t=ay){this.maxKeyLength=e,this.maxLengthPerKey=t,this.caches=[];for(let i=0;i<this.maxKeyLength;i++)this.caches.push([])}canBeCached(e){return e>0&&e<=this.maxKeyLength}find(e,t,i){let r=this.caches[i-1];e:for(let s of r){let o=s.bytes;for(let a=0;a<i;a++)if(o[a]!==e[t+a])continue e;return s.str}return null}store(e,t){let i=this.caches[e.length-1],r={bytes:e,str:t};i.length>=this.maxLengthPerKey?i[Math.random()*i.length|0]=r:i.push(r)}decode(e,t,i){let r=this.find(e,t,i);if(r!=null)return this.hit++,r;this.miss++;let s=Xh(e,t,i),o=Uint8Array.prototype.slice.call(e,t,t+i);return this.store(o,s),s}}});var $h,Go,vp,ly,Zh,Vo,Jh,cy,_p,hy,dl,Mp=Ge(()=>{se();xp();mp();jh();qh();gp();yp();Yh();$h="array",Go="map_key",vp="map_value",ly=n=>{if(typeof n=="string"||typeof n=="number")return n;throw new En("The type of key must be string or number but "+typeof n)},Zh=class{stack=[];stackHeadPosition=-1;get length(){return this.stackHeadPosition+1}top(){return this.stack[this.stackHeadPosition]}pushArrayState(e){let t=this.getUninitializedStateFromPool();t.type=$h,t.position=0,t.size=e,t.array=new Array(e)}pushMapState(e){let t=this.getUninitializedStateFromPool();t.type=Go,t.readCount=0,t.size=e,t.map={}}getUninitializedStateFromPool(){if(this.stackHeadPosition++,this.stackHeadPosition===this.stack.length){let e={type:void 0,size:0,array:void 0,position:0,readCount:0,map:void 0,key:null};this.stack.push(e)}return this.stack[this.stackHeadPosition]}release(e){if(this.stack[this.stackHeadPosition]!==e)throw new Error("Invalid stack state. Released state is not on top of the stack.");if(e.type===$h){let i=e;i.size=0,i.array=void 0,i.position=0,i.type=void 0}if(e.type===Go||e.type===vp){let i=e;i.size=0,i.map=void 0,i.readCount=0,i.type=void 0}this.stackHeadPosition--}reset(){this.stack.length=0,this.stackHeadPosition=-1}},Vo=-1,Jh=new DataView(new ArrayBuffer(0)),cy=new Uint8Array(Jh.buffer);try{Jh.getInt8(0)}catch(n){if(!(n instanceof RangeError))throw new Error("This module is not supported in the current JavaScript engine because DataView does not throw RangeError on out-of-bounds access")}_p=new RangeError("Insufficient data"),hy=new ul,dl=class n{extensionCodec;context;useBigInt64;rawStrings;maxStrLength;maxBinLength;maxArrayLength;maxMapLength;maxExtLength;keyDecoder;mapKeyConverter;totalPos=0;pos=0;view=Jh;bytes=cy;headByte=Vo;stack=new Zh;entered=!1;constructor(e){this.extensionCodec=e?.extensionCodec??cl.defaultCodec,this.context=e?.context,this.useBigInt64=e?.useBigInt64??!1,this.rawStrings=e?.rawStrings??!1,this.maxStrLength=e?.maxStrLength??4294967295,this.maxBinLength=e?.maxBinLength??4294967295,this.maxArrayLength=e?.maxArrayLength??4294967295,this.maxMapLength=e?.maxMapLength??4294967295,this.maxExtLength=e?.maxExtLength??4294967295,this.keyDecoder=e?.keyDecoder!==void 0?e.keyDecoder:hy,this.mapKeyConverter=e?.mapKeyConverter??ly}clone(){return new n({extensionCodec:this.extensionCodec,context:this.context,useBigInt64:this.useBigInt64,rawStrings:this.rawStrings,maxStrLength:this.maxStrLength,maxBinLength:this.maxBinLength,maxArrayLength:this.maxArrayLength,maxMapLength:this.maxMapLength,maxExtLength:this.maxExtLength,keyDecoder:this.keyDecoder})}reinitializeState(){this.totalPos=0,this.headByte=Vo,this.stack.reset()}setBuffer(e){let t=Kh(e);this.bytes=t,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.pos=0}appendBuffer(e){if(this.headByte===Vo&&!this.hasRemaining(1))this.setBuffer(e);else{let t=this.bytes.subarray(this.pos),i=Kh(e),r=new Uint8Array(t.length+i.length);r.set(t),r.set(i,t.length),this.setBuffer(r)}}hasRemaining(e){return this.view.byteLength-this.pos>=e}createExtraByteError(e){let{view:t,pos:i}=this;return new RangeError(`Extra ${t.byteLength-i} of ${t.byteLength} byte(s) found at buffer[${e}]`)}decode(e){if(this.entered)return this.clone().decode(e);try{this.entered=!0,this.reinitializeState(),this.setBuffer(e);let t=this.doDecodeSync();if(this.hasRemaining(1))throw this.createExtraByteError(this.pos);return t}finally{this.entered=!1}}*decodeMulti(e){if(this.entered){yield*this.clone().decodeMulti(e);return}try{for(this.entered=!0,this.reinitializeState(),this.setBuffer(e);this.hasRemaining(1);)yield this.doDecodeSync()}finally{this.entered=!1}}async decodeAsync(e){if(this.entered)return this.clone().decodeAsync(e);try{this.entered=!0;let t=!1,i;for await(let a of e){if(t)throw this.entered=!1,this.createExtraByteError(this.totalPos);this.appendBuffer(a);try{i=this.doDecodeSync(),t=!0}catch(l){if(!(l instanceof RangeError))throw l}this.totalPos+=this.pos}if(t){if(this.hasRemaining(1))throw this.createExtraByteError(this.totalPos);return i}let{headByte:r,pos:s,totalPos:o}=this;throw new RangeError(`Insufficient data in parsing ${hl(r)} at ${o} (${s} in the current buffer)`)}finally{this.entered=!1}}decodeArrayStream(e){return this.decodeMultiAsync(e,!0)}decodeStream(e){return this.decodeMultiAsync(e,!1)}async*decodeMultiAsync(e,t){if(this.entered){yield*this.clone().decodeMultiAsync(e,t);return}try{this.entered=!0;let i=t,r=-1;for await(let s of e){if(t&&r===0)throw this.createExtraByteError(this.totalPos);this.appendBuffer(s),i&&(r=this.readArraySize(),i=!1,this.complete());try{for(;yield this.doDecodeSync(),--r!==0;);}catch(o){if(!(o instanceof RangeError))throw o}this.totalPos+=this.pos}}finally{this.entered=!1}}doDecodeSync(){e:for(;;){let e=this.readHeadByte(),t;if(e>=224)t=e-256;else if(e<192)if(e<128)t=e;else if(e<144){let r=e-128;if(r!==0){this.pushMapState(r),this.complete();continue e}else t={}}else if(e<160){let r=e-144;if(r!==0){this.pushArrayState(r),this.complete();continue e}else t=[]}else{let r=e-160;t=this.decodeString(r,0)}else if(e===192)t=null;else if(e===194)t=!1;else if(e===195)t=!0;else if(e===202)t=this.readF32();else if(e===203)t=this.readF64();else if(e===204)t=this.readU8();else if(e===205)t=this.readU16();else if(e===206)t=this.readU32();else if(e===207)this.useBigInt64?t=this.readU64AsBigInt():t=this.readU64();else if(e===208)t=this.readI8();else if(e===209)t=this.readI16();else if(e===210)t=this.readI32();else if(e===211)this.useBigInt64?t=this.readI64AsBigInt():t=this.readI64();else if(e===217){let r=this.lookU8();t=this.decodeString(r,1)}else if(e===218){let r=this.lookU16();t=this.decodeString(r,2)}else if(e===219){let r=this.lookU32();t=this.decodeString(r,4)}else if(e===220){let r=this.readU16();if(r!==0){this.pushArrayState(r),this.complete();continue e}else t=[]}else if(e===221){let r=this.readU32();if(r!==0){this.pushArrayState(r),this.complete();continue e}else t=[]}else if(e===222){let r=this.readU16();if(r!==0){this.pushMapState(r),this.complete();continue e}else t={}}else if(e===223){let r=this.readU32();if(r!==0){this.pushMapState(r),this.complete();continue e}else t={}}else if(e===196){let r=this.lookU8();t=this.decodeBinary(r,1)}else if(e===197){let r=this.lookU16();t=this.decodeBinary(r,2)}else if(e===198){let r=this.lookU32();t=this.decodeBinary(r,4)}else if(e===212)t=this.decodeExtension(1,0);else if(e===213)t=this.decodeExtension(2,0);else if(e===214)t=this.decodeExtension(4,0);else if(e===215)t=this.decodeExtension(8,0);else if(e===216)t=this.decodeExtension(16,0);else if(e===199){let r=this.lookU8();t=this.decodeExtension(r,1)}else if(e===200){let r=this.lookU16();t=this.decodeExtension(r,2)}else if(e===201){let r=this.lookU32();t=this.decodeExtension(r,4)}else throw new En(`Unrecognized type byte: ${hl(e)}`);this.complete();let i=this.stack;for(;i.length>0;){let r=i.top();if(r.type===$h)if(r.array[r.position]=t,r.position++,r.position===r.size)t=r.array,i.release(r);else continue e;else if(r.type===Go){if(t==="__proto__")throw new En("The key __proto__ is not allowed");r.key=this.mapKeyConverter(t),r.type=vp;continue e}else if(r.map[r.key]=t,r.readCount++,r.readCount===r.size)t=r.map,i.release(r);else{r.key=null,r.type=Go;continue e}}return t}}readHeadByte(){return this.headByte===Vo&&(this.headByte=this.readU8()),this.headByte}complete(){this.headByte=Vo}readArraySize(){let e=this.readHeadByte();switch(e){case 220:return this.readU16();case 221:return this.readU32();default:{if(e<160)return e-144;throw new En(`Unrecognized array type byte: ${hl(e)}`)}}}pushMapState(e){if(e>this.maxMapLength)throw new En(`Max length exceeded: map length (${e}) > maxMapLengthLength (${this.maxMapLength})`);this.stack.pushMapState(e)}pushArrayState(e){if(e>this.maxArrayLength)throw new En(`Max length exceeded: array length (${e}) > maxArrayLength (${this.maxArrayLength})`);this.stack.pushArrayState(e)}decodeString(e,t){return!this.rawStrings||this.stateIsMapKey()?this.decodeUtf8String(e,t):this.decodeBinary(e,t)}decodeUtf8String(e,t){if(e>this.maxStrLength)throw new En(`Max length exceeded: UTF-8 byte length (${e}) > maxStrLength (${this.maxStrLength})`);if(this.bytes.byteLength<this.pos+t+e)throw _p;let i=this.pos+t,r;return this.stateIsMapKey()&&this.keyDecoder?.canBeCached(e)?r=this.keyDecoder.decode(this.bytes,i,e):r=cp(this.bytes,i,e),this.pos+=t+e,r}stateIsMapKey(){return this.stack.length>0?this.stack.top().type===Go:!1}decodeBinary(e,t){if(e>this.maxBinLength)throw new En(`Max length exceeded: bin length (${e}) > maxBinLength (${this.maxBinLength})`);if(!this.hasRemaining(e+t))throw _p;let i=this.pos+t,r=this.bytes.subarray(i,i+e);return this.pos+=t+e,r}decodeExtension(e,t){if(e>this.maxExtLength)throw new En(`Max length exceeded: ext length (${e}) > maxExtLength (${this.maxExtLength})`);let i=this.view.getInt8(this.pos+t),r=this.decodeBinary(e,t+1);return this.extensionCodec.decode(r,i,this.context)}lookU8(){return this.view.getUint8(this.pos)}lookU16(){return this.view.getUint16(this.pos)}lookU32(){return this.view.getUint32(this.pos)}readU8(){let e=this.view.getUint8(this.pos);return this.pos++,e}readI8(){let e=this.view.getInt8(this.pos);return this.pos++,e}readU16(){let e=this.view.getUint16(this.pos);return this.pos+=2,e}readI16(){let e=this.view.getInt16(this.pos);return this.pos+=2,e}readU32(){let e=this.view.getUint32(this.pos);return this.pos+=4,e}readI32(){let e=this.view.getInt32(this.pos);return this.pos+=4,e}readU64(){let e=dp(this.view,this.pos);return this.pos+=8,e}readI64(){let e=ll(this.view,this.pos);return this.pos+=8,e}readU64AsBigInt(){let e=this.view.getBigUint64(this.pos);return this.pos+=8,e}readI64AsBigInt(){let e=this.view.getBigInt64(this.pos);return this.pos+=8,e}readF32(){let e=this.view.getFloat32(this.pos);return this.pos+=4,e}readF64(){let e=this.view.getFloat64(this.pos);return this.pos+=8,e}}});function Qh(n,e){return new dl(e).decode(n)}var bp=Ge(()=>{se();Mp()});var Sp=Ge(()=>{se();bp()});function pl(){tu++,gr?.getTracks().forEach(n=>n.stop()),fl?.disconnect(),Rs?.disconnect(),gr=fl=Rs=null}function ml(){pl(),Cs=!1,Kt?.close(),Kt=null,nu.clear()}function Ap(n,e,t,i){let r=document.getElementById("modal"),s=()=>{r.hidden=!1,r.innerHTML="<small>Shared village\u3000 /\u3000 Voice</small><h2>Nearby voices</h2><p>Audio passes through the relay and host Mac. Nearby listeners can hear you while the mic is on. The game does not save speech. Hiding this tab stops your mic.</p><button id=listen>"+(Cs?"Disconnect audio":"Listen")+"</button> <button id=mic "+(eu?"disabled":"")+">"+(gr?"Stop microphone":"Enable microphone")+"</button> <button id=range>"+Tp[Wo]+"</button><p id=voiceError></p><div id=listeners></div><button id=close class=gold>Return</button>";let o=l=>r.querySelector("#"+l);o("close").onclick=i,o("listen").onclick=async()=>{Cs?(ml(),n.send(JSON.stringify({listen:!1}))):await a(),s()};async function a(){Kt??=new AudioContext,await Kt.resume(),Cs=!0,n.send(JSON.stringify({listen:!0}))}o("range").onclick=()=>{Wo=(Wo+1)%3,s()},o("mic").onclick=async()=>{if(gr){pl(),s();return}let l=++tu;eu=!0,s();let c=o("mic"),h="";try{await a();let u=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});if(tu!==l||!c.isConnected||r.hidden||n.readyState!==1){u.getTracks().forEach(x=>x.stop());return}gr=u,fl=Kt.createMediaStreamSource(gr),Rs=Kt.createScriptProcessor(2048,1,1);let d=0,p=1,g=new Uint8Array(321);Rs.onaudioprocess=x=>{if(!gr||!Kt||n.readyState!==1)return;let m=x.inputBuffer.getChannelData(0);for(let f of m)d+=8e3,!(d<Kt.sampleRate)&&(d-=Kt.sampleRate,g[p++]=Math.max(0,Math.min(255,128+Math.round(f*127))),p===321&&(g[0]=Wo,n.bufferedAmount<4096&&n.send(g),p=1))},fl.connect(Rs),Rs.connect(Kt.destination)}catch{pl(),h="Microphone unavailable. Check browser permissions."}finally{eu=!1,c.isConnected&&!r.hidden&&(s(),o("voiceError").textContent=h)}};for(let l of Object.keys(e.players))if(l!==t){let c=document.createElement("button");c.textContent=(ws.has(l)?"Unmute ":"Mute ")+l,c.onclick=()=>{ws.has(l)?ws.delete(l):ws.add(l),n.send(JSON.stringify({mute:l,on:ws.has(l)})),s()},o("listeners").append(c)}};s()}function Ep(n,e,t,i){if(!Cs||!Kt||ws.has(n.from))return;let r=e.players[t],s=e.players[n.from];if(!r||!s)return;let o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a),c=Kt.createBuffer(1,320,8e3),h=c.getChannelData(0);for(let x=0;x<320;x++)h[x]=(n.audio[x]-128)/128;let u=Kt.createBufferSource(),d=Kt.createGain(),p=Kt.createStereoPanner();d.gain.value=Math.max(0,1-l/n.range)**1.3,p.pan.value=Math.max(-1,Math.min(1,(o*Math.cos(i)+a*Math.sin(i))/Math.max(1,l))),u.buffer=c,u.connect(d).connect(p).connect(Kt.destination);let g=Math.max(Kt.currentTime+.01,nu.get(n.from)||0);g>Kt.currentTime+.25&&(g=Kt.currentTime+.01),u.start(g),nu.set(n.from,g+.04)}var Kt,gr,fl,Rs,Wo,Cs,eu,tu,ws,nu,Tp,iu,wp=Ge(()=>{se();Wo=1,Cs=!1,eu=!1,tu=0,ws=new Set,nu=new Map,Tp=["Whisper \xB7 3m","Talk \xB7 18m","Shout \xB7 35m"];window.addEventListener("pagehide",ml);document.addEventListener("visibilitychange",()=>{document.hidden&&pl()});iu=()=>gr?"\u25CF MIC \xB7 "+Tp[Wo]:Cs?"Listening \xB7 N":"Voice \xB7 N"});function wt(n,e,t=.32){return n>160?Math.max(Math.abs(n-196),Math.abs(e))<14-t:n>70?Math.max(Math.abs(n-116),Math.abs(e))<16-t:Math.max(Math.abs(n),Math.abs(e))<35-t&&!uy.some(([i,r,s,o])=>Math.abs(n-i)<s+t&&Math.abs(e-r)<o+t)}function et(n,e){if(n>70)return 0;let t=Math.max(0,Math.min(1,(-e-9)/4)),i=Math.max(0,1-((n-10)**2+(e+29)**2)/43),r=Math.max(0,1-((n+29)/2.1)**2-((e+4)/8)**2),s=Math.abs(e)<1.4&&Math.abs(n+29)<2.6,o=Math.abs(n)>15&&e<-9?Math.max(t,Math.min(1,(-e-9)/2)):t;return 1.65*o*o*(3-2*o)+3.6*i*i-(s?0:.56*r)}function ru(n,e,t,i=wt){let r=et(n.x,n.z);n.y??=r,n.vy??=0,n.vx??=0,n.vz??=0,n.y<=r+.001&&n.vy<=0&&(n.grace=.12),t&&(n.buffer=.12),n.buffer>0&&n.grace>0&&n.stamina>=8&&(n.vy=8,n.buffer=0,n.grace=0,n.stamina-=8),n.grace=Math.max(0,(n.grace||0)-e),n.buffer=Math.max(0,(n.buffer||0)-e),n.vy-=24*e,n.y+=n.vy*e,n.y<=r&&(n.y=r,n.vy=0),n.grounded=n.y<=r+.001;for(let s of["x","z"]){let o="v"+s,a=n[s]+n[o]*e,l=Math.max(1,Math.ceil(Math.abs(n[o]*e)/.22));for(let c=0;c<l;c++){let h=n[s]+n[o]*e/l;if(!i(s==="x"?h:n.x,s==="z"?h:n.z)){n[o]=0;break}n[s]=h}n[o]*=Math.exp(-7*e)}}function Qe(n){return lt.findIndex(([e,t,i])=>Math.abs(n.x-e)<3.12*i&&Math.abs(n.z-t)<2.55*i)}var jn,hn,lt,uy,k,Xo,Rt=Ge(()=>{se();jn=[["Guild",-9,-2],["Forge",9,-2],["Elder",0,-13],["Sunwell",-24,16],["North bell",0,-31],["Watch",21,14]],hn=[[-4,9],[5,10],[-14,14],[14,7],[-23,-1],[22,-8],[-14,-21],[13,-20],[-27,23],[23,24],[0,26],[-6,-27]],lt=[[-9,-6,1.1,0],[9,-6,1.1,1],[-20,-14,1,2],[20,-15,1,0],[-28,8,.93,1],[29,4,1,2],[-12,23,.9,2],[14,25,.88,0],[-22,-26,.9,1],[25,-29,.94,2]],uy=lt.map(([n,e,t])=>[n,e,3.6*t,2.9*t]).concat([[0,-19,5,3.9],[-6,-18,2,2],[6,-18,2,2],[-19,22,2,2],[0,-35,2,2]]),k=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);Xo=[];{let n=337,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<245;t++){let i=e()*69-34.5,r=e()*69-34.5,s=.58+e()*.78;Math.abs(i)<3||Math.abs(r)<3||Math.abs(r-15)<2||!wt(i,r,2)||Math.abs(i)<24&&Math.abs(r)<22||hn.some(([o,a])=>Math.hypot(i-o,r-a)<3)||lt.some(([o,a])=>Math.abs(o-i)<2&&r>a&&r-a<6)||Xo.push([i,r,s,t])}}});function Rp(n,e){e.tier<4||(n.masterpieces=(n.masterpieces||0)+1,n.masterpieces<=3&&(n.stats??={},n.stats.DEX=(n.stats.DEX||0)+1),(e.tier===5||Math.random()<.2)&&(e.ego={nature:["noble","greedy","bloodthirsty"][e.serial%3],level:1,kills:0,memories:[]}))}function qo(n){let e=n.blade?.ego;return!e||!n.blade.dur?0:e.nature==="noble"&&n.deeds<0||e.nature==="bloodthirsty"&&n.deeds>0||e.nature==="greedy"&&!n.coins?-1:e.level}function Cp(n,e,t){let i=e.blade?.ego;!i||!e.blade.dur||(i.level=Math.min(6,1+Math.floor(++i.kills/4)),i.memories.unshift((t.kind||"Wisp")+" \xB7 day "+Math.floor(1+n.time/216)),i.memories.length=Math.min(5,i.memories.length),e.msg=e.blade.name+" whispers \u201C"+(qo(e)<0?"Your path defies my oath.":i.nature==="greedy"?"Where is my gold?":i.nature==="noble"?"Stand between them and the dark.":"Again. I hunger.")+"\u201D")}function Hr(n,e){return n.stores?.find(t=>t.owner===e)}function xl(n,e){return!e||e.paid>n.time||Object.values(n.players).some(t=>t.maker===e.owner&&k(t,e)<4)}function Ip(n,e,t){let i=s=>{e.msg=s,e.until=n.time+4};if(!ou(t)||e.forge||e.left>0)return;let r=e.blade;if(t.startsWith("inscribe:")){if(!e.maker||r?.maker!==e.maker||r.tier<4||r.lore)return i("Only the original maker may inscribe a masterpiece once");let[,s,o]=t.split(":");return r.name=s,r.lore=o,i("Inscription sealed")}if(t==="charter"||t==="clerk"||t==="dye"){if(!e.maker)return i("Use a persistent character");n.stores??=[];let s=Hr(n,e.maker);if(t==="charter"){if(s)return i("You already hold a charter");let a=su.map(([l,c])=>({x:l,z:c})).find(l=>k(e,l)<3&&!n.stores.some(c=>k(l,c)<1));return!a||e.coins<4?i("Visit an open plot with 4 crowns"):(e.coins-=4,n.cash.Elders+=4,n.stores.push({...a,owner:e.maker,dye:0,paid:0}),i("Charter sealed \u2022 List your blade with M"))}if(!s||k(e,s)>3)return i("Visit your stall");if(t==="dye")return s.dye=(s.dye+1)%3,i("Awning changed");if(!e.coins)return i("A day of wages costs 1 crown");let o=n.bots.find(a=>!n.stores.some(l=>l!==s&&l.clerk===a.name&&l.paid>n.time)&&(!s.clerk||s.paid<=n.time||s.clerk===a.name));return o?(o.purse++,e.coins--,s.clerk=o.name,s.paid=Math.max(n.time,s.paid)+216,i(o.name+" takes orders for a day")):i("No free clerk")}return k(e,{x:9,z:-2})>3?i("Visit the eastern forge"):t==="reinforce"?e.k!==3?i("A blacksmith must wield the forge hammer"):!r||r.reinforced?i("Equip an unreinforced blade"):e.ore<3||e.runes<1?i("Reinforcement costs 3 ore and 1 rune"):(e.ore-=3,e.runes--,r.max+=25,r.dur=r.max,r.reinforced=e.maker||"Alderfall",e.smith=(e.smith||0)+1,i("Hammer sealed \u2022 +25 integrity, fully repaired")):t==="salvage"?e.shards>=3?(e.shards-=3,e.ore+=2,i("Salvage smelted")):i("Three shards make two ore"):t.startsWith("enchant")?e.k!==1||!r?.dur||e.runes<3?i("An elf needs a working blade and 3 runes"):(e.runes-=3,r.rune=["Frost","Leech","Ward"][+t.at(-1)],i(r.rune+" bound to "+r.name)):e.ore<2||e.runes<1?i("Bring 2 ore and 1 rune"):e[t]?.dur?i("That slot already holds working gear"):(e.ore-=2,e.runes--,e[t]={name:gl[t],dur:40},i(gl[t]+" equipped"))}var su,gl,ou,Is=Ge(()=>{se();Rt();su=[[-6,8],[10,12],[-10,12],[112,4],[120,4]],gl={armor:"Iron coat",tool:"Vein pick",accessory:"Moonstone"},ou=n=>typeof n=="string"&&/^(armor|tool|accessory|charter|clerk|dye|reinforce|salvage|enchant[012]|inscribe:[a-zA-Z0-9 -]{2,22}:[a-zA-Z0-9 .,!?-]{1,70})$/.test(n)});function Vr(n,e,t){n.epics??=[],!n.epics.some(i=>i.key===e)&&(n.epics.unshift({key:e,text:t,day:1+Math.floor((n.time+72)/216)}),n.news="A new epic \u2022 "+t,n.newsUntil=n.time+8)}function Pp(n){if(n.firstBlade&&Vr(n,"smith",n.firstBlade.maker+" kindled the first legendary forge."),n.stage>=6&&Vr(n,"village","The six works of Alderfall stand complete."),n.hunts>=50&&Vr(n,"hunts","Fifty hunts have secured the road to the bell."),n.invasion&&!n.brood){n.brood=!0;let e=n.foes[6];Object.assign(e,{dead:0,hp:48,max:48,wind:0,cd:2,enraged:!1,kind:"Ash sovereign",x:0,z:-28}),Vr(n,"brood"+n.nextWar,"Three eclipses have called the Ash Sovereign to the northern bell.")}!n.invasion&&n.brood&&(n.brood=!1,n.foes[6].max=12,Vr(n,"saved"+n.nextWar,"The Ash Sovereign fell. The northern bell tolls again."))}function Ps(n){let e=n.cash.Reserve||0,t=n.poolAsh||0;return{buy:Math.floor(t/(e+1)),sell:e>1?Math.ceil(t/(e-1)):0}}function Dp(n,e,t){let i=o=>{e.msg=o,e.until=n.time+4};if(k(e,{x:0,z:-13})>3&&k(e,{x:106,z:0})>3)return i("Visit the keep or Ash Market");if(t==="seedPool")return n.cash.Reserve||!n.ruler||e.maker!==n.ruler||n.cash.Elders<30?i("The council needs 30 crowns and an empty reserve"):(n.cash.Elders-=6,n.cash.Reserve=6,n.poolAsh=36,i("Reserve opened \u2022 6 crowns and 36 ash"));let{buy:r,sell:s}=Ps(n);if(e.ash??=0,e.seals??=0,t==="buyAsh"&&r&&e.coins)return e.coins--,n.cash.Reserve++,e.ash+=r,n.poolAsh-=r,i("Received "+r+" ash");if(t==="sellAsh"&&s&&e.ash>=s)return e.coins++,n.cash.Reserve--,e.ash-=s,n.poolAsh+=s,i("Received one crown");if(t==="buySeal"&&e.ash>=6)return e.ash-=6,e.seals++,i("Sovereign seal minted");if(t==="spendSeal"&&e.seals)return e.seals--,e.cores=(e.cores||0)+1,i("Seal exchanged for a forge core");i("Insufficient funds or liquidity")}var Lp,yl=Ge(()=>{se();Rt();Lp=n=>["seedPool","buyAsh","sellAsh","buySeal","spendSeal"].includes(n)});function Ls(n,e){e.riposte=n.time+2,e.stamina=Math.min(Yo(e),(e.stamina??100)+25)}function Up(n,e){return!e.duel&&Object.values(n.players).some(t=>t!==e&&t.k===0&&!t.duel&&t.act==="parry"&&t.left>0&&k(t,e)<3.5)}function Gr(n,e){let t=e.blade?.dur?e.blade:null,i=e.k===1?(e.stats?.MAG||0)*1.45:(e.stats?.STR||0)*(e.k===2?1.45:1),r=t?1+Math.floor(t.tier/2)+Math.min(2,Math.floor((t.echo||0)/5)):0,s=2+(e.combo===2?1:0)+(e.riposte>n.time?2:0)+(e.k===2||e.k===3?1:0);return Math.min(5,s+Math.floor(i/5)+r)+(t?.cursed&&e.zone==="abyss"?2:0)}var Wi,Yo,Ds=Ge(()=>{se();Rt();Wi=[{name:"Vanguard",weapon:"Sword & shield",tip:"Guard to protect nearby allies. Counter with your sword.",beats:[.46,.43,.62]},{name:"Arcanist",weapon:"Moonstaff",tip:"Fire bolts at range. Every third cast freezes its target.",beats:[.52,.49,.68]},{name:"Ravager",weapon:"Bare claws",tip:"Chain fast swipes into a crushing knockback.",beats:[.36,.34,.53]},{name:"Blacksmith",weapon:"Forge hammer",tip:"Break poise with heavy blows. The third hit shakes the ground.",beats:[.6,.56,.78]}],Yo=n=>100+2*(n.stats?.STA||0)});function $t(n,e,t,i){e.deeds=Math.max(-1e4,Math.min(1e4,(e.deeds||0)+t)),e.history=[{n:t,reason:i,day:Math.floor((n.time+72)/216)+1},...e.history||[]].slice(0,8)}function xr(n,e){let t=Math.ceil(k(n,e)*2);for(let i=1;i<t;i++)if(!wt(n.x+(e.x-n.x)*i/t,n.z+(e.z-n.z)*i/t,.02))return!1;return!0}function Wr(n,e,t){if(e.report=void 0,e.wanted=n.time+65,n.strike)return;let i=n.bots[7];i.angry=t,i.until=n.time+16,n.news="Watch alert \u2022 Finn is pursuing "+t,n.newsUntil=n.time+5}function dy(n,e,t,i){let r=c=>Be(n,e,c);if(Ip(n,e,i),i==="duel"){let c=n.players[e.duel];if(c){cu(n,e,c,"Duel ended");return}let h=Object.entries(n.players).filter(([p,g])=>p!==t&&!g.duel&&k(g,e)<5).sort((p,g)=>+(g[1].request===t)-+(p[1].request===t)||k(p[1],e)-k(g[1],e))[0];if(!h)return r("Move within 5m of another player");let[u,d]=h;if(d.request===t&&d.expiry>n.time){e.duel=u,d.duel=t,e.request=d.request="",e.untilDuel=d.untilDuel=n.time+60,e.ready=d.ready=n.time+2;for(let p of[e,d])Be(n,p,"Duel starts in 2s \u2022 V to stop")}else e.request=u,e.expiry=n.time+12,Be(n,d,t+" challenges you \u2022 V to accept"),r("Challenge sent to "+u);return}if(i==="settle")return k(e,{x:0,z:-13})>3?r("Visit the elder at the keep"):!(e.wanted>n.time)&&!(e.deeds<0)?r("No penalty due"):e.ore<2||e.runes<1?r("Restitution needs 2 ore and 1 rune"):(e.ore-=2,e.runes--,$t(n,e,Math.max(0,Math.min(300,-e.deeds)),"Restitution"),e.wanted=0,e.report=void 0,n.bots[7].angry===t&&(n.bots[7].until=n.time),r("Watch stood down \u2022 Personal grudges remain"));if(i==="temper"||i==="repair"){if(k(e,Us)>3)return r("Visit Bram at the eastern forge");if(n.locals[1].down>n.time||e.bonds?.Bram?.attacks)return r("Bram cannot help you now");if(i==="repair")return!e.blade||e.blade.dur===e.blade.max?r("No repairs needed"):e.ore?(e.ore--,e.blade.max-=5,e.blade.max<=0?(e.shards=(e.shards||0)+3,e.blade=null,r("Blade retired \u2022 Integrity exhausted")):(e.blade.dur=e.blade.max,r("Repaired \u2022 Maximum integrity \u22125"))):r("Repairs cost one ore");if(!e.forge){if(e.left>0)return r("Finish your action first");if(e.ore<2||!e.runes)return r("Bring 2 ore and 1 rune");if(e.blade&&e.reserve)return r("Both slots full \u2022 List a blade at the exchange");e.forge={start:n.time,phase:0,total:0};return}let c=e.forge;if(n.time-c.start<.2||(c.total+=Math.max(0,1-2*Math.abs(lu(n.time,c)-au[c.phase])),c.phase++,c.start=n.time,c.phase<4))return;e.ore-=2,e.runes--;let h=c.total*25+Math.min(8,(e.stats?.DEX||0)*(e.k===3?1.5:1))+(e.k===3?5:0)+Math.min(5,e.forged||0),u=h>=98&&e.cores?5:h>=92?4:h>=83?3:h>=70?2:h>=55?1:0;u===5&&e.cores--,e.forge=null,e.forged=(e.forged||0)+1;let d=e.maker||"Alderfall",p=n.serial=(n.serial||0)+1;return e.blade&&(e.reserve=e.blade),e.blade={name:["River","Ember","Frost","Dusk","Star","Sun"][u]+"fang",maker:d,serial:p,tier:u,dur:100,max:100},Rp(e,e.blade),u===5&&(n.news=d+" forged a mythic blade",n.newsUntil=n.time+8),u>=4&&!n.firstBlade&&(n.firstBlade={...e.blade},n.news="Alderfall\u2019s first "+_l[u]+" blade \u2022 "+d,n.newsUntil=n.time+9),r(_l[u]+" "+e.blade.name+"  #"+p+" \u2022 Forged by "+d)}if(i==="price")return e.price=(e.price||0)%12+1,r("Next listing \u2022 "+e.price+" crowns");if(i==="swap"){e.reserve&&([e.blade,e.reserve]=[e.reserve,e.blade]);return}if(!/^(list|collect|order[0-9]+)$/.test(i))return;let s=n.market.find(c=>c.lot===Number(i.slice(5))),o=Hr(n,i.startsWith("order")?s?.owner:e.maker);if(k(e,Ns)>3&&(!o||k(e,o)>3))return r("Visit the exchange or the stall");if(i.startsWith("order")&&!xl(n,o))return r("This shop needs its owner or a paid clerk");if(!e.maker)return r("Guest characters cannot sell gear. Join with a saved profile.");let a=n.market.find(c=>c.owner===e.maker);if(i==="list")return a?r("Collect your last order first"):e.blade?.dur?(n.market.push({owner:e.maker,item:e.blade,till:0,price:e.price||2+e.blade.tier,levy:n.tax||0,lot:n.lot=(n.lot||0)+1}),e.blade=e.reserve,e.reserve=null,r("Your blade is on display \u2022 M to manage")):r("Equip a working blade");if(i==="collect"){if(!a)return r("No open order");if(a.item&&e.blade&&e.reserve)return r("Free a blade slot first");a.item&&(e.blade?e.reserve=a.item:e.blade=a.item);let c=(e.taxCarry||0)+a.till*(150+(a.levy||0)*(e.deeds>=5e3?80:100)),h=Math.floor(c/1e4);return e.taxCarry=c%1e4,n.duties=(n.duties||0)+h,n.cash.Elders+=h,e.coins+=a.till-h,n.market.splice(n.market.indexOf(a),1),r(a.item?"Blade returned":"Collected "+(a.till-h)+" crowns \u2022 "+h+" tax")}let l=n.market.find(c=>c.lot===Number(i.slice(5)));if(!l?.item||a===l)return r("Unavailable");if(e.blade&&e.reserve)return r("Both blade slots are full");if(e.coins<l.price)return r("Not enough crowns");e.blade&&(e.reserve=e.blade),e.blade=l.item,l.item=null,l.till=l.price,e.coins-=l.price,r("Equipped "+e.blade.name+" by "+e.blade.maker)}function cu(n,e,t,i){for(let r of[e,t])r&&(r.duel="",delete r.duelHP,Be(n,r,i))}function hu(n,e,t,i){let r=n.players[e.duel];if(!(!r||r.duel!==t||n.time<e.ready||r.inv>0||k(i||e,r)>(i?.95:3.1)||!xr(e,r)))return r.act==="parry"&&r.left>.24?(Ls(n,r),!0):(r.duelHP=(r.duelHP??8)-(i?.power??Gr(n,e)),r.inv=.26,r.duelHP<=1&&cu(n,e,r,t+" won the duel \u2022 No loot lost"),!0)}function Fp(n,e,t,i,r){if(n.market??=[],e.deeds??=0,e.stamina??=100,t==="You"&&(e.maker??="Alderfall"),e.duel){let s=n.players[e.duel];(!s||s.duel!==t||n.time>e.untilDuel||k(e,s)>14)&&cu(n,e,s,"Duel ended")}if(e.report){let s=n.bots.find(o=>o.name===e.report);!s||s.down>n.time||n.time>e.reportExpires?e.report="":(k(s,n.bots[7])<3||k(s,{x:21,z:14})<3)&&Wr(n,e,t)}e.forge&&(e.ore<2||e.runes<1||k(e,Us)>3||n.time-e.forge.start>16||i.action==="cancel")&&(e.forge=null),e.forge&&i.action!=="temper"&&(i.action=""),i.action&&dy(n,e,t,i.action),i.run&&(i.x||i.z)&&(e.stamina<1&&(e.tired=!0),e.stamina>30&&(e.tired=!1),e.tired?i.run=!1:e.stamina=Math.max(0,e.stamina-11*r)),!i.run&&e.left<=0&&(e.stamina=Math.min(Yo(e),e.stamina+29*r*(e.hidden?.Persistence?1.2:1)))}var Us,Ns,_l,Np,au,lu,Be,yr=Ge(()=>{se();Ds();Is();Rt();Us={x:9,z:-2},Ns={x:6,z:8},_l=["Plain","Fine","Rare","Epic","Legendary","Mythic"],Np=["Blend alloy","Hold heat","Strike","Quench"],au=[.36,.72,.5,.24],lu=(n,e)=>.5-.5*Math.cos((n-e.start)*(2.2+e.phase*.38)),Be=(n,e,t)=>{e.msg=t,e.until=n.time+4}});function jo(n){n.locals||(n.locals=[0,1,2,5].map((e,t)=>({name:du[10+t][0],job:jn[e][0],site:e,x:jn[e][1]+(e===0?-1.28:e===1?1.28:0),z:jn[e][2],k:[1,2,3,0][t],yaw:t===3?Math.PI:0})).concat({name:"Lark",job:"Chronicler",x:-1.55,z:14.55,k:1,yaw:.7}));for(let e of n.locals)e.site<2&&e.x===jn[e.site][1]&&(e.x+=e.site===0?-1.28:1.28);n.shops??=[];for(let[e,t]of Ut(n).entries())t.vital==null&&Object.assign(t,{vital:8,affinity:{},nature:du[e][2],line:du[e][1],aggressive:[2,4,6,7,11,13].includes(e)})}function Xi(n,e){return n.bonds??={},n.bonds[e.name]??={trust:0,notes:[],gifts:0,attacks:0}}function ni(n,e,t,i){e.trust=Math.max(-10,Math.min(10,e.trust+t)),e.notes.unshift({time:Math.floor(n.time),text:i}),e.notes.length=Math.min(7,e.notes.length)}function Ml(n,e){n.log.unshift(e),n.log.length=Math.min(9,n.log.length),n.news=e,n.newsUntil=n.time+5}function _i(n,e,t){!n.affinity||!e.affinity||n===e||(n.affinity[e.name]=e.affinity[n.name]=Math.min(6,Math.max(-6,(n.affinity[e.name]||0)+t)))}function pu(n,e){let t=n.bonds?.[e.name]?.trust||0;return t<0?5:t>=3||n.hidden?.Dignity?2:3}function Xr(n,e,t){if(!t?.quest)return"";let i=t.quest;return fy[i]+" \xB7 "+{merchant:"Sell ore to Moss or Vale with T, then return",hunter:"Hunt two wisps, then return ("+Math.min(2,n.kills-(t.start||0))+"/2)",builder:"Fund a project at the elder, then return",mercy:"Bring 2 ore and 2 runes to make amends"}[i]}function mu(n,e,t){let i=e.bonds?.[t.name];return t.down>n.time?"Please\u2026 a rune will get me back on my feet.":t.name==="Lark"&&e.case===3?"You found the missing page! Show it to me out here with E.":i?.trust<=-3?"I remember your blade. You owe me more than an apology.":i?.quest?Xr(e,t,i):i?.done&&i.trust>=3?"Welcome home. I still remember how you helped me.":i?.notes.length?i.notes[0].text:t.line}function gu(n,e,t,i,r){if(!i||k(e,i)>3.3&&!(r==="buy"&&n.shops.some(a=>a.owner===i.name&&k(a,e)<3.3)))return yi(n,e,"Move closer to speak.");let s=Xi(e,i),o=a=>yi(n,e,i.name+"  \xB7  "+a);if(r==="aid")return i.vital>=8?o("I am well."):e.runes?(e.runes--,i.vital=8,i.down=0,i.angry="",i.wind=0,ni(n,s,s.attacks?1:3,"You gave me a rune when I needed healing."),o("You helped me back to my feet.")):o("Bring a rune to heal me.");if(i.down>n.time)return o("I need a healing rune.");if(r==="reconcile")return s.trust>=0&&!s.attacks?o("There is nothing to forgive."):!s.quest||s.quest!=="mercy"?(s.quest="mercy",i.angry="",i.wind=0,o(Xr(e,i,s))):e.ore<2||e.runes<2?o(Xr(e,i,s)):(e.ore-=2,e.runes-=2,s.quest="",s.attacks=0,s.trust=0,i.angry="",i.wind=0,ni(n,s,0,"You made amends. I remember both the wound and the apology."),o("We can start again."));if(s.trust<=-3||s.attacks)return o("Make amends before asking for favors.");if(r==="buy"){if(e.deeds<=-1e3)return o("The watch has banned you from town stalls.");let a=n.shops.find(c=>c.owner===i.name),l=pu(e,i);return!a||!a.stock?o("Out of stock."):e.coins<l?o("That costs "+l+" crowns."):(e.coins-=l,i.purse+=l,a.stock--,a.sales++,a.revenue+=l,a.type===0&&(e.hp=Ct(e)),a.type===1&&(e.oil=n.time+60),a.type===2&&(e.runes+=3),ni(n,s,1,"You came to my shop for "+_r[a.type].toLowerCase()+"."),o(fu[a.type]))}if(r==="hand"){if(s.trust<0)return o("Give me some space.");if(n.time<(s.handAt||0))return o("Good to see you again.");s.handAt=n.time+216,ni(n,s,1,"You shook my hand on the village road."),i.yaw=Math.atan2(e.x-i.x,e.z-i.z),i.gesture=n.time+.85,o("A hand offered freely. I\u2019ll remember that.")}else if(r==="gift"){if(!e.ore)return o("You have no ore to give.");if(n.time<(s.giftAt||0))return o("Keep some for yourself. Come back later.");e.ore--,s.giftAt=n.time+25,s.gifts++,i.load!=null&&i.job!=="Guard"&&i.job!=="Courier"&&i.load++,ni(n,s,2,"You shared your ore with me."),o("Thank you for the ore.")}else if(r==="talk"){if(i.name==="Sable"&&e.kills&&!e.secret)return e.secret=1,o("Carry three runes to the north bell.");if(s.quest){if(!(s.quest==="builder"?e.works>s.start:s.quest==="hunter"?e.kills>=s.start+2:(e.sales||0)>s.start))return o(Xr(e,i,s));let l={merchant:"Silver tongue \xB7 +1 crown per ore sale",hunter:"Wolf oath \xB7 +1 blade damage",builder:"Hearthstone \xB7 +2 max health"}[s.quest];return e.talents??={},e.talents[s.quest]=!0,s.quest==="builder"&&(e.hp=Ct(e)),s.quest="",s.done=!0,ni(n,s,4,"You kept your word. My door is always open."),Ml(n,i.name+" swore an oath to "+t+"."),o(l)}if(!s.met&&!s.notes.length)return s.met=!0,ni(n,s,0,"We first spoke in Alderfall."),o(i.line);o(mu(n,e,i))}s.trust>=3&&!s.quest&&!s.done&&(s.quest=i.nature,s.start={merchant:e.sales||0,hunter:e.kills,builder:e.works}[s.quest],o("Hidden request \u2022 "+Xr(e,i,s)))}function Ct(n){return Math.floor((n.stats?.STA||0)*(n.k===3?1.25:1)/2)+(n.craft===2?8:6)+(n.talents?.builder?2:0)}function kp(n,e,t,i){if(!i||Qe(i)!==Qe(e)||k(i,e)>3||i.down>n.time)return;let r=Xi(e,i);r.attacks++,r.quest="",r.trust=Math.min(0,r.trust),ni(n,r,-5,"You struck me. I know who did it."),i.vital=Math.max(0,i.vital-(e.k===2?4:3)),i.flinch=n.time+.3,i.angry=t,i.until=n.time+8,i.busy=0;let s=n.bots[i.family];s&&k(s,i)>7&&ni(n,Xi(e,s),-1,"My sibling told me about your attack.");let o=[];for(let a of Ut(n)){if(a===i||k(a,i)>7||a.down>n.time||!xr(a,i))continue;o.push(a);let l=(a.affinity[i.name]||0)>=2||n.bots[a.family]===i;ni(n,Xi(e,a),l?-3:-1,"I saw you hurt "+i.name+"."),l&&a.aggressive&&(a.angry=t,a.until=n.time+5)}if($t(n,e,o.length?-350:-100,"Assault on "+i.name),o.length){let a=o.find(l=>n.bots.includes(l)&&!l.aggressive);a&&!o.some(l=>l.aggressive)?(e.report=a.name,e.reportExpires=n.time+30):Wr(n,e,t)}i.bark=i.aggressive?"You bastard! I\u2019ll make you regret that!":"Help! Someone call the Watch!",i.barkUntil=n.time+3,i.vital||(i.down=n.time+38,i.angry="",i.wind=0,Ml(n,i.name+" fell. A healing rune can revive them.")),yi(n,e,i.name+"  \u2022  "+(i.vital?"Enemy   "+i.vital+"/8":"Wounded \u2022 R to offer aid"))}function Op(n,e){if(e.purse<5||e.deals<2||n.shops.length>=uu.length||n.shops.some(s=>s.owner===e.name))return;let t=n.shops.length;e.purse-=3,n.cash.Elders+=3;let i=t%3,r={owner:e.name,type:i,stock:4,sales:0,revenue:0,x:uu[t][0],z:uu[t][1]};n.shops.push(r),Ml(n,e.name+" opened "+_r[i]+" at the crossroads.")}function Bp(n,e){for(let t of Ut(n)){if(t.interrupt=!1,t.down>n.time){t.interrupt=!0;continue}if(t.vital||(t.vital=8),t.busy>n.time||t.flinch>n.time){t.interrupt=!0;continue}let i=n.players[t.angry];if(!i||Qe(i)>=0||i.riding||n.time>=t.until||k(t,i)>10&&t.name!=="Finn"){t.angry="",t.wind=0;continue}t.interrupt=!0;let r=k(t,i),s=Math.atan2(i.x-t.x,i.z-t.z);if(t.yaw=s+(t.aggressive?0:Math.PI),t.wind>0)t.wind-=e,t.wind<=0&&(t.cd=n.time+1.35,r<(t.site!=null?3.1:2.6)&&i.inv<=0&&(i.act==="parry"&&i.left>.24?(t.until=n.time,yi(n,i,"Guarded \u2022 Your opponent backed down")):(i.hp-=2,i.inv=1,i.hp<=0&&(i.hp=Ct(i),i.x=0,i.z=16,i.inv=3,t.until=n.time,yi(n,i,"The watch broke up the fight.")))));else if(t.aggressive&&r<(t.site!=null?3:1.85))t.cd>n.time||(t.wind=.75);else if((r<6||t.name==="Finn")&&!t.site&&t.site!==0&&t.job!=="Chronicler"){let o=t.x+Math.sin(t.yaw)*e*3,a=t.z+Math.cos(t.yaw)*e*3;wt(o,a)&&(t.x=o,t.z=a,t.moving=2,t.path=[],t.task="Regrouping")}}for(let t of n.shops){let i=n.bots.find(s=>s.name===t.owner);if(i.down>n.time||t.next>n.time)continue;t.stock<1&&i.purse>=2&&(i.purse-=2,n.cash.Elders+=2,t.stock=4);let r=n.bots.find(s=>s!==i&&!s.interrupt&&s.purse>1&&k(s,t)<4&&s.energy<88);t.stock&&r&&(t.stock--,t.sales++,t.revenue++,i.purse++,r.purse--,r.energy=100,_i(i,r,1),t.next=n.time+14)}}function $o(n){return Object.entries(n.bonds||{}).filter(([,e])=>e.done&&e.trust>=3&&!e.attacks).map(([e])=>e)}function bl(n,e){if(e.covenant)return"Starcall  \xB7  C to heal and strike nearby wisps";let t=$o(e).length;return t?t<3?"The third voice  \xB7  "+t+"/3 sworn friends":n.foes[6].dead?e.runes<3?"The third voice  \xB7  Bring three runes":"The third voice  \xB7  Ring the north bell with E":"The third voice  \xB7  Defeat the bell guardian":""}function zp(n,e,t){let i=$o(e);if(e.covenant||i.length<3||!n.foes[6].dead||e.runes<3)return!1;e.covenant=i.slice(0,3),e.runes-=3,e.secret=2,n.festival=n.time+35;for(let r of e.covenant)ni(n,e.bonds[r],2,"We rang the north bell together. I will answer when you call.");return Ml(n,t+" rang the bell with "+e.covenant.join(", ")+"."),yi(n,e,"Starcall awakened  \u2022  Press C to call your allies"),!0}function Hp(n,e,t){if(!e.covenant)return yi(n,e,"Win three sworn friends and seek the north bell.");if(e.nextCall>n.time)return yi(n,e,"Starcall returns in "+Math.ceil(e.nextCall-n.time)+"s");let i=$o(e).length;if(!i)return yi(n,e,"Make amends with a sworn friend first.");e.nextCall=n.time+22,e.pulse=n.time+1.1,e.px=e.x,e.pz=e.z;for(let r of Object.values(n.players))k(r,e)<7&&(r.hp=Math.min(Ct(r),r.hp+3));for(let r of n.foes)!r.dead&&k(r,e)<7&&(r.damage=2+Math.min(4,i),r.hp-=r.damage,r.wind=0,r.cd=2,r.flash=.22,r.hp<=0&&(r.dead=r.max>3?65:25,e.kills++,e.runes+=r.max>3?3:1));yi(n,e,"Starcall  \u2022  "+i+" friends answered")}var uu,_r,fu,du,yi,Ut,Ko,vl,fy,vi=Ge(()=>{se();Rt();yr();Rt();uu=[[-10,4],[10,4],[-10,7],[10,7],[-15,4],[15,4]],_r=["Wild honey","Thunder oil","Moon tea"],fu=["Restore all health","+2 damage for 60s","Receive 3 runes"],du=[["Tova","I can hear a vein ring through a stone wall.","builder"],["Rune","A warm meal tastes better when someone saved you a seat.","builder"],["Oren","The mountain gives nothing to a closed hand.","builder"],["Iris","I carry letters between the guild and the forge. Some I wish I had never read.","builder"],["Sable","Show me what you do when a wisp comes close.","hunter"],["Pip","One day my name will hang above a shop.","builder"],["Edda","I count the tracks on the road home. There should be two sets.","hunter"],["Finn","The road is safe until the bell falls silent.","hunter"],["Moss","Never sell your last stone. It might be the first brick of your shop.","merchant"],["Vale","I like a bargain. I remember a fair price even longer.","merchant"],["Anwen","Every blade that leaves this guild starts in somebody\u2019s hands.","merchant"],["Bram","I learned my trade at a forge smaller than this anvil.","builder"],["Orla","I remember the winter we built our first hearth.","builder"],["Kest","The northern road is quiet. Too quiet.","hunter"],["Lark","I keep the old names of this valley. Will you help me remember them?","hunter"]],yi=(n,e,t)=>{e.msg=t,e.until=n.time+4},Ut=n=>n.bots.concat(n.locals||[]);Ko=n=>n?.trust<=-3?"Enemy":n?.trust<0?"Wary":n?.trust>=7?"Sworn ally":n?.trust>=3?"Friend":n?.trust>0?"Familiar":"Stranger",vl=(n,e,t=3.15)=>Ut(n).filter(i=>k(e,i)<t).sort((i,r)=>k(i,e)-k(r,e))[0];fy={merchant:"A fair measure",hunter:"Two sets of tracks",builder:"A roof for winter",mercy:"What the blade broke"}});function Gp(n,e,t,i){if(my(i)){if(i==="sneak"){e.sneaking=!e.sneaking;return}if(i==="enlist"&&!n.war)return e.enlisted=!e.enlisted,Zo(n,e,e.enlisted?"Enlisted for the next siege":"Withdrew from siege");if(i==="spectate"&&n.war&&!qr(e)){e.watch=!e.watch;return}if(i==="bounty"&&k(e,{x:21,z:14})<4){if(e.deeds<1e3)return Zo(n,e,"Protector standing required");let r=Object.entries(n.players).find(([s,o])=>s!==t&&o.deeds<=-1e3&&!qr(o)&&!(o.pardon>n.time));return r?(e.mark=r[0],Zo(n,e,"Watch contract \u2022 "+e.mark)):Zo(n,e,"No open bounty")}!e.maker||e.maker!==n.ruler||k(e,{x:0,z:-13})>3||(i.startsWith("levy")&&(n.tax=Number(i.slice(4))),(i==="wages"||i==="wardens")&&n.cash.Elders>=26&&(n.cash.Elders-=2,n.bots[7].purse+=2,i==="wages"?(n.nextPay=n.time+216,n.strike=!1,n.morale=Math.min(100,n.morale+12)):n.patrol=n.time+216,Zo(n,e,i==="wages"?"Watch paid":"Patrol commissioned")))}}function gy(n){n.home&&(Object.assign(n,n.home),delete n.home,delete n.side,delete n.warHP,n.inv=4,n.vx=n.vy=n.vz=0,n.act="",n.left=0,n.enlisted=!1)}function Vp(n,e){if(e.home&&e.battle!==n.war?.start){let t=n.results?.[e.maker];t?.battle===e.battle&&t.loss?(e.level>10&&(e.level=10,e.xp=0,e.points=50,e.stats={DEX:Math.min(3,e.masterpieces||0)}),e.blade?.serial===t.weapon&&e.blade&&(e.shards=(e.shards||0)+3,e.blade=null),e.title=""):t?.battle===e.battle&&t.win&&(e.title=e.side?"Eclipse champion":"Golden champion"),gy(e),e.hp=Math.min(Ct(e),e.hp)}n.war||(e.watch=!1)}function Wp(n,e){n.ruler?(n.nextPay??=n.time+216,n.time>n.nextPay&&(n.strike=!0,n.morale=Math.max(0,n.morale-e*.5))):(n.strike=!1,n.nextPay=null),n.cycle??=2592e3,n.nextWar??=n.time+n.cycle;for(let s of Object.values(n.players))Vp(n,s);if(n.time>=n.nextWar&&!n.war){n.nextWar=n.time+n.cycle;let s=Object.entries(n.players).filter(([,a])=>a.enlisted&&a.maker&&!a.duel&&!a.forge),o=[1,-1].map(a=>s.filter(([,l])=>a*l.deeds>=1e3).sort(([,l],[,c])=>a*(c.deeds-l.deeds)+(c.level||0)-(l.level||0)).slice(0,6));if(!(o[0][0]?.[1].deeds>=5e3&&o[1][0]?.[1].deeds<=-5e3))return;n.war={start:n.time,light:o[0][0][0],dark:o[1][0][0],teams:[[],[]],score:[0,0],round:0,until:n.time+90},o.forEach((a,l)=>a.forEach(([c,h],u)=>{n.war.teams[l].push({id:c,maker:h.maker,weapon:h.blade?.serial}),h.home={x:h.x,z:h.z,y:h.y||0,zone:h.zone||"alderfall"},Object.assign(h,{zone:"arena",battle:n.time,side:l,x:196+(u%3-1)*2,z:l?-9:9,warHP:12,inv:2,watch:!1,act:"",left:0,vx:0,vz:0,vy:0})})),n.news="The siege begins \u2022 Hold the central seal",n.newsUntil=n.time+7}let t=n.war;if(!t)return;t.round=Math.min(2,Math.floor((n.time-t.start)/30));for(let[s,o]of t.teams.entries())for(let{id:a}of o){let l=n.players[a];l&&qr(l)&&k(l,py)<5-t.round&&(t.round<2||o[0].id===a)&&(t.score[s]+=e*(t.round+1))}if(n.time<t.until)return;let[i,r]=t.score;n.era=i===r?"Truce":i>r?"Golden":"Eclipse",n.results??={};for(let[s,o]of t.teams.entries())for(let a of o)n.results[a.maker]={battle:t.start,loss:t.score[s]<t.score[1-s],win:t.score[s]>t.score[1-s],weapon:a.weapon};n.chronicle=[{era:n.era,light:t.light,dark:t.dark,score:t.score.map(Math.floor)},...n.chronicle||[]].slice(0,12),n.invasion=n.chronicle.length>=3&&n.chronicle.slice(0,3).every(s=>s.era==="Eclipse"),Vr(n,"siege"+t.start,t.light+" and "+t.dark+" fought for the seal \u2022 "+n.era+" era"),n.news=n.era+" era \u2022 "+(n.invasion?"The ancient brood rises":"The siege ends"),n.newsUntil=n.time+9,n.war=null;for(let s of Object.values(n.players))Vp(n,s)}function Xp(n,e,t,i){t.side===e.side||!n.war||(t.warHP-=i,t.inv=.45,t.warHP<=0&&(n.war.score[e.side]+=5,t.warHP=12,t.x=196,t.z=t.side?-11:11,t.inv=2))}var py,qr,my,Zo,qp=Ge(()=>{se();yl();Rt();vi();py={x:196,z:0},qr=n=>n.zone==="arena",my=n=>typeof n=="string"&&/^(enlist|wages|spectate|sneak|bounty|wardens|levy([0-9]|1[0-5]))$/.test(n),Zo=(n,e,t)=>{e.msg=t,e.until=n.time+5}});function Jo(n,e){Object.assign(n,{x:e?116:0,z:e?12:-24.5,zone:e?"abyss":"alderfall",vx:0,vz:0,vy:0,inv:4,y:e?0:et(0,-24.5),walkX:0,walkZ:0,shot:null})}function Yp(n,e,t,i){if(e.x===0&&e.z===-21&&Jo(e,!1),Gp(n,e,t,i),!qr(e)){if(e.zone??="alderfall",e.deeds<=-5e3&&e.zone!=="abyss"&&(Jo(e,!0),n.news=t+" was exiled to the Rift",n.newsUntil=n.time+7),i==="rift"&&!e.duel&&e.left<=0)if(e.zone==="abyss"){if(k(e,xu)>3)return Be(n,e,"Find the south portal");if(e.deeds<=-5e3)return Be(n,e,"Penance \u2022 Deliver 5 ash at the northern altar");Jo(e,!1)}else k(e,{x:0,z:-31})<3?Jo(e,!0):Be(n,e,"The portal opens beside the north bell");if(e.zone==="abyss"&&i==="use"){if(k(e,{x:116,z:-10})<3){if((e.ash||0)<5)return Be(n,e,"Gather 5 ash from the violet spires");if(e.deeds>=0)return Be(n,e,"No penance due");let r=Math.min(500,-e.deeds);return e.ash-=5,$t(n,e,r,"Ash penance"),Be(n,e,"Penance \u2022 +"+r+" deeds \xB7 "+e.deeds+" now")}if(k(e,{x:106,z:0})<3&&e.runes)return e.runes--,e.ore+=2,Be(n,e,"Smuggler \u2022 Two ore for one rune");if(k(e,{x:126,z:0})<3&&e.ore>=2&&e.blade)return e.ore-=2,e.blade.cursed=!0,Be(n,e,"Ash temper \u2022 +2 damage in the Rift");if(Math.abs(Math.abs(e.x-116)-7)<2&&Math.abs(Math.abs(e.z)-7)<2&&!(e.ashAt>n.time))return e.ash=(e.ash||0)+1,e.ashAt=n.time+6,Be(n,e,"Ash "+e.ash+" \u2022 Spires recharge in 6s");Be(n,e,"Violet spires yield ash \u2022 P shows the map key")}if(i==="steal"&&!(e.theft>n.time)){let r=n.shops.find(o=>k(e,o)<2.5&&o.stock);if(!r)return Be(n,e,"Move closer to a stocked stall");r.stock--,e.theft=n.time+20,e.runes++;let s=!n.strike&&n.bots.some(o=>!(o.down>n.time)&&k(o,e)<(e.sneaking?3:n.patrol>n.time?9:6)&&xr(o,e)&&Math.cos(Math.atan2(e.x-o.x,e.z-o.z)-o.yaw)>0);$t(n,e,s?-350:-50,"Theft from "+r.owner),s&&Wr(n,e,t),Be(n,e,s?"Caught stealing \u2022 Watch alerted":"Stolen rune \u2022 Unseen")}if(i==="claim"&&k(e,{x:0,z:-13})<3){if(n.morale<30)return n.ruler="",n.tax=0,n.morale=55,Be(n,e,"Rebellion \u2022 Tax repealed");e.deeds>=1e3&&!n.ruler&&(n.ruler=e.maker),n.ruler&&n.ruler===e.maker?(n.tax=((n.tax||0)+3)%18,Be(n,e,"Crown levy \u2022 "+n.tax+"%")):Be(n,e,"A protector may claim an empty throne")}}}function yu(n,e,t,i){if(!(e.duel||!Sl(e)||e.inv>1)){for(let[r,s]of Object.entries(n.players))if(!(s===e||s.duel||s.inv>0||!Sl(s)||k(i||e,s)>(i?.95:3)||!xr(e,s)||!i&&Math.cos(Math.atan2(s.x-e.x,s.z-e.z)-e.yaw)<0||qr(e)&&s.side===e.side)){if(s.act==="parry"&&s.left>.24)return Ls(n,s),!0;if(qr(e))return Xp(n,e,s,i?.power??Gr(n,e)),!0;if(s.hp-=i?.power??Gr(n,e),s.inv=.5,s.hp>0)return!0;for(let o of["ore","runes"]){let a=Math.floor(.4*s[o]);s[o]-=a,e[o]+=a}return s.hp=Ct(s),s.zone==="abyss"?Jo(s,!0):Object.assign(s,{x:0,z:16,inv:4}),e.mark===r&&s.deeds<=-1e3&&!(s.pardon>n.time)&&n.cash.Elders>=26&&(n.cash.Elders-=2,e.coins+=2,s.pardon=n.time+216,e.mark=""),$t(n,e,s.deeds<=-1e3?500:s.level<e.level?-800:-400,"Felled "+r),Be(n,s,"Defeated by "+t+" \u2022 Lost 40% of materials"),!0}}}function jp(n,e){n.morale??=80,n.tax??=0,n.morale=Math.min(100,Math.max(0,n.morale+e*(n.tax>12?-.6:.04))),Wp(n,e)}var Tl,Sl,xu,Qo=Ge(()=>{se();qp();Ds();Rt();yr();vi();Tl=n=>n<=-5e3?"Exile":n<=-1e3?"Outlaw":n>=5e3?"Paragon":n>=1e3?"Protector":"Citizen",Sl=n=>n.x>70||n.z<=-23,xu={x:116,z:12}});function sn(n,e){if(n.level??=0,n.xp??=0,n.points??=0,!(n.level>=100))for(n.xp+=e;n.level<100&&n.xp>=Al(n.level);)n.xp-=Al(n.level++),n.points+=5}function Kp(n,e,t,i){e.stats??={},e.hidden??={},e.seen??=[],sn(e,0);let r=g=>{e.msg=g,e.until=n.time+4};if(/^stat[0-5]$/.test(t)&&e.points>0){let g=_u[+t[4]];e.stats[g]=(e.stats[g]||0)+1,e.points--}for(let[g,x,m]of jn)k(e,{x,z:m})<3&&!e.seen.includes(g)&&(e.seen.push(g),sn(e,10));!e.originDone&&[e.contracts,e.seen.includes("Sunwell"),e.kills,e.smith||e.forged][e.k]&&(e.originDone=!0,sn(e,40),r(ta[e.k][0]+" \u2022 +40 XP"));let s={Composure:e.guards>=5,Indomitable:e.lastStand,Insight:e.seen.length>=5,Dignity:e.works>=2||Object.values(e.bonds||{}).filter(g=>g.trust>=5).length>=3,Persistence:e.mined>=10||e.falls>=3};for(let[g,x]of Object.entries(s))x&&!e.hidden[g]&&(e.hidden[g]=!0,r("\u2726 Awakened \u2022 "+g));let o=(e.accessory?.dur?90:60)+wn(e,"INT")*3;e.mana=Math.min(o,(e.mana??o)+i*(3+wn(e,"MAG")*.3));let a=g=>n.foes.filter(x=>!x.dead&&k(e,x)<=g).sort((x,m)=>k(e,x)-k(e,m)),l=(g,x)=>{g&&!g.dead&&qi(n,e,g,x+Math.floor(wn(e,"MAG")/5))};if(e.turret?.until>n.time&&e.turret.next<=n.time){let g=e.turret;g.next=n.time+1.5,l(n.foes.find(x=>!x.dead&&k(g,x)<8),1)}if(e.bolt){let g=e.bolt;g.x+=g.dx*i,g.z+=g.dz*i;let x=n.foes.find(m=>!m.dead&&k(g,m)<.95);(x||!wt(g.x,g.z)||n.time>g.until)&&(l(x,3),delete e.bolt)}if(!/^skill[1-3]$/.test(t))return;let c=+t[5]-1,h=[12,24,18][c];if(e.left>0||e.cool>n.time||e.mana<h)return r("Recover before casting");let u=a(8)[0];e.accessory?.dur&&e.accessory.dur--,e.mana-=h,e.cool=n.time+2/(1+wn(e,"INT")*.015),r(ea[e.k][c]),u&&(e.yaw=Math.atan2(u.x-e.x,u.z-e.z));let d=Math.sin(e.yaw),p=Math.cos(e.yaw);switch(e.px=e.x,e.pz=e.z,e.pulse=n.time+.8,e.k*3+c){case 0:case 6:e.vx=d*24,e.vz=p*24,e.k===2&&(e.vy=4),u&&k(e,u)<4.6&&l(u,e.k===2?4:3);break;case 1:e.banner={x:e.x,z:e.z,until:n.time+12};break;case 2:e.diplomat=n.time+5;break;case 3:e.bolt={x:e.x,z:e.z,dx:d*14,dz:p*14,until:n.time+.83};break;case 4:for(let g of a(5))g.slow=n.time+5,l(g,2);break;case 5:for(let g of Object.values(n.players))k(e,g)<7&&(g.hp=Math.min(Ct(g),g.hp+3));break;case 7:e.fury=n.time+10;for(let g of a(5))g.max===3&&(g.stun=n.time+2);break;case 8:u&&k(e,u)<3.5&&(l(u,4),e.hp=Math.min(Ct(e),e.hp+2));break;case 9:for(let g of a(4))g.stun=n.time+2,g.wind=0,l(g,2);break;case 10:e.turret={x:e.x,z:e.z,next:n.time,until:n.time+18};break;case 11:e.inv=4;break}}function qi(n,e,t,i){if(t.hp-=i,t.damage=i,t.flash=.24,t.hp>0){if(t.max>3&&t.hp<=t.max/2&&!t.enraged){t.enraged=!0,t.cd=0;for(let r of[-1,1])n.foes[r===-1?7:8]={x:r*3,z:-28,ox:r*3,oz:-28,hp:3,max:3,dead:0,cd:1,yaw:0,kind:"Cinder",summon:!0};n.news="The bell cracks \u2022 Double slam",n.newsUntil=n.time+4}return}if(t.wind=0,t.dead=t.max>3?65:25,e.kills++,n.hunts=(n.hunts||0)+1,sn(e,t.max>3?100:25),e.hp<Ct(e)/4&&(e.lastStand=!0),e.blade?.tier>=4&&e.blade.dur&&(e.blade.echo=(e.blade.echo||0)+1),t.max>3&&(e.cores=(e.cores||0)+1),t.kind==="Sentinel"&&(e.shards=(e.shards||0)+1),t.max>3){for(let r of n.foes)r.summon&&(r.dead=1);n.invasion&&(n.invasion=!1,n.news="The brood is broken",n.newsUntil=n.time+6)}e.runes+=t.max>3?3:1,e.msg=t.max>3?"Guardian fallen \u2022 +3 runes":"Hunt complete \u2022 +1 rune",e.until=n.time+3,Cp(n,e,t)}var _u,vu,wn,ea,ta,Al,Fs=Ge(()=>{se();Is();Rt();vi();_u=["STR","STA","AGI","INT","DEX","MAG"],vu=[{INT:1.35},{MAG:1.45},{STR:1.45,AGI:1.2},{DEX:1.5,STA:1.25}],wn=(n,e)=>(n.stats?.[e]||0)*(vu[n.k]?.[e]||1),ea=[["Vanguard thrust","Rally standard","Envoy guard"],["Winter bolt","Frost nova","Mend pulse"],["Fang leap","Blood howl","Siphon"],["Quake","Sentry","Iron guard"]],ta=[["Broken Charter","Deliver a guild contract."],["Severed Leyline","Find the Sunwell."],["Last of Greyfang","Defeat a creature."],["Cold Anvil","Forge or temper a blade."]],Al=n=>40+n*15});function $p(n,e,t,i){let r=document.getElementById("modal"),[s,o]=ta[e.k],a=Object.keys(e.hidden||{}),l=(h,u,d=!1)=>'<button data-order="'+h+'" '+(d?"disabled":"")+">"+u+"</button>";r.innerHTML=`<small>Level ${e.level||0}\u3000 /\u3000 ${e.xp||0} of ${Al(e.level||0)} XP\u3000 \xB7\u3000 ${Tl(e.deeds)}</small>
 <h2>${s}</h2><p>${e.originDone?"\u2713 Origin complete":o}\u3000${e.points||0} points available</p>
 <div class=allocation>${_u.map((h,u)=>l("stat"+u,h+"\u3000"+wn(e,h).toFixed(1)+"\u3000\xD7"+(vu[e.k][h]||1)+"\u3000+",!e.points)).join("")}</div>
 <p>Strength improves damage, stamina raises health, agility increases speed, intellect reduces cooldowns, dexterity aids forging and guards, and magic strengthens spells.</p>
 <small>Kin arts\u3000 \xB7\u3000 ${Math.floor(e.mana||0)} mana</small><p>${ea[e.k].map((h,u)=>l("skill"+(u+1),u+1+"\u3000"+h)).join(" ")}</p>
 ${a.length?"<p>Awakened\u3000"+a.join(" \xB7 ")+"</p>":""}
 <details><summary>Field notes\u3000 \xB7\u3000 ${e.seen?.length||0} / 6 sites</summary>
 <p>${e.seen?.join(" \xB7 ")||"Approach a landmark to record it."}</p>
 <p>${e.mined||0} veins \xB7 ${e.guards||0} perfect guards \xB7 ${e.kills} hunts \xB7 ${e.works} public works</p>
 <p>At the north bell, Z opens the Rift. Gather ash at violet spires. The north altar grants penance, the eastern forge tempers blades and the western market trades runes for ore. Z at the south gate returns you home. The northern ruins and Rift allow open combat. Defeat costs 40% of ore and runes.</p>
 </details><details><summary>Council\u3000 \xB7\u3000 ${n.era||"Founding"} era</summary>
 <p>Ruler\u3000${n.ruler||"Vacant"} \xB7 Morale ${Math.floor(n.morale??80)}% \xB7 Levy ${n.tax||0}%</p>
 <p>Protectors can take the throne at the keep. Each decree changes the levy by three points. Above 12% morale falls. Below 30% anyone can rebel.</p>
 ${l("claim","Claim / decree / rebel")} ${l("bounty","Take bounty at Watch")} ${l("sneak",e.sneaking?"Stand up":"Sneak")}
 <p>Watch \xB7 ${n.strike?"On strike":"On patrol"}</p>
 ${n.ruler&&e.maker===n.ruler?'<input id=levy type=range min=0 max=15 value="'+n.tax+'"><output>'+n.tax+"%</output> "+l("levy"+n.tax,"Set tax")+" "+l("wages","Pay watch \xB7 2 \u2662")+" "+l("wardens","Extra patrol \xB7 2 \u2662"):""}
 <p>Exchange at the keep or Ash Market \xB7 ${e.ash||0} ash \xB7 ${e.seals||0} seals</p>
 ${n.cash.Reserve?l("buyAsh","1 \u2662 \u2192 "+Ps(n).buy+" ash",!Ps(n).buy)+" "+l("sellAsh",Ps(n).sell+" ash \u2192 1 \u2662",!Ps(n).sell):l("seedPool","Ruler \xB7 seed reserve for 6 \u2662")}
 ${l("buySeal","6 ash \u2192 seal")} ${l("spendSeal","Seal \u2192 forge core")}
 <p>Siege entry is voluntary. Losing champions above level 10 reset to level 10. Their equipped blade shatters. Other property stays safe.</p>
 ${n.war?e.zone==="arena"?"Capture the seal. Only leaders score occupation in round three.":l("spectate",e.watch?"Leave stands":"Spectate"):l("enlist",e.enlisted?"Withdraw":"Accept risk and enlist")}
 <p>${n.war?"Hold the central seal\u3000"+n.war.light+" vs "+n.war.dark:"Next siege selection in "+Math.ceil((n.nextWar-n.time)/60)+" minutes. A paragon and exile must both be present."}</p>
 ${(n.chronicle||[]).map(h=>h.era+" \xB7 "+h.light+" vs "+h.dark).join("<br>")}</details>
 <details><summary>World epics</summary>${(n.epics||[]).map(h=>"<p>Day "+h.day+" \xB7 "+h.text+"</p>").join("")||"<p>Complete the six works to leave a mark.</p>"}</details>
 <p>${l("call","Starcall")} ${l("rift","Cross portal")} <button class=gold id=close>Return</button></p>`,r.hidden=!1,r.querySelector("#close").onclick=i;let c=r.querySelector("#levy");c&&(c.oninput=()=>{c.nextElementSibling.textContent=c.value+"%",c.nextElementSibling.nextElementSibling.dataset.order="levy"+c.value});for(let h of r.querySelectorAll("[data-order]"))h.onclick=()=>{i(),t(h.dataset.order)}}var Zp=Ge(()=>{se();yl();Qo();Fs()});async function Mu(n,e){let t=await fetch("/account"+n,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:{}),i=await t.json();if(!t.ok)throw Error(i.error||"Could not connect.");return i}async function Jp(n){if(!document.body.hasAttribute("data-accounts"))return n();let e=document.getElementById("modal");e.hidden=!1;let t=()=>{e.hidden=!0,e.replaceChildren()},i=o=>{e.innerHTML="<small>Alderfall Online\u3000 /\u3000 Shared world</small>"+o+"<p id=error role=alert></p><button id=close>Back</button>",e.querySelector("#close").onclick=t},r=o=>{i("<h2>Welcome, @"+o.name+"</h2>"+(o.reset?'<p>Save this private recovery code. It is shown only once and can reset your password.</p><code style="display:block;user-select:all;overflow-wrap:anywhere;color:#ffd591;margin-bottom:18px">'+o.reset+"</code>":"")+"<button id=join class=gold>Enter shared world</button> <button id=signout>Sign out</button> <button id=invite>Copy link</button>"),e.querySelector("#join").onclick=()=>{t(),n()},e.querySelector("#invite").onclick=async a=>{await navigator.clipboard.writeText(location.origin),a.target.textContent="Copied"},e.querySelector("#signout").onclick=async()=>{await Mu("/logout",{}),s("login")}};function s(o){let a={login:"Sign in",register:"Create account",reset:"Reset password"}[o];i("<h2>"+a+'</h2><p>Your handle is visible to other players. Pick a nickname and a unique passphrase.</p><form id=credentials><label>Handle<input name=handle autocomplete=username maxlength=18 pattern="[a-zA-Z][a-zA-Z0-9_]{2,17}" required></label>'+(o==="reset"?"<label>Recovery code<input name=code required></label>":"")+"<label>"+(o==="reset"?"New password":"Password")+'<input type=password name=password placeholder="12 or more characters" autocomplete="'+(o==="login"?"current-password":"new-password")+'" minlength=12 maxlength=128 required></label><button class=gold>'+a+"</button></form>"+["register","login","reset"].filter(c=>c!==o).map(c=>'<button data-mode="'+c+'">'+{register:"Create account",login:"Sign in",reset:"Forgot password?"}[c]+"</button>").join(" "));for(let c of e.querySelectorAll("[data-mode]"))c.onclick=()=>s(c.dataset.mode);let l=e.querySelector("form");l.onsubmit=async c=>{c.preventDefault(),l.querySelector("button").disabled=!0;try{let h=await Mu("/"+o,Object.fromEntries(new FormData(l)));r(h)}catch(h){document.getElementById("error").textContent=h.message,l.querySelector("button").disabled=!1}}}i("<p>Connecting\u2026</p>");try{let o=await Mu("");e.hidden||(o.name?r(o):s("register"))}catch{i("<p>Connection unavailable. Please try again.</p>")}}var Qp=Ge(()=>{se()});function em(n,e,t){let i=n.querySelector("#stick"),r=i.firstElementChild;function s(o){let a=i.getBoundingClientRect(),l=o.clientX-a.x-a.width/2,c=o.clientY-a.y-a.height/2,h=Math.hypot(l,c),u=Math.max(h,a.width*.33);r.style.transform="translate("+l/u*31+"px,"+c/u*31+"px)",e(h<7?0:l/u,h<7?0:c/u,h>a.width*.38)}i.onpointerdown=o=>{i.setPointerCapture(o.pointerId),s(o)},i.onpointermove=o=>{i.hasPointerCapture(o.pointerId)&&s(o)},i.onlostpointercapture=()=>{r.style.transform="",e(0,0,!1)};for(let o of n.querySelectorAll("button"))o.onpointerdown=a=>{a.preventDefault(),t(o.dataset.cmd)}}var tm=Ge(()=>{se()});function nm(n,e,t,i){let r=(d,p)=>'<button data-work="'+d+'">'+p+"</button>",s=(n.market||[]).map(d=>"<p>"+El(d.item||null).replace("Starter sword","Sold")+"\u3000"+(d.owner===e.maker?r("collect",d.item?"Reclaim":"Collect "+d.till+" \u2662"):d.item?r("order"+d.lot,"Buy for "+d.price+" \u2662"):"")+"</p>").join(""),o=(e.history||[]).map(d=>"Day "+d.day+"\u3000"+d.reason+"\u3000"+(d.n>0?"+":"")+d.n).join("<br>");on("modal").innerHTML="<small>Alderfall\u3000 /\u3000 "+(e.maker||"Visitor")+"</small><h2>Blade exchange</h2><aside>"+Wi[e.k].weapon+" \xB7 "+(e.blade?"Bound to "+El(e.blade):"Unbound")+"</aside>"+(e.reserve?El(e.reserve)+" "+r("swap","Equip reserve"):"")+"<p>At Bram\u2019s forge, press B with 2 ore and 1 rune. Press B again in the gold band for each of four steps. A guardian core and precise timing can produce a mythic blade.</p>"+r("forge","Track forge")+" "+r("repair","Repair for 1 ore")+(e.k===3?" "+r("reinforce","Reinforce once \xB7 3 ore + 1 rune")+"<p>Fully repair and add 25 permanent integrity. Your mark stays with the blade when sold.</p>":"")+"<p>List at the striped stall southeast of the square. A buyer takes the blade immediately. Return here to collect payment.</p>"+r("stall","Track stall")+" "+r("price","Price \xB7 "+(e.price||"Auto"))+" "+r("list","List equipped blade")+"<p>Sales carry a 1.5% duty plus council levy. Fractional fees carry over.</p>"+s+"<hr><small>Deeds\u3000"+(e.deeds||0)+"</small><p>"+o+"</p><p>V challenges or accepts a nearby player\u2019s duel. V again ends it. A reported assault alerts Finn. Bring 2 ore and 1 rune to the elder for restitution.</p>"+r("settle","Pay restitution")+" <button id=close class=gold>Return</button>";let a=e.blade,l=Hr(n,e.maker),c=Object.entries(gl).map(([d,p])=>r(d,p+" \xB7 "+(e[d]?.dur||"Craft"))).join(" "),h=a?.maker===e.maker&&a?.tier>=4&&!a.lore?'<form id=engrave><input required placeholder="Weapon name" maxlength=22 minlength=2><input required placeholder="One line of lore" maxlength=70><button>Seal inscription</button></form>':"";on("modal").querySelector("aside").insertAdjacentHTML("afterend",`
 <p>${a?.lore||""} ${a?.rune||""}</p>
 ${a?.ego?"<p>"+a.ego.nature+" \xB7 Ego "+a.ego.level+" \xB7 "+(qo(e)<0?"Refusing bond":a.ego.memories.join(" / "))+"</p>":""}
 ${h}
 <details><summary>Workshop \xB7 Armor, tools and runes</summary>
 <p>Each piece costs two ore and a rune at the forge. A coat blocks every third hit. Picks gather extra ore. Moonstones add 30 mana.</p>
 ${c} ${r("salvage","Smelt shards \xB7 "+(e.shards||0))}
 <p>Elves can bind a rune for three runes. Trade enchanted blades through the exchange.</p>
 ${["Frost","Leech","Ward"].map((d,p)=>r("enchant"+p,d)).join(" ")}</details>
 <details><summary>My business \xB7 ${l?l.owner:"Open a stall"}</summary>
 <p>${l?"Your stall stands at "+l.x+", "+l.z+". "+(l.paid>n.time?l.clerk+" on duty for "+Math.ceil(l.paid-n.time)+" seconds":"Serve in person or pay a clerk to handle your listings while away."):"Visit a vacant plot near the exchange (\u22126, 8), on the south road (\xB110, 12), or in the Rift."}</p>
 ${l?r("clerk","Pay one day \xB7 1 \u2662")+" "+r("dye","Change awning"):r("charter","Claim plot \xB7 4 \u2662")}
 <p>Collected duties \xB7 ${n.duties||0} \u2662</p></details>`);let u=on("engrave");u&&(u.onsubmit=d=>{d.preventDefault();let p="inscribe:"+u.elements[0].value+":"+u.elements[1].value;if(!ou(p)){u.elements[1].setCustomValidity("Use letters, digits, spaces or basic punctuation"),u.reportValidity(),u.elements[1].oninput=()=>u.elements[1].setCustomValidity("");return}i(),t(p)}),on("modal").hidden=!1,on("close").onclick=i;for(let d of on("modal").querySelectorAll("[data-work]"))d.onclick=()=>{i(),t(d.dataset.work)}}function im(n,e){on("energy").style.width=(e.stamina??100)/Yo(e)*100+"%";let t=e.deeds||0;on("deed").textContent=(e.wanted>n.time?"WANTED \xB7 ":e.report?"Witness running \xB7 ":Tl(t)+" ")+(t>0?"+":"")+t,on("fame").style.left=50+t/200+"%";let i=e.forge;on("smith").hidden=!i,i&&(on("phase").textContent=i.phase+1+" / 4\u3000"+Np[i.phase],on("progress").textContent="B\u3000Strike in the gold band\u3000 \xB7\u3000 "+Math.ceil(16-(n.time-i.start))+"s",on("band").style.left=au[i.phase]*100+"%",on("needle").style.left=lu(n.time,i)*100+"%"),on("gear").textContent=e.duel?"Duel \u2022 "+(e.duelHP??8)+" vs "+(n.players[e.duel]?.duelHP??8)+"\u3000V stop":e.blade?El(e.blade):"",k(e,Us)<3&&!i&&(on("prompt").textContent="B\u3000Forge a blade\u3000 \xB7\u3000 M\u3000Equipment"),k(e,Ns)<3&&(on("prompt").textContent="M\u3000Trade at the blade exchange")}var on,El,rm=Ge(()=>{se();Ds();Is();Qo();yr();Rt();on=n=>document.getElementById(n),El=n=>n?_l[n.tier]+" "+n.name+" #"+n.serial+" \xB7 "+n.maker+" \xB7 "+n.dur+"/"+n.max+(n.echo?" \xB7 "+n.echo+" echoes":"")+(n.reinforced?" \xB7 Reinforced by "+n.reinforced:"")+(n.cursed?" \xB7 Ashbound":""):"Starter sword"});function li(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Md(n,e){return(n%e+e)%e}function xy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function yy(n,e,t){return n!==e?(t-n)/(e-n):0}function pa(n,e,t){return(1-t)*n+t*e}function _y(n,e,t,i){return pa(n,e,1-Math.exp(-t*i))}function vy(n,e=1){return e-Math.abs(Md(n,e*2)-e)}function My(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function by(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ty(n,e){return n+Math.random()*(e-n)}function Ay(n){return n*(.5-Math.random())}function Ey(n){n!==void 0&&(sm=n);let e=sm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wy(n){return n*fa}function Ry(n){return n*rs}function Cy(n){return(n&n-1)===0&&n!==0}function Iy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Py(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ly(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function bd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lg(){let n=ro("canvas");return n.style.display="block",n}function so(n){n in am||(am[n]=!0,console.warn(n))}function Dg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Dy(){let n={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=to(r.r),r.g=to(r.g),r.b=to(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ln]:{primaries:e,whitePoint:i,transfer:ga,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function to(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Eu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jr.fromArray(n,s);let a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),c=t.dot(jr),h=i.dot(jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Bu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function qy(n,e,t,i,r,s,o,a){let l;if(e.side===cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ci,a),l===null)return null;Hl.copy(a),Hl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:n}}function Vl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,kl),n.getVertexPosition(l,Ol),n.getVertexPosition(c,Bl);let h=qy(n,e,t,i,kl,Ol,Bl,vm);if(h){let u=new L;Qi.getBarycoord(vm,kl,Ol,Bl,u),r&&(h.uv=Qi.getInterpolatedAttribute(r,a,l,c,u,new ke)),s&&(h.uv1=Qi.getInterpolatedAttribute(s,a,l,c,u,new ke)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Qi.getNormal(kl,Ol,Bl,d.normal),h.face=d,h.barycoord=u}return h}function ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=ms(n[t]);for(let r in i)e[r]=i[r]}return e}function Yy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function Xl(n,e,t,i,r,s){Js.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(aa.x=s*Js.x-r*Js.y,aa.y=r*Js.x+s*Js.y):aa.copy(Js),n.copy(e),n.x+=aa.x,n.y+=aa.y,n.applyMatrix4(Fg)}function $l(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(cc.fromBufferAttribute(a,r),hc.fromBufferAttribute(a,s),t.distanceSqToSegment(cc,hc,qu,Um)>i)return;qu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qu);if(!(c<e.near||c>e.far))return{distance:c,point:Um.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function Om(n,e,t,i,r,s,o){let a=Ju.distanceSqToPoint(n);if(a<t){let l=new L;Ju.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ql(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function i_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function r_(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Bm(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function kg(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}function s_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return ka;case"quaternion":return Ri;case"bool":case"boolean":return sr;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function o_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=s_(n.type);if(n.times===void 0){let t=[],i=[];kg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}function Ed(n,e,t,i){let r=g_(i);switch(t){case pd:return n*e;case Nc:return n*e/r.components*r.byteLength;case Fc:return n*e/r.components*r.byteLength;case gd:return n*e*2/r.components*r.byteLength;case kc:return n*e*2/r.components*r.byteLength;case md:return n*e*3/r.components*r.byteLength;case Gn:return n*e*4/r.components*r.byteLength;case Oc:return n*e*4/r.components*r.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Vc:return Math.max(n,16)*Math.max(e,8)/4;case Bc:case Hc:return Math.max(n,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ch:case hh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uh:case dh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g_(n){switch(n){case fi:case hd:return{byteLength:1,components:1};case yo:case ud:case _o:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case Lr:case Lc:case Zn:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Gm,rd,Wm,sd,Mc,Pi,ci,cn,Qt,cr,es,hr,od,ad,Xm,Er,qm,Ym,jm,Km,$m,Zm,Jm,Qm,tc,nc,eg,tg,ng,ig,rg,sg,og,ag,lg,bc,Sc,Tc,ts,Ac,Ec,wc,Rc,ld,cg,hg,ur,ug,dg,fg,pg,mg,gg,xg,$u,yg,cd,ds,fs,Cc,Ic,Wa,wr,bi,no,an,Pc,ps,_n,xo,di,fi,hd,ud,yo,Lc,Lr,Zn,_o,Dc,Uc,vo,dd,fd,pd,md,Gn,io,Mo,Nc,Fc,gd,kc,Oc,Xa,qa,Ya,ja,Bc,zc,Hc,Vc,Gc,Wc,Xc,qc,Yc,jc,Kc,$c,Zc,Jc,Qc,eh,th,nh,ih,rh,sh,oh,ah,lh,ch,hh,uh,dh,fh,_g,vg,ns,is,ec,Jr,Qr,ma,ph,Mg,xd,Ka,bo,bg,Sg,yd,Tg,dr,Zt,ln,ga,mt,Zr,Zu,Ag,Eg,wg,_d,Rg,Cg,Ig,Pg,ic,vd,ai,xa,Ti,un,sm,fa,rs,fr,ke,qt,L,bu,om,Ye,Su,am,lm,cm,rt,ks,rc,Uy,oo,Ny,Au,Jt,ct,sc,Ai,ya,oc,Vn,Yi,ii,wl,Os,Bs,zs,vr,Mr,Yr,na,Rl,Cl,jr,Fy,ia,wu,Rn,ji,Ru,Il,br,Cu,Pl,Iu,ss,We,Hs,ri,ky,Oy,Sr,Ll,zn,hm,um,hi,_a,By,dm,Vs,Ki,Dl,ra,zy,Hy,fm,pm,mm,gm,Vy,Gs,Pu,Tt,si,$i,Lu,Zi,Ws,Xs,xm,Du,Uu,Nu,Fu,ku,Ou,Qi,Ug,Tr,Ul,Se,dn,Gy,vn,At,Wt,Nl,Wy,yt,va,Ma,ft,Xy,Kn,zu,qs,Hn,sa,rn,It,ym,Kr,Fl,_m,kl,Ol,Bl,Hu,zl,vm,Hl,$e,Mn,Ng,jy,Ky,Cn,ba,Ar,Mm,bm,Xt,Ys,js,ac,Sa,lc,Vt,$y,ao,Ta,Aa,os,yn,Rr,lo,Ks,oa,$s,Zs,Js,aa,Fg,Gl,la,Wl,Sm,Vu,Tm,Ea,Am,Em,wm,Zy,Rm,ql,Gu,Cm,Wu,wa,co,Ra,Im,Jy,Ca,Cr,Qs,Pm,Yl,Lm,Qy,ca,ha,Ir,Xu,e_,t_,Mi,$r,n_,jl,ho,uo,cc,hc,Dm,ua,Kl,qu,Um,as,Nm,Fm,Ia,Pa,Ei,km,Ju,Zl,Jl,tr,La,Da,Ua,fo,nr,po,ui,Na,fn,Pr,$n,mo,ir,Bt,In,uc,dc,rr,fc,Fa,pc,Pn,sr,ka,wi,mc,Ri,or,Ci,ls,Si,gc,Og,Ii,Ji,Qu,go,eo,xc,Oa,cs,Ba,Yu,zm,Hm,za,ed,Ha,Vm,da,ju,td,ar,hs,nd,us,lr,Ku,Va,yc,_c,Td,a_,Ad,l_,c_,h_,u_,d_,f_,p_,id,xt,vc,m_,Ga,wd=Ge(()=>{se();Gm=0,rd=1,Wm=2,sd=1,Mc=2,Pi=3,ci=0,cn=1,Qt=2,cr=0,es=1,hr=2,od=3,ad=4,Xm=5,Er=100,qm=101,Ym=102,jm=103,Km=104,$m=200,Zm=201,Jm=202,Qm=203,tc=204,nc=205,eg=206,tg=207,ng=208,ig=209,rg=210,sg=211,og=212,ag=213,lg=214,bc=0,Sc=1,Tc=2,ts=3,Ac=4,Ec=5,wc=6,Rc=7,ld=0,cg=1,hg=2,ur=0,ug=1,dg=2,fg=3,pg=4,mg=5,gg=6,xg=7,$u="attached",yg="detached",cd=300,ds=301,fs=302,Cc=303,Ic=304,Wa=306,wr=1e3,bi=1001,no=1002,an=1003,Pc=1004,ps=1005,_n=1006,xo=1007,di=1008,fi=1009,hd=1010,ud=1011,yo=1012,Lc=1013,Lr=1014,Zn=1015,_o=1016,Dc=1017,Uc=1018,vo=1020,dd=35902,fd=35899,pd=1021,md=1022,Gn=1023,io=1026,Mo=1027,Nc=1028,Fc=1029,gd=1030,kc=1031,Oc=1033,Xa=33776,qa=33777,Ya=33778,ja=33779,Bc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,jc=37810,Kc=37811,$c=37812,Zc=37813,Jc=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,rh=37820,sh=37821,oh=36492,ah=36494,lh=36495,ch=36283,hh=36284,uh=36285,dh=36286,fh=2200,_g=2201,vg=2202,ns=2300,is=2301,ec=2302,Jr=2400,Qr=2401,ma=2402,ph=2500,Mg=2501,xd=0,Ka=1,bo=2,bg=3200,Sg=3201,yd=0,Tg=1,dr="",Zt="srgb",ln="srgb-linear",ga="linear",mt="srgb",Zr=7680,Zu=519,Ag=512,Eg=513,wg=514,_d=515,Rg=516,Cg=517,Ig=518,Pg=519,ic=35044,vd="300 es",ai=2e3,xa=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sm=1234567,fa=Math.PI/180,rs=180/Math.PI;fr={DEG2RAD:fa,RAD2DEG:rs,generateUUID:li,clamp:tt,euclideanModulo:Md,mapLinear:xy,inverseLerp:yy,lerp:pa,damp:_y,pingpong:vy,smoothstep:My,smootherstep:by,randInt:Sy,randFloat:Ty,randFloatSpread:Ay,seededRandom:Ey,degToRad:wy,radToDeg:Ry,isPowerOfTwo:Cy,ceilPowerOfTwo:Iy,floorPowerOfTwo:Py,setQuaternionFromProperEuler:Ly,normalize:pt,denormalize:oi},ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,f*y);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*y;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new L,om=new qt,Ye=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=r[0],m=r[3],f=r[6],y=r[1],v=r[4],_=r[7],E=r[2],A=r[5],I=r[8];return s[0]=o*x+a*y+l*E,s[3]=o*m+a*v+l*A,s[6]=o*f+a*_+l*I,s[1]=c*x+h*y+u*E,s[4]=c*m+h*v+u*A,s[7]=c*f+h*_+u*I,s[2]=d*x+p*y+g*E,s[5]=d*m+p*v+g*A,s[8]=d*f+p*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,g=t*u+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new Ye;am={};lm=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cm=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=Dy();rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=ro("canvas")),ks.width=e.width,ks.height=e.height;let r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uy=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Tu(r[o].image)):s.push(Tu(r[o]))}else s=Tu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Ny=0,Au=new L,Jt=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,r=bi,s=_n,o=di,a=Gn,l=fi,c=n.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=li(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=cd;Jt.DEFAULT_ANISOTROPY=1;ct=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,E=(f+1)/2,A=(h+d)/4,I=(u+x)/4,R=(g+m)/4;return v>_&&v>E?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=A/i,s=I/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=R/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=I/s,r=R/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Jt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oc=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(s,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Rl.subVectors(this.max,na),Os.subVectors(e.a,na),Bs.subVectors(e.b,na),zs.subVectors(e.c,na),vr.subVectors(Bs,Os),Mr.subVectors(zs,Bs),Yr.subVectors(Os,zs);let t=[0,-vr.z,vr.y,0,-Mr.z,Mr.y,0,-Yr.z,Yr.y,vr.z,0,-vr.x,Mr.z,0,-Mr.x,Yr.z,0,-Yr.x,-vr.y,vr.x,0,-Mr.y,Mr.x,0,-Yr.y,Yr.x,0];return!Eu(t,Os,Bs,zs,Rl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Os,Bs,zs,Rl))?!1:(Cl.crossVectors(vr,Mr),t=[Cl.x,Cl.y,Cl.z],Eu(t,Os,Bs,zs,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new L,new L,new L,new L,new L,new L,new L,new L],ii=new L,wl=new Vn,Os=new L,Bs=new L,zs=new L,vr=new L,Mr=new L,Yr=new L,na=new L,Rl=new L,Cl=new L,jr=new L;Fy=new Vn,ia=new L,wu=new L,Rn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(wu)),this.expandByPoint(ia.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ji=new L,Ru=new L,Il=new L,br=new L,Cu=new L,Pl=new L,Iu=new L,ss=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ru.copy(e).add(t).multiplyScalar(.5),Il.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Ru);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Il),a=br.dot(this.direction),l=-br.dot(Il),c=br.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ru).addScaledVector(Il,d),p}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,r,s){Cu.subVectors(t,e),Pl.subVectors(i,e),Iu.crossVectors(Cu,Pl);let o=this.direction.dot(Iu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;br.subVectors(this.origin,e);let l=a*this.direction.dot(Pl.crossVectors(br,Pl));if(l<0)return null;let c=a*this.direction.dot(Cu.cross(br));if(c<0||l+c>o)return null;let h=-a*br.dot(Iu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(e,t,i,r,s,o,a,l,c,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ky,e,Oy)}lookAt(e,t,i){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Sr.crossVectors(i,zn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Sr.crossVectors(i,zn)),Sr.normalize(),Ll.crossVectors(zn,Sr),r[0]=Sr.x,r[4]=Ll.x,r[8]=zn.x,r[1]=Sr.y,r[5]=Ll.y,r[9]=zn.y,r[2]=Sr.z,r[6]=Ll.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],y=i[3],v=i[7],_=i[11],E=i[15],A=r[0],I=r[4],R=r[8],b=r[12],S=r[1],D=r[5],H=r[9],X=r[13],j=r[2],J=r[6],Y=r[10],oe=r[14],q=r[3],fe=r[7],ye=r[11],Ae=r[15];return s[0]=o*A+a*S+l*j+c*q,s[4]=o*I+a*D+l*J+c*fe,s[8]=o*R+a*H+l*Y+c*ye,s[12]=o*b+a*X+l*oe+c*Ae,s[1]=h*A+u*S+d*j+p*q,s[5]=h*I+u*D+d*J+p*fe,s[9]=h*R+u*H+d*Y+p*ye,s[13]=h*b+u*X+d*oe+p*Ae,s[2]=g*A+x*S+m*j+f*q,s[6]=g*I+x*D+m*J+f*fe,s[10]=g*R+x*H+m*Y+f*ye,s[14]=g*b+x*X+m*oe+f*Ae,s[3]=y*A+v*S+_*j+E*q,s[7]=y*I+v*D+_*J+E*fe,s[11]=y*R+v*H+_*Y+E*ye,s[15]=y*b+v*X+_*oe+E*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*p-i*l*p)+x*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+m*(+t*c*u-t*a*p-s*o*u+i*o*p+s*a*h-i*c*h)+f*(-r*a*h-t*l*u+t*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,v=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,_=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=t*y+i*v+r*_+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=y*I,e[1]=(x*d*s-u*m*s-x*r*p+i*m*p+u*r*f-i*d*f)*I,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*f+i*l*f)*I,e[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*p-i*l*p)*I,e[4]=v*I,e[5]=(h*m*s-g*d*s+g*r*p-t*m*p-h*r*f+t*d*f)*I,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*I,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*I,e[8]=_*I,e[9]=(g*u*s-h*x*s-g*i*p+t*x*p+h*i*f-t*u*f)*I,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*f+t*a*f)*I,e[11]=(h*a*s-o*u*s-h*i*c+t*u*c+o*i*p-t*a*p)*I,e[12]=E*I,e[13]=(h*x*r-g*u*r+g*i*d-t*x*d-h*i*m+t*u*m)*I,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*I,e[15]=(o*u*r-h*a*r+h*i*l-t*u*l-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,g=s*u,x=o*h,m=o*u,f=a*u,y=l*c,v=l*h,_=l*u,E=i.x,A=i.y,I=i.z;return r[0]=(1-(x+f))*E,r[1]=(p+_)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(d+f))*A,r[6]=(m+y)*A,r[7]=0,r[8]=(g+v)*I,r[9]=(m-y)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Hs.set(r[0],r[1],r[2]).length(),o=Hs.set(r[4],r[5],r[6]).length(),a=Hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ri.copy(this);let c=1/s,h=1/o,u=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===ai)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===xa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===ai)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===xa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new L,ri=new We,ky=new L(0,0,0),Oy=new L(1,1,1),Sr=new L,Ll=new L,zn=new L,hm=new We,um=new qt,hi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return um.setFromEuler(this),this.setFromQuaternion(um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";_a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},By=0,dm=new L,Vs=new qt,Ki=new We,Dl=new L,ra=new L,zy=new L,Hy=new qt,fm=new L(1,0,0),pm=new L(0,1,0),mm=new L(0,0,1),gm={type:"added"},Vy={type:"removed"},Gs={type:"childadded",child:null},Pu={type:"childremoved",child:null},Tt=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new hi,i=new qt,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new Ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(fm,e)}rotateY(e){return this.rotateOnAxis(pm,e)}rotateZ(e){return this.rotateOnAxis(mm,e)}translateOnAxis(e,t){return dm.copy(e).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fm,e)}translateY(e){return this.translateOnAxis(pm,e)}translateZ(e){return this.translateOnAxis(mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ra,Dl,this.up):Ki.lookAt(Dl,ra,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vy),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,zy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;si=new L,$i=new L,Lu=new L,Zi=new L,Ws=new L,Xs=new L,xm=new L,Du=new L,Uu=new L,Nu=new L,Fu=new ct,ku=new ct,Ou=new ct,Qi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),si.subVectors(e,t),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){si.subVectors(r,t),$i.subVectors(i,t),Lu.subVectors(e,t);let o=si.dot(si),a=si.dot($i),l=si.dot(Lu),c=$i.dot($i),h=$i.dot(Lu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Fu.setScalar(0),ku.setScalar(0),Ou.setScalar(0),Fu.fromBufferAttribute(e,t),ku.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fu,s.x),o.addScaledVector(ku,s.y),o.addScaledVector(Ou,s.z),o}static isFrontFacing(e,t,i,r){return si.subVectors(i,t),$i.subVectors(e,t),si.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),si.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ws.subVectors(r,i),Xs.subVectors(s,i),Du.subVectors(e,i);let l=Ws.dot(Du),c=Xs.dot(Du);if(l<=0&&c<=0)return t.copy(i);Uu.subVectors(e,r);let h=Ws.dot(Uu),u=Xs.dot(Uu);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ws,o);Nu.subVectors(e,s);let p=Ws.dot(Nu),g=Xs.dot(Nu);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Xs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xm.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(xm,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Md(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bu(o,s,e+1/3),this.g=Bu(o,s,e),this.b=Bu(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=Ug[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return rt.workingToColorSpace(dn.copy(this),e),Math.round(tt(dn.r*255,0,255))*65536+Math.round(tt(dn.g*255,0,255))*256+Math.round(tt(dn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(dn.copy(this),t);let i=dn.r,r=dn.g,s=dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Zt){rt.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,r=dn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Ul);let i=pa(Tr.h,Ul.h,t),r=pa(Tr.s,Ul.s,t),s=pa(Tr.l,Ul.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Se;Se.NAMES=Ug;Gy=0,vn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=li(),this.name="",this.type="Material",this.blending=es,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tc&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wt=new L,Nl=new ke,Wy=0,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}},va=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ma=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ft=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xy=0,Kn=new We,zu=new Tt,qs=new L,Hn=new Vn,sa=new Vn,rn=new L,It=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?Ma:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Hn.min,sa.min),Hn.expandByPoint(rn),rn.addVectors(Hn.max,sa.max),Hn.expandByPoint(rn)):(Hn.expandByPoint(sa.min),Hn.expandByPoint(sa.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),rn.add(qs)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,d=new ke,p=new ke,g=new ke,x=new L,m=new L;function f(R,b,S){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[R].add(x),a[b].add(x),a[S].add(x),l[R].add(m),l[b].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],D=S.start,H=S.count;for(let X=D,j=D+H;X<j;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new L,_=new L,E=new L,A=new L;function I(R){E.fromBufferAttribute(r,R),A.copy(E);let b=a[R];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(A,b);let D=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,b=y.length;R<b;++R){let S=y[R],D=S.start,H=S.count;for(let X=D,j=D+H;X<j;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ym=new We,Kr=new ss,Fl=new Rn,_m=new L,kl=new L,Ol=new L,Bl=new L,Hu=new L,zl=new L,vm=new L,Hl=new L,$e=class extends Tt{constructor(e=new It,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Hu.fromBufferAttribute(u,e),o?zl.addScaledVector(Hu,h):zl.addScaledVector(Hu.sub(t),h))}t.add(zl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Fl.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Fl,_m)===null||Kr.origin.distanceToSquared(_m)>(e.far-e.near)**2))&&(ym.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(ym),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,E=v;_<E;_+=3){let A=a.getX(_),I=a.getX(_+1),R=a.getX(_+2);r=Vl(this,f,e,i,c,h,u,A,I,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Vl(this,o,e,i,c,h,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,E=v;_<E;_+=3){let A=_,I=_+1,R=_+2;r=Vl(this,f,e,i,c,h,u,A,I,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,_=m+2;r=Vl(this,o,e,i,c,h,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Mn=class n extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(x,m,f,y,v,_,E,A,I,R,b){let S=_/I,D=E/R,H=_/2,X=E/2,j=A/2,J=I+1,Y=R+1,oe=0,q=0,fe=new L;for(let ye=0;ye<Y;ye++){let Ae=ye*D-X;for(let je=0;je<J;je++){let ht=je*S-H;fe[x]=ht*y,fe[m]=Ae*v,fe[f]=j,c.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[f]=A>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(je/I),u.push(1-ye/R),oe+=1}}for(let ye=0;ye<R;ye++)for(let Ae=0;Ae<I;Ae++){let je=d+Ae+J*ye,ht=d+Ae+J*(ye+1),_t=d+(Ae+1)+J*(ye+1),U=d+(Ae+1)+J*ye;l.push(je,ht,U),l.push(ht,_t,U),q+=6}a.addGroup(p,q,b),p+=q,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ng={clone:ms,merge:pn},jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jy,this.fragmentShader=Ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ba=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ar=new L,Mm=new ke,bm=new ke,Xt=class extends ba{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,bm),t.subVectors(bm,Mm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,js=1,ac=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(Ys,js,e,t);r.layers=this.layers,this.add(r);let s=new Xt(Ys,js,e,t);s.layers=this.layers,this.add(s);let o=new Xt(Ys,js,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Ys,js,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Ys,js,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ys,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sa=class extends Jt{constructor(e=[],t=ds,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mn(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:cr});s.uniforms.tEquirect.value=t;let o=new $e(r,s),a=t.minFilter;return t.minFilter===di&&(t.minFilter=_n),new ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Vt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$y={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($y)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ta=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Aa=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new L,Rr=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lo=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa=new L,$s=new L,Zs=new L,Js=new ke,aa=new ke,Fg=new We,Gl=new L,la=new L,Wl=new L,Sm=new ke,Vu=new ke,Tm=new ke,Ea=class extends Tt{constructor(e=new lo){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new os(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new Rr(i,3,0,!1)),Ks.setAttribute("uv",new Rr(i,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Fg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Zs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Xl(Gl.set(-.5,-.5,0),Zs,o,$s,r,s),Xl(la.set(.5,-.5,0),Zs,o,$s,r,s),Xl(Wl.set(.5,.5,0),Zs,o,$s,r,s),Sm.set(0,0),Vu.set(1,0),Tm.set(1,1);let a=e.ray.intersectTriangle(Gl,la,Wl,!1,oa);if(a===null&&(Xl(la.set(-.5,.5,0),Zs,o,$s,r,s),Vu.set(0,1),a=e.ray.intersectTriangle(Gl,Wl,la,!1,oa),a===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:Qi.getInterpolation(oa,Gl,la,Wl,Sm,Vu,Tm,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Am=new L,Em=new ct,wm=new ct,Zy=new L,Rm=new We,ql=new L,Gu=new Rn,Cm=new We,Wu=new ss,wa=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ql),this.boundingBox.expandByPoint(ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ql),this.boundingSphere.expandByPoint(ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gu.copy(this.boundingSphere),Gu.applyMatrix4(r),e.ray.intersectsSphere(Gu)!==!1&&(Cm.copy(r).invert(),Wu.copy(e.ray).applyMatrix4(Cm),!(this.boundingBox!==null&&Wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Em.fromBufferAttribute(r.attributes.skinIndex,e),wm.fromBufferAttribute(r.attributes.skinWeight,e),Am.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=wm.getComponent(s);if(o!==0){let a=Em.getComponent(s);Rm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Zy.copy(Am).applyMatrix4(Rm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},co=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ra=class extends Jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Im=new We,Jy=new We,Ca=class n{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new We;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Jy;Im.multiplyMatrices(a,t[s]),Im.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ra(t,e,e,Gn,Zn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new co),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Cr=class extends yt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new We,Pm=new We,Yl=[],Lm=new Vn,Qy=new We,ca=new $e,ha=new Rn,Ir=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Qy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),Lm.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),ha.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qs),Pm.multiplyMatrices(i,Qs),ca.matrixWorld=Pm,ca.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){let l=Yl[o];l.instanceId=s,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(r*this.count),r,this.count,Nc,Zn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xu=new L,e_=new L,t_=new Ye,Mi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xu.subVectors(i,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t_.getNormalMatrix(e),r=this.coplanarPoint(Xu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new Rn,n_=new ke(.5,.5),jl=new L,ho=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],y=s[12],v=s[13],_=s[14],E=s[15];if(r[0].setComponents(c-o,p-h,f-g,E-y).normalize(),r[1].setComponents(c+o,p+h,f+g,E+y).normalize(),r[2].setComponents(c+a,p+u,f+x,E+v).normalize(),r[3].setComponents(c-a,p-u,f-x,E-v).normalize(),i)r[4].setComponents(l,d,m,_).normalize(),r[5].setComponents(c-l,p-d,f-m,E-_).normalize();else if(r[4].setComponents(c-l,p-d,f-m,E-_).normalize(),t===ai)r[5].setComponents(c+l,p+d,f+m,E+_).normalize();else if(t===xa)r[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let t=n_.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(jl.x=r.normal.x>0?e.max.x:e.min.x,jl.y=r.normal.y>0?e.max.y:e.min.y,jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uo=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new L,hc=new L,Dm=new We,ua=new ss,Kl=new Rn,qu=new L,Um=new L,as=class extends Tt{constructor(e=new It,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)cc.fromBufferAttribute(t,r-1),hc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=cc.distanceTo(hc);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),Kl.radius+=s,e.ray.intersectsSphere(Kl)===!1)return;Dm.copy(r).invert(),ua.copy(e.ray).applyMatrix4(Dm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),y=h.getX(x+1),v=$l(this,e,ua,l,f,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=$l(this,e,ua,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=$l(this,e,ua,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=$l(this,e,ua,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Nm=new L,Fm=new L,Ia=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Nm.fromBufferAttribute(t,r),Fm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Nm.distanceTo(Fm);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pa=class extends as{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ei=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},km=new We,Ju=new ss,Zl=new Rn,Jl=new L,tr=class extends Tt{constructor(e=new It,t=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(r),Zl.radius+=s,e.ray.intersectsSphere(Zl)===!1)return;km.copy(r).invert(),Ju.copy(e.ray).applyMatrix4(km);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Jl.fromBufferAttribute(u,m),Om(Jl,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Jl.fromBufferAttribute(u,g),Om(Jl,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};La=class extends Jt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Da=class extends Jt{constructor(e,t,i=Lr,r,s,o,a=an,l=an,c,h=io,u=1){if(h!==io&&h!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ua=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fo=class n extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,x=[],m=i/2,f=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function y(){let _=new L,E=new L,A=0,I=(t-e)/i;for(let R=0;R<=s;R++){let b=[],S=R/s,D=S*(t-e)+e;for(let H=0;H<=r;H++){let X=H/r,j=X*l+a,J=Math.sin(j),Y=Math.cos(j);E.x=D*J,E.y=-S*i+m,E.z=D*Y,u.push(E.x,E.y,E.z),_.set(J,I,Y).normalize(),d.push(_.x,_.y,_.z),p.push(X,1-S),b.push(g++)}x.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){let S=x[b][R],D=x[b+1][R],H=x[b+1][R+1],X=x[b][R+1];(e>0||b!==0)&&(h.push(S,D,X),A+=3),(t>0||b!==s-1)&&(h.push(D,H,X),A+=3)}c.addGroup(f,A,0),f+=A}function v(_){let E=g,A=new ke,I=new L,R=0,b=_===!0?e:t,S=_===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let D=g;for(let H=0;H<=r;H++){let j=H/r*l+a,J=Math.cos(j),Y=Math.sin(j);I.x=b*Y,I.y=m*S,I.z=b*J,u.push(I.x,I.y,I.z),d.push(0,S,0),A.x=J*.5+.5,A.y=Y*.5*S+.5,p.push(A.x,A.y),g++}for(let H=0;H<r;H++){let X=E+H,j=D+H;_===!0?h.push(j,j+1,X):h.push(j+1,j,X),R+=3}c.addGroup(f,R,_===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nr=class n extends fo{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class n extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,_=new L,E=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],v),p(t[A+1],_),p(t[A+2],E),l(v,_,E,y)}function l(y,v,_,E){let A=E+1,I=[];for(let R=0;R<=A;R++){I[R]=[];let b=y.clone().lerp(_,R/A),S=v.clone().lerp(_,R/A),D=A-R;for(let H=0;H<=D;H++)H===0&&R===A?I[R][H]=b:I[R][H]=b.clone().lerp(S,H/D)}for(let R=0;R<A;R++)for(let b=0;b<2*(A-R)-1;b++){let S=Math.floor(b/2);b%2===0?(d(I[R][S+1]),d(I[R+1][S]),d(I[R][S])):(d(I[R][S+1]),d(I[R+1][S+1]),d(I[R+1][S]))}}function c(y){let v=new L;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new L;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,E=f(y)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],A=Math.max(v,_,E),I=Math.min(v,_,E);A>.9&&I<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new L,v=new L,_=new L,E=new L,A=new ke,I=new ke,R=new ke;for(let b=0,S=0;b<s.length;b+=9,S+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),A.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),E.copy(y).add(v).add(_).divideScalar(3);let D=m(E);x(A,S+0,y,D),x(I,S+2,v,D),x(R,S+4,_,D)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ui=class n extends po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Na=class n extends po{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fn=class n extends po{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pr=class n extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let y=f*d-o;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,_=y+c*(f+1),E=y+1+c*(f+1),A=y+1+c*f;p.push(v,_,A),p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$n=class n extends It{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/r,p=new L,g=new ke;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let f=s+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let f=0;f<i;f++){let y=f+m,v=y,_=y+i+1,E=y+i+2,A=y+1;a.push(v,_,A),a.push(_,E,A)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mo=class n extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let y=[],v=f/i,_=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let v=h[f][y+1],_=h[f][y],E=h[f+1][y],A=h[f+1][y+1];(f!==0||o>0)&&p.push(v,_,A),(f!==i-1||l<Math.PI)&&p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ir=class n extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,y=(r+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bt=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yd,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},uc=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends rr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jr,endingEnd:Jr}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qr:s=e,a=2*t-i;break;case ma:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qr:o=e,l=2*i-t;break;case ma:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)s[E]=f*o[h+E]+y*o[c+E]+v*o[l+E]+_*o[u+E];return s}},Fa=class extends rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},pc=class extends rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(t,this.TimeBufferType),this.values=Ql(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&i_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ec,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=is;sr=class extends Pn{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=ns;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;ka=class extends Pn{constructor(e,t,i,r){super(e,t,i,r)}};ka.prototype.ValueTypeName="color";wi=class extends Pn{constructor(e,t,i,r){super(e,t,i,r)}};wi.prototype.ValueTypeName="number";mc=class extends rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)qt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ri=class extends Pn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;or=class extends Pn{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ns;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends Pn{constructor(e,t,i,r){super(e,t,i,r)}};Ci.prototype.ValueTypeName="vector";ls=class{constructor(e="",t=-1,i=[],r=ph){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(o_(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Pn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=r_(l);l=Bm(l,1,h),c=Bm(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];kg(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}r.push(new wi(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";i(Ci,p+".position",d,"pos",r),i(Ri,p+".quaternion",d,"rot",r),i(Ci,p+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Si={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},gc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Og=new gc,Ii=class{constructor(e){this.manager=e!==void 0?e:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";Ji={},Qu=class extends Error{constructor(e,t){super(e),this.response=t}},go=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:i,onError:r});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:v,value:_})=>{if(v)f.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,I=h.length;A<I;A++){let R=h[A];R.onProgress&&R.onProgress(E)}f.enqueue(_),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Si.add(`file:${e}`,c);let h=Ji[e];delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},eo=new WeakMap,xc=class extends Ii{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=eo.get(o);u===void 0&&(u=[],eo.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=ro("img");function l(){h(),t&&t(this);let u=eo.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}eo.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Si.remove(`image:${e}`);let d=eo.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}eo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},Oa=class extends Ii{constructor(e){super(e)}load(e,t,i,r){let s=new Jt,o=new xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},cs=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ba=class extends cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new We,zm=new L,Hm=new L,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ed=class extends za{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=rs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ha=class extends cs{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vm=new We,da=new L,ju=new L,td=class extends za{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),i.position.copy(da),ju.copy(i.position),ju.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ju),i.updateMatrixWorld(),r.makeTranslation(-da.x,-da.y,-da.z),Vm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vm,i.coordinateSystem,i.reversedDepth)}},ar=class extends cs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hs=class extends ba{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends za{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ku=new WeakMap,Va=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Si.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(Ku.has(o)===!0)r&&r(Ku.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Ku.set(l,c),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_c=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)i[s+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(i,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let s=i,o=r;s!==o;++s)t[s]=t[r+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[i+o]}_slerp(e,t,i,r){qt.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,s){let o=this._workIndex*s;qt.multiplyQuaternionsFlat(e,o,e,t,e,i),qt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,i,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*r}}_lerpAdditive(e,t,i,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[i+o]*r}}},Td="\\[\\]\\.:\\/",a_=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",l_="[^"+Td.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",Ad),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],id=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(e){let t=f_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);p_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=id;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];vc=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Jr,endingEnd:Jr};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=_g,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Mg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case ph:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,s=this._loopCount,o=i===vg;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(i===fh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=Qr,r.endingEnd=Qr):(e?r.endingStart=this.zeroSlopeAtStart?Qr:Jr:r.endingStart=ma,t?r.endingEnd=this.zeroSlopeAtEnd?Qr:Jr:r.endingEnd=ma)}_scheduleFading(e,t,i){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=i,this}},m_=new Float32Array(1),Ga=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=r[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new _c(xt.create(i,p,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,s=i.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Fa(new Float32Array(2),new Float32Array(2),1,m_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let r=t||this._root,s=r.uuid,o=typeof e=="string"?ls.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=ph),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new vc(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let i=t||this._root,r=i.uuid,s=typeof e=="string"?ls.findByName(i,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,s=r[i];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function l0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function y_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function QM(n,e,t,i,r,s,o){let a=new Se(0),l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,E=g(v);E===null?f(a,l):E&&E.isColor&&(f(E,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Wa)?(h===void 0&&(h=new $e(new Mn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ms(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(gs)),h.material.toneMapped=rt.getTransfer(E.colorSpace)!==mt,(u!==E||d!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new $e(new Pr(2,2),new Cn({name:"BackgroundMaterial",uniforms:ms(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=rt.getTransfer(E.colorSpace)!==mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(mh,Sd(n)),i.buffers.color.setClear(mh.r,mh.g,mh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function eb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,D,H,X,j){let J=!1,Y=u(X,H,D);s!==Y&&(s=Y,c(s.object)),J=p(S,X,H,j),J&&g(S,X,H,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(S,D,H,X),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,H){let X=H.wireframe===!0,j=i[S.id];j===void 0&&(j={},i[S.id]=j);let J=j[D.id];J===void 0&&(J={},j[D.id]=J);let Y=J[X];return Y===void 0&&(Y=d(l()),J[X]=Y),Y}function d(S){let D=[],H=[],X=[];for(let j=0;j<t;j++)D[j]=0,H[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:X,object:S,attributes:{},index:null}}function p(S,D,H,X){let j=s.attributes,J=D.attributes,Y=0,oe=H.getAttributes();for(let q in oe)if(oe[q].location>=0){let ye=j[q],Ae=J[q];if(Ae===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor)),ye===void 0||ye.attribute!==Ae||Ae&&ye.data!==Ae.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function g(S,D,H,X){let j={},J=D.attributes,Y=0,oe=H.getAttributes();for(let q in oe)if(oe[q].location>=0){let ye=J[q];ye===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor));let Ae={};Ae.attribute=ye,ye&&ye.data&&(Ae.data=ye.data),j[q]=Ae,Y++}s.attributes=j,s.attributesNum=Y,s.index=X}function x(){let S=s.newAttributes;for(let D=0,H=S.length;D<H;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){let H=s.newAttributes,X=s.enabledAttributes,j=s.attributeDivisors;H[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),j[S]!==D&&(n.vertexAttribDivisor(S,D),j[S]=D)}function y(){let S=s.newAttributes,D=s.enabledAttributes;for(let H=0,X=D.length;H<X;H++)D[H]!==S[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function v(S,D,H,X,j,J,Y){Y===!0?n.vertexAttribIPointer(S,D,H,j,J):n.vertexAttribPointer(S,D,H,X,j,J)}function _(S,D,H,X){x();let j=X.attributes,J=H.getAttributes(),Y=D.defaultAttributeValues;for(let oe in J){let q=J[oe];if(q.location>=0){let fe=j[oe];if(fe===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let ye=fe.normalized,Ae=fe.itemSize,je=e.get(fe);if(je===void 0)continue;let ht=je.buffer,_t=je.type,U=je.bytesPerElement,P=_t===n.INT||_t===n.UNSIGNED_INT||fe.gpuType===Lc;if(fe.isInterleavedBufferAttribute){let F=fe.data,te=F.stride,Q=fe.offset;if(F.isInstancedInterleavedBuffer){for(let ie=0;ie<q.locationSize;ie++)f(q.location+ie,F.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<q.locationSize;ie++)m(q.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let ie=0;ie<q.locationSize;ie++)v(q.location+ie,Ae/q.locationSize,_t,ye,te*U,(Q+Ae/q.locationSize*ie)*U,P)}else{if(fe.isInstancedBufferAttribute){for(let F=0;F<q.locationSize;F++)f(q.location+F,fe.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let F=0;F<q.locationSize;F++)m(q.location+F);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let F=0;F<q.locationSize;F++)v(q.location+F,Ae/q.locationSize,_t,ye,Ae*U,Ae/q.locationSize*F*U,P)}}else if(Y!==void 0){let ye=Y[oe];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(q.location,ye);break;case 3:n.vertexAttrib3fv(q.location,ye);break;case 4:n.vertexAttrib4fv(q.location,ye);break;default:n.vertexAttrib1fv(q.location,ye)}}}}y()}function E(){R();for(let S in i){let D=i[S];for(let H in D){let X=D[H];for(let j in X)h(X[j].object),delete X[j];delete D[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let H in D){let X=D[H];for(let j in X)h(X[j].object),delete X[j];delete D[H]}delete i[S.id]}function I(S){for(let D in i){let H=i[D];if(H[S.id]===void 0)continue;let X=H[S.id];for(let j in X)h(X[j].object),delete X[j];delete H[S.id]}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function tb(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==Gn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===_o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==fi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Zn&&!R)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function ib(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,v=y*4,_=f.clippingState||null;l.value=_,_=h(g,d,v,p);for(let E=0;E!==v;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function rb(n){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=ds:a===Ic&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function ob(n){let e=[],t=[],i=[],r=n,s=n-To+1+Bg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-To?l=Bg[o-n+To-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,R=A>2?0:-1,b=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];y.set(b,x*g*A),v.set(d,m*g*A);let S=[A,A,A,A,A,A];_.set(S,f*g*A)}let E=new It;E.setAttribute("position",new yt(y,x)),E.setAttribute("uv",new yt(v,m)),E.setAttribute("faceIndex",new yt(_,f)),e.push(E),r>To&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Vg(n,e,t){let i=new Ai(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ab(n,e,t){let i=new Float32Array(_s),r=new L(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Gg(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Wg(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Vd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cc||l===Ic,h=l===ds||l===fs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yh(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new yh(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function cb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hb(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],A=y[v+1],I=y[v+2];d.push(E,A,A,I,I,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,A=v+1,I=v+2;d.push(E,A,A,I,I,E)}}else return;let m=new(bd(d)?Ma:va)(d,1);m.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ub(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function db(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fb(n,e,t){let i=new WeakMap,r=new ct;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*E*4*u),I=new ya(A,_,E,u);I.type=Zn,I.needsUpdate=!0;let R=v*4;for(let S=0;S<u;S++){let D=m[S],H=f[S],X=y[S],j=_*E*4*S;for(let J=0;J<D.count;J++){let Y=J*R;p===!0&&(r.fromBufferAttribute(D,J),A[j+Y+0]=r.x,A[j+Y+1]=r.y,A[j+Y+2]=r.z,A[j+Y+3]=0),g===!0&&(r.fromBufferAttribute(H,J),A[j+Y+4]=r.x,A[j+Y+5]=r.y,A[j+Y+6]=r.z,A[j+Y+7]=0),x===!0&&(r.fromBufferAttribute(X,J),A[j+Y+8]=r.x,A[j+Y+9]=r.y,A[j+Y+10]=r.z,A[j+Y+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new ke(_,E)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function pb(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}function Eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=qg[r];if(s===void 0&&(s=new Float32Array(r),qg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vh(n,e){let t=Yg[e];t===void 0&&(t=new Int32Array(e),Yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function _b(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;$g.set(i),n.uniformMatrix2fv(this.addr,!1,$g),tn(t,i)}}function vb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Kg.set(i),n.uniformMatrix3fv(this.addr,!1,Kg),tn(t,i)}}function Mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;jg.set(i),n.uniformMatrix4fv(this.addr,!1,jg),tn(t,i)}}function bb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Ib(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xg.compareFunction=_d,s=Xg):s=c0,t.setTexture2D(e||s,r)}function Pb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||u0,r)}function Lb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||d0,r)}function Db(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||h0,r)}function Ub(n){switch(n){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return yb;case 35674:return _b;case 35675:return vb;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return Sb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return wb;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}function Nb(n,e){n.uniform1fv(this.addr,e)}function Fb(n,e){let t=Eo(e,this.size,2);n.uniform2fv(this.addr,t)}function kb(n,e){let t=Eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ob(n,e){let t=Eo(e,this.size,4);n.uniform4fv(this.addr,t)}function Bb(n,e){let t=Eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zb(n,e){let t=Eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hb(n,e){let t=Eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vb(n,e){n.uniform1iv(this.addr,e)}function Gb(n,e){n.uniform2iv(this.addr,e)}function Wb(n,e){n.uniform3iv(this.addr,e)}function Xb(n,e){n.uniform4iv(this.addr,e)}function qb(n,e){n.uniform1uiv(this.addr,e)}function Yb(n,e){n.uniform2uiv(this.addr,e)}function jb(n,e){n.uniform3uiv(this.addr,e)}function Kb(n,e){n.uniform4uiv(this.addr,e)}function $b(n,e,t){let i=this.cache,r=e.length,s=vh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||c0,s[o])}function Zb(n,e,t){let i=this.cache,r=e.length,s=vh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||u0,s[o])}function Jb(n,e,t){let i=this.cache,r=e.length,s=vh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||d0,s[o])}function Qb(n,e,t){let i=this.cache,r=e.length,s=vh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||h0,s[o])}function e1(n){switch(n){case 5126:return Nb;case 35664:return Fb;case 35665:return kb;case 35666:return Ob;case 35674:return Bb;case 35675:return zb;case 35676:return Hb;case 5124:case 35670:return Vb;case 35667:case 35671:return Gb;case 35668:case 35672:return Wb;case 35669:case 35673:return Xb;case 5125:return qb;case 36294:return Yb;case 36295:return jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}function Zg(n,e){n.seq.push(e),n.map[e.id]=e}function t1(n,e,t){let i=n.name,r=i.length;for(Dd.lastIndex=0;;){let s=Dd.exec(i),o=Dd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Zg(t,c===void 0?new Ud(a,n,e):new Nd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Fd(a),Zg(t,u)),t=u}}}function Jg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function r1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function s1(n){rt._getMatrix(Qg,rt.workingColorSpace,n);let e=`mat3( ${Qg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case ga:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function e0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+r1(n.getShaderSource(e),a)}else return s}function o1(n,e){let t=s1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a1(n,e){let t;switch(e){case ug:t="Linear";break;case dg:t="Reinhard";break;case fg:t="Cineon";break;case pg:t="ACESFilmic";break;case gg:t="AgX";break;case xg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function l1(){rt.getLuminanceCoefficients(xh);let n=xh.x.toFixed(4),e=xh.y.toFixed(4),t=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function h1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $a(n){return n!==""}function t0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function n0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function kd(n){return n.replace(d1,p1)}function p1(n,e){let t=Je[e];if(t===void 0){let i=f1.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kd(t)}function i0(n){return n.replace(m1,g1)}function g1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function r0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function x1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function y1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function v1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ld:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function M1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function b1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=x1(t),c=y1(t),h=_1(t),u=v1(t),d=M1(t),p=c1(t),g=h1(s),x=r.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),f.length>0&&(f+=`
`)):(m=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?Je.tonemapping_pars_fragment:"",t.toneMapping!==ur?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=kd(o),o=t0(o,t),o=n0(o,t),a=kd(a),a=t0(a,t),a=n0(a,t),o=i0(o),a=i0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+o,_=y+f+a,E=Jg(r,r.VERTEX_SHADER,v),A=Jg(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(D){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(x)||"",X=r.getShaderInfoLog(E)||"",j=r.getShaderInfoLog(A)||"",J=H.trim(),Y=X.trim(),oe=j.trim(),q=!0,fe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,A);else{let ye=e0(r,E,"vertex"),Ae=e0(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+ye+`
`+Ae)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||oe==="")&&(fe=!1);fe&&(D.diagnostics={runnable:q,programLog:J,vertexShader:{log:Y,prefix:m},fragmentShader:{log:oe,prefix:f}})}r.deleteShader(E),r.deleteShader(A),R=new Ao(r,x),b=u1(r,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,n1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}function T1(n,e,t,i,r,s,o){let a=new _a,l=new Od,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,H,X){let j=H.fog,J=X.geometry,Y=b.isMeshStandardMaterial?H.environment:null,oe=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),q=oe&&oe.mapping===Wa?oe.image.height:null,fe=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ye=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ae=ye!==void 0?ye.length:0,je=0;J.morphAttributes.position!==void 0&&(je=1),J.morphAttributes.normal!==void 0&&(je=2),J.morphAttributes.color!==void 0&&(je=3);let ht,_t,U,P;if(fe){let dt=Li[fe];ht=dt.vertexShader,_t=dt.fragmentShader}else ht=b.vertexShader,_t=b.fragmentShader,l.update(b),U=l.getVertexShaderID(b),P=l.getFragmentShaderID(b);let F=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Q=X.isInstancedMesh===!0,ie=X.isBatchedMesh===!0,De=!!b.map,Ne=!!b.matcap,C=!!oe,ut=!!b.aoMap,ze=!!b.lightMap,Pe=!!b.bumpMap,ve=!!b.normalMap,Et=!!b.displacementMap,Ee=!!b.emissiveMap,Ze=!!b.metalnessMap,nn=!!b.roughnessMap,Ht=b.anisotropy>0,w=b.clearcoat>0,M=b.dispersion>0,V=b.iridescence>0,Z=b.sheen>0,re=b.transmission>0,$=Ht&&!!b.anisotropyMap,Ie=w&&!!b.clearcoatMap,ue=w&&!!b.clearcoatNormalMap,we=w&&!!b.clearcoatRoughnessMap,Re=V&&!!b.iridescenceMap,ce=V&&!!b.iridescenceThicknessMap,xe=Z&&!!b.sheenColorMap,Oe=Z&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,me=!!b.specularColorMap,Ke=!!b.specularIntensityMap,N=re&&!!b.transmissionMap,he=re&&!!b.thicknessMap,de=!!b.gradientMap,Me=!!b.alphaMap,ae=b.alphaTest>0,ne=!!b.alphaHash,Te=!!b.extensions,Xe=ur;b.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let bt={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:_t,defines:b.defines,customVertexShaderID:U,customFragmentShaderID:P,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ie,batchingColor:ie&&X._colorsTexture!==null,instancing:Q,instancingColor:Q&&X.instanceColor!==null,instancingMorph:Q&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ln,alphaToCoverage:!!b.alphaToCoverage,map:De,matcap:Ne,envMap:C,envMapMode:C&&oe.mapping,envMapCubeUVHeight:q,aoMap:ut,lightMap:ze,bumpMap:Pe,normalMap:ve,displacementMap:d&&Et,emissiveMap:Ee,normalMapObjectSpace:ve&&b.normalMapType===Tg,normalMapTangentSpace:ve&&b.normalMapType===yd,metalnessMap:Ze,roughnessMap:nn,anisotropy:Ht,anisotropyMap:$,clearcoat:w,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:we,dispersion:M,iridescence:V,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:Z,sheenColorMap:xe,sheenRoughnessMap:Oe,specularMap:Ce,specularColorMap:me,specularIntensityMap:Ke,transmission:re,transmissionMap:N,thicknessMap:he,gradientMap:de,opaque:b.transparent===!1&&b.blending===es&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:ae,alphaHash:ne,combine:b.combine,mapUv:De&&x(b.map.channel),aoMapUv:ut&&x(b.aoMap.channel),lightMapUv:ze&&x(b.lightMap.channel),bumpMapUv:Pe&&x(b.bumpMap.channel),normalMapUv:ve&&x(b.normalMap.channel),displacementMapUv:Et&&x(b.displacementMap.channel),emissiveMapUv:Ee&&x(b.emissiveMap.channel),metalnessMapUv:Ze&&x(b.metalnessMap.channel),roughnessMapUv:nn&&x(b.roughnessMap.channel),anisotropyMapUv:$&&x(b.anisotropyMap.channel),clearcoatMapUv:Ie&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:me&&x(b.specularColorMap.channel),specularIntensityMapUv:Ke&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:he&&x(b.thicknessMap.channel),alphaMapUv:Me&&x(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ve||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!J.attributes.uv&&(De||Me),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:X.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:De&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function f(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=g[b.type],D;if(S){let H=Li[S];D=Ng.clone(H.uniforms)}else D=b.uniforms;return D}function E(b,S){let D;for(let H=0,X=h.length;H<X;H++){let j=h[H];if(j.cacheKey===S){D=j,++D.usedTimes;break}}return D===void 0&&(D=new b1(n,S,b,s),h.push(D)),D}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:R}}function A1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function E1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function s0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function o0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,p,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||E1),i.length>1&&i.sort(d||s0),r.length>1&&r.sort(d||s0)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function w1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new o0,n.set(i,[o])):r>=s.length?(o=new o0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function R1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Se};break;case"SpotLight":t={position:new L,direction:new L,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function C1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function P1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L1(n){let e=new R1,t=C1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let r=new L,s=new We,o=new We;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,_=0,E=0,A=0,I=0;c.sort(P1);for(let b=0,S=c.length;b<S;b++){let D=c[b],H=D.color,X=D.intensity,j=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*X,u+=H.g*X,d+=H.b*X;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],X);I++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,q=t.get(D);q.shadowIntensity=oe.intensity,q.shadowBias=oe.bias,q.shadowNormalBias=oe.normalBias,q.shadowRadius=oe.radius,q.shadowMapSize=oe.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=D.shadow.matrix,y++}i.directional[p]=Y,p++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(H).multiplyScalar(X),Y.distance=j,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[x]=Y;let oe=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,oe.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=oe.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=oe.intensity,q.shadowBias=oe.bias,q.shadowNormalBias=oe.normalBias,q.shadowRadius=oe.radius,q.shadowMapSize=oe.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=J,_++}x++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(H).multiplyScalar(X),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=Y,m++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let oe=D.shadow,q=t.get(D);q.shadowIntensity=oe.intensity,q.shadowBias=oe.bias,q.shadowNormalBias=oe.normalBias,q.shadowRadius=oe.radius,q.shadowMapSize=oe.mapSize,q.shadowCameraNear=oe.camera.near,q.shadowCameraFar=oe.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(X),Y.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[f]=Y,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=I,i.version=I1++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function a0(n){let e=new L1(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function D1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new a0(n),e.set(r,[a])):s>=o.length?(a=new a0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function F1(n,e,t){let i=new ho,r=new ke,s=new ke,o=new ct,a=new uc({depthPacking:Sg}),l=new dc,c={},h=t.maxTextureSize,u={[ci]:cn,[cn]:ci,[Qt]:Qt},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let f=this.type;this.render=function(A,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(cr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=f!==Pi&&this.type===Pi,j=f===Pi&&this.type!==Pi;for(let J=0,Y=A.length;J<Y;J++){let oe=A[J],q=oe.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let fe=q.getFrameExtents();if(r.multiply(fe),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,q.mapSize.y=s.y)),q.map===null||X===!0||j===!0){let Ae=this.type!==Pi?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new Ai(r.x,r.y,Ae),q.map.texture.name=oe.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ye=q.getViewportCount();for(let Ae=0;Ae<ye;Ae++){let je=q.getViewport(Ae);o.set(s.x*je.x,s.y*je.y,s.x*je.z,s.y*je.w),H.viewport(o),q.updateMatrices(oe,Ae),i=q.getFrustum(),_(I,R,q.camera,oe,this.type)}q.isPointLightShadow!==!0&&this.type===Pi&&y(q,R),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,D)};function y(A,I){let R=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ai(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,R,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,R,p,x,null)}function v(A,I,R,b){let S=null,D=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let H=S.uuid,X=I.uuid,j=c[H];j===void 0&&(j={},c[H]=j);let J=j[X];J===void 0&&(J=S.clone(),j[X]=J,I.addEventListener("dispose",E)),S=J}if(S.visible=I.visible,S.wireframe=I.wireframe,b===Pi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=R}return S}function _(A,I,R,b,S){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let X=e.update(A),j=A.material;if(Array.isArray(j)){let J=X.groups;for(let Y=0,oe=J.length;Y<oe;Y++){let q=J[Y],fe=j[q.materialIndex];if(fe&&fe.visible){let ye=v(A,fe,b,S);A.onBeforeShadow(n,A,I,R,X,ye,q),n.renderBufferDirect(R,null,X,ye,A,q),A.onAfterShadow(n,A,I,R,X,ye,q)}}}else if(j.visible){let J=v(A,j,b,S);A.onBeforeShadow(n,A,I,R,X,J,null),n.renderBufferDirect(R,null,X,J,A,null),A.onAfterShadow(n,A,I,R,X,J,null)}}let H=A.children;for(let X=0,j=H.length;X<j;X++)_(H[X],I,R,b,S)}function E(A){A.target.removeEventListener("dispose",E);for(let R in c){let b=c[R],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function O1(n,e){function t(){let N=!1,he=new ct,de=null,Me=new ct(0,0,0,0);return{setMask:function(ae){de!==ae&&!N&&(n.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){N=ae},setClear:function(ae,ne,Te,Xe,bt){bt===!0&&(ae*=Xe,ne*=Xe,Te*=Xe),he.set(ae,ne,Te,Xe),Me.equals(he)===!1&&(n.clearColor(ae,ne,Te,Xe),Me.copy(he))},reset:function(){N=!1,de=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,de=null,Me=null,ae=null;return{setReversed:function(ne){if(he!==ne){let Te=e.get("EXT_clip_control");ne?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let Xe=ae;ae=null,this.setClear(Xe)}},getReversed:function(){return he},setTest:function(ne){ne?F(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(ne){de!==ne&&!N&&(n.depthMask(ne),de=ne)},setFunc:function(ne){if(he&&(ne=k1[ne]),Me!==ne){switch(ne){case bc:n.depthFunc(n.NEVER);break;case Sc:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Ec:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ne}},setLocked:function(ne){N=ne},setClear:function(ne){ae!==ne&&(he&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){N=!1,de=null,Me=null,ae=null,he=!1}}}function r(){let N=!1,he=null,de=null,Me=null,ae=null,ne=null,Te=null,Xe=null,bt=null;return{setTest:function(dt){N||(dt?F(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(dt){he!==dt&&!N&&(n.stencilMask(dt),he=dt)},setFunc:function(dt,Gi,xi){(de!==dt||Me!==Gi||ae!==xi)&&(n.stencilFunc(dt,Gi,xi),de=dt,Me=Gi,ae=xi)},setOp:function(dt,Gi,xi){(ne!==dt||Te!==Gi||Xe!==xi)&&(n.stencilOp(dt,Gi,xi),ne=dt,Te=Gi,Xe=xi)},setLocked:function(dt){N=dt},setClear:function(dt){bt!==dt&&(n.clearStencil(dt),bt=dt)},reset:function(){N=!1,he=null,de=null,Me=null,ae=null,ne=null,Te=null,Xe=null,bt=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,E=null,A=null,I=new Se(0,0,0),R=0,b=!1,S=null,D=null,H=null,X=null,j=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=oe>=1):q.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=oe>=2);let fe=null,ye={},Ae=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),ht=new ct().fromArray(Ae),_t=new ct().fromArray(je);function U(N,he,de,Me){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(N,ne),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<de;Te++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(he+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let P={};P[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),P[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),P[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(ts),Pe(!1),ve(rd),F(n.CULL_FACE),ut(cr);function F(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function te(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Q(N,he){return u[N]!==he?(n.bindFramebuffer(N,he),u[N]=he,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function ie(N,he){let de=p,Me=!1;if(N){de=d.get(he),de===void 0&&(de=[],d.set(he,de));let ae=N.textures;if(de.length!==ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Te=ae.length;ne<Te;ne++)de[ne]=n.COLOR_ATTACHMENT0+ne;de.length=ae.length,Me=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Me=!0);Me&&n.drawBuffers(de)}function De(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ne={[Er]:n.FUNC_ADD,[qm]:n.FUNC_SUBTRACT,[Ym]:n.FUNC_REVERSE_SUBTRACT};Ne[jm]=n.MIN,Ne[Km]=n.MAX;let C={[$m]:n.ZERO,[Zm]:n.ONE,[Jm]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[rg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Qm]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[sg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[ag]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(N,he,de,Me,ae,ne,Te,Xe,bt,dt){if(N===cr){x===!0&&(te(n.BLEND),x=!1);return}if(x===!1&&(F(n.BLEND),x=!0),N!==Xm){if(N!==m||dt!==b){if((f!==Er||_!==Er)&&(n.blendEquation(n.FUNC_ADD),f=Er,_=Er),dt)switch(N){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case od:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,E=null,A=null,I.set(0,0,0),R=0,m=N,b=dt}return}ae=ae||he,ne=ne||de,Te=Te||Me,(he!==f||ae!==_)&&(n.blendEquationSeparate(Ne[he],Ne[ae]),f=he,_=ae),(de!==y||Me!==v||ne!==E||Te!==A)&&(n.blendFuncSeparate(C[de],C[Me],C[ne],C[Te]),y=de,v=Me,E=ne,A=Te),(Xe.equals(I)===!1||bt!==R)&&(n.blendColor(Xe.r,Xe.g,Xe.b,bt),I.copy(Xe),R=bt),m=N,b=!1}function ze(N,he){N.side===Qt?te(n.CULL_FACE):F(n.CULL_FACE);let de=N.side===cn;he&&(de=!de),Pe(de),N.blending===es&&N.transparent===!1?ut(cr):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function ve(N){N!==Gm?(F(n.CULL_FACE),N!==D&&(N===rd?n.cullFace(n.BACK):N===Wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),D=N}function Et(N){N!==H&&(Y&&n.lineWidth(N),H=N)}function Ee(N,he,de){N?(F(n.POLYGON_OFFSET_FILL),(X!==he||j!==de)&&(n.polygonOffset(he,de),X=he,j=de)):te(n.POLYGON_OFFSET_FILL)}function Ze(N){N?F(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function nn(N){N===void 0&&(N=n.TEXTURE0+J-1),fe!==N&&(n.activeTexture(N),fe=N)}function Ht(N,he,de){de===void 0&&(fe===null?de=n.TEXTURE0+J-1:de=fe);let Me=ye[de];Me===void 0&&(Me={type:void 0,texture:void 0},ye[de]=Me),(Me.type!==N||Me.texture!==he)&&(fe!==de&&(n.activeTexture(de),fe=de),n.bindTexture(N,he||P[N]),Me.type=N,Me.texture=he)}function w(){let N=ye[fe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(N){ht.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ht.copy(N))}function Oe(N){_t.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function Ce(N,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let Me=de.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(he,N.name),de.set(N,Me))}function me(N,he){let Me=c.get(he).get(N);l.get(he)!==Me&&(n.uniformBlockBinding(he,Me,N.__bindingPointIndex),l.set(he,Me))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},fe=null,ye={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,E=null,A=null,I=new Se(0,0,0),R=0,b=!1,S=null,D=null,H=null,X=null,j=null,ht.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:F,disable:te,bindFramebuffer:Q,drawBuffers:ie,useProgram:De,setBlending:ut,setMaterial:ze,setFlipSided:Pe,setCullFace:ve,setLineWidth:Et,setPolygonOffset:Ee,setScissorTest:Ze,activeTexture:nn,bindTexture:Ht,unbindTexture:w,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:we,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Ie,scissor:xe,viewport:Oe,reset:Ke}}function B1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):ro("canvas")}function x(w,M,V){let Z=1,re=Ht(w);if((re.width>V||re.height>V)&&(Z=V/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let $=Math.floor(Z*re.width),Ie=Math.floor(Z*re.height);u===void 0&&(u=g($,Ie));let ue=M?g($,Ie):u;return ue.width=$,ue.height=Ie,ue.getContext("2d").drawImage(w,0,0,$,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Ie+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(w,M,V,Z,re=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=M;if(M===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),M===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let Ie=re?ga:rt.getTransfer(Z);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=Ie===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(w,M){let V;return w?M===null||M===Lr||M===vo?V=n.DEPTH24_STENCIL8:M===Zn?V=n.DEPTH32F_STENCIL8:M===yo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Lr||M===vo?V=n.DEPTH_COMPONENT24:M===Zn?V=n.DEPTH_COMPONENT32F:M===yo&&(V=n.DEPTH_COMPONENT16),V}function E(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==an&&w.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){let M=w.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&h.delete(M)}function I(w){let M=w.target;M.removeEventListener("dispose",I),S(M)}function R(w){let M=i.get(w);if(M.__webglInit===void 0)return;let V=w.source,Z=d.get(V);if(Z){let re=Z[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(w),Object.keys(Z).length===0&&d.delete(V)}i.remove(w)}function b(w){let M=i.get(w);n.deleteTexture(M.__webglTexture);let V=w.source,Z=d.get(V);delete Z[M.__cacheKey],o.memory.textures--}function S(w){let M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let re=0;re<M.__webglFramebuffer[Z].length;re++)n.deleteFramebuffer(M.__webglFramebuffer[Z][re]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=w.textures;for(let Z=0,re=V.length;Z<re;Z++){let $=i.get(V[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(w)}let D=0;function H(){D=0}function X(){let w=D;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),D+=1,w}function j(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function J(w,M){let V=i.get(w);if(w.isVideoTexture&&Ze(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(V,w,M);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function Y(w,M){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){P(V,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function oe(w,M){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){P(V,w,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function q(w,M){let V=i.get(w);if(w.version>0&&V.__version!==w.version){F(V,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let fe={[wr]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},ye={[an]:n.NEAREST,[Pc]:n.NEAREST_MIPMAP_NEAREST,[ps]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[xo]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},Ae={[Ag]:n.NEVER,[Pg]:n.ALWAYS,[Eg]:n.LESS,[_d]:n.LEQUAL,[wg]:n.EQUAL,[Ig]:n.GEQUAL,[Rg]:n.GREATER,[Cg]:n.NOTEQUAL};function je(w,M){if(M.type===Zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===xo||M.magFilter===ps||M.magFilter===di||M.minFilter===_n||M.minFilter===xo||M.minFilter===ps||M.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,fe[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,fe[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,fe[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ye[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==ps&&M.minFilter!==di||M.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ht(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let Z=M.source,re=d.get(Z);re===void 0&&(re={},d.set(Z,re));let $=j(M);if($!==w.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[$].usedTimes++;let Ie=re[w.__cacheKey];Ie!==void 0&&(re[w.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(M)),w.__cacheKey=$,w.__webglTexture=re[$].texture}return V}function _t(w,M,V){return Math.floor(Math.floor(w/V)/M)}function U(w,M,V,Z){let $=w.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,Z,M.data);else{$.sort((ce,xe)=>ce.start-xe.start);let Ie=0;for(let ce=1;ce<$.length;ce++){let xe=$[Ie],Oe=$[ce],Ce=xe.start+xe.count,me=_t(Oe.start,M.width,4),Ke=_t(xe.start,M.width,4);Oe.start<=Ce+1&&me===Ke&&_t(Oe.start+Oe.count-1,M.width,4)===me?xe.count=Math.max(xe.count,Oe.start+Oe.count-xe.start):(++Ie,$[Ie]=Oe)}$.length=Ie+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ce=0,xe=$.length;ce<xe;ce++){let Oe=$[ce],Ce=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),Ke=Ce%M.width,N=Math.floor(Ce/M.width),he=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ke,N,he,de,V,Z,M.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function P(w,M,V){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let re=ht(w,M),$=M.source;t.bindTexture(Z,w.__webglTexture,n.TEXTURE0+V);let Ie=i.get($);if($.version!==Ie.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let ue=rt.getPrimaries(rt.workingColorSpace),we=M.colorSpace===dr?null:rt.getPrimaries(M.colorSpace),Re=M.colorSpace===dr||ue===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=x(M.image,!1,r.maxTextureSize);ce=nn(M,ce);let xe=s.convert(M.format,M.colorSpace),Oe=s.convert(M.type),Ce=v(M.internalFormat,xe,Oe,M.colorSpace,M.isVideoTexture);je(Z,M);let me,Ke=M.mipmaps,N=M.isVideoTexture!==!0,he=Ie.__version===void 0||re===!0,de=$.dataReady,Me=E(M,ce);if(M.isDepthTexture)Ce=_(M.format===Mo,M.type),he&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ce,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ce.width,ce.height,0,xe,Oe,null));else if(M.isDataTexture)if(Ke.length>0){N&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ke[0].width,Ke[0].height);for(let ae=0,ne=Ke.length;ae<ne;ae++)me=Ke[ae],N?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me.width,me.height,xe,Oe,me.data):t.texImage2D(n.TEXTURE_2D,ae,Ce,me.width,me.height,0,xe,Oe,me.data);M.generateMipmaps=!1}else N?(he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,ce.width,ce.height),de&&U(M,ce,xe,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ce,ce.width,ce.height,0,xe,Oe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,Ke[0].width,Ke[0].height,ce.depth);for(let ae=0,ne=Ke.length;ae<ne;ae++)if(me=Ke[ae],M.format!==Gn)if(xe!==null)if(N){if(de)if(M.layerUpdates.size>0){let Te=Ed(me.width,me.height,M.format,M.type);for(let Xe of M.layerUpdates){let bt=me.data.subarray(Xe*Te/me.data.BYTES_PER_ELEMENT,(Xe+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Xe,me.width,me.height,1,xe,bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,xe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ce,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,xe,Oe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ce,me.width,me.height,ce.depth,0,xe,Oe,me.data)}else{N&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ke[0].width,Ke[0].height);for(let ae=0,ne=Ke.length;ae<ne;ae++)me=Ke[ae],M.format!==Gn?xe!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me.width,me.height,xe,Oe,me.data):t.texImage2D(n.TEXTURE_2D,ae,Ce,me.width,me.height,0,xe,Oe,me.data)}else if(M.isDataArrayTexture)if(N){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,ce.width,ce.height,ce.depth),de)if(M.layerUpdates.size>0){let ae=Ed(ce.width,ce.height,M.format,M.type);for(let ne of M.layerUpdates){let Te=ce.data.subarray(ne*ae/ce.data.BYTES_PER_ELEMENT,(ne+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,xe,Oe,Te)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Oe,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ce.width,ce.height,ce.depth,0,xe,Oe,ce.data);else if(M.isData3DTexture)N?(he&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Oe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ce.width,ce.height,ce.depth,0,xe,Oe,ce.data);else if(M.isFramebufferTexture){if(he)if(N)t.texStorage2D(n.TEXTURE_2D,Me,Ce,ce.width,ce.height);else{let ae=ce.width,ne=ce.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ce,ae,ne,0,xe,Oe,null),ae>>=1,ne>>=1}}else if(Ke.length>0){if(N&&he){let ae=Ht(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height)}for(let ae=0,ne=Ke.length;ae<ne;ae++)me=Ke[ae],N?de&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,xe,Oe,me):t.texImage2D(n.TEXTURE_2D,ae,Ce,xe,Oe,me);M.generateMipmaps=!1}else if(N){if(he){let ae=Ht(ce);t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Oe,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ce,xe,Oe,ce);m(M)&&f(Z),Ie.__version=$.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function F(w,M,V){if(M.image.length!==6)return;let Z=ht(w,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+V);let $=i.get(re);if(re.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);let Ie=rt.getPrimaries(rt.workingColorSpace),ue=M.colorSpace===dr?null:rt.getPrimaries(M.colorSpace),we=M.colorSpace===dr||Ie===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!Re&&!ce?xe[ne]=x(M.image[ne],!0,r.maxCubemapSize):xe[ne]=ce?M.image[ne].image:M.image[ne],xe[ne]=nn(M,xe[ne]);let Oe=xe[0],Ce=s.convert(M.format,M.colorSpace),me=s.convert(M.type),Ke=v(M.internalFormat,Ce,me,M.colorSpace),N=M.isVideoTexture!==!0,he=$.__version===void 0||Z===!0,de=re.dataReady,Me=E(M,Oe);je(n.TEXTURE_CUBE_MAP,M);let ae;if(Re){N&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ke,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){ae=xe[ne].mipmaps;for(let Te=0;Te<ae.length;Te++){let Xe=ae[Te];M.format!==Gn?Ce!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Xe.width,Xe.height,Ce,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Ke,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Xe.width,Xe.height,Ce,me,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Ke,Xe.width,Xe.height,0,Ce,me,Xe.data)}}}else{if(ae=M.mipmaps,N&&he){ae.length>0&&Me++;let ne=Ht(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ke,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Ce,me,xe[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,xe[ne].width,xe[ne].height,0,Ce,me,xe[ne].data);for(let Te=0;Te<ae.length;Te++){let bt=ae[Te].image[ne].image;N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,bt.width,bt.height,Ce,me,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Ke,bt.width,bt.height,0,Ce,me,bt.data)}}else{N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,me,xe[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ke,Ce,me,xe[ne]);for(let Te=0;Te<ae.length;Te++){let Xe=ae[Te];N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,Ce,me,Xe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Ke,Ce,me,Xe.image[ne])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),$.__version=re.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function te(w,M,V,Z,re,$){let Ie=s.convert(V.format,V.colorSpace),ue=s.convert(V.type),we=v(V.internalFormat,Ie,ue,V.colorSpace),Re=i.get(M),ce=i.get(V);if(ce.__renderTarget=M,!Re.__hasExternalTextures){let xe=Math.max(1,M.width>>$),Oe=Math.max(1,M.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,we,xe,Oe,M.depth,0,Ie,ue,null):t.texImage2D(re,$,we,xe,Oe,0,Ie,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,re,ce.__webglTexture,0,Et(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,re,ce.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(w,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){let Z=M.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,$=_(M.stencilBuffer,re),Ie=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Et(M);Ee(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,w)}else{let Z=M.textures;for(let re=0;re<Z.length;re++){let $=Z[re],Ie=s.convert($.format,$.colorSpace),ue=s.convert($.type),we=v($.internalFormat,Ie,ue,$.colorSpace),Re=Et(M);V&&Ee(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,we,M.width,M.height):Ee(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,we,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,we,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let re=Z.__webglTexture,$=Et(M);if(M.depthTexture.format===io)Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(M.depthTexture.format===Mo)Ee(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function De(w){let M=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=Z}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=w.texture.mipmaps;Z&&Z.length>0?ie(M.__webglFramebuffer[0],w):ie(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),Q(M.__webglDepthbuffer[Z],w,!1);else{let re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{let Z=w.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Q(M.__webglDepthbuffer,w,!1);else{let re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(w,M,V){let Z=i.get(w);M!==void 0&&te(Z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&De(w)}function C(w){let M=w.texture,V=i.get(w),Z=i.get(M);w.addEventListener("dispose",I);let re=w.textures,$=w.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let we=0;we<M.mipmaps.length;we++)V.__webglFramebuffer[ue][we]=n.createFramebuffer()}else V.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)V.__webglFramebuffer[ue]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ue=0,we=re.length;ue<we;ue++){let Re=i.get(re[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ee(w)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<re.length;ue++){let we=re[ue];V.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);let Re=s.convert(we.format,we.colorSpace),ce=s.convert(we.type),xe=v(we.internalFormat,Re,ce,we.colorSpace,w.isXRRenderTarget===!0),Oe=Et(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),je(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)te(V.__webglFramebuffer[ue][we],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we);else te(V.__webglFramebuffer[ue],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,we=re.length;ue<we;ue++){let Re=re[ue],ce=i.get(Re),xe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),je(xe,Re),te(V.__webglFramebuffer,w,Re,n.COLOR_ATTACHMENT0+ue,xe,0),m(Re)&&f(xe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),je(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)te(V.__webglFramebuffer[we],w,M,n.COLOR_ATTACHMENT0,ue,we);else te(V.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,ue,0);m(M)&&f(ue),t.unbindTexture()}w.depthBuffer&&De(w)}function ut(w){let M=w.textures;for(let V=0,Z=M.length;V<Z;V++){let re=M[V];if(m(re)){let $=y(w),Ie=i.get(re).__webglTexture;t.bindTexture($,Ie),f($),t.unbindTexture()}}}let ze=[],Pe=[];function ve(w){if(w.samples>0){if(Ee(w)===!1){let M=w.textures,V=w.width,Z=w.height,re=n.COLOR_BUFFER_BIT,$=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(w),ue=M.length>1;if(ue)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let we=w.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=i.get(M[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,re,n.NEAREST),l===!0&&(ze.length=0,Pe.length=0,ze.push(n.COLOR_ATTACHMENT0+Re),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ze.push($),Pe.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=i.get(M[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Et(w){return Math.min(r.maxSamples,w.samples)}function Ee(w){let M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ze(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function nn(w,M){let V=w.colorSpace,Z=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==ln&&V!==dr&&(rt.getTransfer(V)===mt?(Z!==Gn||re!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ht(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=oe,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ee}function z1(n,e){function t(i,r=dr){let s,o=rt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===ud)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===Lr)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===_o)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===Gn)return n.RGBA;if(i===io)return n.DEPTH_COMPONENT;if(i===Mo)return n.DEPTH_STENCIL;if(i===Nc)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===gd)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===ja)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===zc||i===Hc||i===Vc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gc||i===Wc)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===jc||i===Kc||i===$c||i===Zc||i===Jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===rh||i===sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===ah||i===lh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oh)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===hh||i===uh||i===dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ch)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function W1(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Sd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,xs.copy(_),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(xs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let E=v.program;i.updateUBOMapping(y,E);let A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),E=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=r[y.id],_=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,I=_.length;A<I;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,S=R.length;b<S;b++){let D=R[b];if(p(D,A,b,E)===!0){let H=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],j=0;for(let J=0;J<X.length;J++){let Y=X[J],oe=x(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,H+j,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,j),j+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,_,E){let A=y.value,I=v+"_"+_;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let R=E[I];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[I]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,E=16;for(let I=0,R=v.length;I<R;I++){let b=Array.isArray(v[I])?v[I]:[v[I]];for(let S=0,D=b.length;S<D;S++){let H=b[S],X=Array.isArray(H.value)?H.value:[H.value];for(let j=0,J=X.length;j<J;j++){let Y=X[j],oe=x(Y),q=_%E,fe=q%oe.boundary,ye=q+fe;_+=fe,ye!==0&&E-ye<oe.storage&&(_+=E-ye),H.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=oe.storage}}}let A=_%E;return A>0&&(_+=E-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var __,v_,M_,b_,S_,T_,A_,E_,w_,R_,C_,I_,P_,L_,D_,U_,N_,F_,k_,O_,B_,z_,H_,V_,G_,W_,X_,q_,Y_,j_,K_,$_,Z_,J_,Q_,ev,tv,nv,iv,rv,sv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,yv,_v,vv,Mv,bv,Sv,Tv,Av,Ev,wv,Rv,Cv,Iv,Pv,Lv,Dv,Uv,Nv,Fv,kv,Ov,Bv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,jv,Kv,$v,Zv,Jv,Qv,eM,tM,nM,iM,rM,sM,oM,aM,lM,cM,hM,uM,dM,fM,pM,mM,gM,xM,yM,_M,vM,MM,bM,SM,TM,AM,EM,wM,RM,CM,IM,PM,LM,DM,UM,NM,FM,kM,OM,BM,zM,HM,VM,GM,WM,XM,qM,YM,jM,KM,$M,ZM,Je,pe,Li,mh,gs,JM,To,Bg,_s,Rd,zg,Cd,Id,Pd,Ld,ys,So,Hg,sb,yh,c0,Xg,h0,u0,d0,qg,Yg,jg,Kg,$g,Ud,Nd,Fd,Dd,Ao,n1,i1,Qg,xh,d1,f1,m1,S1,Od,Bd,I1,U1,N1,k1,H1,V1,zd,Hd,xs,G1,_h,Di=Ge(()=>{se();wd();wd();__=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,M_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,L_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,V_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,G_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,uv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,oM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_M=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,AM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,EM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,DM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,BM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,GM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,YM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$M=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ZM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:M_,alphamap_pars_fragment:b_,alphatest_fragment:S_,alphatest_pars_fragment:T_,aomap_fragment:A_,aomap_pars_fragment:E_,batching_pars_vertex:w_,batching_vertex:R_,begin_vertex:C_,beginnormal_vertex:I_,bsdfs:P_,iridescence_fragment:L_,bumpmap_pars_fragment:D_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:F_,clipping_planes_vertex:k_,color_fragment:O_,color_pars_fragment:B_,color_pars_vertex:z_,color_vertex:H_,common:V_,cube_uv_reflection_fragment:G_,defaultnormal_vertex:W_,displacementmap_pars_vertex:X_,displacementmap_vertex:q_,emissivemap_fragment:Y_,emissivemap_pars_fragment:j_,colorspace_fragment:K_,colorspace_pars_fragment:$_,envmap_fragment:Z_,envmap_common_pars_fragment:J_,envmap_pars_fragment:Q_,envmap_pars_vertex:ev,envmap_physical_pars_fragment:uv,envmap_vertex:tv,fog_vertex:nv,fog_pars_vertex:iv,fog_fragment:rv,fog_pars_fragment:sv,gradientmap_pars_fragment:ov,lightmap_pars_fragment:av,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:dv,lights_toon_pars_fragment:fv,lights_phong_fragment:pv,lights_phong_pars_fragment:mv,lights_physical_fragment:gv,lights_physical_pars_fragment:xv,lights_fragment_begin:yv,lights_fragment_maps:_v,lights_fragment_end:vv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Tv,map_fragment:Av,map_pars_fragment:Ev,map_particle_fragment:wv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Pv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:Fv,normal_fragment_maps:kv,normal_pars_fragment:Ov,normal_pars_vertex:Bv,normal_vertex:zv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:jv,project_vertex:Kv,dithering_fragment:$v,dithering_pars_fragment:Zv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:eM,shadowmap_pars_vertex:tM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:rM,skinning_pars_vertex:sM,skinning_vertex:oM,skinnormal_vertex:aM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:hM,tonemapping_pars_fragment:uM,transmission_fragment:dM,transmission_pars_fragment:fM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:xM,background_vert:yM,background_frag:_M,backgroundCube_vert:vM,backgroundCube_frag:MM,cube_vert:bM,cube_frag:SM,depth_vert:TM,depth_frag:AM,distanceRGBA_vert:EM,distanceRGBA_frag:wM,equirect_vert:RM,equirect_frag:CM,linedashed_vert:IM,linedashed_frag:PM,meshbasic_vert:LM,meshbasic_frag:DM,meshlambert_vert:UM,meshlambert_frag:NM,meshmatcap_vert:FM,meshmatcap_frag:kM,meshnormal_vert:OM,meshnormal_frag:BM,meshphong_vert:zM,meshphong_frag:HM,meshphysical_vert:VM,meshphysical_frag:GM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:qM,points_frag:YM,shadow_vert:jM,shadow_frag:KM,sprite_vert:$M,sprite_frag:ZM},pe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Li={basic:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:pn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:pn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:pn([pe.points,pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:pn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:pn([pe.common,pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:pn([pe.sprite,pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:pn([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:pn([pe.lights,pe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Li.physical={uniforms:pn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};mh={r:0,b:0,g:0},gs=new hi,JM=new We;To=4,Bg=[.125,.215,.35,.446,.526,.582],_s=20,Rd=new hs,zg=new Se,Cd=null,Id=0,Pd=0,Ld=!1,ys=(1+Math.sqrt(5))/2,So=1/ys,Hg=[new L(-ys,So,0),new L(ys,So,0),new L(-So,0,ys),new L(So,0,ys),new L(0,ys,-So),new L(0,ys,So),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sb=new L,yh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=sb}=s;Cd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cd,Id,Pd),this._renderer.xr.enabled=Ld,e.scissorTest=!1,gh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:_o,format:Gn,colorSpace:ln,depthBuffer:!1},r=Vg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vg(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ob(s)),this._blurMaterial=ab(s,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Rd)}_sceneToCubeUV(e,t,i,r,s){let l=new Xt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(zg),u.toneMapping=ur,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new $e(new Mn,x),f=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(zg),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let E=this._cubeSize;gh(r,_*E,v>2?E:0,E,E),u.setRenderTarget(r),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ds||e.mapping===fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;gh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Rd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hg[(r-s-1)%Hg.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_s-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):_s;m>_s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let f=[],y=0;for(let I=0;I<_s;++I){let R=I/x,b=Math.exp(-R*R/2);f.push(b),I===0?y+=b:I<m&&(y+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let _=this._sizeLods[r],E=3*_*(r>v-To?r-v+To:0),A=4*(this._cubeSize-_);gh(t,E,A,3*_,2*_),l.setRenderTarget(t),l.render(u,Rd)}};c0=new Jt,Xg=new Da(1,1),h0=new ya,u0=new oc,d0=new Sa,qg=[],Yg=[],jg=new Float32Array(16),Kg=new Float32Array(9),$g=new Float32Array(4);Ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ub(t.type)}},Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;Ao=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);t1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};n1=37297,i1=0;Qg=new Ye;xh=new L;d1=/^[ \t]*#include +<([\w\d./]+)>/gm;f1=new Map;m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;S1=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bd(e),t.set(e,i)),i}},Bd=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};I1=0;U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;k1={[bc]:Sc,[Tc]:wc,[Ac]:Rc,[ts]:Ec,[Sc]:bc,[wc]:Tc,[Rc]:Ac,[Ec]:ts};H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Cn({vertexShader:H1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends Ti{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new zd,f={},y=t.getContextAttributes(),v=null,_=null,E=[],A=[],I=new ke,R=null,b=new Xt;b.viewport=new ct;let S=new Xt;S.viewport=new ct;let D=[b,S],H=new yc,X=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let F=E[P];return F===void 0&&(F=new ao,E[P]=F),F.getTargetRaySpace()},this.getControllerGrip=function(P){let F=E[P];return F===void 0&&(F=new ao,E[P]=F),F.getGripSpace()},this.getHand=function(P){let F=E[P];return F===void 0&&(F=new ao,E[P]=F),F.getHandSpace()};function J(P){let F=A.indexOf(P.inputSource);if(F===-1)return;let te=E[F];te!==void 0&&(te.update(P.inputSource,P.frame,c||o),te.dispatchEvent({type:P.type,data:P.inputSource}))}function Y(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",oe);for(let P=0;P<E.length;P++){let F=A[P];F!==null&&(A[P]=null,E[P].disconnect(F))}X=null,j=null,m.reset();for(let P in f)delete f[P];e.setRenderTarget(v),p=null,d=null,u=null,r=null,_=null,U.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){s=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(P){if(r=P,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,Q=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?Mo:io,Q=y.stencil?vo:Lr);let De={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(De),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ai(d.textureWidth,d.textureHeight,{format:Gn,type:fi,depthTexture:new Da(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),U.setContext(r),U.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(P){for(let F=0;F<P.removed.length;F++){let te=P.removed[F],Q=A.indexOf(te);Q>=0&&(A[Q]=null,E[Q].disconnect(te))}for(let F=0;F<P.added.length;F++){let te=P.added[F],Q=A.indexOf(te);if(Q===-1){for(let De=0;De<E.length;De++)if(De>=A.length){A.push(te),Q=De;break}else if(A[De]===null){A[De]=te,Q=De;break}if(Q===-1)break}let ie=E[Q];ie&&ie.connect(te)}}let q=new L,fe=new L;function ye(P,F,te){q.setFromMatrixPosition(F.matrixWorld),fe.setFromMatrixPosition(te.matrixWorld);let Q=q.distanceTo(fe),ie=F.projectionMatrix.elements,De=te.projectionMatrix.elements,Ne=ie[14]/(ie[10]-1),C=ie[14]/(ie[10]+1),ut=(ie[9]+1)/ie[5],ze=(ie[9]-1)/ie[5],Pe=(ie[8]-1)/ie[0],ve=(De[8]+1)/De[0],Et=Ne*Pe,Ee=Ne*ve,Ze=Q/(-Pe+ve),nn=Ze*-Pe;if(F.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(nn),P.translateZ(Ze),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),ie[10]===-1)P.projectionMatrix.copy(F.projectionMatrix),P.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Ht=Ne+Ze,w=C+Ze,M=Et-nn,V=Ee+(Q-nn),Z=ut*C/w*Ht,re=ze*C/w*Ht;P.projectionMatrix.makePerspective(M,V,Z,re,Ht,w),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function Ae(P,F){F===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(F.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(r===null)return;let F=P.near,te=P.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(te=m.depthFar)),H.near=S.near=b.near=F,H.far=S.far=b.far=te,(X!==H.near||j!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,j=H.far),H.layers.mask=P.layers.mask|6,b.layers.mask=H.layers.mask&3,S.layers.mask=H.layers.mask&5;let Q=P.parent,ie=H.cameras;Ae(H,Q);for(let De=0;De<ie.length;De++)Ae(ie[De],Q);ie.length===2?ye(H,b,S):H.projectionMatrix.copy(b.projectionMatrix),je(P,H,Q)};function je(P,F,te){te===null?P.matrix.copy(F.matrixWorld):(P.matrix.copy(te.matrixWorld),P.matrix.invert(),P.matrix.multiply(F.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(F.projectionMatrix),P.projectionMatrixInverse.copy(F.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=rs*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(P){l=P,d!==null&&(d.fixedFoveation=P),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(P){return f[P]};let ht=null;function _t(P,F){if(h=F.getViewerPose(c||o),g=F,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Q=!1;te.length!==H.cameras.length&&(H.cameras.length=0,Q=!0);for(let C=0;C<te.length;C++){let ut=te[C],ze=null;if(p!==null)ze=p.getViewport(ut);else{let ve=u.getViewSubImage(d,ut);ze=ve.viewport,C===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Pe=D[C];Pe===void 0&&(Pe=new Xt,Pe.layers.enable(C),Pe.viewport=new ct,D[C]=Pe),Pe.matrix.fromArray(ut.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ut.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ze.x,ze.y,ze.width,ze.height),C===0&&(H.matrix.copy(Pe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Q===!0&&H.cameras.push(Pe)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(te[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<te.length;C++){let ut=te[C].camera;if(ut){let ze=f[ut];ze||(ze=new Ua,f[ut]=ze);let Pe=u.getCameraImage(ut);ze.sourceTexture=Pe}}}}for(let te=0;te<E.length;te++){let Q=A[te],ie=E[te];Q!==null&&ie!==void 0&&ie.update(Q,F,c||o)}ht&&ht(P,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),g=null}let U=new l0;U.setAnimationLoop(_t),this.setAnimationLoop=function(P){ht=P},this.dispose=function(){}}},xs=new hi,G1=new We;_h=class{constructor(e={}){let{canvas:t=Lg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Zt;let A=0,I=0,R=null,b=-1,S=null,D=new ct,H=new ct,X=null,j=new Se(0),J=0,Y=t.width,oe=t.height,q=1,fe=null,ye=null,Ae=new ct(0,0,Y,oe),je=new ct(0,0,Y,oe),ht=!1,_t=new ho,U=!1,P=!1,F=new We,te=new L,Q=new ct,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ne(){return R===null?q:1}let C=i;function ut(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ae,!1),C===null){let O="webgl2";if(C=ut(O,T),C===null)throw ut(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ze,Pe,ve,Et,Ee,Ze,nn,Ht,w,M,V,Z,re,$,Ie,ue,we,Re,ce,xe,Oe,Ce,me,Ke;function N(){ze=new cb(C),ze.init(),Ce=new z1(C,ze),Pe=new nb(C,ze,e,Ce),ve=new O1(C,ze),Pe.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Et=new db(C),Ee=new A1,Ze=new B1(C,ze,ve,Ee,Pe,Ce,Et),nn=new rb(_),Ht=new lb(_),w=new y_(C),me=new eb(C,w),M=new hb(C,w,Et,me),V=new pb(C,M,w,Et),ce=new fb(C,Pe,Ze),ue=new ib(Ee),Z=new T1(_,nn,Ht,ze,Pe,me,ue),re=new W1(_,Ee),$=new w1,Ie=new D1(ze),Re=new QM(_,nn,Ht,ve,V,p,l),we=new F1(_,V,Pe),Ke=new X1(C,Et,Pe,ve),xe=new tb(C,ze,Et),Oe=new ub(C,ze,Et),Et.programs=Z.programs,_.capabilities=Pe,_.extensions=ze,_.properties=Ee,_.renderLists=$,_.shadowMap=we,_.state=ve,_.info=Et}N();let he=new Hd(_,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(Y,oe,!1))},this.getSize=function(T){return T.set(Y,oe)},this.setSize=function(T,O,G=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,oe=O,t.width=Math.floor(T*q),t.height=Math.floor(O*q),G===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Y*q,oe*q).floor()},this.setDrawingBufferSize=function(T,O,G){Y=T,oe=O,q=G,t.width=Math.floor(T*G),t.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,O,G,W){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,O,G,W),ve.viewport(D.copy(Ae).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,O,G,W){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,O,G,W),ve.scissor(H.copy(je).multiplyScalar(q).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){ve.setScissorTest(ht=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let B=!1;if(R!==null){let le=R.texture.format;B=le===Oc||le===kc||le===Fc}if(B){let le=R.texture.type,ge=le===fi||le===Lr||le===yo||le===vo||le===Dc||le===Uc,be=Re.getClearColor(),_e=Re.getClearAlpha(),Fe=be.r,He=be.g,Le=be.b;ge?(g[0]=Fe,g[1]=He,g[2]=Le,g[3]=_e,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Fe,x[1]=He,x[2]=Le,x[3]=_e,C.clearBufferiv(C.COLOR,0,x))}else W|=C.COLOR_BUFFER_BIT}O&&(W|=C.DEPTH_BUFFER_BIT),G&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Re.dispose(),$.dispose(),Ie.dispose(),Ee.dispose(),nn.dispose(),Ht.dispose(),V.dispose(),me.dispose(),Ke.dispose(),Z.dispose(),he.dispose(),he.removeEventListener("sessionstart",xi),he.removeEventListener("sessionend",ip),Or.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Et.autoReset,O=we.enabled,G=we.autoUpdate,W=we.needsUpdate,B=we.type;N(),Et.autoReset=T,we.enabled=O,we.autoUpdate=G,we.needsUpdate=W,we.type=B}function ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let O=T.target;O.removeEventListener("dispose",ne),Te(O)}function Te(T){Xe(T),Ee.remove(T)}function Xe(T){let O=Ee.get(T).programs;O!==void 0&&(O.forEach(function(G){Z.releaseProgram(G)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,B,le){O===null&&(O=ie);let ge=B.isMesh&&B.matrixWorld.determinant()<0,be=Bx(T,O,G,W,B);ve.setMaterial(W,ge);let _e=G.index,Fe=1;if(W.wireframe===!0){if(_e=M.getWireframeAttribute(G),_e===void 0)return;Fe=2}let He=G.drawRange,Le=G.attributes.position,it=He.start*Fe,gt=(He.start+He.count)*Fe;le!==null&&(it=Math.max(it,le.start*Fe),gt=Math.min(gt,(le.start+le.count)*Fe)),_e!==null?(it=Math.max(it,0),gt=Math.min(gt,_e.count)):Le!=null&&(it=Math.max(it,0),gt=Math.min(gt,Le.count));let Ot=gt-it;if(Ot<0||Ot===1/0)return;me.setup(B,W,be,G,_e);let St,vt=xe;if(_e!==null&&(St=w.get(_e),vt=Oe,vt.setIndex(St)),B.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*Ne()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(B.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),ve.setLineWidth(Ue*Ne()),B.isLineSegments?vt.setMode(C.LINES):B.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else B.isPoints?vt.setMode(C.POINTS):B.isSprite&&vt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ue=B._multiDrawStarts,Lt=B._multiDrawCounts,at=B._multiDrawCount,On=_e?w.get(_e).bytesPerElement:1,Es=Ee.get(W).currentProgram.getUniforms();for(let Bn=0;Bn<at;Bn++)Es.setValue(C,"_gl_DrawID",Bn),vt.render(Ue[Bn]/On,Lt[Bn])}else if(B.isInstancedMesh)vt.renderInstances(it,Ot,B.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Lt=Math.min(G.instanceCount,Ue);vt.renderInstances(it,Ot,Lt)}else vt.render(it,Ot)};function bt(T,O,G){T.transparent===!0&&T.side===Qt&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,al(T,O,G),T.side=ci,T.needsUpdate=!0,al(T,O,G),T.side=Qt):al(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),f=Ie.get(G),f.init(O),v.push(f),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let le=B.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let be=le[ge];bt(be,G,B),W.add(be)}else bt(le,G,B),W.add(le)}),f=v.pop(),W},this.compileAsync=function(T,O,G=null){let W=this.compile(T,O,G);return new Promise(B=>{function le(){if(W.forEach(function(ge){Ee.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){B(T);return}setTimeout(le,10)}ze.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dt=null;function Gi(T){dt&&dt(T)}function xi(){Or.stop()}function ip(){Or.start()}let Or=new l0;Or.setAnimationLoop(Gi),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(T){dt=T,he.setAnimationLoop(T),T===null?Or.stop():Or.start()},he.addEventListener("sessionstart",xi),he.addEventListener("sessionend",ip),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,R),f=Ie.get(T,v.length),f.init(O),v.push(f),F.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),_t.setFromProjectionMatrix(F,ai,O.reversedDepth),P=this.localClippingEnabled,U=ue.init(this.clippingPlanes,P),m=$.get(T,y.length),m.init(),y.push(m),he.enabled===!0&&he.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&Gh(le,O,-1/0,_.sortObjects)}Gh(T,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(fe,ye),De=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,De&&Re.addToRenderList(m,T),this.info.render.frame++,U===!0&&ue.beginShadows();let G=f.state.shadowsArray;we.render(G,T,O),U===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){let le=O.cameras;if(B.length>0)for(let ge=0,be=le.length;ge<be;ge++){let _e=le[ge];sp(W,B,T,_e)}De&&Re.render(T);for(let ge=0,be=le.length;ge<be;ge++){let _e=le[ge];rp(m,T,_e,_e.viewport)}}else B.length>0&&sp(W,B,T,O),De&&Re.render(T),rp(m,T,O);R!==null&&I===0&&(Ze.updateMultisampleRenderTarget(R),Ze.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,O),me.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],U===!0&&ue.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Gh(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||_t.intersectsSprite(T)){W&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(F);let ge=V.update(T),be=T.material;be.visible&&m.push(T,ge,be,G,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||_t.intersectsObject(T))){let ge=V.update(T),be=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Q.copy(ge.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(F)),Array.isArray(be)){let _e=ge.groups;for(let Fe=0,He=_e.length;Fe<He;Fe++){let Le=_e[Fe],it=be[Le.materialIndex];it&&it.visible&&m.push(T,ge,it,G,Q.z,Le)}}else be.visible&&m.push(T,ge,be,G,Q.z,null)}}let le=T.children;for(let ge=0,be=le.length;ge<be;ge++)Gh(le[ge],O,G,W)}function rp(T,O,G,W){let B=T.opaque,le=T.transmissive,ge=T.transparent;f.setupLightsView(G),U===!0&&ue.setGlobalState(_.clippingPlanes,G),W&&ve.viewport(D.copy(W)),B.length>0&&ol(B,O,G),le.length>0&&ol(le,O,G),ge.length>0&&ol(ge,O,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function sp(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Ai(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?_o:fi,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let le=f.state.transmissionRenderTarget[W.id],ge=W.viewport||D;le.setSize(ge.z*_.transmissionResolutionScale,ge.w*_.transmissionResolutionScale);let be=_.getRenderTarget(),_e=_.getActiveCubeFace(),Fe=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(j),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),De&&Re.render(G);let He=_.toneMapping;_.toneMapping=ur;let Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),U===!0&&ue.setGlobalState(_.clippingPlanes,W),ol(T,G,W),Ze.updateMultisampleRenderTarget(le),Ze.updateRenderTargetMipmap(le),ze.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Ot=O.length;gt<Ot;gt++){let St=O[gt],vt=St.object,Ue=St.geometry,Lt=St.material,at=St.group;if(Lt.side===Qt&&vt.layers.test(W.layers)){let On=Lt.side;Lt.side=cn,Lt.needsUpdate=!0,op(vt,G,W,Ue,Lt,at),Lt.side=On,Lt.needsUpdate=!0,it=!0}}it===!0&&(Ze.updateMultisampleRenderTarget(le),Ze.updateRenderTargetMipmap(le))}_.setRenderTarget(be,_e,Fe),_.setClearColor(j,J),Le!==void 0&&(W.viewport=Le),_.toneMapping=He}function ol(T,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,le=T.length;B<le;B++){let ge=T[B],be=ge.object,_e=ge.geometry,Fe=ge.group,He=ge.material;He.allowOverride===!0&&W!==null&&(He=W),be.layers.test(G.layers)&&op(be,O,G,_e,He,Fe)}}function op(T,O,G,W,B,le){T.onBeforeRender(_,O,G,W,B,le),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,O,G,W,T,le),B.transparent===!0&&B.side===Qt&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,_.renderBufferDirect(G,O,W,B,T,le),B.side=ci,B.needsUpdate=!0,_.renderBufferDirect(G,O,W,B,T,le),B.side=Qt):_.renderBufferDirect(G,O,W,B,T,le),T.onAfterRender(_,O,G,W,B,le)}function al(T,O,G){O.isScene!==!0&&(O=ie);let W=Ee.get(T),B=f.state.lights,le=f.state.shadowsArray,ge=B.state.version,be=Z.getParameters(T,B.state,le,O,G),_e=Z.getProgramCacheKey(be),Fe=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?Ht:nn).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",ne),Fe=new Map,W.programs=Fe);let He=Fe.get(_e);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===ge)return lp(T,be),He}else be.uniforms=Z.getUniforms(T),T.onBeforeCompile(be,_),He=Z.acquireProgram(be,_e),Fe.set(_e,He),W.uniforms=be.uniforms;let Le=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ue.uniform),lp(T,be),W.needsLights=Hx(T),W.lightsStateVersion=ge,W.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function ap(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ao.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function lp(T,O){let G=Ee.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Bx(T,O,G,W,B){O.isScene!==!0&&(O=ie),Ze.resetTextureUnits();let le=O.fog,ge=W.isMeshStandardMaterial?O.environment:null,be=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ln,_e=(W.isMeshStandardMaterial?Ht:nn).get(W.envMap||ge),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,He=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,gt=!!G.morphAttributes.color,Ot=ur;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let St=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=St!==void 0?St.length:0,Ue=Ee.get(W),Lt=f.state.lights;if(U===!0&&(P===!0||T!==S)){let xn=T===S&&W.id===b;ue.setState(W,T,xn)}let at=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Lt.state.version||Ue.outputColorSpace!==be||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==_e||W.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==He||Ue.morphTargets!==Le||Ue.morphNormals!==it||Ue.morphColors!==gt||Ue.toneMapping!==Ot||Ue.morphTargetsCount!==vt)&&(at=!0):(at=!0,Ue.__version=W.version);let On=Ue.currentProgram;at===!0&&(On=al(W,O,B));let Es=!1,Bn=!1,zo=!1,Dt=On.getUniforms(),qn=Ue.uniforms;if(ve.useProgram(On.program)&&(Es=!0,Bn=!0,zo=!0),W.id!==b&&(b=W.id,Bn=!0),Es||S!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(C,"projectionMatrix",T.projectionMatrix),Dt.setValue(C,"viewMatrix",T.matrixWorldInverse);let An=Dt.map.cameraPosition;An!==void 0&&An.setValue(C,te.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&Dt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Dt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Bn=!0,zo=!0)}if(B.isSkinnedMesh){Dt.setOptional(C,B,"bindMatrix"),Dt.setOptional(C,B,"bindMatrixInverse");let xn=B.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Dt.setValue(C,"boneTexture",xn.boneTexture,Ze))}B.isBatchedMesh&&(Dt.setOptional(C,B,"batchingTexture"),Dt.setValue(C,"batchingTexture",B._matricesTexture,Ze),Dt.setOptional(C,B,"batchingIdTexture"),Dt.setValue(C,"batchingIdTexture",B._indirectTexture,Ze),Dt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Dt.setValue(C,"batchingColorTexture",B._colorsTexture,Ze));let Yn=G.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ce.update(B,G,On),(Bn||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Dt.setValue(C,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(qn.envMap.value=_e,qn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(qn.envMapIntensity.value=O.environmentIntensity),Bn&&(Dt.setValue(C,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&zx(qn,zo),le&&W.fog===!0&&re.refreshFogUniforms(qn,le),re.refreshMaterialUniforms(qn,W,q,oe,f.state.transmissionRenderTarget[T.id]),Ao.upload(C,ap(Ue),qn,Ze)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ao.upload(C,ap(Ue),qn,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Dt.setValue(C,"center",B.center),Dt.setValue(C,"modelViewMatrix",B.modelViewMatrix),Dt.setValue(C,"normalMatrix",B.normalMatrix),Dt.setValue(C,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let xn=W.uniformsGroups;for(let An=0,Wh=xn.length;An<Wh;An++){let Br=xn[An];Ke.update(Br,On),Ke.bind(Br,On)}}return On}function zx(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Hx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,G){let W=Ee.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ee.get(T.texture).__webglTexture=O,Ee.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let G=Ee.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Vx=C.createFramebuffer();this.setRenderTarget=function(T,O=0,G=0){R=T,A=O,I=G;let W=!0,B=null,le=!1,ge=!1;if(T){let _e=Ee.get(T);if(_e.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(_e.__hasExternalTextures)Ze.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(_e.__boundDepthTexture!==Le){if(Le!==null&&Ee.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);let He=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[O])?B=He[O][G]:B=He[O],le=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?B=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[G]:B=He,D.copy(T.viewport),H.copy(T.scissor),X=T.scissorTest}else D.copy(Ae).multiplyScalar(q).floor(),H.copy(je).multiplyScalar(q).floor(),X=ht;if(G!==0&&(B=Vx),ve.bindFramebuffer(C.FRAMEBUFFER,B)&&W&&ve.drawBuffers(T,B),ve.viewport(D),ve.scissor(H),ve.setScissorTest(X),le){let _e=Ee.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,G)}else if(ge){let _e=O;for(let Fe=0;Fe<T.textures.length;Fe++){let He=Ee.get(T.textures[Fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Fe,He.__webglTexture,G,_e)}}else if(T!==null&&G!==0){let _e=Ee.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_e.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(T,O,G,W,B,le,ge,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){ve.bindFramebuffer(C.FRAMEBUFFER,_e);try{let Fe=T.textures[be],He=Fe.format,Le=Fe.type;if(!Pe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be),C.readPixels(O,G,W,B,Ce.convert(He),Ce.convert(Le),le))}finally{let Fe=R!==null?Ee.get(R).__webglFramebuffer:null;ve.bindFramebuffer(C.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,B,le,ge,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B){ve.bindFramebuffer(C.FRAMEBUFFER,_e);let Fe=T.textures[be],He=Fe.format,Le=Fe.type;if(!Pe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.bufferData(C.PIXEL_PACK_BUFFER,le.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be),C.readPixels(O,G,W,B,Ce.convert(He),Ce.convert(Le),0);let gt=R!==null?Ee.get(R).__webglFramebuffer:null;ve.bindFramebuffer(C.FRAMEBUFFER,gt);let Ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dg(C,Ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,le),C.deleteBuffer(it),C.deleteSync(Ot),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,G=0){let W=Math.pow(2,-G),B=Math.floor(T.image.width*W),le=Math.floor(T.image.height*W),ge=O!==null?O.x:0,be=O!==null?O.y:0;Ze.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,ge,be,B,le),ve.unbindTexture()};let Gx=C.createFramebuffer(),Wx=C.createFramebuffer();this.copyTextureToTexture=function(T,O,G=null,W=null,B=0,le=null){le===null&&(B!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=B,B=0):le=0);let ge,be,_e,Fe,He,Le,it,gt,Ot,St=T.isCompressedTexture?T.mipmaps[le]:T.image;if(G!==null)ge=G.max.x-G.min.x,be=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,He=G.min.y,Le=G.isBox3?G.min.z:0;else{let Yn=Math.pow(2,-B);ge=Math.floor(St.width*Yn),be=Math.floor(St.height*Yn),T.isDataArrayTexture?_e=St.depth:T.isData3DTexture?_e=Math.floor(St.depth*Yn):_e=1,Fe=0,He=0,Le=0}W!==null?(it=W.x,gt=W.y,Ot=W.z):(it=0,gt=0,Ot=0);let vt=Ce.convert(O.format),Ue=Ce.convert(O.type),Lt;O.isData3DTexture?(Ze.setTexture3D(O,0),Lt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Lt=C.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let at=C.getParameter(C.UNPACK_ROW_LENGTH),On=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Es=C.getParameter(C.UNPACK_SKIP_PIXELS),Bn=C.getParameter(C.UNPACK_SKIP_ROWS),zo=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,St.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Le);let Dt=T.isDataArrayTexture||T.isData3DTexture,qn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Yn=Ee.get(T),xn=Ee.get(O),An=Ee.get(Yn.__renderTarget),Wh=Ee.get(xn.__renderTarget);ve.bindFramebuffer(C.READ_FRAMEBUFFER,An.__webglFramebuffer),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,Wh.__webglFramebuffer);for(let Br=0;Br<_e;Br++)Dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,B,Le+Br),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,le,Ot+Br)),C.blitFramebuffer(Fe,He,ge,be,it,gt,ge,be,C.DEPTH_BUFFER_BIT,C.NEAREST);ve.bindFramebuffer(C.READ_FRAMEBUFFER,null),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Ee.has(T)){let Yn=Ee.get(T),xn=Ee.get(O);ve.bindFramebuffer(C.READ_FRAMEBUFFER,Gx),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,Wx);for(let An=0;An<_e;An++)Dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yn.__webglTexture,B,Le+An):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yn.__webglTexture,B),qn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xn.__webglTexture,le,Ot+An):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xn.__webglTexture,le),B!==0?C.blitFramebuffer(Fe,He,ge,be,it,gt,ge,be,C.COLOR_BUFFER_BIT,C.NEAREST):qn?C.copyTexSubImage3D(Lt,le,it,gt,Ot+An,Fe,He,ge,be):C.copyTexSubImage2D(Lt,le,it,gt,Fe,He,ge,be);ve.bindFramebuffer(C.READ_FRAMEBUFFER,null),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else qn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Lt,le,it,gt,Ot,ge,be,_e,vt,Ue,St.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,le,it,gt,Ot,ge,be,_e,vt,St.data):C.texSubImage3D(Lt,le,it,gt,Ot,ge,be,_e,vt,Ue,St):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,it,gt,ge,be,vt,Ue,St.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,it,gt,St.width,St.height,vt,St.data):C.texSubImage2D(C.TEXTURE_2D,le,it,gt,ge,be,vt,Ue,St);C.pixelStorei(C.UNPACK_ROW_LENGTH,at),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,On),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Es),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zo),le===0&&O.generateMipmaps&&C.generateMipmap(Lt),ve.unbindTexture()},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){A=0,I=0,R=null,ve.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function f0(n){let e=[],t=new $n(.94,1,64);function i(){let l=new $e(t,new At({color:8978417,side:Qt,blending:hr,transparent:!0,depthWrite:!1}));return l.rotation.x=-Math.PI/2,n.add(l),e.push(l),l}let r=new Float32Array(1080),s=new Float32Array(r.length);for(let l=0;l<360;l++)new Se([16761921,4194298,16745840,15907583,16776888][Math.floor(l/72)]).toArray(s,l*3);let o=new It;o.setAttribute("position",new yt(r,3)),o.setAttribute("color",new yt(s,3));let a=new tr(o,new Ei({size:.24,vertexColors:!0,transparent:!0,blending:hr,depthWrite:!1}));return a.frustumCulled=!1,n.add(a),l=>{let c=0;for(let h of Object.values(l.players))if(h.pulse>l.time)for(let u=0;u<3;u++){let d=e[c++]||i(),p=Math.max(0,(1.1-(h.pulse-l.time)-u*.12)/.86);d.visible=!0,d.position.set(h.px,et(h.px,h.pz)+.12+u*.08,h.pz),d.scale.setScalar(Math.min(1,p)*7),d.material.opacity=Math.max(0,1-p)}for(let h=c;h<e.length;h++)e[h].visible=!1;if(a.visible=l.festival>l.time,!!a.visible){for(let h=0;h<360;h++){let u=Math.floor(h/72),d=(l.time*.56+u*.22)%1,p=d*6*Math.sin(h*11.71);r[3*h]=Math.sin(h*2.4)*p+6*(u-2),r[3*h+1]=9+u%3*2+Math.cos(h*11.71)*6*d-5*d*d,r[3*h+2]=-11-u%2*14+Math.cos(h*2.4)*p}o.attributes.position.needsUpdate=!0}}}var p0=Ge(()=>{se();Rt();Di()});function Gd(n,e){let t=n.shops?.filter(r=>k(r,e)<2.25).sort((r,s)=>k(r,e)-k(s,e))[0],i=vl(n,e);return i&&Qe(e)!==Qe(i)&&(i=null),t&&(!i||k(t,e)<k(i,e))?n.bots.find(r=>r.name===t.owner):i}function m0(n){return n?.notes?.length?n.notes.slice(0,3).map(e=>'<div class="memory">Day '+(1+Math.floor((e.time+72)/216))+"\u3000"+e.text+"</div>").join(""):'<div class="memory">No shared memories yet</div>'}function g0(n,e,t,i,r){let s=n.shops.find(u=>u.owner===t.name),o=e.bonds?.[t.name],a=o?.attacks||o?.trust<=-3,l=[],c=(u,d)=>l.push('<button data-cmd="'+u+'">'+d+"</button>");k(t,e)<3.3&&(!(t.down>n.time)&&!a&&(c("talk",o?.quest?"Discuss request":"Talk"),c("hand","Shake hands"),c("gift","Give 1 ore")),t.vital<8&&c("aid","Heal \xB7 1 rune"),(o?.attacks||o?.trust<0)&&c("reconcile",o?.quest==="mercy"?"Return supplies":"Make amends"),t.down>n.time||c("hurt","Draw blade")),s&&!a&&!(t.down>n.time)&&c("buy","Buy "+_r[s.type]+" \xB7 "+pu(e,t)+" \u2662");let h=Za("social");h.innerHTML="<small>\u2726\u3000 "+t.job+"\u3000 /\u3000 "+Ko(o)+"</small><h2>"+t.name+'</h2><div class="redline"><div style="width:'+t.vital*12.5+'%"></div></div><blockquote>\u201C'+mu(n,e,t)+"\u201D</blockquote>"+(s?"<aside>"+_r[s.type]+" \xB7 "+s.stock+" in stock<br>"+fu[s.type]+"</aside>":"")+"<small>What they remember</small>"+m0(o)+'<div class="verbs">'+l.join("")+'</div><button id="leave">Leave\u3000 Esc</button>',h.hidden=!1,Za("leave").onclick=r;for(let u of h.querySelectorAll("[data-cmd]"))u.onclick=()=>{r(),i(u.dataset.cmd+":"+Ut(n).indexOf(t))}}function x0(n,e,t,i){let r=Za("modal"),s=a=>(e.bonds?.[a.name]?.quest?1e3:0)+(e.bonds?.[a.name]?.notes?.[0]?.time??-1),o=Ut(n).sort((a,l)=>s(l)-s(a)).map(a=>{let l=e.bonds?.[a.name],c=n.shops.find(u=>u.owner===a.name),h=Object.entries(a.affinity).filter(([,u])=>Math.abs(u)>=2).map(([u,d])=>(d>0?"Friend of ":"Rival of ")+u).join(" \xB7 ");return"<details "+(l?.quest?"open":"")+"><summary>"+a.name+"\u3000<span>"+Ko(l)+(c?" \xB7 Shopkeeper":"")+(l?.quest?" \xB7 Request":"")+"</span></summary><p>"+a.job+"\u3000 \xB7\u3000"+Math.round(k(a,e))+"m\u3000 \xB7\u3000"+(a.down>n.time?"Wounded":a.task||"On duty")+"</p>"+(h?"<p>"+h+"</p>":"")+(c?"<p>"+_r[c.type]+" \xB7 "+c.sales+" sales \xB7 "+c.revenue+" crowns earned</p>":"")+(l?.quest?"<aside>"+Xr(e,a,l)+"</aside>":"")+m0(l)+'<button data-track="'+a.name+'">Find '+a.name+"</button>"+(c?' <button data-track="@'+a.name+'">Find shop</button>':"")+"</details>"});r.innerHTML="<small>\u2726\u3000 The people of Alderfall</small><h2>Field journal</h2><aside>"+bl(n,e)+"</aside><p>Approach a villager and press R. Friends share hidden requests. X strikes the nearest villager. Witnesses remember.</p><button id=close class=gold>Back to the road</button> <button id=clear>Clear route</button><section>"+o.join("")+"</section>",r.hidden=!1,Za("close").onclick=i,Za("clear").onclick=()=>{t(""),i()};for(let a of r.querySelectorAll("[data-track]"))a.onclick=()=>{t(a.dataset.track),i()}}var Za,y0=Ge(()=>{se();vi();Rt();Za=n=>document.getElementById(n)});function Ui(n,e,t,i,r,s){return Math.abs(n-t)<r+.32&&Math.abs(e-i)<s+.32}function Jn(n,e,t){if(e>70)return wt(e,t)&&!(n.stores||[]).some(i=>Ui(e,t,i.x,i.z,1.4,.6));if(!wt(e,t)){let i=!1;for(let[r,s,o]of lt){let a=Math.abs(e-r)/o,l=(t-s)/o;if(!(a>4.1||Math.abs(l)>3.4)&&(i=!0,a>2.66&&a<3.69&&Math.abs(l)<2.93||l<=-1.93&&l>-2.96&&a<3.69||l>=1.93&&l<2.99&&a>.62&&a<3.69||a<1.58&&Math.abs(l+1.35)<.82||a>1.86&&a<3.1&&Math.abs(l)<1.95))return!1}if(!i)return!1}if(n.cargo?.some(i=>!i.by&&!i.gone&&!i.fly&&!i.loot&&Ui(e,t,i.x,i.z,.44,.44)))return!1;for(let i=0;i<hn.length;i++)if(!n.stock[i]&&(e-hn[i][0])**2+(t-hn[i][1])**2<1.12**2)return!1;for(let[i,r,s,o]of Mh)if(Ui(e,t,i,r,s,o))return!1;for(let i of[n.shops,n.stores])if(i?.some(r=>Ui(e,t,r.x,r.z,1.4,.6)))return!1;return!((Math.abs(e)>23||Math.abs(t)>21)&&Xo.some(([i,r,s])=>Ui(e,t,i,r,.13*s,.13*s))||n.stage>=1&&Ui(e,t,-5,4.6,1.42,.5)||n.stage>=2&&Ui(e,t,5,4.6,1.42,.5)||n.stage>=3&&Ui(e,t,0,2.8,.5,.5)||n.stage>=4&&[-14,-10,-6].some(i=>[17,20].some(r=>Ui(e,t,i,r,.16,.16)))||n.stage>=6&&Math.hypot(e-22,t-15)<1.96||n.cart&&Ui(e,t,n.cart.x,n.cart.z,1.16,.76))}function Xd(n,e){if(!Jn(n,e.x,e.z))for(let t=.25;t<5;t+=.25)for(let i=0;i<16;i++){let r=e.x+Math.sin(i*Math.PI/8)*t,s=e.z+Math.cos(i*Math.PI/8)*t;if(Jn(n,r,s)){e.x=r,e.z=s,e.y=et(r,s);return}}}function Wd(n,e,t,i,r){let s=Xi(e,t);s.trust=Math.min(10,Math.max(-10,s.trust+i)),s.notes.unshift({time:Math.floor(n.time),text:r}),s.notes.length=Math.min(7,s.notes.length)}function _0(n,e,t,i){if(i.angry||i.down>n.time||i.busy>n.time||e.bumpAt>n.time)return;let r=Xi(e,i);r.lastBump>n.time-15||(r.bumps=0),r.lastBump=n.time,r.bumps=(r.bumps||0)+1,e.bumpAt=n.time+1.7;let s=r.trust>=3;i.yaw=Math.atan2(e.x-i.x,e.z-i.z),i.busy=n.time+1.1,i.gesture=n.time+.75,i.bark=s?"Easy, friend. Just ask me to move.":i.load?"Watch the cargo, damn it!":i.aggressive?"Watch it. That was your warning.":"Oi! Use the other side of the road!",r.bumps>1&&!s&&(Wd(n,e,i,-1,"You kept shoving me in the street."),i.bark=i.aggressive?"That\u2019s it. Put your hands up!":"Get away from me!",i.angry=t,i.until=n.time+5,i.busy=0,i.gesture=0,e.vx=Math.sin(i.yaw)*8,e.vz=Math.cos(i.yaw)*8),i.barkUntil=n.time+2}function v0(n,e){let t=n.cart??={x:15,z:.85,dir:-1,turn:0},i=Object.values(n.players).filter(r=>!r.riding&&Math.abs(r.z-t.z)<1.18&&(r.x-t.x)*t.dir>0&&(r.x-t.x)*t.dir<2.7);if(i.length){if(t.blocked=(t.blocked||0)+e,t.line=t.blocked<1.6?"Mind the wheels!":"Move your damn boots!",t.until=n.time+1,t.blocked>2.8){for(let r of i)r.vz=r.z>t.z?10:-10,r.stamina=Math.max(0,(r.stamina??100)-6),Be(n,r,"The carter shoved you aside.");t.blocked=0}}else if(t.blocked=0,!(t.wait>n.time)){let r=t.dir*e*2.65;t.x+=r,t.turn+=r/.41,Math.abs(t.x)>18&&(t.dir*=-1,t.wait=n.time+2.4,t.line="Last stop!",t.until=n.time+2)}}function wo(n,e){let t=n.cart,i=Qe(e);return e.riding?"Step down":i>=0?k(e,Ln(i))>2.2?"":i===1?e.case===1?"Heat the iron stamp":e.case===3?"Burn the ledger page":"Sharpen weapon":q1[i]:e.case===3&&k(e,n.locals[4])<2.4?"Show Lark the evidence":t&&k(e,t)<2.55&&!e.duel?"Ride the ore cart":""}function M0(n,e,t){if(!e.riding)return!1;let i=n.cart;return t.action==="use"||t.action==="jump"||e.zone!=="alderfall"?(e.riding=!1,e.y=0,e.zone==="alderfall"&&(e.z=i.z+1.65,Xd(n,e))):(e.x=i.x-.36*i.dir,e.z=i.z,e.y=.99,e.yaw=i.dir*Math.PI/2,e.moving=0),!0}function b0(n,e,t){let i=s=>Be(n,e,s),r=Qe(e);if(!(!wo(n,e)||e.riding)){if(r<0&&e.case===3&&k(e,n.locals[4])<2.4){if(n.locals[4].down>n.time)return i("Lark needs healing first.");e.case=4,$t(n,e,200,"Exposed the missing wages");for(let s of[n.locals[4],n.bots[0],n.bots[1]])Wd(n,e,s,2,"You proved the miners were owed back pay.");return n.news=t+" exposed the missing wages. The miners remember.",n.newsUntil=n.time+7,i("Lark \u2022 I knew Tova wasn\u2019t lying. You have friends here.")}if(r<0)return Object.values(n.players).some(s=>s.riding)?i("The cart is full"):(e.riding=!0,e.vx=e.vz=e.walkX=e.walkZ=0,i("East\u2013west ore line \u2022 E to step down"));if(r===0)return e.case===2?(e.case=3,i("Ledger \u2022 Twelve miners signed. Only six were paid. Take the page to Lark or burn it at the forge.")):i(e.case>=3?"The torn page is missing.":"A stamped iron key opens the payroll ledger.");if(r===1&&e.case===1)return e.case=2,i("Bram \u2022 That\u2019s the guild seal. Try the ledger across the square.");if(r===1&&e.case===3)return e.case=5,e.ore+=3,$t(n,e,-200,"Burned the payroll evidence"),Wd(n,e,n.locals[4],-2,"The ledger turned to ash. I know who stood at the fire."),i("Three ore in hush money. Lark knows what you did.");if(e.houseRest>n.time)return i("Return in "+Math.ceil(e.houseRest-n.time)+" seconds.");if(e.houseRest=n.time+45,r===1)return e.oil=n.time+45,i("Honed edge \u2022 +2 damage for 45 seconds");if(r===3)return e.houseRest=0,i("Watch report \u2022 Cross the northern ruins at your own risk.");if(r===7)return e.ore++,i("Salvaged a piece of ore from the scrap box.");if(r>=8)return e.runes++,i("A hidden rune glints in the embers.");e.hp=Ct(e),e.stamina=100+2*(e.stats?.STA||0),i("Rested \u2022 Health and stamina restored")}}function S0(n,e){let t=n.bonds?.[e.name];return t?.attacks?e.aggressive?"Try that again. I dare you.":"Keep those hands where I can see them.":e.name==="Lark"&&n.case===5?"I can smell the ash on you.":t?.trust<0?"I remember you. Keep walking.":e.name==="Lark"?["Find the stamp in the blue ore.","Take it to Bram. East side of the square.","You need the guild ledger.","You found the page! Let me see.","Tova asked me to thank you.","I can smell the ash on you."][n.case||0]:t?.trust>=3?e.load?"Save me a seat at the inn, friend.":"Good to see a friendly face.":e.site===1&&n.case===1?"Bring that stamp inside. The coals are hot.":e.site===0&&n.case===2?"Payroll? That book is under seal!":e.task==="Mining"?"First pick to the vein takes it!":e.load?"Make way! This load is heavy.":e.job==="Merchant"?n.ore?"Selling that ore?":"Bring me ore. I pay in crowns.":""}var Qn,q1,Ln,Mh,Ro=Ge(()=>{se();Rt();vi();yr();Qn=["Guildhall","Bram\u2019s smithy","Stillwater Inn","Watch archive","West dispensary","Weaver\u2019s lodge","South bakery","Caravan house","Frost chapel","Night observatory"],q1=["Read the wage ledger","Heat the iron stamp","Rest by the fire","Read the Watch report","Drink a tonic","Bind wounds","Eat warm bread","Search the parcels","Light the brazier","Read the star chart"],Ln=n=>({x:lt[n][0],z:lt[n][1]-1.35*lt[n][2]}),Mh=[[6,8,1.55,.58],[-24,16,1.18,1.18]];for(let n of[-16,16])for(let e of[6,21])Mh.push([n,e,3.2,.12]);for(let n of[-15,-5,5,15])for(let e of[-2.6,17])Mh.push([n,e,.12,.12]);for(let n of[-1.5,1.5])Mh.push([n,-32,.14,.14])});function Ni(n,e,t,i,r,s,o,a,l=Co,c=0,h=0){let u=e+"-"+h;Kd.has(u)||Kd.set(u,new Bt({color:e,flatShading:!0,emissive:h,metalness:e===Fi?.36:.13,roughness:.55}));let d=new $e(l,Kd.get(u));return d.position.set(t,i,r),d.scale.set(s,o,a),d.rotation.z=c,d.castShadow=!0,n.add(d),d}function w0(n){let e=new Vt;return n.add(e),e}function R0(n,e,t){let i=n.getObjectByName("handslotr"),r=n.getObjectByName("handslotl"),s=n.getObjectByName("head");if(!i||!r)return()=>{};let o=w0(i),a=w0(r),l=(m,...f)=>Ni(m,...f),c,h,u=[];if(e===0){let m=n.getObjectByName("Badge_Shield");m&&!t&&(m.visible=!0,m.scale.setScalar(1.16))}else if(e===1){for(let m of[-1,1])Ni(s,14989971,m*.51,.34,.1,.127,.32,.1,jd,-m*.98);Ni(s,Fi,0,.5,.44,.135,.13,.038,Co,Math.PI/4),Ni(s,qd,0,.5,.478,.08,.11,.035,Yd,0,1076376),l(o,3421273,0,.18,0,.066,1.72,.066);for(let m of[-.61,-.15,.17,.73,.82])l(o,Fi,0,m,0,.105,.047,.105);for(let m of[-1,1])l(o,Fi,m*.12,.91,0,.06,.39,.07,Co,-m*.65),l(o,7838954,m*.2,1.12,0,.065,.19,.065,jd,m*.24);c=l(o,qd,0,1.16,0,.125,.245,.125,Yd,0,1547464),h=l(o,13365247,0,1.16,0,.28,.28,.28,E0,0,3440606);for(let m=0;m<5;m++)u.push(l(a,qd,0,0,0,.04,.04,.04,Yd,0,1219282))}else if(e===2)for(let m of[o,a]){l(m,3753572,0,.035,0,.217,.215,.215,bh);for(let f=-1;f<=1;f++)l(m,16772034,f*.104,.225,.04,.055,.168,.071,jd,-f*.135);l(m,10773558,0,-.077,0,.35,.083,.36)}else{let m=n.getObjectByName("Mage_Cape");m&&(m.visible=!1);for(let f of[-1,1])Ni(s,Fi,f*.17,.58,.452,.153,.153,.153,E0),Ni(s,T0,f*.17,.58,.439,.145,.145,.052,bh),Ni(s,9885410,f*.17,.58,.489,.095,.095,.024,bh);Ni(s,Fi,0,.58,.449,.12,.033,.038),n.traverse(f=>{f.isSkinnedMesh&&/Body|Arm/.test(f.name)&&(f.material=new Bt({color:A0,flatShading:!0}))});for(let f=-2;f<=2;f++){let y=.05+.033*Math.abs(f);Ni(s,f%2?11619868:9057817,f*.124,y,.356-Math.abs(f)*.045,.135,.245,.124,bh,f*.14),Ni(s,Fi,f*.124,y-.107,.418-Math.abs(f)*.045,.101,.048,.079,Co,f*.14)}l(o,A0,0,.26,0,.09,1.13,.09);for(let f of[-.26,-.13,.17,.47,.57,.94])l(o,Fi,0,f,0,.132,.06,.132);l(o,T0,0,.77,0,.76,.39,.38);for(let f of[-1,1])l(o,Y1,f*.354,.77,0,.16,.426,.418),l(o,Fi,f*.236,.77,0,.055,.414,.401),l(o,Fi,0,.77,f*.201,.224,.224,.026,Co,Math.PI/4),l(o,16765031,0,.77,f*.22,.13,.13,.02,Co,Math.PI/4,16732944)}let d=new L,p=new L(0,1,0),g=new qt,x=new qt;return(m,f)=>{if(e===0&&!t){let y=n.getObjectByName("Badge_Shield");y&&(y.visible=!m.carrying)}if(o.visible=a.visible=!m.carrying&&!t&&m.act!=="use"&&m.act!=="social"&&(e===3||m.act!=="mine"&&m.act!=="hammer"),(e===1||e===3)&&o.visible&&(i.getWorldQuaternion(g).invert(),d.set(e===1?-.2:-.42,1,.26).applyQuaternion(n.parent.quaternion).applyQuaternion(g).normalize(),x.setFromUnitVectors(p,d),(m.act?.startsWith("attack")||m.act==="mine"||m.act==="hammer")&&x.identity(),o.quaternion.slerp(x,m.act?.startsWith("attack")?.6:.34)),c){c.rotation.y=f*2,h.rotation.y=f;for(let[y,v]of u.entries()){let _=f*2+y*1.257;v.position.set(.22*Math.cos(_),.23+.08*Math.sin(_*2),.22*Math.sin(_))}}}}function C0(n){let e=["l","r"].map(l=>["upperarm","lowerarm","hand"].map(c=>n.getObjectByName(c+l))),t=new L,i=new L,r=new L,s=new L,o=new qt,a=new qt;return()=>{for(let[l,c]of e.entries()){let h=c[2];if(!c.some(u=>!u)){s.set(l?-.44:.44,1.06,.64),n.localToWorld(s);for(let u=0;u<4;u++)for(let d of[c[1],c[0]])d.getWorldPosition(r),d.parent.getWorldQuaternion(o).invert(),h.getWorldPosition(t).sub(r).applyQuaternion(o).normalize(),i.copy(s).sub(r).applyQuaternion(o).normalize(),d.quaternion.premultiply(a.setFromUnitVectors(t,i))}}}}var Fi,T0,Y1,A0,qd,Co,Yd,E0,jd,bh,Kd,I0=Ge(()=>{se();Di();Fi=15904329,T0=3424342,Y1=8557740,A0=7420190,qd=6617855,Co=new Mn,Yd=new fn,E0=new ir(1,.065,6,28),jd=new nr(1,2,6),bh=new ui,Kd=new Map});function Sh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new It,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=P0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=P0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function P0(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new yt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function $d(n,e){if(e===xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===bo||e===Ka){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===bo)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Th=Ge(()=>{se();Di()});function L0(n,e){let t=[];function i(s,o,a,l,c,h,u,d=0,p=!1,g=0){let x=p?new nr(1,2,6).toNonIndexed():new ui;x.scale(c,h,u),x.rotateX(g),x.rotateZ(d),x.translate(o,a,l);let m=new Se(s),f=new Float32Array(x.attributes.position.count*3);for(let y=0;y<f.length;y+=3)m.toArray(f,y);x.setAttribute("color",new yt(f,3)),t.push(x)}e(i);let r=new $e(Sh(t),new Bt({vertexColors:!0,flatShading:!0}));return r.castShadow=r.receiveShadow=!0,n.add(r),r}function D0(n){n.traverse(r=>{r.isMesh&&(/head|cape|hat/i.test(r.name)&&(r.visible=!1),r.isSkinnedMesh&&/arm|leg/i.test(r.name)&&(r.material=new Bt({color:Io,flatShading:!0})))});let e=n.getObjectByName("head"),t=n.getObjectByName("hips");L0(e,r=>{r(Io,0,.31,0,.49,.48,.43),r(Ah,0,.36,.18,.42,.37,.31);for(let s of[-1,1])r(Io,s*.315,.7,-.04,.23,.34,.19,-s*.26,!0),r(j1,s*.32,.73,.061,.133,.21,.105,-s*.26,!0),r(Ah,s*.39,.27,.025,.193,.32,.26,s*.76,!0),r(Io,s*.38,.095,.03,.22,.355,.26,s*2.65,!0),r(Ja,s*.29,.145,.19,.212,.264,.213,s*2.64,!0),r(Eh,s*.189,.354,.402,.144,.092,.06,s*.22),r(16759844,s*.178,.35,.451,.071,.059,.032),r(Eh,s*.171,.35,.477,.022,.044,.011),r(Io,s*.192,.46,.375,.195,.066,.086,s*.29),r(Ja,s*.134,.17,.475,.158,.127,.18),r(16774108,s*.172,.065,.564,.035,.085,.042,Math.PI,!0);r(Eh,0,.089,.451,.207,.078,.17),r(Ja,0,.036,.392,.21,.087,.2),r(Ah,0,.282,.445,.161,.17,.196),r(Eh,0,.251,.61,.156,.103,.102),r(6448250,0,.297,.681,.076,.018,.022),r(Ja,0,-.084,.258,.227,.215,.157,Math.PI,!0)});let i=L0(t,r=>{r(Io,0,0,-.21,.138,.15,.33,0,!1,.29),r(Ah,0,.11,-.52,.18,.2,.34,0,!1,.4),r(Ja,0,.29,-.784,.17,.265,.17,0,!0,-.89)});return i.position.set(0,.11,-.14),(r,s)=>{i.rotation.y=Math.sin(r*(s?9:3))*.33,i.rotation.x=s?.22:-.39}}var Io,Ah,Ja,Eh,j1,U0=Ge(()=>{se();Di();Th();Io=3753572,Ah=7636897,Ja=16770752,Eh=1447459,j1=14057800});function Jd(n,e,t){n.cash.Elders+=6,n.stage++;let i=e+" funded "+(Zd[n.stage-1]||"the watch")+".";t(n,i),n.news=i,n.newsUntil=n.time+5}function wh(n,e){let t=Math.ceil(k(n,e)*3);for(let i=1;i<=t;i++)if(!wt(n.x+(e.x-n.x)*i/t,n.z+(e.z-n.z)*i/t))return!1;return!0}function K1(n,e){if(wh(n,e))return[e];if(!Rh){let r=[];for(let s=-33;s<=33;s+=3)for(let o=-33;o<=33;o+=3)wt(s,o)&&r.push({x:s,z:o});Rh=r.map(s=>({q:s,edges:r.filter(o=>o!==s&&k(s,o)<4.4&&wh(s,o))}))}let t=[],i=new Map;for(let{q:r}of Rh)k(n,r)<5&&wh(n,r)&&(t.push(r),i.set(r,null));for(let r of t){if(k(r,e)<6&&wh(r,e)){let s=[e];for(;r;)s.unshift(r),r=i.get(r);return s}for(let s of Rh.find(o=>o.q===r).edges)i.has(s)||(t.push(s),i.set(s,r))}return[]}function Wn(n,e,t,i=-1){n.task=e,n.path=K1(n,Qd(t)),n.ix=i}function Ih(n,e,t){let i=n.path[0];if(!i)return!1;let r=k(n,i);if(r<(n.path.length===1?n.task==="Mining"?1.25:.7:.14))return n.path.shift(),!!n.path.length;n.yaw=Math.atan2(i.x-n.x,i.z-n.z);let s=2.2+t%3*.25+Math.min(.9,n.works*.15),o=Math.min(1,s*e/r);return n.x+=(i.x-n.x)*o,n.z+=(i.z-n.z)*o,n.moving=1,!0}function N0(n,e,t){if(!n.society){n.society=!0;for(let[r,s]of n.bots.entries())Object.assign(s,{task:"Starting out",path:[],works:0,kills:0,deals:0,energy:86+r,meal:0,act:"",left:0,job:["Prospector","Miner","Miner","Courier","Ranger","Prospector","Hunter","Guard","Merchant","Merchant"][r]}),r>=8&&n.cash.Elders>=18&&(s.purse+=6,n.cash.Elders-=6)}$1(n);let i=n.cash;for(let[r,s]of n.bots.entries()){if(Object.values(n.players).some(u=>u.report===s.name)&&!(s.down>n.time)){s.task!=="Reporting crime"&&Wn(s,"Reporting crime",[21,14]),Ih(s,e,r);continue}if(s.interrupt){s.angry||(s.moving=0);continue}if(Z1(n,s,r,e)){s.left-=e,s.left<=0&&(s.act="");continue}if(Op(n,s),s.wait-=e,s.moving=0,s.left-=e,s.left<=0&&(s.act=""),r===3||r===7){let u=r===3,d=u?n.phase===1?"Delivering ore":"At the guild":n.phase===4?"On patrol":"At the forge";d!==s.task&&Wn(s,d,u?n.phase===1?[9,-1]:[-9,-1]:n.phase===4?[21,15]:[9,0]),Ih(s,e,r);continue}if(s.wait>0)continue;if(Ih(s,e,r)){s.energy-=e*.82;continue}let o=s.task;s.task="Choosing work";let a=(u,d)=>{Object.assign(s,{act:u,left:d,duration:d,wait:d})};if(o==="Mining"){if(n.stock[s.ix]&&n.claims?.[s.ix]){let u=n.bots.find(d=>d.name===n.claims[s.ix]);u&&u!==s&&_i(u,s,-1)}if(!n.stock[s.ix]){n.claims??={},n.claims[s.ix]=s.name,n.stock[s.ix]=26,s.load++,s.energy-=5,a("mine",1.2),s.task="Breaking stone";continue}s.wait=.45;continue}if(o==="Hunting"){let u=n.foes[s.ix];if(!u.dead&&k(s,u)<2.8){s.yaw=Math.atan2(u.x-s.x,u.z-s.z),u.hp--,u.damage=1,u.flash=.17,a("attack1",.9),s.energy-=3,u.hp<=0?(u.wind=0,u.dead=25,s.kills++,s.load++,t(n,s.name+" hunted a wisp for its rune.")):s.task="Hunting";continue}}if(o==="Selling"&&s.load>=2){if(!n.phase&&n.time>30&&n.time>=(n.openAt||0)&&i.Elders>=12&&i.Guild>=6)s.load-=2,i.Guild-=6,s.purse+=6,s.deals++,n.trade++,n.owner=s.name,n.phase=1,n.clock=5,t(n,s.name+" won the guild order for 6 crowns."),n.news=s.name+" won the guild order",n.newsUntil=n.time+4;else if(r<8){let u=n.bots.find(p=>p.name===n.owner);n.phase&&u&&s.lastRival!==n.owner&&s!==u&&(_i(s,u,-1),s.lastRival=n.owner);let d=n.bots.slice(8).find(p=>!p.interrupt&&p.purse>=4&&(s.affinity[p.name]||0)>-3&&k(p,s)<4);d&&(_i(d,s,1),d.load+=2,d.purse-=4,s.load-=2,s.purse+=4,s.deals++,d.deals++,t(n,d.name+" bought two supplies from "+s.name+" for 4."))}}if(o==="Building"&&s.purse>=6){s.works++,s.purse-=6,Jd(n,s.name,t),a("hammer",1.4);continue}if(o==="Resting"){s.energy=100,s.task="Asleep",s.wait=8+r;continue}if(o==="Eating"&&s.purse>0){s.purse--,i.Elders++,s.energy=90,s.task="At lunch",s.wait=4;continue}if(o==="Trading"&&s.load>=2&&i.Elders>=5&&(s.load-=2,s.purse+=5,i.Elders-=5,s.deals++,n.trade++,t(n,s.name+" supplied the watch for 5 crowns.")),s.purse>=6&&(r<8||s.purse>=10)){Wn(s,"Building",[0,-12]);continue}let l=n.shops.find(u=>u.owner===s.name);if(l&&n.time>(s.shift||0)){Wn(s,"Tending shop",[l.x,l.z+1]),s.shift=n.time+58;continue}if(o==="Tending shop"){s.task="Serving customers",s.wait=9;continue}if(s.energy<12||(Ms(n)>21||Ms(n)<5)&&s.energy<65){Wn(s,"Resting",Ch[s.home]);continue}if(s.energy<34&&s.purse&&n.stage){Wn(s,"Eating",[-5,5]);continue}if(r>=8){if(s.load>=2){Wn(s,"Trading",[21,14]);continue}s.purse<2&&i.Elders>15&&(s.purse+=4,i.Elders-=4,t(n,s.name+" took a 4 crown watch advance.")),Wn(s,"Buying ore",[-8+(r-8)*1.6,-.3]),s.wait=1.7;continue}if(s.load>=2){Wn(s,"Selling",[-9+r*.35,-1]),s.wait=1.6+Math.random()*2;continue}if((r===4||r===6)&&Math.random()<.65){let d=n.foes.map((p,g)=>({f:p,j:g})).filter(({f:p})=>!p.dead&&p.max===3&&!Object.values(n.players).some(g=>k(g,p)<5)).sort((p,g)=>k(p.f,s)-k(g.f,s))[0];if(d){Wn(s,"Hunting",[d.f.x,d.f.z],d.j);continue}}let h=hn.map((u,d)=>({m:u,j:d,cost:k(s,Qd(u))+Math.random()*12+(n.bots.some(p=>p.task==="Mining"&&p.ix===d)?23:0)})).filter(({j:u})=>!n.stock[u]&&(n.time>25||u>1)).sort((u,d)=>u.cost-d.cost)[0];h?Wn(s,"Mining",h.m,h.j):(Wn(s,"Looking for work",[r*2-8,4]),s.wait=2)}}function $1(n){let e=Math.floor((n.time+72)/216),t=Ms(n);if(t<17||t>=23||n.brawl?.day===e)return;let i=[0,2],r=0;for(let s of[0,1,2,4,5,6,8,9])for(let o of[0,1,2,4,5,6,8,9]){let a=n.bots[s].affinity[n.bots[o].name]||0;s<o&&a<r&&(r=a,i=[s,o])}if(!r&&e===0)_i(n.bots[0],n.bots[2],-1);else if(!r){n.brawl={day:e,over:!0};return}n.brawl={day:e,pair:i},n.news=i.map(s=>n.bots[s].name).join(" and ")+" are heading to Stillwater Inn. Bring a rune.",n.newsUntil=n.time+7}function Z1(n,e,t,i){let r=n.brawl,s=r?.pair?.indexOf(t)??-1,o=Ms(n),a=o>=23||o<4,l=s>=0&&!r.over&&o>=17&&o<23,c=l?2:a&&t!==3&&t!==7?e.home:null;if(e.inRoom!=null&&e.inRoom!==c){let[d,p]=Ch[e.inRoom];Object.assign(e,{x:d,z:p,task:"Leaving",wait:0,path:[],act:"",moving:1}),delete e.inRoom}if(c==null)return!1;if(e.inRoom==null){let d=l?"Heading to Stillwater":"Walking home";if(e.task!==d&&Wn(e,d,Ch[c]),Ih(e,i,t))return!0;if(k(e,Qd(Ch[c]))>1)return e.task="Retrying",!1;e.inRoom=c,e.x=lt[c][0]+(l?s?1:-1:t%2?1:-1)*.93,e.z=lt[c][1]+.72,e.moving=0,e.yaw=e.x>lt[c][0]?-Math.PI/2:Math.PI/2}if(!l)return e.task="Asleep",e.energy=100,!0;let h=n.bots[r.pair[1-s]];if(e.task="Waiting for "+h.name,h.inRoom!==2)return!0;r.fight??=n.time;let u=n.time-r.fight;if(e.task="Brawling",u>22){r.over=!0,_i(e,h,-1);let d=e.vital<h.vital?e:h;return d.vital=Math.max(1,d.vital-2),d.wait=5,n.news=d.name+" left the inn bruised.",n.newsUntil=n.time+5,!0}return Math.floor(u/1.5)%2===s&&!(r.next>n.time)&&(r.next=n.time+1.35,e.act="attack0",e.left=e.duration=.65,h.flinch=n.time+.34,h.vital=Math.max(1,h.vital-1),e.bark=s?"I earned that contract!":"You undercut me again!",e.barkUntil=n.time+1.35),!0}var Zd,Ms,Qd,Rh,Ch,ef=Ge(()=>{se();vi();Rt();Zd=["Food market","Tool stall","Sun beacon","Orchard","Lantern walk","Watchtower"],Ms=n=>(8+n.time/9)%24;Qd=([n,e])=>({x:n,z:e});Ch=lt.map(([n,e,t])=>[n,e+3.7*t])});function F0(n,e){let t=document.getElementById("origin");if(t.hidden=!!n.case||n.riding||e<0||e>=30||n.originDone,t.hidden)return;let i=Math.floor(e/10);t.dataset.page!==String(i)&&(t.dataset.page=i,t.innerHTML="<small>LARK\u3000 /\u3000 "+ta[n.k][0]+"</small><br>"+[J1[n.k][0],"Six miners went unpaid. The guild says they never worked.","Find the iron stamp in a blue vein. Bram can read it."][i]+"<small>\u3000 Esc \xB7 skip</small>")}var J1,k0=Ge(()=>{se();Fs();J1=[["The wax is broken. A seal alone will never win this town.","The guild pays six crowns for two ore and a rune.","Take your first earnings to the elder. Let the town see what they built."],["The roots beneath the well have gone quiet.","Follow the western road to the pool under the windmill.","Bind a rune to a blade at the eastern forge and pass it on."],["Your pack crossed the ice. You alone made the road.","Seek a wisp. When its warning turns gold, guard and strike back.","Return to Sable after your first hunt. She will know the mark."],["I know that hammer. The last smith of the pass carried it.","Mine a blue vein. A single seam will give your kin enough ore.","At the eastern forge, press B in the gold band four times."]]});function z0(){if(Gt){Gt.resume();return}if(!window.AudioContext)return;Gt=new AudioContext,tf=Gt.createBuffer(1,Gt.sampleRate,Gt.sampleRate);let n=tf.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}function Dn(n,e,t,i,r=0,s=!1,o=Gt?.destination){if(!Gt)return;let a=s?Gt.createOscillator():Gt.createBufferSource(),l=Gt.createBiquadFilter(),c=Gt.createGain(),h=Gt.currentTime+r;s||(a.buffer=tf),l.type="bandpass",l.Q.value=.87;let u=s?a.frequency:l.frequency;u.setValueAtTime(n,h),u.exponentialRampToValueAtTime(e,h+t),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(i,h+.015),c.gain.exponentialRampToValueAtTime(1e-4,h+t),s?a.connect(c):a.connect(l).connect(c),c.connect(o),a.start(h),a.stop(h+t+.01)}function ki(n){n==="step"&&Dn(320+Math.random()*120,100,.14,.104),n==="roll"&&Dn(950,80,.52,.31),n==="swing"&&Dn(3800,160,.32,.36,.08),n==="impact"&&(Dn(1200,80,.27,.55),Dn(161,49,.21,.22,0,!0)),n==="mine"&&(Dn(3400,490,.21,.47),Dn(1567,1450,.47,.09,0,!0),Dn(2913,2833,.29,.04,.02,!0)),n==="trade"&&(Dn(4670,1660,.19,.18),Dn(3200,2890,.31,.05,.06,!0))}function H0(n,e,t){if(!Gt||Gt.state!=="running"||document.hidden)return;if(Gt.currentTime>O0&&(O0=Gt.currentTime+1.3+Math.random(),Dn(450,210,.95,.06),e<6||e>18))for(let r=0;r<3;r++)Dn(4800,5400,.065,.008,r*.105,!0);let i=Math.hypot(9-n.x,-2-n.z);if(i<10&&Gt.currentTime>B0){B0=Gt.currentTime+2.2;let r=Gt.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,((9-n.x)*Math.cos(t)+(-2-n.z)*Math.sin(t))/Math.max(1,i))),r.connect(Gt.destination),Dn(2180,1690,.31,.035*(1-i/10),0,!0,r),Dn(950,360,.18,.3*(1-i/10),0,!1,r),setTimeout(()=>r.disconnect(),600)}}var Gt,tf,O0,B0,V0=Ge(()=>{se();O0=0,B0=0});function Q1(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function nS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),n.DefaultMaterial}function bs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Oi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iS(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function rS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sS(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sf(t.attributes):e=n.indices+":"+sf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+sf(n.targets[i]);return e}function sf(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function If(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function lS(n,e,t){let i=e.attributes,r=new Vn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=If(Po[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new L,l=new L;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=If(Po[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Rn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function q0(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Cf[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return rt.workingColorSpace!==ln&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Oi(n,e),lS(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?iS(n,e.targets,t):n})}var Ph,nt,of,af,lf,cf,hf,uf,df,ff,pf,mf,gf,xf,yf,_f,vf,Mf,bf,Sf,Y0,Qa,G0,Tf,Af,Ef,wf,Lh,eS,Rf,ei,Po,W0,X0,nf,Cf,Dr,tS,rf,aS,Pf,j0=Ge(()=>{se();Di();Th();Ph=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=lr.extractUrlBase(e);o=lr.resolveURL(c,this.path)}else o=lr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new go(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Y0){try{o[nt.KHR_BINARY_GLTF]=new Tf(e)}catch(u){r&&r(u);return}s=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new af;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Af(s,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Ef;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new wf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},of=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ln);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ar(h),c.distance=u;break;case"spot":c=new Ha(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},af=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,i){let r=[];e.color=new Se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Zt))}return Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Zt)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],ln),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Zt)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},vf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Mf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},bf=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,r.mode,r.filter),p})})}else return null}},Sf=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let x=new We,m=new L,f=new qt,y=new L(1,1,1),v=new Ir(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,f,y));for(let _ in l)if(_==="_COLOR_0"){let E=l[_];v.instanceColor=new Cr(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Tt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Y0="glTF",Qa=12,G0={JSON:1313821514,BIN:5130562},Tf=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Qa,s=new DataView(e,Qa),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===G0.JSON){let c=new Uint8Array(e,Qa+o,a);this.content=i.decode(c)}else if(l===G0.BIN){let c=Qa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Af=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Cf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Cf[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],p=Po[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,ln,d)})})}},Ef=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wf=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Lh=class extends rr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=r-t,u=(i-t)/h,d=u*u,p=d*u,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,y=1-m,v=f-d+u;for(let _=0;_!==a;_++){let E=o[x+_+a],A=o[x+_+l]*h,I=o[g+_+a],R=o[g+_]*h;s[_]=y*E+v*A+m*I+f*R}return s}},eS=new qt,Rf=class extends Lh{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return eS.fromArray(s).normalize().toArray(s),s}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},W0={9728:an,9729:_n,9984:Pc,9985:xo,9986:ps,9987:di},X0={33071:bi,33648:no,10497:wr},nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tS={CUBICSPLINE:void 0,LINEAR:is,STEP:ns},rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};aS=new We,Pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new Oa(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return bs(s,a,r),Oi(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(lr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=nf[r.type],a=Po[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new yt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=nf[r.type],c=Po[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,v=t.cache.get(y);v||(x=new c(a,f*p,r.count*p/h),v=new os(x,p/h),t.cache.add(y,v)),m=new Rr(v,l,d%p/h,g)}else a===null?x=new c(r.count*l):x=new c(a,d,r.count*l),m=new yt(x,l,g);if(r.sparse!==void 0){let f=nf.SCALAR,y=Po[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,E=new y(o[1],v,r.sparse.count*f),A=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,R=E.length;I<R;I++){let b=E[I];if(m.setX(b,A[I*l]),l>=2&&m.setY(b,A[I*l+1]),l>=3&&m.setZ(b,A[I*l+2]),l>=4&&m.setW(b,A[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=W0[d.magFilter]||_n,h.minFilter=W0[d.minFilter]||di,h.wrapS=X0[d.wrapS]||wr,h.wrapT=X0[d.wrapT]||wr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==_n,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Jt(x);m.needsUpdate=!0,d(m)}),t.load(lr.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Oi(u,o),u.userData.mimeType=o.mimeType||oS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ei,vn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new uo,vn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Bt}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=r[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ln),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Qt);let h=s.alphaMode||rf.OPAQUE;if(h===rf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===rf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ke(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==At){let u=s.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],ln)}return s.emissiveTexture!==void 0&&o!==At&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Zt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Oi(u,s),t.associations.set(u,{materials:e}),s.extensions&&bs(r,u,s),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return q0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=sS(c),u=r[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=q0(new It,c,t),r[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?nS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],f,y=c[p];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new wa(x,y):new $e(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===ei.TRIANGLE_STRIP?f.geometry=$d(f.geometry,Ka):m.mode===ei.TRIANGLE_FAN&&(f.geometry=$d(f.geometry,bo));else if(m.mode===ei.LINES)f=new Ia(x,y);else if(m.mode===ei.LINE_STRIP)f=new as(x,y);else if(m.mode===ei.LINE_LOOP)f=new Pa(x,y);else if(m.mode===ei.POINTS)f=new tr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&rS(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Oi(f,s),m.extensions&&bs(r,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&bs(r,u[0],s),u[0];let d=new Vt;s.extensions&&bs(r,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(fr.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new hs(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Oi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new We;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ca(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,m=x.node,f=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let v=0,_=d.length;v<_;v++){let E=d[v],A=p[v],I=g[v],R=x[v],b=m[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let S=i._createAnimationTracks(E,A,I,R,b);if(S)for(let D=0;D<S.length;D++)f.push(S[D])}let y=new ls(s,void 0,f);return Oi(y,r),y})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,aS)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new co:c.length>1?h=new Vt:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Oi(h,s),s.extensions&&bs(i,h,s),s.matrix!==void 0){let u=new We;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Vt;i.name&&(s.name=r.createUniqueName(i.name)),Oi(s,i),i.extensions&&bs(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of r.associations)(d instanceof vn||d instanceof Jt)&&u.set(d,p);return h.traverse(d=>{let p=r.associations.get(d);p!=null&&u.set(d,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Dr[s.path]===Dr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Dr[s.path]){case Dr.weights:c=wi;break;case Dr.rotation:c=Ri;break;case Dr.translation:case Dr.scale:c=Ci;break;default:i.itemSize===1?c=wi:c=Ci;break}let h=r.interpolation!==void 0?tS[r.interpolation]:is,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Dr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=If(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Ri?Rf:Lh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function K0(n){let e=new Map,t=new Map,i=n.clone();return $0(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function $0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)$0(n.children[i],e.children[i],t)}var Z0=Ge(()=>{se()});function J0(n,e){for(let t of e){let i=t[0];if(!i.length||i.some(s=>["__proto__","constructor","prototype"].includes(s)))throw Error("Invalid world update");let r=n;for(let s=0;s<i.length-1;s++)r=r[i[s]];t.length===1?delete r[i.at(-1)]:r[i.at(-1)]=t[1]}}var Q0=Ge(()=>{se()});function Ss(n,e,t,i,r){let s=Xi(e,t);s.trust=Math.max(-10,Math.min(10,s.trust+i)),s.notes.unshift({text:r,time:Math.floor(n.time)}),s.notes.length=Math.min(s.notes.length,7)}function ex(n){Object.assign(n,{x:n.homeX,z:n.homeZ,by:"",gone:0,fly:0,loot:!1,taken:!1,hp:2})}function Df(n,e,t){e.by="",e.fly=0,e.burst=n.time,e.loot=!0,e.gone=0,t&&(t.broken=(t.broken||0)+1,Be(n,t,"Wood splits \u2022 Y to collect the contents"))}function ix(n,e,t,i){if(i.owner==null||i.taken)return;i.taken=!0;let r=n.bots[i.owner],s=Lo(Ut(n).filter(o=>!(o.down>n.time)&&xr(e,o)),e,e.sneaking?3:8);if(!s)return Be(n,e,"Nobody saw you take "+r.name+"\u2019s cargo.");s.bark="Thief! That belongs to "+r.name+"!",s.barkUntil=n.time+4,Ss(n,e,r,-2,"You took my shipment. "+s.name+" saw it."),Ss(n,e,n.bots[r.family],-1,"You stole from my family."),$t(n,e,-80,"Witnessed theft"),Wr(n,e,t),e.inquiry={owner:i.owner,witness:s.name},Be(n,e,s.name+" raised the alarm. Bring 2 ore to the Watch archive for restitution.")}function rx(n,e){n.cargo??=cS.map(([t,i,r],s)=>({x:t,z:i,homeX:t,homeZ:i,owner:r,hp:2,weapon:s%3===0}));for(let[t,i]of n.bots.entries())i.family=t^1,i.home=[6,6,5,5,8,8,4,4,7,7][t];for(let t of n.cargo){if(t.gone){n.time>=t.gone&&ex(t);continue}if(t.by){let i=n.players[t.by];if(!i||i.zone!=="alderfall"||Qe(i)>=0||i.riding||i.duel){ex(t);continue}t.x=i.x,t.z=i.z;continue}if(t.fly){let i=t.x+t.dx*e,r=t.z+t.dz*e,s=Lo(n.foes.filter(o=>!o.dead),{x:i,z:r},1.05);if(s||!Jn(n,i,r)||Qe({x:i,z:r})>=0||t.fly<=n.time){let o=n.players[t.thrower];s&&o&&(s.stun=n.time+1.8,s.wind=0,qi(n,o,s,4)),Df(n,t,o)}else t.x=i,t.z=r}}for(let[t,i]of Object.entries(n.players)){let r=n.foes[i.grip];if(r&&r.holder===t)if(r.dead||i.zone!=="alderfall"||Qe(i)>=0||i.riding||i.gripEnd<n.time||k(i,r)>3)r.holder="",delete i.grip;else{let s=i.x+Math.sin(i.yaw)*1.1,o=i.z+Math.cos(i.yaw)*1.1;wt(s,o)&&(r.x=s,r.z=o),r.stun=n.time+.35,r.wind=0}if(i.tradePath===2&&i.quarry!=null&&i.zone==="alderfall"&&!i.duel){let s=n.foes[i.quarry];!s||s.dead?(delete i.quarry,delete i.snare):i.snare&&k(i.snare,s)<1.7&&(s.stun=n.time+4,s.wind=0,delete i.snare,delete i.quarry,Dh(n,i,2,"Caught a live wisp"),i.runes+=2)}}for(let t of n.foes)t.holder&&!n.players[t.holder]&&(t.holder="")}function sx(n,e,t){if(!e.slam||e.dead)return;let i=n.players[e.slam];if(!i||e.slamEnd<n.time){e.slam="";return}let r=e.x+(e.vx||0)*t,s=e.z+(e.vz||0)*t,o=tl(n,{x:r,z:s});(!Jn(n,r,s)||Qe({x:r,z:s})>=0||o&&!o.loot&&k(o,{x:r,z:s})<1.15)&&(o&&!o.loot&&k(o,{x:r,z:s})<1.15&&Df(n,o,i),e.vx=e.vz=0,e.slam="",qi(n,i,e,4),Be(n,i,"Collision \u2022 +4 damage"))}function ox(n,e,t){let i=tl(n,e);!i||i.loot||nx(e,i)<.2||Qe(e)>=0||(ix(n,e,t,i),i.hp-=e.k>=2?2:1,i.hit=n.time,i.hp<=0&&Df(n,i,e))}function hS(n,e,t){let i=n.foes[e.grip];if(i&&i.holder===t){i.holder="",delete e.grip,e.throws=(e.throws||0)+1,i.vx=20*Math.sin(e.yaw),i.vz=20*Math.cos(e.yaw),i.slam=t,i.slamEnd=n.time+.6,i.stun=n.time+1,qi(n,e,i,1);return}let r=Lo(n.foes.filter(s=>!s.dead&&!s.holder&&s.max<=3&&nx(e,s)>.1),e,2.4);if(!r)return Be(n,e,"Face a lesser wisp within two metres.");if(e.stamina<18)return Be(n,e,"Rest before grappling.");e.stamina-=18,e.grip=n.foes.indexOf(r),e.gripEnd=n.time+3,r.holder=t,r.wind=0,r.stun=n.time+.35,Be(n,e,"Turn with movement \u2022 H again to throw into a wall or crate")}function Dh(n,e,t,i){e.mastery??=[0,0,0,0];let r=++e.mastery[t];sn(e,25+Math.min(50,r*5)),t===0&&(e.oil=n.time+80),t===1&&(e.runes+=3,e.mana=100),t===3&&(e.blade?e.blade.dur=e.blade.max:e.tool?e.tool.dur=Math.max(8,e.tool.dur):e.tool={dur:8}),Be(n,e,i+" \u2022 "+Uh[t]+" "+r+" \u2022 "+["80s sharpened edge","Mana restored, 3 runes","2 runes","Repaired blade or crafted a pick"][t])}function Uf(n,e,t){e.tradePath===0&&e.guardMark===n.foes.indexOf(t)&&e.riposte>n.time&&(delete e.guardMark,Dh(n,e,0,"Counterstrike"))}function uS(n,e,t){let i=Qe(e),r=s=>Be(n,e,s);if(e.tradePath===0)return r(Nh[0]);if(e.tradePath===1)return i===9?(e.pattern||(e.pattern=Array.from({length:3+Math.min(4,e.mastery?.[1]||0)},()=>Math.floor(Math.random()*3))),e.glyphs=0,r(e.pattern.map(s=>Ff[s]).join(" \u2022 "))):i!==8||!e.pattern?r("Memorize a constellation at the northeast observatory."):t.startsWith("glyph")?+t.at(-1)!==e.pattern[e.glyphs]?(e.glyphs=0,r("The light goes out. Try again from the beginning.")):++e.glyphs===e.pattern.length?(delete e.pattern,Dh(n,e,1,"Constellation restored")):r("Aligned "+e.glyphs+" / "+e.pattern.length):r("Press 7 Sun, 8 Tide or 9 Thorn in order.");if(e.tradePath===2){if(i>=0)return r("Lay snares outdoors.");if(e.quarry==null){let s=n.foes.slice(0,6).filter(a=>!a.dead),o=Lo(s,e,100);return o?(e.quarry=n.foes.indexOf(o),r("Tracks marked \u2022 I to lay your snare")):r("All tracks are cold.")}return e.snare={x:e.x,z:e.z},r("Snare armed \u2022 Lead the marked wisp here")}if(i!==1||k(e,Ln(1))>2.2)return r("Stand by the coals inside Bram\u2019s smithy.");if(!e.heatAt)return e.ore<2?r("You need two ore."):(e.ore-=2,e.heatAt=n.time,e.hits=0,r("Strike with I in the gold zone."));if(Math.abs(Nf(n,e)-.72)>.14)return e.hits=0,r("Cold strike \u2022 Start the rhythm again");if(++e.hits===3)return delete e.heatAt,Dh(n,e,3,"Tempered steel");e.heatAt=n.time,r("Good strike \u2022 "+e.hits+" / 3")}function Lf(n){let e=Ur[n.tale];if(!e||n.ends?.[n.tale]!=null)return;let t=n.chapter||0,i=e[1+Math.min(t,2)],r=Ln(i);return{name:e[0],i,stage:t,...Qe(n)===i?r:{x:lt[i][0],z:lt[i][1]+lt[i][2]*3.22}}}function ax(n,e,t,i){let r=l=>Be(n,e,l),s=Qe(e);if(e.zone!=="alderfall"||e.watch||e.duel||e.riding)return r("Return to the village first.");if(i.startsWith("orderJob")||["quitJob","turnIn","ship"].includes(i))return fS(n,e,t,i);if(i==="untrack"){delete e.tale,delete e.chapter;return}if(i.startsWith("career"))return delete e.snare,delete e.quarry,e.tradePath=+i.at(-1),r(Uh[e.tradePath]+" \u2022 "+Nh[e.tradePath]);if(i.startsWith("tale")){let l=+i.at(-1);return e.ends?.[l]!=null?r("That story has ended."):(e.tale=l,e.chapter=e.pages?.[l]||0,r(Ur[l][0]+" \u2022 "+Qn[Lf(e).i]))}if(i==="practice"||i.startsWith("glyph"))return uS(n,e,i);if(i==="peace")return dS(n,e);if(i==="inspect"||i.startsWith("resolve")||i.startsWith("weigh")){let l=kf(n,e);if(s<0&&l>=0&&i==="inspect")return n.picked??={},n.picked[l]=n.time+75,e.herbs=(e.herbs||0)+1,e.gathered=(e.gathered||0)+1,e.hp=Math.min(Ct(e),e.hp+1),r("Moonflower \u2022 +1 health \u2022 "+e.herbs+" gathered");if(s===3&&e.inquiry&&i==="inspect"){if(e.ore<2)return r("Restitution requires two ore.");let x=n.bots[e.inquiry.owner];return e.ore-=2,x.load+=2,Ss(n,e,x,1,"You paid restitution at the archive."),delete e.inquiry,e.wanted=0,n.bots[7].angry===t&&(n.bots[7].angry="",n.bots[7].wind=0),r("Case closed. "+x.name+" received your ore.")}let c=Fh(e);if(c>=0&&i==="inspect"&&s<0)return e.found??=[],e.found.push(c),e.runes++,sn(e,15),e.found.length===Nr.length&&(e.cores=(e.cores||0)+2,$t(n,e,250,"Mapped every secret")),r(Nr[c][3]);if(e.tale===4&&e.chapter===1&&s===7&&k(e,Ln(7))<=2.2&&i==="inspect")return e.delivery=n.time+32,r("The parcel is warm. Stillwater Inn \u2022 32 seconds.");let h=Lf(e);if(!h)return r("Choose a story in the field journal \u2022 U");if(s!==h.i||k(e,Ln(s))>2.2)return r("Search the table inside "+Qn[h.i]);let u=Ur[e.tale];if(h.stage<2){if(h.stage===1){let x=(8+n.time/9)%24;if(e.tale===0){if(e.retry>n.time)return r("The clerk is checking your count.");if(i!=="weigh3")return i.startsWith("weigh")?(e.retry=n.time+5,r("The scales disagree. Count again in five seconds.")):r(el(n,e))}else if(i!=="inspect")return;if(e.tale===1){if((e.herbs||0)<2)return r(el(n,e));e.herbs-=2}if(e.tale===2&&!e.mastery?.[1]||e.tale===3&&!e.found?.includes(3)||e.tale===4&&!(e.delivery>n.time)||e.tale===5&&x>=5&&x<21)return r(el(n,e))}else{if(i!=="inspect")return;e.tale===4&&(e.delivery=n.time+32)}return e.pages??={},e.pages[e.tale]=++e.chapter,sn(e,15),r(u[6+h.stage])}if(!i.startsWith("resolve"))return r("Choose a side \u2022 5 "+u[8]+" or 6 "+u[9]);let d=+i.at(-1);e.ends??={},e.ends[e.tale]=d;let p=n.bots[u[4+d]],g=n.bots[u[5-d]];return Ss(n,e,p,2,u[10+d]),Ss(n,e,g,-1,u[8+d]),_i(p,g,-1),$t(n,e,d?-30:80,u[8+d]),sn(e,65),d?e.ore+=3:e.runes+=2,Object.keys(e.ends).length===Ur.length&&(e.cores=(e.cores||0)+1,sn(e,200)),delete e.tale,delete e.chapter,r(u[10+d]+" \u2022 "+(d?"3 ore":"2 runes"))}if(s>=0)return r("Head outdoors first.");if(i==="clinch")return hS(n,e,t);let o=pi(n,t),a=tl(n,e);if(o){let l=e.x+Math.sin(e.yaw)*1.46,c=e.z+Math.cos(e.yaw)*1.46;if(i==="castoff"){o.by="",o.fly=n.time+.57,o.dx=Math.sin(e.yaw)*13,o.dz=Math.cos(e.yaw)*13,o.thrower=t;return}if(!Jn(n,l,c)||Qe({x:l,z:c})>=0)return r("Face open ground to set it down.");Object.assign(o,{by:"",x:l,z:c});return}if(!a||i!=="lift")return r("Approach a wooden crate \u2022 Y to lift");if(a.loot){if(a.weapon){if(e.blade&&e.reserve)return r("Free a weapon slot first.");e.blade&&(e.reserve=e.blade),e.blade={name:"Dock knife",maker:"Quartermaster",serial:n.serial=(n.serial||0)+1,tier:0,dur:24,max:24},r("Equipped dock knife \u2022 24 durability")}else e.ore++,e.runes++,r("Salvaged ore and a rune");a.gone=n.time+110;return}ix(n,e,t,a),a.by=t,r("Y set down \u2022 H throw \u2022 Stay outdoors")}function dS(n,e){let t=n.brawl;if(!t||t.over||Qe(e)!==2)return Be(n,e,"No dispute here. Visit Stillwater Inn after dusk.");let[i,r]=t.pair.map(s=>n.bots[s]);if(!t.fight)return Be(n,e,"Wait for both rivals to arrive.");if(e.runes<1)return Be(n,e,"Offer a rune to settle their tab.");e.runes--,t.over=!0,_i(i,r,3);for(let s of[i,r])Ss(n,e,s,1,"You ended our fight at the inn.");$t(n,e,60,"Brokered peace"),sn(e,30),Be(n,e,"The rivals shake hands. Both remember you.")}function el(n,e){if(e.chapter!==1)return"";let t=(8+n.time/9)%24;switch(e.tale){case 0:return"12 sacks weigh 15 stones. Each should weigh 1. How many extra stones?";case 1:return(e.herbs||0)<2?"Gather two moonflowers. Look for violet petals beside the southern roads.":"Brew a remedy with two flowers";case 2:return e.mastery?.[1]?"Compare the restored constellation":"Restore a constellation as an Arcanist. U \u2192 Trades";case 3:return e.found?.includes(3)?"Present the recovered badge":"Recover Edda\u2019s badge west of the Watch at (19, 15).";case 4:return e.delivery>n.time?"Deliver to the inn in "+Math.ceil(e.delivery-n.time)+"s":"Parcel cold. Search Caravan house again to restart the run.";case 5:return t<5||t>=21?"Read the bronze by starlight":"Return between 21:00 and 05:00"}return""}function Oh(n,e){let t=Lf(e);if(!t||e.chapter!==1)return t;if(e.tale===3&&!e.found?.includes(3))return{...t,x:19,z:15,detour:"Watch perimeter"};if(e.tale===1&&(e.herbs||0)<2){let r=Lo(kh.map(([s,o],a)=>({x:s,z:o,i:a})).filter(s=>!(n.picked?.[s.i]>n.time)),e,100);if(r)return{...t,...r,detour:"Moonflower"}}let i=e.tale===4&&!(e.delivery>n.time)?7:e.tale===2&&!e.mastery?.[1]?e.pattern?8:9:null;return i==null?t:{...t,i,...Qe(e)===i?Ln(i):{x:lt[i][0],z:lt[i][1]+lt[i][2]*3.22}}}function lx(n){let[e,t,i,r]=n.mastery||[];return{counters:e,stars:t,traps:i,steel:r,flowers:n.gathered,ore:n.mined,hunts:n.kills,boxes:n.broken,guards:n.guards,forges:n.forged,throws:n.throws,cargo:n.shipped}}function Do(n){let e=n.charter;if(!e)return[];let t=lx(n);return Object.entries(pr[e.index][2]).map(([i,r])=>[i,Math.min(r,(t[i]||0)-(e.start[i]||0)),r])}function fS(n,e,t,i){if(i.startsWith("orderJob")){let h=Number(i.slice(8));return pr[h]?e.charter&&e.charter.index!==h?Be(n,e,"Finish this job or abandon it first."):(e.charter??={index:h,start:lx(e),at:n.time},Be(n,e,pr[h][0]+" \u2022 U to see the requirements")):void 0}if(i==="quitJob")return delete e.charter,Be(n,e,"Job abandoned");if(i==="ship"){let h=pi(n,t);return!h||k(e,{x:-9,z:-2})>3?Be(n,e,"Take an intact crate to the guild entrance."):h.owner!=null?Be(n,e,"The guild refuses marked cargo."):(h.by="",h.gone=n.time+125,e.shipped=(e.shipped||0)+1,n.bots[0].load++,sn(e,10),Be(n,e,"Guild received your crate."))}if(!e.charter||Qe(e)!==0||k(e,Ln(0))>2.2)return Be(n,e,"Collect your reward at the guildhall table.");if(Do(e).some(([,h,u])=>h<u))return Be(n,e,"Job unfinished \u2022 Check U");let{index:r,at:s}=e.charter,[o,a]=pr[r],l=Math.ceil(n.time-s);e.records??={},e.records[r]=Math.min(e.records[r]??1/0,l),n.bestRuns??={},(!n.bestRuns[r]||n.bestRuns[r].seconds>l)&&(n.bestRuns[r]={seconds:l,kin:e.k});let c=Ut(n).find(h=>h.name===a);c&&Ss(n,e,c,1,"You completed "+o+"."),delete e.charter,sn(e,70),e.runes+=2,!e.warden&&Object.keys(e.records).length===pr.length&&(e.warden=!0,e.cores=(e.cores||0)+3,$t(n,e,500,"Ward of Alderfall")),Be(n,e,o+" \u2022 "+l+"s \u2022 "+a+" remembers \u2022 2 runes")}var cS,tx,Lo,pi,tl,nx,Uh,Nh,Nf,Ff,Ur,Nr,Fh,kh,kf,pr,nl,Bh=Ge(()=>{se();Rt();Ro();vi();yr();Fs();cS=[[-3,14],[4,13,0],[8,6,1],[-12,10,2],[12,-10],[18,8,8],[-17,-7],[9,20],[3,24,9],[-7,-11,3],[16,-20],[-20,16,6]],tx=n=>typeof n=="string"&&/^(orderJob(?:[0-9]|1[0-5])|quitJob|turnIn|ship|weigh[234]|lift|castoff|clinch|inspect|resolve[01]|career[0-3]|practice|glyph[0-2]|untrack|tale[0-5]|peace|sweep|lunge)$/.test(n),Lo=(n,e,t)=>n.filter(i=>k(e,i)<t).sort((i,r)=>k(e,i)-k(e,r))[0],pi=(n,e)=>n.cargo?.find(t=>t.by===e),tl=(n,e)=>Lo((n.cargo||[]).filter(t=>!t.by&&!t.gone&&!t.fly),e,2.15),nx=(n,e)=>Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.yaw);Uh=["Vanguard","Arcanist","Tracker","Blacksmith"],Nh=["Perfect guard with F, then hit the staggered wisp before the opening closes.","At the observatory memorize the sequence. Repeat it at the frost chapel.","Scout a live wisp, set a snare with I and lure it across your trap.","Take two ore to Bram\u2019s coals. Strike three times in the gold zone."];Nf=(n,e)=>.5+.5*Math.sin((n.time-e.heatAt)*(2.4+(e.hits||0)*.55)),Ff=["Sun","Tide","Thorn"];Ur=[["The flour tax",6,0,2,0,8,"Tova found black sand in the bread. Someone has been weighing sacks down.","The receipt bears Moss\u2019s mark. His debt comes due tonight.","Expose the false weights","Erase the invoice","The bakers get their flour back.","Moss slips you three ore under the table."],["A coat for two",5,4,8,3,2,"Iris stitched two names into one coat. The lining smells of medicine.","Oren sold the winter cloth to pay for his sister\u2019s cure.","Give the coat to Iris","Protect Oren\u2019s secret","Iris sends a wool wrap for the pass.","Oren keeps his job and shares his ore."],["The counterfeit star",9,1,0,5,4,"A brass star spins against the sky. Someone filed off the maker\u2019s name.","Sable forged an omen to keep Pip from the northern ruins.","Show Pip the forgery","Keep the warning alive","Pip redraws a true chart.","Sable packs provisions for your silence."],["The drowned patrol",3,8,4,6,7,"Edda\u2019s name appears among the dead. She signed the next page herself.","Finn made his sister disappear from the rolls to save her from conscription.","Restore her name","Leave her off the rolls","Edda can hold land again.","Finn entrusts you with the patrol cache."],["The last delivery",7,2,5,9,8,"An unopened parcel hums when it faces the inn. Vale was paid twice to lose it.","The parcel holds the deed to the weaver\u2019s lodge. Moss has a buyer.","Return the deed","Sell it to Moss","The loom stays in the family.","A buyer claims the old loom."],["A bell without a tongue",2,9,1,1,3,"A splinter of bronze vibrates under a floorboard at midnight.","Iris hid the bell clapper to stop the guild calling miners back into the dark.","Recast the clapper","Melt it into picks","Rune hears the dawn bell again.","Iris distributes the new tools."]],Nr=[[-24,14,"Below the mill","A wet note reads \u201CMoss counts stones as grain.\u201D"],[-29,-1,"Bridge keeper","Three toll tokens sit beneath a loose plank."],[2,-31,"Before the bell","A bronze shaving still hums in your palm."],[19,15,"Watch perimeter","A brass badge bears Edda\u2019s name."],[-16,19,"Fence post","Tova scratched six unpaid names into the post."],[14,22,"Caravan gate","An empty sleeve carries the scent of moon tea."],[0,29,"Southern road","A cartwheel hides the old guild seal."],[24,-12,"Fallen lantern","A folded chart shows a star made of brass."],[-10,-24,"Broken ground","A stone marked with both siblings\u2019 initials."],[12,5,"The eastern wall","A merchant\u2019s purse contains a tiny rune."],[-16,-11,"Last call","The innkeeper keeps a list of every fight."],[31,12,"Outer trail","The last page of a child\u2019s atlas."]];Fh=n=>Nr.findIndex(([e,t],i)=>!n.found?.includes(i)&&Math.hypot(e-n.x,t-n.z)<2);kh=[[-20,12],[19,20],[-7,24],[16,-11],[-13,-12],[8,17],[2,-11]],kf=(n,e)=>kh.findIndex(([t,i],r)=>!(n.picked?.[r]>n.time)&&Math.hypot(e.x-t,e.z-i)<1.85);pr=[["Winter kitchen","Tova",{flowers:3,ore:2}],["Road clearance","Finn",{hunts:3,boxes:2}],["Night school","Pip",{stars:1,flowers:2}],["Ring of iron","Bram",{ore:4,steel:1}],["Live specimens","Edda",{traps:2,hunts:1}],["On the barricade","Kest",{guards:2,counters:1}],["Dock salvage","Vale",{boxes:4,ore:3}],["Brightwater","Orla",{flowers:4,stars:1}],["The apprentice","Iris",{steel:2,forges:1}],["Hunter\u2019s moon","Sable",{traps:3,guards:2}],["Broken chain","Oren",{throws:3,hunts:3}],["A loaded cart","Rune",{cargo:2,ore:4}],["The long watch","Finn",{counters:2,throws:2,traps:1}],["Winter stock","Moss",{cargo:3,flowers:4,steel:1}],["Twin beacons","Anwen",{stars:2,forges:1,hunts:3}],["Keeper of the road","Lark",{steel:1,stars:1,traps:1,counters:1}]],nl={flowers:"flowers gathered",ore:"veins mined",hunts:"kills",boxes:"crates broken",stars:"constellations",steel:"tempers",traps:"captures",guards:"perfect guards",counters:"counters",forges:"blades forged",throws:"wisp throws",cargo:"crates to the guild"}});function hx(){return{time:0,players:{},stock:hn.map(()=>0),cash:{Elders:60,Guild:12,Smith:18,Hero:0},log:["The elders issued 90 crowns."],phase:0,clock:0,owner:"",stage:0,trade:0,bots:["Tova","Rune","Oren","Iris","Sable","Pip","Edda","Finn","Moss","Vale"].map((n,e)=>({name:n,x:[-15,14,-19,-9,16,9,-22,22,-6,7][e],z:[5,2,11,0,16,1,16,12,4,5][e],k:e%4,yaw:0,wait:e*.6,dest:-1,load:0,purse:0,job:e<3?"Miner":e<6?"Courier":e<8?"Scout":"Trader"})),foes:[[-11,11],[12,10],[-23,20],[22,18],[14,-24],[-12,-25],[0,-28]].map(([n,e],t)=>({x:n,z:e,ox:n,oz:e,hp:t===6?12:3,max:t===6?12:3,dead:0,cd:0,yaw:0}))}}function ux(n,e,t){n.players[e]={x:0,z:16,k:t,yaw:Math.PI,hp:6,ore:0,runes:0,coins:0,works:0,kills:0,secret:0,craft:0,smith:0,inv:0,act:"",left:0,combo:0,last:-5,msg:"Lark \u2022 Six miners never got paid. Find their stamp in the blue ore.",until:n.time+5}}function ti(n,e){n.log.unshift(e),n.log.length=Math.min(9,n.log.length)}function Of(n,e){let t=jn.map(([o,a,l],c)=>({x:a,z:l,name:o,i:c}));hn.forEach(([o,a],l)=>{n.stock[l]<=0&&t.push({x:o,z:a,name:"Rune ore",i:l})});for(let o of n.bots)t.push({name:o.name,x:o.x,z:o.z,bot:o});let i=o=>o.sort((a,l)=>k(a,e)-k(l,e))[0],r=e.coins>=6?t[2]:e.ore>=2&&e.runes?t[0]:i(t.filter(o=>o.name==="Rune ore"))||t[0];return e.secret===1&&(r=t[4]),e.craft===1&&e.secret!==1&&(r=t[3]),{here:i(t.filter(o=>!o.bot&&k(o,e)<(o.name==="Rune ore"&&e.k===1?4:2.5)))||i(t.filter(o=>o.bot&&k(o,e)<2)),target:r}}function mS(n,e,t,i){if(!i||k(i,e)>4.2)return;let r=n.locals?.find(a=>a.site===i.i&&a.job===i.name);if(r&&(r.down>n.time||e.bonds?.[r.name]?.attacks||e.bonds?.[r.name]?.trust<=-3))return Un(n,e,r.name+" is unavailable \u2022 R to make peace");let s=n.cash,o=a=>Un(n,e,a);if(i.bot)return gu(n,e,t,n.bots.find(a=>a.name===i.name),"talk");switch(i.name){case"Rune ore":if(n.stock[i.i]>0)return o("This vein is depleted");let a=!e.case;a&&(e.case=1),n.stock[i.i]=26,e.tool?.dur&&(e.ore++,e.tool.dur--),e.mined=(e.mined||0)+1,sn(e,12),n.era==="Golden"&&e.mined%6===0&&e.ore++,e.ore+=e.k===3?2:1,e.runes++,o(a?"You found an iron stamp. Take it inside Bram\u2019s smithy.":"+"+(e.k===3?2:1)+" ore    +1 rune");break;case"Guild":if(n.phase||s.Guild<6)return o("A blade is in production. Try the forge.");if(s.Elders<12)return o("Treasury low \u2022 Return crowns to the elder");if(e.ore<2||!e.runes)return o("Bring two ore and a rune for six crowns");e.ore-=2,e.runes--,s.Guild-=6,e.coins+=6,e.contracts=(e.contracts||0)+1,$t(n,e,e.contracts<12?100:15,"Fair contract"),sn(e,30),n.phase=1,n.clock=5,n.owner=t,ti(n,"Guild paid "+t+" 6 crowns for rune ore."),o("6 crowns earned \u2022 Help the smith or fund the village");break;case"Forge":n.phase===2?(n.clock=0,e.smith++,ti(n,t+" tempered the blade."),e.craft?o("Tempered blade \u2022 +1 damage"):(e.craft=1,o("Hidden craft \u2022 Quench the blade at the Sunwell"))):o(n.phase===1?"The courier is on the way.":"Help during forging to improve your blade.");break;case"Elder":if(e.coins<6)return o("Invest six crowns to grow the village");e.coins-=6,e.works++,sn(e,45),$t(n,e,e.works<=6?250:50,"Public works"),Jd(n,t,ti),o(["Market raised","Tool stall opened","The beacon burns"][n.stage-1]||"Patrol funded");break;case"Sunwell":if(e.hp=Ct(e),e.craft===1){e.craft=2,e.hp=Ct(e),o("Wellsteel \u2022 Maximum health increased to 8"),ti(n,t+" discovered wellsteel.");break}e.kills&&!e.secret?(e.secret=1,o("Hidden oath \u2022 Carry 3 runes to the north bell")):o("Health restored \u2022 The water remembers fallen wisps");break;case"North bell":if(zp(n,e,t))return;if(e.secret!==1)return o("The bell is silent. Seek Sable or the Sunwell.");if(e.runes<3||!n.foes[6].dead)return o("Slay the guardian and bring 3 runes");e.runes-=3,e.secret=2,ti(n,t+" became a Dawnkeeper."),o("Dawnkeeper \u2022 Your blade now strikes twice as hard");break;case"Watch":o("Find Sable after defeating a wisp.");break}}function Fr(n,e,t){n.act=e,n.left=t,n.hit=!1,n.duration=t}function gS(n,e,t,i){let r=e.shot;if(!r)return;if(r.x+=r.dx*i,r.z+=r.dz*i,r.until<=n.time||!wt(r.x,r.z,.05)||k(r,e)>17){e.shot=null;return}if(hu(n,e,t,r)||yu(n,e,t,r)){e.shot=null;return}if(e.duel)return;let s=n.foes.find(o=>!o.dead&&k(r,o)<.94);s&&(qi(n,e,s,r.damage),r.freeze&&(s.slow=n.time+3,s.stun=n.time+1.2,s.wind=0),e.shot=null)}function xS(n,e,t,i,r){if(M0(n,e,i))return;if(Xd(n,e),gS(n,e,t,r),e.zone==="arena"&&["swap","duel","rift","call"].includes(i.action)&&(i.action=""),e.watch&&n.war&&i.action!=="spectate"&&(i.action="",i.x=i.z=0),e.sneaking&&(i.run=!1),e.inv=Math.max(0,(e.inv||0)-r),e.left=Math.max(0,(e.left||0)-r),Fp(n,e,t,i,r),Lp(i.action)&&Dp(n,e,i.action),Kp(n,e,i.action,r),Yp(n,e,t,i.action),ru(e,r,i.action==="jump"&&e.left<=0,(c,h)=>Jn(n,c,h)),e.tradePath??=e.k,tx(i.action)){if(i.action==="sweep"||i.action==="lunge"){if(e.zone!=="alderfall"||e.duel||Qe(e)>=0||e.left>0||pi(n,t))return;if(e.stamina<15)return Un(n,e,"Catch your breath");if((i.x||i.z)&&(e.yaw=Math.atan2(i.x||0,i.z||0)),e.stamina-=15,e.tech=i.action,e.combo=i.action==="sweep"?1:0,Fr(e,"attack"+e.combo,e.tech==="sweep"?.68:.5),e.tech==="lunge"){let c=Math.min(2.5,...n.foes.filter(u=>!u.dead&&Math.cos(mn(e,u)-e.yaw)>.87).map(u=>k(e,u))),h=Math.max(0,c-1.2)*7;e.vx=Math.sin(e.yaw)*h,e.vz=Math.cos(e.yaw)*h}return}(e.left<=0||!["lift","clinch","castoff"].includes(i.action))&&ax(n,e,t,i.action);return}if(pi(n,t)&&["strike","hurt","roll"].includes(i.action))return Un(n,e,"H to throw the crate or Y to set it down");if(i.action==="use"&&e.left<=0&&wo(n,e)){b0(n,e,t),e.riding||Fr(e,"social",.55);return}if(Qe(e)>=0&&(i.action==="use"||i.action==="hurt"||i.action?.includes(":"))){Un(n,e,"Approach the worktable or step outside");return}if(e.zone==="abyss"&&i.action==="use"&&(i.action=""),i.action==="skill3"&&e.k===0&&e.diplomat>n.time&&(i.action="parry"),i.action==="call"&&Hp(n,e,t),e.left<=0&&e.socialQueue&&(i.action=i.action||e.socialQueue,e.socialQueue=""),i.action?.startsWith("inscribe:"))return;if(i.action?.includes(":")){let[c,h]=i.action.split(":"),u=Ut(n)[Number(h)];if(!u)return;if(c==="visit"){k(e,u)<=3.3&&!u.angry&&(u.busy=n.time+8,u.yaw=Math.atan2(e.x-u.x,e.z-u.z));return}if(e.left>0){e.socialQueue=i.action;return}if(c==="hurt")i.action="hurt",e.target=u.name;else{if(c!=="buy"&&k(u,e)>3.3)return;if(e.yaw=Math.atan2(u.x-e.x,u.z-e.z),c==="hand"&&k(e,u)>1.02&&!u.angry){let d=u.x-Math.sin(e.yaw)*1.02,p=u.z-Math.cos(e.yaw)*1.02;Jn(n,d,p)&&(e.x=d,e.z=p)}gu(n,e,t,u,c),u.angry||(u.busy=n.time+1),Fr(e,"social",.75);return}}if(i.action==="hurt"&&e.left<=0){let c=Ut(n).find(h=>h.name===e.target)||vl(n,e,2.9);if(e.target="",!c||k(c,e)>2.95||c.down>n.time)return Un(n,e,"Move within striking reach of a standing villager");e.yaw=Math.atan2(c.x-e.x,c.z-e.z),e.victim=c.name,e.combo=0,Fr(e,"attack0",.58)}if(i.action==="trade"&&e.deeds>-1e3){let c=e.talents?.merchant?3:2,h=n.bots.find(u=>u.job==="Merchant"&&k(e,u)<3&&u.purse>=c&&!(u.down>n.time)&&!e.bonds?.[u.name]?.attacks&&!(e.bonds?.[u.name]?.trust<0));h&&e.ore?(e.ore--,h.load++,h.purse-=c,e.coins+=c,h.deals++,e.sales=(e.sales||0)+1,ti(n,h.name+" bought ore from "+t+" for "+c+"."),Un(n,e,"Sold one ore for "+c+" crowns")):Un(n,e,"Bring ore to a merchant with 2 crowns")}if(e.left>0&&e.left<.29&&["strike","roll","parry"].includes(i.action)&&(e.queue=i.action),e.left<=0&&e.queue&&(i.action=i.action||e.queue,e.queue=""),i.action==="parry"&&e.act?.startsWith("attack")&&e.hit&&(e.left=0,e.queue=""),e.left<=0){e.act="",e.moving=0;let c=i.x||0,h=i.z||0;Math.hypot(c,h)&&(e.yaw=Math.atan2(c,h),e.moving=i.run?2:1);let d={parry:8,roll:17,strike:[10,0,8,14][e.k]}[i.action]||0;if(e.stamina<d){Un(n,e,"Catch your breath");return}if(e.stamina-=d,i.action==="parry"){let p=n.foes.filter(g=>!g.dead&&k(e,g)<4).sort((g,x)=>k(g,e)-k(x,e))[0];n.players[e.duel]?e.yaw=mn(e,n.players[e.duel]):p&&(e.yaw=mn(e,p)),Fr(e,"parry",.64)}else if(i.action==="strike"){if(e.k===1&&e.shot)return Un(n,e,"Let the spell land");e.combo=n.time-e.last<1.4?(e.combo+1)%3:0,e.last=n.time;let p=n.foes.filter(g=>!g.dead&&k(e,g)<(e.k===1?10:3.6)).sort((g,x)=>k(g,e)-k(x,e))[0];n.players[e.duel]?e.yaw=mn(e,n.players[e.duel]):p&&(e.yaw=mn(e,p)),Fr(e,"attack"+e.combo,Wi[e.k].beats[e.combo]/(e.fury>n.time?1.35:1))}else if(i.action==="roll")Fr(e,"roll",.64),e.inv=.5;else if(i.action==="use"){let{here:p}=Of(n,e);p?(e.yaw=mn(e,p),e.q=p,Fr(e,p.name==="Rune ore"?"mine":p.name==="Forge"?"hammer":"use",.85)):Un(n,e,"Move closer to a person or crystal")}}e.act&&(e.moving=0);let s=e.act==="roll"?6.7:e.k!==1&&e.act.startsWith("attack")&&!e.hit&&n.foes.some(c=>!c.dead&&k(e,c)>1.65&&k(e,c)<4)?e.k===2?4:2.4:e.moving===2?e.k===0?8.4:7:e.moving?3.6:0;e.sneaking&&(s*=.48),pi(n,t)&&(s*=.57),s*=1+Math.min(.4,wn(e,"AGI")*.012);let o=e.act?1:Math.min(1,r*(s?14:18));e.walkX=(e.walkX||0)*(1-o)+Math.sin(e.yaw)*o*s,e.walkZ=(e.walkZ||0)*(1-o)+Math.cos(e.yaw)*o*s;let a=e.x+r*e.walkX,l=e.z+r*e.walkZ;if(e.slope=Math.atan2(et(a,l)-et(e.x,e.z),Math.hypot(a-e.x,l-e.z))*180/Math.PI,e.grounded&&e.slope>42&&(a=e.x,l=e.z),Jn(n,a,e.z)&&(e.x=a),Jn(n,e.x,l)&&(e.z=l),s&&Qe(e)<0)for(let c of Ut(n)){let h=k(e,c);if(h>0&&h<.82&&!(c.down>n.time)){let u=mn(c,e),d=c.x+Math.sin(u)*.82,p=c.z+Math.cos(u)*.82;(e.moving===2||e.act==="roll")&&Math.cos(e.yaw-mn(e,c))>.35&&_0(n,e,t,c),Jn(n,d,p)&&(e.x=d,e.z=p)}}if(e.act&&!e.hit&&e.left<=e.duration*.49)if(e.hit=!0,e.victim)kp(n,e,t,Ut(n).find(c=>c.name===e.victim)),e.victim="";else if(e.act.startsWith("attack")){let c=e.tech;if(delete e.tech,e.zone==="alderfall"&&!e.duel&&!n.foes.some(h=>!h.dead&&k(e,h)<3.6&&Math.cos(mn(e,h)-e.yaw)>0)&&ox(n,e,t),c){for(let h of n.foes)!h.dead&&k(e,h)<(c==="sweep"?3:3.6)&&Math.cos(mn(e,h)-e.yaw)>(c==="sweep"?-.45:.87)&&(Uf(n,e,h),qi(n,e,h,c==="sweep"?1:2),h.slam=t,h.slamEnd=n.time+.45,h.wind=0,h.stun=n.time+.55,h.vx=Math.sin(mn(e,h))*13,h.vz=Math.cos(mn(e,h))*13);return}if(e.k===1){let h=e.combo===2||e.blade?.rune==="Frost"&&e.blade.dur>0,u=(2+(e.smith?1:0)+(e.combo===2?1:0))*(e.secret===2?2:1)+Math.floor(wn(e,"MAG")/4)+(e.blade?.dur?1+Math.floor(e.blade.tier/2):0)+(e.riposte>n.time?4:0);e.shot={x:e.x,z:e.z,dx:Math.sin(e.yaw)*19,dz:Math.cos(e.yaw)*19,until:n.time+.63,power:Gr(n,e),damage:u,freeze:h},e.blade?.dur&&e.blade.dur--,e.riposte=0;return}hu(n,e,t),yu(n,e,t),e.k===3&&e.combo===2&&(e.px=e.x,e.pz=e.z,e.pulse=n.time+.8),e.blade?.dur&&e.blade.dur--;for(let h of n.foes)if(!h.dead&&k(e,h)<(e.k===3&&e.combo===2?3.8:3.05)&&(e.k===3&&e.combo===2||Math.cos(mn(e,h)-e.yaw)>.03)){let u=((e.k===2||e.k===3?2:1)+(e.smith?1:0)+(e.combo===2?1:0))*(e.secret===2?2:1)+(e.riposte>n.time?4:0)+(e.talents?.hunter?1:0)+(e.oil>n.time?2:0);if(e.blade?.dur&&(u+=1+Math.floor(e.blade.tier/2)),u+=Math.floor(wn(e,"STR")/4)+Math.min(3,Math.floor((e.blade?.echo||0)/5)),e.blade?.cursed&&e.blade.dur&&e.zone==="abyss"&&(u+=2),Object.values(n.players).some(d=>d.banner?.until>n.time&&k(d.banner,e)<5)&&u++,e.blade?.dur){let d=qo(e);u=d<0?1:u+d,e.blade.rune==="Leech"&&(e.hp=Math.min(Ct(e),e.hp+1)),e.blade.rune==="Frost"&&(h.slow=n.time+4)}if(h.crit=Math.random()<Math.min(.4,(wn(e,"AGI")+wn(e,"DEX"))*.008),h.crit&&(u*=2),h.stun>n.time?u*=2:h.kind==="Sentinel"&&(u=Math.max(1,u-1)),h.poise=Math.max(0,(h.poise??(h.max>3?8:3))-(e.combo===2?5:e.k===3?3:1)-Math.floor(wn(e,"STR")/5)),Uf(n,e,h),qi(n,e,h,u),h.poise===0||e.riposte>n.time){let d=e.k===2?16:8;h.vx=Math.sin(mn(e,h))*d,h.vz=Math.cos(mn(e,h))*d,h.wind=0,h.cd=1.1,h.stun=n.time+2}}e.riposte=0}else e.act!=="social"&&e.act!=="roll"&&e.act!=="parry"&&(mS(n,e,t,e.q),delete e.q)}function Bf(n,e,t){if(jo(n),n.market??=[],n.time+=t,jp(n,t),Pp(n),n.stage>=2&&n.time>=(n.orderAt||0)){n.orderAt=n.time+35;let r=n.market.find(s=>xl(n,Hr(n,s.owner))&&s.item&&s.item.dur>=40&&n.cash.Elders>=s.price+24);r&&(n.cash.Elders-=r.price,r.till=r.price,ti(n,"Watch bought "+r.item.name+" for "+r.price),r.item=null)}rx(n,t),v0(n,t),n.stock=n.stock.map((r,s)=>r>0&&r<=t&&Object.values(n.players).some(o=>k(o,pS(hn[s]))<1.2)?.5:Math.max(0,r-t));for(let[r,s]of Object.entries(n.players)){let o=e[r]||{};xS(n,s,r,o,t),o.action=""}Bp(n,t),N0(n,t,ti);let i=n.cash;n.clock-=t,n.phase&&n.clock<=0&&(n.phase===1?(i.Smith-=9,i.Guild+=9,n.phase=2,n.clock=10,ti(n,"Smith bought guild supplies for 9.")):n.phase===2?(i.Elders-=12,i.Hero+=12,n.phase=3,n.clock=2,ti(n,"Elders released 12 for patrol.")):n.phase===3?(i.Hero-=12,i.Smith+=12,n.phase=4,n.clock=5,ti(n,"Hero bought a blade for 12.")):(i.Guild-=3,i.Smith-=3,i.Elders+=6,n.phase=0,n.openAt=n.time+9,ti(n,"Guild and smith returned 6 in duties.")));for(let[r,s]of n.foes.entries()){if(s.kind??=["Cinder","Briar","Sentinel"][r%3],r===6&&(s.kind=n.invasion?"Ash sovereign":"Bell guardian"),s.flash=Math.max(0,(s.flash||0)-t),s.poise??=s.max>3?8:3,s.stun&&n.time>=s.stun&&(s.poise=s.max>3?8:3,s.stun=0),s.dead&&s.summon)continue;if(s.dead){s.orb=null,s.dead=Math.max(0,s.dead-t),s.dead||(s.poise=s.max>3?8:3,s.enraged=!1,s.hp=s.max,s.x=s.ox,s.z=s.oz);continue}if(sx(n,s,t),(s.vx||s.vz)&&ru(s,t,!1),s.stun>n.time)continue;if(s.cd-=t,s.orb){let c=s.orb;if(c.x+=c.dx*t,c.z+=c.dz*t,c.end<n.time||!wt(c.x,c.z)){s.orb=null;continue}if(!Object.values(n.players).some(h=>k(c,h)<.85))continue;s.wind=.001}if(s.wind>0){if(s.wind-=t,s.wind<=0){if(s.cast&&!s.orb){s.cast=!1,s.orb={x:s.x,z:s.z,dx:Math.sin(s.yaw)*7,dz:Math.cos(s.yaw)*7,end:n.time+1.4};continue}let c=s.orb||s,h=s.orb?.95:s.radius;s.orb=null,s.cd=s.enraged?.25:s.max>3?1.1:1.55;for(let u of Object.values(n.players)){if(u.riding||Qe(u)>=0||u.duel||k(u,{x:6,z:8})<3||k(c,u)>h||u.y>et(u.x,u.z)+1||u.inv>0)continue;if(u.act==="parry"&&u.left>.24-Math.min(.14,wn(u,"DEX")*.004)-(u.hidden.Composure?.015:0)){u.guardMark=r,u.guards=(u.guards||0)+1,s.poise=0,s.stun=n.time+2,u.diplomat>n.time&&(u.mana+=18),Ls(n,u),s.cd=2,s.flash=.21,s.damage=0,Un(n,u,"Perfect guard \u2022 Strike now for +4 damage");continue}if(Up(n,u)){u.inv=.6,Un(n,u,"Shielded by a Vanguard");continue}let d=s.max>3||s.kind==="Sentinel"?2:1;u.hidden.Indomitable&&u.hp<=Ct(u)/4&&(d=1),u.armor?.dur&&(u.armor.dur--,u.armor.dur%3===0&&d--),u.blade?.dur&&u.blade.rune==="Ward"&&!(u.ward>n.time)&&(d=0,u.ward=n.time+12),u.hp-=d,u.inv=1,u.vx=Math.sin(s.yaw)*7,u.vz=Math.cos(s.yaw)*7,u.hp<=0&&(u.falls=(u.falls||0)+1,u.x=0,u.z=16,u.hp=Ct(u),u.inv=3,Un(n,u,"The watch rescued you \u2022 Bag intact"))}}continue}let o=Object.values(n.players).filter(c=>!c.riding&&Qe(c)<0&&!c.duel&&k(c,{x:6,z:8})>=3&&Math.hypot(s.ox-c.x,s.oz-c.z)<8).sort((c,h)=>k(c,s)-k(h,s))[0],a=o||{x:s.ox,z:s.oz};s.yaw=mn(s,a);let l=(s.kind==="Briar"?3.35:s.kind==="Sentinel"?1.3:2)*(s.slow>n.time?.3:1);if(o&&s.kind==="Cinder"&&k(s,o)>2.6&&k(s,o)<7&&s.cd<=0){s.cast=!0,s.wind=.65,s.radius=1;continue}if(k(s,a)>(o?s.kind==="Cinder"?3:1.35:.15)){let c=s.x+Math.sin(s.yaw)*t*l,h=s.z+Math.cos(s.yaw)*t*l;wt(c,h)&&(s.x=c,s.z=h)}else o&&s.cd<=0&&(s.cast=!1,s.radius=s.enraged?4:s.max>3||s.kind==="Cinder"?3.4:2.15,s.wind=s.enraged?.55:s.max>3||s.kind==="Sentinel"?.9:.68)}}var pS,mn,cx,Un,zf=Ge(()=>{se();Bh();Ro();Ds();yl();Is();Fs();Qo();Rt();yr();vi();ef();Rt();Rt();pS=([n,e])=>({x:n,z:e}),mn=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),cx=["Human","Elf","Beastman","Dwarf"];Un=(n,e,t)=>{e.msg=t,e.until=n.time+3.6}});function dx(n,e,t,i,r,s,o){let d=lt.map(([m,f,y,v],_)=>{let E=t(n),A=t(E,m,et(m,f),f);A.scale.setScalar(y);let I=[2447728,11289634,9449800,2705514,1798496,8666227,11885863,5796397,4487866,4734601][_];for(let R=-6;R<=6;R++)e(A,R%2?11892552:11430979,R*.5,.015,0,.49,.06,5);e(A,15979424,0,.065,.43,2.66,.022,2.92),e(A,I,0,.081,.43,2.5,.02,2.74);for(let R of[-1,1]){e(A,16760409,R*1.09,.096,.43,.035,.012,2.6),e(A,15979424,R*3.1,1.42,0,.26,2.84,5.02),e(A,5452838,R*3.1,2.88,0,.3,.18,5);for(let b of[-2.3,0,2.3])e(A,5452838,R*3,1.45,b,.19,2.9,.22);for(let b of[-1.36,-.45,.46,1.37])if(e(A,5452838,R*2.61,.47,b,.78,.93,.84),e(A,9982768,R*2.61,.97,b,.85,.12,.87),R===1&&b>0)e(A,15979424,2.61,1.1,b,.74,.23,.82),e(A,I,2.61,1.23,b,.78,.07,.84);else for(let S=-1;S<=1;S++)e(A,[5405801,9975859,14259766][S+1],R*2.61,1.19,b+S*.22,.35,.38,.15)}e(A,13933673,0,1.55,-2.43,6.4,3.1,.22);for(let R of[-2.9,-1.45,1.45,2.9])e(A,5452838,R,1.55,-2.27,.15,3.1,.21);for(let R of[-1,1]){e(A,5452838,R*2.15,1.94,-2.24,1.04,1.36,.1);for(let b of[-1,1])e(A,16760409,R*2.15+b*.22,1.94,-2.16,.33,1.14,.065)}e(A,5452838,0,3.06,-2.28,6.5,.15,.3),e(A,I,0,1.94,-2.22,1.64,2.13,.13),e(A,16760409,0,2.16,-2.13,.62,.62,.05,r,.785),e(A,I,0,2.16,-2.09,.36,.36,.05,r,.785);for(let R of[-1,1])e(A,5452838,R*.99,.48,-1.35,.24,.95,.8);if(e(A,9982768,0,.98,-1.35,2.52,.17,1),_===1||_===8){e(A,3686480,0,1.13,-1.4,2.22,.2,.82);for(let R=-4;R<=4;R++)e(A,R%2?16013080:16758292,R*.19,1.33,-1.39,.16,.23+.12*Math.cos(R*3),.21,o)}else{e(A,6103332,0,1.11,-1.35,1.37,.1,.78);for(let R of[-1,1]){e(A,16772532,R*.31,1.18,-1.35,.61,.065,.7,r,R*.11);for(let b=0;b<4;b++)e(A,5452838,R*.31,1.222,-1.61+b*.135,.39,.015,.024)}e(A,16760409,.98,1.24,-1.4,.11,.32,.11,s)}if(_===2||_===7)for(let R of[-1,1]){e(A,9982768,R*1.77,.55,-1.61,.44,1.1,.44,s);for(let b of[.2,.87])e(A,3686480,R*1.77,b,-1.61,.46,.105,.46,s);_===2&&e(A,16760409,R*1.77,1.27,-1.61,.116,.33,.116,s)}if(_===9||_===8)for(let R=0;R<13;R++){let b=R*2.4,S=.7+Math.sin(R)*.19;e(A,_===9?16760409:12449791,Math.cos(b)*S,2.16+Math.sin(b)*S,-2.02,.065,.065,.065,o)}if(_===4||_===6||_===5)for(let R=-1;R<=1;R++){let b=_===6?14719043:_===5?[12998211,3249538,6776225][R+1]:4434580;e(A,b,R*.42,1.38,-1.26,.2,.25,.19,_===6?o:s),_===4&&e(A,b,R*.42,1.62,-1.26,.074,.3,.074,s)}if(_===3)for(let R of[-1,1])e(A,12241876,R*.55,2,-2,.095,1.72,.08,r,R*.56);return i(E),E}),p=t(n),g=[];for(let m=-4;m<=4;m++)e(p,m%2?9982768:5452838,m*.26,.86,0,.25,.19,1.25);for(let m of[-1,1]){e(p,5452838,m*1.06,1.09,0,.14,.51,1.25);for(let f of[-1,1]){let y=t(p,f*.77,.45,m*.68);g.push(y);let v=e(y,3686480,0,0,0,.46,.15,.46,s);v.rotation.x=Math.PI/2;for(let _=0;_<4;_++)e(y,9982768,0,0,m*.085,.78,.067,.066,r,_*.785);e(y,16760409,0,0,m*.13,.15,.15,.11,o)}e(p,16760409,0,.78,m*.64,1.45,.048,.04)}e(p,3044212,.57,1.34,0,.57,.75,.65,o),e(p,15117175,.57,1.79,0,.35,.36,.35,o),e(p,10240549,.57,2.04,0,.48,.13,.48,s),e(p,7488298,.57,2.17,0,.35,.27,.35,s);for(let m of[-1,1])e(p,3417893,.872,1.83,m*.12,.042,.046,.046,o);let x=new ar(16757851,0,6);return n.add(x),(m,f,y)=>{let v=f?Qe(f):-1;if(x.intensity=v<0?0:10,v>=0&&x.position.set(lt[v][0],et(f.x,f.z)+2.56,lt[v][1]),y.forEach((_,E)=>{let[A,I,R]=lt[E],b=E===v||f&&Math.abs(A-f.x)<1.38*R&&f.z>I&&f.z<I+3.43*R;_.visible=!b,d[E].visible=!!b}),p.visible=!!m.cart,m.cart){let _=m.cart;p.position.set(_.x,0,_.z),p.rotation.y=_.dir<0?Math.PI:0;for(let E of g)E.rotation.z=-_.turn*_.dir}}}var fx=Ge(()=>{se();Di();Rt();Ro()});function K(n,e,t,i,r,s,o,a,l=Nn,c=0){let h=new $e(l,yS[e]??=new Bt({color:e,flatShading:!0}));return n.add(h),h.scale.set(s,o,a),h.position.set(t,i,r),h.rotation.z=c,h.castShadow=h.receiveShadow=!0,h}function Uo(n){n.updateMatrixWorld();let e=[];n.traverse(i=>{if(!i.isMesh)return;let r=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();r.applyMatrix4(i.matrixWorld);let s=new Float32Array(r.attributes.position.count*3);for(let o=0;o<s.length;o+=3)i.material.color.toArray(s,o);r.setAttribute("color",new yt(s,3)),e.push(r)});let t=new $e(Sh(e),new Bt({vertexColors:!0,flatShading:!0}));t.castShadow=t.receiveShadow=!0,n.clear(),n.add(t)}function mx(n){let e=zt(n);n.background=new Se(16441042),n.fog=new Ta(16769989,.0185);let t=new $e(new mo(170,48,32),new Cn({uniforms:{night:{value:0}},side:cn,depthWrite:!1,vertexShader:"varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float night; varying vec3 pos;
 void main(){vec3 v=normalize(pos);float h=max(v.y,0.);float s=max(0.,dot(v,normalize(vec3(-.5,.32,-1.))));
 vec3 c=mix(vec3(1.,.73,.48),vec3(.12,.52,.91),smoothstep(.0,.58,h));
 c+=vec3(1.,.71,.31)*(pow(s,18.)*.65+pow(s,550.)+smoothstep(.998,.999,s)*3.);
 vec2 grid=floor(v.xy*380.+v.z*70.);
 float stars=step(.998,fract(sin(dot(grid,vec2(97.3,237.1)))*43758.545))*smoothstep(.1,.4,h);
 c=mix(c,mix(vec3(.098,.128,.225),vec3(.008,.012,.06),h)+vec3(stars)+vec3(.85,.92,1.)*smoothstep(.997,.998,s),night);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),i=new Ba(16775405,11778031,1.48);n.add(t,i);let r=new us(16768929,2.36);r.position.set(-26,37,-18),n.add(r),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-43,right:43,top:43,bottom:-43,far:125}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.035,r.shadow.bias=-12e-5;let s=(U,P,F,te,Q,ie)=>K(e,U,P,F,te,1,1,1,new Pr(Q,ie,Math.ceil(Q),Math.ceil(ie*2)).rotateX(-Math.PI/2));s(8431444,0,-.01,0,71,71),K(e,3185831,0,-1,0,200,.4,200);for(let U=0;U<80;U++){let P=U*2.4,F=56+Nt()*35,te=13+Nt()*30,Q=Math.sin(P)*F,ie=Math.cos(P)*F;K(e,5469321,Q,-3,ie,18,te*2,18,Xn),K(e,16774367,Q,te*.72-3,ie,5.1,te*.564,5.1,Xn),U%2===0&&K(e,16774890,Q,24+Nt()*15,ie,6+Nt()*10,1.8,5,Fn)}for(let U=0;U<4;U++)for(let P=-34;P<=34;P+=2){let F=zt(e);F.rotation.y=U*Math.PI/2,K(F,7766890,P,-.66,35.2,1.78,.7+Nt(),1.24,Fn)}for(let[U,P,F,te]of[[0,0,4,69],[0,0,59,4],[0,15,47,2.6],[-18,6,2.6,20],[19,8,2.6,20],[0,-4,22,6]]){s(12885353,U,.009+Nt()*.004,P,F,te);for(let Q=0;Q<F*te*.34;Q++)K(e,Nt()<.5?12095333:14267778,U+(Nt()-.5)*F,.018,P+(Nt()-.5)*te,.18+Nt()*.45,.016,.1+Nt()*.25,Ft).rotation.y=Nt()*3}function o(U,P,F,te){K(e,12167067,U,F/2,P,te,F,te,Ft);for(let Q of[1,F-1,F])K(e,Ts,U,Q,P,te*1.09,.45,te*1.09,Ft);K(e,Hf,U,F+2.8,P,te*1.38,6,te*1.38,Xn),K(e,bn,U,F+5.9,P,.2,.4,.2,Fn),K(e,ot,U,F+6.58,P,.061,1.6,.061),K(e,13059126,U+.78,F+6.9,P,1.53,.73,.09);for(let Q=0;Q<8;Q++){let ie=zt(e,U,0,P);ie.rotation.y=Q*.785,K(ie,2893105,0,F-2.5,te*.97,.34,1.36,.14)}}o(-6,-18,10,2),o(6,-18,10,2),o(0,-22,15,3.1),o(28,-25,11,2),K(e,13350813,0,3.7,-19,10,7.4,6.8),K(e,3746610,0,2.5,-15.49,4.6,5,.3);for(let U=-4;U<=4;U++)K(e,Ts,U*1.1,7.85,-15.96,.68,1,.75),K(e,ot,U*.47,3.97,-15.25,.12,2,.14);for(let U of[-1,1])K(e,9842234,U*3.3,4.8,-15.41,1.34,4.6,.18),K(e,bn,U*3.3,4.82,-15.28,.65,.65,.09,Nn,.785);let a=[];for(let[U,P,F,te]of lt){let Q=zt(n);a.push(Q);let ie=zt(Q,U,et(U,P),P);ie.scale.setScalar(F);let De=[3360866,10896170,3893088][te];K(ie,mr,0,2.5,0,6.4,5,4.9),K(ie,Ts,0,.4,0,6.7,.8,5.1),K(ie,mr,0,5,0,4.48,4.48,4.84,Nn,.785);for(let Ne of[.8,2.96,5])K(ie,ot,0,Ne,0,6.74,.21,5.18);for(let Ne of[-1,1]){for(let C of[1.12,3.15])K(ie,ot,Ne*C,2.52,2.49,.23,5.19,.2);for(let C of[1.83,3.91]){K(ie,ot,2.14*Ne,C,2.58,1.28,1.61,.28);for(let ut of[-1,1])for(let ze of[-1,1])K(ie,bn,2.14*Ne+ut*.256,C+ze*.32,2.74,.39,.52,.08);K(ie,ot,2.14*Ne,C-.79,2.79,1.63,.18,.52)}for(let C=0;C<7;C++)K(ie,De,Ne*(.25+.527*C),8.11-C*.51,0,.91,.23,6.1,Nn,-Ne*.77);K(ie,ot,Ne*1.89,6.37,3,5.45,.29,.28,Nn,-Ne*.77),K(ie,ot,Ne*2.17,5.8,2.47,2.3,.2,.2,Nn,-Ne*.69),K(ie,ot,Ne*3.22,2.62,0,.17,6.94,.21).rotation.x=.74*Ne}K(ie,Ts,2.27,6,-1,.78,3.8,.86),K(ie,ot,2.27,7.91,-1,.99,.3,1.08),K(ie,ot,0,1.29,2.58,1.85,2.58,.18);for(let Ne=-2;Ne<=2;Ne++)K(ie,8474681,Ne*.31,1.26,2.7,.285,2.5,.15);K(ie,bn,.51,1.21,2.82,.11,.11,.11,Fn),K(ie,De,0,5.9,2.55,1.35,2,.16),K(ie,bn,0,5.92,2.66,.69,.69,.1,Nn,.785);for(let Ne=-4;Ne<=4;Ne++)K(ie,Ne%2?mr:De,Ne*.37,2.87,3.22,.37,.17,1.65).rotation.x=.32;Uo(Q)}let l=dx(n,K,zt,Uo,Nn,Ft,Fn);for(let U of[-15,-5,5,15])for(let P of[-2.6,17])K(e,ot,U,1.8,P,.15,3.6,.15),K(e,ot,U+.38,3.42,P,1.1,.13,.13),K(e,bn,U+.73,2.96,P,.36,.65,.36),K(e,ot,U+.73,3.29,P,.34,.36,.34,Xn),K(e,U<0?1533562:11351347,U,2.2,P,.7,1.6,.17),K(e,bn,U,2.23,P+.117,.39,.39,.05,Nn,.785);for(let[U,P,F,te]of Xo)if(K(e,ot,U,F*1.6,P,.26*F,3.2*F,.26*F,Ft),te%3)for(let Q=0;Q<3;Q++)K(e,[1527883,2320471,4097624][Q],U,(2.7+Q*1.38)*F,P,(2-.27*Q)*F,3.5*F,(2-.27*Q)*F,Xn);else for(let Q=0;Q<5;Q++)K(e,[13789993,16755507,15173937,15031336,15770422][Q],U+Math.cos(Q*4)*F,3.45*F+Q*.42,P+Math.sin(Q*4)*F,1.67*F,1.65*F,1.7*F,Fn);for(let U=0;U<4100;U++){let P=Nt()*70-35,F=Nt()*70-35;if(!(!wt(P,F,.01)||Math.abs(P)<2||Math.abs(F)<2||Math.abs(F-15)<1.3||Math.abs(P+18)<1.3||Math.abs(P-19)<1.3||F<0&&F>-7&&Math.abs(P)<11)){U%6===0&&K(e,U%12?16764230:16775141,P,.29,F,.105,.105,.105,Fn);for(let te of[-1,1])K(e,U%2?10468940:5803844,P,.12,F,.071,.21+Nt()*.37,.066,Xn,te*.38)}}for(let U of[-16,16])for(let P of[6,21]){for(let F=-2;F<=2;F++)K(e,ot,U+F*1.5,.62,P,.16,1.24,.16);for(let F of[.4,.92])K(e,10051644,U,F,P,6.4,.15,.11)}K(e,Ts,-24,.48,16,1.42,.95,1.42,Ft),K(e,3996415,-24,.97,16,1.19,.08,1.19,Ft);for(let U of[-1,1])K(e,ot,1.5*U,2.38,-32,.34,4.76,.34);K(e,ot,0,4.4,-32,4.5,.35,.42),K(e,13865531,0,3.33,-32,1.17,1.93,1.17,Xn),K(e,mr,-19,3,22,2,6,2,Ft),K(e,10437170,-19,7,22,2.56,3,2.56,Xn);let c=zt(n,-19,5.5,24.6);for(let U=0;U<4;U++){let P=zt(c);P.rotation.z=U*Math.PI/2,K(P,ot,0,2.45,0,.19,4.9,.2),K(P,mr,.56,3.13,0,1,3.3,.096)}for(let U of[-2.6,17])for(let P=-8;P<=8;P++){let F=P*.58,te=3.55+.034*F*F;K(e,ot,F,te,U,.63,.04,.04,Nn,F*.068),P%2&&K(e,P%3?12207153:16366160,F,te-.29,U,.23,.55,.048,Xn,Math.PI)}for(let U of[4.6,7.4])K(e,ot,U,1.36,8,.14,2.72,.14);for(let U=-4;U<=4;U++)K(e,U%2?7421060:mr,6+U*.38,2.72,8,.38,.19,2.04).rotation.x=.18;K(e,ot,6,.47,8,3,.94,1);for(let U of[-1,1])K(e,13164269,6,1.62,8,.14,1.5,.13,Nn,U*.77),K(e,bn,6+U*.39,1.24,8,.46,.1,.14,Nn,U*.77);Uo(e);let h=e.children[0].geometry.attributes.position;for(let U=0;U<h.count;U++)h.getY(U)>-.65&&h.setY(U,h.getY(U)+et(h.getX(U),h.getZ(U)));let u=K(n,2725794,-29,-.08,-4,1.98,.055,7.42,Ft);for(let U=0;U<12;U++)K(n,U%2?9724746:8672828,-31.64+U*.48,.025,0,.45,.09,2.7);for(let U of[-1,1]){K(n,ot,-29,.6,U*1.27,5.8,.09,.09);for(let P of[-1,0,1])K(n,ot,-29+P*2.6,.33,U*1.27,.13,.75,.13)}for(let U=0;U<10;U++){let P=-9.2-U*.4;K(n,U%2?9672333:10790298,0,et(0,P)-.04,P,3.5,.29,.41)}let d=zt(n);K(d,2629173,116,-.55,0,33,1,33);for(let U=0;U<48;U++){let P=U*Math.PI/24;K(d,4531769,116+Math.sin(P)*22,0,Math.cos(P)*22,4,6+9*Nt(),4,Xn),K(d,12205862,101+Nt()*30,-.015,15-Nt()*30,.07,.03,1+Nt()*3)}for(let U of[109,123])for(let P of[-7,7])K(d,12281855,U,1,P,.65,1.6,.65,new fn);for(let[U,P,F]of[[116,-10,15190160],[106,0,7511509],[126,0,16734755],[116,12,4849616]])K(d,4797513,U,.5,P,1.5,1,1.5,Ft),K(d,F,U,2,P,1,1,1,new ir(.87,.12,7,28));Uo(d);let p=zt(n);K(p,3486533,196,-.55,0,30,1,30);for(let U=0;U<32;U++){let P=U*Math.PI/16,F=U<16?4974578:16278856;K(p,5526120,196+15*Math.cos(P),1,15*Math.sin(P),1,4+U%4,1,Ft),K(p,F,196+5*Math.cos(P),.04,5*Math.sin(P),.48,.06,.48,Ft)}for(let U of[-1,1])for(let P=-2;P<=2;P++)K(p,U>0?5359841:14701381,196+P*2,.03,U*10,1.85,.05,3);Uo(p);let g=K(n,16762219,196,.12,0,5,5,1,new $n(.95,1,64));g.rotation.x=-Math.PI/2;let x=new At({color:16759626}),m=new Ir(new mo(.13,6,5),x,8),f=0;for(let U of[-15,-5,5,15])for(let P of[-2.6,17])m.setMatrixAt(f++,new We().makeScale(2,2.6,2).setPosition(U+.73,2.96,P));n.add(m);let y=new It,v=[];for(let U=0;U<420;U++)v.push(Nt()*66-33,Nt()*4+.1,Nt()*66-33);y.setAttribute("position",new ft(v,3));let _=new tr(y,new Ei({color:16771716,size:.068,transparent:!0,depthWrite:!1}));n.add(_);let E=new Se(7837183),A=new Se(16768929),I=new Se(16769989),R=new Se(3753582),b=new ar(16748081,0,15);n.add(b),b.position.set(0,4,3);let S=hn.map(([U,P])=>{let F=zt(n,U,et(U,P),P);K(F,4280938,0,.2,0,.91,.55,.75,Fn);for(let te of[-1,0,1])K(F,1957354,te*.37,.85,0,.26,te?.95:1.52,.26,new fn,-te*.48).material.emissive.setHex(32668);return F}),D=[-5,5,0].map((U,P)=>{let F=zt(n,U,0,P===2?2.8:4.6);if(P===2)K(F,Ts,0,.4,0,1,.8,1,Ft),K(F,bn,0,1.9,0,.29,3,.29,Ft),K(F,3407854,0,3.8,0,.62,.91,.62,new fn),K(F,16772517,0,17,0,.075,26,.075,Ft);else{for(let te of[-1,1])K(F,ot,te*1.3,1.27,0,.14,2.54,.14);for(let te=-3;te<=3;te++)K(F,te%2?mr:P?12138027:2588289,te*.47,2.6,0,.47,.21,2.4).rotation.x=.21;K(F,ot,0,.55,0,2.84,1.1,1);for(let te=-3;te<=3;te++)K(F,P?bn:13060888,te*.37,1.22,0,.2,.22,.23,Fn)}return F}),H=[],X=[];function j(U){let P=zt(n,U.x,0,U.z),F=[11952163,3827061,6637448][U.type];K(P,ot,0,.55,0,2.8,1.1,1.2);for(let Q of[-1,1])K(P,ot,Q*1.29,1.34,0,.13,2.7,.13),K(P,bn,Q*1.27,2.14,.35,.19,.27,.19,Ft);for(let Q=-4;Q<=4;Q++)K(P,Q%2?F:mr,Q*.36,2.61,0,.36,.12,2.3).rotation.x=.26,K(P,Q%2?F:mr,Q*.36,2.18,1.07,.36,.32,.12);K(P,F,0,.6,.63,1.03,.87,.06),K(P,bn,0,.59,.69,.4,.4,.07,Nn,.785),Uo(P);let te=[];for(let Q=0;Q<4;Q++){let ie=zt(n,U.x+(Q-1.5)*.51,1.24,U.z);K(ie,[15243807,1825466,13011194][U.type],0,0,0,.17,.22,.17,Fn),K(ie,ot,0,.22,0,.08,.13,.08,Ft),te.push(ie)}if(U.ownerPlot){for(let ie of te)ie.visible=!1;let Q=zt(n,U.x,1.21,U.z);K(Q,14871807,0,.25,0,.12,1,.07),K(Q,bn,0,-.15,0,.42,.1,.12),Q.rotation.z=-1.15,X.push({stall:P,blade:Q,dye:U.type})}else H.push(te)}let J=zt(n),Y=zt(n),oe=zt(n);for(let U of[-14,-10,-6])for(let P of[17,20]){K(J,ot,U,1.2,P,.17,2.4,.17,Ft),K(J,5279800,U,2.68,P,1.55,1.47,1.48,Fn);for(let F=0;F<9;F++)K(J,13649952,U+Math.sin(F*2.4)*1.28,2.31+Nt()*.87,P+Math.cos(F*2.4)*1.28,.17,.18,.17,Fn)}for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21])K(Y,ot,2.48*U,1.1,P,.125,2.2,.125,Ft),K(Y,bn,2.48*U,2.3,P,.32,.58,.32,Ft).material.emissive.setHex(13850637),K(Y,Hf,2.48*U,2.81,P,.46,.56,.46,Xn);K(oe,Ts,22,3.6,15,1.88,7.2,1.88,Ft),K(oe,ot,22,7.18,15,2.3,.65,2.3,Ft);for(let U=0;U<8;U++)K(oe,ot,22+1.84*Math.sin(U*.785),8.55,15+1.84*Math.cos(U*.785),.19,2.5,.19);K(oe,Hf,22,11.4,15,2.95,3.5,2.95,Xn),K(oe,bn,22,8.45,15,.53,1.4,.53,Ft),oe.position.set(3,0,1),D.push(J,Y,oe);let q=new Ir(new Pr(4,4).rotateX(-Math.PI/2),new Cn({uniforms:{amount:{value:0}},transparent:!0,depthWrite:!1,blending:hr,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord; uniform float amount; void main(){float a=max(0.,1.-2.*length(coord-.5));gl_FragColor=vec4(1.,.49,.12,a*a*amount);}"}),12),fe=0;for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21])q.setMatrixAt(fe++,new We().makeTranslation(2.48*U,.058,P));n.add(q);let ye=[],Ae=document.createElement("canvas");Ae.width=Ae.height=96;let je=Ae.getContext("2d"),ht=je.createRadialGradient(48,48,1,48,48,48);ht.addColorStop(0,"#ffe998"),ht.addColorStop(.24,"#ffb03266"),ht.addColorStop(1,"#ff762000"),je.fillStyle=ht,je.fillRect(0,0,96,96);let _t=new lo({map:new La(Ae),depthWrite:!1,transparent:!0,blending:hr});for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21]){let F=new Ea(_t);F.scale.setScalar(2.55),F.position.set(2.48*U,2.3,P),Y.add(F),ye.push(F)}return(U,P,F)=>{l(U,F,a);for(let[ie,De]of(U.shops||[]).entries())H[ie]||j(De),H[ie].forEach((Ne,C)=>Ne.visible=C<De.stock);for(let[ie,De]of(U.stores||[]).entries()){X[ie]||j({...De,type:De.dye,ownerPlot:!0});let Ne=X[ie];if(Ne.blade.visible=U.market.some(C=>C.owner===De.owner&&C.item),Ne.blade.position.y=1.54+Math.sin(U.time*2)*.08,Ne.dye!==De.dye){let C=Ne.stall.children[0].geometry,ut=C.attributes.color,ze=[11952163,3827061,6637448].map(Pe=>new Se(Pe));for(let Pe=0;Pe<ut.count;Pe++)if(Math.abs(ut.getX(Pe)-ze[Ne.dye].r)<1e-4){let ve=ze[De.dye];ut.setXYZ(Pe,ve.r,ve.g,ve.b)}ut.needsUpdate=!0,Ne.dye=De.dye}}u.position.y=-.08+.02*Math.sin(U.time*1.7),g.scale.setScalar(5-(U.war?.round||0));let te=(U.time/9+8)%24,Q=fr.smoothstep(Math.abs(te-12),5,8);U.era==="Eclipse"&&(Q=Math.max(.68,Q)),t.material.uniforms.night.value=Q,r.color.copy(A).lerp(E,Q),r.intensity=2.36-Q*1.34,i.intensity=1.48-Q*.79,i.color.setHex(16775405).lerp(E,Q*.66),n.fog.color.copy(I).lerp(R,Q),q.visible=U.stage>=5,q.material.uniforms.amount.value=Q*.7,_t.opacity=Q*.82,b.intensity=Q*43,m.visible=Q>.18,_.material.opacity=.24+Q*.76,_.position.set(Math.sin(U.time*.43),Math.cos(U.time*.82)*.37,Math.sin(U.time*.22)),c.rotation.z+=P*.37,S.forEach((ie,De)=>ie.visible=U.stock[De]<=0),D.forEach((ie,De)=>ie.visible=U.stage>De)}}function Vf(n,e,t){let i=zt(n);if(e&&i.scale.setScalar(1.7),K(i,e?3285824:[9776914,2443571,4937060][t%3],0,0,0,.84,.96,.74,Fn),!e&&t%3===1){K(i,3561274,0,-.18,-.5,.78,.64,1.1,Fn);for(let r of[-.35,.35])for(let s of[-.83,0])K(i,2309168,r,-.57,s,.19,.75,.19)}if(!e&&t%3===2)for(let r of[-.83,.83])K(i,4674401,r,-.14,0,.65,1.48,.86);for(let r of[-1,1])K(i,12278015,r*.56,.73,0,.24,.94,.26,Xn,-r*.45),K(i,16746298,r*.26,.13,.68,.32,.135,.13,Nn,r*.3).material.emissive.setHex(16734464),K(i,6631834,r*.91,0,0,.27,.57,.32,new fn,-r*.23);return i}var zt,px,Nt,Nn,Xn,Fn,Ft,yS,ot,Hf,Ts,bn,mr,gx=Ge(()=>{se();Rt();fx();Di();Th();zf();zt=(n,e=0,t=0,i=0)=>{let r=new Vt;return n.add(r),r.position.set(e,t,i),r},px=73,Nt=()=>(px=px*16807%2147483647)/2147483647,Nn=new Mn,Xn=new nr(1,1,9),Fn=new ui,Ft=new fo(1,1,1,12),yS={};ot=5255980,Hf=3426659,Ts=8815499,bn=16761431,mr=15977363});function xx(n,e,t,i){let r=Gf("modal");r.hidden=!1;let s=0;function o(a){s=a;let l='<div class=field><small>ALDERFALL\u3000 /\u3000 FIELD JOURNAL</small><button style="float:right" id=close>Close \xD7</button><h2>'+["Loose ends","Apprenticeships","Households","Secret places","Guild commissions"][a]+"</h2><nav>"+["Stories","Trades","Families","Finds","Jobs"].map((c,h)=>'<button data-tab="'+h+'" class="'+(h===s?"gold":"")+'">'+c+"</button>").join("")+"</nav>";if(a)if(a===1)l+="<p>Choose any trade. Your progress stays with you when you switch. Use <b>I</b> to practice.</p>",Uh.forEach((c,h)=>l+="<article>"+Mt("career"+h,e.tradePath===h?"Practicing":"Choose")+"<b>"+c+"\u3000\xB7\u3000"+(e.mastery?.[h]||0)+" completed</b><p>"+Nh[h]+"</p></article>");else if(a===2){l+="<p>At 17:00 rivals head to Stillwater Inn. Bring a rune to settle their tab. At 23:00 most workers return home.</p>";for(let c of n.bots){let h=n.bots.filter(u=>c.affinity?.[u.name]<0).map(u=>u.name);l+="<article><b>"+c.name+"</b>\u3000"+c.task+"<br><span>"+Qn[c.home]+" \xB7 Sibling of "+n.bots[c.family]?.name+(h.length?" \xB7 Rivals "+h.join(", "):"")+"</span></article>"}}else a===3&&(l+="<p>Look for gold sparks. Search with <b>Y</b>. "+(e.found?.length||0)+" / "+Nr.length+" found.</p>",Nr.forEach(([c,h,u,d],p)=>l+="<article><b>"+u+"</b><br><span>"+(e.found?.includes(p)?d:(c<0?"West":c>0?"East":"Centre")+" \xB7 "+(h<0?"north":"south")+" of the square")+"</span></article>"));else{l+="<p>Follow the gold dot. Walk through the south door and search the table with <b>Y</b>. Each choice is permanent.</p>",e.inquiry&&(l+="<aside>"+e.inquiry.witness+" saw the theft. Bring two ore to the Watch archive and press Y.</aside>");for(let[c,h]of Ur.entries()){let u=e.ends?.[c],d=e.pages?.[c]||0;l+="<article>"+(u!=null?"<small>FINISHED</small>":Mt("tale"+c,e.tale===c?"Following":"Follow"))+"<b>"+h[0]+"</b><br><span>"+(u!=null?h[10+u]:Qn[h[1+d]]+"\u3000\xB7\u3000"+d+" / 3")+"</span>"+(d?"<p>"+h[5+d]+"</p>":"")+"</article>"}l+=Mt("untrack","Return to the main story")}a===4&&(l+="<p>Take a job, then return to the guildhall table to collect two runes, experience and the patron\u2019s trust. Deliver plain crates outside the guild with Y. Red straps mark private cargo. Complete all 16 to earn three cores.</p>",e.charter&&(l+=Mt("quitJob","Abandon active job")),pr.forEach(([c,h,u],d)=>{let p=e.charter?.index===d,g=p?Do(e).map(([m,f,y])=>f+"/"+y+" "+nl[m]):Object.entries(u).map(([m,f])=>f+" "+nl[m]),x=n.bestRuns?.[d];l+="<article>"+(p?"<small>ACTIVE</small>":e.charter?"":Mt("orderJob"+d,"Accept"))+"<b>"+c+"</b> \xB7 "+h+"<br><span>"+g.join(" \xB7 ")+"</span>"+(x?"<br>Village best "+x.seconds+"s"+(e.records?.[d]?" \xB7 Yours "+e.records[d]+"s":""):"")+"</article>"})),l+="<aside>Y lift or drop \xB7 H throw or grapple \xB7 J thrust \xB7 B forge \xB7 Shift + J sweep \xB7 F guard \xB7 X attack a villager</aside></div>",r.innerHTML=l,r.scrollTop=0,Gf("close").onclick=i;for(let c of r.querySelectorAll("[data-tab]"))c.onclick=()=>o(+c.dataset.tab);for(let c of r.querySelectorAll("[data-do]"))c.onclick=()=>{i(),t(c.dataset.do)}}o(0)}function yx(n,e,t){let i=Qe(e),r=Oh(n,e),s=tl(n,e),o=pi(n,t),a=n.foes[e.quarry],l="";o&&o.owner==null&&k(e,{x:-9,z:-2})<3?l=Mt("ship","Y\u3000Deliver to guild")+Mt("castoff","H\u3000Throw"):i===0&&e.charter&&k(e,Ln(0))<2.2&&Do(e).every(([,h,u])=>h>=u)?l=Mt("turnIn","Y\u3000Collect guild reward"):i===2&&n.brawl?.fight&&!n.brawl.over?l=Mt("peace","Y\u3000Settle the fight \xB7 1 rune"):i===3&&e.inquiry?l=Mt("inspect","Y\u3000Make restitution \xB7 2 ore"):i>=0&&r?.i===i&&k(e,Ln(i))<=2.2?l=e.tale===0&&r.stage===1?[2,3,4].map(h=>Mt("weigh"+h,h+5+"\u3000"+h+" stones")).join(""):r.stage===2?Mt("resolve0","5\u3000"+Ur[e.tale][8])+Mt("resolve1","6\u3000"+Ur[e.tale][9]):Mt("inspect","Y\u3000Search for evidence"):o?l=Mt("lift","Y\u3000Set down")+Mt("castoff","H\u3000Throw"):e.grip!=null?l=Mt("clinch","H\u3000Throw wisp"):i<0&&s?l=Mt("lift",s.loot?"Y\u3000"+(s.weapon?"Equip knife":"Salvage"):s.owner!=null&&!s.taken?"Y\u3000Steal "+n.bots[s.owner].name+"\u2019s crate":"Y\u3000Lift crate \xB7 Strike to break"):i<0&&kf(n,e)>=0?l=Mt("inspect","Y\u3000Gather moonflower"):i<0&&Fh(e)>=0?l=Mt("inspect","Y\u3000Explore "+Nr[Fh(e)][2]):i<0&&n.foes.some(h=>!h.dead&&k(e,h)<3)&&(l=Mt("lunge","J Thrust")+Mt("sweep","\u21E7 J Sweep")+Mt("clinch","H Grab")),e.tradePath===3&&i===1&&(l+=Mt("practice",e.heatAt?"I\u3000Strike "+e.hits+'/3 <span class=heat><i style="left:'+Math.round(Nf(n,e)*100)+'%"></i></span>':"I\u3000Temper \xB7 2 ore")),e.tradePath===2&&i<0&&(l+=Mt("practice",a?"I\u3000Lay snare \xB7 "+Math.round(k(a,e))+"m":"I\u3000Scout")),e.tradePath===1&&i===9&&(l+=Mt("practice","I\u3000Read constellation")),e.tradePath===1&&i===8&&e.pattern&&(l+=Ff.map((h,u)=>Mt("glyph"+u,7+u+" "+h)).join(""));let c=Gf("fieldBar");(e.riding||e.zone!=="alderfall"||e.duel)&&(l=""),c.dataset.last!==l&&(c.dataset.last=l,c.innerHTML=l)}function _x(n,e,t){let i=[],r=[],s=new Mn,o=new Map;function a(p,g,x,m,f,y,v,_,E=0){o.has(g)||o.set(g,new Bt({color:g,roughness:.72}));let A=new $e(s,o.get(g));return A.position.set(x,m,f),A.scale.set(y,v,_),A.rotation.z=E,p.add(A),A}function l(p){let g=new Vt,x=new Vt,m=new Vt;n.add(g),g.add(x,m),a(x,7618855,0,0,0,.86,.82,.86);for(let f of[-1,1]){for(let y of[-1,1])a(x,13932112,y*.39,0,.43*f,.09,.91,.07),a(x,12287298,0,y*.38,.43*f,.78,.1,.065),a(x,4076594,.43*f,y*.29,0,.04,.09,.88);a(x,13801822,0,0,.448*f,.09,1,.06,.785)}return p.owner!=null&&a(x,12923943,0,.43,0,.18,.05,.87),p.weapon?(a(m,14809599,0,.14,0,.13,.64,.065),a(m,16759105,0,-.18,0,.38,.07,.08),a(m,7421475,0,-.3,0,.08,.24,.08)):a(m,5498358,0,0,0,.27,.42,.27,.7),{body:x,root:g,loot:m}}let c=kh.map(([p,g])=>{let x=new Vt;x.position.set(p,et(p,g),g),n.add(x);for(let m=0;m<5;m++){let f=m*1.256,y=new Vt;y.rotation.y=f,x.add(y),a(y,4421967,.17,.24,0,.48,.106,.23,.87),a(y,12286719,.11,.57,0,.28,.19,.16,.6)}return a(x,16767593,0,.63,0,.16,.16,.16),x}),h=new At({color:16768898}),u=new fn(.107);for(let[p,g]of Nr){let x=new $e(u,h);x.position.set(p,0,g),n.add(x),r.push(x)}let d=new $e(new $n(1.49,1.6,36),new At({color:6877159,side:Qt}));return d.rotation.x=-Math.PI/2,n.add(d),(p,g)=>{if(c.forEach((x,m)=>x.visible=!(p.picked?.[m]>p.time)),r.forEach((x,m)=>{x.visible=!!g&&!g.found?.includes(m)&&k(g,x.position)<6,x.position.y=et(x.position.x,x.position.z)+.64+.15*Math.sin(p.time*4+m),x.rotation.y=p.time*2}),d.visible=!!g?.snare,d.visible){let{x,z:m}=g.snare;d.position.set(x,et(x,m)+.09,m)}p.cargo?.forEach((x,m)=>{let f=i[m]??=l(x),y=p.players[x.by],v=x.fly?Math.max(0,x.fly-p.time):0;f.root.visible=!x.gone,f.body.visible=!x.loot,f.loot.visible=!!x.loot;let _=y?y.x+Math.sin(y.yaw)*.85:x.x,E=y?y.z+Math.cos(y.yaw)*.85:x.z;f.root.position.set(_,y?(y.y||0)+[1.08,1.12,1.2,.92][y.k]:et(_,E)+(v?1.14*v/.57+1.3*Math.sin(v/.57*Math.PI):x.loot?.65+.08*Math.sin(p.time*4):.46),E),f.root.rotation.set(v*11,y?y.yaw:x.loot?p.time*2:0,x.hit>p.time-.2?.19:0),x.burst&&x.burst!==f.last&&(f.last=x.burst,x.burst>p.time-.35&&g&&k(g,x)<13&&(e(_,E,15904091,26),t("impact")))})}}var Gf,Mt,vx=Ge(()=>{se();Di();Rt();Ro();Bh();Gf=n=>document.getElementById(n),Mt=(n,e)=>'<button data-do="'+n+'">'+e+"</button>"});var CS=Xx(()=>{se();Sp();wp();Is();Zp();Qo();Rt();Qp();tm();rm();yr();p0();y0();vi();Ro();Rt();Fs();Ds();I0();U0();ef();k0();V0();Di();j0();Z0();Q0();zf();gx();vx();Bh();var _S=Ve,ee=n=>document.getElementById(n),Yt=new Aa,Pt=new Xt(53,1,.08,260),zi=new _h({antialias:!0,powerPreference:"high-performance"});document.body.prepend(zi.domElement);zi.shadowMap.enabled=!matchMedia("(pointer:coarse)").matches;zi.shadowMap.type=Mc;window.onresize=()=>{Pt.aspect=innerWidth/innerHeight,Pt.updateProjectionMatrix(),zi.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1:1.35)),zi.setSize(innerWidth,innerHeight)};onresize();var vS=mx(Yt),MS=f0(Yt),Zf="alderfall-age2",Fo=JSON.parse(localStorage.getItem(Zf)||"null"),gi=Fo?.players.You.k??2,z=hx(),qe="You",Tn=!1,kt=!1,mi,jt={},st="",gn=0,ko=.31,Oo=5.6,rl=!1,Xf=0,Hi=!1,Mx=[],bx=0,Sx=0,Tx=6,qf=[],Bi=new Map,As,Ax=[],zh=[],Sn=0,Ex=0,Yf=0,Wf=0,No=0,bS=_x(Yt,sl,ki),Bo=-100;function Vh(){Bo=-100,ee("arrival").hidden=!0}function Cx(){!Tn||kn||!ee("modal").hidden||(Vh(),jt={},Hi=!kt,document.pointerLockElement&&document.exitPointerLock(),xx(z,z.players[qe],n=>{kr="",st=n},Vi))}ee("fieldOpen").onclick=Cx;ee("fieldBar").onpointerdown=n=>{let e=n.target.closest("[data-do]")?.dataset.do;e&&!kn&&ee("modal").hidden&&(st=e)};var Hh=z.foes.map((n,e)=>Vf(Yt,n.max>3,e)),il=Hh.map(()=>{let n=new $e(new $n(.91,1,54),new At({color:16731953,side:Qt,transparent:!0,opacity:.85,depthWrite:!1}));return n.rotation.x=-Math.PI/2,Yt.add(n),n}),SS={social:"Interact",recoil:"Hit_A",attack0:"1H_Melee_Attack_Slice_Diagonal",attack1:"1H_Melee_Attack_Slice_Horizontal",attack2:"1H_Melee_Attack_Chop",roll:"Dodge_Forward",mine:"1H_Melee_Attack_Chop",hammer:"1H_Melee_Attack_Chop",use:"Interact",walk:"Walking_A",run:"Running_A",idle:"Idle"};function Ix(n,e=!1){let t=zt(Yt),i=K0(qf[n].scene);t.add(i);let r=new Ga(i),s={};for(let[m,f]of Object.entries(SS)){let y=n===1&&m.startsWith("attack")?"Interact":n===3&&m.startsWith("attack")?"1H_Melee_Attack_Chop":f,v=qf[n].animations.find(_=>_.name===y);v&&(s[m]=r.clipAction(v.clone()))}let o,a;i.traverse(m=>{(m.name==="handslotr"||m.name==="handslot_r")&&(o=m),m.isMesh&&(m.castShadow=m.receiveShadow=!0,m.isSkinnedMesh||(m.visible=m.name.endsWith("_Cape")||!e&&m.name==="Knight_Helmet",m.name==="1H_Sword"&&(a=m)))});let l=R0(i,n,e),c=C0(i);a&&(a.material=a.material.clone(),a.visible=!e,a.castShadow=!0);let h=n===2?D0(i):null,u=new $e(new ir(.94,.046,6,44),new At({color:7404282,transparent:!0,opacity:.84}));t.add(u),u.position.set(0,1,.54);let d=new $e(new ui(.32),new Bt({color:12286005,flatShading:!0}));t.add(d),d.position.set(.29,.93,-.41);let p=zt(o||t);function g(m,f,y,v,_,E,A){let I=new $e(new Mn(_,E,A),new Bt({color:m}));I.position.set(f,y,v),p.add(I)}g(7358252,0,.33,0,.066,1.05,.066),g(11586014,0,.8,0,.74,.16,.14),a&&o&&(p.position.copy(a.position),p.quaternion.copy(a.quaternion)),p.visible=!1;let x=new $e(new $n(1.75,1.91,36,1,.12,2.37),new At({color:16772777,transparent:!0,side:Qt,depthWrite:!1}));return t.add(x),x.position.y=1.07,x.visible=!1,i.scale.set(...[[1,1,1],[1,1.04,1],[1.1,1.11,1.1],[1.16,.82,1.16]][n]),{root:t,run(m,f){i.rotation.x=m.grounded===!1?-.16:m.sneaking?.24:0,i.position.y=m.sneaking?-.19:0,h?.(Sn,m.moving),u.visible=m.act==="parry"&&m.left>.24,d.visible=!!m.load;let y=m.act||(m.moving===2?"run":m.moving?"walk":"idle"),v=s[y]||s.idle;(v!==this.current||m.left>this.prev+.1)&&(this.current?.fadeOut(.105),v.reset().fadeIn(.085).play(),m.act&&y!=="parry"&&(v.setLoop(fh,1),v.clampWhenFinished=!0,v.setDuration(m.duration)),this.current=v),this.prev=m.left,r.update(f),l(m,Sn),m.carrying&&c(),a?.material?.emissive&&a.material.emissive.setHex(m.blade?.dur?[2167296,21794,13757,7407817,12014852,15770406][m.blade.tier]:0),p.visible=n!==3&&(y==="mine"||y==="hammer"),a&&(a.visible=!e&&!m.carrying&&!p.visible&&y!=="use");let _=1-m.left/m.duration;if(x.material.color.setHex([16772777,6680319,16741937,16757300][n]),x.visible=n!==1&&y.startsWith("attack")&&_>.25&&_<.8,x.visible&&(x.rotation.set(Math.PI/2+.33*(m.combo===0?1:-1),0,-_*3.8),x.material.opacity=Math.sin((_-.25)/.55*Math.PI)*.74),n!==1&&m.hit&&!this.didHit&&y!=="roll"&&y!=="use"&&y!=="social"&&y!=="parry"){let E=m.q||{x:m.x+Math.sin(m.yaw)*1.5,z:m.z+Math.cos(m.yaw)*1.5};sl(E.x,E.z,y==="mine"?6684671:16764003,9)}this.didHit=m.hit}}}var TS=new fn(.068);function sl(n,e,t,i){let r=new At({color:t});for(let s=0;s<i;s++){let o=new $e(TS,r);Yt.add(o),o.position.set(n,et(n,e)+.88,e),zh.push({m:o,v:new L(Math.random()*5-2.5,Math.random()*4,Math.random()*5-2.5),life:.47})}}function wx(n,e,t,i=!1){let r=Bi.get(n);if(!r){if(r=Ix(e.k,i),e.job){let a=[...n].reduce((l,c)=>l*33+c.charCodeAt(0),0)%360;if(r.root.traverse(l=>{l.isMesh&&/body|cape/i.test(l.name)&&(l.material=l.material.clone(),l.material.color.setHSL(a/360,.53,.72))}),e.job==="Merchant"||e.job==="Elder"||e.job==="Chronicler"){let l=new $e(new fn(.085),new Bt({color:16760918,emissive:8208140}));l.position.set(.15,1.06,.29),r.root.add(l)}}Bi.set(n,r),r.root.position.set(e.x,e.y??et(e.x,e.z),e.z)}if(!r.arts&&!e.job){r.arts={};for(let[a,l]of[["shot",9830391],["bolt",8842751],["turret",16756044],["banner",15947303]]){let c=new $e(a==="banner"?new Mn(.8,1.5,.09):new fn(a==="bolt"||a==="shot"?.21:.55),new At({color:l}));r.arts[a]=c,Yt.add(c)}}for(let[a,l]of Object.entries(r.arts||{})){let c=e[a];l.visible=c?.until>z.time,l.visible&&(l.position.set(c.x,et(c.x,c.z)+1.1,c.z),l.rotation.y=Sn)}let s=r.root,o=1-Math.exp(-t*22);s.position.lerp(new L(e.x,e.y??et(e.x,e.z),e.z),o),s.rotation.y+=Math.atan2(Math.sin(e.yaw-s.rotation.y),Math.cos(e.yaw-s.rotation.y))*o,AS(r,e),n===qe&&(e.left>(r.prev||0)&&ki(e.act==="roll"?"roll":e.act?.startsWith("attack")?"swing":""),e.hit&&!r.didHit&&["mine","hammer"].includes(e.act)&&ki("mine"),e.moving&&Sn>=bx&&(ki("step"),bx=Sn+(e.moving===2?.235:.345)),e.coins!==Sx&&ki("trade"),e.hp<Tx&&(ki("impact"),No=.11),Sx=e.coins,Tx=e.hp),r.run(!e.job&&pi(z,n)?{...e,carrying:!0}:e,t)}function AS(n,e){n.air&&e.grounded&&(sl(e.x,e.z,14335114,5),ki("step")),n.air=e.grounded===!1}function Px(n){if(gi=n,As&&Yt.remove(As.root),As=Ix(n),ee("choices").innerHTML=cx.map((e,t)=>'<button class="'+(t===n?"on":"")+'"><i>'+["\u2727","\u263D","\u2662","\u2692"][t]+"</i>"+e+"</button>").join(""),Array.from(ee("choices").children).forEach((e,t)=>e.onclick=()=>Px(t)),ee("trait").innerHTML="<b>"+Wi[gi].name+"\u3000\xB7\u3000"+Wi[gi].weapon+"</b><br>"+Wi[gi].tip,document.body.hasAttribute("data-accounts")){ee("multi").className="gold",ee("enter").className="",ee("enter").before(ee("multi")),ee("multi").textContent="Join shared village\u3000 \u27F6",ee("enter").textContent="Play solo";return}ee("enter").textContent=(Fo?.players.You.k===n?"Continue in Alderfall":"Enter Alderfall")+"\u3000 \u27F6"}function Lx(n){if(z0(),!(!n&&Fo&&Fo.players.You.k!==gi&&!confirm("Replace your solo save with a new character?")))if(n)kt=!0,mi=new WebSocket(location.origin.replace(/^http/,"ws")),mi.binaryType="arraybuffer",mi.onopen=()=>mi.send(JSON.stringify({k:gi,binary:!0,deltas:!0,profile:document.body.hasAttribute("data-accounts")?void 0:localStorage.getItem("alder-profile")})),mi.onmessage=e=>{let t=typeof e.data=="string"?JSON.parse(e.data):Qh(new Uint8Array(e.data));if(t.personal){let i=z.players[qe];for(let r of Mx)delete i[r];Mx=Object.keys(t.personal),Object.assign(i,t.personal);return}if(t.audio){Ep(t,z,qe,gn);return}if(t.patch){J0(z,t.patch);for(let[i,r]of Object.entries(t.rows||{}))Object.assign(z.players[i],r);return}t.profile?(!localStorage.getItem("alder-profile")||!t.guest)&&localStorage.setItem("alder-profile",t.profile):t.id?qe=t.id:(z=t.world,!Tn&&z.players[qe]&&Rx())},mi.onclose=e=>{ml(),ee("multi").disabled=!1,ee("enter").disabled=!1,ee("multi").textContent=(e.reason||"Disconnected")+" \u2022 Try again",Tn&&(ee("modal").hidden=!1,ee("modal").innerHTML="<h2>Connection lost</h2><button id=restart>Return to title</button>",ee("restart").onclick=()=>location.reload())};else{if(kt=!1,Fo?.players.You.k===gi){z=Fo;let e=Math.min(600,Math.max(0,(Date.now()-(z.savedAt||Date.now()))/1e3)),t=z.stage,i=z.players.You;z.players={};for(let r=.05;r<=e;r+=.05)Bf(z,{},.05);z.players.You=i,z.stage>t&&(i.msg="While you were away \u2022 "+(z.stage-t)+" projects funded",i.until=z.time+6)}else ux(z,qe,gi);Rx()}}var kn="",kr="",Dx=0,jf=!1;function Vi(){kn="",Hi=!1,ee("social").hidden=!0,ee("modal").hidden=!0,jt={}}function Jf(){let n=z.players[qe],e=Gd(z,n);if(!e)return Qf();jt={},kn=e.name,Dx=Sn,Hi=!kt,kt&&mi.readyState===1&&mi.send(JSON.stringify({action:"visit:"+Ut(z).indexOf(e)})),g0(z,n,e,t=>st=t,Vi)}function Ux(){jt={},Hi=!kt,nm(z,z.players[qe],n=>{n==="forge"||n==="stall"?kr=n:st=n},Vi)}ee("equipment").onclick=Ux;function Qf(){jt={},Hi=!kt,x0(z,z.players[qe],n=>kr=n,Vi)}ee("prompt").onclick=()=>{ee("prompt").textContent.startsWith("Z")?st="rift":Jf()};ee("journal").onclick=Qf;var ep=-100;function Rx(){let n=z.players[qe];!n.mined&&!n.kills&&!n.case&&Math.hypot(n.x,n.z-16)<1.5&&!sessionStorage.getItem("arrival")&&(Bo=Sn,sessionStorage.setItem("arrival","1")),!z.players[qe].originDone&&!z.players[qe].mined&&!z.players[qe].kills&&(ep=z.time),jo(z),Tn=!0,jf=!!z.players[qe].covenant,Xf=z.stage,Yt.remove(As.root),ee("intro").hidden=!0,ee("hud").hidden=!1,Yf=0}function Nx(){Tn&&!kt&&(z.savedAt=Date.now(),localStorage.setItem(Zf,JSON.stringify(z)))}window.onpagehide=Nx;setInterval(Nx,2e3);ee("enter").onclick=()=>Lx(!1);ee("multi").onclick=()=>Jp(()=>{Tn||(ee("multi").disabled=ee("enter").disabled=!0,Lx(!0))});function tp(n=!1){jt={},Hi=!kt,ee("modal").hidden=!1,ee("modal").innerHTML="<small>Alderfall\u3000 /\u3000 "+(kt?"Shared village":"Solo village")+"</small><h2>"+(n?"The beacon burns":"Realm ledger")+"</h2><p>"+(n?"The market and tool stall are open. Explore the wilds or return to the title.":"Deliver 2 ore and 1 rune to the guild. Invest 6 crowns with the elder. Race rivals to fund six projects. Sell spare ore to Moss or Vale with T. Guard with F when the warning ring turns gold.")+"</p><small>"+(90+(z.advanced||0))+" crowns \xB7 "+(z.advanced||0)+" treasury advance\u3000 \xB7\u3000 "+z.trade+" NPC shipments</small><p>"+Object.entries({...z.cash,Offline:z.reserved||0,Exchange:(z.market||[]).reduce((t,i)=>t+i.till,0),Villagers:z.bots.reduce((t,i)=>t+i.purse,0),...Object.fromEntries(Object.entries(z.players).map(([t,i])=>[t,i.coins]))}).map(([t,i])=>t+" "+i).join("\u3000")+"</p><div id=log>"+z.log.slice(0,6).join("<br>")+"</div><button class=gold id=close>Keep exploring</button> <button id=again>"+(kt?"Leave village":"New realm")+"</button>";let e=[...z.bots,...Object.entries(z.players).map(([t,i])=>({...i,name:t,job:"Adventurer",task:"Exploring",purse:i.coins}))].sort((t,i)=>i.works-t.works||i.kills-t.kills);if(ee("log").insertAdjacentHTML("beforebegin","<small>Village standings \xB7 "+z.stage+" funded</small><table><thead><tr><th>Resident</th><th>Activity</th><th>Gold</th><th>Builds</th><th>Kills</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+t.name+"</td><td>"+(t.task||t.job)+"</td><td>"+t.purse+"</td><td>"+t.works+"</td><td>"+t.kills+"</td></tr>").join("")+"</tbody></table><small>Recent events</small>"),ee("close").onclick=()=>{Hi=!1,ee("modal").hidden=!0},kt&&document.body.hasAttribute("data-accounts")){let t=document.createElement("button");t.textContent="Sign out",ee("modal").append(t),t.onclick=async()=>{(await fetch("/account/logout",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).ok?location.reload():t.textContent="Sign out failed \u2022 Retry"}}ee("again").onclick=()=>{(kt||confirm("Replace your solo village?"))&&(Tn=!1,kt||localStorage.removeItem(Zf),location.reload())}}ee("book").onclick=()=>tp();ee("action").onclick=()=>st=ee("action").textContent.startsWith("Z")?"rift":"use";ee("voice").onclick=()=>{kt&&Tn&&(jt={},Ap(mi,z,qe,Vi))};function Fx(){jt={},Hi=!kt,$p(z,z.players[qe],n=>st=n,Vi)}ee("stats").onclick=Fx;window.onkeydown=n=>{if(!(!Tn||n.repeat)&&!(Bo>0&&(Vh(),n.code==="Escape"))){if(n.code==="KeyU"){ee("modal").hidden?Cx():Vi();return}if(n.code==="Escape"&&!kn&&ee("modal").hidden&&!ee("origin").hidden&&!z.players[qe]?.forge){ep=-100,ee("origin").hidden=!0;return}if(kn){["Escape","KeyR","Tab"].includes(n.code)&&Vi();return}if(n.code==="Tab"){n.preventDefault(),ee("modal").hidden?Qf():ee("close")?.click();return}if(n.code==="Escape"&&z.players[qe]?.forge&&ee("modal").hidden){st="cancel";return}if(["Escape","KeyL"].includes(n.code)){ee("modal").hidden?tp():ee("close")?.click();return}if(ee("modal").hidden){if(jt[n.code]=!0,n.code==="Space"&&(n.preventDefault(),st="jump"),n.code==="KeyO"&&zi.domElement.requestPointerLock?.()?.catch(()=>{}),n.code==="KeyP"&&Fx(),n.code==="KeyJ"&&(st=n.shiftKey?"sweep":"lunge"),n.code==="KeyH"&&(st=pi(z,qe)?"castoff":"clinch"),n.code==="KeyI"&&(st="practice"),n.code==="KeyY"&&(st=ee("fieldBar").querySelector('[data-do="ship"],[data-do="turnIn"],[data-do="peace"],[data-do="inspect"]')?.dataset.do||"lift"),/^Digit[789]$/.test(n.code)&&ee("fieldBar").querySelector("[data-do=weigh2]")){st="weigh"+(Number(n.code[5])-5);return}/^Digit[56]$/.test(n.code)&&(st="resolve"+(Number(n.code[5])-5)),/^Digit[789]$/.test(n.code)&&(st="glyph"+(Number(n.code[5])-7)),n.code==="KeyK"&&(st="sneak"),n.code==="KeyG"&&(st="steal"),n.code==="KeyZ"&&(st="rift"),n.code==="Digit4"&&(st="call"),/^Digit[123]$/.test(n.code)&&(st="skill"+n.code[5]),n.code==="KeyM"&&Ux(),n.code==="KeyB"&&(st="temper"),n.code==="KeyN"&&kt&&ee("voice").click(),n.code==="KeyV"&&(st="duel"),n.code==="KeyE"&&(st="use"),n.code==="KeyF"&&(st="parry"),n.code==="KeyT"&&(st="trade"),n.code==="KeyR"&&Jf(),n.code==="KeyC"&&(st="call"),n.code==="KeyX"&&(st="hurt"),n.code==="KeyQ"&&(st="roll")}}};window.onkeyup=n=>jt[n.code]=!1;window.onblur=()=>{jt={},rl=!1};var np=0;zi.domElement.oncontextmenu=n=>n.preventDefault();zi.domElement.onpointerdown=n=>{if(Tn&&Bo>0){Vh();return}Tn&&!kn&&ee("modal").hidden&&(rl=!0,np=0,zi.domElement.setPointerCapture(n.pointerId))};window.onpointerup=n=>{rl&&np<6&&n.pointerType==="mouse"&&!kn&&ee("modal").hidden&&(st=n.button===2?"parry":"strike"),rl=!1};window.onpointermove=n=>{(rl||document.pointerLockElement)&&(np+=Math.abs(n.movementX)+Math.abs(n.movementY),gn+=n.movementX*.006,ko=fr.clamp(ko+n.movementY*.004,.03,1.12))};window.onwheel=n=>{ee("modal").hidden&&(Oo=fr.clamp(Oo+n.deltaY*.004,3,11))};var Kf=0,$f=0,kx=!1;em(ee("pad"),(n,e,t)=>{Kf=n,$f=e,kx=t},n=>{!Tn||kn||!ee("modal").hidden||(n==="interact"?ee("action").click():n==="meet"?Jf():st=n)});function ES(){let n=+!!jt.KeyD-+!!jt.KeyA,e=+!!jt.KeyS-+!!jt.KeyW;(Kf||$f)&&(n=Kf,e=$f),(kn||!ee("modal").hidden)&&(n=e=0);let t={x:n*Math.cos(gn)-e*Math.sin(gn),z:n*Math.sin(gn)+e*Math.cos(gn),run:kx||jt.ShiftLeft||jt.ShiftRight,action:st};return st="",t}function wS(n,e){let t=ee("map").getContext("2d");t.save(),t.clearRect(0,0,300,300),t.fillStyle="#132e32eb",t.fillRect(0,0,300,300),t.translate(150,150),t.rotate(-gn);function i(s,o,a,l){let c=(s-n.x)*5,h=(o-n.z)*5;t.fillStyle=l,t.beginPath(),t.arc(c,h,a,0,Math.PI*2),t.fill()}t.fillStyle="#53605a",t.fillRect(-175-n.x*5,-10-n.z*5,350,20),t.fillRect(-10-n.x*5,-175-n.z*5,20,350),z.foes[n.quarry]&&i(z.foes[n.quarry].x,z.foes[n.quarry].z,12,"#70ffde"),jn.forEach(([,s,o])=>i(s,o,7,"#ffddb1")),hn.forEach(([s,o],a)=>{z.stock[a]||i(s,o,4,"#64e6eb")});for(let s of z.foes)s.dead||i(s.x,s.z,6,"#ff7557");for(let s of Ut(z))i(s.x,s.z,4,(n.bonds?.[s.name]?.trust||0)<0?"#f26a55":"#dde9bf");for(let s of z.shops)i(s.x,s.z,6,"#e199ff");for(let s of Object.values(z.players))s!==n&&i(s.x,s.z,6,"#72ff84");let r=Math.min(1,27/(k(n,e)||1));i(n.x+(e.x-n.x)*r,n.z+(e.z-n.z)*r,10,"#ffbd37"),t.rotate(gn),t.fillStyle="white",t.beginPath(),t.moveTo(0,-17),t.lineTo(11,11),t.lineTo(0,6),t.lineTo(-11,11),t.fill(),t.restore()}function RS(n){ee("arts").dataset.kin!==String(n.k)&&(ee("arts").dataset.kin=n.k,ee("arts").replaceChildren(...ea[n.k].map((f,y)=>{let v=document.createElement("button");return v.textContent=y+1+"\u3000"+f,v.onclick=()=>{!kn&&ee("modal").hidden&&(st="skill"+(y+1))},v})));for(let[f,y]of Array.from(ee("arts").children).entries())y.disabled=n.cool>z.time||n.mana<[12,24,18][f];F0(n,z.time-ep),H0(n,Ms(z),gn),ee("voice").hidden=!kt,kt&&(ee("voice").textContent=iu(),ee("voice").classList.toggle("hot",iu().includes("MIC")));let{target:e,here:t}=Of(z,n),i=kr.startsWith("@")?z.shops.find(f=>f.owner===kr.slice(1)):Ut(z).find(f=>f.name===kr);kr==="forge"&&(i={...Us,name:"Bram\u2019s forge"}),kr==="stall"&&(i={...Ns,name:"Blade exchange"}),i?e=i:!n.covenant&&$o(n).length>=3&&(e={name:"North bell",x:0,z:-31});let r=Qe(n),s=!i&&!n.riding&&(!n.zone||n.zone==="alderfall")&&!(n.case>=4)&&!n.covenant&&!n.secret&&!n.craft;if(s){if(n.case||(e=hn.map(([f,y],v)=>({x:f,z:y,i:v,name:"Rune ore"})).filter(f=>!z.stock[f.i]).sort((f,y)=>k(n,f)-k(n,y))[0]||e),n.case===1||n.case===2){let f=n.case===1?1:0;e={...Ln(f),name:Qn[f]},r!==f&&(e.z=lt[f][1]+lt[f][2]*3.25)}n.case===3&&(e=z.locals[4])}let o=!i&&n.zone==="alderfall"&&Oh(z,n);o&&(e=o),wS(n,e);let a=Gd(z,n);ee("prompt").textContent=a?"R\u3000"+a.name+"   \xB7   "+Ko(n.bonds?.[a.name]):"";let l=Sl(n)?"\u2694 OPEN PVP \xB7 40% MATERIAL RISK":n.z<-19?"\u26A0 OPEN PVP AHEAD":kt?"ALDERFALL  \u2022  "+Object.keys(z.players).length+" ONLINE":"A L D E R F A L L";ee("stats").innerHTML="<small>"+Wi[n.k].name+"\u3000 /\u3000 "+(n.secret===2?"Dawnkeeper":"Lv "+(n.level||0))+"</small><br><b>\u2662 "+n.coins+"</b>\u3000 "+n.ore+" ore\u3000 "+n.runes+" runes\u3000\xB7\u3000"+Math.floor(n.mana??60)+" MP\u3000 P";let c=Ms(z);ee("area").textContent=l+"  \xB7  "+String(Math.floor(c)).padStart(2,"0")+":"+String(Math.floor(c%1*60)).padStart(2,"0"),ee("news").textContent=z.newsUntil>z.time?z.news:n.nextCall>z.time?"Starcall returns in "+Math.ceil(n.nextCall-z.time)+"s":bl(z,n);let h=Math.atan2(e.x-n.x,n.z-e.z)-gn;ee("task").innerHTML="<small>"+(n.craft===1&&n.secret!==1?"Hidden craft":n.secret===1?"Hidden oath":z.stage>=6?"Patrols funded \xB7 "+(z.stage-6):Zd[z.stage]+"\u3000"+z.stage+" / 6")+'</small><br><b><span style="display:inline-block;transform:rotate('+h+'rad)">\u2191</span> '+(i?i.name||i.owner+"\u2019s shop":{Elder:"Fund the village",Guild:"Trade at the guild","Rune ore":"Gather rune ore",Sunwell:"Quench your blade","North bell":z.foes[6].dead?"Ring the bell":"Defeat the guardian"}[e.name])+" \xB7 "+Math.round(k(n,e))+"m</b><br>"+["Guild needs 2 ore + 1 rune","Courier en route","Forge open \u2022 Help the smith","Hero buying a blade","Patrol underway"][z.phase]+(z.phase?"\u3000"+Math.ceil(z.clock)+"s":""),ee("action").textContent=t?"E\u3000 "+(t.bot?"Talk to "+t.name:{"Rune ore":"Mine crystal",Guild:"Trade with guild",Elder:"Speak to elder",Forge:"Work at forge",Sunwell:"Drink from well","North bell":"Ring bell",Watch:"Ask the watch"}[t.name]):"";let u=z.bots.find(f=>f.job==="Merchant"&&k(f,n)<3&&f.purse>=(n.talents?.merchant?3:2)&&!(f.down>z.time)&&!(n.bonds?.[f.name]?.trust<0));if(u&&n.ore&&(ee("action").textContent="E  Interact   \xB7   T  Sell ore to "+u.name+"  +"+(n.talents?.merchant?3:2)),ee("toast").textContent=n.riposte>z.time?"Perfect guard \u2022 Strike now":n.until>z.time?n.msg:"",ee("hp").style.width=n.hp/Ct(n)*100+"%",ee("shade").style.opacity=n.inv>.68?.75:0,n.zone==="abyss"?(ee("task").innerHTML="<small>ABYSSAL RIFT\u3000 /\u3000 "+(n.ash||0)+" ash</small><br>North \xB7 Penance\u3000 South \xB7 Return<br>West \xB7 Market\u3000 East \xB7 Forge",ee("action").textContent=k(n,xu)<3?"Z\u3000 Return":"E\u3000 Interact"):k(n,{x:0,z:-31})<3&&(ee("prompt").textContent="Z\u3000 Step into the Rift"),s){let f=["Mine a blue vein","Inside Bram\u2019s smithy","Inside the guildhall","Return to Lark"][n.case||0],y=["Six workers went unpaid","Heat the iron stamp","Open the wage ledger","Or burn the page at the forge"][n.case||0];ee("task").innerHTML='<small>THE MISSING WAGES</small><br><b><span style="display:inline-block;transform:rotate('+h+'rad)">\u2191</span> '+f+" \xB7 "+Math.round(k(n,e))+"m</b><br>"+y}if(o&&(ee("task").innerHTML="<small>"+o.name+'</small><br><b><span style="display:inline-block;transform:rotate('+h+'rad)">\u2191</span> '+(o.detour||Qn[o.i])+" \xB7 "+Math.round(k(n,e))+"m</b><br>"+(el(z,n)||(o.stage===2?"Choose a side":"Y\u3000Search the table"))),n.charter){let f=Do(n).filter(([,y,v])=>y<v);ee("news").textContent=pr[n.charter.index][0]+" \xB7 "+(f.length?f.map(([y,v,_])=>v+"/"+_+" "+nl[y]).join(" \xB7 "):"Claim inside guildhall")}yx(z,n,qe),r>=0&&(ee("area").textContent=Qn[r],ee("action").textContent="",ee("prompt").textContent=wo(z,n)?"":"Approach the table \xB7 Exit south"),n.riding&&(ee("area").textContent="Ore line",ee("task").textContent="E  \xB7  Step down at any time");let d=wo(z,n);d&&(ee("action").textContent="E\u3000 "+d),n.sneaking&&(ee("area").textContent+=" \xB7 SNEAK"),(n.zone==="arena"||n.watch)&&(ee("task").textContent=n.watch?"Spectator \xB7 Drag to orbit \xB7 P to leave":"Seal \xB7 "+(n.side?"Eclipse":"Dawn")+" \xB7 "+n.warHP+" HP",ee("action").textContent="",ee("area").textContent="THE CROWN ARENA"),z.war&&(ee("news").textContent=["Gate siege","Generals clash","Throne duel"][z.war.round]+" \u2022 "+z.war.score.map(Math.floor).join(" / "));let p=0;function g(f,y,v,_){let E=new L(f,y+et(f,v),v).project(Pt);if(E.z<0||E.z>1||Math.abs(E.x)>.94||Math.abs(E.y)>.75)return;let A=Ax[p]??=ee("labels").appendChild(document.createElement("span"));p++,A.className="tag",A.textContent=_,A.hidden=!1,A.style.left=(1+E.x)*50+"%",A.style.top=(1-E.y)*50+"%"}if(Ax.forEach(f=>f.hidden=!0),r>=0){for(let y of z.bots)y.inRoom===r&&g(y.x,2.22,y.z,y.name+" \xB7 "+(y.barkUntil>z.time?y.bark:y.task));let f=Ln(r);g(f.x,1.84,f.z,Qn[r]);return}for(let f of z.cargo||[])!f.by&&!f.fly&&!f.gone&&k(n,f)<4.2&&g(f.x,1.26,f.z,f.loot?f.weapon?"Dock knife":"Salvage":f.owner==null?"Supply crate":z.bots[f.owner].name+"\u2019s cargo");let x=z.foes[n.quarry];x&&!x.dead&&g(x.x,2.34,x.z,"\u25C7\u3000Quarry"),z.cart&&k(n,z.cart)<11&&g(z.cart.x,2.8,z.cart.z,z.cart.until>z.time?z.cart.line:"Ore cart \xB7 E to ride"),lt.forEach(([f,y,v],_)=>{k(n,{x:f,z:y+3*v})<7&&g(f,3.55*v,y+2.85*v,Qn[_]+" \xB7 Walk in")});for(let[f,y,v]of jn)k(n,{x:y,z:v})<13&&k(n,{x:y,z:v})>=5&&g(y,2.37,v,f);k(n,Ns)<13&&g(6,3,8,"Blade exchange"),e.name==="Rune ore"&&g(e.x,2.2,e.z,"\u25C6");let m=Ut(z).filter(f=>k(n,f)<2.75&&!f.angry&&!(f.down>z.time)).sort((f,y)=>k(n,f)-k(n,y))[0];for(let f of Ut(z))if(k(n,f)<5||i===f){let y=f.barkUntil>z.time?f.bark:f===m&&S0(n,f),v=f.wind>0?"\u26A0 Guard":f.down>z.time?"Wounded":y||(f.vital<8?f.vital+"/8":f.task||f.job);g(f.x,f.down>z.time?.9:2.52,f.z,f.name+" \xB7 "+v)}for(let[f,y]of su)if(k(n,{x:f,z:y})<9){let v=z.stores?.find(_=>_.x===f&&_.z===y);g(f,v?3.2:1,y,v?v.owner+" \xB7 "+(v.paid>z.time?v.clerk+" on duty":"M \xB7 Shop"):"M \xB7 Vacant plot")}for(let f of z.shops)k(n,f)<9&&g(f.x,3,f.z,f.owner+" \xB7 "+_r[f.type]);for(let[f,y]of Object.entries(z.players))f!==qe&&k(n,y)<45&&g(y.x,2.5,y.z,f);for(let f of z.foes)!f.dead&&k(f,n)<9&&g(f.x,f.max>3?3.4:2.4,f.z,f.wind>0?"\u26A0  Guard or dodge":(f.stun>z.time?"Staggered":f.kind||"Wisp")+"  "+f.hp+"/"+f.max+" \xB7 "+(f.poise??3)+" poise")}function Ox(n){let e=Math.min(.065,(n-Ex)/1e3);if(Ex=n,Sn+=e,Tn&&!Hi){for(gn+=(+!!jt.ArrowRight-+!!jt.ArrowLeft)*e*2.45,z.players[qe]&&Qe(z.players[qe])>=0&&(gn=0),Wf+=e;Wf>=.05;){Wf-=.05;let t=ES();kt?mi.readyState===1&&mi.send(JSON.stringify(t)):Bf(z,{[qe]:t},.05)}if(!jf&&z.players[qe]?.covenant&&ee("modal").hidden&&!kn){jf=!0,jt={},Hi=!kt;let t=z.players[qe];ee("modal").innerHTML="<small>\u2726\u3000 The third voice\u3000 /\u3000 Oath fulfilled</small><h2>The bell answers</h2><p>"+t.covenant.join(", ")+" stood with you. Their names will stay in your journal.</p><aside>Starcall unlocked</aside><p>Press C to heal nearby players and strike wisps within seven metres. Your power grows with the number of friends who still trust you.</p><button id=close class=gold>Return to Alderfall</button>",ee("modal").hidden=!1,ee("close").onclick=Vi}Xf<3&&z.stage>=3&&z.players[qe]?.msg==="The beacon burns"&&z.players[qe].until>z.time&&tp(!0),Xf=z.stage}bS(z,z.players[qe]),vS(z,e,z.players[qe]),MS(z),z.locals||jo(z);for(let[t,i]of Ut(z).entries()){let r=i.flinch>z.time?["recoil",.3,i.flinch-z.time]:i.wind>0?["attack1",.75,i.wind]:i.gesture>z.time?["social",.85,i.gesture-z.time]:i.site===1&&z.phase===2?["hammer",1,1-Sn%1]:null;wx(i.name,r?{...i,act:r[0],duration:r[1],left:r[2]}:i,e,![4,6,7,13].includes(t)&&!i.angry);let s=Bi.get(i.name);if(s.root.visible=i.inRoom==null||!!z.players[qe]&&Qe(z.players[qe])===i.inRoom,!s.warning){let o=il[0].clone();o.material=o.material.clone(),Yt.add(o),s.warning=o}s.warning.visible=i.wind>0&&!(i.down>z.time),s.warning.visible&&(s.warning.position.set(i.x,et(i.x,i.z)+.1,i.z),s.warning.scale.setScalar(i.site!=null?3.1:2.6),s.warning.material.color.setHex(i.wind<.36?16767588:16007973)),s.root.rotation.z=fr.damp(s.root.rotation.z,i.down>z.time?1.54:i.task==="Asleep"?1.28:0,12,e),i.vital<s.vital&&(sl(i.x,i.z,16760435,15),ki("impact"),No=.1),s.vital=i.vital}for(;Hh.length<z.foes.length;){Hh.push(Vf(Yt,!1,0));let t=il[0].clone();t.material=t.material.clone(),Yt.add(t),il.push(t)}Hh.forEach((t,i)=>{let r=z.foes[i];if(!r){t.visible=il[i].visible=!1,t.orb&&(t.orb.visible=!1);return}t.orb||(t.orb=new $e(new Na(.28),new At({color:16739097})),Yt.add(t.orb)),t.orb.visible=!!r.orb&&!r.dead,r.orb&&t.orb.position.set(r.orb.x,et(r.orb.x,r.orb.z)+.85,r.orb.z),t.scale.setScalar(r.enraged?1.95:r.max>3?1.7:1),t.visible=!r.dead,t.position.set(r.x,et(r.x,r.z)+(i===6?1.72:1.05)+.14*Math.sin(Sn*4+i),r.z),t.rotation.y=r.yaw,t.rotation.z=r.flash?Math.sin(r.flash*26)*.42:0;let s=il[i];if(s.visible=!r.dead&&r.wind>0,s.visible&&(s.position.set(r.x,et(r.x,r.z)+.095,r.z),s.scale.setScalar(r.radius),s.material.color.setHex(r.wind<.36?16767588:16007973),t.position.y+=.32),r.flash&&!t.was&&(sl(r.x,r.z,16746595,16),Tn&&z.players[qe]&&k(z.players[qe],r)<6)){let o=document.createElement("b"),a=new L(r.x,et(r.x,r.z)+2,r.z).project(Pt);o.className="damage",o.textContent=r.damage===0?"GUARD":(r.crit?"CRIT ":"")+"\u2212"+(r.damage||1),o.style.left=(1+a.x)*50+"%",o.style.top=(1-a.y)*50+"%",ee("labels").appendChild(o),setTimeout(()=>o.remove(),690),No=.12,ki("impact")}t.was=r.flash});for(let t of zh)t.m.position.addScaledVector(t.v,e),t.v.y-=9*e,t.life-=e,t.m.scale.setScalar(Math.max(0,t.life*2)),t.life<=0&&(Yt.remove(t.m),t.m.material.dispose());if(zh=zh.filter(t=>t.life>0),!Tn)As.root.position.set(0,0,9),As.root.rotation.y=-.38+Math.sin(Sn*.64)*.11,As.run({},e),Pt.position.set(.3+Math.sin(Sn*.18)*.47,1.32+Math.sin(Sn*.24)*.08,12.83),Pt.lookAt(-Pt.aspect*(gi===0?.89:gi===3?.93:.84),1.05,9);else{let t=z.players[qe];if(t){for(let[l,c]of Object.entries(z.players))wx(l,c,e);for(let[l,c]of Bi)if(l.startsWith("Player ")&&!z.players[l]){Yt.remove(c.root);for(let h of Object.values(c.arts||{}))Yt.remove(h);Bi.delete(l)}let i=Bi.get(qe).root.position;Yt.fog.density=t.zone==="abyss"?.051:.0185,t.zone==="abyss"&&Yt.fog.color.setHex(7084334),Math.abs(i.x-t.x)>50&&i.set(t.x,t.y||0,t.z);let r=Oo,s=-Math.sin(gn)*Math.cos(ko),o=Math.cos(gn)*Math.cos(ko);for(let l=.45;l<Oo;l+=.15)if(Math.max(Math.abs(i.x+s*l),Math.abs(i.z+o*l))<34.9&&!wt(i.x+s*l,i.z+o*l,.05)){r=Math.max(.5,l-.22);break}No=Math.max(0,No-e),Pt.position.set(i.x+s*r+Math.random()*No,i.y+1.22+Math.sin(ko)*r,i.z+o*r),Pt.lookAt(i.x,i.y+1.21,i.z),Pt.updateMatrixWorld();let a=Qe(t);if(a>=0){let[l,c,h]=lt[a],u=et(l,c);Pt.position.set(l+(i.x-l)*.25,u+4.45*h,c+5.65*h),Pt.lookAt(l,u+.8*h,c),Pt.updateMatrixWorld()}if(t.watch&&z.war&&(Pt.position.set(196-Math.sin(gn)*Oo*1.7,5+ko*10,Math.cos(gn)*Oo*1.7),Pt.lookAt(196,0,0),Pt.updateMatrixWorld()),Bo>0){let l=(Sn-Bo)/6.8;if(l>=1)Vh();else{let c=(1-l)**2;Pt.position.set(-11*c,2.95+19*c,21.32+6*c),Pt.lookAt(0,1.21,16-18*c),Pt.updateMatrixWorld(),ee("arrival").hidden=!1,ee("arrival").innerHTML="<small>THE LIVING REALM\u3000 /\u3000 ALDERFALL</small>"+(l<.48?"Six names missing from the payroll.":"Somebody kept the wages.")+"<small>ANY KEY TO SKIP</small>"}}(Yf-=e)<=0&&(RS(t),Yf=.075),im(z,t)}}if(Bi.has(qe)&&(Bi.get(qe).root.visible=!0),kn){let t=Ut(z).find(i=>i.name===kn);if(!t||kt&&Sn-Dx>8)Vi();else if(k(t,z.players[qe])<3.5){let i=Bi.get(t.name).root,r=Math.atan2(z.players[qe].x-t.x,z.players[qe].z-t.z)-.68;i.rotation.y=r+.35,Bi.get(qe).root.visible=!1;let s=et(t.x,t.z)+(t.down>z.time?.52:1.1);Pt.position.set(t.x+3.15*Math.sin(r),s+.43,t.z+3.15*Math.cos(r)),Pt.lookAt(t.x-.62*Pt.aspect*Math.cos(r),s,t.z+.62*Pt.aspect*Math.sin(r))}}zi.render(Yt,Pt),requestAnimationFrame(Ox)}Promise.all(_S.map(n=>new Ph().loadAsync(n))).then(n=>{qf=n,Px(gi),ee("enter").disabled=!1,ee("multi").hidden=location.protocol==="file:",requestAnimationFrame(Ox)}).catch(n=>{ee("trait").textContent="Unable to load characters. "+n.message,console.error(n)})});CS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
