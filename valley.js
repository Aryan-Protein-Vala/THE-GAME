import {trees} from './map.mjs'
import {town} from './town.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {groundY,houses,sites,mines,clear} from './realm.mjs'
export const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
let seed=73
const R=()=> (seed=seed*16807%2147483647)/2147483647
const box=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,9),rock=new T.DodecahedronGeometry(),cyl=new T.CylinderGeometry(1,1,1,12),mats={}
function make(p,c,x,y,z,w,h,d,geo=box,roll=0){
 let m=new T.Mesh(geo,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:true}));p.add(m);m.scale.set(w,h,d);m.position.set(x,y,z);m.rotation.z=roll;m.castShadow=m.receiveShadow=true;return m}
function batch(root){
 root.updateMatrixWorld();let parts=[]
 root.traverse(m=>{if(!m.isMesh)return;let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);let colors=new Float32Array(g.attributes.position.count*3);for(let i=0;i<colors.length;i+=3)m.material.color.toArray(colors,i);g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)})
 let m=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,flatShading:true}));m.castShadow=m.receiveShadow=true;root.clear();root.add(m)
}
const beam=0x50332c,tile=0x344963,stone=0x86838b,light=0xffc257,plaster=0xf3cb93
export function valley(scene){
 const land=group(scene)
 scene.background=new T.Color(0xfaded2);scene.fog=new T.FogExp2(0xffe3c5,.0185)
 const sky=new T.Mesh(new T.SphereGeometry(170,48,32),new T.ShaderMaterial({uniforms:{night:{value:0}},side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 uniform float night; varying vec3 pos;
 void main(){vec3 v=normalize(pos);float h=max(v.y,0.);float s=max(0.,dot(v,normalize(vec3(-.5,.32,-1.))));
 vec3 c=mix(vec3(1.,.73,.48),vec3(.12,.52,.91),smoothstep(.0,.58,h));
 c+=vec3(1.,.71,.31)*(pow(s,18.)*.65+pow(s,550.)+smoothstep(.998,.999,s)*3.);
 vec2 grid=floor(v.xy*380.+v.z*70.);
 float stars=step(.998,fract(sin(dot(grid,vec2(97.3,237.1)))*43758.545))*smoothstep(.1,.4,h);
 c=mix(c,mix(vec3(.098,.128,.225),vec3(.008,.012,.06),h)+vec3(stars)+vec3(.85,.92,1.)*smoothstep(.997,.998,s),night);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 const hemi=new T.HemisphereLight(0xfff8ed,0xb3b7ef,1.48);scene.add(sky,hemi)
 let sun=new T.DirectionalLight(0xffdfa1,2.36);sun.position.set(-26,37,-18);scene.add(sun);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-43,right:43,top:43,bottom:-43,far:125});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00012
 const surface=(color,x,y,z,w,d)=>make(land,color,x,y,z,1,1,1,new T.PlaneGeometry(w,d,Math.ceil(w),Math.ceil(d*2)).rotateX(-Math.PI/2))
 surface(0x80a754,0,-.01,0,71,71)
 make(land,0x309ca7,0,-1,0,200,.4,200)
 for(let i=0;i<80;i++){
 let a=i*2.4,d=56+R()*35,h=13+R()*30,x=Math.sin(a)*d,z=Math.cos(a)*d
 make(land,0x537489,x,-3,z,18,h*2,18,cone);make(land,0xfff4df,x,h*.72-3,z,5.1,h*.564,5.1,cone)
 if(i%2===0)make(land,0xfff6ea,x,24+R()*15,z,6+R()*10,1.8,5,rock)
 }
 for(let i=0;i<4;i++)for(let j=-34;j<=34;j+=2){
 let g=group(land);g.rotation.y=i*Math.PI/2
 make(g,0x76836a,j,-.66,35.2,1.78,.7+R(),1.24,rock)
 }
 for(let [x,z,w,d] of [[0,0,4,69],[0,0,59,4],[0,15,47,2.6],[-18,6,2.6,20],[19,8,2.6,20],[0,-4,22,6]]){
 surface(0xc49d69,x,.009+R()*.004,z,w,d)
 for(let i=0;i<w*d*.34;i++)make(land,R()<.5?0xb88f65:0xd9b582,x+(R()-.5)*w,.018,z+(R()-.5)*d,.18+R()*.45,.016,.1+R()*.25,cyl).rotation.y=R()*3
 }
 function tower(x,z,h,r){
 make(land,0xb9a79b,x,h/2,z,r,h,r,cyl)
 for(let k of [1,h-1,h])make(land,stone,x,k,z,r*1.09,.45,r*1.09,cyl)
 make(land,tile,x,h+2.8,z,r*1.38,6,r*1.38,cone);make(land,light,x,h+5.9,z,.2,.4,.2,rock)
 make(land,beam,x,h+6.58,z,.061,1.6,.061);make(land,0xc74436,x+.78,h+6.9,z,1.53,.73,.09)
 for(let j=0;j<8;j++){let g=group(land,x,0,z);g.rotation.y=j*.785;make(g,0x2c2531,0,h-2.5,r*.97,.34,1.36,.14)}
 }
 tower(-6,-18,10,2);tower(6,-18,10,2);tower(0,-22,15,3.1);tower(28,-25,11,2)
 make(land,0xcbb79d,0,3.7,-19,10,7.4,6.8)
 make(land,0x392b32,0,2.5,-15.49,4.6,5,.3)
 for(let j=-4;j<=4;j++){make(land,stone,j*1.1,7.85,-15.96,.68,1,.75);make(land,beam,j*.47,3.97,-15.25,.12,2,.14)}
 for(let j of [-1,1]){make(land,0x962e3a,j*3.3,4.8,-15.41,1.34,4.6,.18);make(land,light,j*3.3,4.82,-15.28,.65,.65,.09,box,.785)}
 const fronts=[]
 for(let [x,z,s,i] of houses){
 const facade=group(scene);fronts.push(facade)
 let g=group(facade,x,groundY(x,z),z);g.scale.setScalar(s)
 let roof=[0x334862,0xa6432a,0x3b6760][i]
 make(g,plaster,0,2.5,0,6.4,5,4.9);make(g,stone,0,.4,0,6.7,.8,5.1)
 make(g,plaster,0,5,0,4.48,4.48,4.84,box,.785)
 for(let y of [.8,2.96,5])make(g,beam,0,y,0,6.74,.21,5.18)
 for(let j of [-1,1]){
 for(let h of [1.12,3.15])make(g,beam,j*h,2.52,2.49,.23,5.19,.2)
 for(let v of [1.83,3.91]){
 make(g,beam,2.14*j,v,2.58,1.28,1.61,.28)
 for(let k of [-1,1])for(let l of [-1,1])make(g,light,2.14*j+k*.256,v+l*.32,2.74,.39,.52,.08)
 make(g,beam,2.14*j,v-.79,2.79,1.63,.18,.52)
 }
 for(let k=0;k<7;k++)make(g,roof,j*(.25+.527*k),8.11-k*.51,0,.91,.23,6.1,box,-j*.77)
 make(g,beam,j*1.89,6.37,3,5.45,.29,.28,box,-j*.77)
 make(g,beam,j*2.17,5.8,2.47,2.3,.2,.2,box,-j*.69)
 make(g,beam,j*3.22,2.62,0,.17,6.94,.21).rotation.x=.74*j
 }
 make(g,stone,2.27,6,-1,.78,3.8,.86);make(g,beam,2.27,7.91,-1,.99,.3,1.08)
 make(g,beam,0,1.29,2.58,1.85,2.58,.18)
 for(let j=-2;j<=2;j++)make(g,0x815039,j*.31,1.26,2.7,.285,2.5,.15)
 make(g,light,.51,1.21,2.82,.11,.11,.11,rock);make(g,roof,0,5.9,2.55,1.35,2,.16);make(g,light,0,5.92,2.66,.69,.69,.1,box,.785)
 for(let j=-4;j<=4;j++)make(g,j%2?plaster:roof,j*.37,2.87,3.22,.37,.17,1.65).rotation.x=.32
 batch(facade)
 }
 const street=town(scene,make,group,batch,box,cyl,rock)
 for(let x of [-15,-5,5,15])for(let z of [-2.6,17]){
 make(land,beam,x,1.8,z,.15,3.6,.15);make(land,beam,x+.38,3.42,z,1.1,.13,.13)
 make(land,light,x+.73,2.96,z,.36,.65,.36);make(land,beam,x+.73,3.29,z,.34,.36,.34,cone)
 make(land,x<0?0x17667a:0xad3533,x,2.2,z,.7,1.6,.17);make(land,light,x,2.23,z+.117,.39,.39,.05,box,.785)
 }
 for(const [x,z,s,i] of trees){
 make(land,beam,x,s*1.6,z,.26*s,3.2*s,.26*s,cyl)
 if(i%3)for(let j=0;j<3;j++)make(land,[0x17504b,0x236857,0x3e8658][j],x,(2.7+j*1.38)*s,z,(2-.27*j)*s,3.5*s,(2-.27*j)*s,cone)
 else for(let j=0;j<5;j++)make(land,[0xd26b29,0xffab33,0xe78931,0xe55c28,0xf0a336][j],x+Math.cos(j*4)*s,3.45*s+j*.42,z+Math.sin(j*4)*s,1.67*s,1.65*s,1.7*s,rock)
 }
 for(let i=0;i<4100;i++){
 let x=R()*70-35,z=R()*70-35
 if(!clear(x,z,.01)||Math.abs(x)<2||Math.abs(z)<2||Math.abs(z-15)<1.3||Math.abs(x+18)<1.3||Math.abs(x-19)<1.3||z<0&&z>-7&&Math.abs(x)<11)continue
 if(i%6===0)make(land,i%12?0xffcd46:0xfff7e5,x,.29,z,.105,.105,.105,rock)
 for(let j of [-1,1])make(land,i%2?0x9fbe4c:0x588f44,x,.12,z,.071,.21+R()*.37,.066,cone,j*.38)
 }
 for(let x of [-16,16])for(let z of [6,21]){
 for(let i=-2;i<=2;i++)make(land,beam,x+i*1.5,.62,z,.16,1.24,.16)
 for(let y of [.4,.92])make(land,0x99603c,x,y,z,6.4,.15,.11)
 }
 make(land,stone,-24,.48,16,1.42,.95,1.42,cyl);make(land,0x3cfaff,-24,.97,16,1.19,.08,1.19,cyl)
 for(let j of [-1,1])make(land,beam,1.5*j,2.38,-32,.34,4.76,.34)
 make(land,beam,0,4.4,-32,4.5,.35,.42);make(land,0xd3923b,0,3.33,-32,1.17,1.93,1.17,cone)
 make(land,plaster,-19,3,22,2,6,2,cyl);make(land,0x9f4232,-19,7,22,2.56,3,2.56,cone)
 let wind=group(scene,-19,5.5,24.6)
 for(let j=0;j<4;j++){let g=group(wind);g.rotation.z=j*Math.PI/2;make(g,beam,0,2.45,0,.19,4.9,.2);make(g,plaster,.56,3.13,0,1,3.3,.096)}
 // Suspended pennants and iron lanterns over the main street.
 for(let z of [-2.6,17])for(let j=-8;j<=8;j++){
 let x=j*.58,y=3.55+.034*x*x
 make(land,beam,x,y,z,.63,.04,.04,box,x*.068)
 if(j%2)make(land,j%3?0xba4431:0xf9ba50,x,y-.29,z,.23,.55,.048,cone,Math.PI)
 }
 // The exchange occupies the bend between the square and the eastern mine.
 for(let x of [4.6,7.4])make(land,beam,x,1.36,8,.14,2.72,.14)
 for(let i=-4;i<=4;i++)make(land,i%2?0x713c84:plaster,6+i*.38,2.72,8,.38,.19,2.04).rotation.x=.18
 make(land,beam,6,.47,8,3,.94,1)
 for(let j of [-1,1]){
 make(land,0xc8deed,6,1.62,8,.14,1.5,.13,box,j*.77)
 make(land,light,6+j*.39,1.24,8,.46,.1,.14,box,j*.77)
 }
 batch(land)
 const pos=land.children[0].geometry.attributes.position
 for(let i=0;i<pos.count;i++)if(pos.getY(i)>-.65)pos.setY(i,pos.getY(i)+groundY(pos.getX(i),pos.getZ(i)))
 const brook=make(scene,0x2997a2,-29,-.08,-4,1.98,.055,7.42,cyl)
 for(let i=0;i<12;i++)make(scene,i%2?0x94634a:0x84563c,-31.64+i*.48,.025,0,.45,.09,2.7)
 for(let j of [-1,1]){
 make(scene,beam,-29,.6,j*1.27,5.8,.09,.09)
 for(let i of [-1,0,1])make(scene,beam,-29+i*2.6,.33,j*1.27,.13,.75,.13)
 }
 for(let i=0;i<10;i++){
 const z=-9.2-i*.4
 make(scene,i%2?0x93968d:0xa4a59a,0,groundY(0,z)-.04,z,3.5,.29,.41)
 }
 const abyss=group(scene)
 make(abyss,0x281e35,116,-.55,0,33,1,33)
 for(let i=0;i<48;i++){
 let a=i*Math.PI/24
 make(abyss,0x452639,116+Math.sin(a)*22,0,Math.cos(a)*22,4,6+9*R(),4,cone)
 make(abyss,0xba3f26,101+R()*30,-.015,15-R()*30,.07,.03,1+R()*3)
 }
 for(let x of [109,123])for(let z of [-7,7])make(abyss,0xbb67ff,x,1,z,.65,1.6,.65,new T.OctahedronGeometry())
 for(let [x,z,c] of [[116,-10,0xe7c890],[106,0,0x729dd5],[126,0,0xff5a23],[116,12,0x49ffd0]]){
 make(abyss,0x493449,x,.5,z,1.5,1,1.5,cyl)
 make(abyss,c,x,2,z,1,1,1,new T.TorusGeometry(.87,.12,7,28))
 }
 batch(abyss)
 const arena=group(scene)
 make(arena,0x353345,196,-.55,0,30,1,30)
 for(let i=0;i<32;i++){
 const a=i*Math.PI/16,c=i<16?0x4be7f2:0xf86548
 make(arena,0x545268,196+15*Math.cos(a),1,15*Math.sin(a),1,4+i%4,1,cyl)
 make(arena,c,196+5*Math.cos(a),.04,5*Math.sin(a),.48,.06,.48,cyl)
 }
 for(let j of [-1,1])for(let i=-2;i<=2;i++)make(arena,j>0?0x51c8e1:0xe05345,196+i*2,.03,j*10,1.85,.05,3)
 batch(arena)
 const seal=make(scene,0xffc56b,196,.12,0,5,5,1,new T.RingGeometry(.95,1,64))
 seal.rotation.x=-Math.PI/2
 const orb=new T.MeshBasicMaterial({color:0xffbb4a})
 const gleam=new T.InstancedMesh(new T.SphereGeometry(.13,6,5),orb,8)
 let index=0
 for(let x of [-15,-5,5,15])for(let z of [-2.6,17])gleam.setMatrixAt(index++,new T.Matrix4().makeScale(2,2.6,2).setPosition(x+.73,2.96,z))
 scene.add(gleam)
 const fireflies=new T.BufferGeometry(),dust=[]
 for(let i=0;i<420;i++)dust.push(R()*66-33,R()*4+.1,R()*66-33)
 fireflies.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 const motes=new T.Points(fireflies,new T.PointsMaterial({color:0xffea84,size:.068,transparent:true,depthWrite:false}));scene.add(motes)
 const blue=new T.Color(0x7795ff),warm=new T.Color(0xffdfa1),haze=new T.Color(0xffe3c5),dusk=new T.Color(0x39466e)
 const lightPool=new T.PointLight(0xff8e31,0,15);scene.add(lightPool);lightPool.position.set(0,4,3)
 
 const veins=mines.map(([x,z])=>{
 let g=group(scene,x,groundY(x,z),z)
 make(g,0x41526a,0,.2,0,.91,.55,.75,rock)
 for(let j of [-1,0,1]){let m=make(g,0x1dddea,j*.37,.85,0,.26,j?.95:1.52,.26,new T.OctahedronGeometry(),-j*.48);m.material.emissive.setHex(0x007f9c)}
 return g
 })
 const upgrades=[-5,5,0].map((x,i)=>{
 let g=group(scene,x,0,i===2?2.8:4.6)
 if(i===2){make(g,stone,0,.4,0,1,.8,1,cyl);make(g,light,0,1.9,0,.29,3,.29,cyl);make(g,0x33ffee,0,3.8,0,.62,.91,.62,new T.OctahedronGeometry());make(g,0xffeda5,0,17,0,.075,26,.075,cyl)}
 else{for(let j of [-1,1])make(g,beam,j*1.3,1.27,0,.14,2.54,.14)
 for(let j=-3;j<=3;j++)make(g,j%2?plaster:i?0xb9362b:0x277e81,j*.47,2.6,0,.47,.21,2.4).rotation.x=.21
 make(g,beam,0,.55,0,2.84,1.1,1)
 for(let j=-3;j<=3;j++)make(g,i?light:0xc74b18,j*.37,1.22,0,.2,.22,.23,rock)}
 return g
 })
 const shops=[],stores=[]
 function newShop(s){
 const stall=group(scene,s.x,0,s.z),awning=[0xb66023,0x3a6575,0x654788][s.type]
 make(stall,beam,0,.55,0,2.8,1.1,1.2)
 for(let j of [-1,1]){
 make(stall,beam,j*1.29,1.34,0,.13,2.7,.13)
 make(stall,light,j*1.27,2.14,.35,.19,.27,.19,cyl)
 }
 for(let i=-4;i<=4;i++){
 make(stall,i%2?awning:plaster,i*.36,2.61,0,.36,.12,2.3).rotation.x=.26
 make(stall,i%2?awning:plaster,i*.36,2.18,1.07,.36,.32,.12)
 }
 make(stall,awning,0,.6,.63,1.03,.87,.06)
 make(stall,light,0,.59,.69,.4,.4,.07,box,.785)
 batch(stall)
 const bottles=[]
 for(let j=0;j<4;j++){
 let bottle=group(scene,s.x+(j-1.5)*.51,1.24,s.z)
 make(bottle,[0xe89a1f,0x1bdaba,0xc688fa][s.type],0,0,0,.17,.22,.17,rock)
 make(bottle,beam,0,.22,0,.08,.13,.08,cyl)
 bottles.push(bottle)
 }
 if(s.ownerPlot){
 for(const b of bottles)b.visible=false
 const blade=group(scene,s.x,1.21,s.z)
 make(blade,0xe2ecff,0,.25,0,.12,1,.07)
 make(blade,light,0,-.15,0,.42,.1,.12)
 blade.rotation.z=-1.15
 stores.push({stall,blade,dye:s.type})
 }else shops.push(bottles)
 }
 const orchard=group(scene),walk=group(scene),watch=group(scene)
 for(let x of [-14,-10,-6])for(let z of [17,20]){
 make(orchard,beam,x,1.2,z,.17,2.4,.17,cyl)
 make(orchard,0x509038,x,2.68,z,1.55,1.47,1.48,rock)
 for(let j=0;j<9;j++)make(orchard,0xd04820,x+Math.sin(j*2.4)*1.28,2.31+R()*.87,z+Math.cos(j*2.4)*1.28,.17,.18,.17,rock)
 }
 for(let j of [-1,1])for(let z of [-11,-7,6,10,14,21]){
 make(walk,beam,2.48*j,1.1,z,.125,2.2,.125,cyl)
 make(walk,light,2.48*j,2.3,z,.32,.58,.32,cyl).material.emissive.setHex(0xd3580d)
 make(walk,tile,2.48*j,2.81,z,.46,.56,.46,cone)
 }
 make(watch,stone,22,3.6,15,1.88,7.2,1.88,cyl)
 make(watch,beam,22,7.18,15,2.3,.65,2.3,cyl)
 for(let j=0;j<8;j++)make(watch,beam,22+1.84*Math.sin(j*.785),8.55,15+1.84*Math.cos(j*.785),.19,2.5,.19)
 make(watch,tile,22,11.4,15,2.95,3.5,2.95,cone)
 make(watch,light,22,8.45,15,.53,1.4,.53,cyl)
 watch.position.set(3,0,1)
 upgrades.push(orchard,walk,watch)
 const glows=new T.InstancedMesh(new T.PlaneGeometry(4,4).rotateX(-Math.PI/2),new T.ShaderMaterial({
 uniforms:{amount:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 coord; uniform float amount; void main(){float a=max(0.,1.-2.*length(coord-.5));gl_FragColor=vec4(1.,.49,.12,a*a*amount);}'
 }),12)
 let lamp=0
 for(let j of [-1,1])for(let z of [-11,-7,6,10,14,21])glows.setMatrixAt(lamp++,new T.Matrix4().makeTranslation(2.48*j,.058,z))
 scene.add(glows)
 const halos=[]
 let canvas=document.createElement('canvas');canvas.width=canvas.height=96
 const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(48,48,1,48,48,48)
 gradient.addColorStop(0,'#ffe998');gradient.addColorStop(.24,'#ffb03266');gradient.addColorStop(1,'#ff762000')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96)
 const glowMat=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),depthWrite:false,transparent:true,blending:T.AdditiveBlending})
 for(let j of [-1,1])for(let z of [-11,-7,6,10,14,21]){
 let m=new T.Sprite(glowMat);m.scale.setScalar(2.55);m.position.set(2.48*j,2.3,z);walk.add(m);halos.push(m)
 }
 
 return (w,dt,player)=>{
 street(w,player,fronts)
 for(let [i,s] of (w.shops||[]).entries()){
 if(!shops[i])newShop(s)
 shops[i].forEach((b,j)=>b.visible=j<s.stock)
 }
 for(const [i,s] of (w.stores||[]).entries()){
 if(!stores[i])newShop({...s,type:s.dye,ownerPlot:true})
 const shop=stores[i]
 shop.blade.visible=w.market.some(m=>m.owner===s.owner&&m.item)
 shop.blade.position.y=1.54+Math.sin(w.time*2)*.08
 if(shop.dye!==s.dye){
 const g=shop.stall.children[0].geometry,c=g.attributes.color
 const colors=[0xb66023,0x3a6575,0x654788].map(v=>new T.Color(v))
 for(let j=0;j<c.count;j++)if(Math.abs(c.getX(j)-colors[shop.dye].r)<.0001){
 const v=colors[s.dye];c.setXYZ(j,v.r,v.g,v.b)
 }
 c.needsUpdate=true;shop.dye=s.dye
 }
 }
 brook.position.y=-.08+.02*Math.sin(w.time*1.7)
 seal.scale.setScalar(5-(w.war?.round||0))
 let day=(w.time/9+8)%24,night=T.MathUtils.smoothstep(Math.abs(day-12),5,8)
 if(w.era==='Eclipse')night=Math.max(.68,night)
 sky.material.uniforms.night.value=night;sun.color.copy(warm).lerp(blue,night)
 sun.intensity=2.36-night*1.34;hemi.intensity=1.48-night*.79
 hemi.color.setHex(0xfff8ed).lerp(blue,night*.66);scene.fog.color.copy(haze).lerp(dusk,night)
 glows.visible=w.stage>=5;glows.material.uniforms.amount.value=night*.7;glowMat.opacity=night*.82;lightPool.intensity=night*43;gleam.visible=night>.18
 motes.material.opacity=.24+night*.76;motes.position.set(Math.sin(w.time*.43),Math.cos(w.time*.82)*.37,Math.sin(w.time*.22))
 wind.rotation.z+=dt*.37;veins.forEach((g,i)=>g.visible=w.stock[i]<=0);upgrades.forEach((g,i)=>g.visible=w.stage>i)}
}
export function wisp(scene,boss,i){
 let g=group(scene);if(boss)g.scale.setScalar(1.7)
 make(g,boss?0x322340:[0x952f12,0x254933,0x4b5564][i%3],0,0,0,.84,.96,.74,rock)
 if(!boss&&i%3===1){
 make(g,0x36573a,0,-.18,-.5,.78,.64,1.1,rock)
 for(let x of [-.35,.35])for(let z of [-.83,0])make(g,0x233c30,x,-.57,z,.19,.75,.19)
 }
 if(!boss&&i%3===2)for(let x of [-.83,.83])make(g,0x475361,x,-.14,0,.65,1.48,.86)
 for(let j of [-1,1]){
 make(g,0xbb58ff,j*.56,.73,0,.24,.94,.26,cone,-j*.45)
 make(g,0xff873a,j*.26,.13,.68,.32,.135,.13,box,j*.3).material.emissive.setHex(0xff5900)
 make(g,0x65319a,j*.91,0,0,.27,.57,.32,new T.OctahedronGeometry(),-j*.23)
 }
 return g
}
