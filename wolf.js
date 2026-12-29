import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// A separate articulated wolf skull and brush tail on the humanoid armature.
const fur=0x394664,silver=0x7487a1,cream=0xffe6c0,coal=0x161623,copper=0xd68148
function sculpture(parent,build){
 const pieces=[]
 function part(color,x,y,z,rx,ry,rz,roll=0,tip=false,pitch=0){
 let mesh=tip?new T.ConeGeometry(1,2,6).toNonIndexed():new T.DodecahedronGeometry()
 mesh.scale(rx,ry,rz);mesh.rotateX(pitch);mesh.rotateZ(roll);mesh.translate(x,y,z)
 let c=new T.Color(color),a=new Float32Array(mesh.attributes.position.count*3)
 for(let i=0;i<a.length;i+=3)c.toArray(a,i)
 mesh.setAttribute('color',new T.BufferAttribute(a,3));pieces.push(mesh)
 }
 build(part)
 let m=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,flatShading:true}))
 m.castShadow=m.receiveShadow=true;parent.add(m);return m
}
export function wolf(rig){
 rig.traverse(m=>{
 if(!m.isMesh)return
 if(/head|cape|hat/i.test(m.name))m.visible=false
 if(m.isSkinnedMesh&&/arm|leg/i.test(m.name))m.material=new T.MeshStandardMaterial({color:fur,flatShading:true})
 })
 const skull=rig.getObjectByName('head'),hips=rig.getObjectByName('hips')
 sculpture(skull,P=>{
 P(fur,0,.31,0,.49,.48,.43)
 P(silver,0,.36,.18,.42,.37,.31)
 for(let s of [-1,1]){
 P(fur,s*.315,.70,-.04,.23,.34,.19,-s*.26,true)
 P(copper,s*.32,.73,.061,.133,.21,.105,-s*.26,true)
 P(silver,s*.39,.27,.025,.193,.32,.26,s*.76,true)
 P(fur,s*.38,.095,.03,.22,.355,.26,s*2.65,true)
 P(cream,s*.29,.145,.19,.212,.264,.213,s*2.64,true)
 P(coal,s*.189,.354,.402,.144,.092,.06,s*.22)
 P(0xffbc24,s*.178,.35,.451,.071,.059,.032)
 P(coal,s*.171,.35,.477,.022,.044,.011)
 P(fur,s*.192,.46,.375,.195,.066,.086,s*.29)
 P(cream,s*.134,.17,.475,.158,.127,.18)
 P(0xfff3dc,s*.172,.065,.564,.035,.085,.042,Math.PI,true)
 }
 P(coal,0,.089,.451,.207,.078,.17)
 P(cream,0,.036,.392,.21,.087,.2)
 P(silver,0,.282,.445,.161,.17,.196)
 P(coal,0,.251,.61,.156,.103,.102)
 P(0x62647a,0,.297,.681,.076,.018,.022)
 P(cream,0,-.084,.258,.227,.215,.157,Math.PI,true)
 })
 let tail=sculpture(hips,P=>{
 P(fur,0,0,-.21,.138,.15,.33,0,false,.29)
 P(silver,0,.11,-.52,.18,.20,.34,0,false,.4)
 P(cream,0,.29,-.784,.17,.265,.17,0,true,-.89)
 })
 tail.position.set(0,.11,-.14)
 return (t,running)=>{tail.rotation.y=Math.sin(t*(running?9:3))*.33;tail.rotation.x=running?.22:-.39}
}
