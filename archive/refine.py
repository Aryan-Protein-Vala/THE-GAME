p='realm.mjs'
s=open(p).read().replace('x:0,z:8,k','x:0,z:16,k').replace('[-5,9],[6,12]','[-4,9],[5,10]').replace("x:i*2-9,z:3+i%3*2","x:[-15,14,-19,-9,16,9,-22,22,-6,7][i],z:[5,2,11,0,16,1,16,12,4,5][i]").replace("dest:-1,load:0","dest:-1,load:0,purse:0").replace('secret:0,smith:0','secret:0,craft:0,smith:0').replace("if(p.secret===1)target=a[4]","if(p.secret===1)target=a[4]\n if(p.craft===1&&p.secret!==1)target=a[3]")
s=s.replace("if(w.phase)return s('A blade", "if(w.phase||c.Guild<6)return s('A blade")
s=s.replace("s('Tempered blade • Permanent +1 damage')","if(!p.craft){p.craft=1;s('Hidden craft • Quench the blade at the Sunwell')}else s('Tempered blade • +1 damage')")
s=s.replace("p.hp=6\n if(p.kills","p.hp=p.craft?8:6\n if(p.craft===1){p.craft=2;s('Wellsteel • Maximum health increased to 8');record(w,id+' discovered wellsteel.');break}\n if(p.kills")
s=s.replace("p.z=4;p.hp=6","p.z=4;p.hp=p.craft===2?8:6")
s=s.replace("if(i===3&&w.phase===1){b.x=-9+18*(1-w.clock/5);b.z=-1;b.moving=2;b.yaw=Math.PI/2;b.dest=-1;continue}","""if(i===3){
 b.yaw=w.phase===1?Math.PI/2:-Math.PI/2;b.z=-1
 if(w.phase===1){b.x=-9+18*(1-w.clock/5);b.moving=2}
 else if(b.x>-9){b.x=Math.max(-9,b.x-2.8*dt);b.moving=1}else b.yaw=0
 continue
 }
 if(i===7){
 let v=w.phase===4?1-w.clock/5:w.phase===3?0:Math.max(0,(b.x-9)/12-dt*.26)
 if(w.phase===2)v=Math.max(0,(b.x-9)/12-dt*.46)
 b.moving=Math.abs(9+12*v-b.x)>.001?2:0;b.yaw=w.phase===4?.67:-2.47
 b.x=9+12*v;b.z=15*v;continue
 }""").replace("b.dest=b.load?4:","b.dest=b.purse?5:b.load?4:")
s=s.replace("b.load=0;w.trade++;record(w,b.name+' supplied the guild • '+w.trade+' village shipments.')","""b.load=0;w.trade++
 if(w.cash.Guild>6){w.cash.Guild--;b.purse++;record(w,b.name+' earned 1 crown for a guild shipment.')}""")
s=s.replace('b.dest=-1;b.wait=1+',"""if(b.purse&&b.dest===5){w.cash.Smith+=b.purse;b.purse=0
 w.cash.Smith--;w.cash.Guild++;record(w,b.name+' bought tools. Smith paid the guild for ore.')}
 b.dest=-1;b.wait=1+""")
s=s.replace("if(p.act)p.moving=0","if(p.act)p.moving=0")
s=s.replace("if(p.left<=0){p.act='';p.moving=0","if(p.left<=0){p.act='';p.moving=0")
s=s.replace("let a=u.x||0,b=u.z||0,len=Math.hypot(a,b)","let a=u.x||0,b=u.z||0,len=Math.hypot(a,b)")
open(p,'w').write(s)
p='game.js';s=open(p).read().replace("m.visible=false;if(m.name","m.visible=m.name.endsWith('_Cape')||(!npc&&m.name==='Knight_Helmet');if(m.name")
s=s.replace("let pick=group(slot||root)","""let head=rig.getObjectByName('head')
 if(head&&i===2){
 for(let side of [-1,1]){let ear=new T.Mesh(new T.ConeGeometry(.145,.42,5),new T.MeshStandardMaterial({color:0x8f4328}));ear.position.set(side*.25,.66,0);ear.rotation.z=-side*.38;head.add(ear)}
 }
 let pick=group(slot||root)""")
s=s.replace("pick.visible=false","if(weapon&&slot){pick.position.copy(weapon.position);pick.quaternion.copy(weapon.quaternion)};pick.visible=false")
s=s.replace("p.hp/6*100","p.hp/(p.craft===2?8:6)*100").replace("p.secret===1?'Hidden oath'","p.craft===1&&p.secret!==1?'Hidden craft':p.secret===1?'Hidden oath'").replace("'North bell':'Defeat the guardian'","Sunwell:'Quench your blade','North bell':w.foes[6].dead?'Ring the bell':'Defeat the guardian'")
s=s.replace("...w.cash,...Object.fromEntries","...w.cash,Villagers:w.bots.reduce((n,b)=>n+b.purse,0),...Object.fromEntries")
s=s.replace("p.act||(p.moving","p.act||(p.moving")
s=s.replace("if(playing&&!paused){","if(playing&&!paused){")
s=s.replace("let u={x:x*Math.cos(yaw)","let u={x:x*Math.cos(yaw)")
s=s.replace("p.msg:'';","p.msg:'';")
s=s.replace("if(p.hit&&!this.didHit","if(p.hit&&!this.didHit")
s=s.replace("animate(b.name,b,dt,true)","animate(b.name,b,dt,i!==7)")
s=s.replace("let d=zoom,dx","let d=zoom,dx")
s=s.replace("if(!clear(pos.x+dx*l,pos.z+dz*l,.05))","if(Math.max(Math.abs(pos.x+dx*l),Math.abs(pos.z+dz*l))<34.9&&!clear(pos.x+dx*l,pos.z+dz*l,.05))")
s=s.replace("if(p.hit&&!this.didHit&&a!=='roll'&&a!=='use')","if(p.hit&&!this.didHit&&a!=='roll'&&a!=='use')")
open(p,'w').write(s)
