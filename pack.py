import json,struct,glob,base64
models=[]
for f in ['Knight','Rogue_Hooded','Barbarian','Mage']:
 b=open('assets/'+f+'.glb','rb').read()
 n=struct.unpack_from('<I',b,12)[0];d=json.loads(b[20:20+n]);data=b[28+n:]
 d['animations']=[a for a in d['animations'] if a['name'] in ('Idle','Running_A','Walking_A','PickUp','Interact','1H_Melee_Attack_Chop','1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Slice_Horizontal','Dodge_Forward','Cheer','Hit_A')]
 acc=[];views=[];out=bytearray()
 def view(i):
  v=d['bufferViews'][i].copy();off=v.get('byteOffset',0);v['byteOffset']=len(out);views.append(v)
  out.extend(data[off:off+v['byteLength']]);out.extend(bytes(-len(out)%4));return len(views)-1
 ids={}
 def add(i):
  if i in ids:return ids[i]
  a=d['accessors'][i].copy();a['bufferView']=view(a['bufferView']);ids[i]=len(acc);acc.append(a);return ids[i]
 for m in d['meshes']:
  for p in m['primitives']:
   for k in p['attributes']:p['attributes'][k]=add(p['attributes'][k])
   if 'indices'in p:p['indices']=add(p['indices'])
 for a in d['animations']:
  for s in a['samplers']:
   for k in ['input','output']:s[k]=add(s[k])
 for s in d['skins']:s['inverseBindMatrices']=add(s['inverseBindMatrices'])
 for i in d['images']:i['bufferView']=view(i['bufferView'])
 d['accessors']=acc;d['bufferViews']=views;d['buffers'][0]['byteLength']=len(out)
 j=json.dumps(d,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
 models.append(base64.b64encode(struct.pack('<4sIII4s',b'glTF',2,28+len(out)+len(j),len(j),b'JSON')+j+struct.pack('<I4s',len(out),b'BIN\0')+out).decode())
json.dump(models,open('models.json','w'))
