# Takes the pages of the prototype and fits them to the phone app.
import shutil,os,re,subprocess
A='/home/claude/prepo/';W=A+'www'
shutil.rmtree(W,ignore_errors=True);shutil.copytree('/home/claude/plansy',W)
s=open(W+'/app.js',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r("const save=()=>{if(!LIVE)return;","const save=()=>{if(!LIVE)return;if(NV)nvSync();")
r("async function wipeAll(){","async function wipeAll(){NV?.plan([]);")
r("pushon:()=>{S.me.push=1;re();","pushon:async()=>{if(NV&&!await NV.ask()){S.me.push=0;re();toast('Allow notifications for Plansy Trip in the phone settings');return NV.settings()}S.me.push=1;re();")
r("push:e=>{S.me.push=+e.checked;re();if(e.checked)A.pushon()}","push:e=>{if(e.checked)return A.pushon();S.me.push=0;re()}")
r("Messages drop in while the app is open. This test version cannot reach a closed phone. The finished app will.","Reminders from your own trips arrive even when the app is closed. News from friends starts with the finished app.")
r('''${ico('smartphone')}Show me</button>''','''${ico('smartphone')}Show me</button><button class="btn gls fit" data-a="ntest" data-v="one">Send me one</button><button class="btn gls fit" data-a="ntest" data-v="all">Send all six</button>''')
r("['trip','Trip countdown'","['trip','Trip countdown'")
r("no SMS, email or phone notification goes out","no SMS or email goes out. Reminders come from this phone itself")
for a,b in [("This browser has no room left to save","This phone has no room left to save"),("This file is not in this browser","This file is not on this phone"),("Kept only in this browser.","Kept only on this phone."),("stays in this browser, encrypted","stays on this phone, encrypted"),("open trips made in this browser","open trips made on this phone"),("films in this browser are erased","films on this phone are erased"),("This browser keeps pictures only until you close the page","This phone keeps pictures only until you close the app"),("is no longer in this browser","is no longer on this phone"),("Keep this page open.","Keep the app open."),("This browser cannot save films. Open the page in the newest Chrome or Safari.","Update “Android System WebView” in the Play Store, then try again."),("This browser cannot keep a key safely","This phone cannot keep a key safely"),("Use the newest Chrome, Safari or Edge.","Update “Android System WebView” in the Play Store."),("About this prototype","About this test app"),("return`${b} on ${","return`${window.NATIVE?'Plansy Trip app':b} on ${")]:
    assert a in s,a;s=s.replace(a,b)
a="window.claude?.hot?.ready?window.claude.hot.ready(start):start();";assert s.count(a)==1
i=s.index("if(location.hostname=='127.0.0.1')Object.assign(window,{__rows");s=s[:i]+open(A+'src/phone.js',encoding='utf8').read()+s[i:]
open(W+'/app.js','w',encoding='utf8').write(s)
h=open(W+'/index.html',encoding='utf8').read()
a='<script src="data.js"></script>';assert h.count(a)==1;h=h.replace(a,'<script src="native.js"></script>\n'+a)
h=re.sub(r'<meta name="claude:[^>]*>\n?','',h);open(W+'/index.html','w',encoding='utf8').write(h)
subprocess.run(['npx','esbuild','src/native.js','--bundle','--format=iife','--target=chrome100','--minify','--outfile=www/native.js'],cwd=A,check=True)
subprocess.run(['node','--check',W+'/app.js'],check=True)
