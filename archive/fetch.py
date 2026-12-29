import json,urllib.request as u,urllib.parse as p,os
repo='KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0'
if not os.path.exists('tree.json'):u.urlretrieve('https://api.github.com/repos/'+repo+'/git/trees/main?recursive=1','tree.json')
tree=json.load(open('tree.json'))['tree']
