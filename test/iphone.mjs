// The Mac side: answers the test page, takes pictures, opens and closes the app on a virtual iPhone.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {execSync} from 'node:child_process';
const ID='com.plansytrip.test',[,,APP,WEB]=process.argv,sh=c=>{try{return execSync(c,{encoding:'utf8',maxBuffer:6e7,stdio:['ignore','pipe','pipe'],timeout:3e5})}catch(e){return'ERR '+(e.stdout||'')+(e.stderr||e.message)}},W=ms=>new Promise(r=>setTimeout(r,ms));
fs.mkdirSync('out',{recursive:true});let bad=0,n=0,phase='',done=null;const R=[],log=t=>{console.log(t);R.push(t);if(t.startsWith('FAIL'))bad++;fs.writeFileSync('out/check.txt',R.join('\n'))};
const L=JSON.parse(sh('xcrun simctl list devices available -j')).devices,run=Object.keys(L).filter(k=>/iOS-/.test(k)&&L[k].some(d=>/iPhone/.test(d.name))).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).pop(),dev=L[run].find(d=>/iPhone \d+$/.test(d.name))||L[run].find(d=>/iPhone/.test(d.name));log(`virtual phone: ${dev.name}, ${run.split('.').pop()}`);const U=dev.udid,sim=c=>sh('xcrun simctl '+c);
const shot=k=>sim(`io ${U} screenshot out/${String(++n).padStart(2,'0')}-${k.replace(/[^\w-]/g,'')}.png`);
const T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json','.woff2':'font/woff2'};
http.createServer(async(q,s)=>{const u=new URL(q.url,'http://x'),e=(t='ok')=>{s.writeHead(200,{'Access-Control-Allow-Origin':'*','Cache-Control':'no-store','Content-Type':'text/plain'});s.end(t)};
 if(u.pathname=='/phase')return e(phase);if(u.pathname=='/log'){log(u.searchParams.get('t'));return e()}if(u.pathname=='/shot'){shot(u.searchParams.get('n'));return e()}if(u.pathname=='/done'){e();return done?.()}
 if(u.pathname=='/photos')return e(sh(`find ~/Library/Developer/CoreSimulator/Devices/${U}/data/Media/DCIM -type f -newer out/start | grep -iE "mov|mp4"`).trim().startsWith('ERR')?'none':'film '+sh(`find ~/Library/Developer/CoreSimulator/Devices/${U}/data/Media/DCIM -type f -newer out/start -exec ls -la {} +`).trim().split('/').slice(-1));
 if(u.pathname=='/ring'){e();await W(1500);sim(`launch ${U} com.apple.Preferences`);await W(11500);shot('message-on-phone');await W(5000);shot('message-on-phone2');sim(`launch ${U} ${ID}`);return}
 const f=path.join(WEB,u.pathname=='/'?'index.html':path.normalize(u.pathname));if(!fs.existsSync(f)||!f.startsWith(path.normalize(WEB))){if(u.pathname=='/self.js'){s.writeHead(200,{'Content-Type':'text/javascript'});return s.end(fs.readFileSync('test/self.js'))}s.writeHead(404);return s.end()}let b=fs.readFileSync(f);if(f.endsWith('index.html'))b=String(b).replace('</body>','<script src="self.js"></script></body>');s.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});s.end(b)}).listen(8099);
const until=ms=>new Promise(r=>{const t=setTimeout(()=>{log('FAIL '+phase+' took too long');shot(phase+'-stuck');r()},ms);done=()=>{clearTimeout(t);r()}});
fs.writeFileSync('out/start','');sim(`boot ${U}`);sim(`bootstatus ${U} -b`);await W(8000);
log(sim(`install ${U} "${APP}"`)||'installed');sim(`privacy ${U} grant photos-add ${ID}`);log('notifications '+(sh(`applesimutils --byId ${U} --bundle ${ID} --setPermissions "notifications=YES"`).trim().slice(0,200)||'allowed'));await W(5000);
phase='app1';let p=until(9e5);log(sim(`launch ${U} ${ID}`).trim());await W(1200);shot('opening');await p;
sim(`terminate ${U} ${ID}`);await W(2000);phase='app2';p=until(9e4);sim(`launch ${U} ${ID}`);await p;sim(`terminate ${U} ${ID}`);
phase='web1';p=until(9e5);log(sim(`openurl ${U} http://localhost:8099/`)||'Safari opened');await p;
phase='web2';p=until(9e4);sim(`terminate ${U} com.apple.mobilesafari`);await W(2000);sim(`openurl ${U} http://localhost:8099/`);await p;
fs.writeFileSync('out/phone.txt',sim(`spawn ${U} log show --last 25m --style compact --predicate 'process == "App" AND messageType >= 16'`).split('\n').slice(-60).join('\n'));
log(bad?bad+' problems':'all fine');process.exit(bad?1:0);
