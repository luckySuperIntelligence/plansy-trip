// The countries the front page drives through. Each has its own sky, landmark, small sights and something in the air.
// like: which landscape supplies the hills, roadside and foreground. air: what drifts past.
const CK=['it','in','ch','ae','jp','fr','sa','us','th','es','tr','gr'];
ART.W.intro.list=CK;
const CT={
fr:{n:'France',like:'hills',air:'leaf',say:'Vote first: Paris lights or lavender fields?'},
ch:{n:'Switzerland',like:'snow',air:'snow',say:'Pack the snacks. The train leaves at 9.'},
ae:{n:'UAE',like:'desert',air:'spark',say:'Desert or skyline? Let the group vote.'},
jp:{n:'Japan',like:'mount',air:'petal',say:'Split the ramen bill, never the group.'},
it:{n:'Italy',like:'hills',air:'leaf',say:'Important job: who is in charge of gelato?'},
tr:{n:'Türkiye',like:'desert',air:'bird',say:'Wake up, everyone. The balloons are rising.'},
sa:{n:'Saudi Arabia',like:'desert',air:'spark',say:'Tents, tea and stars. Who brings the cards?'},
th:{n:'Thailand',like:'lagoon',air:'lantern',say:'Day 3: island hopping. Day 4: also that.'},
us:{n:'USA',like:'beach',air:'bird',say:'Road rule: the driver picks the music.'},
in:{n:'India',like:'heritage',air:'marigold',say:'Ten cousins, one plan, zero confusion.'},
gr:{n:'Greece',like:'beach',air:'bird',say:'Blue domes, one group photo, no excuses.'},
es:{n:'Spain',like:'heritage',air:'confetti',say:'Someone book the tapas. We are on our way.'}};
Object.assign(PAL,{
fr:{s1:'#7a5cff',s2:'#ffc2d6',sun:'#fff0b8',far:'#b79be8',mid:'#8e6fd6',dk:'#5a43a8',gr:'#8fcf6a',fg:'#8a5fd0'},
ch:{...PAL.snow},
ae:{s1:'#ff6a3d',s2:'#ffe1a0',sun:'#fff6c9',far:'#f79a5b',mid:'#b3364f',dk:'#7d2248',gr:'#f7c26d',fg:'#e39a45'},
jp:{s1:'#58b9f2',s2:'#ffe3ee',sun:'#ff4f5e',far:'#8fb4e8',mid:'#f48fb1',dk:'#cf4f7f',gr:'#9ad47a',fg:'#5faf57'},
it:{s1:'#ffab3d',s2:'#fff0bd',sun:'#fffbe0',far:'#c9c46a',mid:'#7aa64a',dk:'#39703a',gr:'#a9c957',fg:'#5d8f3c'},
tr:{s1:'#ff7f8f',s2:'#ffe6c4',sun:'#fff4cf',far:'#f2a37f',mid:'#e0885f',dk:'#b45f45',gr:'#f5c48a',fg:'#dd9a62'},
sa:{s1:'#1d2a7a',s2:'#ff9a6b',sun:'#fff3cf',far:'#b9587a',mid:'#c8643c',dk:'#93402b',gr:'#eaa461',fg:'#c77c42'},
th:{s1:'#00a9c9',s2:'#c9fff0',sun:'#fff8cf',far:'#16b9b2',mid:'#1c9c6e',dk:'#0f7557',gr:'#ffe3a6',fg:'#f3c274'},
us:{s1:'#2a8df2',s2:'#ffe2c9',sun:'#fff6c9',far:'#4f9fd6',mid:'#3c8f74',dk:'#266a5c',gr:'#e8d28a',fg:'#c9a850'},
in:{s1:'#ff5f8f',s2:'#ffe0b0',sun:'#fff0bf',far:'#f59a9a',mid:'#e0655f',dk:'#b23c50',gr:'#8ccf6c',fg:'#4f9f4f'},
gr:{s1:'#1686e8',s2:'#d8f5ff',sun:'#fff3b0',far:'#1a78c9',mid:'#ffffff',dk:'#cfe4f5',gr:'#f5e6c8',fg:'#d9b98a'},
es:{s1:'#f0402f',s2:'#ffd36b',sun:'#fff2b5',far:'#ea7a3f',mid:'#c7502f',dk:'#8d2f24',gr:'#f2b24d',fg:'#d1812c'}});

