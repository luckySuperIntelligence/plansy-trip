// Plansy Trip artwork: the logo, and one drawing engine that makes every landscape in the app.
// drawScene(ctx, w, h, options) paints a place. The front page drives through all of them in one world.

const LOGO=(c='')=>`<svg class="logo ${c}" viewBox="0 0 120 120" role="img" aria-label="Plansy Trip logo"><defs><clipPath id="lgc"><rect width="120" height="120" rx="30"/></clipPath></defs><g clip-path="url(#lgc)"><rect width="120" height="120" fill="#2447f0"/><path d="M-10 92Q18 70 44 84T132 74V130H-10Z" fill="#12b5a6"/><path class="lr" pathLength="1" d="M6 128C34 122 41 106 41 88V55A24.500 24.500 0 1 1 65.500 79.500H60" fill="none" stroke="#fff" stroke-width="21" stroke-linecap="round"/><path d="M14 124C36 117 41 104 41 88V55A24.500 24.500 0 1 1 65.500 79.500H60" fill="none" stroke="#ff5a3c" stroke-width="3.400" stroke-dasharray="7 7" stroke-linecap="round"/><circle class="ls" cx="65.500" cy="55" r="10.500" fill="#ffc928"/></g></svg>`;

const J=['beach','mount','city','desert','snow','hills','lagoon','heritage'];
const SIGN={beach:'Goa',mount:'Manali',city:'Dubai',desert:'AlUla',snow:'Gulmarg',hills:'Munnar',lagoon:'Maldives',heritage:'Jaipur'};
// s1,s2 sky; sun; far; mid; gr ground; fg foreground; dk shadow of mid
const PAL={
beach:{s1:'#1fb6e6',s2:'#c9f5ee',sun:'#fff3b0',far:'#0e97bd',mid:'#13a67c',dk:'#0c7f68',gr:'#ffd98a',fg:'#f4b95a'},
mount:{s1:'#3f78f5',s2:'#d4e8ff',sun:'#ffffff',far:'#7c9cec',mid:'#2c9b6b',dk:'#1d7a57',gr:'#62c25a',fg:'#3f9f47'},
city:{s1:'#e8305f',s2:'#ffbe73',sun:'#ffe066',far:'#d8486f',mid:'#7a1f58',dk:'#5a1247',gr:'#a3335f',fg:'#4a0f3c'},
desert:{s1:'#ff8a33',s2:'#ffe9ad',sun:'#ffffff',far:'#f58f45',mid:'#d4532a',dk:'#ad3b1e',gr:'#f7bd68',fg:'#e2923f'},
snow:{s1:'#0d2f7c',s2:'#4cc3d1',sun:'#f7fbff',far:'#8fc4ec',mid:'#dff1ff',dk:'#b3d8f2',gr:'#ffffff',fg:'#d3ebfa'},
hills:{s1:'#ffb84d',s2:'#fff1c4',sun:'#ff7a45',far:'#8dc474',mid:'#3f9f4d',dk:'#2b7f40',gr:'#58b04f',fg:'#1f6c39'},
lagoon:{s1:'#00a6cf',s2:'#d2fff1',sun:'#fff8cf',far:'#12c2bd',mid:'#0c9aa5',dk:'#087c8b',gr:'#ffe7b8',fg:'#f7cb83'},
heritage:{s1:'#ff6f7d',s2:'#ffdcae',sun:'#fff0bf',far:'#f08b79',mid:'#d4574f',dk:'#b23c40',gr:'#f5ae66',fg:'#d98642'}};
const CREW=[{s:'#c98d63',h:'#23111a',c:'#ffc928'},{s:'#8d5a3b',h:'#160a10',c:'#12b5a6',l:1},{s:'#e8b98f',h:'#5a2b17',c:'#2447f0',b:1},{s:'#b87a50',h:'#23111a',c:'#ff8fb3',l:1},{s:'#dca77c',h:'#1b1b3a',c:'#fff',g:1}];

