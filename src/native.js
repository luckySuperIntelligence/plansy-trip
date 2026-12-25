// The bridge between the Plansy Trip pages and the phone.
import {registerPlugin,Capacitor} from '@capacitor/core';
import {LocalNotifications as LN} from '@capacitor/local-notifications';
import {Filesystem as FS,Directory} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
import {App} from '@capacitor/app';
if(Capacitor.isNativePlatform()){
const Phone=registerPlugin('Phone'),OUT='out',STEP=3*512*1024;
const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(r.error);r.readAsDataURL(b)});
// a file leaves the app through its private cache, piece by piece, so long films do not fill the memory
async function put(name,blob){const path=`${OUT}/${name}`;for(let i=0;i<blob.size||!i;i+=STEP){const data=await b64(blob.slice(i,i+STEP));const o={path,data,directory:Directory.Cache,recursive:true};i?await FS.appendFile(o):await FS.writeFile(o)}return(await FS.getUri({path,directory:Directory.Cache})).uri}
const drop=name=>FS.deleteFile({path:`${OUT}/${name}`,directory:Directory.Cache}).catch(()=>{});
FS.rmdir({path:OUT,directory:Directory.Cache,recursive:true}).catch(()=>{});
const safe=n=>n.replace(/[\/\\:*?"<>|\x00-\x1f]/g,'').slice(0,90)||'Plansy Trip';
async function save(name,data){name=safe(name);const blob=data instanceof Blob?data:new Blob([data]);try{const uri=await put(name,blob);await Phone.save({uri,name,mime:blob.type.split(';')[0]||'application/octet-stream'})}finally{drop(name)}}
// the pages ask for these in the same way as in a browser
window.claude={use:async k=>k=='downloads'?{save:({filename,data})=>save(filename,data)}:null};
navigator.canShare=()=>true;
navigator.share=async({files,title,text,url})=>{try{const f=[];for(const x of files||[])f.push(await put(safe(x.name),x));await Share.share({title,text,url,...(f.length?{files:f}:{})})}catch(e){if(/cancel/i.test(e?.message||''))throw new DOMException('closed','AbortError');throw e}};
const wl={request:async()=>{await Phone.awake({on:true});return{release:async()=>Phone.awake({on:false})}}};
try{Object.defineProperty(navigator,'wakeLock',{value:wl,configurable:true})}catch{}
const CH={trip:['Trip countdown',4],job:['Your tasks',4],inv:['Invites',4],grp:['Group updates',4],pts:['Memories and points',3],fun:['Fun ideas',3],acc:['Your account',3]};
const chans=Promise.all(Object.entries(CH).map(([id,[name,importance]])=>LN.createChannel({id,name,importance,visibility:0,lights:true}).catch(()=>{})));
const item=x=>({id:x.id,title:x.t,body:x.b,largeBody:x.b,channelId:x.c,smallIcon:'ic_stat_plansy',iconColor:'#2447F0',schedule:{at:new Date(x.at),allowWhileIdle:true},isExactNotification:true,autoCancel:true,extra:{to:x.to,k:x.k}});
const IOS=Capacitor.getPlatform()=='ios';// an iPhone keeps at most 64 waiting messages
const TEST=2100000000;let last='',busy=Promise.resolve();
const allowed=async()=>(await LN.checkPermissions()).display=='granted';
window.NATIVE={
  allowed,ask:async()=>await allowed()||(await LN.requestPermissions()).display=='granted',
  settings:()=>Phone.settings(),
  // replaces everything that waits on the phone with the newest list
  plan:L=>{if(IOS)L=L.slice(0,54);const key=JSON.stringify(L);if(key==last)return busy;last=key;return busy=busy.then(async()=>{await chans;const P=(await LN.getPending()).notifications.filter(n=>n.id<TEST);if(P.length)await LN.cancel({notifications:P.map(n=>({id:n.id}))});if(L.length&&await allowed())await LN.schedule({notifications:L.map(item)})}).catch(()=>{last=''})},
  test:async L=>{await chans;await LN.schedule({notifications:L.map((x,i)=>item({...x,id:TEST+(Date.now()/1e3+i|0)%4e7}))})},
  pending:async()=>(await LN.getPending()).notifications,
  // rings while the app is open: the page shows its own message instead
  here:f=>LN.addListener('localNotificationReceived',n=>{if(document.hidden||n.id>=TEST)return;LN.removeDeliveredNotifications({notifications:[n]}).catch(()=>{});f()}),
  tap:f=>LN.addListener('localNotificationActionPerformed',e=>{const x=e.notification.extra||{};if(x.to)f(x.to,x.k||'')}),
  back:f=>App.addListener('backButton',f),hide:()=>App.minimizeApp()
};
}