// Landmarks stand on y = M and are up to about 200 units tall. u has the drawing helpers.
const LAND={
fr(x,u){const{c,P,R,M}=u,a='#4b3590',b='#6a50c0';c.fillStyle=a;c.beginPath();c.moveTo(x-62,M+6);c.quadraticCurveTo(x-22,M-70,x-7,M-190);c.lineTo(x+7,M-190);c.quadraticCurveTo(x+22,M-70,x+62,M+6);c.lineTo(x+36,M+6);c.quadraticCurveTo(x,M-62,x-36,M+6);c.closePath();c.fill();
  R(x-39,M-56,78,8,b,2);R(x-21,M-114,42,7,b,2);R(x-10,M-192,20,7,b,2);R(x-2,M-216,4,26,a);c.strokeStyle='#8f78dd';c.lineWidth=1.500;for(const[y,w]of[[-68,25],[-84,20],[-100,16],[-124,13],[-142,11],[-160,9]]){c.beginPath();c.moveTo(x-w,M+y);c.lineTo(x+w,M+y-14);c.moveTo(x+w,M+y);c.lineTo(x-w,M+y-14);c.stroke()}
  for(let i=0;i<9;i++){const k=(Math.sin(u.t*5+i*2.300)+1)/2;c.globalAlpha=k;u.O(x+(rnd(i,61)-.5)*(60-i*5),M-20-i*21,2.600,'#ffe98a')}c.globalAlpha=1},
ch(x,u){const{P,R,M}=u;P([[x-130,M+6],[x-40,M-120],[x-14,M-206],[x+20,M-168],[x+40,M-96],[x+130,M+6]],'#7fb3e6');P([[x-14,M-206],[x+20,M-168],[x+40,M-96],[x+130,M+6],[x+20,M+6],[x+6,M-110]],'#5c90cf');P([[x-40,M-120],[x-14,M-206],[x+20,M-168],[x+30,M-132],[x+12,M-146],[x+2,M-118],[x-12,M-140],[x-26,M-108]],'#fff');
  const tx=x-150+((u.t*22)%300);R(x-170,M-16,340,4,'#7a4a2b');for(let i=0;i<3;i++){R(tx+i*31,M-36,29,20,'#e8232f',4);for(let j=0;j<3;j++)R(tx+i*31+4+j*8,M-32,5,7,'#dff6ff',1)}},
ae(x,u){const{c,P,R,M}=u,a='#8f2a52',b='#b8425f';[[30,46],[24,84],[17,122],[11,158],[6,190]].forEach(([w,h],i)=>{R(x-w,M-h,w*2,h+6,i%2?b:a,[3,3,0,0])});P([[x-4,M-188],[x,M-232],[x+4,M-188]],a);c.fillStyle='rgba(255,226,140,.85)';for(let i=0;i<13;i++)for(let j=0;j<3;j++)if(rnd(i,j+50)>.35)c.fillRect(x-8+j*7,M-18-i*12,3,5);
  c.beginPath();c.moveTo(x+72,M+6);c.lineTo(x+72,M-124);c.quadraticCurveTo(x+126,M-78,x+124,M+6);c.closePath();c.fillStyle='#fff';c.fill();c.beginPath();c.moveTo(x+84,M+6);c.lineTo(x+84,M-96);c.quadraticCurveTo(x+114,M-60,x+114,M+6);c.fillStyle='#9fd9ee';c.fill();R(x+69,M-146,4,152,'#e9eef7');
  R(x-96,M-92,28,98,a,[14,14,0,0]);R(x-64,M-66,22,72,b,3);R(x+40,M-74,24,80,a,[3,12,0,0])},
jp(x,u){const{c,P,R,O,M}=u;P([[x-165,M+6],[x-38,M-158],[x-20,M-164],[x-4,M-156],[x+14,M-164],[x+34,M-158],[x+165,M+6]],'#6f97dd');P([[x-64,M-124],[x-38,M-158],[x-20,M-164],[x-4,M-156],[x+14,M-164],[x+34,M-158],[x+62,M-122],[x+40,M-132],[x+24,M-112],[x+4,M-130],[x-16,M-108],[x-36,M-130]],'#fff');
  const r='#e8303f',X=x+78;for(let i=0;i<5;i++){const y=M-8-i*27,w=40-i*5;R(X-w*.55,y-18,w*1.100,22,'#fff3e0');R(X-w*.2,y-14,w*.4,14,'#c98a55');c.beginPath();c.moveTo(X-w-5,y-14);c.quadraticCurveTo(X-w*.5,y-20,X-w*.4,y-32);c.lineTo(X+w*.4,y-32);c.quadraticCurveTo(X+w*.5,y-20,X+w+5,y-14);c.closePath();c.fillStyle=r;c.fill()}R(X-1.500,M-172,3,32,'#ffc928');
  const T=x-70;R(T-30,M-78,8,84,r);R(T+22,M-78,8,84,r);R(T-38,M-66,76,7,r);c.beginPath();c.moveTo(T-50,M-94);c.quadraticCurveTo(T,M-82,T+50,M-94);c.lineTo(T+46,M-80);c.quadraticCurveTo(T,M-72,T-46,M-80);c.closePath();c.fillStyle='#b81f30';c.fill()},
it(x,u){const{c,R,M}=u,a='#f7dfae',b='#dcae6a',d='#a56f3c';// amphitheatre
  for(let r=0;r<3;r++){const y=M-30-r*30,w=104-r*3,cut=r==2?.56:1;R(x-40-w,y,w*2*cut,36,r%2?'#efcb8c':a,r==2?[6,0,0,0]:0);for(let i=0;i<10;i++){const X=x-40-w+9+i*20;if(X>x-40-w+w*2*cut-12)break;c.beginPath();c.roundRect(X,y+9,10,22,[5,5,0,0]);c.fillStyle=d;c.fill()}R(x-40-w,y,w*2*cut,3.500,b)}
  c.save();c.translate(x+98,M+6);c.rotate(.085);R(-19,-150,38,152,'#fffaf0',3);for(let i=0;i<6;i++){const y=-26-i*21;R(-22,y,44,3.500,'#d9c3a0');for(let j=0;j<5;j++)R(-16+j*7.500,y+5,3.600,13,'#c7a57a',[2,2,0,0])}R(-14,-168,28,20,'#fffaf0',3);R(-16,-170,32,3.500,'#d9c3a0');c.restore()},
tr(x,u){const{c,P,R,O,M}=u,a='#fff1dc',b='#e6c79f',d='#5d7fa8';R(x-74,M-50,148,56,a);for(let i=0;i<7;i++){c.beginPath();c.roundRect(x-66+i*20,M-34,12,40,[6,6,0,0]);c.fillStyle=b;c.fill()}const dome=(X,Y,r)=>{c.beginPath();c.arc(X,Y,r,Math.PI,0);c.fillStyle=d;c.fill();c.beginPath();c.arc(X,Y,r,-1.300,0);c.lineTo(X,Y);c.fillStyle='#47658c';c.fill();R(X-1,Y-r-12,2,13,'#ffc928')};R(x-44,M-74,88,28,a);dome(x,M-72,42);dome(x-52,M-50,20);dome(x+52,M-50,20);
  for(const X of[-92,92]){R(x+X-5,M-158,10,164,a);for(const y of[-118,-78])R(x+X-9,M+y,18,6,b,2);P([[x+X-6,M-156],[x+X,M-190],[x+X+6,M-156]],d)}},
sa(x,u){const{c,P,R,M}=u,a='#cf6a3d',d='#9c432b',q='#f0a468';c.beginPath();c.moveTo(x-96,M+6);c.quadraticCurveTo(x-108,M-96,x-60,M-146);c.quadraticCurveTo(x-10,M-184,x+46,M-150);c.quadraticCurveTo(x+100,M-104,x+90,M+6);c.closePath();c.fillStyle=a;c.fill();c.beginPath();c.moveTo(x+46,M-150);c.quadraticCurveTo(x+100,M-104,x+90,M+6);c.lineTo(x+56,M+6);c.quadraticCurveTo(x+72,M-90,x+20,M-162);c.fillStyle=d;c.fill();
  R(x-48,M-104,88,110,q);R(x-54,M-112,100,9,'#ffc08a');for(const X of[-44,-18,10,34])R(x+X-2,M-98,7,104,'#ffc08a');for(let i=0;i<5;i++){R(x-48+i*9,M-120-i*6,9,10+i*6,q);R(x+31-i*9,M-120-i*6,9,10+i*6,q)}P([[x-22,M-46],[x-4,M-62],[x+14,M-46]],'#ffc08a');R(x-15,M-44,22,50,'#5e2419');
  // tent and fire
  P([[x+112,M+6],[x+146,M-40],[x+180,M+6]],'#7a1f2e');P([[x+136,M+6],[x+146,M-40],[x+156,M+6]],'#ffc928')},
th(x,u){const{c,P,R,O,M}=u,g='#ffc928',d='#d99313';for(const[X,w,h]of[[-128,44,120],[118,52,146]]){c.beginPath();c.moveTo(x+X-w,M+6);c.quadraticCurveTo(x+X-w*1.050,M-h*.8,x+X-w*.2,M-h);c.quadraticCurveTo(x+X+w*.9,M-h*.95,x+X+w,M+6);c.fillStyle='#2f8f78';c.fill();O(x+X-4,M-h+10,w*.62,'#45b06b',17)}
  [[54,20],[45,20],[36,18]].forEach(([w,h],i)=>R(x-w,M-14-i*19,w*2,h+8,i%2?d:g,3));c.beginPath();c.moveTo(x-30,M-58);c.bezierCurveTo(x-36,M-108,x-9,M-112,x-6,M-146);c.lineTo(x,M-208);c.lineTo(x+6,M-146);c.bezierCurveTo(x+9,M-112,x+36,M-108,x+30,M-58);c.closePath();c.fillStyle=g;c.fill();c.beginPath();c.moveTo(x+6,M-58);c.bezierCurveTo(x+14,M-104,x+3,M-120,x,M-208);c.lineTo(x+6,M-146);c.bezierCurveTo(x+9,M-112,x+36,M-108,x+30,M-58);c.fillStyle=d;c.fill();for(const y of[-72,-86,-146,-158])R(x-(y<-100?8:y<-80?24:29),M+y,(y<-100?8:y<-80?24:29)*2,4,'#fff3c4',2);
  for(const X of[-62,62])P([[x+X-12,M+6],[x+X,M-72],[x+X+12,M+6]],g)},
us(x,u){const{c,R,M}=u,r='#e5402b',k='#b92c1d';c.strokeStyle=r;c.lineWidth=5;c.beginPath();c.moveTo(x-250,M-30);c.quadraticCurveTo(x-160,M-60,x-92,M-180);c.quadraticCurveTo(x,M+60,x+92,M-180);c.quadraticCurveTo(x+160,M-60,x+250,M-30);c.stroke();c.lineWidth=1.600;for(let i=-9;i<10;i++){const X=i*9.300,y=M-180+(1-(X/92)**2)*120;c.beginPath();c.moveTo(x+X,y);c.lineTo(x+X,M-32);c.stroke()}for(let i=1;i<14;i++)for(const s of[-1,1]){const k2=i/14,X=92+k2*158,y=M-180+150*(1-(1-k2)**2);c.beginPath();c.moveTo(x+s*X,y);c.lineTo(x+s*X,M-32);c.stroke()}
  for(const X of[-92,92]){R(x+X-12,M-192,8,200,r);R(x+X+4,M-192,8,200,k);for(const y of[-186,-146,-104,-62])R(x+X-12,M+y,24,8,r)}R(x-260,M-36,520,9,k,2)},
in(x,u){const{c,R,O,M}=u,w='#fff',s='#f3dfe6',d='#e3b9c6';R(x-112,M-8,224,14,d);R(x-58,M-66,116,60,w);R(x-76,M-52,20,46,s);R(x+56,M-52,20,46,s);const dome=(X,Y,r)=>{c.beginPath();c.moveTo(X-r*.8,Y);c.bezierCurveTo(X-r*1.500,Y-r*.9,X-r*.5,Y-r*1.500,X,Y-r*2.050);c.bezierCurveTo(X+r*.5,Y-r*1.500,X+r*1.500,Y-r*.9,X+r*.8,Y);c.closePath();c.fillStyle=w;c.fill();c.beginPath();c.moveTo(X+r*.2,Y);c.bezierCurveTo(X+r*.9,Y-r*.8,X+r*.2,Y-r*1.500,X,Y-r*2.050);c.bezierCurveTo(X+r*.5,Y-r*1.500,X+r*1.500,Y-r*.9,X+r*.8,Y);c.fillStyle=s;c.fill();R(X-1,Y-r*2.050-11,2.400,13,'#ffc928')};R(x-28,M-82,56,18,s);dome(x,M-80,33);dome(x-43,M-66,12);dome(x+43,M-66,12);
  c.beginPath();c.roundRect(x-19,M-56,38,52,[19,19,0,0]);c.fillStyle=d;c.fill();c.beginPath();c.roundRect(x-10,M-38,20,36,[10,10,0,0]);c.fillStyle='#a8546e';c.fill();for(const X of[-44,-31,28,41])for(const y of[-54,-30]){c.beginPath();c.roundRect(x+X-3,M+y,9,17,[5,5,0,0]);c.fillStyle=d;c.fill()}
  for(const X of[-102,102]){R(x+X-5,M-124,10,122,w);for(const y of[-92,-58])R(x+X-8,M+y,16,4,d);dome(x+X,M-124,7)}},
gr(x,u){const{c,P,R,O,M}=u,b='#2468e0',w='#fff',s='#d5e5f3';c.beginPath();c.moveTo(x-150,M+6);c.quadraticCurveTo(x-120,M-70,x-20,M-74);c.quadraticCurveTo(x+110,M-72,x+150,M+6);c.fillStyle='#c99b6b';c.fill();const box=(X,y,a,h)=>{R(x+X,M+y-h,a,h,w,3);R(x+X+a-7,M+y-h,7,h,s,[0,3,3,0]);R(x+X+a*.25,M+y-h+9,7,10,b,[4,4,0,0])},dome=(X,y,r)=>{R(x+X-r,M+y-r*.5,r*2,r*.9,w);c.beginPath();c.arc(x+X,M+y-r*.4,r,Math.PI,0);c.fillStyle=b;c.fill();R(x+X-1,M+y-r*1.400-13,2.400,14,w);R(x+X-5,M+y-r*1.400-9,10,2.400,w)};
  box(-110,-12,44,36);box(-70,-34,48,44);box(-18,-44,46,40);box(30,-34,50,46);box(78,-10,40,40);box(-42,-8,52,34);box(14,-6,46,32);dome(-46,-80,24);dome(52,-82,19);dome(-88,-50,13);
  const X=x+6,Y=M-112;R(X-13,Y,26,30,w,3);P([[X-16,Y+2],[X,Y-18],[X+16,Y+2]],'#b5713d');c.strokeStyle='#7a4a2b';c.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4+u.t*.5;c.beginPath();c.moveTo(X,Y+4);c.lineTo(X+Math.cos(a)*25,Y+4+Math.sin(a)*25);c.stroke();P([[X+Math.cos(a)*12,Y+4+Math.sin(a)*12],[X+Math.cos(a)*25,Y+4+Math.sin(a)*25],[X+Math.cos(a+.3)*22,Y+4+Math.sin(a+.3)*22]],'#fff')}},
