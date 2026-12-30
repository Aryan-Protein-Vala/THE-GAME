import * as T from 'three'
const brass=0xf2ae49,iron=0x344056,steel=0x8294ac,leather=0x71391e,ice=0x64faff
const cube=new T.BoxGeometry(),gem=new T.OctahedronGeometry(),ring=new T.TorusGeometry(1,.065,6,28),spike=new T.ConeGeometry(1,2,6),stone=new T.DodecahedronGeometry()
const palette=new Map()
function piece(parent,c,x,y,z,w,h,d,shape=cube,angle=0,glow=0){
 const key=c+'-'+glow
 if(!palette.has(key))palette.set(key,new T.MeshStandardMaterial({color:c,flatShading:true,emissive:glow,metalness:c===brass?.36:.13,roughness:.55}))
 const m=new T.Mesh(shape,palette.get(key))
 m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=angle;m.castShadow=true;parent.add(m)
 return m
}
function kit(parent){
 const g=new T.Group();parent.add(g);return g
}
export function regalia(rig,k,npc){
 const right=rig.getObjectByName('handslotr'),left=rig.getObjectByName('handslotl'),head=rig.getObjectByName('head')
 if(!right||!left)return ()=>{}
 const main=kit(right),off=kit(left)
 const hand=(g,...v)=>piece(g,...v)
 let focus,halo,stars=[]
 if(k===0){
 const shield=rig.getObjectByName('Badge_Shield')
 if(shield&&!npc){shield.visible=true;shield.scale.setScalar(1.16)}
 }else if(k===1){
 for(const s of [-1,1])piece(head,0xe4ba93,s*.51,.34,.1,.127,.32,.1,spike,-s*.98)
 piece(head,brass,0,.5,.44,.135,.13,.038,cube,Math.PI/4)
 piece(head,ice,0,.5,.478,.08,.11,.035,gem,0,0x106c98)
 hand(main,0x343459,0,.18,0,.066,1.72,.066)
 for(let y of [-.61,-.15,.17,.73,.82])hand(main,brass,0,y,0,.105,.047,.105)
 for(let s of [-1,1]){
 hand(main,brass,s*.12,.91,0,.06,.39,.07,cube,-s*.65)
 hand(main,0x779cea,s*.2,1.12,0,.065,.19,.065,spike,s*.24)
 }
 focus=hand(main,ice,0,1.16,0,.125,.245,.125,gem,0,0x179cc8)
 halo=hand(main,0xcbefff,0,1.16,0,.28,.28,.28,ring,0,0x347fde)
 for(let i=0;i<5;i++)stars.push(hand(off,ice,0,0,0,.04,.04,.04,gem,0,0x129ad2))
 }else if(k===2){
 for(const g of [main,off]){
 hand(g,0x394664,0,.035,0,.217,.215,.215,stone)
 for(let j=-1;j<=1;j++)hand(g,0xffebc2,j*.104,.225,.04,.055,.168,.071,spike,-j*.135)
 hand(g,0xa46436,0,-.077,0,.35,.083,.36)
 }
 }else{
 const cape=rig.getObjectByName('Mage_Cape');if(cape)cape.visible=false
 for(const s of [-1,1]){
 piece(head,brass,s*.17,.58,.452,.153,.153,.153,ring)
 piece(head,iron,s*.17,.58,.439,.145,.145,.052,stone)
 piece(head,0x96d6e2,s*.17,.58,.489,.095,.095,.024,stone)
 }
 piece(head,brass,0,.58,.449,.12,.033,.038)
 rig.traverse(m=>{if(m.isSkinnedMesh&&/Body|Arm/.test(m.name))m.material=new T.MeshStandardMaterial({color:leather,flatShading:true})})
 for(let j=-2;j<=2;j++){
 const y=.05+.033*Math.abs(j)
 piece(head,j%2?0xb14e1c:0x8a3619,j*.124,y,.356-Math.abs(j)*.045,.135,.245,.124,stone,j*.14)
 piece(head,brass,j*.124,y-.107,.418-Math.abs(j)*.045,.101,.048,.079,cube,j*.14)
 }
 hand(main,leather,0,.26,0,.09,1.13,.09)
 for(let y of [-.26,-.13,.17,.47,.57,.94])hand(main,brass,0,y,0,.132,.06,.132)
 hand(main,iron,0,.77,0,.76,.39,.38)
 for(let s of [-1,1]){
 hand(main,steel,s*.354,.77,0,.16,.426,.418)
 hand(main,brass,s*.236,.77,0,.055,.414,.401)
 hand(main,brass,0,.77,s*.201,.224,.224,.026,cube,Math.PI/4)
 hand(main,0xffd067,0,.77,s*.22,.13,.13,.02,cube,Math.PI/4,0xff5310)
 }
 }
 const direction=new T.Vector3(),up=new T.Vector3(0,1,0),inv=new T.Quaternion(),pose=new T.Quaternion()
 return (p,t)=>{
 if(k===0&&!npc){const shield=rig.getObjectByName('Badge_Shield');if(shield)shield.visible=!p.carrying}
 main.visible=off.visible=!p.carrying&&!npc&&p.act!=='use'&&p.act!=='social'&&(k===3||p.act!=='mine'&&p.act!=='hammer')
 if((k===1||k===3)&&main.visible){
 right.getWorldQuaternion(inv).invert()
 direction.set(k===1?-.2:-.42,1,.26).applyQuaternion(rig.parent.quaternion).applyQuaternion(inv).normalize()
 pose.setFromUnitVectors(up,direction)
 if(p.act?.startsWith('attack')||p.act==='mine'||p.act==='hammer')pose.identity()
 main.quaternion.slerp(pose,p.act?.startsWith('attack')?.6:.34)
 }
 if(focus){
 focus.rotation.y=t*2;halo.rotation.y=t
 for(const [i,m] of stars.entries()){
 const a=t*2+i*1.257;m.position.set(.22*Math.cos(a),.23+.08*Math.sin(a*2),.22*Math.sin(a))
 }
 }
 }
}

// Solve shoulder and elbow rotations in parent space after sampling the walk clip.
export function carryPose(rig){
 const arms=['l','r'].map(side=>['upperarm','lowerarm','hand'].map(n=>rig.getObjectByName(n+side)))
 const a=new T.Vector3(),d=new T.Vector3(),origin=new T.Vector3(),target=new T.Vector3(),inverse=new T.Quaternion(),swing=new T.Quaternion()
 return ()=>{
 for(const [i,chain] of arms.entries()){
 const hand=chain[2]
 if(chain.some(v=>!v))continue
 target.set((i?-.44:.44),1.06,.64)
 rig.localToWorld(target)
 for(let j=0;j<4;j++)for(const joint of [chain[1],chain[0]]){
 joint.getWorldPosition(origin);joint.parent.getWorldQuaternion(inverse).invert()
 hand.getWorldPosition(a).sub(origin).applyQuaternion(inverse).normalize()
 d.copy(target).sub(origin).applyQuaternion(inverse).normalize()
 joint.quaternion.premultiply(swing.setFromUnitVectors(a,d))
 }
 }
 }
}
