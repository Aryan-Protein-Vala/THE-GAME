s=open('v2/valley.js').read().replace('new T.ShaderMaterial({side','new T.ShaderMaterial({uniforms:{night:{value:0}},side').replace(' varying vec3 pos;\n void main',' uniform float night; varying vec3 pos;\n void main').replace(' gl_FragColor=vec4(c,1.);',''' vec2 grid=floor(v.xy*380.+v.z*70.);
 float stars=step(.998,fract(sin(dot(grid,vec2(97.3,237.1)))*43758.545))*smoothstep(.1,.4,h);
 c=mix(c,mix(vec3(.098,.128,.225),vec3(.008,.012,.06),h)+vec3(stars)+vec3(.85,.92,1.)*smoothstep(.997,.998,s),night);
 gl_FragColor=vec4(c,1.);''')
s=s.replace('scene.add(sky,new T.HemisphereLight(0xfff8ed,0xb3b7ef,1.48))','const hemi=new T.HemisphereLight(0xfff8ed,0xb3b7ef,1.48);scene.add(sky,hemi)')
s=s.replace(' batch(land)',''' // Suspended pennants and iron lanterns over the main street.
 for(let z of [-2.6,17])for(let j=-8;j<=8;j++){
 let x=j*.58,y=3.55+.034*x*x
 make(land,beam,x,y,z,.63,.04,.04,box,x*.068)
 if(j%2)make(land,j%3?0xba4431:0xf9ba50,x,y-.29,z,.23,.55,.048,cone,Math.PI)
 }
 batch(land)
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
 ''')
s=s.replace(' return (w,dt)=>{wind.rotation.z+=dt*.37;', ''' const orchard=group(scene),walk=group(scene),watch=group(scene)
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
 upgrades.push(orchard,walk,watch)
 return (w,dt)=>{
 let day=(w.time/9+8)%24,night=T.MathUtils.smoothstep(Math.abs(day-12),5,8)
 sky.material.uniforms.night.value=night;sun.color.copy(warm).lerp(blue,night)
 sun.intensity=2.36-night*1.34;hemi.intensity=1.48-night*.79
 hemi.color.setHex(0xfff8ed).lerp(blue,night*.66);scene.fog.color.copy(haze).lerp(dusk,night)
 lightPool.intensity=night*43;gleam.visible=night>.18
 motes.material.opacity=.24+night*.76;motes.position.set(Math.sin(w.time*.43),Math.cos(w.time*.82)*.37,Math.sin(w.time*.22))
 wind.rotation.z+=dt*.37;''')
open('valley.js','w').write(s)
