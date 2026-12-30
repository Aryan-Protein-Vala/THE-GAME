(()=>{var Ge=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var nx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var He,le=Ge(()=>{He=["web/kin0-c70fe94568f4.glb","web/kin1-dbe05e235bef.glb","web/kin2-ff05e1810263.glb","web/kin3-f33b567f50ab.glb"]});function Sh(n,e,t){let i=e,s=i+t,r=[],o="";for(;i<s;){let a=n[i++];if((a&128)===0)r.push(a);else if((a&224)===192){let l=n[i++]&63;r.push((a&31)<<6|l)}else if((a&240)===224){let l=n[i++]&63,c=n[i++]&63;r.push((a&31)<<12|l<<6|c)}else if((a&248)===240){let l=n[i++]&63,c=n[i++]&63,u=n[i++]&63,h=(a&7)<<18|l<<12|c<<6|u;h>65535&&(h-=65536,r.push(h>>>10&1023|55296),h=56320|h&1023),r.push(h)}else r.push(a);r.length>=sx&&(o+=String.fromCharCode(...r),r.length=0)}return r.length>0&&(o+=String.fromCharCode(...r)),o}function ax(n,e,t){let i=n.subarray(e,e+t);return rx.decode(i)}function Uf(n,e,t){return t>ox?ax(n,e,t):Sh(n,e,t)}var F1,sx,rx,ox,Th=Ge(()=>{le();F1=new TextEncoder,sx=4096;rx=new TextDecoder,ox=200});var As,Nf=Ge(()=>{le();As=class{type;data;constructor(e,t){this.type=e,this.data=t}}});var yn,Eh=Ge(()=>{le();yn=class n extends Error{constructor(e){super(e);let t=Object.create(n.prototype);Object.setPrototypeOf(this,t),Object.defineProperty(this,"name",{configurable:!0,enumerable:!1,value:n.name})}}});function Ff(n,e,t){let i=Math.floor(t/4294967296),s=t;n.setUint32(e,i),n.setUint32(e+4,s)}function qa(n,e){let t=n.getInt32(e),i=n.getUint32(e+4);return t*4294967296+i}function Of(n,e){let t=n.getUint32(e),i=n.getUint32(e+4);return t*4294967296+i}var Ah=Ge(()=>{le()});function ux({sec:n,nsec:e}){if(n>=0&&e>=0&&n<=hx)if(e===0&&n<=cx){let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,n),t}else{let t=n/4294967296,i=n&4294967295,s=new Uint8Array(8),r=new DataView(s.buffer);return r.setUint32(0,e<<2|t&3),r.setUint32(4,i),s}else{let t=new Uint8Array(12),i=new DataView(t.buffer);return i.setUint32(0,e),Ff(i,4,n),t}}function dx(n){let e=n.getTime(),t=Math.floor(e/1e3),i=(e-t*1e3)*1e6,s=Math.floor(i/1e9);return{sec:t+s,nsec:i-s*1e9}}function fx(n){if(n instanceof Date){let e=dx(n);return ux(e)}else return null}function px(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength);switch(n.byteLength){case 4:return{sec:e.getUint32(0),nsec:0};case 8:{let t=e.getUint32(0),i=e.getUint32(4),s=(t&3)*4294967296+i,r=t>>>2;return{sec:s,nsec:r}}case 12:{let t=qa(e,4),i=e.getUint32(0);return{sec:t,nsec:i}}default:throw new yn(`Unrecognized data size for timestamp (expected 4, 8, or 12): ${n.length}`)}}function mx(n){let e=px(n);return new Date(e.sec*1e3+e.nsec/1e6)}var lx,cx,hx,kf,Bf=Ge(()=>{le();Eh();Ah();lx=-1,cx=4294967296-1,hx=17179869184-1;kf={type:lx,encode:fx,decode:mx}});var Ya,zf=Ge(()=>{le();Nf();Bf();Ya=class n{static defaultCodec=new n;__brand;builtInEncoders=[];builtInDecoders=[];encoders=[];decoders=[];constructor(){this.register(kf)}register({type:e,encode:t,decode:i}){if(e>=0)this.encoders[e]=t,this.decoders[e]=i;else{let s=-1-e;this.builtInEncoders[s]=t,this.builtInDecoders[s]=i}}tryToEncode(e,t){for(let i=0;i<this.builtInEncoders.length;i++){let s=this.builtInEncoders[i];if(s!=null){let r=s(e,t);if(r!=null){let o=-1-i;return new As(o,r)}}}for(let i=0;i<this.encoders.length;i++){let s=this.encoders[i];if(s!=null){let r=s(e,t);if(r!=null){let o=i;return new As(o,r)}}}return e instanceof As?e:null}decode(e,t,i){let s=t<0?this.builtInDecoders[-1-t]:this.decoders[t];return s?s(e,t,i):new As(t,e)}}});function gx(n){return n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer}function wh(n){return n instanceof Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):gx(n)?new Uint8Array(n):Uint8Array.from(n)}var Hf=Ge(()=>{le()});function Ka(n){return`${n<0?"-":""}0x${Math.abs(n).toString(16).padStart(2,"0")}`}var Vf=Ge(()=>{le()});var xx,yx,ja,Gf=Ge(()=>{le();Th();xx=16,yx=16,ja=class{hit=0;miss=0;caches;maxKeyLength;maxLengthPerKey;constructor(e=xx,t=yx){this.maxKeyLength=e,this.maxLengthPerKey=t,this.caches=[];for(let i=0;i<this.maxKeyLength;i++)this.caches.push([])}canBeCached(e){return e>0&&e<=this.maxKeyLength}find(e,t,i){let s=this.caches[i-1];e:for(let r of s){let o=r.bytes;for(let a=0;a<i;a++)if(o[a]!==e[t+a])continue e;return r.str}return null}store(e,t){let i=this.caches[e.length-1],s={bytes:e,str:t};i.length>=this.maxLengthPerKey?i[Math.random()*i.length|0]=s:i.push(s)}decode(e,t,i){let s=this.find(e,t,i);if(s!=null)return this.hit++,s;this.miss++;let r=Sh(e,t,i),o=Uint8Array.prototype.slice.call(e,t,t+i);return this.store(o,r),r}}});var Rh,Ao,Xf,_x,Ch,Eo,Ih,vx,Wf,Mx,Za,qf=Ge(()=>{le();Vf();zf();Ah();Th();Hf();Gf();Eh();Rh="array",Ao="map_key",Xf="map_value",_x=n=>{if(typeof n=="string"||typeof n=="number")return n;throw new yn("The type of key must be string or number but "+typeof n)},Ch=class{stack=[];stackHeadPosition=-1;get length(){return this.stackHeadPosition+1}top(){return this.stack[this.stackHeadPosition]}pushArrayState(e){let t=this.getUninitializedStateFromPool();t.type=Rh,t.position=0,t.size=e,t.array=new Array(e)}pushMapState(e){let t=this.getUninitializedStateFromPool();t.type=Ao,t.readCount=0,t.size=e,t.map={}}getUninitializedStateFromPool(){if(this.stackHeadPosition++,this.stackHeadPosition===this.stack.length){let e={type:void 0,size:0,array:void 0,position:0,readCount:0,map:void 0,key:null};this.stack.push(e)}return this.stack[this.stackHeadPosition]}release(e){if(this.stack[this.stackHeadPosition]!==e)throw new Error("Invalid stack state. Released state is not on top of the stack.");if(e.type===Rh){let i=e;i.size=0,i.array=void 0,i.position=0,i.type=void 0}if(e.type===Ao||e.type===Xf){let i=e;i.size=0,i.map=void 0,i.readCount=0,i.type=void 0}this.stackHeadPosition--}reset(){this.stack.length=0,this.stackHeadPosition=-1}},Eo=-1,Ih=new DataView(new ArrayBuffer(0)),vx=new Uint8Array(Ih.buffer);try{Ih.getInt8(0)}catch(n){if(!(n instanceof RangeError))throw new Error("This module is not supported in the current JavaScript engine because DataView does not throw RangeError on out-of-bounds access")}Wf=new RangeError("Insufficient data"),Mx=new ja,Za=class n{extensionCodec;context;useBigInt64;rawStrings;maxStrLength;maxBinLength;maxArrayLength;maxMapLength;maxExtLength;keyDecoder;mapKeyConverter;totalPos=0;pos=0;view=Ih;bytes=vx;headByte=Eo;stack=new Ch;entered=!1;constructor(e){this.extensionCodec=e?.extensionCodec??Ya.defaultCodec,this.context=e?.context,this.useBigInt64=e?.useBigInt64??!1,this.rawStrings=e?.rawStrings??!1,this.maxStrLength=e?.maxStrLength??4294967295,this.maxBinLength=e?.maxBinLength??4294967295,this.maxArrayLength=e?.maxArrayLength??4294967295,this.maxMapLength=e?.maxMapLength??4294967295,this.maxExtLength=e?.maxExtLength??4294967295,this.keyDecoder=e?.keyDecoder!==void 0?e.keyDecoder:Mx,this.mapKeyConverter=e?.mapKeyConverter??_x}clone(){return new n({extensionCodec:this.extensionCodec,context:this.context,useBigInt64:this.useBigInt64,rawStrings:this.rawStrings,maxStrLength:this.maxStrLength,maxBinLength:this.maxBinLength,maxArrayLength:this.maxArrayLength,maxMapLength:this.maxMapLength,maxExtLength:this.maxExtLength,keyDecoder:this.keyDecoder})}reinitializeState(){this.totalPos=0,this.headByte=Eo,this.stack.reset()}setBuffer(e){let t=wh(e);this.bytes=t,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength),this.pos=0}appendBuffer(e){if(this.headByte===Eo&&!this.hasRemaining(1))this.setBuffer(e);else{let t=this.bytes.subarray(this.pos),i=wh(e),s=new Uint8Array(t.length+i.length);s.set(t),s.set(i,t.length),this.setBuffer(s)}}hasRemaining(e){return this.view.byteLength-this.pos>=e}createExtraByteError(e){let{view:t,pos:i}=this;return new RangeError(`Extra ${t.byteLength-i} of ${t.byteLength} byte(s) found at buffer[${e}]`)}decode(e){if(this.entered)return this.clone().decode(e);try{this.entered=!0,this.reinitializeState(),this.setBuffer(e);let t=this.doDecodeSync();if(this.hasRemaining(1))throw this.createExtraByteError(this.pos);return t}finally{this.entered=!1}}*decodeMulti(e){if(this.entered){yield*this.clone().decodeMulti(e);return}try{for(this.entered=!0,this.reinitializeState(),this.setBuffer(e);this.hasRemaining(1);)yield this.doDecodeSync()}finally{this.entered=!1}}async decodeAsync(e){if(this.entered)return this.clone().decodeAsync(e);try{this.entered=!0;let t=!1,i;for await(let a of e){if(t)throw this.entered=!1,this.createExtraByteError(this.totalPos);this.appendBuffer(a);try{i=this.doDecodeSync(),t=!0}catch(l){if(!(l instanceof RangeError))throw l}this.totalPos+=this.pos}if(t){if(this.hasRemaining(1))throw this.createExtraByteError(this.totalPos);return i}let{headByte:s,pos:r,totalPos:o}=this;throw new RangeError(`Insufficient data in parsing ${Ka(s)} at ${o} (${r} in the current buffer)`)}finally{this.entered=!1}}decodeArrayStream(e){return this.decodeMultiAsync(e,!0)}decodeStream(e){return this.decodeMultiAsync(e,!1)}async*decodeMultiAsync(e,t){if(this.entered){yield*this.clone().decodeMultiAsync(e,t);return}try{this.entered=!0;let i=t,s=-1;for await(let r of e){if(t&&s===0)throw this.createExtraByteError(this.totalPos);this.appendBuffer(r),i&&(s=this.readArraySize(),i=!1,this.complete());try{for(;yield this.doDecodeSync(),--s!==0;);}catch(o){if(!(o instanceof RangeError))throw o}this.totalPos+=this.pos}}finally{this.entered=!1}}doDecodeSync(){e:for(;;){let e=this.readHeadByte(),t;if(e>=224)t=e-256;else if(e<192)if(e<128)t=e;else if(e<144){let s=e-128;if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e<160){let s=e-144;if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else{let s=e-160;t=this.decodeString(s,0)}else if(e===192)t=null;else if(e===194)t=!1;else if(e===195)t=!0;else if(e===202)t=this.readF32();else if(e===203)t=this.readF64();else if(e===204)t=this.readU8();else if(e===205)t=this.readU16();else if(e===206)t=this.readU32();else if(e===207)this.useBigInt64?t=this.readU64AsBigInt():t=this.readU64();else if(e===208)t=this.readI8();else if(e===209)t=this.readI16();else if(e===210)t=this.readI32();else if(e===211)this.useBigInt64?t=this.readI64AsBigInt():t=this.readI64();else if(e===217){let s=this.lookU8();t=this.decodeString(s,1)}else if(e===218){let s=this.lookU16();t=this.decodeString(s,2)}else if(e===219){let s=this.lookU32();t=this.decodeString(s,4)}else if(e===220){let s=this.readU16();if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else if(e===221){let s=this.readU32();if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else if(e===222){let s=this.readU16();if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e===223){let s=this.readU32();if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e===196){let s=this.lookU8();t=this.decodeBinary(s,1)}else if(e===197){let s=this.lookU16();t=this.decodeBinary(s,2)}else if(e===198){let s=this.lookU32();t=this.decodeBinary(s,4)}else if(e===212)t=this.decodeExtension(1,0);else if(e===213)t=this.decodeExtension(2,0);else if(e===214)t=this.decodeExtension(4,0);else if(e===215)t=this.decodeExtension(8,0);else if(e===216)t=this.decodeExtension(16,0);else if(e===199){let s=this.lookU8();t=this.decodeExtension(s,1)}else if(e===200){let s=this.lookU16();t=this.decodeExtension(s,2)}else if(e===201){let s=this.lookU32();t=this.decodeExtension(s,4)}else throw new yn(`Unrecognized type byte: ${Ka(e)}`);this.complete();let i=this.stack;for(;i.length>0;){let s=i.top();if(s.type===Rh)if(s.array[s.position]=t,s.position++,s.position===s.size)t=s.array,i.release(s);else continue e;else if(s.type===Ao){if(t==="__proto__")throw new yn("The key __proto__ is not allowed");s.key=this.mapKeyConverter(t),s.type=Xf;continue e}else if(s.map[s.key]=t,s.readCount++,s.readCount===s.size)t=s.map,i.release(s);else{s.key=null,s.type=Ao;continue e}}return t}}readHeadByte(){return this.headByte===Eo&&(this.headByte=this.readU8()),this.headByte}complete(){this.headByte=Eo}readArraySize(){let e=this.readHeadByte();switch(e){case 220:return this.readU16();case 221:return this.readU32();default:{if(e<160)return e-144;throw new yn(`Unrecognized array type byte: ${Ka(e)}`)}}}pushMapState(e){if(e>this.maxMapLength)throw new yn(`Max length exceeded: map length (${e}) > maxMapLengthLength (${this.maxMapLength})`);this.stack.pushMapState(e)}pushArrayState(e){if(e>this.maxArrayLength)throw new yn(`Max length exceeded: array length (${e}) > maxArrayLength (${this.maxArrayLength})`);this.stack.pushArrayState(e)}decodeString(e,t){return!this.rawStrings||this.stateIsMapKey()?this.decodeUtf8String(e,t):this.decodeBinary(e,t)}decodeUtf8String(e,t){if(e>this.maxStrLength)throw new yn(`Max length exceeded: UTF-8 byte length (${e}) > maxStrLength (${this.maxStrLength})`);if(this.bytes.byteLength<this.pos+t+e)throw Wf;let i=this.pos+t,s;return this.stateIsMapKey()&&this.keyDecoder?.canBeCached(e)?s=this.keyDecoder.decode(this.bytes,i,e):s=Uf(this.bytes,i,e),this.pos+=t+e,s}stateIsMapKey(){return this.stack.length>0?this.stack.top().type===Ao:!1}decodeBinary(e,t){if(e>this.maxBinLength)throw new yn(`Max length exceeded: bin length (${e}) > maxBinLength (${this.maxBinLength})`);if(!this.hasRemaining(e+t))throw Wf;let i=this.pos+t,s=this.bytes.subarray(i,i+e);return this.pos+=t+e,s}decodeExtension(e,t){if(e>this.maxExtLength)throw new yn(`Max length exceeded: ext length (${e}) > maxExtLength (${this.maxExtLength})`);let i=this.view.getInt8(this.pos+t),s=this.decodeBinary(e,t+1);return this.extensionCodec.decode(s,i,this.context)}lookU8(){return this.view.getUint8(this.pos)}lookU16(){return this.view.getUint16(this.pos)}lookU32(){return this.view.getUint32(this.pos)}readU8(){let e=this.view.getUint8(this.pos);return this.pos++,e}readI8(){let e=this.view.getInt8(this.pos);return this.pos++,e}readU16(){let e=this.view.getUint16(this.pos);return this.pos+=2,e}readI16(){let e=this.view.getInt16(this.pos);return this.pos+=2,e}readU32(){let e=this.view.getUint32(this.pos);return this.pos+=4,e}readI32(){let e=this.view.getInt32(this.pos);return this.pos+=4,e}readU64(){let e=Of(this.view,this.pos);return this.pos+=8,e}readI64(){let e=qa(this.view,this.pos);return this.pos+=8,e}readU64AsBigInt(){let e=this.view.getBigUint64(this.pos);return this.pos+=8,e}readI64AsBigInt(){let e=this.view.getBigInt64(this.pos);return this.pos+=8,e}readF32(){let e=this.view.getFloat32(this.pos);return this.pos+=4,e}readF64(){let e=this.view.getFloat64(this.pos);return this.pos+=8,e}}});function Ph(n,e){return new Za(e).decode(n)}var Yf=Ge(()=>{le();qf()});var Kf=Ge(()=>{le();Yf()});function Ja(){Dh++,rs?.getTracks().forEach(n=>n.stop()),$a?.disconnect(),fr?.disconnect(),rs=$a=fr=null}function Qa(){Ja(),pr=!1,Gt?.close(),Gt=null,Uh.clear()}function Zf(n,e,t,i){let s=document.getElementById("modal"),r=()=>{s.hidden=!1,s.innerHTML="<small>Shared village\u3000 /\u3000 Voice</small><h2>Nearby voices</h2><p>Audio passes through the relay and host Mac. Nearby listeners can hear you while the mic is on. The game does not save speech. Hiding this tab stops your mic.</p><button id=listen>"+(pr?"Disconnect audio":"Listen")+"</button> <button id=mic "+(Lh?"disabled":"")+">"+(rs?"Stop microphone":"Enable microphone")+"</button> <button id=range>"+jf[wo]+"</button><p id=voiceError></p><div id=listeners></div><button id=close class=gold>Return</button>";let o=l=>s.querySelector("#"+l);o("close").onclick=i,o("listen").onclick=async()=>{pr?(Qa(),n.send(JSON.stringify({listen:!1}))):await a(),r()};async function a(){Gt??=new AudioContext,await Gt.resume(),pr=!0,n.send(JSON.stringify({listen:!0}))}o("range").onclick=()=>{wo=(wo+1)%3,r()},o("mic").onclick=async()=>{if(rs){Ja(),r();return}let l=++Dh;Lh=!0,r();let c=o("mic"),u="";try{await a();let h=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});if(Dh!==l||!c.isConnected||s.hidden||n.readyState!==1){h.getTracks().forEach(g=>g.stop());return}rs=h,$a=Gt.createMediaStreamSource(rs),fr=Gt.createScriptProcessor(2048,1,1);let d=0,f=1,x=new Uint8Array(321);fr.onaudioprocess=g=>{if(!rs||!Gt||n.readyState!==1)return;let m=g.inputBuffer.getChannelData(0);for(let p of m)d+=8e3,!(d<Gt.sampleRate)&&(d-=Gt.sampleRate,x[f++]=Math.max(0,Math.min(255,128+Math.round(p*127))),f===321&&(x[0]=wo,n.bufferedAmount<4096&&n.send(x),f=1))},$a.connect(fr),fr.connect(Gt.destination)}catch{Ja(),u="Microphone unavailable. Check browser permissions."}finally{Lh=!1,c.isConnected&&!s.hidden&&(r(),o("voiceError").textContent=u)}};for(let l of Object.keys(e.players))if(l!==t){let c=document.createElement("button");c.textContent=(dr.has(l)?"Unmute ":"Mute ")+l,c.onclick=()=>{dr.has(l)?dr.delete(l):dr.add(l),n.send(JSON.stringify({mute:l,on:dr.has(l)})),r()},o("listeners").append(c)}};r()}function $f(n,e,t,i){if(!pr||!Gt||dr.has(n.from))return;let s=e.players[t],r=e.players[n.from];if(!s||!r)return;let o=r.x-s.x,a=r.z-s.z,l=Math.hypot(o,a),c=Gt.createBuffer(1,320,8e3),u=c.getChannelData(0);for(let g=0;g<320;g++)u[g]=(n.audio[g]-128)/128;let h=Gt.createBufferSource(),d=Gt.createGain(),f=Gt.createStereoPanner();d.gain.value=Math.max(0,1-l/n.range)**1.3,f.pan.value=Math.max(-1,Math.min(1,(o*Math.cos(i)+a*Math.sin(i))/Math.max(1,l))),h.buffer=c,h.connect(d).connect(f).connect(Gt.destination);let x=Math.max(Gt.currentTime+.01,Uh.get(n.from)||0);x>Gt.currentTime+.25&&(x=Gt.currentTime+.01),h.start(x),Uh.set(n.from,x+.04)}var Gt,rs,$a,fr,wo,pr,Lh,Dh,dr,Uh,jf,Nh,Jf=Ge(()=>{le();wo=1,pr=!1,Lh=!1,Dh=0,dr=new Set,Uh=new Map,jf=["Whisper \xB7 3m","Talk \xB7 18m","Shout \xB7 35m"];window.addEventListener("pagehide",Qa);document.addEventListener("visibilitychange",()=>{document.hidden&&Ja()});Nh=()=>rs?"\u25CF MIC \xB7 "+jf[wo]:pr?"Listening \xB7 N":"Voice \xB7 N"});function It(n,e,t=.32){return n>160?Math.max(Math.abs(n-196),Math.abs(e))<14-t:n>70?Math.max(Math.abs(n-116),Math.abs(e))<16-t:Math.max(Math.abs(n),Math.abs(e))<35-t&&!bx.some(([i,s,r,o])=>Math.abs(n-i)<r+t&&Math.abs(e-s)<o+t)}function st(n,e){if(n>70)return 0;let t=Math.max(0,Math.min(1,(-e-9)/4)),i=Math.max(0,1-((n-10)**2+(e+29)**2)/43),s=Math.max(0,1-((n+29)/2.1)**2-((e+4)/8)**2),r=Math.abs(e)<1.4&&Math.abs(n+29)<2.6,o=Math.abs(n)>15&&e<-9?Math.max(t,Math.min(1,(-e-9)/2)):t;return 1.65*o*o*(3-2*o)+3.6*i*i-(r?0:.56*s)}function Fh(n,e,t,i=It){let s=st(n.x,n.z);n.y??=s,n.vy??=0,n.vx??=0,n.vz??=0,n.y<=s+.001&&n.vy<=0&&(n.grace=.12),t&&(n.buffer=.12),n.buffer>0&&n.grace>0&&n.stamina>=8&&(n.vy=8,n.buffer=0,n.grace=0,n.stamina-=8),n.grace=Math.max(0,(n.grace||0)-e),n.buffer=Math.max(0,(n.buffer||0)-e),n.vy-=24*e,n.y+=n.vy*e,n.y<=s&&(n.y=s,n.vy=0),n.grounded=n.y<=s+.001;for(let r of["x","z"]){let o="v"+r,a=n[r]+n[o]*e,l=Math.max(1,Math.ceil(Math.abs(n[o]*e)/.22));for(let c=0;c<l;c++){let u=n[r]+n[o]*e/l;if(!i(r==="x"?u:n.x,r==="z"?u:n.z)){n[o]=0;break}n[r]=u}n[o]*=Math.exp(-7*e)}}function on(n){return Ct.findIndex(([e,t,i])=>Math.abs(n.x-e)<3.12*i&&Math.abs(n.z-t)<2.55*i)}var Hn,rn,Ct,bx,H,Ro,Pt=Ge(()=>{le();Hn=[["Guild",-9,-2],["Forge",9,-2],["Elder",0,-13],["Sunwell",-24,16],["North bell",0,-31],["Watch",21,14]],rn=[[-4,9],[5,10],[-14,14],[14,7],[-23,-1],[22,-8],[-14,-21],[13,-20],[-27,23],[23,24],[0,26],[-6,-27]],Ct=[[-9,-6,1.1,0],[9,-6,1.1,1],[-20,-14,1,2],[20,-15,1,0],[-28,8,.93,1],[29,4,1,2],[-12,23,.9,2],[14,25,.88,0],[-22,-26,.9,1],[25,-29,.94,2]],bx=Ct.map(([n,e,t])=>[n,e,3.6*t,2.9*t]).concat([[0,-19,5,3.9],[-6,-18,2,2],[6,-18,2,2],[-19,22,2,2],[0,-35,2,2]]),H=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);Ro=[];{let n=337,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<245;t++){let i=e()*69-34.5,s=e()*69-34.5,r=.58+e()*.78;Math.abs(i)<3||Math.abs(s)<3||Math.abs(s-15)<2||!It(i,s,2)||Math.abs(i)<24&&Math.abs(s)<22||rn.some(([o,a])=>Math.hypot(i-o,s-a)<3)||Ct.some(([o,a])=>Math.abs(o-i)<2&&s>a&&s-a<6)||Ro.push([i,s,r,t])}}});function Qf(n,e){e.tier<4||(n.masterpieces=(n.masterpieces||0)+1,n.masterpieces<=3&&(n.stats??={},n.stats.DEX=(n.stats.DEX||0)+1),(e.tier===5||Math.random()<.2)&&(e.ego={nature:["noble","greedy","bloodthirsty"][e.serial%3],level:1,kills:0,memories:[]}))}function Co(n){let e=n.blade?.ego;return!e||!n.blade.dur?0:e.nature==="noble"&&n.deeds<0||e.nature==="bloodthirsty"&&n.deeds>0||e.nature==="greedy"&&!n.coins?-1:e.level}function ep(n,e,t){let i=e.blade?.ego;!i||!e.blade.dur||(i.level=Math.min(6,1+Math.floor(++i.kills/4)),i.memories.unshift((t.kind||"Wisp")+" \xB7 day "+Math.floor(1+n.time/216)),i.memories.length=Math.min(5,i.memories.length),e.msg=e.blade.name+" whispers \u201C"+(Co(e)<0?"Your path defies my oath.":i.nature==="greedy"?"Where is my gold?":i.nature==="noble"?"Stand between them and the dark.":"Again. I hunger.")+"\u201D")}function ws(n,e){return n.stores?.find(t=>t.owner===e)}function tl(n,e){return!e||e.paid>n.time||Object.values(n.players).some(t=>t.maker===e.owner&&H(t,e)<4)}function tp(n,e,t){let i=r=>{e.msg=r,e.until=n.time+4};if(!kh(t)||e.forge||e.left>0)return;let s=e.blade;if(t.startsWith("inscribe:")){if(!e.maker||s?.maker!==e.maker||s.tier<4||s.lore)return i("Only the original maker may inscribe a masterpiece once");let[,r,o]=t.split(":");return s.name=r,s.lore=o,i("Inscription sealed")}if(t==="charter"||t==="clerk"||t==="dye"){if(!e.maker)return i("Use a persistent character");n.stores??=[];let r=ws(n,e.maker);if(t==="charter"){if(r)return i("You already hold a charter");let a=Oh.map(([l,c])=>({x:l,z:c})).find(l=>H(e,l)<3&&!n.stores.some(c=>H(l,c)<1));return!a||e.coins<4?i("Visit an open plot with 4 crowns"):(e.coins-=4,n.cash.Elders+=4,n.stores.push({...a,owner:e.maker,dye:0,paid:0}),i("Charter sealed \u2022 List your blade with M"))}if(!r||H(e,r)>3)return i("Visit your stall");if(t==="dye")return r.dye=(r.dye+1)%3,i("Awning changed");if(!e.coins)return i("A day of wages costs 1 crown");let o=n.bots.find(a=>!n.stores.some(l=>l!==r&&l.clerk===a.name&&l.paid>n.time)&&(!r.clerk||r.paid<=n.time||r.clerk===a.name));return o?(o.purse++,e.coins--,r.clerk=o.name,r.paid=Math.max(n.time,r.paid)+216,i(o.name+" takes orders for a day")):i("No free clerk")}return H(e,{x:9,z:-2})>3?i("Visit the eastern forge"):t==="reinforce"?e.k!==3?i("A blacksmith must wield the forge hammer"):!s||s.reinforced?i("Equip an unreinforced blade"):e.ore<3||e.runes<1?i("Reinforcement costs 3 ore and 1 rune"):(e.ore-=3,e.runes--,s.max+=25,s.dur=s.max,s.reinforced=e.maker||"Alderfall",e.smith=(e.smith||0)+1,i("Hammer sealed \u2022 +25 integrity, fully repaired")):t==="salvage"?e.shards>=3?(e.shards-=3,e.ore+=2,i("Salvage smelted")):i("Three shards make two ore"):t.startsWith("enchant")?e.k!==1||!s?.dur||e.runes<3?i("An elf needs a working blade and 3 runes"):(e.runes-=3,s.rune=["Frost","Leech","Ward"][+t.at(-1)],i(s.rune+" bound to "+s.name)):e.ore<2||e.runes<1?i("Bring 2 ore and 1 rune"):e[t]?.dur?i("That slot already holds working gear"):(e.ore-=2,e.runes--,e[t]={name:el[t],dur:40},i(el[t]+" equipped"))}var Oh,el,kh,mr=Ge(()=>{le();Pt();Oh=[[-6,8],[10,12],[-10,12],[112,4],[120,4]],el={armor:"Iron coat",tool:"Vein pick",accessory:"Moonstone"},kh=n=>typeof n=="string"&&/^(armor|tool|accessory|charter|clerk|dye|reinforce|salvage|enchant[012]|inscribe:[a-zA-Z0-9 -]{2,22}:[a-zA-Z0-9 .,!?-]{1,70})$/.test(n)});function Rs(n,e,t){n.epics??=[],!n.epics.some(i=>i.key===e)&&(n.epics.unshift({key:e,text:t,day:1+Math.floor((n.time+72)/216)}),n.news="A new epic \u2022 "+t,n.newsUntil=n.time+8)}function np(n){if(n.firstBlade&&Rs(n,"smith",n.firstBlade.maker+" kindled the first legendary forge."),n.stage>=6&&Rs(n,"village","The six works of Alderfall stand complete."),n.hunts>=50&&Rs(n,"hunts","Fifty hunts have secured the road to the bell."),n.invasion&&!n.brood){n.brood=!0;let e=n.foes[6];Object.assign(e,{dead:0,hp:48,max:48,wind:0,cd:2,enraged:!1,kind:"Ash sovereign",x:0,z:-28}),Rs(n,"brood"+n.nextWar,"Three eclipses have called the Ash Sovereign to the northern bell.")}!n.invasion&&n.brood&&(n.brood=!1,n.foes[6].max=12,Rs(n,"saved"+n.nextWar,"The Ash Sovereign fell. The northern bell tolls again."))}function gr(n){let e=n.cash.Reserve||0,t=n.poolAsh||0;return{buy:Math.floor(t/(e+1)),sell:e>1?Math.ceil(t/(e-1)):0}}function sp(n,e,t){let i=o=>{e.msg=o,e.until=n.time+4};if(H(e,{x:0,z:-13})>3&&H(e,{x:106,z:0})>3)return i("Visit the keep or Ash Market");if(t==="seedPool")return n.cash.Reserve||!n.ruler||e.maker!==n.ruler||n.cash.Elders<30?i("The council needs 30 crowns and an empty reserve"):(n.cash.Elders-=6,n.cash.Reserve=6,n.poolAsh=36,i("Reserve opened \u2022 6 crowns and 36 ash"));let{buy:s,sell:r}=gr(n);if(e.ash??=0,e.seals??=0,t==="buyAsh"&&s&&e.coins)return e.coins--,n.cash.Reserve++,e.ash+=s,n.poolAsh-=s,i("Received "+s+" ash");if(t==="sellAsh"&&r&&e.ash>=r)return e.coins++,n.cash.Reserve--,e.ash-=r,n.poolAsh+=r,i("Received one crown");if(t==="buySeal"&&e.ash>=6)return e.ash-=6,e.seals++,i("Sovereign seal minted");if(t==="spendSeal"&&e.seals)return e.seals--,e.cores=(e.cores||0)+1,i("Seal exchanged for a forge core");i("Insufficient funds or liquidity")}var ip,nl=Ge(()=>{le();Pt();ip=n=>["seedPool","buyAsh","sellAsh","buySeal","spendSeal"].includes(n)});function xr(n,e){e.riposte=n.time+2,e.stamina=Math.min(Io(e),(e.stamina??100)+25)}function rp(n,e){return!e.duel&&Object.values(n.players).some(t=>t!==e&&t.k===0&&!t.duel&&t.act==="parry"&&t.left>0&&H(t,e)<3.5)}function Cs(n,e){let t=e.blade?.dur?e.blade:null,i=e.k===1?(e.stats?.MAG||0)*1.45:(e.stats?.STR||0)*(e.k===2?1.45:1),s=t?1+Math.floor(t.tier/2)+Math.min(2,Math.floor((t.echo||0)/5)):0,r=2+(e.combo===2?1:0)+(e.riposte>n.time?2:0)+(e.k===2||e.k===3?1:0);return Math.min(5,r+Math.floor(i/5)+s)+(t?.cursed&&e.zone==="abyss"?2:0)}var Pi,Io,yr=Ge(()=>{le();Pt();Pi=[{name:"Vanguard",weapon:"Sword & shield",tip:"Guard to protect nearby allies. Counter with your sword.",beats:[.46,.43,.62]},{name:"Arcanist",weapon:"Moonstaff",tip:"Fire bolts at range. Every third cast freezes its target.",beats:[.52,.49,.68]},{name:"Ravager",weapon:"Bare claws",tip:"Chain fast swipes into a crushing knockback.",beats:[.36,.34,.53]},{name:"Blacksmith",weapon:"Forge hammer",tip:"Break poise with heavy blows. The third hit shakes the ground.",beats:[.6,.56,.78]}],Io=n=>100+2*(n.stats?.STA||0)});function In(n,e,t,i){e.deeds=Math.max(-1e4,Math.min(1e4,(e.deeds||0)+t)),e.history=[{n:t,reason:i,day:Math.floor((n.time+72)/216)+1},...e.history||[]].slice(0,8)}function Mr(n,e){let t=Math.ceil(H(n,e)*2);for(let i=1;i<t;i++)if(!It(n.x+(e.x-n.x)*i/t,n.z+(e.z-n.z)*i/t,.02))return!1;return!0}function Po(n,e,t){if(e.report=void 0,e.wanted=n.time+65,n.strike)return;let i=n.bots[7];i.angry=t,i.until=n.time+16,n.news="Watch alert \u2022 Finn is pursuing "+t,n.newsUntil=n.time+5}function Sx(n,e,t,i){let s=c=>bt(n,e,c);if(tp(n,e,i),i==="duel"){let c=n.players[e.duel];if(c){Hh(n,e,c,"Duel ended");return}let u=Object.entries(n.players).filter(([f,x])=>f!==t&&!x.duel&&H(x,e)<5).sort((f,x)=>+(x[1].request===t)-+(f[1].request===t)||H(f[1],e)-H(x[1],e))[0];if(!u)return s("Move within 5m of another player");let[h,d]=u;if(d.request===t&&d.expiry>n.time){e.duel=h,d.duel=t,e.request=d.request="",e.untilDuel=d.untilDuel=n.time+60,e.ready=d.ready=n.time+2;for(let f of[e,d])bt(n,f,"Duel starts in 2s \u2022 V to stop")}else e.request=h,e.expiry=n.time+12,bt(n,d,t+" challenges you \u2022 V to accept"),s("Challenge sent to "+h);return}if(i==="settle")return H(e,{x:0,z:-13})>3?s("Visit the elder at the keep"):!(e.wanted>n.time)&&!(e.deeds<0)?s("No penalty due"):e.ore<2||e.runes<1?s("Restitution needs 2 ore and 1 rune"):(e.ore-=2,e.runes--,In(n,e,Math.max(0,Math.min(300,-e.deeds)),"Restitution"),e.wanted=0,e.report=void 0,n.bots[7].angry===t&&(n.bots[7].until=n.time),s("Watch stood down \u2022 Personal grudges remain"));if(i==="temper"||i==="repair"){if(H(e,_r)>3)return s("Visit Bram at the eastern forge");if(n.locals[1].down>n.time||e.bonds?.Bram?.attacks)return s("Bram cannot help you now");if(i==="repair")return!e.blade||e.blade.dur===e.blade.max?s("No repairs needed"):e.ore?(e.ore--,e.blade.max-=5,e.blade.max<=0?(e.shards=(e.shards||0)+3,e.blade=null,s("Blade retired \u2022 Integrity exhausted")):(e.blade.dur=e.blade.max,s("Repaired \u2022 Maximum integrity \u22125"))):s("Repairs cost one ore");if(!e.forge){if(e.left>0)return s("Finish your action first");if(e.ore<2||!e.runes)return s("Bring 2 ore and 1 rune");if(e.blade&&e.reserve)return s("Both slots full \u2022 List a blade at the exchange");e.forge={start:n.time,phase:0,total:0};return}let c=e.forge;if(n.time-c.start<.2||(c.total+=Math.max(0,1-2*Math.abs(zh(n.time,c)-Bh[c.phase])),c.phase++,c.start=n.time,c.phase<4))return;e.ore-=2,e.runes--;let u=c.total*25+Math.min(8,(e.stats?.DEX||0)*(e.k===3?1.5:1))+(e.k===3?5:0)+Math.min(5,e.forged||0),h=u>=98&&e.cores?5:u>=92?4:u>=83?3:u>=70?2:u>=55?1:0;h===5&&e.cores--,e.forge=null,e.forged=(e.forged||0)+1;let d=e.maker||"Alderfall",f=n.serial=(n.serial||0)+1;return e.blade&&(e.reserve=e.blade),e.blade={name:["River","Ember","Frost","Dusk","Star","Sun"][h]+"fang",maker:d,serial:f,tier:h,dur:100,max:100},Qf(e,e.blade),h===5&&(n.news=d+" forged a mythic blade",n.newsUntil=n.time+8),h>=4&&!n.firstBlade&&(n.firstBlade={...e.blade},n.news="Alderfall\u2019s first "+il[h]+" blade \u2022 "+d,n.newsUntil=n.time+9),s(il[h]+" "+e.blade.name+"  #"+f+" \u2022 Forged by "+d)}if(i==="price")return e.price=(e.price||0)%12+1,s("Next listing \u2022 "+e.price+" crowns");if(i==="swap"){e.reserve&&([e.blade,e.reserve]=[e.reserve,e.blade]);return}if(!/^(list|collect|order[0-9]+)$/.test(i))return;let r=n.market.find(c=>c.lot===Number(i.slice(5))),o=ws(n,i.startsWith("order")?r?.owner:e.maker);if(H(e,vr)>3&&(!o||H(e,o)>3))return s("Visit the exchange or the stall");if(i.startsWith("order")&&!tl(n,o))return s("This shop needs its owner or a paid clerk");if(!e.maker)return s("Guest characters cannot sell gear. Join with a saved profile.");let a=n.market.find(c=>c.owner===e.maker);if(i==="list")return a?s("Collect your last order first"):e.blade?.dur?(n.market.push({owner:e.maker,item:e.blade,till:0,price:e.price||2+e.blade.tier,levy:n.tax||0,lot:n.lot=(n.lot||0)+1}),e.blade=e.reserve,e.reserve=null,s("Your blade is on display \u2022 M to manage")):s("Equip a working blade");if(i==="collect"){if(!a)return s("No open order");if(a.item&&e.blade&&e.reserve)return s("Free a blade slot first");a.item&&(e.blade?e.reserve=a.item:e.blade=a.item);let c=(e.taxCarry||0)+a.till*(150+(a.levy||0)*(e.deeds>=5e3?80:100)),u=Math.floor(c/1e4);return e.taxCarry=c%1e4,n.duties=(n.duties||0)+u,n.cash.Elders+=u,e.coins+=a.till-u,n.market.splice(n.market.indexOf(a),1),s(a.item?"Blade returned":"Collected "+(a.till-u)+" crowns \u2022 "+u+" tax")}let l=n.market.find(c=>c.lot===Number(i.slice(5)));if(!l?.item||a===l)return s("Unavailable");if(e.blade&&e.reserve)return s("Both blade slots are full");if(e.coins<l.price)return s("Not enough crowns");e.blade&&(e.reserve=e.blade),e.blade=l.item,l.item=null,l.till=l.price,e.coins-=l.price,s("Equipped "+e.blade.name+" by "+e.blade.maker)}function Hh(n,e,t,i){for(let s of[e,t])s&&(s.duel="",delete s.duelHP,bt(n,s,i))}function Vh(n,e,t,i){let s=n.players[e.duel];if(!(!s||s.duel!==t||n.time<e.ready||s.inv>0||H(i||e,s)>(i?.95:3.1)||!Mr(e,s)))return s.act==="parry"&&s.left>.24?(xr(n,s),!0):(s.duelHP=(s.duelHP??8)-(i?.power??Cs(n,e)),s.inv=.26,s.duelHP<=1&&Hh(n,e,s,t+" won the duel \u2022 No loot lost"),!0)}function ap(n,e,t,i,s){if(n.market??=[],e.deeds??=0,e.stamina??=100,t==="You"&&(e.maker??="Alderfall"),e.duel){let r=n.players[e.duel];(!r||r.duel!==t||n.time>e.untilDuel||H(e,r)>14)&&Hh(n,e,r,"Duel ended")}if(e.report){let r=n.bots.find(o=>o.name===e.report);!r||r.down>n.time||n.time>e.reportExpires?e.report="":(H(r,n.bots[7])<3||H(r,{x:21,z:14})<3)&&Po(n,e,t)}e.forge&&(e.ore<2||e.runes<1||H(e,_r)>3||n.time-e.forge.start>16||i.action==="cancel")&&(e.forge=null),e.forge&&i.action!=="temper"&&(i.action=""),i.action&&Sx(n,e,t,i.action),i.run&&(i.x||i.z)&&(e.stamina<1&&(e.tired=!0),e.stamina>30&&(e.tired=!1),e.tired?i.run=!1:e.stamina=Math.max(0,e.stamina-11*s)),!i.run&&e.left<=0&&(e.stamina=Math.min(Io(e),e.stamina+29*s*(e.hidden?.Persistence?1.2:1)))}var _r,vr,il,op,Bh,zh,bt,Is=Ge(()=>{le();yr();mr();Pt();_r={x:9,z:-2},vr={x:6,z:8},il=["Plain","Fine","Rare","Epic","Legendary","Mythic"],op=["Blend alloy","Hold heat","Strike","Quench"],Bh=[.36,.72,.5,.24],zh=(n,e)=>.5-.5*Math.cos((n-e.start)*(2.2+e.phase*.38)),bt=(n,e,t)=>{e.msg=t,e.until=n.time+4}});function Lo(n){n.locals||(n.locals=[0,1,2,5].map((e,t)=>({name:Wh[10+t][0],job:Hn[e][0],site:e,x:Hn[e][1]+(e===0?-1.28:e===1?1.28:0),z:Hn[e][2],k:[1,2,3,0][t],yaw:t===3?Math.PI:0})).concat({name:"Lark",job:"Chronicler",x:-1.55,z:14.55,k:1,yaw:.7}));for(let e of n.locals)e.site<2&&e.x===Hn[e.site][1]&&(e.x+=e.site===0?-1.28:1.28);n.shops??=[];for(let[e,t]of Bt(n).entries())t.vital==null&&Object.assign(t,{vital:8,affinity:{},nature:Wh[e][2],line:Wh[e][1],aggressive:[2,4,6,7,11,13].includes(e)})}function br(n,e){return n.bonds??={},n.bonds[e.name]??={trust:0,notes:[],gifts:0,attacks:0}}function hi(n,e,t,i){e.trust=Math.max(-10,Math.min(10,e.trust+t)),e.notes.unshift({time:Math.floor(n.time),text:i}),e.notes.length=Math.min(7,e.notes.length)}function rl(n,e){n.log.unshift(e),n.log.length=Math.min(9,n.log.length),n.news=e,n.newsUntil=n.time+5}function Uo(n,e,t){!n.affinity||!e.affinity||n===e||(n.affinity[e.name]=e.affinity[n.name]=Math.min(6,Math.max(-6,(n.affinity[e.name]||0)+t)))}function qh(n,e){let t=n.bonds?.[e.name]?.trust||0;return t<0?5:t>=3||n.hidden?.Dignity?2:3}function Ps(n,e,t){if(!t?.quest)return"";let i=t.quest;return Tx[i]+" \xB7 "+{merchant:"Sell ore to Moss or Vale with T, then return",hunter:"Hunt two wisps, then return ("+Math.min(2,n.kills-(t.start||0))+"/2)",builder:"Fund a project at the elder, then return",mercy:"Bring 2 ore and 2 runes to make amends"}[i]}function Yh(n,e,t){let i=e.bonds?.[t.name];return t.down>n.time?"Please\u2026 a rune will get me back on my feet.":t.name==="Lark"&&e.case===3?"You found the missing page! Show it to me out here with E.":i?.trust<=-3?"I remember your blade. You owe me more than an apology.":i?.quest?Ps(e,t,i):i?.done&&i.trust>=3?"Welcome home. I still remember how you helped me.":i?.notes.length?i.notes[0].text:t.line}function Kh(n,e,t,i,s){if(!i||H(e,i)>3.3&&!(s==="buy"&&n.shops.some(a=>a.owner===i.name&&H(a,e)<3.3)))return ui(n,e,"Move closer to speak.");let r=br(e,i),o=a=>ui(n,e,i.name+"  \xB7  "+a);if(s==="aid")return i.vital>=8?o("I am well."):e.runes?(e.runes--,i.vital=8,i.down=0,i.angry="",i.wind=0,hi(n,r,r.attacks?1:3,"You gave me a rune when I needed healing."),o("You helped me back to my feet.")):o("Bring a rune to heal me.");if(i.down>n.time)return o("I need a healing rune.");if(s==="reconcile")return r.trust>=0&&!r.attacks?o("There is nothing to forgive."):!r.quest||r.quest!=="mercy"?(r.quest="mercy",i.angry="",i.wind=0,o(Ps(e,i,r))):e.ore<2||e.runes<2?o(Ps(e,i,r)):(e.ore-=2,e.runes-=2,r.quest="",r.attacks=0,r.trust=0,i.angry="",i.wind=0,hi(n,r,0,"You made amends. I remember both the wound and the apology."),o("We can start again."));if(r.trust<=-3||r.attacks)return o("Make amends before asking for favors.");if(s==="buy"){if(e.deeds<=-1e3)return o("The watch has banned you from town stalls.");let a=n.shops.find(c=>c.owner===i.name),l=qh(e,i);return!a||!a.stock?o("Out of stock."):e.coins<l?o("That costs "+l+" crowns."):(e.coins-=l,i.purse+=l,a.stock--,a.sales++,a.revenue+=l,a.type===0&&(e.hp=Lt(e)),a.type===1&&(e.oil=n.time+60),a.type===2&&(e.runes+=3),hi(n,r,1,"You came to my shop for "+os[a.type].toLowerCase()+"."),o(Xh[a.type]))}if(s==="hand"){if(r.trust<0)return o("Give me some space.");if(n.time<(r.handAt||0))return o("Good to see you again.");r.handAt=n.time+216,hi(n,r,1,"You shook my hand on the village road."),i.yaw=Math.atan2(e.x-i.x,e.z-i.z),i.gesture=n.time+.85,o("A hand offered freely. I\u2019ll remember that.")}else if(s==="gift"){if(!e.ore)return o("You have no ore to give.");if(n.time<(r.giftAt||0))return o("Keep some for yourself. Come back later.");e.ore--,r.giftAt=n.time+25,r.gifts++,i.load!=null&&i.job!=="Guard"&&i.job!=="Courier"&&i.load++,hi(n,r,2,"You shared your ore with me."),o("Thank you for the ore.")}else if(s==="talk"){if(i.name==="Sable"&&e.kills&&!e.secret)return e.secret=1,o("Carry three runes to the north bell.");if(r.quest){if(!(r.quest==="builder"?e.works>r.start:r.quest==="hunter"?e.kills>=r.start+2:(e.sales||0)>r.start))return o(Ps(e,i,r));let l={merchant:"Silver tongue \xB7 +1 crown per ore sale",hunter:"Wolf oath \xB7 +1 blade damage",builder:"Hearthstone \xB7 +2 max health"}[r.quest];return e.talents??={},e.talents[r.quest]=!0,r.quest==="builder"&&(e.hp=Lt(e)),r.quest="",r.done=!0,hi(n,r,4,"You kept your word. My door is always open."),rl(n,i.name+" swore an oath to "+t+"."),o(l)}if(!r.met&&!r.notes.length)return r.met=!0,hi(n,r,0,"We first spoke in Alderfall."),o(i.line);o(Yh(n,e,i))}r.trust>=3&&!r.quest&&!r.done&&(r.quest=i.nature,r.start={merchant:e.sales||0,hunter:e.kills,builder:e.works}[r.quest],o("Hidden request \u2022 "+Ps(e,i,r)))}function Lt(n){return Math.floor((n.stats?.STA||0)*(n.k===3?1.25:1)/2)+(n.craft===2?8:6)+(n.talents?.builder?2:0)}function lp(n,e,t,i){if(!i||H(i,e)>3||i.down>n.time)return;let s=br(e,i);s.attacks++,s.quest="",s.trust=Math.min(0,s.trust),hi(n,s,-5,"You struck me. I know who did it."),i.vital=Math.max(0,i.vital-(e.k===2?4:3)),i.flinch=n.time+.3,i.angry=t,i.until=n.time+8,i.busy=0;let r=[];for(let o of Bt(n)){if(o===i||H(o,i)>7||o.down>n.time||!Mr(o,i))continue;r.push(o);let a=(o.affinity[i.name]||0)>=2;hi(n,br(e,o),a?-3:-1,"I saw you hurt "+i.name+"."),a&&o.aggressive&&(o.angry=t,o.until=n.time+5)}if(In(n,e,r.length?-350:-100,"Assault on "+i.name),r.length){let o=r.find(a=>n.bots.includes(a)&&!a.aggressive);o&&!r.some(a=>a.aggressive)?(e.report=o.name,e.reportExpires=n.time+30):Po(n,e,t)}i.bark=i.aggressive?"You bastard! I\u2019ll make you regret that!":"Help! Someone call the Watch!",i.barkUntil=n.time+3,i.vital||(i.down=n.time+38,i.angry="",i.wind=0,rl(n,i.name+" fell. A healing rune can revive them.")),ui(n,e,i.name+"  \u2022  "+(i.vital?"Enemy   "+i.vital+"/8":"Wounded \u2022 R to offer aid"))}function cp(n,e){if(e.purse<5||e.deals<2||n.shops.length>=Gh.length||n.shops.some(r=>r.owner===e.name))return;let t=n.shops.length;e.purse-=3,n.cash.Elders+=3;let i=t%3,s={owner:e.name,type:i,stock:4,sales:0,revenue:0,x:Gh[t][0],z:Gh[t][1]};n.shops.push(s),rl(n,e.name+" opened "+os[i]+" at the crossroads.")}function hp(n,e){for(let t of Bt(n)){if(t.interrupt=!1,t.down>n.time){t.interrupt=!0;continue}if(t.vital||(t.vital=8),t.busy>n.time||t.flinch>n.time){t.interrupt=!0;continue}let i=n.players[t.angry];if(!i||on(i)>=0||i.riding||n.time>=t.until||H(t,i)>10&&t.name!=="Finn"){t.angry="",t.wind=0;continue}t.interrupt=!0;let s=H(t,i),r=Math.atan2(i.x-t.x,i.z-t.z);if(t.yaw=r+(t.aggressive?0:Math.PI),t.wind>0)t.wind-=e,t.wind<=0&&(t.cd=n.time+1.35,s<(t.site!=null?3.1:2.6)&&i.inv<=0&&(i.act==="parry"&&i.left>.24?(t.until=n.time,ui(n,i,"Guarded \u2022 Your opponent backed down")):(i.hp-=2,i.inv=1,i.hp<=0&&(i.hp=Lt(i),i.x=0,i.z=16,i.inv=3,t.until=n.time,ui(n,i,"The watch broke up the fight.")))));else if(t.aggressive&&s<(t.site!=null?3:1.85))t.cd>n.time||(t.wind=.75);else if((s<6||t.name==="Finn")&&!t.site&&t.site!==0&&t.job!=="Chronicler"){let o=t.x+Math.sin(t.yaw)*e*3,a=t.z+Math.cos(t.yaw)*e*3;It(o,a)&&(t.x=o,t.z=a,t.moving=2,t.path=[],t.task="Regrouping")}}for(let t of n.shops){let i=n.bots.find(r=>r.name===t.owner);if(i.down>n.time||t.next>n.time)continue;t.stock<1&&i.purse>=2&&(i.purse-=2,n.cash.Elders+=2,t.stock=4);let s=n.bots.find(r=>r!==i&&!r.interrupt&&r.purse>1&&H(r,t)<4&&r.energy<88);t.stock&&s&&(t.stock--,t.sales++,t.revenue++,i.purse++,s.purse--,s.energy=100,Uo(i,s,1),t.next=n.time+14)}}function No(n){return Object.entries(n.bonds||{}).filter(([,e])=>e.done&&e.trust>=3&&!e.attacks).map(([e])=>e)}function ol(n,e){if(e.covenant)return"Starcall  \xB7  C to heal and strike nearby wisps";let t=No(e).length;return t?t<3?"The third voice  \xB7  "+t+"/3 sworn friends":n.foes[6].dead?e.runes<3?"The third voice  \xB7  Bring three runes":"The third voice  \xB7  Ring the north bell with E":"The third voice  \xB7  Defeat the bell guardian":""}function up(n,e,t){let i=No(e);if(e.covenant||i.length<3||!n.foes[6].dead||e.runes<3)return!1;e.covenant=i.slice(0,3),e.runes-=3,e.secret=2,n.festival=n.time+35;for(let s of e.covenant)hi(n,e.bonds[s],2,"We rang the north bell together. I will answer when you call.");return rl(n,t+" rang the bell with "+e.covenant.join(", ")+"."),ui(n,e,"Starcall awakened  \u2022  Press C to call your allies"),!0}function dp(n,e,t){if(!e.covenant)return ui(n,e,"Win three sworn friends and seek the north bell.");if(e.nextCall>n.time)return ui(n,e,"Starcall returns in "+Math.ceil(e.nextCall-n.time)+"s");let i=No(e).length;if(!i)return ui(n,e,"Make amends with a sworn friend first.");e.nextCall=n.time+22,e.pulse=n.time+1.1,e.px=e.x,e.pz=e.z;for(let s of Object.values(n.players))H(s,e)<7&&(s.hp=Math.min(Lt(s),s.hp+3));for(let s of n.foes)!s.dead&&H(s,e)<7&&(s.damage=2+Math.min(4,i),s.hp-=s.damage,s.wind=0,s.cd=2,s.flash=.22,s.hp<=0&&(s.dead=s.max>3?65:25,e.kills++,e.runes+=s.max>3?3:1));ui(n,e,"Starcall  \u2022  "+i+" friends answered")}var Gh,os,Xh,Wh,ui,Bt,Do,sl,Tx,Li=Ge(()=>{le();Pt();Is();Pt();Gh=[[-10,4],[10,4],[-10,7],[10,7],[-15,4],[15,4]],os=["Wild honey","Thunder oil","Moon tea"],Xh=["Restore all health","+2 damage for 60s","Receive 3 runes"],Wh=[["Tova","I can hear a vein ring through a stone wall.","builder"],["Rune","A warm meal tastes better when someone saved you a seat.","builder"],["Oren","The mountain gives nothing to a closed hand.","builder"],["Iris","I carry letters between the guild and the forge. Some I wish I had never read.","builder"],["Sable","Show me what you do when a wisp comes close.","hunter"],["Pip","One day my name will hang above a shop.","builder"],["Edda","I count the tracks on the road home. There should be two sets.","hunter"],["Finn","The road is safe until the bell falls silent.","hunter"],["Moss","Never sell your last stone. It might be the first brick of your shop.","merchant"],["Vale","I like a bargain. I remember a fair price even longer.","merchant"],["Anwen","Every blade that leaves this guild starts in somebody\u2019s hands.","merchant"],["Bram","I learned my trade at a forge smaller than this anvil.","builder"],["Orla","I remember the winter we built our first hearth.","builder"],["Kest","The northern road is quiet. Too quiet.","hunter"],["Lark","I keep the old names of this valley. Will you help me remember them?","hunter"]],ui=(n,e,t)=>{e.msg=t,e.until=n.time+4},Bt=n=>n.bots.concat(n.locals||[]);Do=n=>n?.trust<=-3?"Enemy":n?.trust<0?"Wary":n?.trust>=7?"Sworn ally":n?.trust>=3?"Friend":n?.trust>0?"Familiar":"Stranger",sl=(n,e,t=3.15)=>Bt(n).filter(i=>H(e,i)<t).sort((i,s)=>H(i,e)-H(s,e))[0];Tx={merchant:"A fair measure",hunter:"Two sets of tracks",builder:"A roof for winter",mercy:"What the blade broke"}});function pp(n,e,t,i){if(Ax(i)){if(i==="sneak"){e.sneaking=!e.sneaking;return}if(i==="enlist"&&!n.war)return e.enlisted=!e.enlisted,Fo(n,e,e.enlisted?"Enlisted for the next siege":"Withdrew from siege");if(i==="spectate"&&n.war&&!Ls(e)){e.watch=!e.watch;return}if(i==="bounty"&&H(e,{x:21,z:14})<4){if(e.deeds<1e3)return Fo(n,e,"Protector standing required");let s=Object.entries(n.players).find(([r,o])=>r!==t&&o.deeds<=-1e3&&!Ls(o)&&!(o.pardon>n.time));return s?(e.mark=s[0],Fo(n,e,"Watch contract \u2022 "+e.mark)):Fo(n,e,"No open bounty")}!e.maker||e.maker!==n.ruler||H(e,{x:0,z:-13})>3||(i.startsWith("levy")&&(n.tax=Number(i.slice(4))),(i==="wages"||i==="wardens")&&n.cash.Elders>=26&&(n.cash.Elders-=2,n.bots[7].purse+=2,i==="wages"?(n.nextPay=n.time+216,n.strike=!1,n.morale=Math.min(100,n.morale+12)):n.patrol=n.time+216,Fo(n,e,i==="wages"?"Watch paid":"Patrol commissioned")))}}function wx(n){n.home&&(Object.assign(n,n.home),delete n.home,delete n.side,delete n.warHP,n.inv=4,n.vx=n.vy=n.vz=0,n.act="",n.left=0,n.enlisted=!1)}function fp(n,e){if(e.home&&e.battle!==n.war?.start){let t=n.results?.[e.maker];t?.battle===e.battle&&t.loss?(e.level>10&&(e.level=10,e.xp=0,e.points=50,e.stats={DEX:Math.min(3,e.masterpieces||0)}),e.blade?.serial===t.weapon&&e.blade&&(e.shards=(e.shards||0)+3,e.blade=null),e.title=""):t?.battle===e.battle&&t.win&&(e.title=e.side?"Eclipse champion":"Golden champion"),wx(e),e.hp=Math.min(Lt(e),e.hp)}n.war||(e.watch=!1)}function mp(n,e){n.ruler?(n.nextPay??=n.time+216,n.time>n.nextPay&&(n.strike=!0,n.morale=Math.max(0,n.morale-e*.5))):(n.strike=!1,n.nextPay=null),n.cycle??=2592e3,n.nextWar??=n.time+n.cycle;for(let r of Object.values(n.players))fp(n,r);if(n.time>=n.nextWar&&!n.war){n.nextWar=n.time+n.cycle;let r=Object.entries(n.players).filter(([,a])=>a.enlisted&&a.maker&&!a.duel&&!a.forge),o=[1,-1].map(a=>r.filter(([,l])=>a*l.deeds>=1e3).sort(([,l],[,c])=>a*(c.deeds-l.deeds)+(c.level||0)-(l.level||0)).slice(0,6));if(!(o[0][0]?.[1].deeds>=5e3&&o[1][0]?.[1].deeds<=-5e3))return;n.war={start:n.time,light:o[0][0][0],dark:o[1][0][0],teams:[[],[]],score:[0,0],round:0,until:n.time+90},o.forEach((a,l)=>a.forEach(([c,u],h)=>{n.war.teams[l].push({id:c,maker:u.maker,weapon:u.blade?.serial}),u.home={x:u.x,z:u.z,y:u.y||0,zone:u.zone||"alderfall"},Object.assign(u,{zone:"arena",battle:n.time,side:l,x:196+(h%3-1)*2,z:l?-9:9,warHP:12,inv:2,watch:!1,act:"",left:0,vx:0,vz:0,vy:0})})),n.news="The siege begins \u2022 Hold the central seal",n.newsUntil=n.time+7}let t=n.war;if(!t)return;t.round=Math.min(2,Math.floor((n.time-t.start)/30));for(let[r,o]of t.teams.entries())for(let{id:a}of o){let l=n.players[a];l&&Ls(l)&&H(l,Ex)<5-t.round&&(t.round<2||o[0].id===a)&&(t.score[r]+=e*(t.round+1))}if(n.time<t.until)return;let[i,s]=t.score;n.era=i===s?"Truce":i>s?"Golden":"Eclipse",n.results??={};for(let[r,o]of t.teams.entries())for(let a of o)n.results[a.maker]={battle:t.start,loss:t.score[r]<t.score[1-r],win:t.score[r]>t.score[1-r],weapon:a.weapon};n.chronicle=[{era:n.era,light:t.light,dark:t.dark,score:t.score.map(Math.floor)},...n.chronicle||[]].slice(0,12),n.invasion=n.chronicle.length>=3&&n.chronicle.slice(0,3).every(r=>r.era==="Eclipse"),Rs(n,"siege"+t.start,t.light+" and "+t.dark+" fought for the seal \u2022 "+n.era+" era"),n.news=n.era+" era \u2022 "+(n.invasion?"The ancient brood rises":"The siege ends"),n.newsUntil=n.time+9,n.war=null;for(let r of Object.values(n.players))fp(n,r)}function gp(n,e,t,i){t.side===e.side||!n.war||(t.warHP-=i,t.inv=.45,t.warHP<=0&&(n.war.score[e.side]+=5,t.warHP=12,t.x=196,t.z=t.side?-11:11,t.inv=2))}var Ex,Ls,Ax,Fo,xp=Ge(()=>{le();nl();Pt();Li();Ex={x:196,z:0},Ls=n=>n.zone==="arena",Ax=n=>typeof n=="string"&&/^(enlist|wages|spectate|sneak|bounty|wardens|levy([0-9]|1[0-5]))$/.test(n),Fo=(n,e,t)=>{e.msg=t,e.until=n.time+5}});function Oo(n,e){Object.assign(n,{x:e?116:0,z:e?12:-24.5,zone:e?"abyss":"alderfall",vx:0,vz:0,vy:0,inv:4,y:e?0:st(0,-24.5),walkX:0,walkZ:0,shot:null})}function yp(n,e,t,i){if(e.x===0&&e.z===-21&&Oo(e,!1),pp(n,e,t,i),!Ls(e)){if(e.zone??="alderfall",e.deeds<=-5e3&&e.zone!=="abyss"&&(Oo(e,!0),n.news=t+" was exiled to the Rift",n.newsUntil=n.time+7),i==="rift"&&!e.duel&&e.left<=0)if(e.zone==="abyss"){if(H(e,jh)>3)return bt(n,e,"Find the south portal");if(e.deeds<=-5e3)return bt(n,e,"Penance \u2022 Deliver 5 ash at the northern altar");Oo(e,!1)}else H(e,{x:0,z:-31})<3?Oo(e,!0):bt(n,e,"The portal opens beside the north bell");if(e.zone==="abyss"&&i==="use"){if(H(e,{x:116,z:-10})<3){if((e.ash||0)<5)return bt(n,e,"Gather 5 ash from the violet spires");if(e.deeds>=0)return bt(n,e,"No penance due");let s=Math.min(500,-e.deeds);return e.ash-=5,In(n,e,s,"Ash penance"),bt(n,e,"Penance \u2022 +"+s+" deeds \xB7 "+e.deeds+" now")}if(H(e,{x:106,z:0})<3&&e.runes)return e.runes--,e.ore+=2,bt(n,e,"Smuggler \u2022 Two ore for one rune");if(H(e,{x:126,z:0})<3&&e.ore>=2&&e.blade)return e.ore-=2,e.blade.cursed=!0,bt(n,e,"Ash temper \u2022 +2 damage in the Rift");if(Math.abs(Math.abs(e.x-116)-7)<2&&Math.abs(Math.abs(e.z)-7)<2&&!(e.ashAt>n.time))return e.ash=(e.ash||0)+1,e.ashAt=n.time+6,bt(n,e,"Ash "+e.ash+" \u2022 Spires recharge in 6s");bt(n,e,"Violet spires yield ash \u2022 P shows the map key")}if(i==="steal"&&!(e.theft>n.time)){let s=n.shops.find(o=>H(e,o)<2.5&&o.stock);if(!s)return bt(n,e,"Move closer to a stocked stall");s.stock--,e.theft=n.time+20,e.runes++;let r=!n.strike&&n.bots.some(o=>!(o.down>n.time)&&H(o,e)<(e.sneaking?3:n.patrol>n.time?9:6)&&Mr(o,e)&&Math.cos(Math.atan2(e.x-o.x,e.z-o.z)-o.yaw)>0);In(n,e,r?-350:-50,"Theft from "+s.owner),r&&Po(n,e,t),bt(n,e,r?"Caught stealing \u2022 Watch alerted":"Stolen rune \u2022 Unseen")}if(i==="claim"&&H(e,{x:0,z:-13})<3){if(n.morale<30)return n.ruler="",n.tax=0,n.morale=55,bt(n,e,"Rebellion \u2022 Tax repealed");e.deeds>=1e3&&!n.ruler&&(n.ruler=e.maker),n.ruler&&n.ruler===e.maker?(n.tax=((n.tax||0)+3)%18,bt(n,e,"Crown levy \u2022 "+n.tax+"%")):bt(n,e,"A protector may claim an empty throne")}}}function Zh(n,e,t,i){if(!(e.duel||!al(e)||e.inv>1)){for(let[s,r]of Object.entries(n.players))if(!(r===e||r.duel||r.inv>0||!al(r)||H(i||e,r)>(i?.95:3)||!Mr(e,r)||!i&&Math.cos(Math.atan2(r.x-e.x,r.z-e.z)-e.yaw)<0||Ls(e)&&r.side===e.side)){if(r.act==="parry"&&r.left>.24)return xr(n,r),!0;if(Ls(e))return gp(n,e,r,i?.power??Cs(n,e)),!0;if(r.hp-=i?.power??Cs(n,e),r.inv=.5,r.hp>0)return!0;for(let o of["ore","runes"]){let a=Math.floor(.4*r[o]);r[o]-=a,e[o]+=a}return r.hp=Lt(r),r.zone==="abyss"?Oo(r,!0):Object.assign(r,{x:0,z:16,inv:4}),e.mark===s&&r.deeds<=-1e3&&!(r.pardon>n.time)&&n.cash.Elders>=26&&(n.cash.Elders-=2,e.coins+=2,r.pardon=n.time+216,e.mark=""),In(n,e,r.deeds<=-1e3?500:r.level<e.level?-800:-400,"Felled "+s),bt(n,r,"Defeated by "+t+" \u2022 Lost 40% of materials"),!0}}}function _p(n,e){n.morale??=80,n.tax??=0,n.morale=Math.min(100,Math.max(0,n.morale+e*(n.tax>12?-.6:.04))),mp(n,e)}var ll,al,jh,ko=Ge(()=>{le();xp();yr();Pt();Is();Li();ll=n=>n<=-5e3?"Exile":n<=-1e3?"Outlaw":n>=5e3?"Paragon":n>=1e3?"Protector":"Citizen",al=n=>n.x>70||n.z<=-23,jh={x:116,z:12}});function as(n,e){if(n.level??=0,n.xp??=0,n.points??=0,!(n.level>=100))for(n.xp+=e;n.level<100&&n.xp>=cl(n.level);)n.xp-=cl(n.level++),n.points+=5}function vp(n,e,t,i){e.stats??={},e.hidden??={},e.seen??=[],as(e,0);let s=x=>{e.msg=x,e.until=n.time+4};if(/^stat[0-5]$/.test(t)&&e.points>0){let x=$h[+t[4]];e.stats[x]=(e.stats[x]||0)+1,e.points--}for(let[x,g,m]of Hn)H(e,{x:g,z:m})<3&&!e.seen.includes(x)&&(e.seen.push(x),as(e,10));!e.originDone&&[e.contracts,e.seen.includes("Sunwell"),e.kills,e.smith||e.forged][e.k]&&(e.originDone=!0,as(e,40),s(zo[e.k][0]+" \u2022 +40 XP"));let r={Composure:e.guards>=5,Indomitable:e.lastStand,Insight:e.seen.length>=5,Dignity:e.works>=2||Object.values(e.bonds||{}).filter(x=>x.trust>=5).length>=3,Persistence:e.mined>=10||e.falls>=3};for(let[x,g]of Object.entries(r))g&&!e.hidden[x]&&(e.hidden[x]=!0,s("\u2726 Awakened \u2022 "+x));let o=(e.accessory?.dur?90:60)+_n(e,"INT")*3;e.mana=Math.min(o,(e.mana??o)+i*(3+_n(e,"MAG")*.3));let a=x=>n.foes.filter(g=>!g.dead&&H(e,g)<=x).sort((g,m)=>H(e,g)-H(e,m)),l=(x,g)=>{x&&!x.dead&&hl(n,e,x,g+Math.floor(_n(e,"MAG")/5))};if(e.turret?.until>n.time&&e.turret.next<=n.time){let x=e.turret;x.next=n.time+1.5,l(n.foes.find(g=>!g.dead&&H(x,g)<8),1)}if(e.bolt){let x=e.bolt;x.x+=x.dx*i,x.z+=x.dz*i;let g=n.foes.find(m=>!m.dead&&H(x,m)<.95);(g||!It(x.x,x.z)||n.time>x.until)&&(l(g,3),delete e.bolt)}if(!/^skill[1-3]$/.test(t))return;let c=+t[5]-1,u=[12,24,18][c];if(e.left>0||e.cool>n.time||e.mana<u)return s("Recover before casting");let h=a(8)[0];e.accessory?.dur&&e.accessory.dur--,e.mana-=u,e.cool=n.time+2/(1+_n(e,"INT")*.015),s(Bo[e.k][c]),h&&(e.yaw=Math.atan2(h.x-e.x,h.z-e.z));let d=Math.sin(e.yaw),f=Math.cos(e.yaw);switch(e.px=e.x,e.pz=e.z,e.pulse=n.time+.8,e.k*3+c){case 0:case 6:e.vx=d*24,e.vz=f*24,e.k===2&&(e.vy=4),h&&H(e,h)<4.6&&l(h,e.k===2?4:3);break;case 1:e.banner={x:e.x,z:e.z,until:n.time+12};break;case 2:e.diplomat=n.time+5;break;case 3:e.bolt={x:e.x,z:e.z,dx:d*14,dz:f*14,until:n.time+.83};break;case 4:for(let x of a(5))x.slow=n.time+5,l(x,2);break;case 5:for(let x of Object.values(n.players))H(e,x)<7&&(x.hp=Math.min(Lt(x),x.hp+3));break;case 7:e.fury=n.time+10;for(let x of a(5))x.max===3&&(x.stun=n.time+2);break;case 8:h&&H(e,h)<3.5&&(l(h,4),e.hp=Math.min(Lt(e),e.hp+2));break;case 9:for(let x of a(4))x.stun=n.time+2,x.wind=0,l(x,2);break;case 10:e.turret={x:e.x,z:e.z,next:n.time,until:n.time+18};break;case 11:e.inv=4;break}}function hl(n,e,t,i){if(t.hp-=i,t.damage=i,t.flash=.24,t.hp>0){if(t.max>3&&t.hp<=t.max/2&&!t.enraged){t.enraged=!0,t.cd=0;for(let s of[-1,1])n.foes[s===-1?7:8]={x:s*3,z:-28,ox:s*3,oz:-28,hp:3,max:3,dead:0,cd:1,yaw:0,kind:"Cinder",summon:!0};n.news="The bell cracks \u2022 Double slam",n.newsUntil=n.time+4}return}if(t.wind=0,t.dead=t.max>3?65:25,e.kills++,n.hunts=(n.hunts||0)+1,as(e,t.max>3?100:25),e.hp<Lt(e)/4&&(e.lastStand=!0),e.blade?.tier>=4&&e.blade.dur&&(e.blade.echo=(e.blade.echo||0)+1),t.max>3&&(e.cores=(e.cores||0)+1),t.kind==="Sentinel"&&(e.shards=(e.shards||0)+1),t.max>3){for(let s of n.foes)s.summon&&(s.dead=1);n.invasion&&(n.invasion=!1,n.news="The brood is broken",n.newsUntil=n.time+6)}e.runes+=t.max>3?3:1,e.msg=t.max>3?"Guardian fallen \u2022 +3 runes":"Hunt complete \u2022 +1 rune",e.until=n.time+3,ep(n,e,t)}var $h,Jh,_n,Bo,zo,cl,Ho=Ge(()=>{le();mr();Pt();Li();$h=["STR","STA","AGI","INT","DEX","MAG"],Jh=[{INT:1.35},{MAG:1.45},{STR:1.45,AGI:1.2},{DEX:1.5,STA:1.25}],_n=(n,e)=>(n.stats?.[e]||0)*(Jh[n.k]?.[e]||1),Bo=[["Vanguard thrust","Rally standard","Envoy guard"],["Winter bolt","Frost nova","Mend pulse"],["Fang leap","Blood howl","Siphon"],["Quake","Sentry","Iron guard"]],zo=[["Broken Charter","Deliver a guild contract."],["Severed Leyline","Find the Sunwell."],["Last of Greyfang","Defeat a creature."],["Cold Anvil","Forge or temper a blade."]],cl=n=>40+n*15});function Mp(n,e,t,i){let s=document.getElementById("modal"),[r,o]=zo[e.k],a=Object.keys(e.hidden||{}),l=(u,h,d=!1)=>'<button data-order="'+u+'" '+(d?"disabled":"")+">"+h+"</button>";s.innerHTML=`<small>Level ${e.level||0}\u3000 /\u3000 ${e.xp||0} of ${cl(e.level||0)} XP\u3000 \xB7\u3000 ${ll(e.deeds)}</small>
 <h2>${r}</h2><p>${e.originDone?"\u2713 Origin complete":o}\u3000${e.points||0} points available</p>
 <div class=allocation>${$h.map((u,h)=>l("stat"+h,u+"\u3000"+_n(e,u).toFixed(1)+"\u3000\xD7"+(Jh[e.k][u]||1)+"\u3000+",!e.points)).join("")}</div>
 <p>Strength improves damage, stamina raises health, agility increases speed, intellect reduces cooldowns, dexterity aids forging and guards, and magic strengthens spells.</p>
 <small>Kin arts\u3000 \xB7\u3000 ${Math.floor(e.mana||0)} mana</small><p>${Bo[e.k].map((u,h)=>l("skill"+(h+1),h+1+"\u3000"+u)).join(" ")}</p>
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
 ${n.cash.Reserve?l("buyAsh","1 \u2662 \u2192 "+gr(n).buy+" ash",!gr(n).buy)+" "+l("sellAsh",gr(n).sell+" ash \u2192 1 \u2662",!gr(n).sell):l("seedPool","Ruler \xB7 seed reserve for 6 \u2662")}
 ${l("buySeal","6 ash \u2192 seal")} ${l("spendSeal","Seal \u2192 forge core")}
 <p>Siege entry is voluntary. Losing champions above level 10 reset to level 10. Their equipped blade shatters. Other property stays safe.</p>
 ${n.war?e.zone==="arena"?"Capture the seal. Only leaders score occupation in round three.":l("spectate",e.watch?"Leave stands":"Spectate"):l("enlist",e.enlisted?"Withdraw":"Accept risk and enlist")}
 <p>${n.war?"Hold the central seal\u3000"+n.war.light+" vs "+n.war.dark:"Next siege selection in "+Math.ceil((n.nextWar-n.time)/60)+" minutes. A paragon and exile must both be present."}</p>
 ${(n.chronicle||[]).map(u=>u.era+" \xB7 "+u.light+" vs "+u.dark).join("<br>")}</details>
 <details><summary>World epics</summary>${(n.epics||[]).map(u=>"<p>Day "+u.day+" \xB7 "+u.text+"</p>").join("")||"<p>Complete the six works to leave a mark.</p>"}</details>
 <p>${l("call","Starcall")} ${l("rift","Cross portal")} <button class=gold id=close>Return</button></p>`,s.hidden=!1,s.querySelector("#close").onclick=i;let c=s.querySelector("#levy");c&&(c.oninput=()=>{c.nextElementSibling.textContent=c.value+"%",c.nextElementSibling.nextElementSibling.dataset.order="levy"+c.value});for(let u of s.querySelectorAll("[data-order]"))u.onclick=()=>{i(),t(u.dataset.order)}}var bp=Ge(()=>{le();nl();ko();Ho()});async function Qh(n,e){let t=await fetch("/account"+n,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:{}),i=await t.json();if(!t.ok)throw Error(i.error||"Could not connect.");return i}async function Sp(n){if(!document.body.hasAttribute("data-accounts"))return n();let e=document.getElementById("modal");e.hidden=!1;let t=()=>{e.hidden=!0,e.replaceChildren()},i=o=>{e.innerHTML="<small>Alderfall Online\u3000 /\u3000 Shared world</small>"+o+"<p id=error role=alert></p><button id=close>Back</button>",e.querySelector("#close").onclick=t},s=o=>{i("<h2>Welcome, @"+o.name+"</h2>"+(o.reset?'<p>Save this private recovery code. It is shown only once and can reset your password.</p><code style="display:block;user-select:all;overflow-wrap:anywhere;color:#ffd591;margin-bottom:18px">'+o.reset+"</code>":"")+"<button id=join class=gold>Enter shared world</button> <button id=signout>Sign out</button> <button id=invite>Copy link</button>"),e.querySelector("#join").onclick=()=>{t(),n()},e.querySelector("#invite").onclick=async a=>{await navigator.clipboard.writeText(location.origin),a.target.textContent="Copied"},e.querySelector("#signout").onclick=async()=>{await Qh("/logout",{}),r("login")}};function r(o){let a={login:"Sign in",register:"Create account",reset:"Reset password"}[o];i("<h2>"+a+'</h2><p>Your handle is visible to other players. Pick a nickname and a unique passphrase.</p><form id=credentials><label>Handle<input name=handle autocomplete=username maxlength=18 pattern="[a-zA-Z][a-zA-Z0-9_]{2,17}" required></label>'+(o==="reset"?"<label>Recovery code<input name=code required></label>":"")+"<label>"+(o==="reset"?"New password":"Password")+'<input type=password name=password placeholder="12 or more characters" autocomplete="'+(o==="login"?"current-password":"new-password")+'" minlength=12 maxlength=128 required></label><button class=gold>'+a+"</button></form>"+["register","login","reset"].filter(c=>c!==o).map(c=>'<button data-mode="'+c+'">'+{register:"Create account",login:"Sign in",reset:"Forgot password?"}[c]+"</button>").join(" "));for(let c of e.querySelectorAll("[data-mode]"))c.onclick=()=>r(c.dataset.mode);let l=e.querySelector("form");l.onsubmit=async c=>{c.preventDefault(),l.querySelector("button").disabled=!0;try{let u=await Qh("/"+o,Object.fromEntries(new FormData(l)));s(u)}catch(u){document.getElementById("error").textContent=u.message,l.querySelector("button").disabled=!1}}}i("<p>Connecting\u2026</p>");try{let o=await Qh("");e.hidden||(o.name?s(o):r("register"))}catch{i("<p>Connection unavailable. Please try again.</p>")}}var Tp=Ge(()=>{le()});function Ep(n,e,t){let i=n.querySelector("#stick"),s=i.firstElementChild;function r(o){let a=i.getBoundingClientRect(),l=o.clientX-a.x-a.width/2,c=o.clientY-a.y-a.height/2,u=Math.hypot(l,c),h=Math.max(u,a.width*.33);s.style.transform="translate("+l/h*31+"px,"+c/h*31+"px)",e(u<7?0:l/h,u<7?0:c/h,u>a.width*.38)}i.onpointerdown=o=>{i.setPointerCapture(o.pointerId),r(o)},i.onpointermove=o=>{i.hasPointerCapture(o.pointerId)&&r(o)},i.onlostpointercapture=()=>{s.style.transform="",e(0,0,!1)};for(let o of n.querySelectorAll("button"))o.onpointerdown=a=>{a.preventDefault(),t(o.dataset.cmd)}}var Ap=Ge(()=>{le()});function wp(n,e,t,i){let s=(d,f)=>'<button data-work="'+d+'">'+f+"</button>",r=(n.market||[]).map(d=>"<p>"+ul(d.item||null).replace("Starter sword","Sold")+"\u3000"+(d.owner===e.maker?s("collect",d.item?"Reclaim":"Collect "+d.till+" \u2662"):d.item?s("order"+d.lot,"Buy for "+d.price+" \u2662"):"")+"</p>").join(""),o=(e.history||[]).map(d=>"Day "+d.day+"\u3000"+d.reason+"\u3000"+(d.n>0?"+":"")+d.n).join("<br>");Qt("modal").innerHTML="<small>Alderfall\u3000 /\u3000 "+(e.maker||"Visitor")+"</small><h2>Blade exchange</h2><aside>"+Pi[e.k].weapon+" \xB7 "+(e.blade?"Bound to "+ul(e.blade):"Unbound")+"</aside>"+(e.reserve?ul(e.reserve)+" "+s("swap","Equip reserve"):"")+"<p>At Bram\u2019s forge, press B with 2 ore and 1 rune. Press B again in the gold band for each of four steps. A guardian core and precise timing can produce a mythic blade.</p>"+s("forge","Track forge")+" "+s("repair","Repair for 1 ore")+(e.k===3?" "+s("reinforce","Reinforce once \xB7 3 ore + 1 rune")+"<p>Fully repair and add 25 permanent integrity. Your mark stays with the blade when sold.</p>":"")+"<p>List at the striped stall southeast of the square. A buyer takes the blade immediately. Return here to collect payment.</p>"+s("stall","Track stall")+" "+s("price","Price \xB7 "+(e.price||"Auto"))+" "+s("list","List equipped blade")+"<p>Sales carry a 1.5% duty plus council levy. Fractional fees carry over.</p>"+r+"<hr><small>Deeds\u3000"+(e.deeds||0)+"</small><p>"+o+"</p><p>V challenges or accepts a nearby player\u2019s duel. V again ends it. A reported assault alerts Finn. Bring 2 ore and 1 rune to the elder for restitution.</p>"+s("settle","Pay restitution")+" <button id=close class=gold>Return</button>";let a=e.blade,l=ws(n,e.maker),c=Object.entries(el).map(([d,f])=>s(d,f+" \xB7 "+(e[d]?.dur||"Craft"))).join(" "),u=a?.maker===e.maker&&a?.tier>=4&&!a.lore?'<form id=engrave><input required placeholder="Weapon name" maxlength=22 minlength=2><input required placeholder="One line of lore" maxlength=70><button>Seal inscription</button></form>':"";Qt("modal").querySelector("aside").insertAdjacentHTML("afterend",`
 <p>${a?.lore||""} ${a?.rune||""}</p>
 ${a?.ego?"<p>"+a.ego.nature+" \xB7 Ego "+a.ego.level+" \xB7 "+(Co(e)<0?"Refusing bond":a.ego.memories.join(" / "))+"</p>":""}
 ${u}
 <details><summary>Workshop \xB7 Armor, tools and runes</summary>
 <p>Each piece costs two ore and a rune at the forge. A coat blocks every third hit. Picks gather extra ore. Moonstones add 30 mana.</p>
 ${c} ${s("salvage","Smelt shards \xB7 "+(e.shards||0))}
 <p>Elves can bind a rune for three runes. Trade enchanted blades through the exchange.</p>
 ${["Frost","Leech","Ward"].map((d,f)=>s("enchant"+f,d)).join(" ")}</details>
 <details><summary>My business \xB7 ${l?l.owner:"Open a stall"}</summary>
 <p>${l?"Your stall stands at "+l.x+", "+l.z+". "+(l.paid>n.time?l.clerk+" on duty for "+Math.ceil(l.paid-n.time)+" seconds":"Serve in person or pay a clerk to handle your listings while away."):"Visit a vacant plot near the exchange (\u22126, 8), on the south road (\xB110, 12), or in the Rift."}</p>
 ${l?s("clerk","Pay one day \xB7 1 \u2662")+" "+s("dye","Change awning"):s("charter","Claim plot \xB7 4 \u2662")}
 <p>Collected duties \xB7 ${n.duties||0} \u2662</p></details>`);let h=Qt("engrave");h&&(h.onsubmit=d=>{d.preventDefault();let f="inscribe:"+h.elements[0].value+":"+h.elements[1].value;if(!kh(f)){h.elements[1].setCustomValidity("Use letters, digits, spaces or basic punctuation"),h.reportValidity(),h.elements[1].oninput=()=>h.elements[1].setCustomValidity("");return}i(),t(f)}),Qt("modal").hidden=!1,Qt("close").onclick=i;for(let d of Qt("modal").querySelectorAll("[data-work]"))d.onclick=()=>{i(),t(d.dataset.work)}}function Rp(n,e){Qt("energy").style.width=(e.stamina??100)/Io(e)*100+"%";let t=e.deeds||0;Qt("deed").textContent=(e.wanted>n.time?"WANTED \xB7 ":e.report?"Witness running \xB7 ":ll(t)+" ")+(t>0?"+":"")+t,Qt("fame").style.left=50+t/200+"%";let i=e.forge;Qt("smith").hidden=!i,i&&(Qt("phase").textContent=i.phase+1+" / 4\u3000"+op[i.phase],Qt("progress").textContent="B\u3000Strike in the gold band\u3000 \xB7\u3000 "+Math.ceil(16-(n.time-i.start))+"s",Qt("band").style.left=Bh[i.phase]*100+"%",Qt("needle").style.left=zh(n.time,i)*100+"%"),Qt("gear").textContent=e.duel?"Duel \u2022 "+(e.duelHP??8)+" vs "+(n.players[e.duel]?.duelHP??8)+"\u3000V stop":e.blade?ul(e.blade):"",H(e,_r)<3&&!i&&(Qt("prompt").textContent="B\u3000Forge a blade\u3000 \xB7\u3000 M\u3000Equipment"),H(e,vr)<3&&(Qt("prompt").textContent="M\u3000Trade at the blade exchange")}var Qt,ul,Cp=Ge(()=>{le();yr();mr();ko();Is();Pt();Qt=n=>document.getElementById(n),ul=n=>n?il[n.tier]+" "+n.name+" #"+n.serial+" \xB7 "+n.maker+" \xB7 "+n.dur+"/"+n.max+(n.echo?" \xB7 "+n.echo+" echoes":"")+(n.reinforced?" \xB7 Reinforced by "+n.reinforced:"")+(n.cursed?" \xB7 Ashbound":""):"Starter sword"});function ei(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function Rx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cx(n,e,t){return n!==e?(t-n)/(e-n):0}function ea(n,e,t){return(1-t)*n+t*e}function Ix(n,e,t,i){return ea(n,e,1-Math.exp(-t*i))}function Px(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function Lx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ux(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Nx(n,e){return n+Math.random()*(e-n)}function Fx(n){return n*(.5-Math.random())}function Ox(n){n!==void 0&&(Ip=n);let e=Ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kx(n){return n*Qo}function Bx(n){return n*Ws}function zx(n){return(n&n-1)===0&&n!==0}function Hx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function ed(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ig(){let n=Wr("canvas");return n.style.display="block",n}function Xr(n){n in Lp||(Lp[n]=!0,console.warn(n))}function sg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Wx(){let n={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tn]:{primaries:e,whitePoint:i,transfer:na,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Dp,fromXYZ:Up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function su(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Us.fromArray(n,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),u=i.dot(Us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function iy(n,e,t,i,s,r,o,a){let l;if(e.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ti,a),l===null)return null;Al.copy(a),Al.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:n}}function wl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,bl),n.getVertexPosition(l,Sl),n.getVertexPosition(c,Tl);let u=iy(n,e,t,i,bl,Sl,Tl,Xp);if(u){let h=new L;Bi.getBarycoord(Xp,bl,Sl,Tl,h),s&&(u.uv=Bi.getInterpolatedAttribute(s,a,l,c,h,new Oe)),r&&(u.uv1=Bi.getInterpolatedAttribute(r,a,l,c,h,new Oe)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Bi.getNormal(bl,Sl,Tl,d.normal),u.face=d,u.barycoord=h}return u}function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function sy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}function Il(n,e,t,i,s,r){kr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Yo.x=r*kr.x-s*kr.y,Yo.y=s*kr.x+r*kr.y):Yo.copy(kr),n.copy(e),n.x+=Yo.x,n.y+=Yo.y,n.applyMatrix4(ag)}function Nl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),jl.fromBufferAttribute(a,r),t.distanceSqToSegment(Kl,jl,Tu,rm)>i)return;Tu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:rm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function cm(n,e,t,i,s,r,o){let a=Iu.distanceSqToPoint(n);if(a<t){let l=new L;Iu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function kl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function py(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function my(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function hm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function lg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}function gy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return Sa;case"quaternion":return vi;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function xy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gy(n.type);if(n.times===void 0){let t=[],i=[];lg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}function sd(n,e,t,i){let s=wy(i);switch(t){case qu:return n*e;case vc:return n*e/s.components*s.byteLength;case Mc:return n*e/s.components*s.byteLength;case Ku:return n*e*2/s.components*s.byteLength;case bc:return n*e*2/s.components*s.byteLength;case Yu:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case wc:return Math.max(n,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wy(n){switch(n){case ri:case Vu:return{byteLength:1,components:1};case io:case Gu:case so:return{byteLength:2,components:1};case yc:case _c:return{byteLength:2,components:4};case vs:case xc:case Gn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var pm,Fu,mm,Ou,oc,Si,ti,nn,sn,ji,zs,Zi,ku,Bu,gm,ps,xm,ym,_m,vm,Mm,bm,Sm,Tm,zl,Hl,Em,Am,wm,Rm,Cm,Im,Pm,Lm,Dm,ac,lc,cc,Hs,hc,uc,dc,fc,zu,Um,Nm,$i,Fm,Om,km,Bm,zm,Hm,Vm,Ru,Gm,Hu,Js,Qs,pc,mc,Ia,ms,fi,Vr,en,gc,er,pn,no,si,ri,Vu,Gu,io,xc,vs,Gn,so,yc,_c,ro,Wu,Xu,qu,Yu,Nn,Gr,oo,vc,Mc,Ku,bc,Sc,Pa,La,Da,Ua,Tc,Ec,Ac,wc,Rc,Cc,Ic,Pc,Lc,Dc,Uc,Nc,Fc,Oc,kc,Bc,zc,Hc,Vc,Gc,Wc,Xc,qc,Yc,Kc,jc,Zc,$c,Jc,Wm,Xm,Vs,Gs,Bl,ks,Bs,ta,Qc,qm,ju,Na,ao,Ym,Km,Zu,jm,Ji,Wt,tn,na,ut,Os,Cu,Zm,$m,Jm,$u,Qm,eg,tg,ng,Vl,Ju,Qn,ia,mi,an,Ip,Qo,Ws,Qi,Oe,Jt,L,eu,Pp,Xe,tu,Lp,Dp,Up,et,Sr,Gl,Xx,qr,qx,iu,Xt,rt,Wl,gi,sa,Xl,Dn,Di,jn,dl,Tr,Er,Ar,ls,cs,Ds,Vo,fl,pl,Us,Yx,Go,ru,vn,Ui,ou,ml,hs,au,gl,lu,Xs,Ve,wr,Zn,Kx,jx,us,xl,Pn,Np,Fp,ni,ra,Zx,Op,Rr,Ni,yl,Wo,$x,Jx,kp,Bp,zp,Hp,Qx,Cr,cu,vt,$n,Fi,hu,Oi,Ir,Pr,Vp,uu,du,fu,pu,mu,gu,Bi,rg,ds,_l,Se,ln,ey,mn,Dt,zt,vl,ty,pt,oa,aa,ct,ny,Vn,yu,Lr,Ln,Xo,$t,St,Gp,Ns,Ml,Wp,bl,Sl,Tl,_u,El,Xp,Al,$e,Un,og,ry,oy,Mn,la,fs,qp,Yp,Ht,Dr,Ur,ql,ca,Yl,fn,ay,Yr,ha,ua,qs,dn,gs,Kr,Nr,qo,Fr,Or,kr,Yo,ag,Rl,Ko,Cl,Kp,vu,jp,da,Zp,$p,Jp,ly,Qp,Pl,Mu,em,bu,fa,jr,pa,tm,cy,ma,xs,Br,nm,Ll,im,hy,jo,Zo,ys,Su,uy,dy,di,Fs,fy,Dl,Zr,$r,Kl,jl,sm,$o,Ul,Tu,rm,Ys,om,am,ga,xa,xi,lm,Iu,Fl,Ol,Hi,ya,_a,va,Jr,Vi,Qr,ii,Ma,bn,_s,yi,eo,Gi,Vt,Sn,Zl,$l,Wi,Jl,ba,Ql,Tn,Xi,Sa,_i,ec,vi,qi,Mi,Ks,pi,tc,cg,bi,ki,Pu,to,zr,nc,Ta,js,Ea,Eu,um,dm,Aa,Lu,wa,fm,Jo,Au,Du,Yi,Zs,Uu,$s,Ki,wu,Ra,ic,sc,nd,yy,id,_y,vy,My,by,Sy,Ty,Ey,Nu,ft,rc,Ay,Ca,rd=Ge(()=>{le();pm=0,Fu=1,mm=2,Ou=1,oc=2,Si=3,ti=0,nn=1,sn=2,ji=0,zs=1,Zi=2,ku=3,Bu=4,gm=5,ps=100,xm=101,ym=102,_m=103,vm=104,Mm=200,bm=201,Sm=202,Tm=203,zl=204,Hl=205,Em=206,Am=207,wm=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Dm=214,ac=0,lc=1,cc=2,Hs=3,hc=4,uc=5,dc=6,fc=7,zu=0,Um=1,Nm=2,$i=0,Fm=1,Om=2,km=3,Bm=4,zm=5,Hm=6,Vm=7,Ru="attached",Gm="detached",Hu=300,Js=301,Qs=302,pc=303,mc=304,Ia=306,ms=1e3,fi=1001,Vr=1002,en=1003,gc=1004,er=1005,pn=1006,no=1007,si=1008,ri=1009,Vu=1010,Gu=1011,io=1012,xc=1013,vs=1014,Gn=1015,so=1016,yc=1017,_c=1018,ro=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,Nn=1023,Gr=1026,oo=1027,vc=1028,Mc=1029,Ku=1030,bc=1031,Sc=1033,Pa=33776,La=33777,Da=33778,Ua=33779,Tc=35840,Ec=35841,Ac=35842,wc=35843,Rc=36196,Cc=37492,Ic=37496,Pc=37808,Lc=37809,Dc=37810,Uc=37811,Nc=37812,Fc=37813,Oc=37814,kc=37815,Bc=37816,zc=37817,Hc=37818,Vc=37819,Gc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Kc=36283,jc=36284,Zc=36285,$c=36286,Jc=2200,Wm=2201,Xm=2202,Vs=2300,Gs=2301,Bl=2302,ks=2400,Bs=2401,ta=2402,Qc=2500,qm=2501,ju=0,Na=1,ao=2,Ym=3200,Km=3201,Zu=0,jm=1,Ji="",Wt="srgb",tn="srgb-linear",na="linear",ut="srgb",Os=7680,Cu=519,Zm=512,$m=513,Jm=514,$u=515,Qm=516,eg=517,tg=518,ng=519,Vl=35044,Ju="300 es",Qn=2e3,ia=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ip=1234567,Qo=Math.PI/180,Ws=180/Math.PI;Qi={DEG2RAD:Qo,RAD2DEG:Ws,generateUUID:ei,clamp:Ze,euclideanModulo:Qu,mapLinear:Rx,inverseLerp:Cx,lerp:ea,damp:Ix,pingpong:Px,smoothstep:Lx,smootherstep:Dx,randInt:Ux,randFloat:Nx,randFloatSpread:Fx,seededRandom:Ox,degToRad:kx,radToDeg:Bx,isPowerOfTwo:zx,ceilPowerOfTwo:Hx,floorPowerOfTwo:Vx,setQuaternionFromProperEuler:Gx,normalize:ht,denormalize:Jn},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==x){let m=1-a,p=l*d+c*f+u*x+h*g,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let w=Math.sqrt(b),E=Math.atan2(w,p*M);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let y=a*M;if(l=l*m+d*y,c=c*m+f*y,u=u*m+x*y,h=h*m+g*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-a*f,e[t+2]=c*x+u*f+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new L,Pp=new Jt,Xe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],x=i[8],g=s[0],m=s[3],p=s[6],M=s[1],b=s[4],y=s[7],w=s[2],E=s[5],I=s[8];return r[0]=o*g+a*M+l*w,r[3]=o*m+a*b+l*E,r[6]=o*p+a*y+l*I,r[1]=c*g+u*M+h*w,r[4]=c*m+u*b+h*E,r[7]=c*p+u*y+h*I,r[2]=d*g+f*M+x*w,r[5]=d*m+f*b+x*E,r[8]=d*p+f*y+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=t*h+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(s*c-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tu.makeScale(e,t)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new Xe;Lp={};Dp=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et=Wx();Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=Wr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xx=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nu(s[o].image)):r.push(nu(s[o]))}else r=nu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};qx=0,iu=new L,Xt=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,r=pn,o=si,a=Nn,l=ri,c=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ei(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Hu;Xt.DEFAULT_ANISOTROPY=1;rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,w=(p+1)/2,E=(u+d)/4,I=(h+g)/4,C=(x+m)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=I/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=I/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-g)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Xt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sa=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xl=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),fl.subVectors(this.max,Vo),Tr.subVectors(e.a,Vo),Er.subVectors(e.b,Vo),Ar.subVectors(e.c,Vo),ls.subVectors(Er,Tr),cs.subVectors(Ar,Er),Ds.subVectors(Tr,Ar);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return!su(t,Tr,Er,Ar,fl)||(t=[1,0,0,0,1,0,0,0,1],!su(t,Tr,Er,Ar,fl))?!1:(pl.crossVectors(ls,cs),t=[pl.x,pl.y,pl.z],su(t,Tr,Er,Ar,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,dl=new Dn,Tr=new L,Er=new L,Ar=new L,ls=new L,cs=new L,Ds=new L,Vo=new L,fl=new L,pl=new L,Us=new L;Yx=new Dn,Go=new L,ru=new L,vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(ru)),this.expandByPoint(Go.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new L,ou=new L,ml=new L,hs=new L,au=new L,gl=new L,lu=new L,Xs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ou.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ml),a=hs.dot(this.direction),l=-hs.dot(ml),c=hs.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ou).addScaledVector(ml,d),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,r){au.subVectors(t,e),gl.subVectors(i,e),lu.crossVectors(au,gl);let o=this.direction.dot(lu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,e);let l=a*this.direction.dot(gl.crossVectors(hs,gl));if(l<0)return null;let c=a*this.direction.dot(au.cross(hs));if(c<0||l+c>o)return null;let u=-a*hs.dot(lu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,g,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,g=c*h;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kx,e,jx)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),us.crossVectors(i,Pn),us.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),us.crossVectors(i,Pn)),us.normalize(),xl.crossVectors(Pn,us),s[0]=us.x,s[4]=xl.x,s[8]=Pn.x,s[1]=us.y,s[5]=xl.y,s[9]=Pn.y,s[2]=us.z,s[6]=xl.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],x=i[2],g=i[6],m=i[10],p=i[14],M=i[3],b=i[7],y=i[11],w=i[15],E=s[0],I=s[4],C=s[8],v=s[12],S=s[1],D=s[5],B=s[9],X=s[13],K=s[2],J=s[6],Y=s[10],re=s[14],q=s[3],fe=s[7],ye=s[11],Ee=s[15];return r[0]=o*E+a*S+l*K+c*q,r[4]=o*I+a*D+l*J+c*fe,r[8]=o*C+a*B+l*Y+c*ye,r[12]=o*v+a*X+l*re+c*Ee,r[1]=u*E+h*S+d*K+f*q,r[5]=u*I+h*D+d*J+f*fe,r[9]=u*C+h*B+d*Y+f*ye,r[13]=u*v+h*X+d*re+f*Ee,r[2]=x*E+g*S+m*K+p*q,r[6]=x*I+g*D+m*J+p*fe,r[10]=x*C+g*B+m*Y+p*ye,r[14]=x*v+g*X+m*re+p*Ee,r[3]=M*E+b*S+y*K+w*q,r[7]=M*I+b*D+y*J+w*fe,r[11]=M*C+b*B+y*Y+w*ye,r[15]=M*v+b*X+y*re+w*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],M=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,b=x*d*c-u*m*c-x*l*f+o*m*f+u*l*p-o*d*p,y=u*g*c-x*h*c+x*a*f-o*g*f-u*a*p+o*h*p,w=x*h*l-u*g*l-x*a*d+o*g*d+u*a*m-o*h*m,E=t*M+i*b+s*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=M*I,e[1]=(g*d*r-h*m*r-g*s*f+i*m*f+h*s*p-i*d*p)*I,e[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*I,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*I,e[4]=b*I,e[5]=(u*m*r-x*d*r+x*s*f-t*m*f-u*s*p+t*d*p)*I,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*I,e[8]=y*I,e[9]=(x*h*r-u*g*r-x*i*f+t*g*f+u*i*p-t*h*p)*I,e[10]=(o*g*r-x*a*r+x*i*c-t*g*c-o*i*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*I,e[12]=w*I,e[13]=(u*g*s-x*h*s+x*i*d-t*g*d-u*i*m+t*h*m)*I,e[14]=(x*a*s-o*g*s-x*i*l+t*g*l+o*i*m-t*a*m)*I,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,g=o*u,m=o*h,p=a*h,M=l*c,b=l*u,y=l*h,w=i.x,E=i.y,I=i.z;return s[0]=(1-(g+p))*w,s[1]=(f+y)*w,s[2]=(x-b)*w,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(x+b)*I,s[9]=(m-M)*I,s[10]=(1-(d+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let c=1/r,u=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Qn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===Qn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ia)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===Qn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===ia)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new L,Zn=new Ve,Kx=new L(0,0,0),jx=new L(1,1,1),us=new L,xl=new L,Pn=new L,Np=new Ve,Fp=new Jt,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zx=0,Op=new L,Rr=new Jt,Ni=new Ve,yl=new L,Wo=new L,$x=new L,Jx=new Jt,kp=new L(1,0,0),Bp=new L(0,1,0),zp=new L(0,0,1),Hp={type:"added"},Qx={type:"removed"},Cr={type:"childadded",child:null},cu={type:"childremoved",child:null},vt=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new ni,i=new Jt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(Bp,e)}rotateZ(e){return this.rotateOnAxis(zp,e)}translateOnAxis(e,t){return Op.copy(e).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(Bp,e)}translateZ(e){return this.translateOnAxis(zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yl.copy(e):yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Wo,yl,this.up):Ni.lookAt(yl,Wo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,$x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vt.DEFAULT_UP=new L(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new L,Fi=new L,hu=new L,Oi=new L,Ir=new L,Pr=new L,Vp=new L,uu=new L,du=new L,fu=new L,pu=new rt,mu=new rt,gu=new rt,Bi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),Fi.subVectors(i,t),hu.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Fi),l=$n.dot(hu),c=Fi.dot(Fi),u=Fi.dot(hu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),Fi.subVectors(e,t),$n.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),$n.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,i),Pr.subVectors(r,i),uu.subVectors(e,i);let l=Ir.dot(uu),c=Pr.dot(uu);if(l<=0&&c<=0)return t.copy(i);du.subVectors(e,s);let u=Ir.dot(du),h=Pr.dot(du);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ir,o);fu.subVectors(e,r);let f=Ir.dot(fu),x=Pr.dot(fu);if(x>=0&&f<=x)return t.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Pr,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return Vp.subVectors(r,s),a=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(Vp,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(i).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},_l={h:0,s:0,l:0};Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Qu(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xu(o,r,e+1/3),this.g=xu(o,r,e),this.b=xu(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=rg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return et.workingToColorSpace(ln.copy(this),e),Math.round(Ze(ln.r*255,0,255))*65536+Math.round(Ze(ln.g*255,0,255))*256+Math.round(Ze(ln.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Wt){et.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(_l);let i=ea(ds.h,_l.h,t),s=ea(ds.s,_l.s,t),r=ea(ds.l,_l.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Se;Se.NAMES=rg;ey=0,mn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=zs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Hl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zt=new L,vl=new Oe,ty=0,pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}},oa=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},aa=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ct=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ny=0,Vn=new Ve,yu=new vt,Lr=new L,Ln=new Dn,Xo=new Dn,$t=new L,St=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Ln.min,Xo.min),Ln.expandByPoint($t),$t.addVectors(Ln.max,Xo.max),Ln.expandByPoint($t)):(Ln.expandByPoint(Xo.min),Ln.expandByPoint(Xo.max))}Ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$t.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),$t.add(Lr)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new L,l[C]=new L;let c=new L,u=new L,h=new L,d=new Oe,f=new Oe,x=new Oe,g=new L,m=new L;function p(C,v,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,v),x.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(D),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(D),a[C].add(g),a[v].add(g),a[S].add(g),l[C].add(m),l[v].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,v=M.length;C<v;++C){let S=M[C],D=S.start,B=S.count;for(let X=D,K=D+B;X<K;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let b=new L,y=new L,w=new L,E=new L;function I(C){w.fromBufferAttribute(s,C),E.copy(w);let v=a[C];b.copy(v),b.sub(w.multiplyScalar(w.dot(v))).normalize(),y.crossVectors(E,v);let D=y.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,D)}for(let C=0,v=M.length;C<v;++C){let S=M[C],D=S.start,B=S.count;for(let X=D,K=D+B;X<K;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[x++]=c[f++]}return new pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gp=new Ve,Ns=new Xs,Ml=new vn,Wp=new L,bl=new L,Sl=new L,Tl=new L,_u=new L,El=new L,Xp=new L,Al=new L,$e=class extends vt{constructor(e=new St,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(_u.fromBufferAttribute(h,e),o?El.addScaledVector(_u,u):El.addScaledVector(_u.sub(t),u))}t.add(El)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Ml.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ml,Wp)===null||Ns.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Gp.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Gp),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=b;y<w;y+=3){let E=a.getX(y),I=a.getX(y+1),C=a.getX(y+2);s=wl(this,p,e,i,c,u,h,E,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=wl(this,o,e,i,c,u,h,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=b;y<w;y+=3){let E=y,I=y+1,C=y+2;s=wl(this,p,e,i,c,u,h,E,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let M=m,b=m+1,y=m+2;s=wl(this,o,e,i,c,u,h,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Un=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function x(g,m,p,M,b,y,w,E,I,C,v){let S=y/I,D=w/C,B=y/2,X=w/2,K=E/2,J=I+1,Y=C+1,re=0,q=0,fe=new L;for(let ye=0;ye<Y;ye++){let Ee=ye*D-X;for(let qe=0;qe<J;qe++){let ot=qe*S-B;fe[g]=ot*M,fe[m]=Ee*b,fe[p]=K,c.push(fe.x,fe.y,fe.z),fe[g]=0,fe[m]=0,fe[p]=E>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(qe/I),h.push(1-ye/C),re+=1}}for(let ye=0;ye<C;ye++)for(let Ee=0;Ee<I;Ee++){let qe=d+Ee+J*ye,ot=d+Ee+J*(ye+1),mt=d+(Ee+1)+J*(ye+1),U=d+(Ee+1)+J*ye;l.push(qe,ot,U),l.push(ot,mt,U),q+=6}a.addGroup(f,q,v),f+=q,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};og={clone:tr,merge:cn},ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},la=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new L,qp=new Oe,Yp=new Oe,Ht=class extends la{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,qp,Yp),t.subVectors(Yp,qp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,ql=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ca=class extends Xt{constructor(e=[],t=Js,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ji});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=pn),new ql(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},fn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ha=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ua=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new L,gs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kr=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qo=new L,Fr=new L,Or=new L,kr=new Oe,Yo=new Oe,ag=new Ve,Rl=new L,Ko=new L,Cl=new L,Kp=new Oe,vu=new Oe,jp=new Oe,da=class extends vt{constructor(e=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qs(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new gs(i,3,0,!1)),Nr.setAttribute("uv",new gs(i,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),ag.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Il(Rl.set(-.5,-.5,0),Or,o,Fr,s,r),Il(Ko.set(.5,-.5,0),Or,o,Fr,s,r),Il(Cl.set(.5,.5,0),Or,o,Fr,s,r),Kp.set(0,0),vu.set(1,0),jp.set(1,1);let a=e.ray.intersectTriangle(Rl,Ko,Cl,!1,qo);if(a===null&&(Il(Ko.set(-.5,.5,0),Or,o,Fr,s,r),vu.set(0,1),a=e.ray.intersectTriangle(Rl,Cl,Ko,!1,qo),a===null))return;let l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:Bi.getInterpolation(qo,Rl,Ko,Cl,Kp,vu,jp,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Zp=new L,$p=new rt,Jp=new rt,ly=new L,Qp=new Ve,Pl=new L,Mu=new vn,em=new Ve,bu=new Xs,fa=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingBox.expandByPoint(Pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingSphere.expandByPoint(Pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(s),e.ray.intersectsSphere(Mu)!==!1&&(em.copy(s).invert(),bu.copy(e.ray).applyMatrix4(em),!(this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$p.fromBufferAttribute(s.attributes.skinIndex,e),Jp.fromBufferAttribute(s.attributes.skinWeight,e),Zp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Jp.getComponent(r);if(o!==0){let a=$p.getComponent(r);Qp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(ly.copy(Zp).applyMatrix4(Qp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pa=class extends Xt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=en,u=en,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tm=new Ve,cy=new Ve,ma=class n{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:cy;tm.multiplyMatrices(a,t[r]),tm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new pa(t,e,e,Nn,Gn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},xs=class extends pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Ve,nm=new Ve,Ll=[],im=new Dn,hy=new Ve,jo=new $e,Zo=new vn,ys=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Br),im.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Br),Zo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),nm.multiplyMatrices(i,Br),jo.matrixWorld=nm,jo.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,vc,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new L,uy=new L,dy=new Xe,di=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Su.subVectors(i,t).cross(uy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dy.getNormalMatrix(e),s=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new vn,fy=new Oe(.5,.5),Dl=new L,Zr=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],M=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,p-x,w-M).normalize(),s[1].setComponents(c+o,f+u,p+x,w+M).normalize(),s[2].setComponents(c+a,f+h,p+g,w+b).normalize(),s[3].setComponents(c-a,f-h,p-g,w-b).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-y).normalize(),t===Qn)s[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(t===ia)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=fy.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dl.x=s.normal.x>0?e.max.x:e.min.x,Dl.y=s.normal.y>0?e.max.y:e.min.y,Dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$r=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new L,jl=new L,sm=new Ve,$o=new Xs,Ul=new vn,Tu=new L,rm=new L,Ys=class extends vt{constructor(e=new St,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(jl);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;sm.copy(s).invert(),$o.copy(e.ray).applyMatrix4(sm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let p=u.getX(g),M=u.getX(g+1),b=Nl(this,e,$o,l,p,M,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(f),p=Nl(this,e,$o,l,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=c){let p=Nl(this,e,$o,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Nl(this,e,$o,l,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};om=new L,am=new L,ga=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)om.fromBufferAttribute(t,s),am.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+om.distanceTo(am);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xi=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lm=new Ve,Iu=new Xs,Fl=new vn,Ol=new L,Hi=class extends vt{constructor(e=new St,t=new xi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;lm.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(lm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let m=c.getX(x);Ol.fromBufferAttribute(h,m),cm(Ol,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,g=f;x<g;x++)Ol.fromBufferAttribute(h,x),cm(Ol,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ya=class extends Xt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class extends Xt{constructor(e,t,i=vs,s,r,o,a=en,l=en,c,u=Gr,h=1){if(u!==Gr&&u!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},va=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jr=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,g=[],m=i/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function M(){let y=new L,w=new L,E=0,I=(t-e)/i;for(let C=0;C<=r;C++){let v=[],S=C/r,D=S*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,K=X*l+a,J=Math.sin(K),Y=Math.cos(K);w.x=D*J,w.y=-S*i+m,w.z=D*Y,h.push(w.x,w.y,w.z),y.set(J,I,Y).normalize(),d.push(y.x,y.y,y.z),f.push(X,1-S),v.push(x++)}g.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){let S=g[v][C],D=g[v+1][C],B=g[v+1][C+1],X=g[v][C+1];(e>0||v!==0)&&(u.push(S,D,X),E+=3),(t>0||v!==r-1)&&(u.push(D,B,X),E+=3)}c.addGroup(p,E,0),p+=E}function b(y){let w=x,E=new Oe,I=new L,C=0,v=y===!0?e:t,S=y===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let D=x;for(let B=0;B<=s;B++){let K=B/s*l+a,J=Math.cos(K),Y=Math.sin(K);I.x=v*Y,I.y=m*S,I.z=v*J,h.push(I.x,I.y,I.z),d.push(0,S,0),E.x=J*.5+.5,E.y=Y*.5*S+.5,f.push(E.x,E.y),x++}for(let B=0;B<s;B++){let X=w+B,K=D+B;y===!0?u.push(K,K+1,X):u.push(K+1,K,X),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class n extends Jr{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new L,y=new L,w=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],y),f(t[E+2],w),l(b,y,w,M)}function l(M,b,y,w){let E=w+1,I=[];for(let C=0;C<=E;C++){I[C]=[];let v=M.clone().lerp(y,C/E),S=b.clone().lerp(y,C/E),D=E-C;for(let B=0;B<=D;B++)B===0&&C===E?I[C][B]=v:I[C][B]=v.clone().lerp(S,B/D)}for(let C=0;C<E;C++)for(let v=0;v<2*(E-C)-1;v++){let S=Math.floor(v/2);v%2===0?(d(I[C][S+1]),d(I[C+1][S]),d(I[C][S])):(d(I[C][S+1]),d(I[C+1][S+1]),d(I[C+1][S]))}}function c(M){let b=new L;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let M=new L;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;o.push(y,1-w)}x(),h()}function h(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],w=o[M+4],E=Math.max(b,y,w),I=Math.min(b,y,w);E>.9&&I<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function x(){let M=new L,b=new L,y=new L,w=new L,E=new Oe,I=new Oe,C=new Oe;for(let v=0,S=0;v<r.length;v+=9,S+=6){M.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),E.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),w.copy(M).add(b).add(y).divideScalar(3);let D=m(w);g(E,S+0,M,D),g(I,S+2,b,D),g(C,S+4,y,D)}}function g(M,b,y,w){w<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ii=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ma=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bn=class n extends Qr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_s=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],x=[],g=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let b=0;b<c;b++){let y=b*h-r;x.push(y,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),E=M+1+c*p;f.push(b,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yi=class n extends St{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new L,x=new Oe;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let p=0;p<i;p++){let M=p+m,b=M,y=M+i+1,w=M+i+2,E=M+1;a.push(b,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},eo=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let M=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+b*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(E+y,1-b),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let b=u[p][M+1],y=u[p][M],w=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&f.push(b,y,E),(p!==i-1||l<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new ct(x,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gi=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,M=(s+1)*f+x;o.push(g,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Zl=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$l=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Wi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends Wi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bs:r=e,a=2*t-i;break;case ta:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bs:o=e,l=2*i-t;break;case ta:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,b=(-1-f)*m+(1.5+f)*g+.5*x,y=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+M*o[c+w]+b*o[l+w]+y*o[h+w];return r}},ba=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ql=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&py(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let x=0;x!==i;++x){let g=t[h+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Gs;Xi=class extends Tn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Vs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Sa=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};Sa.prototype.ValueTypeName="color";_i=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};_i.prototype.ValueTypeName="number";ec=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},vi=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Tn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Mi=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};Mi.prototype.ValueTypeName="vector";Ks=class{constructor(e="",t=-1,i=[],s=Qc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(xy(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Tn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=my(l);l=hm(l,1,u),c=hm(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,f,x,g){if(f.length!==0){let m=[],p=[];lg(f,m,p,x),m.length!==0&&g.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let M=0;M!==d[x].morphTargets.length;++M){let b=d[x];m.push(b.time),p.push(b.morphTarget===g?1:0)}s.push(new _i(".morphTargetInfluence["+g+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";i(Mi,f+".position",d,"pos",s),i(vi,f+".quaternion",d,"rot",s),i(Mi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};pi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},tc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cg=new tc,bi=class{constructor(e){this.manager=e!==void 0?e:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";ki={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},to=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:i,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ki[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{g+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let E=0,I=u.length;E<I;E++){let C=u[E];C.onProgress&&C.onProgress(w)}p.enqueue(y),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{pi.add(`file:${e}`,c);let u=ki[e];delete ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},zr=new WeakMap,nc=class extends bi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=zr.get(o);h===void 0&&(h=[],zr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Wr("img");function l(){u(),t&&t(this);let h=zr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}zr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),pi.remove(`image:${e}`);let d=zr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Ta=class extends bi{constructor(e){super(e)}load(e,t,i,s){let r=new Xt,o=new nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},js=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ea=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new Ve,um=new L,dm=new L,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lu=class extends Aa{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wa=class extends js{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fm=new Ve,Jo=new L,Au=new L,Du=class extends Aa{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jo),Au.copy(i.position),Au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Au),i.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),fm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fm,i.coordinateSystem,i.reversedDepth)}},Yi=class extends js{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zs=class extends la{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uu=class extends Aa{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},wu=new WeakMap,Ra=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(wu.has(o)===!0)s&&s(wu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),wu.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ic=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},sc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Jt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Jt.multiplyQuaternionsFlat(e,o,e,t,e,i),Jt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},nd="\\[\\]\\.:\\/",yy=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",_y="[^"+nd.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",id),My=/(WCOD+)?/.source.replace("WCOD",_y),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),Ty=new RegExp("^"+vy+My+by+Sy+"$"),Ey=["material","materials","bones","map"],Nu=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(e){let t=Ty.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Nu;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ks,endingEnd:ks};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case qm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Qc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Xm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Jc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Bs,s.endingEnd=Bs):(e?s.endingStart=this.zeroSlopeAtStart?Bs:ks:s.endingStart=ta,t?s.endingEnd=this.zeroSlopeAtEnd?Bs:ks:s.endingEnd=ta)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},Ay=new Float32Array(1),Ca=class extends mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,x=u[f];if(x!==void 0)++x.referenceCount,o[h]=x;else{if(x=o[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,l,f));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;x=new sc(ft.create(i,f,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,l,f),o[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ba(new Float32Array(2),new Float32Array(2),1,Ay),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ks.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Qc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new rc(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ks.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Dg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cy(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],g=h[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let g=h[f];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function hM(n,e,t,i,s,r,o){let a=new Se(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function x(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1,w=x(b);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let w=x(y);w&&(w.isCubeTexture||w.mapping===Ia)?(u===void 0&&(u=new $e(new Un(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:tr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(y.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cM.makeRotationFromEuler(nr)),u.material.toneMapped=et.getTransfer(w.colorSpace)!==ut,(h!==w||d!==w.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new $e(new _s(2,2),new Mn({name:"BackgroundMaterial",uniforms:tr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(w.colorSpace)!==ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(eh,td(n)),i.buffers.color.setClear(eh.r,eh.g,eh.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:g,addToRenderList:m,dispose:M}}function uM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,D,B,X,K){let J=!1,Y=h(X,B,D);r!==Y&&(r=Y,c(r.object)),J=f(S,X,B,K),J&&x(S,X,B,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(S,D,B,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,B){let X=B.wireframe===!0,K=i[S.id];K===void 0&&(K={},i[S.id]=K);let J=K[D.id];J===void 0&&(J={},K[D.id]=J);let Y=J[X];return Y===void 0&&(Y=d(l()),J[X]=Y),Y}function d(S){let D=[],B=[],X=[];for(let K=0;K<t;K++)D[K]=0,B[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:X,object:S,attributes:{},index:null}}function f(S,D,B,X){let K=r.attributes,J=D.attributes,Y=0,re=B.getAttributes();for(let q in re)if(re[q].location>=0){let ye=K[q],Ee=J[q];if(Ee===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ee=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ee=S.instanceColor)),ye===void 0||ye.attribute!==Ee||Ee&&ye.data!==Ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==X}function x(S,D,B,X){let K={},J=D.attributes,Y=0,re=B.getAttributes();for(let q in re)if(re[q].location>=0){let ye=J[q];ye===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor));let Ee={};Ee.attribute=ye,ye&&ye.data&&(Ee.data=ye.data),K[q]=Ee,Y++}r.attributes=K,r.attributesNum=Y,r.index=X}function g(){let S=r.newAttributes;for(let D=0,B=S.length;D<B;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let B=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;B[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),K[S]!==D&&(n.vertexAttribDivisor(S,D),K[S]=D)}function M(){let S=r.newAttributes,D=r.enabledAttributes;for(let B=0,X=D.length;B<X;B++)D[B]!==S[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function b(S,D,B,X,K,J,Y){Y===!0?n.vertexAttribIPointer(S,D,B,K,J):n.vertexAttribPointer(S,D,B,X,K,J)}function y(S,D,B,X){g();let K=X.attributes,J=B.getAttributes(),Y=D.defaultAttributeValues;for(let re in J){let q=J[re];if(q.location>=0){let fe=K[re];if(fe===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let ye=fe.normalized,Ee=fe.itemSize,qe=e.get(fe);if(qe===void 0)continue;let ot=qe.buffer,mt=qe.type,U=qe.bytesPerElement,P=mt===n.INT||mt===n.UNSIGNED_INT||fe.gpuType===xc;if(fe.isInterleavedBufferAttribute){let F=fe.data,ee=F.stride,Q=fe.offset;if(F.isInstancedInterleavedBuffer){for(let ne=0;ne<q.locationSize;ne++)p(q.location+ne,F.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ne=0;ne<q.locationSize;ne++)m(q.location+ne);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let ne=0;ne<q.locationSize;ne++)b(q.location+ne,Ee/q.locationSize,mt,ye,ee*U,(Q+Ee/q.locationSize*ne)*U,P)}else{if(fe.isInstancedBufferAttribute){for(let F=0;F<q.locationSize;F++)p(q.location+F,fe.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let F=0;F<q.locationSize;F++)m(q.location+F);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let F=0;F<q.locationSize;F++)b(q.location+F,Ee/q.locationSize,mt,ye,Ee*U,Ee/q.locationSize*F*U,P)}}else if(Y!==void 0){let ye=Y[re];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(q.location,ye);break;case 3:n.vertexAttrib3fv(q.location,ye);break;case 4:n.vertexAttrib4fv(q.location,ye);break;default:n.vertexAttrib1fv(q.location,ye)}}}}M()}function w(){C();for(let S in i){let D=i[S];for(let B in D){let X=D[B];for(let K in X)u(X[K].object),delete X[K];delete D[B]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let B in D){let X=D[B];for(let K in X)u(X[K].object),delete X[K];delete D[B]}delete i[S.id]}function I(S){for(let D in i){let B=i[D];if(B[S.id]===void 0)continue;let X=B[S.id];for(let K in X)u(X[K].object),delete X[K];delete B[S.id]}}function C(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function dM(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*d[g];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Nn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ri&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Gn&&!C)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function pM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let M=r?0:i,b=M*4,y=p.clippingState||null;l.value=y,y=u(x,d,b,f);for(let w=0;w!==b;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==g;++b,y+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function mM(n){let e=new WeakMap;function t(o,a){return a===pc?o.mapping=Js:a===mc&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pc||a===mc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function xM(n){let e=[],t=[],i=[],s=n,r=n-co+1+hg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-co?l=hg[o-n+co-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*f),b=new Float32Array(m*x*f),y=new Float32Array(p*x*f);for(let E=0;E<f;E++){let I=E%3*2/3-1,C=E>2?0:-1,v=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];M.set(v,g*x*E),b.set(d,m*x*E);let S=[E,E,E,E,E,E];y.set(S,p*x*E)}let w=new St;w.setAttribute("position",new pt(M,g)),w.setAttribute("uv",new pt(b,m)),w.setAttribute("faceIndex",new pt(y,p)),e.push(w),s>co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fg(n,e,t){let i=new gi(n,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function th(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function yM(n,e,t){let i=new Float32Array(rr),s=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vd(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function pg(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function mg(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function _M(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pc||l===mc,u=l===Js||l===Qs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ih(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ih(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function MM(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,x=h.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let b=0,y=M.length;b<y;b+=3){let w=M[b+0],E=M[b+1],I=M[b+2];d.push(w,E,E,I,I,w)}}else if(x!==void 0){let M=x.array;g=x.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let w=b+0,E=b+1,I=b+2;d.push(w,E,E,I,I,w)}}else return;let m=new(ed(d)?aa:oa)(d,1);m.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function bM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),t.update(f,i,x))}function u(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,i,1)}function h(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M]*g[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function SM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function TM(n,e,t){let i=new WeakMap,s=new rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let v=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*h),I=new sa(E,y,w,h);I.type=Gn,I.needsUpdate=!0;let C=b*4;for(let S=0;S<h;S++){let D=m[S],B=p[S],X=M[S],K=y*w*4*S;for(let J=0;J<D.count;J++){let Y=J*C;f===!0&&(s.fromBufferAttribute(D,J),E[K+Y+0]=s.x,E[K+Y+1]=s.y,E[K+Y+2]=s.z,E[K+Y+3]=0),x===!0&&(s.fromBufferAttribute(B,J),E[K+Y+4]=s.x,E[K+Y+5]=s.y,E[K+Y+6]=s.z,E[K+Y+7]=0),g===!0&&(s.fromBufferAttribute(X,J),E[K+Y+8]=s.x,E[K+Y+9]=s.y,E[K+Y+10]=s.z,E[K+Y+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new Oe(y,w)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function EM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xg[s];if(r===void 0&&(r=new Float32Array(s),xg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rh(n,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function AM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function RM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function IM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),Yt(t,i)}}function PM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;vg.set(i),n.uniformMatrix3fv(this.addr,!1,vg),Yt(t,i)}}function LM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;_g.set(i),n.uniformMatrix4fv(this.addr,!1,_g),Yt(t,i)}}function DM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function OM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function HM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gg.compareFunction=$u,r=gg):r=Ug,t.setTexture2D(e||r,s)}function VM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fg,s)}function GM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Og,s)}function WM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ng,s)}function XM(n){switch(n){case 5126:return AM;case 35664:return wM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return kM;case 36295:return BM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(n,e){n.uniform1fv(this.addr,e)}function YM(n,e){let t=uo(e,this.size,2);n.uniform2fv(this.addr,t)}function KM(n,e){let t=uo(e,this.size,3);n.uniform3fv(this.addr,t)}function jM(n,e){let t=uo(e,this.size,4);n.uniform4fv(this.addr,t)}function ZM(n,e){let t=uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $M(n,e){let t=uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JM(n,e){let t=uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function QM(n,e){n.uniform1iv(this.addr,e)}function eb(n,e){n.uniform2iv(this.addr,e)}function tb(n,e){n.uniform3iv(this.addr,e)}function nb(n,e){n.uniform4iv(this.addr,e)}function ib(n,e){n.uniform1uiv(this.addr,e)}function sb(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function ob(n,e){n.uniform4uiv(this.addr,e)}function ab(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ug,r[o])}function lb(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fg,r[o])}function cb(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Og,r[o])}function hb(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ng,r[o])}function ub(n){switch(n){case 5126:return qM;case 35664:return YM;case 35665:return KM;case 35666:return jM;case 35674:return ZM;case 35675:return $M;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return hb}}function bg(n,e){n.seq.push(e),n.map[e.id]=e}function db(n,e,t){let i=n.name,s=i.length;for(ud.lastIndex=0;;){let r=ud.exec(i),o=ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bg(t,c===void 0?new dd(a,n,e):new fd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new pd(a),bg(t,h)),t=h}}}function Sg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function mb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function gb(n){et._getMatrix(Tg,et.workingColorSpace,n);let e=`mat3( ${Tg.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case na:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mb(n.getShaderSource(e),a)}else return r}function xb(n,e){let t=gb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yb(n,e){let t;switch(e){case Fm:t="Linear";break;case Om:t="Reinhard";break;case km:t="Cineon";break;case Bm:t="ACESFilmic";break;case Hm:t="AgX";break;case Vm:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _b(){et.getLuminanceCoefficients(nh);let n=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Mb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fa(n){return n!==""}function Ag(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function md(n){return n.replace(Sb,Eb)}function Eb(n,e){let t=je[e];if(t===void 0){let i=Tb.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return md(t)}function Rg(n){return n.replace(Ab,wb)}function wb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Rb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Cb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ib(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function Pb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zu:e="ENVMAP_BLENDING_MULTIPLY";break;case Um:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function Lb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Db(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=Cb(t),u=Ib(t),h=Pb(t),d=Lb(t),f=vb(t),x=Mb(r),g=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(m=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?je.tonemapping_pars_fragment:"",t.toneMapping!==$i?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,xb("linearToOutputTexel",t.outputColorSpace),_b(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=md(o),o=Ag(o,t),o=wg(o,t),a=md(a),a=Ag(a,t),a=wg(a,t),o=Rg(o),a=Rg(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,y=M+p+a,w=Sg(s,s.VERTEX_SHADER,b),E=Sg(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(D){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(w)||"",K=s.getShaderInfoLog(E)||"",J=B.trim(),Y=X.trim(),re=K.trim(),q=!0,fe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,E);else{let ye=Eg(s,w,"vertex"),Ee=Eg(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+ye+`
`+Ee)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||re==="")&&(fe=!1);fe&&(D.diagnostics={runnable:q,programLog:J,vertexShader:{log:Y,prefix:m},fragmentShader:{log:re,prefix:p}})}s.deleteShader(w),s.deleteShader(E),C=new ho(s,g),v=bb(s,g)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,fb)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}function Nb(n,e,t,i,s,r,o){let a=new ra,l=new gd,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,D,B,X){let K=B.fog,J=X.geometry,Y=v.isMeshStandardMaterial?B.environment:null,re=(v.isMeshStandardMaterial?t:e).get(v.envMap||Y),q=re&&re.mapping===Ia?re.image.height:null,fe=x[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let ye=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ee=ye!==void 0?ye.length:0,qe=0;J.morphAttributes.position!==void 0&&(qe=1),J.morphAttributes.normal!==void 0&&(qe=2),J.morphAttributes.color!==void 0&&(qe=3);let ot,mt,U,P;if(fe){let lt=Ti[fe];ot=lt.vertexShader,mt=lt.fragmentShader}else ot=v.vertexShader,mt=v.fragmentShader,l.update(v),U=l.getVertexShaderID(v),P=l.getFragmentShaderID(v);let F=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),Q=X.isInstancedMesh===!0,ne=X.isBatchedMesh===!0,De=!!v.map,Ne=!!v.matcap,R=!!re,at=!!v.aoMap,Be=!!v.lightMap,Pe=!!v.bumpMap,ve=!!v.normalMap,Mt=!!v.displacementMap,Ae=!!v.emissiveMap,Ke=!!v.metalnessMap,Zt=!!v.roughnessMap,Ft=v.anisotropy>0,A=v.clearcoat>0,_=v.dispersion>0,z=v.iridescence>0,$=v.sheen>0,se=v.transmission>0,Z=Ft&&!!v.anisotropyMap,Ie=A&&!!v.clearcoatMap,ue=A&&!!v.clearcoatNormalMap,we=A&&!!v.clearcoatRoughnessMap,Re=z&&!!v.iridescenceMap,ce=z&&!!v.iridescenceThicknessMap,xe=$&&!!v.sheenColorMap,ke=$&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,me=!!v.specularColorMap,Ye=!!v.specularIntensityMap,N=se&&!!v.transmissionMap,he=se&&!!v.thicknessMap,de=!!v.gradientMap,Me=!!v.alphaMap,oe=v.alphaTest>0,te=!!v.alphaHash,Te=!!v.extensions,We=$i;v.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(We=n.toneMapping);let xt={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:ot,fragmentShader:mt,defines:v.defines,customVertexShaderID:U,customFragmentShaderID:P,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ne,batchingColor:ne&&X._colorsTexture!==null,instancing:Q,instancingColor:Q&&X.instanceColor!==null,instancingMorph:Q&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:tn,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:Ne,envMap:R,envMapMode:R&&re.mapping,envMapCubeUVHeight:q,aoMap:at,lightMap:Be,bumpMap:Pe,normalMap:ve,displacementMap:d&&Mt,emissiveMap:Ae,normalMapObjectSpace:ve&&v.normalMapType===jm,normalMapTangentSpace:ve&&v.normalMapType===Zu,metalnessMap:Ke,roughnessMap:Zt,anisotropy:Ft,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:we,dispersion:_,iridescence:z,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:$,sheenColorMap:xe,sheenRoughnessMap:ke,specularMap:Ce,specularColorMap:me,specularIntensityMap:Ye,transmission:se,transmissionMap:N,thicknessMap:he,gradientMap:de,opaque:v.transparent===!1&&v.blending===zs&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:oe,alphaHash:te,combine:v.combine,mapUv:De&&g(v.map.channel),aoMapUv:at&&g(v.aoMap.channel),lightMapUv:Be&&g(v.lightMap.channel),bumpMapUv:Pe&&g(v.bumpMap.channel),normalMapUv:ve&&g(v.normalMap.channel),displacementMapUv:Mt&&g(v.displacementMap.channel),emissiveMapUv:Ae&&g(v.emissiveMap.channel),metalnessMapUv:Ke&&g(v.metalnessMap.channel),roughnessMapUv:Zt&&g(v.roughnessMap.channel),anisotropyMapUv:Z&&g(v.anisotropyMap.channel),clearcoatMapUv:Ie&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(v.sheenRoughnessMap.channel),specularMapUv:Ce&&g(v.specularMap.channel),specularColorMapUv:me&&g(v.specularColorMap.channel),specularIntensityMapUv:Ye&&g(v.specularIntensityMap.channel),transmissionMapUv:N&&g(v.transmissionMap.channel),thicknessMapUv:he&&g(v.thicknessMap.channel),alphaMapUv:Me&&g(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ve||Ft),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!J.attributes.uv&&(De||Me),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:X.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Te&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&v.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(M(S,v),b(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let S=x[v.type],D;if(S){let B=Ti[S];D=og.clone(B.uniforms)}else D=v.uniforms;return D}function w(v,S){let D;for(let B=0,X=u.length;B<X;B++){let K=u[B];if(K.cacheKey===S){D=K,++D.usedTimes;break}}return D===void 0&&(D=new Db(n,S,v,r),u.push(D)),D}function E(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function I(v){l.remove(v)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:C}}function Fb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,x,g,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,x,g,m){let p=o(h,d,f,x,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,x,g,m){let p=o(h,d,f,x,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Ob),i.length>1&&i.sort(d||Ig),s.length>1&&s.sort(d||Ig)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function kb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Pg,n.set(i,[o])):s>=r.length?(o=new Pg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Se};break;case"SpotLight":t={position:new L,direction:new L,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Vb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gb(n){let e=new Bb,t=zb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Ve,o=new Ve;function a(c){let u=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,M=0,b=0,y=0,w=0,E=0,I=0;c.sort(Vb);for(let v=0,S=c.length;v<S;v++){let D=c[v],B=D.color,X=D.intensity,K=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=B.r*X,h+=B.g*X,d+=B.b*X;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],X);I++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,q=t.get(D);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=D.shadow.matrix,M++}i.directional[f]=Y,f++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(B).multiplyScalar(X),Y.distance=K,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[g]=Y;let re=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,re.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[g]=re.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=J,y++}g++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(B).multiplyScalar(X),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=Y,m++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let re=D.shadow,q=t.get(D);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,q.shadowCameraNear=re.camera.near,q.shadowCameraFar=re.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=D.shadow.matrix,b++}i.point[x]=Y,x++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(X),Y.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,C.directionalLength=f,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=I,i.version=Hb++)}function l(c,u){let h=0,d=0,f=0,x=0,g=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Lg(n){let e=new Gb(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lg(n),e.set(s,[a])):r>=o.length?(a=new Lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Yb(n,e,t){let i=new Zr,s=new Oe,r=new Oe,o=new rt,a=new Zl({depthPacking:Km}),l=new $l,c={},u=t.maxTextureSize,h={[ti]:nn,[nn]:ti,[sn]:sn},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $e(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let p=this.type;this.render=function(E,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=p!==Si&&this.type===Si,K=p===Si&&this.type!==Si;for(let J=0,Y=E.length;J<Y;J++){let re=E[J],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let fe=q.getFrameExtents();if(s.multiply(fe),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,q.mapSize.y=r.y)),q.map===null||X===!0||K===!0){let Ee=this.type!==Si?{minFilter:en,magFilter:en}:{};q.map!==null&&q.map.dispose(),q.map=new gi(s.x,s.y,Ee),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ye=q.getViewportCount();for(let Ee=0;Ee<ye;Ee++){let qe=q.getViewport(Ee);o.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),B.viewport(o),q.updateMatrices(re,Ee),i=q.getFrustum(),y(I,C,q.camera,re,this.type)}q.isPointLightShadow!==!0&&this.type===Si&&M(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,S,D)};function M(E,I){let C=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,C,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,C,f,g,null)}function b(E,I,C,v){let S=null,D=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=S.uuid,X=I.uuid,K=c[B];K===void 0&&(K={},c[B]=K);let J=K[X];J===void 0&&(J=S.clone(),K[X]=J,I.addEventListener("dispose",w)),S=J}if(S.visible=I.visible,S.wireframe=I.wireframe,v===Si?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=C}return S}function y(E,I,C,v,S){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let X=e.update(E),K=E.material;if(Array.isArray(K)){let J=X.groups;for(let Y=0,re=J.length;Y<re;Y++){let q=J[Y],fe=K[q.materialIndex];if(fe&&fe.visible){let ye=b(E,fe,v,S);E.onBeforeShadow(n,E,I,C,X,ye,q),n.renderBufferDirect(C,null,X,ye,E,q),E.onAfterShadow(n,E,I,C,X,ye,q)}}}else if(K.visible){let J=b(E,K,v,S);E.onBeforeShadow(n,E,I,C,X,J,null),n.renderBufferDirect(C,null,X,J,E,null),E.onAfterShadow(n,E,I,C,X,J,null)}}let B=E.children;for(let X=0,K=B.length;X<K;X++)y(B[X],I,C,v,S)}function w(E){E.target.removeEventListener("dispose",w);for(let C in c){let v=c[C],S=E.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function jb(n,e){function t(){let N=!1,he=new rt,de=null,Me=new rt(0,0,0,0);return{setMask:function(oe){de!==oe&&!N&&(n.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){N=oe},setClear:function(oe,te,Te,We,xt){xt===!0&&(oe*=We,te*=We,Te*=We),he.set(oe,te,Te,We),Me.equals(he)===!1&&(n.clearColor(oe,te,Te,We),Me.copy(he))},reset:function(){N=!1,de=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,de=null,Me=null,oe=null;return{setReversed:function(te){if(he!==te){let Te=e.get("EXT_clip_control");te?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),he=te;let We=oe;oe=null,this.setClear(We)}},getReversed:function(){return he},setTest:function(te){te?F(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(te){de!==te&&!N&&(n.depthMask(te),de=te)},setFunc:function(te){if(he&&(te=Kb[te]),Me!==te){switch(te){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=te}},setLocked:function(te){N=te},setClear:function(te){oe!==te&&(he&&(te=1-te),n.clearDepth(te),oe=te)},reset:function(){N=!1,de=null,Me=null,oe=null,he=!1}}}function s(){let N=!1,he=null,de=null,Me=null,oe=null,te=null,Te=null,We=null,xt=null;return{setTest:function(lt){N||(lt?F(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(lt){he!==lt&&!N&&(n.stencilMask(lt),he=lt)},setFunc:function(lt,Ii,ci){(de!==lt||Me!==Ii||oe!==ci)&&(n.stencilFunc(lt,Ii,ci),de=lt,Me=Ii,oe=ci)},setOp:function(lt,Ii,ci){(te!==lt||Te!==Ii||We!==ci)&&(n.stencilOp(lt,Ii,ci),te=lt,Te=Ii,We=ci)},setLocked:function(lt){N=lt},setClear:function(lt){xt!==lt&&(n.clearStencil(lt),xt=lt)},reset:function(){N=!1,he=null,de=null,Me=null,oe=null,te=null,Te=null,We=null,xt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,M=null,b=null,y=null,w=null,E=null,I=new Se(0,0,0),C=0,v=!1,S=null,D=null,B=null,X=null,K=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,re=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=re>=2);let fe=null,ye={},Ee=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),ot=new rt().fromArray(Ee),mt=new rt().fromArray(qe);function U(N,he,de,Me){let oe=new Uint8Array(4),te=n.createTexture();n.bindTexture(N,te),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<de;Te++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(he+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return te}let P={};P[n.TEXTURE_2D]=U(n.TEXTURE_2D,n.TEXTURE_2D,1),P[n.TEXTURE_CUBE_MAP]=U(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[n.TEXTURE_2D_ARRAY]=U(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),P[n.TEXTURE_3D]=U(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(Hs),Pe(!1),ve(Fu),F(n.CULL_FACE),at(ji);function F(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ee(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Q(N,he){return h[N]!==he?(n.bindFramebuffer(N,he),h[N]=he,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function ne(N,he){let de=f,Me=!1;if(N){de=d.get(he),de===void 0&&(de=[],d.set(he,de));let oe=N.textures;if(de.length!==oe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Te=oe.length;te<Te;te++)de[te]=n.COLOR_ATTACHMENT0+te;de.length=oe.length,Me=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Me=!0);Me&&n.drawBuffers(de)}function De(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Ne={[ps]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};Ne[_m]=n.MIN,Ne[vm]=n.MAX;let R={[Mm]:n.ZERO,[bm]:n.ONE,[Sm]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[wm]:n.DST_COLOR,[Em]:n.DST_ALPHA,[Tm]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Am]:n.ONE_MINUS_DST_ALPHA,[Im]:n.CONSTANT_COLOR,[Pm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Dm]:n.ONE_MINUS_CONSTANT_ALPHA};function at(N,he,de,Me,oe,te,Te,We,xt,lt){if(N===ji){g===!0&&(ee(n.BLEND),g=!1);return}if(g===!1&&(F(n.BLEND),g=!0),N!==gm){if(N!==m||lt!==v){if((p!==ps||y!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,y=ps),lt)switch(N){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,b=null,w=null,E=null,I.set(0,0,0),C=0,m=N,v=lt}return}oe=oe||he,te=te||de,Te=Te||Me,(he!==p||oe!==y)&&(n.blendEquationSeparate(Ne[he],Ne[oe]),p=he,y=oe),(de!==M||Me!==b||te!==w||Te!==E)&&(n.blendFuncSeparate(R[de],R[Me],R[te],R[Te]),M=de,b=Me,w=te,E=Te),(We.equals(I)===!1||xt!==C)&&(n.blendColor(We.r,We.g,We.b,xt),I.copy(We),C=xt),m=N,v=!1}function Be(N,he){N.side===sn?ee(n.CULL_FACE):F(n.CULL_FACE);let de=N.side===nn;he&&(de=!de),Pe(de),N.blending===zs&&N.transparent===!1?at(ji):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function ve(N){N!==pm?(F(n.CULL_FACE),N!==D&&(N===Fu?n.cullFace(n.BACK):N===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),D=N}function Mt(N){N!==B&&(Y&&n.lineWidth(N),B=N)}function Ae(N,he,de){N?(F(n.POLYGON_OFFSET_FILL),(X!==he||K!==de)&&(n.polygonOffset(he,de),X=he,K=de)):ee(n.POLYGON_OFFSET_FILL)}function Ke(N){N?F(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Zt(N){N===void 0&&(N=n.TEXTURE0+J-1),fe!==N&&(n.activeTexture(N),fe=N)}function Ft(N,he,de){de===void 0&&(fe===null?de=n.TEXTURE0+J-1:de=fe);let Me=ye[de];Me===void 0&&(Me={type:void 0,texture:void 0},ye[de]=Me),(Me.type!==N||Me.texture!==he)&&(fe!==de&&(n.activeTexture(de),fe=de),n.bindTexture(N,he||P[N]),Me.type=N,Me.texture=he)}function A(){let N=ye[fe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(N){ot.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function ke(N){mt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Ce(N,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let Me=de.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(he,N.name),de.set(N,Me))}function me(N,he){let Me=c.get(he).get(N);l.get(he)!==Me&&(n.uniformBlockBinding(he,Me,N.__bindingPointIndex),l.set(he,Me))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},fe=null,ye={},h={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,M=null,b=null,y=null,w=null,E=null,I=new Se(0,0,0),C=0,v=!1,S=null,D=null,B=null,X=null,K=null,ot.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:ee,bindFramebuffer:Q,drawBuffers:ne,useProgram:De,setBlending:at,setMaterial:Be,setFlipSided:Pe,setCullFace:ve,setLineWidth:Mt,setPolygonOffset:Ae,setScissorTest:Ke,activeTexture:Zt,bindTexture:Ft,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:we,texSubImage2D:$,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:xe,viewport:ke,reset:Ye}}function Zb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,_){return f?new OffscreenCanvas(A,_):Wr("canvas")}function g(A,_,z){let $=1,se=Ft(A);if((se.width>z||se.height>z)&&($=z/Math.max(se.width,se.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*se.width),Ie=Math.floor($*se.height);h===void 0&&(h=x(Z,Ie));let ue=_?x(Z,Ie):h;return ue.width=Z,ue.height=Ie,ue.getContext("2d").drawImage(A,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Ie+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,_,z,$,se=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=_;if(_===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),_===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let Ie=se?na:et.getTransfer($);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=Ie===ut?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(A,_){let z;return A?_===null||_===vs||_===ro?z=n.DEPTH24_STENCIL8:_===Gn?z=n.DEPTH32F_STENCIL8:_===io&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===vs||_===ro?z=n.DEPTH_COMPONENT24:_===Gn?z=n.DEPTH_COMPONENT32F:_===io&&(z=n.DEPTH_COMPONENT16),z}function w(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==pn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function E(A){let _=A.target;_.removeEventListener("dispose",E),C(_),_.isVideoTexture&&u.delete(_)}function I(A){let _=A.target;_.removeEventListener("dispose",I),S(_)}function C(A){let _=i.get(A);if(_.__webglInit===void 0)return;let z=A.source,$=d.get(z);if($){let se=$[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&v(A),Object.keys($).length===0&&d.delete(z)}i.remove(A)}function v(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let z=A.source,$=d.get(z);delete $[_.__cacheKey],o.memory.textures--}function S(A){let _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let se=0;se<_.__webglFramebuffer[$].length;se++)n.deleteFramebuffer(_.__webglFramebuffer[$][se]);else n.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)n.deleteFramebuffer(_.__webglFramebuffer[$]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=A.textures;for(let $=0,se=z.length;$<se;$++){let Z=i.get(z[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(A)}let D=0;function B(){D=0}function X(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function K(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function J(A,_){let z=i.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(z,A,_);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function Y(A,_){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){P(z,A,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function re(A,_){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){P(z,A,_);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function q(A,_){let z=i.get(A);if(A.version>0&&z.__version!==A.version){F(z,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let fe={[ms]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Vr]:n.MIRRORED_REPEAT},ye={[en]:n.NEAREST,[gc]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[no]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},Ee={[Zm]:n.NEVER,[ng]:n.ALWAYS,[$m]:n.LESS,[$u]:n.LEQUAL,[Jm]:n.EQUAL,[tg]:n.GEQUAL,[Qm]:n.GREATER,[eg]:n.NOTEQUAL};function qe(A,_){if(_.type===Gn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===pn||_.magFilter===no||_.magFilter===er||_.magFilter===si||_.minFilter===pn||_.minFilter===no||_.minFilter===er||_.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,fe[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,fe[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,fe[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ye[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ye[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===en||_.minFilter!==er&&_.minFilter!==si||_.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ot(A,_){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",E));let $=_.source,se=d.get($);se===void 0&&(se={},d.set($,se));let Z=K(_);if(Z!==A.__cacheKey){se[Z]===void 0&&(se[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),se[Z].usedTimes++;let Ie=se[A.__cacheKey];Ie!==void 0&&(se[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&v(_)),A.__cacheKey=Z,A.__webglTexture=se[Z].texture}return z}function mt(A,_,z){return Math.floor(Math.floor(A/z)/_)}function U(A,_,z,$){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,z,$,_.data);else{Z.sort((ce,xe)=>ce.start-xe.start);let Ie=0;for(let ce=1;ce<Z.length;ce++){let xe=Z[Ie],ke=Z[ce],Ce=xe.start+xe.count,me=mt(ke.start,_.width,4),Ye=mt(xe.start,_.width,4);ke.start<=Ce+1&&me===Ye&&mt(ke.start+ke.count-1,_.width,4)===me?xe.count=Math.max(xe.count,ke.start+ke.count-xe.start):(++Ie,Z[Ie]=ke)}Z.length=Ie+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ce=0,xe=Z.length;ce<xe;ce++){let ke=Z[ce],Ce=Math.floor(ke.start/4),me=Math.ceil(ke.count/4),Ye=Ce%_.width,N=Math.floor(Ce/_.width),he=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ye,N,he,de,z,$,_.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function P(A,_,z){let $=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=n.TEXTURE_3D);let se=ot(A,_),Z=_.source;t.bindTexture($,A.__webglTexture,n.TEXTURE0+z);let Ie=i.get(Z);if(Z.version!==Ie.__version||se===!0){t.activeTexture(n.TEXTURE0+z);let ue=et.getPrimaries(et.workingColorSpace),we=_.colorSpace===Ji?null:et.getPrimaries(_.colorSpace),Re=_.colorSpace===Ji||ue===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=g(_.image,!1,s.maxTextureSize);ce=Zt(_,ce);let xe=r.convert(_.format,_.colorSpace),ke=r.convert(_.type),Ce=b(_.internalFormat,xe,ke,_.colorSpace,_.isVideoTexture);qe($,_);let me,Ye=_.mipmaps,N=_.isVideoTexture!==!0,he=Ie.__version===void 0||se===!0,de=Z.dataReady,Me=w(_,ce);if(_.isDepthTexture)Ce=y(_.format===oo,_.type),he&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ce,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ce.width,ce.height,0,xe,ke,null));else if(_.isDataTexture)if(Ye.length>0){N&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ye[0].width,Ye[0].height);for(let oe=0,te=Ye.length;oe<te;oe++)me=Ye[oe],N?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ce,me.width,me.height,0,xe,ke,me.data);_.generateMipmaps=!1}else N?(he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,ce.width,ce.height),de&&U(_,ce,xe,ke)):t.texImage2D(n.TEXTURE_2D,0,Ce,ce.width,ce.height,0,xe,ke,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,Ye[0].width,Ye[0].height,ce.depth);for(let oe=0,te=Ye.length;oe<te;oe++)if(me=Ye[oe],_.format!==Nn)if(xe!==null)if(N){if(de)if(_.layerUpdates.size>0){let Te=sd(me.width,me.height,_.format,_.type);for(let We of _.layerUpdates){let xt=me.data.subarray(We*Te/me.data.BYTES_PER_ELEMENT,(We+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,We,me.width,me.height,1,xe,xt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ce.depth,xe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ce,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ce.depth,xe,ke,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ce,me.width,me.height,ce.depth,0,xe,ke,me.data)}else{N&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Ye[0].width,Ye[0].height);for(let oe=0,te=Ye.length;oe<te;oe++)me=Ye[oe],_.format!==Nn?xe!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ce,me.width,me.height,0,xe,ke,me.data)}else if(_.isDataArrayTexture)if(N){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,ce.width,ce.height,ce.depth),de)if(_.layerUpdates.size>0){let oe=sd(ce.width,ce.height,_.format,_.type);for(let te of _.layerUpdates){let Te=ce.data.subarray(te*oe/ce.data.BYTES_PER_ELEMENT,(te+1)*oe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,xe,ke,Te)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(_.isData3DTexture)N?(he&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(_.isFramebufferTexture){if(he)if(N)t.texStorage2D(n.TEXTURE_2D,Me,Ce,ce.width,ce.height);else{let oe=ce.width,te=ce.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ce,oe,te,0,xe,ke,null),oe>>=1,te>>=1}}else if(Ye.length>0){if(N&&he){let oe=Ft(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,oe.width,oe.height)}for(let oe=0,te=Ye.length;oe<te;oe++)me=Ye[oe],N?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe,ke,me):t.texImage2D(n.TEXTURE_2D,oe,Ce,xe,ke,me);_.generateMipmaps=!1}else if(N){if(he){let oe=Ft(ce);t.texStorage2D(n.TEXTURE_2D,Me,Ce,oe.width,oe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,ke,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ce,xe,ke,ce);m(_)&&p($),Ie.__version=Z.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function F(A,_,z){if(_.image.length!==6)return;let $=ot(A,_),se=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let Z=i.get(se);if(se.version!==Z.__version||$===!0){t.activeTexture(n.TEXTURE0+z);let Ie=et.getPrimaries(et.workingColorSpace),ue=_.colorSpace===Ji?null:et.getPrimaries(_.colorSpace),we=_.colorSpace===Ji||Ie===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,ce=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let te=0;te<6;te++)!Re&&!ce?xe[te]=g(_.image[te],!0,s.maxCubemapSize):xe[te]=ce?_.image[te].image:_.image[te],xe[te]=Zt(_,xe[te]);let ke=xe[0],Ce=r.convert(_.format,_.colorSpace),me=r.convert(_.type),Ye=b(_.internalFormat,Ce,me,_.colorSpace),N=_.isVideoTexture!==!0,he=Z.__version===void 0||$===!0,de=se.dataReady,Me=w(_,ke);qe(n.TEXTURE_CUBE_MAP,_);let oe;if(Re){N&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ye,ke.width,ke.height);for(let te=0;te<6;te++){oe=xe[te].mipmaps;for(let Te=0;Te<oe.length;Te++){let We=oe[Te];_.format!==Nn?Ce!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,We.width,We.height,Ce,me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Ye,We.width,We.height,0,Ce,me,We.data)}}}else{if(oe=_.mipmaps,N&&he){oe.length>0&&Me++;let te=Ft(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ye,te.width,te.height)}for(let te=0;te<6;te++)if(ce){N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,xe[te].width,xe[te].height,Ce,me,xe[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,xe[te].width,xe[te].height,0,Ce,me,xe[te].data);for(let Te=0;Te<oe.length;Te++){let xt=oe[Te].image[te].image;N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,xt.width,xt.height,Ce,me,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Ye,xt.width,xt.height,0,Ce,me,xt.data)}}else{N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,me,xe[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,Ce,me,xe[te]);for(let Te=0;Te<oe.length;Te++){let We=oe[Te];N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Ce,me,We.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Ye,Ce,me,We.image[te])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),Z.__version=se.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ee(A,_,z,$,se,Z){let Ie=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),we=b(z.internalFormat,Ie,ue,z.colorSpace),Re=i.get(_),ce=i.get(z);if(ce.__renderTarget=_,!Re.__hasExternalTextures){let xe=Math.max(1,_.width>>Z),ke=Math.max(1,_.height>>Z);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,we,xe,ke,_.depth,0,Ie,ue,null):t.texImage2D(se,Z,we,xe,ke,0,Ie,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,se,ce.__webglTexture,0,Mt(_)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,se,ce.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(A,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let $=_.depthTexture,se=$&&$.isDepthTexture?$.type:null,Z=y(_.stencilBuffer,se),Ie=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Mt(_);Ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Z,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,A)}else{let $=_.textures;for(let se=0;se<$.length;se++){let Z=$[se],Ie=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),we=b(Z.internalFormat,Ie,ue,Z.colorSpace),Re=Mt(_);z&&Ae(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,we,_.width,_.height):Ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,we,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,we,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let se=$.__webglTexture,Z=Mt(_);if(_.depthTexture.format===Gr)Ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(_.depthTexture.format===oo)Ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function De(A){let _=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",se)};$.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=$}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let $=A.texture.mipmaps;$&&$.length>0?ne(_.__webglFramebuffer[0],A):ne(_.__webglFramebuffer,A)}else if(z){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=n.createRenderbuffer(),Q(_.__webglDepthbuffer[$],A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}else{let $=A.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Q(_.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(A,_,z){let $=i.get(A);_!==void 0&&ee($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&De(A)}function R(A){let _=A.texture,z=i.get(A),$=i.get(_);A.addEventListener("dispose",I);let se=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ie=se.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=_.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let we=0;we<_.mipmaps.length;we++)z.__webglFramebuffer[ue][we]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ue=0,we=se.length;ue<we;ue++){let Re=i.get(se[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Ae(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<se.length;ue++){let we=se[ue];z.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Re=r.convert(we.format,we.colorSpace),ce=r.convert(we.type),xe=b(we.internalFormat,Re,ce,we.colorSpace,A.isXRRenderTarget===!0),ke=Mt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),qe(n.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)ee(z.__webglFramebuffer[ue][we],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we);else ee(z.__webglFramebuffer[ue],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,we=se.length;ue<we;ue++){let Re=se[ue],ce=i.get(Re),xe=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),qe(xe,Re),ee(z.__webglFramebuffer,A,Re,n.COLOR_ATTACHMENT0+ue,xe,0),m(Re)&&p(xe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),qe(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)ee(z.__webglFramebuffer[we],A,_,n.COLOR_ATTACHMENT0,ue,we);else ee(z.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,ue,0);m(_)&&p(ue),t.unbindTexture()}A.depthBuffer&&De(A)}function at(A){let _=A.textures;for(let z=0,$=_.length;z<$;z++){let se=_[z];if(m(se)){let Z=M(A),Ie=i.get(se).__webglTexture;t.bindTexture(Z,Ie),p(Z),t.unbindTexture()}}}let Be=[],Pe=[];function ve(A){if(A.samples>0){if(Ae(A)===!1){let _=A.textures,z=A.width,$=A.height,se=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(A),ue=_.length>1;if(ue)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let we=A.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=i.get(_[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,se,n.NEAREST),l===!0&&(Be.length=0,Pe.length=0,Be.push(n.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(Z),Pe.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=i.get(_[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function Ae(A){let _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(A){let _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function Zt(A,_){let z=A.colorSpace,$=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==tn&&z!==Ji&&(et.getTransfer(z)===ut?($!==Nn||se!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=R,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ae}function $b(n,e){function t(i,s=Ji){let r,o=et.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===so)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Yu)return n.RGB;if(i===Nn)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===oo)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Ku)return n.RG;if(i===bc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===Pa||i===La||i===Da||i===Ua)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ec||i===Ac||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Cc||i===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Cc)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ic)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc||i===Vc||i===Gc||i===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===qc||i===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===jc||i===Zc||i===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function t1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,td(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(ir)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n1(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(x(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(M,w);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function u(M){let b=h();M.__bindingPointIndex=b;let y=n.createBuffer(),w=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,I=y.length;E<I;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,S=C.length;v<S;v++){let D=C[v];if(f(D,E,v,w)===!0){let B=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],K=0;for(let J=0;J<X.length;J++){let Y=X[J],re=g(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,B+K,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,K),K+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,y,w){let E=M.value,I=b+"_"+y;if(w[I]===void 0)return typeof E=="number"||typeof E=="boolean"?w[I]=E:w[I]=E.clone(),!0;{let C=w[I];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[I]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function x(M){let b=M.uniforms,y=0,w=16;for(let I=0,C=b.length;I<C;I++){let v=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,D=v.length;S<D;S++){let B=v[S],X=Array.isArray(B.value)?B.value:[B.value];for(let K=0,J=X.length;K<J;K++){let Y=X[K],re=g(Y),q=y%w,fe=q%re.boundary,ye=q+fe;y+=fe,ye!==0&&w-ye<re.storage&&(y+=w-ye),B.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=re.storage}}}let E=y%w;return E>0&&(y+=w-E),M.__size=y,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Iy,Py,Ly,Dy,Uy,Ny,Fy,Oy,ky,By,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,Ky,jy,Zy,$y,Jy,Qy,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,y_,__,v_,M_,b_,S_,T_,E_,A_,w_,R_,C_,I_,P_,L_,D_,U_,N_,F_,O_,k_,B_,z_,H_,V_,G_,W_,X_,q_,Y_,K_,j_,Z_,$_,J_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,yv,_v,vv,Mv,bv,Sv,Tv,Ev,Av,wv,Rv,Cv,Iv,Pv,Lv,Dv,Uv,Nv,Fv,Ov,kv,Bv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,Kv,jv,Zv,$v,Jv,Qv,eM,tM,nM,iM,sM,rM,oM,aM,lM,je,pe,Ti,eh,nr,cM,co,hg,rr,od,ug,ad,ld,cd,hd,sr,lo,dg,gM,ih,Ug,gg,Ng,Fg,Og,xg,yg,_g,vg,Mg,dd,fd,pd,ud,ho,fb,pb,Tg,nh,Sb,Tb,Ab,Ub,gd,xd,Hb,Xb,qb,Kb,Jb,Qb,yd,_d,ir,e1,sh,es=Ge(()=>{le();rd();rd();Iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fy=`#ifdef USE_AOMAP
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
#endif`,Oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ky=`#ifdef USE_BATCHING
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
#endif`,By=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gy=`#ifdef USE_IRIDESCENCE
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
#endif`,Wy=`#ifdef USE_BUMPMAP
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qy=`#define PI 3.141592653589793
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
} // validated`,e_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",a_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M_=`uniform bool receiveShadow;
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
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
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
#endif`,R_=`struct PhysicalMaterial {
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
}`,C_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Fv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Jv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,eM=`#define STANDARD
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
}`,tM=`#define TOON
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
}`,nM=`#define TOON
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
}`,iM=`uniform float size;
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,oM=`uniform vec3 color;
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
}`,aM=`uniform float rotation;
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
}`,lM=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Iy,alphahash_pars_fragment:Py,alphamap_fragment:Ly,alphamap_pars_fragment:Dy,alphatest_fragment:Uy,alphatest_pars_fragment:Ny,aomap_fragment:Fy,aomap_pars_fragment:Oy,batching_pars_vertex:ky,batching_vertex:By,begin_vertex:zy,beginnormal_vertex:Hy,bsdfs:Vy,iridescence_fragment:Gy,bumpmap_pars_fragment:Wy,clipping_planes_fragment:Xy,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Yy,clipping_planes_vertex:Ky,color_fragment:jy,color_pars_fragment:Zy,color_pars_vertex:$y,color_vertex:Jy,common:Qy,cube_uv_reflection_fragment:e_,defaultnormal_vertex:t_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:o_,colorspace_pars_fragment:a_,envmap_fragment:l_,envmap_common_pars_fragment:c_,envmap_pars_fragment:h_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:b_,envmap_vertex:d_,fog_vertex:f_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:y_,lights_lambert_fragment:__,lights_lambert_pars_fragment:v_,lights_pars_begin:M_,lights_toon_fragment:S_,lights_toon_pars_fragment:T_,lights_phong_fragment:E_,lights_phong_pars_fragment:A_,lights_physical_fragment:w_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:I_,lights_fragment_end:P_,logdepthbuf_fragment:L_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:N_,map_fragment:F_,map_pars_fragment:O_,map_particle_fragment:k_,map_particle_pars_fragment:B_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:H_,morphinstance_vertex:V_,morphcolor_vertex:G_,morphnormal_vertex:W_,morphtarget_pars_vertex:X_,morphtarget_vertex:q_,normal_fragment_begin:Y_,normal_fragment_maps:K_,normal_pars_fragment:j_,normal_pars_vertex:Z_,normal_vertex:$_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:yv,specularmap_fragment:_v,specularmap_pars_fragment:vv,tonemapping_fragment:Mv,tonemapping_pars_fragment:bv,transmission_fragment:Sv,transmission_pars_fragment:Tv,uv_pars_fragment:Ev,uv_pars_vertex:Av,uv_vertex:wv,worldpos_vertex:Rv,background_vert:Cv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Uv,depth_vert:Nv,depth_frag:Fv,distanceRGBA_vert:Ov,distanceRGBA_frag:kv,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:Hv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Zv,meshphong_vert:$v,meshphong_frag:Jv,meshphysical_vert:Qv,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:sM,shadow_vert:rM,shadow_frag:oM,sprite_vert:aM,sprite_frag:lM},pe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ti={basic:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:cn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:cn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Se(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:cn([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:cn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:cn([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:cn([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:cn([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:cn([pe.lights,pe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ti.physical={uniforms:cn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};eh={r:0,b:0,g:0},nr=new ni,cM=new Ve;co=4,hg=[.125,.215,.35,.446,.526,.582],rr=20,od=new Zs,ug=new Se,ad=null,ld=0,cd=0,hd=!1,sr=(1+Math.sqrt(5))/2,lo=1/sr,dg=[new L(-sr,lo,0),new L(sr,lo,0),new L(-lo,0,sr),new L(lo,0,sr),new L(0,sr,-lo),new L(0,sr,lo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],gM=new L,ih=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=gM}=r;ad=this._renderer.getRenderTarget(),ld=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ad,ld,cd),this._renderer.xr.enabled=hd,e.scissorTest=!1,th(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ad=this._renderer.getRenderTarget(),ld=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:so,format:Nn,colorSpace:tn,depthBuffer:!1},s=fg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(r)),this._blurMaterial=yM(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,od)}_sceneToCubeUV(e,t,i,s,r){let l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ug),h.toneMapping=$i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Dt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new $e(new Un,g),p=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(ug),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;th(s,y*w,b>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;th(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,od)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dg[(s-r-1)%dg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $e(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rr-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let p=[],M=0;for(let I=0;I<rr;++I){let C=I/g,v=Math.exp(-C*C/2);p.push(v),I===0?M+=v:I<m&&(M+=2*v)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-i;let y=this._sizeLods[s],w=3*y*(s>b-co?s-b+co:0),E=4*(this._cubeSize-y);th(t,w,E,3*y,2*y),l.setRenderTarget(t),l.render(h,od)}};Ug=new Xt,gg=new _a(1,1),Ng=new sa,Fg=new Xl,Og=new ca,xg=[],yg=[],_g=new Float32Array(16),vg=new Float32Array(9),Mg=new Float32Array(4);dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ud=/(\w+)(\])?(\[|\.)?/g;ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);db(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};fb=37297,pb=0;Tg=new Xe;nh=new L;Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;Tb=new Map;Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ub=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xd(e),t.set(e,i)),i}},xd=class{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}};Hb=0;Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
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
}`;Kb={[ac]:lc,[cc]:dc,[hc]:fc,[Hs]:uc,[lc]:ac,[dc]:cc,[fc]:hc,[uc]:Hs};Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mn({vertexShader:Jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new _s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new yd,p={},M=t.getContextAttributes(),b=null,y=null,w=[],E=[],I=new Oe,C=null,v=new Ht;v.viewport=new rt;let S=new Ht;S.viewport=new rt;let D=[v,S],B=new ic,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let F=w[P];return F===void 0&&(F=new Yr,w[P]=F),F.getTargetRaySpace()},this.getControllerGrip=function(P){let F=w[P];return F===void 0&&(F=new Yr,w[P]=F),F.getGripSpace()},this.getHand=function(P){let F=w[P];return F===void 0&&(F=new Yr,w[P]=F),F.getHandSpace()};function J(P){let F=E.indexOf(P.inputSource);if(F===-1)return;let ee=w[F];ee!==void 0&&(ee.update(P.inputSource,P.frame,c||o),ee.dispatchEvent({type:P.type,data:P.inputSource}))}function Y(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",re);for(let P=0;P<w.length;P++){let F=E[P];F!==null&&(E[P]=null,w[P].disconnect(F))}X=null,K=null,m.reset();for(let P in p)delete p[P];e.setRenderTarget(b),f=null,d=null,h=null,s=null,y=null,U.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Q=null,ne=null;M.depth&&(ne=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=M.stencil?oo:Gr,Q=M.stencil?ro:vs);let De={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:Nn,type:ri,depthTexture:new _a(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),U.setContext(s),U.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(P){for(let F=0;F<P.removed.length;F++){let ee=P.removed[F],Q=E.indexOf(ee);Q>=0&&(E[Q]=null,w[Q].disconnect(ee))}for(let F=0;F<P.added.length;F++){let ee=P.added[F],Q=E.indexOf(ee);if(Q===-1){for(let De=0;De<w.length;De++)if(De>=E.length){E.push(ee),Q=De;break}else if(E[De]===null){E[De]=ee,Q=De;break}if(Q===-1)break}let ne=w[Q];ne&&ne.connect(ee)}}let q=new L,fe=new L;function ye(P,F,ee){q.setFromMatrixPosition(F.matrixWorld),fe.setFromMatrixPosition(ee.matrixWorld);let Q=q.distanceTo(fe),ne=F.projectionMatrix.elements,De=ee.projectionMatrix.elements,Ne=ne[14]/(ne[10]-1),R=ne[14]/(ne[10]+1),at=(ne[9]+1)/ne[5],Be=(ne[9]-1)/ne[5],Pe=(ne[8]-1)/ne[0],ve=(De[8]+1)/De[0],Mt=Ne*Pe,Ae=Ne*ve,Ke=Q/(-Pe+ve),Zt=Ke*-Pe;if(F.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Zt),P.translateZ(Ke),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),ne[10]===-1)P.projectionMatrix.copy(F.projectionMatrix),P.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Ft=Ne+Ke,A=R+Ke,_=Mt-Zt,z=Ae+(Q-Zt),$=at*R/A*Ft,se=Be*R/A*Ft;P.projectionMatrix.makePerspective(_,z,$,se,Ft,A),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function Ee(P,F){F===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(F.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let F=P.near,ee=P.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),B.near=S.near=v.near=F,B.far=S.far=v.far=ee,(X!==B.near||K!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),X=B.near,K=B.far),B.layers.mask=P.layers.mask|6,v.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;let Q=P.parent,ne=B.cameras;Ee(B,Q);for(let De=0;De<ne.length;De++)Ee(ne[De],Q);ne.length===2?ye(B,v,S):B.projectionMatrix.copy(v.projectionMatrix),qe(P,B,Q)};function qe(P,F,ee){ee===null?P.matrix.copy(F.matrixWorld):(P.matrix.copy(ee.matrixWorld),P.matrix.invert(),P.matrix.multiply(F.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(F.projectionMatrix),P.projectionMatrixInverse.copy(F.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Ws*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(P){l=P,d!==null&&(d.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(P){return p[P]};let ot=null;function mt(P,F){if(u=F.getViewerPose(c||o),x=F,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Q=!1;ee.length!==B.cameras.length&&(B.cameras.length=0,Q=!0);for(let R=0;R<ee.length;R++){let at=ee[R],Be=null;if(f!==null)Be=f.getViewport(at);else{let ve=h.getViewSubImage(d,at);Be=ve.viewport,R===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let Pe=D[R];Pe===void 0&&(Pe=new Ht,Pe.layers.enable(R),Pe.viewport=new rt,D[R]=Pe),Pe.matrix.fromArray(at.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(at.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Be.x,Be.y,Be.width,Be.height),R===0&&(B.matrix.copy(Pe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Q===!0&&B.cameras.push(Pe)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let R=h.getDepthInformation(ee[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(ne&&ne.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let R=0;R<ee.length;R++){let at=ee[R].camera;if(at){let Be=p[at];Be||(Be=new va,p[at]=Be);let Pe=h.getCameraImage(at);Be.sourceTexture=Pe}}}}for(let ee=0;ee<w.length;ee++){let Q=E[ee],ne=w[ee];Q!==null&&ne!==void 0&&ne.update(Q,F,c||o)}ot&&ot(P,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),x=null}let U=new Dg;U.setAnimationLoop(mt),this.setAnimationLoop=function(P){ot=P},this.dispose=function(){}}},ir=new ni,e1=new Ve;sh=class{constructor(e={}){let{canvas:t=ig(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Wt;let E=0,I=0,C=null,v=-1,S=null,D=new rt,B=new rt,X=null,K=new Se(0),J=0,Y=t.width,re=t.height,q=1,fe=null,ye=null,Ee=new rt(0,0,Y,re),qe=new rt(0,0,Y,re),ot=!1,mt=new Zr,U=!1,P=!1,F=new Ve,ee=new L,Q=new rt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ne(){return C===null?q:1}let R=i;function at(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",oe,!1),R===null){let O="webgl2";if(R=at(O,T),R===null)throw at(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Be,Pe,ve,Mt,Ae,Ke,Zt,Ft,A,_,z,$,se,Z,Ie,ue,we,Re,ce,xe,ke,Ce,me,Ye;function N(){Be=new vM(R),Be.init(),Ce=new $b(R,Be),Pe=new fM(R,Be,e,Ce),ve=new jb(R,Be),Pe.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Mt=new SM(R),Ae=new Fb,Ke=new Zb(R,Be,ve,Ae,Pe,Ce,Mt),Zt=new mM(y),Ft=new _M(y),A=new Cy(R),me=new uM(R,A),_=new MM(R,A,Mt,me),z=new EM(R,_,A,Mt),ce=new TM(R,Pe,Ke),ue=new pM(Ae),$=new Nb(y,Zt,Ft,Be,Pe,me,ue),se=new t1(y,Ae),Z=new kb,Ie=new Wb(Be),Re=new hM(y,Zt,Ft,ve,z,f,l),we=new Yb(y,z,Pe),Ye=new n1(R,Mt,Pe,ve),xe=new dM(R,Be,Mt),ke=new bM(R,Be,Mt),Mt.programs=$.programs,y.capabilities=Pe,y.extensions=Be,y.properties=Ae,y.renderLists=Z,y.shadowMap=we,y.state=ve,y.info=Mt}N();let he=new _d(y,R);this.xr=he,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(Y,re,!1))},this.getSize=function(T){return T.set(Y,re)},this.setSize=function(T,O,G=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,re=O,t.width=Math.floor(T*q),t.height=Math.floor(O*q),G===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Y*q,re*q).floor()},this.setDrawingBufferSize=function(T,O,G){Y=T,re=O,q=G,t.width=Math.floor(T*G),t.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,O,G,W){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,O,G,W),ve.viewport(D.copy(Ee).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,O,G,W){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,O,G,W),ve.scissor(B.copy(qe).multiplyScalar(q).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){ve.setScissorTest(ot=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let k=!1;if(C!==null){let ae=C.texture.format;k=ae===Sc||ae===bc||ae===Mc}if(k){let ae=C.texture.type,ge=ae===ri||ae===vs||ae===io||ae===ro||ae===yc||ae===_c,be=Re.getClearColor(),_e=Re.getClearAlpha(),Fe=be.r,ze=be.g,Le=be.b;ge?(x[0]=Fe,x[1]=ze,x[2]=Le,x[3]=_e,R.clearBufferuiv(R.COLOR,0,x)):(g[0]=Fe,g[1]=ze,g[2]=Le,g[3]=_e,R.clearBufferiv(R.COLOR,0,g))}else W|=R.COLOR_BUFFER_BIT}O&&(W|=R.DEPTH_BUFFER_BIT),G&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Re.dispose(),Z.dispose(),Ie.dispose(),Ae.dispose(),Zt.dispose(),Ft.dispose(),z.dispose(),me.dispose(),Ye.dispose(),$.dispose(),he.dispose(),he.removeEventListener("sessionstart",ci),he.removeEventListener("sessionend",Rf),Ts.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Mt.autoReset,O=we.enabled,G=we.autoUpdate,W=we.needsUpdate,k=we.type;N(),Mt.autoReset=T,we.enabled=O,we.autoUpdate=G,we.needsUpdate=W,we.type=k}function oe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let O=T.target;O.removeEventListener("dispose",te),Te(O)}function Te(T){We(T),Ae.remove(T)}function We(T){let O=Ae.get(T).programs;O!==void 0&&(O.forEach(function(G){$.releaseProgram(G)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,k,ae){O===null&&(O=ne);let ge=k.isMesh&&k.matrixWorld.determinant()<0,be=Z0(T,O,G,W,k);ve.setMaterial(W,ge);let _e=G.index,Fe=1;if(W.wireframe===!0){if(_e=_.getWireframeAttribute(G),_e===void 0)return;Fe=2}let ze=G.drawRange,Le=G.attributes.position,Qe=ze.start*Fe,dt=(ze.start+ze.count)*Fe;ae!==null&&(Qe=Math.max(Qe,ae.start*Fe),dt=Math.min(dt,(ae.start+ae.count)*Fe)),_e!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,_e.count)):Le!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,Le.count));let Rt=dt-Qe;if(Rt<0||Rt===1/0)return;me.setup(k,W,be,G,_e);let _t,gt=xe;if(_e!==null&&(_t=A.get(_e),gt=ke,gt.setIndex(_t)),k.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*Ne()),gt.setMode(R.LINES)):gt.setMode(R.TRIANGLES);else if(k.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),ve.setLineWidth(Ue*Ne()),k.isLineSegments?gt.setMode(R.LINES):k.isLineLoop?gt.setMode(R.LINE_LOOP):gt.setMode(R.LINE_STRIP)}else k.isPoints?gt.setMode(R.POINTS):k.isSprite&&gt.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,Tt=k._multiDrawCounts,it=k._multiDrawCount,Rn=_e?A.get(_e).bytesPerElement:1,ur=Ae.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<it;Cn++)ur.setValue(R,"_gl_DrawID",Cn),gt.render(Ue[Cn]/Rn,Tt[Cn])}else if(k.isInstancedMesh)gt.renderInstances(Qe,Rt,k.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tt=Math.min(G.instanceCount,Ue);gt.renderInstances(Qe,Rt,Tt)}else gt.render(Qe,Rt)};function xt(T,O,G){T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,Xa(T,O,G),T.side=ti,T.needsUpdate=!0,Xa(T,O,G),T.side=sn):Xa(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=Ie.get(G),p.init(O),b.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==G&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ae=k.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let be=ae[ge];xt(be,G,k),W.add(be)}else xt(ae,G,k),W.add(ae)}),p=b.pop(),W},this.compileAsync=function(T,O,G=null){let W=this.compile(T,O,G);return new Promise(k=>{function ae(){if(W.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){k(T);return}setTimeout(ae,10)}Be.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let lt=null;function Ii(T){lt&&lt(T)}function ci(){Ts.stop()}function Rf(){Ts.start()}let Ts=new Dg;Ts.setAnimationLoop(Ii),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){lt=T,he.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},he.addEventListener("sessionstart",ci),he.addEventListener("sessionend",Rf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,C),p=Ie.get(T,b.length),p.init(O),b.push(p),F.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),mt.setFromProjectionMatrix(F,Qn,O.reversedDepth),P=this.localClippingEnabled,U=ue.init(this.clippingPlanes,P),m=Z.get(T,M.length),m.init(),M.push(m),he.enabled===!0&&he.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Mh(ae,O,-1/0,y.sortObjects)}Mh(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,ye),De=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,De&&Re.addToRenderList(m,T),this.info.render.frame++,U===!0&&ue.beginShadows();let G=p.state.shadowsArray;we.render(G,T,O),U===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ae=O.cameras;if(k.length>0)for(let ge=0,be=ae.length;ge<be;ge++){let _e=ae[ge];If(W,k,T,_e)}De&&Re.render(T);for(let ge=0,be=ae.length;ge<be;ge++){let _e=ae[ge];Cf(m,T,_e,_e.viewport)}}else k.length>0&&If(W,k,T,O),De&&Re.render(T),Cf(m,T,O);C!==null&&I===0&&(Ke.updateMultisampleRenderTarget(C),Ke.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(y,T,O),me.resetDefaultState(),v=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],U===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Mh(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||mt.intersectsSprite(T)){W&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(F);let ge=z.update(T),be=T.material;be.visible&&m.push(T,ge,be,G,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||mt.intersectsObject(T))){let ge=z.update(T),be=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Q.copy(ge.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(F)),Array.isArray(be)){let _e=ge.groups;for(let Fe=0,ze=_e.length;Fe<ze;Fe++){let Le=_e[Fe],Qe=be[Le.materialIndex];Qe&&Qe.visible&&m.push(T,ge,Qe,G,Q.z,Le)}}else be.visible&&m.push(T,ge,be,G,Q.z,null)}}let ae=T.children;for(let ge=0,be=ae.length;ge<be;ge++)Mh(ae[ge],O,G,W)}function Cf(T,O,G,W){let k=T.opaque,ae=T.transmissive,ge=T.transparent;p.setupLightsView(G),U===!0&&ue.setGlobalState(y.clippingPlanes,G),W&&ve.viewport(D.copy(W)),k.length>0&&Wa(k,O,G),ae.length>0&&Wa(ae,O,G),ge.length>0&&Wa(ge,O,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function If(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new gi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?so:ri,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ae=p.state.transmissionRenderTarget[W.id],ge=W.viewport||D;ae.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),_e=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(K),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),De&&Re.render(G);let ze=y.toneMapping;y.toneMapping=$i;let Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),U===!0&&ue.setGlobalState(y.clippingPlanes,W),Wa(T,G,W),Ke.updateMultisampleRenderTarget(ae),Ke.updateRenderTargetMipmap(ae),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Rt=O.length;dt<Rt;dt++){let _t=O[dt],gt=_t.object,Ue=_t.geometry,Tt=_t.material,it=_t.group;if(Tt.side===sn&&gt.layers.test(W.layers)){let Rn=Tt.side;Tt.side=nn,Tt.needsUpdate=!0,Pf(gt,G,W,Ue,Tt,it),Tt.side=Rn,Tt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ke.updateMultisampleRenderTarget(ae),Ke.updateRenderTargetMipmap(ae))}y.setRenderTarget(be,_e,Fe),y.setClearColor(K,J),Le!==void 0&&(W.viewport=Le),y.toneMapping=ze}function Wa(T,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ae=T.length;k<ae;k++){let ge=T[k],be=ge.object,_e=ge.geometry,Fe=ge.group,ze=ge.material;ze.allowOverride===!0&&W!==null&&(ze=W),be.layers.test(G.layers)&&Pf(be,O,G,_e,ze,Fe)}}function Pf(T,O,G,W,k,ae){T.onBeforeRender(y,O,G,W,k,ae),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(y,O,G,W,T,ae),k.transparent===!0&&k.side===sn&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,y.renderBufferDirect(G,O,W,k,T,ae),k.side=ti,k.needsUpdate=!0,y.renderBufferDirect(G,O,W,k,T,ae),k.side=sn):y.renderBufferDirect(G,O,W,k,T,ae),T.onAfterRender(y,O,G,W,k,ae)}function Xa(T,O,G){O.isScene!==!0&&(O=ne);let W=Ae.get(T),k=p.state.lights,ae=p.state.shadowsArray,ge=k.state.version,be=$.getParameters(T,k.state,ae,O,G),_e=$.getProgramCacheKey(be),Fe=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?Ft:Zt).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",te),Fe=new Map,W.programs=Fe);let ze=Fe.get(_e);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ge)return Df(T,be),ze}else be.uniforms=$.getUniforms(T),T.onBeforeCompile(be,y),ze=$.acquireProgram(be,_e),Fe.set(_e,ze),W.uniforms=be.uniforms;let Le=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ue.uniform),Df(T,be),W.needsLights=J0(T),W.lightsStateVersion=ge,W.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function Lf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ho.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Df(T,O){let G=Ae.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Z0(T,O,G,W,k){O.isScene!==!0&&(O=ne),Ke.resetTextureUnits();let ae=O.fog,ge=W.isMeshStandardMaterial?O.environment:null,be=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:tn,_e=(W.isMeshStandardMaterial?Ft:Zt).get(W.envMap||ge),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color,Rt=$i;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=_t!==void 0?_t.length:0,Ue=Ae.get(W),Tt=p.state.lights;if(U===!0&&(P===!0||T!==S)){let un=T===S&&W.id===v;ue.setState(W,T,un)}let it=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Tt.state.version||Ue.outputColorSpace!==be||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==_e||W.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==ze||Ue.morphTargets!==Le||Ue.morphNormals!==Qe||Ue.morphColors!==dt||Ue.toneMapping!==Rt||Ue.morphTargetsCount!==gt)&&(it=!0):(it=!0,Ue.__version=W.version);let Rn=Ue.currentProgram;it===!0&&(Rn=Xa(W,O,k));let ur=!1,Cn=!1,So=!1,Et=Rn.getUniforms(),Bn=Ue.uniforms;if(ve.useProgram(Rn.program)&&(ur=!0,Cn=!0,So=!0),W.id!==v&&(v=W.id,Cn=!0),ur||S!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(R,"projectionMatrix",T.projectionMatrix),Et.setValue(R,"viewMatrix",T.matrixWorldInverse);let xn=Et.map.cameraPosition;xn!==void 0&&xn.setValue(R,ee.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&Et.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Cn=!0,So=!0)}if(k.isSkinnedMesh){Et.setOptional(R,k,"bindMatrix"),Et.setOptional(R,k,"bindMatrixInverse");let un=k.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Et.setValue(R,"boneTexture",un.boneTexture,Ke))}k.isBatchedMesh&&(Et.setOptional(R,k,"batchingTexture"),Et.setValue(R,"batchingTexture",k._matricesTexture,Ke),Et.setOptional(R,k,"batchingIdTexture"),Et.setValue(R,"batchingIdTexture",k._indirectTexture,Ke),Et.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Et.setValue(R,"batchingColorTexture",k._colorsTexture,Ke));let zn=G.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ce.update(k,G,Rn),(Cn||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,Et.setValue(R,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Bn.envMap.value=_e,Bn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),Cn&&(Et.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&$0(Bn,So),ae&&W.fog===!0&&se.refreshFogUniforms(Bn,ae),se.refreshMaterialUniforms(Bn,W,q,re,p.state.transmissionRenderTarget[T.id]),ho.upload(R,Lf(Ue),Bn,Ke)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ho.upload(R,Lf(Ue),Bn,Ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(R,"center",k.center),Et.setValue(R,"modelViewMatrix",k.modelViewMatrix),Et.setValue(R,"normalMatrix",k.normalMatrix),Et.setValue(R,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let un=W.uniformsGroups;for(let xn=0,bh=un.length;xn<bh;xn++){let Es=un[xn];Ye.update(Es,Rn),Ye.bind(Es,Rn)}}return Rn}function $0(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function J0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,O,G){let W=Ae.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ae.get(T.texture).__webglTexture=O,Ae.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let G=Ae.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Q0=R.createFramebuffer();this.setRenderTarget=function(T,O=0,G=0){C=T,E=O,I=G;let W=!0,k=null,ae=!1,ge=!1;if(T){let _e=Ae.get(T);if(_e.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(T);else if(_e.__hasExternalTextures)Ke.rebindTextures(T,Ae.get(T.texture).__webglTexture,Ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(_e.__boundDepthTexture!==Le){if(Le!==null&&Ae.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);let ze=Ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?k=ze[O][G]:k=ze[O],ae=!0):T.samples>0&&Ke.useMultisampledRTT(T)===!1?k=Ae.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[G]:k=ze,D.copy(T.viewport),B.copy(T.scissor),X=T.scissorTest}else D.copy(Ee).multiplyScalar(q).floor(),B.copy(qe).multiplyScalar(q).floor(),X=ot;if(G!==0&&(k=Q0),ve.bindFramebuffer(R.FRAMEBUFFER,k)&&W&&ve.drawBuffers(T,k),ve.viewport(D),ve.scissor(B),ve.setScissorTest(X),ae){let _e=Ae.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,G)}else if(ge){let _e=O;for(let Fe=0;Fe<T.textures.length;Fe++){let ze=Ae.get(T.textures[Fe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,G,_e)}}else if(T!==null&&G!==0){let _e=Ae.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_e.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(T,O,G,W,k,ae,ge,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){ve.bindFramebuffer(R.FRAMEBUFFER,_e);try{let Fe=T.textures[be],ze=Fe.format,Le=Fe.type;if(!Pe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-k&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+be),R.readPixels(O,G,W,k,Ce.convert(ze),Ce.convert(Le),ae))}finally{let Fe=C!==null?Ae.get(C).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,k,ae,ge,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-k){ve.bindFramebuffer(R.FRAMEBUFFER,_e);let Fe=T.textures[be],ze=Fe.format,Le=Fe.type;if(!Pe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+be),R.readPixels(O,G,W,k,Ce.convert(ze),Ce.convert(Le),0);let dt=C!==null?Ae.get(C).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,dt);let Rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await sg(R,Rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Qe),R.deleteSync(Rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,G=0){let W=Math.pow(2,-G),k=Math.floor(T.image.width*W),ae=Math.floor(T.image.height*W),ge=O!==null?O.x:0,be=O!==null?O.y:0;Ke.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,ge,be,k,ae),ve.unbindTexture()};let ex=R.createFramebuffer(),tx=R.createFramebuffer();this.copyTextureToTexture=function(T,O,G=null,W=null,k=0,ae=null){ae===null&&(k!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=k,k=0):ae=0);let ge,be,_e,Fe,ze,Le,Qe,dt,Rt,_t=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(G!==null)ge=G.max.x-G.min.x,be=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,ze=G.min.y,Le=G.isBox3?G.min.z:0;else{let zn=Math.pow(2,-k);ge=Math.floor(_t.width*zn),be=Math.floor(_t.height*zn),T.isDataArrayTexture?_e=_t.depth:T.isData3DTexture?_e=Math.floor(_t.depth*zn):_e=1,Fe=0,ze=0,Le=0}W!==null?(Qe=W.x,dt=W.y,Rt=W.z):(Qe=0,dt=0,Rt=0);let gt=Ce.convert(O.format),Ue=Ce.convert(O.type),Tt;O.isData3DTexture?(Ke.setTexture3D(O,0),Tt=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ke.setTexture2DArray(O,0),Tt=R.TEXTURE_2D_ARRAY):(Ke.setTexture2D(O,0),Tt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let it=R.getParameter(R.UNPACK_ROW_LENGTH),Rn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ur=R.getParameter(R.UNPACK_SKIP_PIXELS),Cn=R.getParameter(R.UNPACK_SKIP_ROWS),So=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,_t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Le);let Et=T.isDataArrayTexture||T.isData3DTexture,Bn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let zn=Ae.get(T),un=Ae.get(O),xn=Ae.get(zn.__renderTarget),bh=Ae.get(un.__renderTarget);ve.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,bh.__webglFramebuffer);for(let Es=0;Es<_e;Es++)Et&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,k,Le+Es),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ae.get(O).__webglTexture,ae,Rt+Es)),R.blitFramebuffer(Fe,ze,ge,be,Qe,dt,ge,be,R.DEPTH_BUFFER_BIT,R.NEAREST);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Ae.has(T)){let zn=Ae.get(T),un=Ae.get(O);ve.bindFramebuffer(R.READ_FRAMEBUFFER,ex),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,tx);for(let xn=0;xn<_e;xn++)Et?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zn.__webglTexture,k,Le+xn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zn.__webglTexture,k),Bn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,ae,Rt+xn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,ae),k!==0?R.blitFramebuffer(Fe,ze,ge,be,Qe,dt,ge,be,R.COLOR_BUFFER_BIT,R.NEAREST):Bn?R.copyTexSubImage3D(Tt,ae,Qe,dt,Rt+xn,Fe,ze,ge,be):R.copyTexSubImage2D(Tt,ae,Qe,dt,Fe,ze,ge,be);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Bn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Tt,ae,Qe,dt,Rt,ge,be,_e,gt,Ue,_t.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(Tt,ae,Qe,dt,Rt,ge,be,_e,gt,_t.data):R.texSubImage3D(Tt,ae,Qe,dt,Rt,ge,be,_e,gt,Ue,_t):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,Qe,dt,ge,be,gt,Ue,_t.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,Qe,dt,_t.width,_t.height,gt,_t.data):R.texSubImage2D(R.TEXTURE_2D,ae,Qe,dt,ge,be,gt,Ue,_t);R.pixelStorei(R.UNPACK_ROW_LENGTH,it),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Rn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ur),R.pixelStorei(R.UNPACK_SKIP_ROWS,Cn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,So),ae===0&&O.generateMipmaps&&R.generateMipmap(Tt),ve.unbindTexture()},this.initRenderTarget=function(T){Ae.get(T).__webglFramebuffer===void 0&&Ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ke.setTextureCube(T,0):T.isData3DTexture?Ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ke.setTexture2DArray(T,0):Ke.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){E=0,I=0,C=null,ve.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}});function kg(n){let e=[],t=new yi(.94,1,64);function i(){let l=new $e(t,new Dt({color:8978417,side:sn,blending:Zi,transparent:!0,depthWrite:!1}));return l.rotation.x=-Math.PI/2,n.add(l),e.push(l),l}let s=new Float32Array(1080),r=new Float32Array(s.length);for(let l=0;l<360;l++)new Se([16761921,4194298,16745840,15907583,16776888][Math.floor(l/72)]).toArray(r,l*3);let o=new St;o.setAttribute("position",new pt(s,3)),o.setAttribute("color",new pt(r,3));let a=new Hi(o,new xi({size:.24,vertexColors:!0,transparent:!0,blending:Zi,depthWrite:!1}));return a.frustumCulled=!1,n.add(a),l=>{let c=0;for(let u of Object.values(l.players))if(u.pulse>l.time)for(let h=0;h<3;h++){let d=e[c++]||i(),f=Math.max(0,(1.1-(u.pulse-l.time)-h*.12)/.86);d.visible=!0,d.position.set(u.px,st(u.px,u.pz)+.12+h*.08,u.pz),d.scale.setScalar(Math.min(1,f)*7),d.material.opacity=Math.max(0,1-f)}for(let u=c;u<e.length;u++)e[u].visible=!1;if(a.visible=l.festival>l.time,!!a.visible){for(let u=0;u<360;u++){let h=Math.floor(u/72),d=(l.time*.56+h*.22)%1,f=d*6*Math.sin(u*11.71);s[3*u]=Math.sin(u*2.4)*f+6*(h-2),s[3*u+1]=9+h%3*2+Math.cos(u*11.71)*6*d-5*d*d,s[3*u+2]=-11-h%2*14+Math.cos(u*2.4)*f}o.attributes.position.needsUpdate=!0}}}var Bg=Ge(()=>{le();Pt();es()});function Md(n,e){let t=n.shops?.filter(s=>H(s,e)<2.25).sort((s,r)=>H(s,e)-H(r,e))[0],i=sl(n,e);return t&&(!i||H(t,e)<H(i,e))?n.bots.find(s=>s.name===t.owner):i}function zg(n){return n?.notes?.length?n.notes.slice(0,3).map(e=>'<div class="memory">Day '+(1+Math.floor((e.time+72)/216))+"\u3000"+e.text+"</div>").join(""):'<div class="memory">No shared memories yet</div>'}function Hg(n,e,t,i,s){let r=n.shops.find(h=>h.owner===t.name),o=e.bonds?.[t.name],a=o?.attacks||o?.trust<=-3,l=[],c=(h,d)=>l.push('<button data-cmd="'+h+'">'+d+"</button>");H(t,e)<3.3&&(!(t.down>n.time)&&!a&&(c("talk",o?.quest?"Discuss request":"Talk"),c("hand","Shake hands"),c("gift","Give 1 ore")),t.vital<8&&c("aid","Heal \xB7 1 rune"),(o?.attacks||o?.trust<0)&&c("reconcile",o?.quest==="mercy"?"Return supplies":"Make amends"),t.down>n.time||c("hurt","Draw blade")),r&&!a&&!(t.down>n.time)&&c("buy","Buy "+os[r.type]+" \xB7 "+qh(e,t)+" \u2662");let u=Oa("social");u.innerHTML="<small>\u2726\u3000 "+t.job+"\u3000 /\u3000 "+Do(o)+"</small><h2>"+t.name+'</h2><div class="redline"><div style="width:'+t.vital*12.5+'%"></div></div><blockquote>\u201C'+Yh(n,e,t)+"\u201D</blockquote>"+(r?"<aside>"+os[r.type]+" \xB7 "+r.stock+" in stock<br>"+Xh[r.type]+"</aside>":"")+"<small>What they remember</small>"+zg(o)+'<div class="verbs">'+l.join("")+'</div><button id="leave">Leave\u3000 Esc</button>',u.hidden=!1,Oa("leave").onclick=s;for(let h of u.querySelectorAll("[data-cmd]"))h.onclick=()=>{s(),i(h.dataset.cmd+":"+Bt(n).indexOf(t))}}function Vg(n,e,t,i){let s=Oa("modal"),r=a=>(e.bonds?.[a.name]?.quest?1e3:0)+(e.bonds?.[a.name]?.notes?.[0]?.time??-1),o=Bt(n).sort((a,l)=>r(l)-r(a)).map(a=>{let l=e.bonds?.[a.name],c=n.shops.find(h=>h.owner===a.name),u=Object.entries(a.affinity).filter(([,h])=>Math.abs(h)>=2).map(([h,d])=>(d>0?"Friend of ":"Rival of ")+h).join(" \xB7 ");return"<details "+(l?.quest?"open":"")+"><summary>"+a.name+"\u3000<span>"+Do(l)+(c?" \xB7 Shopkeeper":"")+(l?.quest?" \xB7 Request":"")+"</span></summary><p>"+a.job+"\u3000 \xB7\u3000"+Math.round(H(a,e))+"m\u3000 \xB7\u3000"+(a.down>n.time?"Wounded":a.task||"On duty")+"</p>"+(u?"<p>"+u+"</p>":"")+(c?"<p>"+os[c.type]+" \xB7 "+c.sales+" sales \xB7 "+c.revenue+" crowns earned</p>":"")+(l?.quest?"<aside>"+Ps(e,a,l)+"</aside>":"")+zg(l)+'<button data-track="'+a.name+'">Find '+a.name+"</button>"+(c?' <button data-track="@'+a.name+'">Find shop</button>':"")+"</details>"});s.innerHTML="<small>\u2726\u3000 The people of Alderfall</small><h2>Field journal</h2><aside>"+ol(n,e)+"</aside><p>Approach a villager and press R. Friends share hidden requests. X strikes the nearest villager. Witnesses remember.</p><button id=close class=gold>Back to the road</button> <button id=clear>Clear route</button><section>"+o.join("")+"</section>",s.hidden=!1,Oa("close").onclick=i,Oa("clear").onclick=()=>{t(""),i()};for(let a of s.querySelectorAll("[data-track]"))a.onclick=()=>{t(a.dataset.track),i()}}var Oa,Gg=Ge(()=>{le();Li();Pt();Oa=n=>document.getElementById(n)});function ts(n,e,t,i,s,r){return Math.abs(n-t)<s+.32&&Math.abs(e-i)<r+.32}function Ms(n,e,t){if(e>70)return It(e,t)&&!(n.stores||[]).some(i=>ts(e,t,i.x,i.z,1.4,.6));if(!It(e,t)){let i=!1;for(let[s,r,o]of Ct){let a=Math.abs(e-s)/o,l=(t-r)/o;if(!(a>4.1||Math.abs(l)>3.4)&&(i=!0,a>2.66&&a<3.69&&Math.abs(l)<2.93||l<=-1.93&&l>-2.96&&a<3.69||l>=1.93&&l<2.99&&a>.62&&a<3.69||a<1.58&&Math.abs(l+1.35)<.82||a>1.86&&a<3.1&&Math.abs(l)<1.95))return!1}if(!i)return!1}for(let i=0;i<rn.length;i++)if(!n.stock[i]&&(e-rn[i][0])**2+(t-rn[i][1])**2<1.12**2)return!1;for(let[i,s,r,o]of ah)if(ts(e,t,i,s,r,o))return!1;for(let i of[n.shops,n.stores])if(i?.some(s=>ts(e,t,s.x,s.z,1.4,.6)))return!1;return!((Math.abs(e)>23||Math.abs(t)>21)&&Ro.some(([i,s,r])=>ts(e,t,i,s,.13*r,.13*r))||n.stage>=1&&ts(e,t,-5,4.6,1.42,.5)||n.stage>=2&&ts(e,t,5,4.6,1.42,.5)||n.stage>=3&&ts(e,t,0,2.8,.5,.5)||n.stage>=4&&[-14,-10,-6].some(i=>[17,20].some(s=>ts(e,t,i,s,.16,.16)))||n.stage>=6&&Math.hypot(e-22,t-15)<1.96||n.cart&&ts(e,t,n.cart.x,n.cart.z,1.16,.76))}function Sd(n,e){if(!Ms(n,e.x,e.z))for(let t=.25;t<5;t+=.25)for(let i=0;i<16;i++){let s=e.x+Math.sin(i*Math.PI/8)*t,r=e.z+Math.cos(i*Math.PI/8)*t;if(Ms(n,s,r)){e.x=s,e.z=r,e.y=st(s,r);return}}}function bd(n,e,t,i,s){let r=br(e,t);r.trust=Math.min(10,Math.max(-10,r.trust+i)),r.notes.unshift({time:Math.floor(n.time),text:s}),r.notes.length=Math.min(7,r.notes.length)}function Wg(n,e,t,i){if(i.angry||i.down>n.time||i.busy>n.time||e.bumpAt>n.time)return;let s=br(e,i);s.lastBump>n.time-15||(s.bumps=0),s.lastBump=n.time,s.bumps=(s.bumps||0)+1,e.bumpAt=n.time+1.7;let r=s.trust>=3;i.yaw=Math.atan2(e.x-i.x,e.z-i.z),i.busy=n.time+1.1,i.gesture=n.time+.75,i.bark=r?"Easy, friend. Just ask me to move.":i.load?"Watch the cargo, damn it!":i.aggressive?"Watch it. That was your warning.":"Oi! Use the other side of the road!",s.bumps>1&&!r&&(bd(n,e,i,-1,"You kept shoving me in the street."),i.bark=i.aggressive?"That\u2019s it. Put your hands up!":"Get away from me!",i.angry=t,i.until=n.time+5,i.busy=0,i.gesture=0,e.vx=Math.sin(i.yaw)*8,e.vz=Math.cos(i.yaw)*8),i.barkUntil=n.time+2}function Xg(n,e){let t=n.cart??={x:15,z:.85,dir:-1,turn:0},i=Object.values(n.players).filter(s=>!s.riding&&Math.abs(s.z-t.z)<1.18&&(s.x-t.x)*t.dir>0&&(s.x-t.x)*t.dir<2.7);if(i.length){if(t.blocked=(t.blocked||0)+e,t.line=t.blocked<1.6?"Mind the wheels!":"Move your damn boots!",t.until=n.time+1,t.blocked>2.8){for(let s of i)s.vz=s.z>t.z?10:-10,s.stamina=Math.max(0,(s.stamina??100)-6),bt(n,s,"The carter shoved you aside.");t.blocked=0}}else if(t.blocked=0,!(t.wait>n.time)){let s=t.dir*e*2.65;t.x+=s,t.turn+=s/.41,Math.abs(t.x)>18&&(t.dir*=-1,t.wait=n.time+2.4,t.line="Last stop!",t.until=n.time+2)}}function po(n,e){let t=n.cart,i=on(e);return e.riding?"Step down":i>=0?H(e,oh(i))>2.2?"":i===1?e.case===1?"Heat the iron stamp":e.case===3?"Burn the ledger page":"Sharpen weapon":i1[i]:e.case===3&&H(e,n.locals[4])<2.4?"Show Lark the evidence":t&&H(e,t)<2.55&&!e.duel?"Ride the ore cart":""}function qg(n,e,t){if(!e.riding)return!1;let i=n.cart;return t.action==="use"||t.action==="jump"||e.zone!=="alderfall"?(e.riding=!1,e.y=0,e.zone==="alderfall"&&(e.z=i.z+1.65,Sd(n,e))):(e.x=i.x-.36*i.dir,e.z=i.z,e.y=.99,e.yaw=i.dir*Math.PI/2,e.moving=0),!0}function Yg(n,e,t){let i=r=>bt(n,e,r),s=on(e);if(!(!po(n,e)||e.riding)){if(s<0&&e.case===3&&H(e,n.locals[4])<2.4){if(n.locals[4].down>n.time)return i("Lark needs healing first.");e.case=4,In(n,e,200,"Exposed the missing wages");for(let r of[n.locals[4],n.bots[0],n.bots[1]])bd(n,e,r,2,"You proved the miners were owed back pay.");return n.news=t+" exposed the missing wages. The miners remember.",n.newsUntil=n.time+7,i("Lark \u2022 I knew Tova wasn\u2019t lying. You have friends here.")}if(s<0)return Object.values(n.players).some(r=>r.riding)?i("The cart is full"):(e.riding=!0,e.vx=e.vz=e.walkX=e.walkZ=0,i("East\u2013west ore line \u2022 E to step down"));if(s===0)return e.case===2?(e.case=3,i("Ledger \u2022 Twelve miners signed. Only six were paid. Take the page to Lark or burn it at the forge.")):i(e.case>=3?"The torn page is missing.":"A stamped iron key opens the payroll ledger.");if(s===1&&e.case===1)return e.case=2,i("Bram \u2022 That\u2019s the guild seal. Try the ledger across the square.");if(s===1&&e.case===3)return e.case=5,e.ore+=3,In(n,e,-200,"Burned the payroll evidence"),bd(n,e,n.locals[4],-2,"The ledger turned to ash. I know who stood at the fire."),i("Three ore in hush money. Lark knows what you did.");if(e.houseRest>n.time)return i("Return in "+Math.ceil(e.houseRest-n.time)+" seconds.");if(e.houseRest=n.time+45,s===1)return e.oil=n.time+45,i("Honed edge \u2022 +2 damage for 45 seconds");if(s===3)return e.houseRest=0,i("Watch report \u2022 Cross the northern ruins at your own risk.");if(s===7)return e.ore++,i("Salvaged a piece of ore from the scrap box.");if(s>=8)return e.runes++,i("A hidden rune glints in the embers.");e.hp=Lt(e),e.stamina=100+2*(e.stats?.STA||0),i("Rested \u2022 Health and stamina restored")}}function Kg(n,e){let t=n.bonds?.[e.name];return t?.attacks?e.aggressive?"Try that again. I dare you.":"Keep those hands where I can see them.":e.name==="Lark"&&n.case===5?"I can smell the ash on you.":t?.trust<0?"I remember you. Keep walking.":e.name==="Lark"?["Find the stamp in the blue ore.","Take it to Bram. East side of the square.","You need the guild ledger.","You found the page! Let me see.","Tova asked me to thank you.","I can smell the ash on you."][n.case||0]:t?.trust>=3?e.load?"Save me a seat at the inn, friend.":"Good to see a friendly face.":e.site===1&&n.case===1?"Bring that stamp inside. The coals are hot.":e.site===0&&n.case===2?"Payroll? That book is under seal!":e.task==="Mining"?"First pick to the vein takes it!":e.load?"Make way! This load is heavy.":e.job==="Merchant"?n.ore?"Selling that ore?":"Bring me ore. I pay in crowns.":""}var ka,i1,oh,ah,lh=Ge(()=>{le();Pt();Li();Is();ka=["Guildhall","Bram\u2019s smithy","Stillwater Inn","Watch archive","West dispensary","Weaver\u2019s lodge","South bakery","Caravan house","Frost chapel","Night observatory"],i1=["Read the wage ledger","Heat the iron stamp","Rest by the fire","Read the Watch report","Drink a tonic","Bind wounds","Eat warm bread","Search the parcels","Light the brazier","Read the star chart"],oh=n=>({x:Ct[n][0],z:Ct[n][1]-1.35*Ct[n][2]}),ah=[[6,8,1.55,.58],[-24,16,1.18,1.18]];for(let n of[-16,16])for(let e of[6,21])ah.push([n,e,3.2,.12]);for(let n of[-15,-5,5,15])for(let e of[-2.6,17])ah.push([n,e,.12,.12]);for(let n of[-1.5,1.5])ah.push([n,-32,.14,.14])});function Ei(n,e,t,i,s,r,o,a,l=mo,c=0,u=0){let h=e+"-"+u;wd.has(h)||wd.set(h,new Vt({color:e,flatShading:!0,emissive:u,metalness:e===Ai?.36:.13,roughness:.55}));let d=new $e(l,wd.get(h));return d.position.set(t,i,s),d.scale.set(r,o,a),d.rotation.z=c,d.castShadow=!0,n.add(d),d}function Jg(n){let e=new fn;return n.add(e),e}function Qg(n,e,t){let i=n.getObjectByName("handslotr"),s=n.getObjectByName("handslotl"),r=n.getObjectByName("head");if(!i||!s)return()=>{};let o=Jg(i),a=Jg(s),l=(m,...p)=>Ei(m,...p),c,u,h=[];if(e===0){let m=n.getObjectByName("Badge_Shield");m&&!t&&(m.visible=!0,m.scale.setScalar(1.16))}else if(e===1){for(let m of[-1,1])Ei(r,14989971,m*.51,.34,.1,.127,.32,.1,Ad,-m*.98);Ei(r,Ai,0,.5,.44,.135,.13,.038,mo,Math.PI/4),Ei(r,Td,0,.5,.478,.08,.11,.035,Ed,0,1076376),l(o,3421273,0,.18,0,.066,1.72,.066);for(let m of[-.61,-.15,.17,.73,.82])l(o,Ai,0,m,0,.105,.047,.105);for(let m of[-1,1])l(o,Ai,m*.12,.91,0,.06,.39,.07,mo,-m*.65),l(o,7838954,m*.2,1.12,0,.065,.19,.065,Ad,m*.24);c=l(o,Td,0,1.16,0,.125,.245,.125,Ed,0,1547464),u=l(o,13365247,0,1.16,0,.28,.28,.28,$g,0,3440606);for(let m=0;m<5;m++)h.push(l(a,Td,0,0,0,.04,.04,.04,Ed,0,1219282))}else if(e===2)for(let m of[o,a]){l(m,3753572,0,.035,0,.217,.215,.215,ch);for(let p=-1;p<=1;p++)l(m,16772034,p*.104,.225,.04,.055,.168,.071,Ad,-p*.135);l(m,10773558,0,-.077,0,.35,.083,.36)}else{let m=n.getObjectByName("Mage_Cape");m&&(m.visible=!1);for(let p of[-1,1])Ei(r,Ai,p*.17,.58,.452,.153,.153,.153,$g),Ei(r,jg,p*.17,.58,.439,.145,.145,.052,ch),Ei(r,9885410,p*.17,.58,.489,.095,.095,.024,ch);Ei(r,Ai,0,.58,.449,.12,.033,.038),n.traverse(p=>{p.isSkinnedMesh&&/Body|Arm/.test(p.name)&&(p.material=new Vt({color:Zg,flatShading:!0}))});for(let p=-2;p<=2;p++){let M=.05+.033*Math.abs(p);Ei(r,p%2?11619868:9057817,p*.124,M,.356-Math.abs(p)*.045,.135,.245,.124,ch,p*.14),Ei(r,Ai,p*.124,M-.107,.418-Math.abs(p)*.045,.101,.048,.079,mo,p*.14)}l(o,Zg,0,.26,0,.09,1.13,.09);for(let p of[-.26,-.13,.17,.47,.57,.94])l(o,Ai,0,p,0,.132,.06,.132);l(o,jg,0,.77,0,.76,.39,.38);for(let p of[-1,1])l(o,s1,p*.354,.77,0,.16,.426,.418),l(o,Ai,p*.236,.77,0,.055,.414,.401),l(o,Ai,0,.77,p*.201,.224,.224,.026,mo,Math.PI/4),l(o,16765031,0,.77,p*.22,.13,.13,.02,mo,Math.PI/4,16732944)}let d=new L,f=new L(0,1,0),x=new Jt,g=new Jt;return(m,p)=>{if(o.visible=a.visible=!t&&m.act!=="use"&&m.act!=="social"&&(e===3||m.act!=="mine"&&m.act!=="hammer"),(e===1||e===3)&&o.visible&&(i.getWorldQuaternion(x).invert(),d.set(e===1?-.2:-.42,1,.26).applyQuaternion(n.parent.quaternion).applyQuaternion(x).normalize(),g.setFromUnitVectors(f,d),(m.act?.startsWith("attack")||m.act==="mine"||m.act==="hammer")&&g.identity(),o.quaternion.slerp(g,m.act?.startsWith("attack")?.6:.34)),c){c.rotation.y=p*2,u.rotation.y=p;for(let[M,b]of h.entries()){let y=p*2+M*1.257;b.position.set(.22*Math.cos(y),.23+.08*Math.sin(y*2),.22*Math.sin(y))}}}}var Ai,jg,s1,Zg,Td,mo,Ed,$g,Ad,ch,wd,e0=Ge(()=>{le();es();Ai=15904329,jg=3424342,s1=8557740,Zg=7420190,Td=6617855,mo=new Un,Ed=new bn,$g=new Gi(1,.065,6,28),Ad=new Vi(1,2,6),ch=new ii,wd=new Map});function hh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new St,c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=t0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let g=0;g<o[u].length;++g)f.push(o[u][g][d]);let x=t0(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function t0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new pt(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let x=0;x<t;x++){let g=u.getComponent(d,x);a.setComponent(d+h,x,g)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Rd(n,e){if(e===ju)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ao||e===Na){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ao)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var uh=Ge(()=>{le();es()});function n0(n,e){let t=[];function i(r,o,a,l,c,u,h,d=0,f=!1,x=0){let g=f?new Vi(1,2,6).toNonIndexed():new ii;g.scale(c,u,h),g.rotateX(x),g.rotateZ(d),g.translate(o,a,l);let m=new Se(r),p=new Float32Array(g.attributes.position.count*3);for(let M=0;M<p.length;M+=3)m.toArray(p,M);g.setAttribute("color",new pt(p,3)),t.push(g)}e(i);let s=new $e(hh(t),new Vt({vertexColors:!0,flatShading:!0}));return s.castShadow=s.receiveShadow=!0,n.add(s),s}function i0(n){n.traverse(s=>{s.isMesh&&(/head|cape|hat/i.test(s.name)&&(s.visible=!1),s.isSkinnedMesh&&/arm|leg/i.test(s.name)&&(s.material=new Vt({color:go,flatShading:!0})))});let e=n.getObjectByName("head"),t=n.getObjectByName("hips");n0(e,s=>{s(go,0,.31,0,.49,.48,.43),s(dh,0,.36,.18,.42,.37,.31);for(let r of[-1,1])s(go,r*.315,.7,-.04,.23,.34,.19,-r*.26,!0),s(r1,r*.32,.73,.061,.133,.21,.105,-r*.26,!0),s(dh,r*.39,.27,.025,.193,.32,.26,r*.76,!0),s(go,r*.38,.095,.03,.22,.355,.26,r*2.65,!0),s(Ba,r*.29,.145,.19,.212,.264,.213,r*2.64,!0),s(fh,r*.189,.354,.402,.144,.092,.06,r*.22),s(16759844,r*.178,.35,.451,.071,.059,.032),s(fh,r*.171,.35,.477,.022,.044,.011),s(go,r*.192,.46,.375,.195,.066,.086,r*.29),s(Ba,r*.134,.17,.475,.158,.127,.18),s(16774108,r*.172,.065,.564,.035,.085,.042,Math.PI,!0);s(fh,0,.089,.451,.207,.078,.17),s(Ba,0,.036,.392,.21,.087,.2),s(dh,0,.282,.445,.161,.17,.196),s(fh,0,.251,.61,.156,.103,.102),s(6448250,0,.297,.681,.076,.018,.022),s(Ba,0,-.084,.258,.227,.215,.157,Math.PI,!0)});let i=n0(t,s=>{s(go,0,0,-.21,.138,.15,.33,0,!1,.29),s(dh,0,.11,-.52,.18,.2,.34,0,!1,.4),s(Ba,0,.29,-.784,.17,.265,.17,0,!0,-.89)});return i.position.set(0,.11,-.14),(s,r)=>{i.rotation.y=Math.sin(s*(r?9:3))*.33,i.rotation.x=r?.22:-.39}}var go,dh,Ba,fh,r1,s0=Ge(()=>{le();es();uh();go=3753572,dh=7636897,Ba=16770752,fh=1447459,r1=14057800});function Pd(n,e,t){n.cash.Elders+=6,n.stage++;let i=e+" funded "+(Id[n.stage-1]||"the watch")+".";t(n,i),n.news=i,n.newsUntil=n.time+5}function ph(n,e){let t=Math.ceil(H(n,e)*3);for(let i=1;i<=t;i++)if(!It(n.x+(e.x-n.x)*i/t,n.z+(e.z-n.z)*i/t))return!1;return!0}function o1(n,e){if(ph(n,e))return[e];if(!mh){let s=[];for(let r=-33;r<=33;r+=3)for(let o=-33;o<=33;o+=3)It(r,o)&&s.push({x:r,z:o});mh=s.map(r=>({q:r,edges:s.filter(o=>o!==r&&H(r,o)<4.4&&ph(r,o))}))}let t=[],i=new Map;for(let{q:s}of mh)H(n,s)<5&&ph(n,s)&&(t.push(s),i.set(s,null));for(let s of t){if(H(s,e)<6&&ph(s,e)){let r=[e];for(;s;)r.unshift(s),s=i.get(s);return r}for(let r of mh.find(o=>o.q===s).edges)i.has(r)||(t.push(r),i.set(r,s))}return[]}function Wn(n,e,t,i=-1){n.task=e,n.path=o1(n,r0(t)),n.ix=i}function Cd(n,e,t){let i=n.path[0];if(!i)return!1;let s=H(n,i);if(s<(n.path.length===1?n.task==="Mining"?1.25:.7:.14))return n.path.shift(),!!n.path.length;n.yaw=Math.atan2(i.x-n.x,i.z-n.z);let r=2.2+t%3*.25+Math.min(.9,n.works*.15),o=Math.min(1,r*e/s);return n.x+=(i.x-n.x)*o,n.z+=(i.z-n.z)*o,n.moving=1,!0}function o0(n,e,t){if(!n.society){n.society=!0;for(let[s,r]of n.bots.entries())Object.assign(r,{task:"Starting out",path:[],works:0,kills:0,deals:0,energy:86+s,meal:0,act:"",left:0,job:["Prospector","Miner","Miner","Courier","Ranger","Prospector","Hunter","Guard","Merchant","Merchant"][s]}),s>=8&&n.cash.Elders>=18&&(r.purse+=6,n.cash.Elders-=6)}let i=n.cash;for(let[s,r]of n.bots.entries()){if(Object.values(n.players).some(h=>h.report===r.name)&&!(r.down>n.time)){r.task!=="Reporting crime"&&Wn(r,"Reporting crime",[21,14]),Cd(r,e,s);continue}if(r.interrupt){r.angry||(r.moving=0);continue}if(cp(n,r),r.wait-=e,r.moving=0,r.left-=e,r.left<=0&&(r.act=""),s===3||s===7){let h=s===3,d=h?n.phase===1?"Delivering ore":"At the guild":n.phase===4?"On patrol":"At the forge";d!==r.task&&Wn(r,d,h?n.phase===1?[9,-1]:[-9,-1]:n.phase===4?[21,15]:[9,0]),Cd(r,e,s);continue}if(r.wait>0)continue;if(Cd(r,e,s)){r.energy-=e*.82;continue}let o=r.task;r.task="Choosing work";let a=(h,d)=>{Object.assign(r,{act:h,left:d,duration:d,wait:d})};if(o==="Mining"){if(n.stock[r.ix]&&n.claims?.[r.ix]){let h=n.bots.find(d=>d.name===n.claims[r.ix]);h&&h!==r&&Uo(h,r,-1)}if(!n.stock[r.ix]){n.claims??={},n.claims[r.ix]=r.name,n.stock[r.ix]=26,r.load++,r.energy-=5,a("mine",1.2),r.task="Breaking stone";continue}r.wait=.45;continue}if(o==="Hunting"){let h=n.foes[r.ix];if(!h.dead&&H(r,h)<2.8){r.yaw=Math.atan2(h.x-r.x,h.z-r.z),h.hp--,h.damage=1,h.flash=.17,a("attack1",.9),r.energy-=3,h.hp<=0?(h.wind=0,h.dead=25,r.kills++,r.load++,t(n,r.name+" hunted a wisp for its rune.")):r.task="Hunting";continue}}if(o==="Selling"&&r.load>=2){if(!n.phase&&n.time>30&&n.time>=(n.openAt||0)&&i.Elders>=12&&i.Guild>=6)r.load-=2,i.Guild-=6,r.purse+=6,r.deals++,n.trade++,n.owner=r.name,n.phase=1,n.clock=5,t(n,r.name+" won the guild order for 6 crowns."),n.news=r.name+" won the guild order",n.newsUntil=n.time+4;else if(s<8){let h=n.bots.find(f=>f.name===n.owner);n.phase&&h&&r.lastRival!==n.owner&&r!==h&&(Uo(r,h,-1),r.lastRival=n.owner);let d=n.bots.slice(8).find(f=>!f.interrupt&&f.purse>=4&&(r.affinity[f.name]||0)>-3&&H(f,r)<4);d&&(Uo(d,r,1),d.load+=2,d.purse-=4,r.load-=2,r.purse+=4,r.deals++,d.deals++,t(n,d.name+" bought two supplies from "+r.name+" for 4."))}}if(o==="Building"&&r.purse>=6){r.works++,r.purse-=6,Pd(n,r.name,t),a("hammer",1.4);continue}if(o==="Resting"){r.energy=100,r.task="Asleep",r.wait=8+s;continue}if(o==="Eating"&&r.purse>0){r.purse--,i.Elders++,r.energy=90,r.task="At lunch",r.wait=4;continue}if(o==="Trading"&&r.load>=2&&i.Elders>=5&&(r.load-=2,r.purse+=5,i.Elders-=5,r.deals++,n.trade++,t(n,r.name+" supplied the watch for 5 crowns.")),r.purse>=6&&(s<8||r.purse>=10)){Wn(r,"Building",[0,-12]);continue}let l=n.shops.find(h=>h.owner===r.name);if(l&&n.time>(r.shift||0)){Wn(r,"Tending shop",[l.x,l.z+1]),r.shift=n.time+58;continue}if(o==="Tending shop"){r.task="Serving customers",r.wait=9;continue}if(r.energy<12||(za(n)>21||za(n)<5)&&r.energy<65){Wn(r,"Resting",a1[s]);continue}if(r.energy<34&&r.purse&&n.stage){Wn(r,"Eating",[-5,5]);continue}if(s>=8){if(r.load>=2){Wn(r,"Trading",[21,14]);continue}r.purse<2&&i.Elders>15&&(r.purse+=4,i.Elders-=4,t(n,r.name+" took a 4 crown watch advance.")),Wn(r,"Buying ore",[-8+(s-8)*1.6,-.3]),r.wait=1.7;continue}if(r.load>=2){Wn(r,"Selling",[-9+s*.35,-1]),r.wait=1.6+Math.random()*2;continue}if((s===4||s===6)&&Math.random()<.65){let d=n.foes.map((f,x)=>({f,j:x})).filter(({f})=>!f.dead&&f.max===3&&!Object.values(n.players).some(x=>H(x,f)<5)).sort((f,x)=>H(f.f,r)-H(x.f,r))[0];if(d){Wn(r,"Hunting",[d.f.x,d.f.z],d.j);continue}}let u=rn.map((h,d)=>({m:h,j:d,cost:H(r,r0(h))+Math.random()*12+(n.bots.some(f=>f.task==="Mining"&&f.ix===d)?23:0)})).filter(({j:h})=>!n.stock[h]&&(n.time>25||h>1)).sort((h,d)=>h.cost-d.cost)[0];u?Wn(r,"Mining",u.m,u.j):(Wn(r,"Looking for work",[s*2-8,4]),r.wait=2)}}var Id,za,r0,mh,a1,Ld=Ge(()=>{le();Li();Pt();Id=["Food market","Tool stall","Sun beacon","Orchard","Lantern walk","Watchtower"],za=n=>(8+n.time/9)%24;r0=([n,e])=>({x:n,z:e});a1=Ct.map(([n,e,t])=>[n,e+3.7*t])});function a0(n,e){let t=document.getElementById("origin");if(t.hidden=!!n.case||n.riding||e<0||e>=30||n.originDone,t.hidden)return;let i=Math.floor(e/10);t.dataset.page!==String(i)&&(t.dataset.page=i,t.innerHTML="<small>LARK\u3000 /\u3000 "+zo[n.k][0]+"</small><br>"+[l1[n.k][0],"Six miners went unpaid. The guild says they never worked.","Find the iron stamp in a blue vein. Bram can read it."][i]+"<small>\u3000 Esc \xB7 skip</small>")}var l1,l0=Ge(()=>{le();Ho();l1=[["The wax is broken. A seal alone will never win this town.","The guild pays six crowns for two ore and a rune.","Take your first earnings to the elder. Let the town see what they built."],["The roots beneath the well have gone quiet.","Follow the western road to the pool under the windmill.","Bind a rune to a blade at the eastern forge and pass it on."],["Your pack crossed the ice. You alone made the road.","Seek a wisp. When its warning turns gold, guard and strike back.","Return to Sable after your first hunt. She will know the mark."],["I know that hammer. The last smith of the pass carried it.","Mine a blue vein. A single seam will give your kin enough ore.","At the eastern forge, press B in the gold band four times."]]});function u0(){if(Ot){Ot.resume();return}if(!window.AudioContext)return;Ot=new AudioContext,Dd=Ot.createBuffer(1,Ot.sampleRate,Ot.sampleRate);let n=Dd.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}function En(n,e,t,i,s=0,r=!1,o=Ot?.destination){if(!Ot)return;let a=r?Ot.createOscillator():Ot.createBufferSource(),l=Ot.createBiquadFilter(),c=Ot.createGain(),u=Ot.currentTime+s;r||(a.buffer=Dd),l.type="bandpass",l.Q.value=.87;let h=r?a.frequency:l.frequency;h.setValueAtTime(n,u),h.exponentialRampToValueAtTime(e,u+t),c.gain.setValueAtTime(1e-4,u),c.gain.linearRampToValueAtTime(i,u+.015),c.gain.exponentialRampToValueAtTime(1e-4,u+t),r?a.connect(c):a.connect(l).connect(c),c.connect(o),a.start(u),a.stop(u+t+.01)}function ns(n){n==="step"&&En(320+Math.random()*120,100,.14,.104),n==="roll"&&En(950,80,.52,.31),n==="swing"&&En(3800,160,.32,.36,.08),n==="impact"&&(En(1200,80,.27,.55),En(161,49,.21,.22,0,!0)),n==="mine"&&(En(3400,490,.21,.47),En(1567,1450,.47,.09,0,!0),En(2913,2833,.29,.04,.02,!0)),n==="trade"&&(En(4670,1660,.19,.18),En(3200,2890,.31,.05,.06,!0))}function d0(n,e,t){if(!Ot||Ot.state!=="running"||document.hidden)return;if(Ot.currentTime>c0&&(c0=Ot.currentTime+1.3+Math.random(),En(450,210,.95,.06),e<6||e>18))for(let s=0;s<3;s++)En(4800,5400,.065,.008,s*.105,!0);let i=Math.hypot(9-n.x,-2-n.z);if(i<10&&Ot.currentTime>h0){h0=Ot.currentTime+2.2;let s=Ot.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,((9-n.x)*Math.cos(t)+(-2-n.z)*Math.sin(t))/Math.max(1,i))),s.connect(Ot.destination),En(2180,1690,.31,.035*(1-i/10),0,!0,s),En(950,360,.18,.3*(1-i/10),0,!1,s),setTimeout(()=>s.disconnect(),600)}}var Ot,Dd,c0,h0,f0=Ge(()=>{le();c0=0,h0=0});function c1(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function d1(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),n.DefaultMaterial}function or(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function wi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function f1(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function p1(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m1(n){let e,t=n.extensions&&n.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fd(t.attributes):e=n.indices+":"+Fd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Fd(n.targets[i]);return e}function Fd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function lf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g1(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function y1(n,e,t){let i=e.attributes,s=new Dn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=lf(xo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=lf(xo[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function x0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=af[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return et.workingColorSpace!==tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),wi(n,e),y1(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?f1(n,e.targets,t):n})}var gh,Je,Od,kd,Bd,zd,Hd,Vd,Gd,Wd,Xd,qd,Yd,Kd,jd,Zd,$d,Jd,Qd,ef,y0,Ha,p0,tf,nf,sf,rf,xh,h1,of,Xn,xo,m0,g0,Ud,af,bs,u1,Nd,x1,cf,_0=Ge(()=>{le();es();uh();gh=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ef(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);o=Ki.resolveURL(c,this.path)}else o=Ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new to(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===y0){try{o[Je.KHR_BINARY_GLTF]=new tf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new kd;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new nf(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new sf;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new rf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Od=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $s(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yi(u),c.distance=h;break;case"spot":c=new wa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},kd=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,i){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(a,a)}return Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Wt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Yd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Wt)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$d=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Jd=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Qd=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},ef=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let g=new Ve,m=new L,p=new Jt,M=new L(1,1,1),b=new ys(x.geometry,x.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,g.compose(m,p,M));for(let y in l)if(y==="_COLOR_0"){let w=l[y];b.instanceColor=new xs(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&x.geometry.setAttribute(y,l[y]);vt.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},y0="glTF",Ha=12,p0={JSON:1313821514,BIN:5130562},tf=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===p0.JSON){let c=new Uint8Array(e,Ha+o,a);this.content=i.decode(c)}else if(l===p0.BIN){let c=Ha+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=af[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=af[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=xo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let g=f.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}h(f)},a,c,tn,d)})})}},sf=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rf=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},xh=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,x=e*c,g=x-c,m=-2*f+3*d,p=f-d,M=1-m,b=p-d+h;for(let y=0;y!==a;y++){let w=o[g+y+a],E=o[g+y+l]*u,I=o[x+y+a],C=o[x+y]*u;r[y]=M*w+b*E+m*I+p*C}return r}},h1=new Jt,of=class extends xh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return h1.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},m0={9728:en,9729:pn,9984:gc,9985:no,9986:er,9987:si},g0={33071:fi,33648:Vr,10497:ms},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u1={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},Nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};x1=new Ve,cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ta(this.options.manager):this.textureLoader=new Ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return or(r,a,s),wi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ud[s.type],a=xo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new pt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ud[s.type],c=xo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(M);b||(g=new c(a,p*f,s.count*f/u),b=new qs(g,f/u),t.cache.add(M,b)),m=new gs(b,l,d%f/u,x)}else a===null?g=new c(s.count*l):g=new c(a,d,s.count*l),m=new pt(g,l,x);if(s.sparse!==void 0){let p=Ud.SCALAR,M=xo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new M(o[1],b,s.sparse.count*p),E=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,C=w.length;I<C;I++){let v=w[I];if(m.setX(v,E[I*l]),l>=2&&m.setY(v,E[I*l+1]),l>=3&&m.setZ(v,E[I*l+2]),l>=4&&m.setW(v,E[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=m0[d.magFilter]||pn,u.minFilter=m0[d.minFilter]||si,u.wrapS=g0[d.wrapS]||ms,u.wrapT=g0[d.wrapT]||ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==pn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Xt(g);m.needsUpdate=!0,d(m)}),t.load(Ki.resolveURL(h,r.path),x,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),wi(h,o),h.userData.mimeType=o.mimeType||g1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new xi,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new $r,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Vt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let h=s[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],tn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=sn);let u=r.alphaMode||Nd.OPAQUE;if(u===Nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Nd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let h=r.emissiveFactor;a.emissive=new Se().setRGB(h[0],h[1],h[2],tn)}return r.emissiveTexture!==void 0&&o!==Dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),wi(h,r),t.associations.set(h,{materials:e}),r.extensions&&or(s,h,r),h})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return x0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=m1(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=x0(new St,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?d1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let g=u[f],m=o[f],p,M=c[f];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new fa(g,M):new $e(g,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?p.geometry=Rd(p.geometry,Na):m.mode===Xn.TRIANGLE_FAN&&(p.geometry=Rd(p.geometry,ao));else if(m.mode===Xn.LINES)p=new ga(g,M);else if(m.mode===Xn.LINE_STRIP)p=new Ys(g,M);else if(m.mode===Xn.LINE_LOOP)p=new xa(g,M);else if(m.mode===Xn.POINTS)p=new Hi(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&p1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wi(p,r),m.extensions&&or(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&or(s,h[0],r),h[0];let d=new fn;r.extensions&&or(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ht(Qi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),wi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Ve;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ma(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],x=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(x),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],g=h[3],m=h[4],p=[];for(let b=0,y=d.length;b<y;b++){let w=d[b],E=f[b],I=x[b],C=g[b],v=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let S=i._createAnimationTracks(w,E,I,C,v);if(S)for(let D=0;D<S.length;D++)p.push(S[D])}let M=new Ks(r,void 0,p);return wi(M,s),M})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,x1)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new jr:c.length>1?u=new fn:c.length===1?u=c[0]:u=new vt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),wi(u,r),r.extensions&&or(i,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new fn;i.name&&(r.name=s.createUniqueName(i.name)),wi(r,i),i.extensions&&or(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof mn||d instanceof Xt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];bs[r.path]===bs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(bs[r.path]){case bs.weights:c=_i;break;case bs.rotation:c=vi;break;case bs.translation:case bs.scale:c=Mi;break;default:i.itemSize===1?c=_i:c=Mi;break}let u=s.interpolation!==void 0?u1[s.interpolation]:Gs,h=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let x=new c(l[d]+"."+bs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=lf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof vi?of:xh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function v0(n){let e=new Map,t=new Map,i=n.clone();return M0(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function M0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)M0(n.children[i],e.children[i],t)}var b0=Ge(()=>{le()});function S0(n,e){for(let t of e){let i=t[0];if(!i.length||i.some(r=>["__proto__","constructor","prototype"].includes(r)))throw Error("Invalid world update");let s=n;for(let r=0;r<i.length-1;r++)s=s[i[r]];t.length===1?delete s[i.at(-1)]:s[i.at(-1)]=t[1]}}var T0=Ge(()=>{le()});function A0(){return{time:0,players:{},stock:rn.map(()=>0),cash:{Elders:60,Guild:12,Smith:18,Hero:0},log:["The elders issued 90 crowns."],phase:0,clock:0,owner:"",stage:0,trade:0,bots:["Tova","Rune","Oren","Iris","Sable","Pip","Edda","Finn","Moss","Vale"].map((n,e)=>({name:n,x:[-15,14,-19,-9,16,9,-22,22,-6,7][e],z:[5,2,11,0,16,1,16,12,4,5][e],k:e%4,yaw:0,wait:e*.6,dest:-1,load:0,purse:0,job:e<3?"Miner":e<6?"Courier":e<8?"Scout":"Trader"})),foes:[[-11,11],[12,10],[-23,20],[22,18],[14,-24],[-12,-25],[0,-28]].map(([n,e],t)=>({x:n,z:e,ox:n,oz:e,hp:t===6?12:3,max:t===6?12:3,dead:0,cd:0,yaw:0}))}}function w0(n,e,t){n.players[e]={x:0,z:16,k:t,yaw:Math.PI,hp:6,ore:0,runes:0,coins:0,works:0,kills:0,secret:0,craft:0,smith:0,inv:0,act:"",left:0,combo:0,last:-5,msg:"Lark \u2022 Six miners never got paid. Find their stamp in the blue ore.",until:n.time+5}}function Yn(n,e){n.log.unshift(e),n.log.length=Math.min(9,n.log.length)}function hf(n,e){let t=Hn.map(([o,a,l],c)=>({x:a,z:l,name:o,i:c}));rn.forEach(([o,a],l)=>{n.stock[l]<=0&&t.push({x:o,z:a,name:"Rune ore",i:l})});for(let o of n.bots)t.push({name:o.name,x:o.x,z:o.z,bot:o});let i=o=>o.sort((a,l)=>H(a,e)-H(l,e))[0],s=e.coins>=6?t[2]:e.ore>=2&&e.runes?t[0]:i(t.filter(o=>o.name==="Rune ore"))||t[0];return e.secret===1&&(s=t[4]),e.craft===1&&e.secret!==1&&(s=t[3]),{here:i(t.filter(o=>!o.bot&&H(o,e)<(o.name==="Rune ore"&&e.k===1?4:2.5)))||i(t.filter(o=>o.bot&&H(o,e)<2)),target:s}}function v1(n,e,t,i){if(!i||H(i,e)>4.2)return;let s=n.locals?.find(a=>a.site===i.i&&a.job===i.name);if(s&&(s.down>n.time||e.bonds?.[s.name]?.attacks||e.bonds?.[s.name]?.trust<=-3))return qn(n,e,s.name+" is unavailable \u2022 R to make peace");let r=n.cash,o=a=>qn(n,e,a);if(i.bot)return Kh(n,e,t,n.bots.find(a=>a.name===i.name),"talk");switch(i.name){case"Rune ore":if(n.stock[i.i]>0)return o("This vein is depleted");let a=!e.case;a&&(e.case=1),n.stock[i.i]=26,e.tool?.dur&&(e.ore++,e.tool.dur--),e.mined=(e.mined||0)+1,as(e,12),n.era==="Golden"&&e.mined%6===0&&e.ore++,e.ore+=e.k===3?2:1,e.runes++,o(a?"You found an iron stamp. Take it inside Bram\u2019s smithy.":"+"+(e.k===3?2:1)+" ore    +1 rune");break;case"Guild":if(n.phase||r.Guild<6)return o("A blade is in production. Try the forge.");if(r.Elders<12)return o("Treasury low \u2022 Return crowns to the elder");if(e.ore<2||!e.runes)return o("Bring two ore and a rune for six crowns");e.ore-=2,e.runes--,r.Guild-=6,e.coins+=6,e.contracts=(e.contracts||0)+1,In(n,e,e.contracts<12?100:15,"Fair contract"),as(e,30),n.phase=1,n.clock=5,n.owner=t,Yn(n,"Guild paid "+t+" 6 crowns for rune ore."),o("6 crowns earned \u2022 Help the smith or fund the village");break;case"Forge":n.phase===2?(n.clock=0,e.smith++,Yn(n,t+" tempered the blade."),e.craft?o("Tempered blade \u2022 +1 damage"):(e.craft=1,o("Hidden craft \u2022 Quench the blade at the Sunwell"))):o(n.phase===1?"The courier is on the way.":"Help during forging to improve your blade.");break;case"Elder":if(e.coins<6)return o("Invest six crowns to grow the village");e.coins-=6,e.works++,as(e,45),In(n,e,e.works<=6?250:50,"Public works"),Pd(n,t,Yn),o(["Market raised","Tool stall opened","The beacon burns"][n.stage-1]||"Patrol funded");break;case"Sunwell":if(e.hp=Lt(e),e.craft===1){e.craft=2,e.hp=Lt(e),o("Wellsteel \u2022 Maximum health increased to 8"),Yn(n,t+" discovered wellsteel.");break}e.kills&&!e.secret?(e.secret=1,o("Hidden oath \u2022 Carry 3 runes to the north bell")):o("Health restored \u2022 The water remembers fallen wisps");break;case"North bell":if(up(n,e,t))return;if(e.secret!==1)return o("The bell is silent. Seek Sable or the Sunwell.");if(e.runes<3||!n.foes[6].dead)return o("Slay the guardian and bring 3 runes");e.runes-=3,e.secret=2,Yn(n,t+" became a Dawnkeeper."),o("Dawnkeeper \u2022 Your blade now strikes twice as hard");break;case"Watch":o("Find Sable after defeating a wisp.");break}}function ar(n,e,t){n.act=e,n.left=t,n.hit=!1,n.duration=t}function M1(n,e,t,i){let s=e.shot;if(!s)return;if(s.x+=s.dx*i,s.z+=s.dz*i,s.until<=n.time||!It(s.x,s.z,.05)||H(s,e)>17){e.shot=null;return}if(Vh(n,e,t,s)||Zh(n,e,t,s)){e.shot=null;return}if(e.duel)return;let r=n.foes.find(o=>!o.dead&&H(s,o)<.94);r&&(hl(n,e,r,s.damage),s.freeze&&(r.slow=n.time+3,r.stun=n.time+1.2,r.wind=0),e.shot=null)}function b1(n,e,t,i,s){if(qg(n,e,i))return;if(Sd(n,e),M1(n,e,t,s),e.zone==="arena"&&["swap","duel","rift","call"].includes(i.action)&&(i.action=""),e.watch&&n.war&&i.action!=="spectate"&&(i.action="",i.x=i.z=0),e.sneaking&&(i.run=!1),e.inv=Math.max(0,(e.inv||0)-s),e.left=Math.max(0,(e.left||0)-s),ap(n,e,t,i,s),ip(i.action)&&sp(n,e,i.action),vp(n,e,i.action,s),yp(n,e,t,i.action),Fh(e,s,i.action==="jump"&&e.left<=0,(c,u)=>Ms(n,c,u)),i.action==="use"&&e.left<=0&&po(n,e)){Yg(n,e,t),e.riding||ar(e,"social",.55);return}if(on(e)>=0&&(i.action==="use"||i.action==="hurt"||i.action?.includes(":"))){qn(n,e,"Approach the worktable or step outside");return}if(e.zone==="abyss"&&i.action==="use"&&(i.action=""),i.action==="skill3"&&e.k===0&&e.diplomat>n.time&&(i.action="parry"),i.action==="call"&&dp(n,e,t),e.left<=0&&e.socialQueue&&(i.action=i.action||e.socialQueue,e.socialQueue=""),i.action?.startsWith("inscribe:"))return;if(i.action?.includes(":")){let[c,u]=i.action.split(":"),h=Bt(n)[Number(u)];if(!h)return;if(c==="visit"){H(e,h)<=3.3&&!h.angry&&(h.busy=n.time+8,h.yaw=Math.atan2(e.x-h.x,e.z-h.z));return}if(e.left>0){e.socialQueue=i.action;return}if(c==="hurt")i.action="hurt",e.target=h.name;else{if(c!=="buy"&&H(h,e)>3.3)return;if(e.yaw=Math.atan2(h.x-e.x,h.z-e.z),c==="hand"&&H(e,h)>1.02&&!h.angry){let d=h.x-Math.sin(e.yaw)*1.02,f=h.z-Math.cos(e.yaw)*1.02;Ms(n,d,f)&&(e.x=d,e.z=f)}Kh(n,e,t,h,c),h.angry||(h.busy=n.time+1),ar(e,"social",.75);return}}if(i.action==="hurt"&&e.left<=0){let c=Bt(n).find(u=>u.name===e.target)||sl(n,e,2.9);if(e.target="",!c||H(c,e)>2.95||c.down>n.time)return qn(n,e,"Move within striking reach of a standing villager");e.yaw=Math.atan2(c.x-e.x,c.z-e.z),e.victim=c.name,e.combo=0,ar(e,"attack0",.58)}if(i.action==="trade"&&e.deeds>-1e3){let c=e.talents?.merchant?3:2,u=n.bots.find(h=>h.job==="Merchant"&&H(e,h)<3&&h.purse>=c&&!(h.down>n.time)&&!e.bonds?.[h.name]?.attacks&&!(e.bonds?.[h.name]?.trust<0));u&&e.ore?(e.ore--,u.load++,u.purse-=c,e.coins+=c,u.deals++,e.sales=(e.sales||0)+1,Yn(n,u.name+" bought ore from "+t+" for "+c+"."),qn(n,e,"Sold one ore for "+c+" crowns")):qn(n,e,"Bring ore to a merchant with 2 crowns")}if(e.left>0&&e.left<.29&&["strike","roll","parry"].includes(i.action)&&(e.queue=i.action),e.left<=0&&e.queue&&(i.action=i.action||e.queue,e.queue=""),i.action==="parry"&&e.act?.startsWith("attack")&&e.hit&&(e.left=0,e.queue=""),e.left<=0){e.act="",e.moving=0;let c=i.x||0,u=i.z||0;Math.hypot(c,u)&&(e.yaw=Math.atan2(c,u),e.moving=i.run?2:1);let d={parry:8,roll:17,strike:[10,0,8,14][e.k]}[i.action]||0;if(e.stamina<d){qn(n,e,"Catch your breath");return}if(e.stamina-=d,i.action==="parry"){let f=n.foes.filter(x=>!x.dead&&H(e,x)<4).sort((x,g)=>H(x,e)-H(g,e))[0];n.players[e.duel]?e.yaw=oi(e,n.players[e.duel]):f&&(e.yaw=oi(e,f)),ar(e,"parry",.64)}else if(i.action==="strike"){if(e.k===1&&e.shot)return qn(n,e,"Let the spell land");e.combo=n.time-e.last<1.4?(e.combo+1)%3:0,e.last=n.time;let f=n.foes.filter(x=>!x.dead&&H(e,x)<(e.k===1?10:3.6)).sort((x,g)=>H(x,e)-H(g,e))[0];n.players[e.duel]?e.yaw=oi(e,n.players[e.duel]):f&&(e.yaw=oi(e,f)),ar(e,"attack"+e.combo,Pi[e.k].beats[e.combo]/(e.fury>n.time?1.35:1))}else if(i.action==="roll")ar(e,"roll",.64),e.inv=.5;else if(i.action==="use"){let{here:f}=hf(n,e);f?(e.yaw=oi(e,f),e.q=f,ar(e,f.name==="Rune ore"?"mine":f.name==="Forge"?"hammer":"use",.85)):qn(n,e,"Move closer to a person or crystal")}}e.act&&(e.moving=0);let r=e.act==="roll"?6.7:e.k!==1&&e.act.startsWith("attack")&&!e.hit&&n.foes.some(c=>!c.dead&&H(e,c)>1.65&&H(e,c)<4)?e.k===2?4:2.4:e.moving===2?e.k===0?8.4:7:e.moving?3.6:0;e.sneaking&&(r*=.48),r*=1+Math.min(.4,_n(e,"AGI")*.012);let o=e.act?1:Math.min(1,s*(r?14:18));e.walkX=(e.walkX||0)*(1-o)+Math.sin(e.yaw)*o*r,e.walkZ=(e.walkZ||0)*(1-o)+Math.cos(e.yaw)*o*r;let a=e.x+s*e.walkX,l=e.z+s*e.walkZ;if(e.slope=Math.atan2(st(a,l)-st(e.x,e.z),Math.hypot(a-e.x,l-e.z))*180/Math.PI,e.grounded&&e.slope>42&&(a=e.x,l=e.z),Ms(n,a,e.z)&&(e.x=a),Ms(n,e.x,l)&&(e.z=l),r&&on(e)<0)for(let c of Bt(n)){let u=H(e,c);if(u>0&&u<.82&&!(c.down>n.time)){let h=oi(c,e),d=c.x+Math.sin(h)*.82,f=c.z+Math.cos(h)*.82;(e.moving===2||e.act==="roll")&&Math.cos(e.yaw-oi(e,c))>.35&&Wg(n,e,t,c),Ms(n,d,f)&&(e.x=d,e.z=f)}}if(e.act&&!e.hit&&e.left<=e.duration*.49)if(e.hit=!0,e.victim)lp(n,e,t,Bt(n).find(c=>c.name===e.victim)),e.victim="";else if(e.act.startsWith("attack")){if(e.k===1){let c=e.combo===2||e.blade?.rune==="Frost"&&e.blade.dur>0,u=(2+(e.smith?1:0)+(e.combo===2?1:0))*(e.secret===2?2:1)+Math.floor(_n(e,"MAG")/4)+(e.blade?.dur?1+Math.floor(e.blade.tier/2):0)+(e.riposte>n.time?4:0);e.shot={x:e.x,z:e.z,dx:Math.sin(e.yaw)*19,dz:Math.cos(e.yaw)*19,until:n.time+.63,power:Cs(n,e),damage:u,freeze:c},e.blade?.dur&&e.blade.dur--,e.riposte=0;return}Vh(n,e,t),Zh(n,e,t),e.k===3&&e.combo===2&&(e.px=e.x,e.pz=e.z,e.pulse=n.time+.8),e.blade?.dur&&e.blade.dur--;for(let c of n.foes)if(!c.dead&&H(e,c)<(e.k===3&&e.combo===2?3.8:3.05)&&(e.k===3&&e.combo===2||Math.cos(oi(e,c)-e.yaw)>.03)){let u=((e.k===2||e.k===3?2:1)+(e.smith?1:0)+(e.combo===2?1:0))*(e.secret===2?2:1)+(e.riposte>n.time?4:0)+(e.talents?.hunter?1:0)+(e.oil>n.time?2:0);if(e.blade?.dur&&(u+=1+Math.floor(e.blade.tier/2)),u+=Math.floor(_n(e,"STR")/4)+Math.min(3,Math.floor((e.blade?.echo||0)/5)),e.blade?.cursed&&e.blade.dur&&e.zone==="abyss"&&(u+=2),Object.values(n.players).some(h=>h.banner?.until>n.time&&H(h.banner,e)<5)&&u++,e.blade?.dur){let h=Co(e);u=h<0?1:u+h,e.blade.rune==="Leech"&&(e.hp=Math.min(Lt(e),e.hp+1)),e.blade.rune==="Frost"&&(c.slow=n.time+4)}if(c.crit=Math.random()<Math.min(.4,(_n(e,"AGI")+_n(e,"DEX"))*.008),c.crit&&(u*=2),c.stun>n.time?u*=2:c.kind==="Sentinel"&&(u=Math.max(1,u-1)),c.poise=Math.max(0,(c.poise??(c.max>3?8:3))-(e.combo===2?5:e.k===3?3:1)-Math.floor(_n(e,"STR")/5)),hl(n,e,c,u),c.poise===0||e.riposte>n.time){let h=e.k===2?16:8;c.vx=Math.sin(oi(e,c))*h,c.vz=Math.cos(oi(e,c))*h,c.wind=0,c.cd=1.1,c.stun=n.time+2}}e.riposte=0}else e.act!=="social"&&e.act!=="roll"&&e.act!=="parry"&&(v1(n,e,t,e.q),delete e.q)}function uf(n,e,t){if(Lo(n),n.market??=[],n.time+=t,_p(n,t),np(n),n.stage>=2&&n.time>=(n.orderAt||0)){n.orderAt=n.time+35;let s=n.market.find(r=>tl(n,ws(n,r.owner))&&r.item&&r.item.dur>=40&&n.cash.Elders>=r.price+24);s&&(n.cash.Elders-=s.price,s.till=s.price,Yn(n,"Watch bought "+s.item.name+" for "+s.price),s.item=null)}Xg(n,t),n.stock=n.stock.map((s,r)=>s>0&&s<=t&&Object.values(n.players).some(o=>H(o,_1(rn[r]))<1.2)?.5:Math.max(0,s-t));for(let[s,r]of Object.entries(n.players)){let o=e[s]||{};b1(n,r,s,o,t),o.action=""}hp(n,t),o0(n,t,Yn);let i=n.cash;n.clock-=t,n.phase&&n.clock<=0&&(n.phase===1?(i.Smith-=9,i.Guild+=9,n.phase=2,n.clock=10,Yn(n,"Smith bought guild supplies for 9.")):n.phase===2?(i.Elders-=12,i.Hero+=12,n.phase=3,n.clock=2,Yn(n,"Elders released 12 for patrol.")):n.phase===3?(i.Hero-=12,i.Smith+=12,n.phase=4,n.clock=5,Yn(n,"Hero bought a blade for 12.")):(i.Guild-=3,i.Smith-=3,i.Elders+=6,n.phase=0,n.openAt=n.time+9,Yn(n,"Guild and smith returned 6 in duties.")));for(let[s,r]of n.foes.entries()){if(r.kind??=["Cinder","Briar","Sentinel"][s%3],s===6&&(r.kind=n.invasion?"Ash sovereign":"Bell guardian"),r.flash=Math.max(0,(r.flash||0)-t),r.poise??=r.max>3?8:3,r.stun&&n.time>=r.stun&&(r.poise=r.max>3?8:3,r.stun=0),r.dead&&r.summon)continue;if(r.dead){r.orb=null,r.dead=Math.max(0,r.dead-t),r.dead||(r.poise=r.max>3?8:3,r.enraged=!1,r.hp=r.max,r.x=r.ox,r.z=r.oz);continue}if((r.vx||r.vz)&&Fh(r,t,!1),r.stun>n.time)continue;if(r.cd-=t,r.orb){let c=r.orb;if(c.x+=c.dx*t,c.z+=c.dz*t,c.end<n.time||!It(c.x,c.z)){r.orb=null;continue}if(!Object.values(n.players).some(u=>H(c,u)<.85))continue;r.wind=.001}if(r.wind>0){if(r.wind-=t,r.wind<=0){if(r.cast&&!r.orb){r.cast=!1,r.orb={x:r.x,z:r.z,dx:Math.sin(r.yaw)*7,dz:Math.cos(r.yaw)*7,end:n.time+1.4};continue}let c=r.orb||r,u=r.orb?.95:r.radius;r.orb=null,r.cd=r.enraged?.25:r.max>3?1.1:1.55;for(let h of Object.values(n.players)){if(h.riding||on(h)>=0||h.duel||H(h,{x:6,z:8})<3||H(c,h)>u||h.y>st(h.x,h.z)+1||h.inv>0)continue;if(h.act==="parry"&&h.left>.24-Math.min(.14,_n(h,"DEX")*.004)-(h.hidden.Composure?.015:0)){h.guards=(h.guards||0)+1,r.poise=0,r.stun=n.time+2,h.diplomat>n.time&&(h.mana+=18),xr(n,h),r.cd=2,r.flash=.21,r.damage=0,qn(n,h,"Perfect guard \u2022 Strike now for +4 damage");continue}if(rp(n,h)){h.inv=.6,qn(n,h,"Shielded by a Vanguard");continue}let d=r.max>3||r.kind==="Sentinel"?2:1;h.hidden.Indomitable&&h.hp<=Lt(h)/4&&(d=1),h.armor?.dur&&(h.armor.dur--,h.armor.dur%3===0&&d--),h.blade?.dur&&h.blade.rune==="Ward"&&!(h.ward>n.time)&&(d=0,h.ward=n.time+12),h.hp-=d,h.inv=1,h.vx=Math.sin(r.yaw)*7,h.vz=Math.cos(r.yaw)*7,h.hp<=0&&(h.falls=(h.falls||0)+1,h.x=0,h.z=16,h.hp=Lt(h),h.inv=3,qn(n,h,"The watch rescued you \u2022 Bag intact"))}}continue}let o=Object.values(n.players).filter(c=>!c.riding&&on(c)<0&&!c.duel&&H(c,{x:6,z:8})>=3&&Math.hypot(r.ox-c.x,r.oz-c.z)<8).sort((c,u)=>H(c,r)-H(u,r))[0],a=o||{x:r.ox,z:r.oz};r.yaw=oi(r,a);let l=(r.kind==="Briar"?3.35:r.kind==="Sentinel"?1.3:2)*(r.slow>n.time?.3:1);if(o&&r.kind==="Cinder"&&H(r,o)>2.6&&H(r,o)<7&&r.cd<=0){r.cast=!0,r.wind=.65,r.radius=1;continue}if(H(r,a)>(o?r.kind==="Cinder"?3:1.35:.15)){let c=r.x+Math.sin(r.yaw)*t*l,u=r.z+Math.cos(r.yaw)*t*l;It(c,u)&&(r.x=c,r.z=u)}else o&&r.cd<=0&&(r.cast=!1,r.radius=r.enraged?4:r.max>3||r.kind==="Cinder"?3.4:2.15,r.wind=r.enraged?.55:r.max>3||r.kind==="Sentinel"?.9:.68)}}var _1,oi,E0,qn,df=Ge(()=>{le();lh();yr();nl();mr();Ho();ko();Pt();Is();Li();Ld();Pt();Pt();_1=([n,e])=>({x:n,z:e}),oi=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),E0=["Human","Elf","Beastman","Dwarf"];qn=(n,e,t)=>{e.msg=t,e.until=n.time+3.6}});function R0(n,e,t,i,s,r,o){let d=Ct.map(([m,p,M,b],y)=>{let w=t(n),E=t(w,m,st(m,p),p);E.scale.setScalar(M);let I=[2254969,12470064,7558274][b];for(let C=-6;C<=6;C++)e(E,C%2?11892552:11430979,C*.5,.015,0,.49,.06,5);e(E,15979424,0,.065,.43,2.66,.022,2.92),e(E,I,0,.081,.43,2.5,.02,2.74);for(let C of[-1,1]){e(E,16760409,C*1.09,.096,.43,.035,.012,2.6),e(E,15979424,C*3.1,1.42,0,.26,2.84,5.02),e(E,5452838,C*3.1,2.88,0,.3,.18,5);for(let v of[-2.3,0,2.3])e(E,5452838,C*3,1.45,v,.19,2.9,.22);for(let v of[-1.36,-.45,.46,1.37])if(e(E,5452838,C*2.61,.47,v,.78,.93,.84),e(E,9982768,C*2.61,.97,v,.85,.12,.87),C===1&&v>0)e(E,15979424,2.61,1.1,v,.74,.23,.82),e(E,I,2.61,1.23,v,.78,.07,.84);else for(let S=-1;S<=1;S++)e(E,[5405801,9975859,14259766][S+1],C*2.61,1.19,v+S*.22,.35,.38,.15)}e(E,13933673,0,1.55,-2.43,6.4,3.1,.22);for(let C of[-2.9,-1.45,1.45,2.9])e(E,5452838,C,1.55,-2.27,.15,3.1,.21);for(let C of[-1,1]){e(E,5452838,C*2.15,1.94,-2.24,1.04,1.36,.1);for(let v of[-1,1])e(E,16760409,C*2.15+v*.22,1.94,-2.16,.33,1.14,.065)}e(E,5452838,0,3.06,-2.28,6.5,.15,.3),e(E,I,0,1.94,-2.22,1.64,2.13,.13),e(E,16760409,0,2.16,-2.13,.62,.62,.05,s,.785),e(E,I,0,2.16,-2.09,.36,.36,.05,s,.785);for(let C of[-1,1])e(E,5452838,C*.99,.48,-1.35,.24,.95,.8);if(e(E,9982768,0,.98,-1.35,2.52,.17,1),y===1||y===8){e(E,3686480,0,1.13,-1.4,2.22,.2,.82);for(let C=-4;C<=4;C++)e(E,C%2?16013080:16758292,C*.19,1.33,-1.39,.16,.23+.12*Math.cos(C*3),.21,o)}else{e(E,6103332,0,1.11,-1.35,1.37,.1,.78);for(let C of[-1,1]){e(E,16772532,C*.31,1.18,-1.35,.61,.065,.7,s,C*.11);for(let v=0;v<4;v++)e(E,5452838,C*.31,1.222,-1.61+v*.135,.39,.015,.024)}e(E,16760409,.98,1.24,-1.4,.11,.32,.11,r)}return i(w),w}),f=t(n),x=[];for(let m=-4;m<=4;m++)e(f,m%2?9982768:5452838,m*.26,.86,0,.25,.19,1.25);for(let m of[-1,1]){e(f,5452838,m*1.06,1.09,0,.14,.51,1.25);for(let p of[-1,1]){let M=t(f,p*.77,.45,m*.68);x.push(M);let b=e(M,3686480,0,0,0,.46,.15,.46,r);b.rotation.x=Math.PI/2;for(let y=0;y<4;y++)e(M,9982768,0,0,m*.085,.78,.067,.066,s,y*.785);e(M,16760409,0,0,m*.13,.15,.15,.11,o)}e(f,16760409,0,.78,m*.64,1.45,.048,.04)}e(f,3044212,.57,1.34,0,.57,.75,.65,o),e(f,15117175,.57,1.79,0,.35,.36,.35,o),e(f,10240549,.57,2.04,0,.48,.13,.48,r),e(f,7488298,.57,2.17,0,.35,.27,.35,r);for(let m of[-1,1])e(f,3417893,.872,1.83,m*.12,.042,.046,.046,o);let g=new Yi(16757851,0,6);return n.add(g),(m,p,M)=>{let b=p?on(p):-1;if(g.intensity=b<0?0:10,b>=0&&g.position.set(Ct[b][0],st(p.x,p.z)+2.56,Ct[b][1]),M.forEach((y,w)=>{let[E,I,C]=Ct[w],v=w===b||p&&Math.abs(E-p.x)<1.38*C&&p.z>I&&p.z<I+3.43*C;y.visible=!v,d[w].visible=!!v}),f.visible=!!m.cart,m.cart){let y=m.cart;f.position.set(y.x,0,y.z),f.rotation.y=y.dir<0?Math.PI:0;for(let w of x)w.rotation.z=-y.turn*y.dir}}}var C0=Ge(()=>{le();es();Pt();lh()});function j(n,e,t,i,s,r,o,a,l=An,c=0){let u=new $e(l,S1[e]??=new Vt({color:e,flatShading:!0}));return n.add(u),u.scale.set(r,o,a),u.position.set(t,i,s),u.rotation.z=c,u.castShadow=u.receiveShadow=!0,u}function yo(n){n.updateMatrixWorld();let e=[];n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld);let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new pt(r,3)),e.push(s)});let t=new $e(hh(e),new Vt({vertexColors:!0,flatShading:!0}));t.castShadow=t.receiveShadow=!0,n.clear(),n.add(t)}function P0(n){let e=Ut(n);n.background=new Se(16441042),n.fog=new ha(16769989,.0185);let t=new $e(new eo(170,48,32),new Mn({uniforms:{night:{value:0}},side:nn,depthWrite:!1,vertexShader:"varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float night; varying vec3 pos;
 void main(){vec3 v=normalize(pos);float h=max(v.y,0.);float s=max(0.,dot(v,normalize(vec3(-.5,.32,-1.))));
 vec3 c=mix(vec3(1.,.73,.48),vec3(.12,.52,.91),smoothstep(.0,.58,h));
 c+=vec3(1.,.71,.31)*(pow(s,18.)*.65+pow(s,550.)+smoothstep(.998,.999,s)*3.);
 vec2 grid=floor(v.xy*380.+v.z*70.);
 float stars=step(.998,fract(sin(dot(grid,vec2(97.3,237.1)))*43758.545))*smoothstep(.1,.4,h);
 c=mix(c,mix(vec3(.098,.128,.225),vec3(.008,.012,.06),h)+vec3(stars)+vec3(.85,.92,1.)*smoothstep(.997,.998,s),night);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),i=new Ea(16775405,11778031,1.48);n.add(t,i);let s=new $s(16768929,2.36);s.position.set(-26,37,-18),n.add(s),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-43,right:43,top:43,bottom:-43,far:125}),s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.035,s.shadow.bias=-12e-5;let r=(U,P,F,ee,Q,ne)=>j(e,U,P,F,ee,1,1,1,new _s(Q,ne,Math.ceil(Q),Math.ceil(ne*2)).rotateX(-Math.PI/2));r(8431444,0,-.01,0,71,71),j(e,3185831,0,-1,0,200,.4,200);for(let U=0;U<80;U++){let P=U*2.4,F=56+At()*35,ee=13+At()*30,Q=Math.sin(P)*F,ne=Math.cos(P)*F;j(e,5469321,Q,-3,ne,18,ee*2,18,Fn),j(e,16774367,Q,ee*.72-3,ne,5.1,ee*.564,5.1,Fn),U%2===0&&j(e,16774890,Q,24+At()*15,ne,6+At()*10,1.8,5,wn)}for(let U=0;U<4;U++)for(let P=-34;P<=34;P+=2){let F=Ut(e);F.rotation.y=U*Math.PI/2,j(F,7766890,P,-.66,35.2,1.78,.7+At(),1.24,wn)}for(let[U,P,F,ee]of[[0,0,4,69],[0,0,59,4],[0,15,47,2.6],[-18,6,2.6,20],[19,8,2.6,20],[0,-4,22,6]]){r(12885353,U,.009+At()*.004,P,F,ee);for(let Q=0;Q<F*ee*.34;Q++)j(e,At()<.5?12095333:14267778,U+(At()-.5)*F,.018,P+(At()-.5)*ee,.18+At()*.45,.016,.1+At()*.25,wt).rotation.y=At()*3}function o(U,P,F,ee){j(e,12167067,U,F/2,P,ee,F,ee,wt);for(let Q of[1,F-1,F])j(e,lr,U,Q,P,ee*1.09,.45,ee*1.09,wt);j(e,ff,U,F+2.8,P,ee*1.38,6,ee*1.38,Fn),j(e,gn,U,F+5.9,P,.2,.4,.2,wn),j(e,nt,U,F+6.58,P,.061,1.6,.061),j(e,13059126,U+.78,F+6.9,P,1.53,.73,.09);for(let Q=0;Q<8;Q++){let ne=Ut(e,U,0,P);ne.rotation.y=Q*.785,j(ne,2893105,0,F-2.5,ee*.97,.34,1.36,.14)}}o(-6,-18,10,2),o(6,-18,10,2),o(0,-22,15,3.1),o(28,-25,11,2),j(e,13350813,0,3.7,-19,10,7.4,6.8),j(e,3746610,0,2.5,-15.49,4.6,5,.3);for(let U=-4;U<=4;U++)j(e,lr,U*1.1,7.85,-15.96,.68,1,.75),j(e,nt,U*.47,3.97,-15.25,.12,2,.14);for(let U of[-1,1])j(e,9842234,U*3.3,4.8,-15.41,1.34,4.6,.18),j(e,gn,U*3.3,4.82,-15.28,.65,.65,.09,An,.785);let a=[];for(let[U,P,F,ee]of Ct){let Q=Ut(n);a.push(Q);let ne=Ut(Q,U,st(U,P),P);ne.scale.setScalar(F);let De=[3360866,10896170,3893088][ee];j(ne,is,0,2.5,0,6.4,5,4.9),j(ne,lr,0,.4,0,6.7,.8,5.1),j(ne,is,0,5,0,4.48,4.48,4.84,An,.785);for(let Ne of[.8,2.96,5])j(ne,nt,0,Ne,0,6.74,.21,5.18);for(let Ne of[-1,1]){for(let R of[1.12,3.15])j(ne,nt,Ne*R,2.52,2.49,.23,5.19,.2);for(let R of[1.83,3.91]){j(ne,nt,2.14*Ne,R,2.58,1.28,1.61,.28);for(let at of[-1,1])for(let Be of[-1,1])j(ne,gn,2.14*Ne+at*.256,R+Be*.32,2.74,.39,.52,.08);j(ne,nt,2.14*Ne,R-.79,2.79,1.63,.18,.52)}for(let R=0;R<7;R++)j(ne,De,Ne*(.25+.527*R),8.11-R*.51,0,.91,.23,6.1,An,-Ne*.77);j(ne,nt,Ne*1.89,6.37,3,5.45,.29,.28,An,-Ne*.77),j(ne,nt,Ne*2.17,5.8,2.47,2.3,.2,.2,An,-Ne*.69),j(ne,nt,Ne*3.22,2.62,0,.17,6.94,.21).rotation.x=.74*Ne}j(ne,lr,2.27,6,-1,.78,3.8,.86),j(ne,nt,2.27,7.91,-1,.99,.3,1.08),j(ne,nt,0,1.29,2.58,1.85,2.58,.18);for(let Ne=-2;Ne<=2;Ne++)j(ne,8474681,Ne*.31,1.26,2.7,.285,2.5,.15);j(ne,gn,.51,1.21,2.82,.11,.11,.11,wn),j(ne,De,0,5.9,2.55,1.35,2,.16),j(ne,gn,0,5.92,2.66,.69,.69,.1,An,.785);for(let Ne=-4;Ne<=4;Ne++)j(ne,Ne%2?is:De,Ne*.37,2.87,3.22,.37,.17,1.65).rotation.x=.32;yo(Q)}let l=R0(n,j,Ut,yo,An,wt,wn);for(let U of[-15,-5,5,15])for(let P of[-2.6,17])j(e,nt,U,1.8,P,.15,3.6,.15),j(e,nt,U+.38,3.42,P,1.1,.13,.13),j(e,gn,U+.73,2.96,P,.36,.65,.36),j(e,nt,U+.73,3.29,P,.34,.36,.34,Fn),j(e,U<0?1533562:11351347,U,2.2,P,.7,1.6,.17),j(e,gn,U,2.23,P+.117,.39,.39,.05,An,.785);for(let[U,P,F,ee]of Ro)if(j(e,nt,U,F*1.6,P,.26*F,3.2*F,.26*F,wt),ee%3)for(let Q=0;Q<3;Q++)j(e,[1527883,2320471,4097624][Q],U,(2.7+Q*1.38)*F,P,(2-.27*Q)*F,3.5*F,(2-.27*Q)*F,Fn);else for(let Q=0;Q<5;Q++)j(e,[13789993,16755507,15173937,15031336,15770422][Q],U+Math.cos(Q*4)*F,3.45*F+Q*.42,P+Math.sin(Q*4)*F,1.67*F,1.65*F,1.7*F,wn);for(let U=0;U<4100;U++){let P=At()*70-35,F=At()*70-35;if(!(!It(P,F,.01)||Math.abs(P)<2||Math.abs(F)<2||Math.abs(F-15)<1.3||Math.abs(P+18)<1.3||Math.abs(P-19)<1.3||F<0&&F>-7&&Math.abs(P)<11)){U%6===0&&j(e,U%12?16764230:16775141,P,.29,F,.105,.105,.105,wn);for(let ee of[-1,1])j(e,U%2?10468940:5803844,P,.12,F,.071,.21+At()*.37,.066,Fn,ee*.38)}}for(let U of[-16,16])for(let P of[6,21]){for(let F=-2;F<=2;F++)j(e,nt,U+F*1.5,.62,P,.16,1.24,.16);for(let F of[.4,.92])j(e,10051644,U,F,P,6.4,.15,.11)}j(e,lr,-24,.48,16,1.42,.95,1.42,wt),j(e,3996415,-24,.97,16,1.19,.08,1.19,wt);for(let U of[-1,1])j(e,nt,1.5*U,2.38,-32,.34,4.76,.34);j(e,nt,0,4.4,-32,4.5,.35,.42),j(e,13865531,0,3.33,-32,1.17,1.93,1.17,Fn),j(e,is,-19,3,22,2,6,2,wt),j(e,10437170,-19,7,22,2.56,3,2.56,Fn);let c=Ut(n,-19,5.5,24.6);for(let U=0;U<4;U++){let P=Ut(c);P.rotation.z=U*Math.PI/2,j(P,nt,0,2.45,0,.19,4.9,.2),j(P,is,.56,3.13,0,1,3.3,.096)}for(let U of[-2.6,17])for(let P=-8;P<=8;P++){let F=P*.58,ee=3.55+.034*F*F;j(e,nt,F,ee,U,.63,.04,.04,An,F*.068),P%2&&j(e,P%3?12207153:16366160,F,ee-.29,U,.23,.55,.048,Fn,Math.PI)}for(let U of[4.6,7.4])j(e,nt,U,1.36,8,.14,2.72,.14);for(let U=-4;U<=4;U++)j(e,U%2?7421060:is,6+U*.38,2.72,8,.38,.19,2.04).rotation.x=.18;j(e,nt,6,.47,8,3,.94,1);for(let U of[-1,1])j(e,13164269,6,1.62,8,.14,1.5,.13,An,U*.77),j(e,gn,6+U*.39,1.24,8,.46,.1,.14,An,U*.77);yo(e);let u=e.children[0].geometry.attributes.position;for(let U=0;U<u.count;U++)u.getY(U)>-.65&&u.setY(U,u.getY(U)+st(u.getX(U),u.getZ(U)));let h=j(n,2725794,-29,-.08,-4,1.98,.055,7.42,wt);for(let U=0;U<12;U++)j(n,U%2?9724746:8672828,-31.64+U*.48,.025,0,.45,.09,2.7);for(let U of[-1,1]){j(n,nt,-29,.6,U*1.27,5.8,.09,.09);for(let P of[-1,0,1])j(n,nt,-29+P*2.6,.33,U*1.27,.13,.75,.13)}for(let U=0;U<10;U++){let P=-9.2-U*.4;j(n,U%2?9672333:10790298,0,st(0,P)-.04,P,3.5,.29,.41)}let d=Ut(n);j(d,2629173,116,-.55,0,33,1,33);for(let U=0;U<48;U++){let P=U*Math.PI/24;j(d,4531769,116+Math.sin(P)*22,0,Math.cos(P)*22,4,6+9*At(),4,Fn),j(d,12205862,101+At()*30,-.015,15-At()*30,.07,.03,1+At()*3)}for(let U of[109,123])for(let P of[-7,7])j(d,12281855,U,1,P,.65,1.6,.65,new bn);for(let[U,P,F]of[[116,-10,15190160],[106,0,7511509],[126,0,16734755],[116,12,4849616]])j(d,4797513,U,.5,P,1.5,1,1.5,wt),j(d,F,U,2,P,1,1,1,new Gi(.87,.12,7,28));yo(d);let f=Ut(n);j(f,3486533,196,-.55,0,30,1,30);for(let U=0;U<32;U++){let P=U*Math.PI/16,F=U<16?4974578:16278856;j(f,5526120,196+15*Math.cos(P),1,15*Math.sin(P),1,4+U%4,1,wt),j(f,F,196+5*Math.cos(P),.04,5*Math.sin(P),.48,.06,.48,wt)}for(let U of[-1,1])for(let P=-2;P<=2;P++)j(f,U>0?5359841:14701381,196+P*2,.03,U*10,1.85,.05,3);yo(f);let x=j(n,16762219,196,.12,0,5,5,1,new yi(.95,1,64));x.rotation.x=-Math.PI/2;let g=new Dt({color:16759626}),m=new ys(new eo(.13,6,5),g,8),p=0;for(let U of[-15,-5,5,15])for(let P of[-2.6,17])m.setMatrixAt(p++,new Ve().makeScale(2,2.6,2).setPosition(U+.73,2.96,P));n.add(m);let M=new St,b=[];for(let U=0;U<420;U++)b.push(At()*66-33,At()*4+.1,At()*66-33);M.setAttribute("position",new ct(b,3));let y=new Hi(M,new xi({color:16771716,size:.068,transparent:!0,depthWrite:!1}));n.add(y);let w=new Se(7837183),E=new Se(16768929),I=new Se(16769989),C=new Se(3753582),v=new Yi(16748081,0,15);n.add(v),v.position.set(0,4,3);let S=rn.map(([U,P])=>{let F=Ut(n,U,st(U,P),P);j(F,4280938,0,.2,0,.91,.55,.75,wn);for(let ee of[-1,0,1])j(F,1957354,ee*.37,.85,0,.26,ee?.95:1.52,.26,new bn,-ee*.48).material.emissive.setHex(32668);return F}),D=[-5,5,0].map((U,P)=>{let F=Ut(n,U,0,P===2?2.8:4.6);if(P===2)j(F,lr,0,.4,0,1,.8,1,wt),j(F,gn,0,1.9,0,.29,3,.29,wt),j(F,3407854,0,3.8,0,.62,.91,.62,new bn),j(F,16772517,0,17,0,.075,26,.075,wt);else{for(let ee of[-1,1])j(F,nt,ee*1.3,1.27,0,.14,2.54,.14);for(let ee=-3;ee<=3;ee++)j(F,ee%2?is:P?12138027:2588289,ee*.47,2.6,0,.47,.21,2.4).rotation.x=.21;j(F,nt,0,.55,0,2.84,1.1,1);for(let ee=-3;ee<=3;ee++)j(F,P?gn:13060888,ee*.37,1.22,0,.2,.22,.23,wn)}return F}),B=[],X=[];function K(U){let P=Ut(n,U.x,0,U.z),F=[11952163,3827061,6637448][U.type];j(P,nt,0,.55,0,2.8,1.1,1.2);for(let Q of[-1,1])j(P,nt,Q*1.29,1.34,0,.13,2.7,.13),j(P,gn,Q*1.27,2.14,.35,.19,.27,.19,wt);for(let Q=-4;Q<=4;Q++)j(P,Q%2?F:is,Q*.36,2.61,0,.36,.12,2.3).rotation.x=.26,j(P,Q%2?F:is,Q*.36,2.18,1.07,.36,.32,.12);j(P,F,0,.6,.63,1.03,.87,.06),j(P,gn,0,.59,.69,.4,.4,.07,An,.785),yo(P);let ee=[];for(let Q=0;Q<4;Q++){let ne=Ut(n,U.x+(Q-1.5)*.51,1.24,U.z);j(ne,[15243807,1825466,13011194][U.type],0,0,0,.17,.22,.17,wn),j(ne,nt,0,.22,0,.08,.13,.08,wt),ee.push(ne)}if(U.ownerPlot){for(let ne of ee)ne.visible=!1;let Q=Ut(n,U.x,1.21,U.z);j(Q,14871807,0,.25,0,.12,1,.07),j(Q,gn,0,-.15,0,.42,.1,.12),Q.rotation.z=-1.15,X.push({stall:P,blade:Q,dye:U.type})}else B.push(ee)}let J=Ut(n),Y=Ut(n),re=Ut(n);for(let U of[-14,-10,-6])for(let P of[17,20]){j(J,nt,U,1.2,P,.17,2.4,.17,wt),j(J,5279800,U,2.68,P,1.55,1.47,1.48,wn);for(let F=0;F<9;F++)j(J,13649952,U+Math.sin(F*2.4)*1.28,2.31+At()*.87,P+Math.cos(F*2.4)*1.28,.17,.18,.17,wn)}for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21])j(Y,nt,2.48*U,1.1,P,.125,2.2,.125,wt),j(Y,gn,2.48*U,2.3,P,.32,.58,.32,wt).material.emissive.setHex(13850637),j(Y,ff,2.48*U,2.81,P,.46,.56,.46,Fn);j(re,lr,22,3.6,15,1.88,7.2,1.88,wt),j(re,nt,22,7.18,15,2.3,.65,2.3,wt);for(let U=0;U<8;U++)j(re,nt,22+1.84*Math.sin(U*.785),8.55,15+1.84*Math.cos(U*.785),.19,2.5,.19);j(re,ff,22,11.4,15,2.95,3.5,2.95,Fn),j(re,gn,22,8.45,15,.53,1.4,.53,wt),re.position.set(3,0,1),D.push(J,Y,re);let q=new ys(new _s(4,4).rotateX(-Math.PI/2),new Mn({uniforms:{amount:{value:0}},transparent:!0,depthWrite:!1,blending:Zi,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord; uniform float amount; void main(){float a=max(0.,1.-2.*length(coord-.5));gl_FragColor=vec4(1.,.49,.12,a*a*amount);}"}),12),fe=0;for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21])q.setMatrixAt(fe++,new Ve().makeTranslation(2.48*U,.058,P));n.add(q);let ye=[],Ee=document.createElement("canvas");Ee.width=Ee.height=96;let qe=Ee.getContext("2d"),ot=qe.createRadialGradient(48,48,1,48,48,48);ot.addColorStop(0,"#ffe998"),ot.addColorStop(.24,"#ffb03266"),ot.addColorStop(1,"#ff762000"),qe.fillStyle=ot,qe.fillRect(0,0,96,96);let mt=new Kr({map:new ya(Ee),depthWrite:!1,transparent:!0,blending:Zi});for(let U of[-1,1])for(let P of[-11,-7,6,10,14,21]){let F=new da(mt);F.scale.setScalar(2.55),F.position.set(2.48*U,2.3,P),Y.add(F),ye.push(F)}return(U,P,F)=>{l(U,F,a);for(let[ne,De]of(U.shops||[]).entries())B[ne]||K(De),B[ne].forEach((Ne,R)=>Ne.visible=R<De.stock);for(let[ne,De]of(U.stores||[]).entries()){X[ne]||K({...De,type:De.dye,ownerPlot:!0});let Ne=X[ne];if(Ne.blade.visible=U.market.some(R=>R.owner===De.owner&&R.item),Ne.blade.position.y=1.54+Math.sin(U.time*2)*.08,Ne.dye!==De.dye){let R=Ne.stall.children[0].geometry,at=R.attributes.color,Be=[11952163,3827061,6637448].map(Pe=>new Se(Pe));for(let Pe=0;Pe<at.count;Pe++)if(Math.abs(at.getX(Pe)-Be[Ne.dye].r)<1e-4){let ve=Be[De.dye];at.setXYZ(Pe,ve.r,ve.g,ve.b)}at.needsUpdate=!0,Ne.dye=De.dye}}h.position.y=-.08+.02*Math.sin(U.time*1.7),x.scale.setScalar(5-(U.war?.round||0));let ee=(U.time/9+8)%24,Q=Qi.smoothstep(Math.abs(ee-12),5,8);U.era==="Eclipse"&&(Q=Math.max(.68,Q)),t.material.uniforms.night.value=Q,s.color.copy(E).lerp(w,Q),s.intensity=2.36-Q*1.34,i.intensity=1.48-Q*.79,i.color.setHex(16775405).lerp(w,Q*.66),n.fog.color.copy(I).lerp(C,Q),q.visible=U.stage>=5,q.material.uniforms.amount.value=Q*.7,mt.opacity=Q*.82,v.intensity=Q*43,m.visible=Q>.18,y.material.opacity=.24+Q*.76,y.position.set(Math.sin(U.time*.43),Math.cos(U.time*.82)*.37,Math.sin(U.time*.22)),c.rotation.z+=P*.37,S.forEach((ne,De)=>ne.visible=U.stock[De]<=0),D.forEach((ne,De)=>ne.visible=U.stage>De)}}function pf(n,e,t){let i=Ut(n);if(e&&i.scale.setScalar(1.7),j(i,e?3285824:[9776914,2443571,4937060][t%3],0,0,0,.84,.96,.74,wn),!e&&t%3===1){j(i,3561274,0,-.18,-.5,.78,.64,1.1,wn);for(let s of[-.35,.35])for(let r of[-.83,0])j(i,2309168,s,-.57,r,.19,.75,.19)}if(!e&&t%3===2)for(let s of[-.83,.83])j(i,4674401,s,-.14,0,.65,1.48,.86);for(let s of[-1,1])j(i,12278015,s*.56,.73,0,.24,.94,.26,Fn,-s*.45),j(i,16746298,s*.26,.13,.68,.32,.135,.13,An,s*.3).material.emissive.setHex(16734464),j(i,6631834,s*.91,0,0,.27,.57,.32,new bn,-s*.23);return i}var Ut,I0,At,An,Fn,wn,wt,S1,nt,ff,lr,gn,is,L0=Ge(()=>{le();Pt();C0();es();uh();df();Ut=(n,e=0,t=0,i=0)=>{let s=new fn;return n.add(s),s.position.set(e,t,i),s},I0=73,At=()=>(I0=I0*16807%2147483647)/2147483647,An=new Un,Fn=new Vi(1,1,9),wn=new ii,wt=new Jr(1,1,1,12),S1={};nt=5255980,ff=3426659,lr=8815499,gn=16761431,is=15977363});var D1=nx(()=>{le();Kf();Jf();mr();bp();ko();Pt();Tp();Ap();Cp();Is();Bg();Gg();Li();lh();Pt();Ho();yr();e0();s0();Ld();l0();f0();es();_0();b0();T0();df();L0();var T1=He,ie=n=>document.getElementById(n),Kt=new ua,kt=new Ht(53,1,.08,260),Ci=new sh({antialias:!0,powerPreference:"high-performance"});document.body.prepend(Ci.domElement);Ci.shadowMap.enabled=!matchMedia("(pointer:coarse)").matches;Ci.shadowMap.type=oc;window.onresize=()=>{kt.aspect=innerWidth/innerHeight,kt.updateProjectionMatrix(),Ci.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1:1.35)),Ci.setSize(innerWidth,innerHeight)};onresize();var E1=P0(Kt),A1=kg(Kt),bf="alderfall-age2",vo=JSON.parse(localStorage.getItem(bf)||"null"),li=vo?.players.You.k??2,V=A0(),tt="You",kn=!1,Nt=!1,ai,jt={},yt="",hn=0,Mo=.31,bo=5.6,Ga=!1,gf=0,ss=!1,D0=[],U0=0,N0=0,F0=6,xf=[],Ri=new Map,hr,O0=[],yh=[],On=0,k0=0,yf=0,mf=0,_o=0,_h=V.foes.map((n,e)=>pf(Kt,n.max>3,e)),Va=_h.map(()=>{let n=new $e(new yi(.91,1,54),new Dt({color:16731953,side:sn,transparent:!0,opacity:.85,depthWrite:!1}));return n.rotation.x=-Math.PI/2,Kt.add(n),n}),w1={social:"Interact",recoil:"Hit_A",attack0:"1H_Melee_Attack_Slice_Diagonal",attack1:"1H_Melee_Attack_Slice_Horizontal",attack2:"1H_Melee_Attack_Chop",roll:"Dodge_Forward",mine:"1H_Melee_Attack_Chop",hammer:"1H_Melee_Attack_Chop",use:"Interact",walk:"Walking_A",run:"Running_A",idle:"Idle"};function H0(n,e=!1){let t=Ut(Kt),i=v0(xf[n].scene);t.add(i);let s=new Ca(i),r={};for(let[g,m]of Object.entries(w1)){let p=n===1&&g.startsWith("attack")?"Interact":n===3&&g.startsWith("attack")?"1H_Melee_Attack_Chop":m,M=xf[n].animations.find(b=>b.name===p);M&&(r[g]=s.clipAction(M.clone()))}let o,a;i.traverse(g=>{(g.name==="handslotr"||g.name==="handslot_r")&&(o=g),g.isMesh&&(g.castShadow=g.receiveShadow=!0,g.isSkinnedMesh||(g.visible=g.name.endsWith("_Cape")||!e&&g.name==="Knight_Helmet",g.name==="1H_Sword"&&(a=g)))});let l=Qg(i,n,e);a&&(a.material=a.material.clone(),a.visible=!e,a.castShadow=!0);let c=n===2?i0(i):null,u=new $e(new Gi(.94,.046,6,44),new Dt({color:7404282,transparent:!0,opacity:.84}));t.add(u),u.position.set(0,1,.54);let h=new $e(new ii(.32),new Vt({color:12286005,flatShading:!0}));t.add(h),h.position.set(.29,.93,-.41);let d=Ut(o||t);function f(g,m,p,M,b,y,w){let E=new $e(new Un(b,y,w),new Vt({color:g}));E.position.set(m,p,M),d.add(E)}f(7358252,0,.33,0,.066,1.05,.066),f(11586014,0,.8,0,.74,.16,.14),a&&o&&(d.position.copy(a.position),d.quaternion.copy(a.quaternion)),d.visible=!1;let x=new $e(new yi(1.75,1.91,36,1,.12,2.37),new Dt({color:16772777,transparent:!0,side:sn,depthWrite:!1}));return t.add(x),x.position.y=1.07,x.visible=!1,i.scale.set(...[[1,1,1],[1,1.04,1],[1.1,1.11,1.1],[1.16,.82,1.16]][n]),{root:t,run(g,m){i.rotation.x=g.grounded===!1?-.16:g.sneaking?.24:0,i.position.y=g.sneaking?-.19:0,c?.(On,g.moving),u.visible=g.act==="parry"&&g.left>.24,h.visible=!!g.load;let p=g.act||(g.moving===2?"run":g.moving?"walk":"idle"),M=r[p]||r.idle;(M!==this.current||g.left>this.prev+.1)&&(this.current?.fadeOut(.105),M.reset().fadeIn(.085).play(),g.act&&p!=="parry"&&(M.setLoop(Jc,1),M.clampWhenFinished=!0,M.setDuration(g.duration)),this.current=M),this.prev=g.left,s.update(m),l(g,On),a?.material?.emissive&&a.material.emissive.setHex(g.blade?.dur?[2167296,21794,13757,7407817,12014852,15770406][g.blade.tier]:0),d.visible=n!==3&&(p==="mine"||p==="hammer"),a&&(a.visible=!e&&!d.visible&&p!=="use");let b=1-g.left/g.duration;if(x.material.color.setHex([16772777,6680319,16741937,16757300][n]),x.visible=n!==1&&p.startsWith("attack")&&b>.25&&b<.8,x.visible&&(x.rotation.set(Math.PI/2+.33*(g.combo===0?1:-1),0,-b*3.8),x.material.opacity=Math.sin((b-.25)/.55*Math.PI)*.74),n!==1&&g.hit&&!this.didHit&&p!=="roll"&&p!=="use"&&p!=="social"&&p!=="parry"){let y=g.q||{x:g.x+Math.sin(g.yaw)*1.5,z:g.z+Math.cos(g.yaw)*1.5};vh(y.x,y.z,p==="mine"?6684671:16764003,9)}this.didHit=g.hit}}}var R1=new bn(.068);function vh(n,e,t,i){let s=new Dt({color:t});for(let r=0;r<i;r++){let o=new $e(R1,s);Kt.add(o),o.position.set(n,st(n,e)+.88,e),yh.push({m:o,v:new L(Math.random()*5-2.5,Math.random()*4,Math.random()*5-2.5),life:.47})}}function B0(n,e,t,i=!1){let s=Ri.get(n);if(!s){if(s=H0(e.k,i),e.job){let a=[...n].reduce((l,c)=>l*33+c.charCodeAt(0),0)%360;if(s.root.traverse(l=>{l.isMesh&&/body|cape/i.test(l.name)&&(l.material=l.material.clone(),l.material.color.setHSL(a/360,.53,.72))}),e.job==="Merchant"||e.job==="Elder"||e.job==="Chronicler"){let l=new $e(new bn(.085),new Vt({color:16760918,emissive:8208140}));l.position.set(.15,1.06,.29),s.root.add(l)}}Ri.set(n,s),s.root.position.set(e.x,e.y??st(e.x,e.z),e.z)}if(!s.arts&&!e.job){s.arts={};for(let[a,l]of[["shot",9830391],["bolt",8842751],["turret",16756044],["banner",15947303]]){let c=new $e(a==="banner"?new Un(.8,1.5,.09):new bn(a==="bolt"||a==="shot"?.21:.55),new Dt({color:l}));s.arts[a]=c,Kt.add(c)}}for(let[a,l]of Object.entries(s.arts||{})){let c=e[a];l.visible=c?.until>V.time,l.visible&&(l.position.set(c.x,st(c.x,c.z)+1.1,c.z),l.rotation.y=On)}let r=s.root,o=1-Math.exp(-t*22);r.position.lerp(new L(e.x,e.y??st(e.x,e.z),e.z),o),r.rotation.y+=Math.atan2(Math.sin(e.yaw-r.rotation.y),Math.cos(e.yaw-r.rotation.y))*o,C1(s,e),n===tt&&(e.left>(s.prev||0)&&ns(e.act==="roll"?"roll":e.act?.startsWith("attack")?"swing":""),e.hit&&!s.didHit&&["mine","hammer"].includes(e.act)&&ns("mine"),e.moving&&On>=U0&&(ns("step"),U0=On+(e.moving===2?.235:.345)),e.coins!==N0&&ns("trade"),e.hp<F0&&(ns("impact"),_o=.11),N0=e.coins,F0=e.hp),s.run(e,t)}function C1(n,e){n.air&&e.grounded&&(vh(e.x,e.z,14335114,5),ns("step")),n.air=e.grounded===!1}function V0(n){if(li=n,hr&&Kt.remove(hr.root),hr=H0(n),ie("choices").innerHTML=E0.map((e,t)=>'<button class="'+(t===n?"on":"")+'"><i>'+["\u2727","\u263D","\u2662","\u2692"][t]+"</i>"+e+"</button>").join(""),Array.from(ie("choices").children).forEach((e,t)=>e.onclick=()=>V0(t)),ie("trait").innerHTML="<b>"+Pi[li].name+"\u3000\xB7\u3000"+Pi[li].weapon+"</b><br>"+Pi[li].tip,document.body.hasAttribute("data-accounts")){ie("multi").className="gold",ie("enter").className="",ie("enter").before(ie("multi")),ie("multi").textContent="Join shared village\u3000 \u27F6",ie("enter").textContent="Play solo";return}ie("enter").textContent=(vo?.players.You.k===n?"Continue in Alderfall":"Enter Alderfall")+"\u3000 \u27F6"}function G0(n){if(u0(),!(!n&&vo&&vo.players.You.k!==li&&!confirm("Replace your solo save with a new character?")))if(n)Nt=!0,ai=new WebSocket(location.origin.replace(/^http/,"ws")),ai.binaryType="arraybuffer",ai.onopen=()=>ai.send(JSON.stringify({k:li,binary:!0,deltas:!0,profile:document.body.hasAttribute("data-accounts")?void 0:localStorage.getItem("alder-profile")})),ai.onmessage=e=>{let t=typeof e.data=="string"?JSON.parse(e.data):Ph(new Uint8Array(e.data));if(t.personal){let i=V.players[tt];for(let s of D0)delete i[s];D0=Object.keys(t.personal),Object.assign(i,t.personal);return}if(t.audio){$f(t,V,tt,hn);return}if(t.patch){S0(V,t.patch);for(let[i,s]of Object.entries(t.rows||{}))Object.assign(V.players[i],s);return}t.profile?(!localStorage.getItem("alder-profile")||!t.guest)&&localStorage.setItem("alder-profile",t.profile):t.id?tt=t.id:(V=t.world,!kn&&V.players[tt]&&z0())},ai.onclose=e=>{Qa(),ie("multi").disabled=!1,ie("enter").disabled=!1,ie("multi").textContent=(e.reason||"Disconnected")+" \u2022 Try again",kn&&(ie("modal").hidden=!1,ie("modal").innerHTML="<h2>Connection lost</h2><button id=restart>Return to title</button>",ie("restart").onclick=()=>location.reload())};else{if(Nt=!1,vo?.players.You.k===li){V=vo;let e=Math.min(600,Math.max(0,(Date.now()-(V.savedAt||Date.now()))/1e3)),t=V.stage,i=V.players.You;V.players={};for(let s=.05;s<=e;s+=.05)uf(V,{},.05);V.players.You=i,V.stage>t&&(i.msg="While you were away \u2022 "+(V.stage-t)+" projects funded",i.until=V.time+6)}else w0(V,tt,li);z0()}}var Kn="",cr="",W0=0,_f=!1;function Ss(){Kn="",ss=!1,ie("social").hidden=!0,ie("modal").hidden=!0,jt={}}function Sf(){let n=V.players[tt],e=Md(V,n);if(!e)return Tf();jt={},Kn=e.name,W0=On,ss=!Nt,Nt&&ai.readyState===1&&ai.send(JSON.stringify({action:"visit:"+Bt(V).indexOf(e)})),Hg(V,n,e,t=>yt=t,Ss)}function X0(){jt={},ss=!Nt,wp(V,V.players[tt],n=>{n==="forge"||n==="stall"?cr=n:yt=n},Ss)}ie("equipment").onclick=X0;function Tf(){jt={},ss=!Nt,Vg(V,V.players[tt],n=>cr=n,Ss)}ie("prompt").onclick=()=>{ie("prompt").textContent.startsWith("Z")?yt="rift":Sf()};ie("journal").onclick=Tf;var Ef=-100;function z0(){!V.players[tt].originDone&&!V.players[tt].mined&&!V.players[tt].kills&&(Ef=V.time),Lo(V),kn=!0,_f=!!V.players[tt].covenant,gf=V.stage,Kt.remove(hr.root),ie("intro").hidden=!0,ie("hud").hidden=!1,yf=0}function q0(){kn&&!Nt&&(V.savedAt=Date.now(),localStorage.setItem(bf,JSON.stringify(V)))}window.onpagehide=q0;setInterval(q0,2e3);ie("enter").onclick=()=>G0(!1);ie("multi").onclick=()=>Sp(()=>{kn||(ie("multi").disabled=ie("enter").disabled=!0,G0(!0))});function Af(n=!1){jt={},ss=!Nt,ie("modal").hidden=!1,ie("modal").innerHTML="<small>Alderfall\u3000 /\u3000 "+(Nt?"Shared village":"Solo village")+"</small><h2>"+(n?"The beacon burns":"Realm ledger")+"</h2><p>"+(n?"The market and tool stall are open. Explore the wilds or return to the title.":"Deliver 2 ore and 1 rune to the guild. Invest 6 crowns with the elder. Race rivals to fund six projects. Sell spare ore to Moss or Vale with T. Guard with F when the warning ring turns gold.")+"</p><small>"+(90+(V.advanced||0))+" crowns \xB7 "+(V.advanced||0)+" treasury advance\u3000 \xB7\u3000 "+V.trade+" NPC shipments</small><p>"+Object.entries({...V.cash,Offline:V.reserved||0,Exchange:(V.market||[]).reduce((t,i)=>t+i.till,0),Villagers:V.bots.reduce((t,i)=>t+i.purse,0),...Object.fromEntries(Object.entries(V.players).map(([t,i])=>[t,i.coins]))}).map(([t,i])=>t+" "+i).join("\u3000")+"</p><div id=log>"+V.log.slice(0,6).join("<br>")+"</div><button class=gold id=close>Keep exploring</button> <button id=again>"+(Nt?"Leave village":"New realm")+"</button>";let e=[...V.bots,...Object.entries(V.players).map(([t,i])=>({...i,name:t,job:"Adventurer",task:"Exploring",purse:i.coins}))].sort((t,i)=>i.works-t.works||i.kills-t.kills);if(ie("log").insertAdjacentHTML("beforebegin","<small>Village standings \xB7 "+V.stage+" funded</small><table><thead><tr><th>Resident</th><th>Activity</th><th>Gold</th><th>Builds</th><th>Kills</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+t.name+"</td><td>"+(t.task||t.job)+"</td><td>"+t.purse+"</td><td>"+t.works+"</td><td>"+t.kills+"</td></tr>").join("")+"</tbody></table><small>Recent events</small>"),ie("close").onclick=()=>{ss=!1,ie("modal").hidden=!0},Nt&&document.body.hasAttribute("data-accounts")){let t=document.createElement("button");t.textContent="Sign out",ie("modal").append(t),t.onclick=async()=>{(await fetch("/account/logout",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).ok?location.reload():t.textContent="Sign out failed \u2022 Retry"}}ie("again").onclick=()=>{(Nt||confirm("Replace your solo village?"))&&(kn=!1,Nt||localStorage.removeItem(bf),location.reload())}}ie("book").onclick=()=>Af();ie("action").onclick=()=>yt=ie("action").textContent.startsWith("Z")?"rift":"use";ie("voice").onclick=()=>{Nt&&kn&&(jt={},Zf(ai,V,tt,Ss))};function Y0(){jt={},ss=!Nt,Mp(V,V.players[tt],n=>yt=n,Ss)}ie("stats").onclick=Y0;window.onkeydown=n=>{if(!(!kn||n.repeat)){if(n.code==="Escape"&&!Kn&&ie("modal").hidden&&!ie("origin").hidden&&!V.players[tt]?.forge){Ef=-100,ie("origin").hidden=!0;return}if(Kn){["Escape","KeyR","Tab"].includes(n.code)&&Ss();return}if(n.code==="Tab"){n.preventDefault(),ie("modal").hidden?Tf():ie("close")?.click();return}if(n.code==="Escape"&&V.players[tt]?.forge&&ie("modal").hidden){yt="cancel";return}if(["Escape","KeyL"].includes(n.code)){ie("modal").hidden?Af():ie("close")?.click();return}ie("modal").hidden&&(jt[n.code]=!0,n.code==="Space"&&(n.preventDefault(),yt="jump"),n.code==="KeyO"&&Ci.domElement.requestPointerLock?.()?.catch(()=>{}),n.code==="KeyP"&&Y0(),n.code==="KeyJ"&&(yt="strike"),n.code==="KeyK"&&(yt="sneak"),n.code==="KeyG"&&(yt="steal"),n.code==="KeyZ"&&(yt="rift"),n.code==="Digit4"&&(yt="call"),/^Digit[123]$/.test(n.code)&&(yt="skill"+n.code[5]),n.code==="KeyM"&&X0(),n.code==="KeyB"&&(yt="temper"),n.code==="KeyN"&&Nt&&ie("voice").click(),n.code==="KeyV"&&(yt="duel"),n.code==="KeyE"&&(yt="use"),n.code==="KeyF"&&(yt="parry"),n.code==="KeyT"&&(yt="trade"),n.code==="KeyR"&&Sf(),n.code==="KeyC"&&(yt="call"),n.code==="KeyX"&&(yt="hurt"),n.code==="KeyQ"&&(yt="roll"))}};window.onkeyup=n=>jt[n.code]=!1;window.onblur=()=>{jt={},Ga=!1};var wf=0;Ci.domElement.oncontextmenu=n=>n.preventDefault();Ci.domElement.onpointerdown=n=>{kn&&!Kn&&ie("modal").hidden&&(Ga=!0,wf=0,Ci.domElement.setPointerCapture(n.pointerId))};window.onpointerup=n=>{Ga&&wf<6&&n.pointerType==="mouse"&&!Kn&&ie("modal").hidden&&(yt=n.button===2?"parry":"strike"),Ga=!1};window.onpointermove=n=>{(Ga||document.pointerLockElement)&&(wf+=Math.abs(n.movementX)+Math.abs(n.movementY),hn+=n.movementX*.006,Mo=Qi.clamp(Mo+n.movementY*.004,.03,1.12))};window.onwheel=n=>{ie("modal").hidden&&(bo=Qi.clamp(bo+n.deltaY*.004,3,11))};var vf=0,Mf=0,K0=!1;Ep(ie("pad"),(n,e,t)=>{vf=n,Mf=e,K0=t},n=>{!kn||Kn||!ie("modal").hidden||(n==="interact"?ie("action").click():n==="meet"?Sf():yt=n)});function I1(){let n=+!!jt.KeyD-+!!jt.KeyA,e=+!!jt.KeyS-+!!jt.KeyW;(vf||Mf)&&(n=vf,e=Mf),(Kn||!ie("modal").hidden)&&(n=e=0);let t={x:n*Math.cos(hn)-e*Math.sin(hn),z:n*Math.sin(hn)+e*Math.cos(hn),run:K0||jt.ShiftLeft||jt.ShiftRight,action:yt};return yt="",t}function P1(n,e){let t=ie("map").getContext("2d");t.save(),t.clearRect(0,0,300,300),t.fillStyle="#132e32eb",t.fillRect(0,0,300,300),t.translate(150,150),t.rotate(-hn);function i(r,o,a,l){let c=(r-n.x)*5,u=(o-n.z)*5;t.fillStyle=l,t.beginPath(),t.arc(c,u,a,0,Math.PI*2),t.fill()}t.fillStyle="#53605a",t.fillRect(-175-n.x*5,-10-n.z*5,350,20),t.fillRect(-10-n.x*5,-175-n.z*5,20,350),Hn.forEach(([,r,o])=>i(r,o,7,"#ffddb1")),rn.forEach(([r,o],a)=>{V.stock[a]||i(r,o,4,"#64e6eb")});for(let r of V.foes)r.dead||i(r.x,r.z,6,"#ff7557");for(let r of Bt(V))i(r.x,r.z,4,(n.bonds?.[r.name]?.trust||0)<0?"#f26a55":"#dde9bf");for(let r of V.shops)i(r.x,r.z,6,"#e199ff");for(let r of Object.values(V.players))r!==n&&i(r.x,r.z,6,"#72ff84");let s=Math.min(1,27/(H(n,e)||1));i(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s,10,"#ffbd37"),t.rotate(hn),t.fillStyle="white",t.beginPath(),t.moveTo(0,-17),t.lineTo(11,11),t.lineTo(0,6),t.lineTo(-11,11),t.fill(),t.restore()}function L1(n){ie("arts").dataset.kin!==String(n.k)&&(ie("arts").dataset.kin=n.k,ie("arts").replaceChildren(...Bo[n.k].map((g,m)=>{let p=document.createElement("button");return p.textContent=m+1+"\u3000"+g,p.onclick=()=>{!Kn&&ie("modal").hidden&&(yt="skill"+(m+1))},p})));for(let[g,m]of Array.from(ie("arts").children).entries())m.disabled=n.cool>V.time||n.mana<[12,24,18][g];a0(n,V.time-Ef),d0(n,za(V),hn),ie("voice").hidden=!Nt,Nt&&(ie("voice").textContent=Nh(),ie("voice").classList.toggle("hot",Nh().includes("MIC")));let{target:e,here:t}=hf(V,n),i=cr.startsWith("@")?V.shops.find(g=>g.owner===cr.slice(1)):Bt(V).find(g=>g.name===cr);cr==="forge"&&(i={..._r,name:"Bram\u2019s forge"}),cr==="stall"&&(i={...vr,name:"Blade exchange"}),i?e=i:!n.covenant&&No(n).length>=3&&(e={name:"North bell",x:0,z:-31});let s=on(n),r=!i&&!n.riding&&(!n.zone||n.zone==="alderfall")&&!(n.case>=4)&&!n.covenant&&!n.secret&&!n.craft;if(r){if(n.case||(e=rn.map(([g,m],p)=>({x:g,z:m,i:p,name:"Rune ore"})).filter(g=>!V.stock[g.i]).sort((g,m)=>H(n,g)-H(n,m))[0]||e),n.case===1||n.case===2){let g=n.case===1?1:0;e={...oh(g),name:ka[g]},s!==g&&(e.z=Ct[g][1]+Ct[g][2]*3.25)}n.case===3&&(e=V.locals[4])}P1(n,e);let o=Md(V,n);ie("prompt").textContent=o?"R\u3000"+o.name+"   \xB7   "+Do(n.bonds?.[o.name]):"";let a=al(n)?"\u2694 OPEN PVP \xB7 40% MATERIAL RISK":n.z<-19?"\u26A0 OPEN PVP AHEAD":Nt?"ALDERFALL  \u2022  "+Object.keys(V.players).length+" ONLINE":"A L D E R F A L L";ie("stats").innerHTML="<small>"+Pi[n.k].name+"\u3000 /\u3000 "+(n.secret===2?"Dawnkeeper":"Lv "+(n.level||0))+"</small><br><b>\u2662 "+n.coins+"</b>\u3000 "+n.ore+" ore\u3000 "+n.runes+" runes\u3000\xB7\u3000"+Math.floor(n.mana??60)+" MP\u3000 P";let l=za(V);ie("area").textContent=a+"  \xB7  "+String(Math.floor(l)).padStart(2,"0")+":"+String(Math.floor(l%1*60)).padStart(2,"0"),ie("news").textContent=V.newsUntil>V.time?V.news:n.nextCall>V.time?"Starcall returns in "+Math.ceil(n.nextCall-V.time)+"s":ol(V,n);let c=Math.atan2(e.x-n.x,n.z-e.z)-hn;ie("task").innerHTML="<small>"+(n.craft===1&&n.secret!==1?"Hidden craft":n.secret===1?"Hidden oath":V.stage>=6?"Patrols funded \xB7 "+(V.stage-6):Id[V.stage]+"\u3000"+V.stage+" / 6")+'</small><br><b><span style="display:inline-block;transform:rotate('+c+'rad)">\u2191</span> '+(i?i.name||i.owner+"\u2019s shop":{Elder:"Fund the village",Guild:"Trade at the guild","Rune ore":"Gather rune ore",Sunwell:"Quench your blade","North bell":V.foes[6].dead?"Ring the bell":"Defeat the guardian"}[e.name])+" \xB7 "+Math.round(H(n,e))+"m</b><br>"+["Guild needs 2 ore + 1 rune","Courier en route","Forge open \u2022 Help the smith","Hero buying a blade","Patrol underway"][V.phase]+(V.phase?"\u3000"+Math.ceil(V.clock)+"s":""),ie("action").textContent=t?"E\u3000 "+(t.bot?"Talk to "+t.name:{"Rune ore":"Mine crystal",Guild:"Trade with guild",Elder:"Speak to elder",Forge:"Work at forge",Sunwell:"Drink from well","North bell":"Ring bell",Watch:"Ask the watch"}[t.name]):"";let u=V.bots.find(g=>g.job==="Merchant"&&H(g,n)<3&&g.purse>=(n.talents?.merchant?3:2)&&!(g.down>V.time)&&!(n.bonds?.[g.name]?.trust<0));if(u&&n.ore&&(ie("action").textContent="E  Interact   \xB7   T  Sell ore to "+u.name+"  +"+(n.talents?.merchant?3:2)),ie("toast").textContent=n.riposte>V.time?"Perfect guard \u2022 Strike now":n.until>V.time?n.msg:"",ie("hp").style.width=n.hp/Lt(n)*100+"%",ie("shade").style.opacity=n.inv>.68?.75:0,n.zone==="abyss"?(ie("task").innerHTML="<small>ABYSSAL RIFT\u3000 /\u3000 "+(n.ash||0)+" ash</small><br>North \xB7 Penance\u3000 South \xB7 Return<br>West \xB7 Market\u3000 East \xB7 Forge",ie("action").textContent=H(n,jh)<3?"Z\u3000 Return":"E\u3000 Interact"):H(n,{x:0,z:-31})<3&&(ie("prompt").textContent="Z\u3000 Step into the Rift"),r){let g=["Mine a blue vein","Inside Bram\u2019s smithy","Inside the guildhall","Return to Lark"][n.case||0],m=["Six workers went unpaid","Heat the iron stamp","Open the wage ledger","Or burn the page at the forge"][n.case||0];ie("task").innerHTML='<small>THE MISSING WAGES</small><br><b><span style="display:inline-block;transform:rotate('+c+'rad)">\u2191</span> '+g+" \xB7 "+Math.round(H(n,e))+"m</b><br>"+m}s>=0&&(ie("area").textContent=ka[s],ie("action").textContent="",ie("prompt").textContent=po(V,n)?"":"Approach the table \xB7 Exit south"),n.riding&&(ie("area").textContent="Ore line",ie("task").textContent="E  \xB7  Step down at any time");let h=po(V,n);h&&(ie("action").textContent="E\u3000 "+h),n.sneaking&&(ie("area").textContent+=" \xB7 SNEAK"),(n.zone==="arena"||n.watch)&&(ie("task").textContent=n.watch?"Spectator \xB7 Drag to orbit \xB7 P to leave":"Seal \xB7 "+(n.side?"Eclipse":"Dawn")+" \xB7 "+n.warHP+" HP",ie("action").textContent="",ie("area").textContent="THE CROWN ARENA"),V.war&&(ie("news").textContent=["Gate siege","Generals clash","Throne duel"][V.war.round]+" \u2022 "+V.war.score.map(Math.floor).join(" / "));let d=0;function f(g,m,p,M){let b=new L(g,m+st(g,p),p).project(kt);if(b.z<0||b.z>1||Math.abs(b.x)>.94||Math.abs(b.y)>.75)return;let y=O0[d]??=ie("labels").appendChild(document.createElement("span"));d++,y.className="tag",y.textContent=M,y.hidden=!1,y.style.left=(1+b.x)*50+"%",y.style.top=(1-b.y)*50+"%"}if(O0.forEach(g=>g.hidden=!0),s>=0){let g=oh(s);f(g.x,1.84,g.z,ka[s]);return}V.cart&&H(n,V.cart)<11&&f(V.cart.x,2.8,V.cart.z,V.cart.until>V.time?V.cart.line:"Ore cart \xB7 E to ride"),Ct.forEach(([g,m,p],M)=>{H(n,{x:g,z:m+3*p})<7&&f(g,3.55*p,m+2.85*p,ka[M]+" \xB7 Walk in")});for(let[g,m,p]of Hn)H(n,{x:m,z:p})<13&&H(n,{x:m,z:p})>=5&&f(m,2.37,p,g);H(n,vr)<13&&f(6,3,8,"Blade exchange"),e.name==="Rune ore"&&f(e.x,2.2,e.z,"\u25C6");let x=Bt(V).filter(g=>H(n,g)<2.75&&!g.angry&&!(g.down>V.time)).sort((g,m)=>H(n,g)-H(n,m))[0];for(let g of Bt(V))if(H(n,g)<5||i===g){let m=g.barkUntil>V.time?g.bark:g===x&&Kg(n,g),p=g.wind>0?"\u26A0 Guard":g.down>V.time?"Wounded":m||(g.vital<8?g.vital+"/8":g.task||g.job);f(g.x,g.down>V.time?.9:2.52,g.z,g.name+" \xB7 "+p)}for(let[g,m]of Oh)if(H(n,{x:g,z:m})<9){let p=V.stores?.find(M=>M.x===g&&M.z===m);f(g,p?3.2:1,m,p?p.owner+" \xB7 "+(p.paid>V.time?p.clerk+" on duty":"M \xB7 Shop"):"M \xB7 Vacant plot")}for(let g of V.shops)H(n,g)<9&&f(g.x,3,g.z,g.owner+" \xB7 "+os[g.type]);for(let[g,m]of Object.entries(V.players))g!==tt&&H(n,m)<45&&f(m.x,2.5,m.z,g);for(let g of V.foes)!g.dead&&H(g,n)<9&&f(g.x,g.max>3?3.4:2.4,g.z,g.wind>0?"\u26A0  Guard or dodge":(g.stun>V.time?"Staggered":g.kind||"Wisp")+"  "+g.hp+"/"+g.max+" \xB7 "+(g.poise??3)+" poise")}function j0(n){let e=Math.min(.065,(n-k0)/1e3);if(k0=n,On+=e,kn&&!ss){for(hn+=(+!!jt.ArrowRight-+!!jt.ArrowLeft)*e*2.45,V.players[tt]&&on(V.players[tt])>=0&&(hn=0),mf+=e;mf>=.05;){mf-=.05;let t=I1();Nt?ai.readyState===1&&ai.send(JSON.stringify(t)):uf(V,{[tt]:t},.05)}if(!_f&&V.players[tt]?.covenant&&ie("modal").hidden&&!Kn){_f=!0,jt={},ss=!Nt;let t=V.players[tt];ie("modal").innerHTML="<small>\u2726\u3000 The third voice\u3000 /\u3000 Oath fulfilled</small><h2>The bell answers</h2><p>"+t.covenant.join(", ")+" stood with you. Their names will stay in your journal.</p><aside>Starcall unlocked</aside><p>Press C to heal nearby players and strike wisps within seven metres. Your power grows with the number of friends who still trust you.</p><button id=close class=gold>Return to Alderfall</button>",ie("modal").hidden=!1,ie("close").onclick=Ss}gf<3&&V.stage>=3&&V.players[tt]?.msg==="The beacon burns"&&V.players[tt].until>V.time&&Af(!0),gf=V.stage}E1(V,e,V.players[tt]),A1(V),V.locals||Lo(V);for(let[t,i]of Bt(V).entries()){let s=i.flinch>V.time?["recoil",.3,i.flinch-V.time]:i.wind>0?["attack1",.75,i.wind]:i.gesture>V.time?["social",.85,i.gesture-V.time]:i.site===1&&V.phase===2?["hammer",1,1-On%1]:null;B0(i.name,s?{...i,act:s[0],duration:s[1],left:s[2]}:i,e,![4,6,7,13].includes(t)&&!i.angry);let r=Ri.get(i.name);if(!r.warning){let o=Va[0].clone();o.material=o.material.clone(),Kt.add(o),r.warning=o}r.warning.visible=i.wind>0&&!(i.down>V.time),r.warning.visible&&(r.warning.position.set(i.x,st(i.x,i.z)+.1,i.z),r.warning.scale.setScalar(i.site!=null?3.1:2.6),r.warning.material.color.setHex(i.wind<.36?16767588:16007973)),r.root.rotation.z=Qi.damp(r.root.rotation.z,i.down>V.time?1.54:0,12,e),i.vital<r.vital&&(vh(i.x,i.z,16760435,15),ns("impact"),_o=.1),r.vital=i.vital}for(;_h.length<V.foes.length;){_h.push(pf(Kt,!1,0));let t=Va[0].clone();t.material=t.material.clone(),Kt.add(t),Va.push(t)}_h.forEach((t,i)=>{let s=V.foes[i];if(!s){t.visible=Va[i].visible=!1,t.orb&&(t.orb.visible=!1);return}t.orb||(t.orb=new $e(new Ma(.28),new Dt({color:16739097})),Kt.add(t.orb)),t.orb.visible=!!s.orb&&!s.dead,s.orb&&t.orb.position.set(s.orb.x,st(s.orb.x,s.orb.z)+.85,s.orb.z),t.scale.setScalar(s.enraged?1.95:s.max>3?1.7:1),t.visible=!s.dead,t.position.set(s.x,st(s.x,s.z)+(i===6?1.72:1.05)+.14*Math.sin(On*4+i),s.z),t.rotation.y=s.yaw,t.rotation.z=s.flash?Math.sin(s.flash*26)*.42:0;let r=Va[i];if(r.visible=!s.dead&&s.wind>0,r.visible&&(r.position.set(s.x,st(s.x,s.z)+.095,s.z),r.scale.setScalar(s.radius),r.material.color.setHex(s.wind<.36?16767588:16007973),t.position.y+=.32),s.flash&&!t.was&&(vh(s.x,s.z,16746595,16),kn&&V.players[tt]&&H(V.players[tt],s)<6)){let o=document.createElement("b"),a=new L(s.x,st(s.x,s.z)+2,s.z).project(kt);o.className="damage",o.textContent=s.damage===0?"GUARD":(s.crit?"CRIT ":"")+"\u2212"+(s.damage||1),o.style.left=(1+a.x)*50+"%",o.style.top=(1-a.y)*50+"%",ie("labels").appendChild(o),setTimeout(()=>o.remove(),690),_o=.12,ns("impact")}t.was=s.flash});for(let t of yh)t.m.position.addScaledVector(t.v,e),t.v.y-=9*e,t.life-=e,t.m.scale.setScalar(Math.max(0,t.life*2)),t.life<=0&&(Kt.remove(t.m),t.m.material.dispose());if(yh=yh.filter(t=>t.life>0),!kn)hr.root.position.set(0,0,9),hr.root.rotation.y=-.38+Math.sin(On*.64)*.11,hr.run({},e),kt.position.set(.3+Math.sin(On*.18)*.47,1.32+Math.sin(On*.24)*.08,12.83),kt.lookAt(-kt.aspect*(li===0?.89:li===3?.93:.84),1.05,9);else{let t=V.players[tt];if(t){for(let[l,c]of Object.entries(V.players))B0(l,c,e);for(let[l,c]of Ri)if(l.startsWith("Player ")&&!V.players[l]){Kt.remove(c.root);for(let u of Object.values(c.arts||{}))Kt.remove(u);Ri.delete(l)}let i=Ri.get(tt).root.position;Kt.fog.density=t.zone==="abyss"?.051:.0185,t.zone==="abyss"&&Kt.fog.color.setHex(7084334),Math.abs(i.x-t.x)>50&&i.set(t.x,t.y||0,t.z);let s=bo,r=-Math.sin(hn)*Math.cos(Mo),o=Math.cos(hn)*Math.cos(Mo);for(let l=.45;l<bo;l+=.15)if(Math.max(Math.abs(i.x+r*l),Math.abs(i.z+o*l))<34.9&&!It(i.x+r*l,i.z+o*l,.05)){s=Math.max(.5,l-.22);break}_o=Math.max(0,_o-e),kt.position.set(i.x+r*s+Math.random()*_o,i.y+1.22+Math.sin(Mo)*s,i.z+o*s),kt.lookAt(i.x,i.y+1.21,i.z),kt.updateMatrixWorld();let a=on(t);if(a>=0){let[l,c,u]=Ct[a],h=st(l,c);kt.position.set(l+(i.x-l)*.25,h+4.45*u,c+5.65*u),kt.lookAt(l,h+.8*u,c),kt.updateMatrixWorld()}t.watch&&V.war&&(kt.position.set(196-Math.sin(hn)*bo*1.7,5+Mo*10,Math.cos(hn)*bo*1.7),kt.lookAt(196,0,0),kt.updateMatrixWorld()),(yf-=e)<=0&&(L1(t),yf=.075),Rp(V,t)}}if(Ri.has(tt)&&(Ri.get(tt).root.visible=!0),Kn){let t=Bt(V).find(i=>i.name===Kn);if(!t||Nt&&On-W0>8)Ss();else if(H(t,V.players[tt])<3.5){let i=Ri.get(t.name).root,s=Math.atan2(V.players[tt].x-t.x,V.players[tt].z-t.z)-.68;i.rotation.y=s+.35,Ri.get(tt).root.visible=!1;let r=st(t.x,t.z)+(t.down>V.time?.52:1.1);kt.position.set(t.x+3.15*Math.sin(s),r+.43,t.z+3.15*Math.cos(s)),kt.lookAt(t.x-.62*kt.aspect*Math.cos(s),r,t.z+.62*kt.aspect*Math.sin(s))}}Ci.render(Kt,kt),requestAnimationFrame(j0)}Promise.all(T1.map(n=>new gh().loadAsync(n))).then(n=>{xf=n,V0(li),ie("enter").disabled=!1,ie("multi").hidden=location.protocol==="file:",requestAnimationFrame(j0)}).catch(n=>{ie("trait").textContent="Unable to load characters. "+n.message,console.error(n)})});D1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