const rnd=(i,k=0)=>{const x=Math.sin(i*127.1+k*311.7+9.3)*43758.5453;return x-Math.floor(x)};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,k)=>{if(k<=0)return a;if(k>=1)return b;const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const mod=(a,n)=>((a%n)+n)%n;

function drawScene(c,w,h,o={}){
  const S=o.s||Math.max(.3,Math.min(h/430,w/330)),W=w/S,H=h/S,G=(o.gy||.72)*H,t=o.t||0,cam=o.cam||0,L=o.L||900,fx=o.b;
  c.save();c.setTransform(1,0,0,1,0,0);c.scale(S*(o.dpr||1),S*(o.dpr||1));
  const LS=o.list||J,LK=k=>CT[k]?.like||k,at=f=>fx||LS[mod(Math.floor(f),LS.length)],f=(cam+W*.45)/L,fr=f-Math.floor(f),k0=fr>.8?(fr-.8)/.2:0,k=fx?0:k0*k0*(3-2*k0),A=PAL[at(f)],B=PAL[at(f+1)],C=n=>mix(A[n],B[n],k);
  const bio=(x,p)=>at(((x+cam*p-W*.45)/p+W*.45)/L);
  const P=(pts,col)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()};
  const R=(x,y,a,b,col,r=0)=>{c.beginPath();c.roundRect(x,y,a,b,r);c.fillStyle=col;c.fill()};
  const O=(x,y,r,col,ry)=>{c.beginPath();c.ellipse(x,y,r,ry||r,0,0,7);c.fillStyle=col;c.fill()};
  const each=(p,step,m,fn,sd=0)=>{const a=Math.floor((cam*p-m)/step),z=Math.ceil((cam*p+W+m)/step);for(let i=a;i<=z;i++){const x=i*step+(rnd(i,sd)-.5)*step*.5-cam*p;const kk=bio(x,p);fn(x,i,LK(kk),kk)}};
  // sky
  const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,C('s1'));g.addColorStop(1,C('s2'));c.fillStyle=g;c.fillRect(0,0,W,H);
  const sx=W*(o.sx||.72),sy=G*(o.sy||.36);c.globalAlpha=.16;O(sx,sy,92,C('sun'));c.globalAlpha=.25;O(sx,sy,66,C('sun'));c.globalAlpha=1;O(sx,sy,44,C('sun'));
  const is=(q,a)=>a.includes(LK(q)),night=(is(at(f),['snow'])?1-k:0)+(is(at(f+1),['snow'])?k:0);
  if(night>0){c.globalAlpha=night;for(let i=0;i<46;i++)O(rnd(i,1)*W,rnd(i,2)*G*.7,.8+rnd(i,3)*1.4,'#fff');c.globalAlpha=night*.35;for(let j=0;j<3;j++){c.beginPath();for(let x=0;x<=W;x+=14)c.lineTo(x,G*.2+j*26+Math.sin(x/70+j+t*.4)*16);c.strokeStyle=['#7dffcf','#9be8ff','#c8ffb0'][j];c.lineWidth=15;c.lineJoin='round';c.stroke()}c.globalAlpha=1}
  // clouds, plane, balloons
  each(.08,210,90,(x,i,b)=>{const y=G*((o.low?.27:.14)+rnd(i,4)*.3);c.globalAlpha=b=='snow'?.18:.75;O(x,y,26,'#fff',13);O(x+22,y-8,22,'#fff',16);O(x+46,y,27,'#fff',12);c.globalAlpha=1});
  if(o.plane!==0){const px=mod(t*26+90,W+260)-130,py=G*(o.low?.27:.2)+Math.sin(t*.5)*6;c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.4;c.setLineDash([2,8]);c.lineCap='round';c.beginPath();c.moveTo(px-150,py+30);c.quadraticCurveTo(px-60,py+16,px-18,py+2);c.stroke();c.setLineDash([]);c.save();c.translate(px,py);c.rotate(-.14);c.fillStyle='#fff';c.beginPath();c.moveTo(22,0);c.quadraticCurveTo(14,-6,0,-5);c.lineTo(-12,-18);c.lineTo(-17,-18);c.lineTo(-10,-5);c.lineTo(-20,-4);c.lineTo(-26,-11);c.lineTo(-29,-11);c.lineTo(-26,0);c.lineTo(-29,9);c.lineTo(-26,9);c.lineTo(-20,3);c.lineTo(-9,4);c.lineTo(-15,18);c.lineTo(-10,18);c.lineTo(2,5);c.quadraticCurveTo(14,5,22,0);c.fill();c.restore()}
  each(.2,170,60,(x,i,b,kk)=>{if(CT[kk]?kk!='tr':b!='desert'&&b!='heritage')return;const y=G*(.2+rnd(i,6)*.3)+Math.sin(t*.7+i)*5,r=15+rnd(i,7)*11,q=[['#2447f0','#ffc928'],['#e8305f','#fff'],['#12b5a6','#ffc928']][mod(i,3)];O(x,y,r,q[0],r*1.1);O(x,y,r*.45,q[1],r*1.1);P([[x-r*.5,y+r*.95],[x+r*.5,y+r*.95],[x+r*.2,y+r*1.5],[x-r*.2,y+r*1.5]],q[0]);R(x-r*.22,y+r*1.62,r*.44,r*.34,'#7a3d1c',2)},3);
  // far layer
  const FB=G-34,hi=o.low?Math.max(.7,Math.min(1,(FB-72/S)/232)):1;c.fillStyle=C('far');c.fillRect(0,FB,W,60);
  each(.22,104,190,(x,i,b,kk)=>{const q=PAL[kk],z=rnd(i,8);
    if(b=='mount'||b=='snow'){const hh=(120+z*110)*hi,ww=hh*.95,tp=FB+4-hh;P([[x-ww,FB+6],[x,tp],[x+ww,FB+6]],q.far);P([[x,tp],[x+ww,FB+6],[x+ww*.22,FB+6],[x+ww*.1,tp+hh*.5]],mix(q.far,q.s1,.28));P([[x,tp],[x+ww*.27,tp+hh*.27],[x+ww*.12,tp+hh*.23],[x+ww*.02,tp+hh*.34],[x-ww*.12,tp+hh*.24],[x-ww*.26,tp+hh*.26]],'#fff')}
    else if(b=='city'){const ww=30+z*26,hh=60+rnd(i,9)*110;R(x,FB-hh,ww,hh+8,q.far);R(x+ww+3,FB-hh*.6,24,hh*.6+8,mix(q.far,q.s2,.2))}
    else if(b=='desert'){c.beginPath();c.moveTo(x-150,FB+8);c.quadraticCurveTo(x-10,FB-60-z*60,x+170,FB+8);c.fillStyle=q.far;c.fill()}
    else if(b=='hills'){O(x,FB+14,130,mix(q.far,q.s2,z*.35),70+z*50)}
    else if(b=='heritage'){const hh=46+z*30;R(x-70,FB-hh,140,hh+8,q.far);for(let j=-60;j<70;j+=24)R(x+j,FB-hh-9,14,12,q.far,3);O(x,FB-hh-6,22,q.far,26);R(x-1.5,FB-hh-46,3,20,q.far)}
    else if(mod(i,3)==0){O(x,FB+6,90,mix(q.far,q.mid,.55),22+z*16)}},11);
  if(is(at(f),['beach','lagoon'])||is(at(f+1),['beach','lagoon'])&&k>0){const a=(is(at(f),['beach','lagoon'])?1-k:0)+(is(at(f+1),['beach','lagoon'])?k:0);c.globalAlpha=a*.7;c.strokeStyle='#fff';c.lineWidth=1.8;c.lineCap='round';for(let i=0;i<14;i++){const x=mod(rnd(i,12)*W*1.4-cam*.22+Math.sin(t+i)*5,W*1.1),y=FB+8+rnd(i,13)*24;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+rnd(i,14)*22,y);c.stroke()}c.globalAlpha=1}
  each(.3,250,80,(x,i,b)=>{if(b!='beach'&&b!='lagoon')return;const y=FB+12+Math.sin(t*1.3+i)*1.5;P([[x-26,y],[x+26,y],[x+17,y+12],[x-18,y+12]],'#fff');P([[x-1,y-4],[x-1,y-56],[x-24,y-4]],'#ff5a3c');P([[x+3,y-4],[x+3,y-48],[x+22,y-4]],'#ffc928')},5);
  // middle layer
  const M=G+4;
  const palm=(x,y,hh,col,tr='#8a5230')=>{c.strokeStyle=tr;c.lineWidth=hh*.06;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+hh*.16,y-hh*.5,x+hh*.04,y-hh);c.stroke();const X=x+hh*.04,Y=y-hh,sw=Math.sin(t*1.2+x*.01)*.05;for(const[a,l]of[[-2.9,.5],[-2.3,.46],[-.8,.46],[-.2,.52],[.35,.4],[2.75,.4]]){const q=a+sw,ex=X+Math.cos(q)*hh*l,ey=Y+Math.sin(q)*hh*l*.75+hh*.12;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo((X+ex)/2,Math.min(Y,ey)-hh*.2,ex,ey);c.quadraticCurveTo((X+ex)/2,Math.min(Y,ey)-hh*.02,X,Y+hh*.03);c.fillStyle=col;c.fill()}O(X-2,Y+4,hh*.035,'#6b3a1e');O(X+4,Y+5,hh*.035,'#6b3a1e')};
  const pine=(x,y,hh,col,dk,sn)=>{R(x-hh*.04,y-hh*.16,hh*.08,hh*.18,'#7a4a2b');for(let j=0;j<3;j++){const yy=y-hh*(.12+j*.26),ww=hh*(.32-j*.075);P([[x-ww,yy],[x,yy-hh*.42],[x+ww,yy]],col);P([[x,yy-hh*.42],[x+ww,yy],[x+ww*.1,yy]],dk);if(sn)P([[x-ww*.45,yy-hh*.23],[x,yy-hh*.42],[x+ww*.45,yy-hh*.23],[x+ww*.1,yy-hh*.18],[x-ww*.15,yy-hh*.2]],'#fff')}};
  const U={c,P,R,O,palm,pine,t,M,G,W},lm=i=>fx?W*.5:W*.5+((i+.5)*L-cam-W*.45)*.5;
  if(CT[at(f)]){const i0=Math.floor(f);for(const i of fx?[0]:[i0-1,i0,i0+1,i0+2]){const x=lm(i);if(x>-330&&x<W+330){const z=fx?1:Math.min(1.22,Math.max(.8,(M-72/S)/232));c.save();c.translate(x,M);c.scale(z,z);c.translate(-x,-M);LAND[at(i+.5)](x,U);c.restore()}}}
  each(.5,150,180,(x,i,b,kk)=>{const q=PAL[kk],z=rnd(i,21),z2=rnd(i,22);if(CT[kk]){const n=Math.floor(((x-W*.5)/.5+cam+W*.45)/L);for(const j of fx?[0]:[n-1,n,n+1])if(Math.abs(x-lm(j))<(kk=='us'||kk=='gr'?190:150))return;if(FILL[kk]){FILL[kk](x,mod(i,97),z,U);return}}
    if(b=='beach'){O(x,M+4,86,q.mid,26+z*18);palm(x-18,M-14,84+z*40,q.dk);if(z2>.4)palm(x+30,M-10,66+z*24,q.mid);if(z>.45){R(x+52,M-26,3,26,'#fff');c.beginPath();c.arc(x+53.5,M-26,24,Math.PI,0);c.fillStyle='#ff5a3c';c.fill();c.beginPath();c.moveTo(x+46,M-26);c.quadraticCurveTo(x+53.5,M-74,x+61,M-26);c.fillStyle='#fff';c.fill()}}
    else if(b=='mount'){O(x,M+16,125,q.mid,52+z*30);for(let j=-2;j<3;j++)pine(x+j*27+z*10,M-18+Math.abs(j)*7,56+rnd(i*5+j,23)*34,q.dk,mix(q.dk,'#0b3b3a',.35));if(z>.6){R(x+44,M-34,40,26,'#ffe7c2');P([[x+38,M-33],[x+64,M-56],[x+90,M-33]],'#e8305f');R(x+59,M-24,10,16,'#7a4a2b')}}
    else if(b=='city'){const tower=(X,ww,hh,col,top)=>{R(X,M-hh,ww,hh+8,col,top==1?[ww/2,ww/2,0,0]:[3,3,0,0]);if(top==2){P([[X,M-hh],[X+ww/2,M-hh-34],[X+ww,M-hh]],col);R(X+ww/2-1.2,M-hh-58,2.400,28,col)}for(let yy=14;yy<hh-12;yy+=13)for(let xx=6;xx<ww-8;xx+=11)if(rnd(X*0+i*31+yy*7+xx,24)>.38)R(X+xx,M-hh+yy,5.500,7,rnd(i+yy+xx,25)>.3?'#ffd75e':'#ff9a7a',1)};
      tower(x-62,36,96+z*70,q.dk,0);tower(x-22,42,150+z2*84,q.mid,z>.5?2:1);tower(x+26,34,84+z*56,q.dk,1);if(mod(i,4)==1){const X=x+104,Y=M-62,r=48;c.strokeStyle='#ffc928';c.lineWidth=3.500;c.beginPath();c.arc(X,Y,r,0,7);c.stroke();c.lineWidth=1.500;for(let j=0;j<10;j++){const a=j*Math.PI/5+t*.25;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r);c.stroke();O(X+Math.cos(a)*r,Y+Math.sin(a)*r,5.500,['#fff','#ff5a3c','#12b5a6'][j%3])}P([[X-3,Y],[X+3,Y],[X+26,M+4],[X+18,M+4]],'#ffc928');P([[X-3,Y],[X+3,Y],[X-18,M+4],[X-26,M+4]],'#ffc928')}}
    else if(b=='desert'){if(mod(i,2)){c.beginPath();c.moveTo(x-66,M+6);c.quadraticCurveTo(x-70,M-96-z*30,x-34,M-112-z*30);c.quadraticCurveTo(x+30,M-128-z*30,x+60,M-92);c.quadraticCurveTo(x+74,M-40,x+66,M+6);c.lineTo(x+30,M+6);c.quadraticCurveTo(x+34,M-62,x,M-66);c.quadraticCurveTo(x-30,M-62,x-24,M+6);c.fillStyle=q.mid;c.fill();c.beginPath();c.moveTo(x+30,M+6);c.quadraticCurveTo(x+34,M-62,x,M-66);c.quadraticCurveTo(x+44,M-84,x+48,M+6);c.fillStyle=q.dk;c.fill()}else{const hh=70+z*56;P([[x-62,M+6],[x-44,M-hh],[x+30,M-hh-8],[x+58,M+6]],q.mid);P([[x+30,M-hh-8],[x+58,M+6],[x+16,M+6],[x+8,M-hh-5]],q.dk);R(x-30,M-38,17,44,q.dk,[4,4,0,0]);P([[x-34,M-38],[x-21.500,M-50],[x-9,M-38]],q.dk)}palm(x+84,M+2,58+z2*22,'#4b8a3b','#8a4a24')}
    else if(b=='snow'){O(x,M+20,130,q.mid,50+z*26);for(const j of[-58,-32,62,88])pine(x+j,M-10,62+rnd(i+j,23)*36,'#2c7d86','#1d5f70',1);R(x-14,M-46,50,32,'#9c4a2b',2);P([[x-24,M-44],[x+11,M-78],[x+46,M-44]],'#fff');P([[x-14,M-46],[x+11,M-68],[x+36,M-46]],'#9c4a2b');R(x+5,M-38,14,14,'#ffc928',2);R(x+24,M-86,8,16,'#7a3520')}
    else if(b=='hills'){O(x,M+30,135,q.mid,86+z*30);c.save();c.beginPath();c.ellipse(x,M+30,135,86+z*30,0,0,7);c.clip();c.strokeStyle=q.dk;c.lineWidth=5;for(let j=1;j<6;j++){c.beginPath();c.ellipse(x-20,M+46,135-j*8,(86+z*30)*(1-j*.15),0,Math.PI,0);c.stroke()}c.restore();if(z2>.35){const X=x+40,Y=M-52;R(X-2,Y-26,4,30,'#7a4a2b');O(X,Y-40,21,'#1f7a43',25);O(X-13,Y-31,14,'#2c9150',15)}if(z>.55){R(x-58,M-42,36,24,'#fff');P([[x-64,M-41],[x-40,M-62],[x-16,M-41]],'#ff5a3c')}}
    else if(b=='lagoon'){const y=M-22;for(const j of[-24,-6,14,30])R(x+j,y,3.500,32,'#8a5230');R(x-32,y-4,74,6,'#a9683b',2);R(x-22,y-28,52,26,'#ffe2b0');P([[x-36,y-26],[x+4,y-62],[x+44,y-26]],'#c0773a');P([[x+4,y-62],[x+44,y-26],[x+14,y-26]],'#a05c28');R(x-2,y-20,13,18,'#0c7f8b',2);R(x+42,y-2,120,4,'#a9683b');if(z2>.5)palm(x+88,M+6,92,q.dk)}
    else{const hh=74;R(x-56,M-hh,112,hh+8,q.mid);for(let j=0;j<5;j++){c.beginPath();c.roundRect(x-48+j*20,M-44,14,52,[7,7,0,0]);c.fillStyle=q.dk;c.fill()}for(let j=0;j<5;j++)R(x-46+j*20,M-64,10,10,'#ffdcae',5);for(const j of[-56,0,56]){const r=j?13:24,y=M-hh-(j?8:2);R(x+j-r*.8,y,r*1.6,12,q.mid);O(x+j,y,r,'#ffc928',r*1.1);R(x+j-1.500,y-r*1.1-16,3,18,'#ffc928')}}},7);
  if(o.veil){const v=o.veil/S,q=c.createLinearGradient(0,0,0,v),a=C('s1');q.addColorStop(0,a);q.addColorStop(.6,a+'e8');q.addColorStop(1,a+'00');c.fillStyle=q;c.fillRect(0,0,W,v)}
  // ground and road
  const rY=G+26,rH=40;c.fillStyle=C('gr');c.fillRect(0,G,W,H-G);
  each(1,92,40,(x,i,b,kk)=>{const q=PAL[kk],z=rnd(i,31),y=G+16;if(b=='mount'||b=='hills')O(x,y,16+z*8,q.fg,9);else if(b=='city'){R(x-1.500,y-74,3,74,'#2b0a26');R(x-1.500,y-74,22,3,'#2b0a26');O(x+20,y-69,6,'#ffe066');c.globalAlpha=.16;O(x+20,y-66,20,'#ffe066');c.globalAlpha=1}else if(b=='snow'&&mod(i,4)==0){O(x,y-8,13,'#fff');O(x,y-27,9.500,'#fff');c.globalAlpha=.25;O(x+3,y-6,9,'#8fc4ec');c.globalAlpha=1;P([[x+1,y-28],[x+13,y-25],[x+1,y-24]],'#ff8a33');O(x-3,y-30,1.300,'#222');O(x+3,y-30,1.300,'#222');R(x-9,y-21,18,4,'#e8305f',2)}else if(b=='desert'||b=='heritage')O(x,y+2,12+z*8,q.fg,5);else if(b=='beach'&&z>.5)O(x,y,10,q.fg,4)},9);
  if(o.road!==0){R(-4,rY,W+8,rH,'#2b2d55');c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,rY,W,2);c.strokeStyle='#ffc928';c.lineWidth=3.400;c.setLineDash([22,18]);c.lineDashOffset=cam;c.beginPath();c.moveTo(0,rY+rH*.56);c.lineTo(W,rY+rH*.56);c.stroke();c.setLineDash([])}
  // a roadside signboard where each country begins. The board arrives empty and the name is written onto it
  if(o.signs){const i0=Math.floor(cam/L)-1;for(let i=i0;i<i0+4;i++){const n=CT[at(i+.5)]?.n;if(!n)continue;c.font='700 29px Lexend,Onest,sans-serif';const w=[...n].map((q,j)=>c.measureText(n.slice(0,j+1)).width),tw=w[w.length-1],bw=Math.max(150,tw+52),bh=54,xc=(i+.1)*L-cam;if(xc<-bw||xc>W+bw)continue;const top=rY-166,x=xc-bw/2;
    for(const X of[x+20,x+bw-27]){R(X,top-12,7,178,'#5b6079',3);R(X,top-12,3,178,'#8f94ad',2);R(X-3,top-16,13,6,'#5b6079',3)}R(x+8,top-9,bw-16,5,'#5b6079',2);
    const near=Math.max(0,Math.min(1,(W+bw*.2-xc)/(W*.5))),sw=Math.sin(t*2.100+i)*.012+Math.sin(near*9)*(1-near)*.05;c.save();c.translate(xc,top-6);c.rotate(sw);for(const X of[-bw/2+34,bw/2-37])R(X,0,3,10,'#3c4056');
    c.globalAlpha=.22;R(-bw/2+3,12,bw,bh,'#0b0b25',11);c.globalAlpha=1;R(-bw/2,8,bw,bh,'#fff',11);R(-bw/2+3.500,11.500,bw-7,bh-7,'#0b7a4f',8);
    c.textAlign='left';c.textBaseline='alphabetic';[...n].forEach((q,j)=>{const p=Math.max(0,Math.min(1,(near-.22)*1.900*n.length-j));if(!p)return;const z=p<1?1+Math.sin(p*Math.PI)*.28:1,X=-tw/2+(j?w[j-1]:0),cw=w[j]-(j?w[j-1]:0);c.save();c.globalAlpha=Math.min(1,p*2);c.translate(X+cw/2,45);c.scale(z,z);c.fillStyle='#fff';c.fillText(q,-cw/2,0);c.restore()});c.restore()}}
  if(o.van&&o.puff)for(let i=0;i<5;i++){const a=mod(t*1.300+i/5,1);c.globalAlpha=(1-a)*.55;O(W*(o.vx||.45)-108-a*46,rY+rH-20-a*22,4+a*11,'#fff')}c.globalAlpha=1;
  if(o.van)van(c,W*(o.vx||.45),rY+rH-8,o.vs||1,t,cam,o.crew||CREW,o.n??5,R,O,P);
  c.fillStyle=C('fg');c.fillRect(0,rY+rH,W,H);c.fillStyle='rgba(255,255,255,.16)';c.fillRect(0,rY+rH,W,3);
  if(H-rY-rH>60)each(1.5,120,60,(x,i,b,kk)=>{const q=PAL[kk],z=rnd(i,41),y=rY+rH+16+z*16;if(b=='mount'||b=='hills'||b=='lagoon'||b=='beach'){for(let j=-2;j<3;j++){c.strokeStyle=b=='beach'||b=='lagoon'?'#13a67c':q.dk;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x,y+12);c.quadraticCurveTo(x+j*4,y-4,x+j*9,y-10+Math.abs(j)*4);c.stroke()}}else O(x,y+6,18+z*10,mix(q.fg,q.dk,.18),6)},13);
  if(CT[at(f)]&&!o.still){const q=at(f+(k>.5?1:0));air(c,CT[q].air,W,G,t,cam,O,P)}
  c.restore();
}
function face(c,x,y,r,p,O){
  if(p.l){c.beginPath();c.roundRect(x-r*1.12,y-r*.9,r*2.24,r*2.3,r*.8);c.fillStyle=p.h;c.fill()}
  c.beginPath();c.roundRect(x-r*1.15,y+r*.82,r*2.3,r*1.6,r*.7);c.fillStyle=p.c;c.fill();O(x,y,r,p.s);
  if(p.b){c.beginPath();c.arc(x,y,r,.15,Math.PI-.15);c.fillStyle=p.h;c.fill();O(x,y+r*.1,r*.72,p.s,r*.5)}
  c.beginPath();c.arc(x,y,r*1.06,Math.PI*1.02,-.06);c.quadraticCurveTo(x+r*.1,y-r*.75,x-r*1.04,y-r*.05);c.fillStyle=p.h;c.fill();
  O(x-r*.32,y+r*.12,r*.11,'#1b1b3a');O(x+r*.38,y+r*.12,r*.11,'#1b1b3a');
  if(p.g){c.strokeStyle='#1b1b3a';c.lineWidth=r*.1;for(const j of[-.32,.38]){c.beginPath();c.arc(x+r*j,y+r*.12,r*.27,0,7);c.stroke()}}
  c.beginPath();c.arc(x+r*.04,y+r*.34,r*.3,.15,Math.PI-.15);c.strokeStyle='#1b1b3a';c.lineWidth=r*.12;c.lineCap='round';c.stroke();
}
function van(c,x,y,s,t,cam,crew,n,R,O,P){
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=.25;O(0,1,100,'#0b0b25',6);c.globalAlpha=1;
  const bob=Math.sin(t*7)*1.1;c.save();c.translate(0,bob);
  // roof rack
  R(-78,-114,118,4,'#1b1b3a',2);for(const j of[-70,-20,30])R(j,-112,3,10,'#1b1b3a');
  R(-74,-134,40,20,'#12b5a6',4);R(-60,-138,12,5,'#0b7f78',2);R(-66,-134,4,20,'#0b7f78');R(-30,-130,28,16,'#ffc928',4);R(-19,-130,4,16,'#d99a00');c.save();c.translate(20,-122);c.rotate(-.06);O(0,0,34,'#fff',6.500);O(0,0,34,'#ff8fb3',2);c.restore();
  if(n>4&&crew[4]){const pp=Math.max(0,Math.sin(t*1.6))*3;face(c,8,-116-pp,13,crew[4],O);R(-8,-104,34,6,'#e0421f',2)}
  // body
  const body=()=>{c.beginPath();c.moveTo(-98,-18);c.lineTo(-98,-84);c.quadraticCurveTo(-98,-104,-78,-104);c.lineTo(44,-104);c.quadraticCurveTo(66,-104,75,-84);c.lineTo(90,-52);c.quadraticCurveTo(100,-48,100,-36);c.lineTo(100,-18);c.quadraticCurveTo(100,-12,94,-12);c.lineTo(-92,-12);c.quadraticCurveTo(-98,-12,-98,-18);c.closePath()};
  c.save();body();c.clip();c.fillStyle='#fff6e6';c.fillRect(-100,-110,204,110);c.fillStyle='#ff5a3c';c.beginPath();c.moveTo(-100,-52);c.lineTo(62,-52);c.quadraticCurveTo(84,-50,104,-32);c.lineTo(104,0);c.lineTo(-100,0);c.fill();c.fillStyle='#e0421f';c.fillRect(-100,-22,204,12);c.fillStyle='#ffc928';c.fillRect(-100,-52,164,4);c.restore();
  const W4=[[-88,36],[-46,36],[-4,36]];W4.forEach(([a,b],i)=>{c.save();c.beginPath();c.roundRect(a,-94,b,36,8);c.fillStyle='#8fe3f5';c.fill();c.clip();if(i<n&&crew[i])face(c,a+b/2,-70+Math.sin(t*3+i*1.7)*1.6,12.500,crew[i],O);P([[a+b-12,-94],[a+b-5,-94],[a+b-20,-58],[a+b-27,-58]],'rgba(255,255,255,.35)');c.restore()});
  c.save();c.beginPath();c.moveTo(40,-94);c.lineTo(50,-94);c.quadraticCurveTo(60,-93,66,-82);c.lineTo(77,-58);c.lineTo(40,-58);c.closePath();c.fillStyle='#8fe3f5';c.fill();c.clip();if(n>3&&crew[3])face(c,53,-70+Math.sin(t*3+5)*1.4,12,crew[3],O);c.restore();
  R(8,-46,14,3.500,'#fff6e6',2);c.strokeStyle='rgba(120,20,5,.35)';c.lineWidth=1.500;c.strokeRect(-2,-50,38,34);O(92,-35,6,'#fff1a8',7);R(92,-22,12,7,'#fff6e6',3);R(-103,-22,12,7,'#fff6e6',3);c.restore();
  for(const a of[-58,56]){O(a,-14,17.500,'#1b1b3a');O(a,-14,9.500,'#fff6e6');c.save();c.translate(a,-14);c.rotate(cam/17);R(-8,-1.300,16,2.600,'#ff5a3c');R(-1.300,-8,2.600,16,'#ff5a3c');c.restore();O(a,-14,3,'#1b1b3a')}
  c.restore();
}

