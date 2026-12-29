import {groundY} from './map.mjs'
import * as T from 'three'
export function oathEffects(scene){
 const rays=[]
 const ring=new T.RingGeometry(.94,1,64)
 function wave(){
 let m=new T.Mesh(ring,new T.MeshBasicMaterial({color:0x88fff1,side:T.DoubleSide,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 m.rotation.x=-Math.PI/2;scene.add(m);rays.push(m);return m
 }
 const a=new Float32Array(72*3*5),colors=new Float32Array(a.length)
 for(let i=0;i<360;i++)new T.Color([0xffc441,0x3ffffa,0xff8570,0xf2baff,0xfffeb8][Math.floor(i/72)]).toArray(colors,i*3)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(a,3));geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const sparks=new T.Points(geo,new T.PointsMaterial({size:.24,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 sparks.frustumCulled=false;scene.add(sparks)
 return w=>{
 let n=0
 for(let p of Object.values(w.players)){
 if(!(p.pulse>w.time))continue
 for(let i=0;i<3;i++){
 let m=rays[n++]||wave(),v=Math.max(0,(1.1-(p.pulse-w.time)-i*.12)/.86)
 m.visible=true;m.position.set(p.px,groundY(p.px,p.pz)+.12+i*.08,p.pz);m.scale.setScalar(Math.min(1,v)*7);m.material.opacity=Math.max(0,1-v)
 }
 }
 for(let i=n;i<rays.length;i++)rays[i].visible=false
 sparks.visible=w.festival>w.time
 if(!sparks.visible)return
 for(let i=0;i<360;i++){
 let j=Math.floor(i/72),v=(w.time*.56+j*.22)%1,r=v*6*Math.sin(i*11.71)
 a[3*i]=Math.sin(i*2.4)*r+6*(j-2)
 a[3*i+1]=9+j%3*2+Math.cos(i*11.71)*6*v-5*v*v
 a[3*i+2]=-11-(j%2)*14+Math.cos(i*2.4)*r
 }
 geo.attributes.position.needsUpdate=true
 }
}