es(x,u){const{c,P,R,O,M}=u,a='#e8b26a',d='#b87a3e',k='#7c4522';const sp=(X,h,w)=>{c.beginPath();c.moveTo(x+X-w,M+6);c.lineTo(x+X-w,M-h*.45);c.quadraticCurveTo(x+X-w*.9,M-h*.85,x+X,M-h);c.quadraticCurveTo(x+X+w*.9,M-h*.85,x+X+w,M-h*.45);c.lineTo(x+X+w,M+6);c.closePath();c.fillStyle=a;c.fill();c.beginPath();c.moveTo(x+X,M-h);c.quadraticCurveTo(x+X+w*.9,M-h*.85,x+X+w,M-h*.45);c.lineTo(x+X+w,M+6);c.lineTo(x+X+w*.2,M+6);c.closePath();c.fillStyle=d;c.fill();for(let i=0;i<7;i++)R(x+X-w*.45,M-h*.84+i*h*.085,w*.36,h*.045,k,2);O(x+X,M-h-5,5,'#e5402b');O(x+X,M-h-5,2.200,'#ffc928')};sp(-44,178,15);sp(44,178,15);sp(-16,206,15);sp(16,206,15);R(x-74,M-62,148,68,a);P([[x-30,M-60],[x,M-104],[x+30,M-60]],d);for(const X of[-48,0,48]){P([[x+X-15,M+6],[x+X-15,M-26],[x+X,M-50],[x+X+15,M-26],[x+X+15,M+6]],k)}O(x,M-70,8,'#8fe3f5')}
};
// small sights between the landmarks
const FILL={
fr(x,i,z,u){const{P,R,O,M}=u;if(i%2){R(x-30,M-58,60,64,'#ffe9cf');P([[x-34,M-56],[x-24,M-80],[x+24,M-80],[x+34,M-56]],'#55468f');for(const X of[-22,-4,14])for(const y of[-48,-24])R(x+X,M+y,9,14,'#8e6fd6',2);R(x+12,M-92,7,14,'#b86a4a')}else for(const X of[-34,0,34]){R(x+X-2,M-24,4,30,'#6b3f2a');O(x+X,M-42,15,'#3d9a5c',24)}for(let j=-3;j<4;j++)O(x+j*17,M+6,11,'#a678ea',6)},
ch(x,i,z,u){const{P,R,M}=u;for(const j of[-48,40,62])u.pine(x+j,M-2,56+rnd(i+j,23)*30,'#2c7d86','#1d5f70',1);R(x-20,M-34,46,38,'#9c4a2b',2);P([[x-32,M-32],[x+3,M-66],[x+38,M-32]],'#fff');R(x-4,M-24,14,13,'#ffc928',2)},
ae(x,i,z,u){const{R,M}=u;R(x-34,M-60-z*50,24,66+z*50,'#9c3153',3);R(x-6,M-84-z*40,20,90+z*40,'#7d2248',[10,10,0,0]);R(x+18,M-46-z*30,26,52+z*30,'#b8425f',3);u.palm(x+64,M+2,60,'#2f8f52','#8a4a24')},
jp(x,i,z,u){const{c,R,O,M}=u;for(const X of[-30,34]){c.strokeStyle='#7a4632';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x+X,M+4);c.quadraticCurveTo(x+X+4,M-24,x+X-2,M-44);c.stroke();for(const[a,b,r]of[[-18,-50,20],[12,-56,22],[-4,-72,20],[26,-44,14]])O(x+X+a,M+b,r,(a+i)%3?'#ffb3cd':'#ff8fb3')}},
it(x,i,z,u){const{P,R,O,M}=u;O(x,M+24,110,'#8fb552',46);for(const X of[-58,-40,44,62]){R(x+X-1.500,M-20,3,14,'#6b3f2a');O(x+X,M-52,9,'#2f6b3a',38)}if(i%2){R(x-24,M-48,46,32,'#ffe2b0');P([[x-30,M-46],[x-1,M-62],[x+28,M-46]],'#d4573a');R(x+6,M-74,14,40,'#f4c98a');P([[x+3,M-72],[x+13,M-84],[x+23,M-72]],'#d4573a')}},
tr(x,i,z,u){const{c,P,O,R,M}=u;for(const[X,h]of[[-44,62],[-8,92+z*20],[32,70]]){c.beginPath();c.moveTo(x+X-21,M+6);c.quadraticCurveTo(x+X-13,M-h*.7,x+X,M-h);c.quadraticCurveTo(x+X+13,M-h*.7,x+X+21,M+6);c.fillStyle='#ecb48a';c.fill();P([[x+X-10,M-h*.86],[x+X,M-h-14],[x+X+10,M-h*.86]],'#a8604a');R(x+X-3,M-h*.45,6,9,'#8a4a3a',3)}},
sa(x,i,z,u){const{P,M}=u;const h=64+z*50;P([[x-62,M+6],[x-44,M-h],[x+30,M-h-8],[x+58,M+6]],'#c8643c');P([[x+30,M-h-8],[x+58,M+6],[x+16,M+6],[x+8,M-h-5]],'#93402b');u.palm(x+78,M+2,66,'#3f7d45','#7a3d22');u.palm(x-74,M+2,50,'#3f7d45','#7a3d22')},
th(x,i,z,u){const{P,R,M}=u;u.palm(x-34,M+2,92+z*24,'#12855f');u.palm(x+26,M+2,70,'#1c9c6e');R(x+40,M-28,44,30,'#b8683a');P([[x+30,M-26],[x+62,M-62],[x+94,M-26]],'#e5402b');P([[x+38,M-34],[x+62,M-62],[x+86,M-34]],'#ffc928')},
us(x,i,z,u){const{c,R,P,M}=u;if(i%2){for(const[X,w,h]of[[-40,24,92],[-12,28,132+z*30],[20,22,104]]){R(x+X,M-h,w,h+6,X==-12?'#4561b5':'#6f86d6',3);for(let y=10;y<h-8;y+=14)for(let a=5;a<w-6;a+=9)R(x+X+a,M-h+y,4,7,'#ffe9a8',1)}}else{u.palm(x-24,M+2,112,'#1f8a5c');u.palm(x+30,M+2,92,'#2aa06c')}},
in(x,i,z,u){const{R,O,P,M}=u;R(x-38,M-46,76,52,'#ff9d5c');for(let j=0;j<4;j++)u.c.beginPath(),u.c.roundRect(x-32+j*17,M-32,11,38,[6,6,0,0]),u.c.fillStyle='#b23c50',u.c.fill();for(const X of[-30,0,30]){O(x+X,M-50,X?10:16,X?'#ffc928':'#fff',X?12:20)}u.palm(x+66,M+2,70,'#2f8f52')},
gr(x,i,z,u){const{c,R,M}=u;for(const X of[-30,-12,6,24]){R(x+X,M-72,9,76,'#fff');R(x+X+6,M-72,3,76,'#d5e5f3')}R(x-38,M-82,78,11,'#fff',2);u.P([[x-40,M-82],[x+1,M-104],[x+42,M-82]],'#eaf3fb');R(x-42,M,86,6,'#d5e5f3');for(const X of[-62,66])u.O(x+X,M-16,13,'#5f9a5a',22)},
es(x,i,z,u){const{c,P,R,M}=u;const X=x,Y=M-64;P([[X-19,M+6],[X-14,Y],[X+14,Y],[X+19,M+6]],'#fff');P([[X-17,Y+2],[X,Y-24],[X+17,Y+2]],'#8d2f24');c.strokeStyle='#5e2a1a';c.lineWidth=3;for(let j=0;j<4;j++){const a=j*Math.PI/2+u.t*.7+i;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(a)*44,Y+Math.sin(a)*44);c.stroke();c.save();c.translate(X,Y);c.rotate(a);R(12,0,31,9,'#ffe3b0',1);c.restore()}u.O(x-58,M,17,'#3f8a4a',16);u.O(x+56,M+2,14,'#3f8a4a',13)}
};
function air(c,k,W,G,t,cam,O,P){
  const n=k=='snow'?46:k=='bird'?7:22;for(let i=0;i<n;i++){const z=.5+rnd(i,71),sp=k=='snow'?24:k=='petal'||k=='marigold'?20:k=='confetti'?34:12,x=mod(rnd(i,72)*W*1.200+Math.sin(t*z+i)*16-cam*.3*z-t*9,W+20)-10;let y=mod(rnd(i,73)*G+(k=='lantern'||k=='spark'?-1:1)*t*sp*z,G);
    if(k=='snow')O(x,y,1.300+z*1.500,'#fff');else if(k=='petal'||k=='leaf'||k=='marigold'||k=='confetti'){c.save();c.translate(x,y);c.rotate(t*z*1.500+i);const q={petal:['#ff9dbd','#ffd0df'],leaf:['#ffd35e','#8ed06c'],marigold:['#ff9d1c','#ffd23f'],confetti:['#fff','#ffc928','#12b5a6','#2447f0']}[k];c.fillStyle=q[i%q.length];if(k=='confetti')c.fillRect(-3,-2,6,4);else{c.beginPath();c.ellipse(0,0,4.500*z,2.600*z,0,0,7);c.fill()}c.restore()}
    else if(k=='spark'){c.globalAlpha=(Math.sin(t*3+i*2)+1)/2;O(x,y*.8,1.800,'#fff3b0');c.globalAlpha=1}
    else if(k=='lantern'){if(i>8)break;y=mod(rnd(i,73)*G-t*9*z,G);c.globalAlpha=.25;O(x,y,15,'#ffc928');c.globalAlpha=1;c.beginPath();c.roundRect(x-6,y-9,12,16,[5,5,3,3]);c.fillStyle='#ff9d1c';c.fill();c.fillStyle='#fff3b0';c.fillRect(x-3,y+1,6,5)}
    else if(k=='bird'){y=G*(.16+rnd(i,74)*.34);const f=Math.sin(t*7+i)*4,X=mod(rnd(i,72)*W+t*17*z-cam*.12,W+40)-20;c.strokeStyle='#fff';c.lineWidth=2.200;c.lineCap='round';c.beginPath();c.moveTo(X-8,y-f);c.quadraticCurveTo(X-3,y-4,X,y);c.quadraticCurveTo(X+3,y-4,X+8,y-f);c.stroke()}}
}
// A photo of the whole crew in front of a landmark.
function snap(e,k){const d=2,w=e.width=92*d,h=e.height=78*d,c=e.getContext('2d');drawScene(c,w/d,h/d,{b:k,list:CK,dpr:d,s:.36,gy:.92,road:0,plane:0,cam:0,t:2});c.save();c.setTransform(d,0,0,d,0,0);const O=(x,y,r,col,ry)=>{c.beginPath();c.ellipse(x,y,r,ry||r,0,0,7);c.fillStyle=col;c.fill()};[[14,66,1],[78,66,3],[30,62,0],[62,62,4],[46,67,2]].forEach(([x,y,i])=>face(c,x,y,9,CREW[i],O));c.restore()}