// Canvas manager. Still pictures are painted once. Moving ones share one loop.
const ART={live:[],raf:0,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,
  size(e){const r=e.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return null;if(e.width!=Math.round(w*d)||e.height!=Math.round(h*d)){e.width=Math.round(w*d);e.height=Math.round(h*d)}return{w,h,d}},
  stills(root){root.querySelectorAll('canvas[data-b]').forEach(e=>this.paint({e,t:0,o:{b:e.dataset.b,plane:0,road:e.dataset.road=='0'?0:1,gy:+(e.dataset.gy||.72),cam:+(e.dataset.cam||0)}}))},
  mount(root){this.live=[];root.querySelectorAll('canvas[data-b],canvas[data-world]').forEach(e=>{const o={};for(const k of['gy','vx','vs','sx','sy','n','s'])if(e.dataset[k])o[k]=+e.dataset[k];if(e.dataset.b)o.b=e.dataset.b;if(e.dataset.van)o.van=1;if(e.dataset.signs)o.signs=1;if(e.dataset.world){const w=this.W[e.dataset.world];Object.assign(o,{list:w.list,L:w.L,n:w.n,puff:1,low:1})}if(e.dataset.veil)o.veil=+e.dataset.veil;if(e.dataset.road=='0')o.road=0;if(!e.dataset.live)o.plane=0;o.cam=e.dataset.world?this.W[e.dataset.world].cam:+(e.dataset.cam||0);
    const it={e,o,t:+(e.dataset.t||0)};if(e.dataset.live)this.live.push(it);this.paint(it)});cancelAnimationFrame(this.raf);if(this.live.length&&!this.calm){let p=performance.now();const f=n=>{const dt=Math.min(.05,(n-p)/1e3);p=n;if(!document.hidden)for(const it of this.live){if(!it.e.isConnected)continue;const r=it.e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<=2||r.left>=innerWidth-2)continue;it.t+=dt;if(it.e.dataset.world)ART.world(it,dt);else it.o.cam+=dt*34;this.paint(it)}this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}},
  paint(it){const z=this.size(it.e);if(!z)return;const c=it.e.getContext('2d');drawScene(c,z.w,z.h,{...it.o,t:it.t,dpr:z.d})},
  // two endless drives: countries on the front page, "Let's go" ideas on the home page
  W:{intro:{cam:-430,n:2,L:900,v:112,list:[]},home:{cam:60,n:5,L:760,v:116,list:['xhills']}},
  world(it,dt){const w=this.W[it.e.dataset.world];if(w.to!=null){const d=w.to-w.cam;w.cam+=d*Math.min(1,dt*3.200);if(Math.abs(d)<6)w.to=null}else w.cam+=dt*w.v;if(w==this.W.intro)w.n=Math.max(w.n,Math.min(5,2+Math.floor((w.cam-20)/480)));it.o.cam=w.cam;it.o.n=w.n;this.tell(it,w)},
  // where we are now, and the moment a landmark is in front of us
  tell(it,w){const f=(w.cam+it.e.clientWidth/(it.o.s||1)*.45)/w.L,i=Math.floor(f);w.onmove?.(mod(i,w.list.length));if(f-i>.47&&f-i<.62&&w.shot!=i){w.shot=i;w.onsnap?.(w.list[mod(i,w.list.length)])}},
  // swipe or tap: go to the next or previous idea
  hop(by){const it=this.live.find(x=>x.e.dataset.world=='home')||{e:document.querySelector('[data-world=home]'),o:{}},w=this.W.home,off=it.e.clientWidth/(it.o.s||1)*.45,i=Math.floor(((w.to??w.cam)+off)/w.L)+by;w.to=(i+.42)*w.L-off;if(this.calm){w.cam=w.to;w.to=null;Object.assign(it.o,{cam:w.cam,list:w.list,L:w.L,n:w.n,low:1,van:1});it.t=it.t||2;this.paint(it);w.onmove?.(mod(i,w.list.length))}}
};
