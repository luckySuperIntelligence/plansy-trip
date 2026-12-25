# Makes the home-screen version: python3 web/build.py <folder with the browser pages> <output folder>
import sys,os,shutil,json,hashlib,re
A,O=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__))+'/'
shutil.rmtree(O,ignore_errors=True);shutil.copytree(A,O)
for f in os.listdir(H):
    if f.endswith('.png') or f=='web.js':shutil.copy(H+f,O)
h=open(O+'/index.html',encoding='utf8').read();h=re.sub(r'<meta name="claude:[^>]*>\n?','',h)
def r(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
r('initial-scale=1,','initial-scale=1,maximum-scale=1,')
r('<title>Plansy Trip</title>','''<title>Plansy Trip</title>
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">
<meta name="apple-mobile-web-app-title" content="Plansy Trip"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="robots" content="noindex">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#12122b" media="(prefers-color-scheme:dark)">''')
r('<script src="data.js"></script>','<script src="web.js"></script>\n<script src="data.js"></script>')
f=open(O+'/film.js',encoding='utf8').read()
for a,b in json.load(open(H+'film-fix.json',encoding='utf8')):
    assert f.count(a)==1,a;f=f.replace(a,b)
open(O+'/film.js','w',encoding='utf8').write(f)
open(O+'/index.html','w',encoding='utf8').write(h)
json.dump({'name':'Plansy Trip','short_name':'Plansy Trip','description':'Plan trips together. Test version.','id':'./','start_url':'./','scope':'./','display':'standalone','orientation':'portrait','background_color':'#ffffff','theme_color':'#2447f0','icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'}]},open(O+'/manifest.webmanifest','w'))
F=sorted(os.path.relpath(os.path.join(d,f),O) for d,_,L in os.walk(O) for f in L);V=hashlib.sha256(b''.join(open(O+'/'+f,'rb').read() for f in F)).hexdigest()[:12]
open(O+'/sw.js','w').write('// keeps the app on the phone, so it opens without internet\nconst V="plansy-'+V+'",F='+json.dumps(['./']+F)+''';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plansy-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
''')
open(O+'/.nojekyll','w').close();print(len(F),'files, version',V)
