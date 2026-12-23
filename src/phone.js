/* ---------- on a real phone ---------- */
const NV=window.NATIVE;let nvT=0;
function nvSync(){clearTimeout(nvT);nvT=setTimeout(()=>{if(!LIVE)return;const now=Date.now(),perDay={};let L=[];if(S.in&&S.me&&S.me.push===1){const D=new Set(nt().done);L=dueAll().filter(x=>x.at>now+5e3&&!D.has(x.id)).filter(x=>{const d=iso(new Date(x.at));return(perDay[d]=(perDay[d]||0)+1)<=3}).slice(0,60).map(x=>({id:hashN(x.id)%2000000000,k:x.id,at:x.at,to:x.to,c:x.c,t:S.me.hidel?'Plansy Trip':x.t,b:S.me.hidel?'New update':x.b}))}NV.plan(L)},900)}
if(NV){
  NV.here(()=>announce(sweep(Date.now())));
  NV.tap((to,k)=>{const t0=Date.now(),w=setInterval(()=>{if(Date.now()-t0>6e5)return clearInterval(w);if(!LIVE||!S.in||!$('.nav,.pad'))return;clearInterval(w);cineOff();shut();A.nopen({dataset:{k}},to)},250)});
  NV.back(()=>{if(cine.open)return A.mstop();if(sheet.open)return shut();const h=location.hash.slice(1);if(!LIVE||!S.in&&/^(intro|start)?$/.test(h)||h=='home')return NV.hide();if(h=='new'&&S.d)return A.prev();history.length>1?history.back():go('home')});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&LIVE&&S.in){announce(sweep(Date.now()));nvSync()}});
}
A.ntest=async(e,v)=>{if(!await NV.ask()){toast('Allow notifications for Plansy Trip first');return NV.settings()}const n=Date.now(),L=v=='all'?NOTE.map(q=>q[0]):[['trip','grp','job','fun','inv','pts'][n%6]];await NV.test(L.map((c,i)=>{const x=sampleOf(c);return{...x,t:S.me.hidel?'Plansy Trip':x.t,b:S.me.hidel?'New update':x.b,at:n+1e4+i*3500}}));open(shTop('Lock your phone now')+`<p>${L.length>1?'Six messages start':'A message comes'} in 10 seconds. Tap one to open its page.</p><button class="btn" data-a="shut">OK</button>`)};
