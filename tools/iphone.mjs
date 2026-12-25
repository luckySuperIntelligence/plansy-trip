// Fits the pages to the iPhone app. Runs after "cap sync ios" and changes only the copy inside the iPhone project.
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const P='ios/App/App/public/';
const edit=(f,L)=>{let s=fs.readFileSync(P+f,'utf8');for(const[a,b]of L){if(!s.includes(a))throw Error(`${f}: not found: ${a}`);s=s.replaceAll(a,b)}fs.writeFileSync(P+f,s)};
const N='“Android System WebView” in the Play Store',M='your iPhone in Settings, General, Software Update';
edit('app.js',[[N,M]]);
// Apple's encoder keeps frames back until it gets more. Never wait for it without end
edit('film.js',JSON.parse(fs.readFileSync('web/film-fix.json','utf8')));
// stops the page from jumping larger when a small field is tapped
edit('index.html',[['initial-scale=1,','initial-scale=1,maximum-scale=1,']]);
if(process.argv[2]=='test'){fs.copyFileSync('test/self.js',P+'self.js');edit('index.html',[['</body>','<script src="self.js"></script></body>'],['<title>','<script>addEventListener("error",e=>console.log("SELF error "+(e.error&&e.error.stack||e.message||(e.target&&(e.target.src||e.target.href)))),true);addEventListener("unhandledrejection",e=>console.log("SELF promise "+(e.reason&&e.reason.stack||e.reason)));for(const t of[1,5,15,60])setTimeout(()=>console.log("SELF at "+t+" "+JSON.stringify([location.href,document.readyState,isSecureContext,!!(window.crypto&&crypto.subtle),document.querySelector("#app")?.innerHTML.length,document.querySelector("dialog[open]")?.id,innerWidth,innerHeight,getComputedStyle(document.body).backgroundColor])),t*1000)</script><title>']]);const c='ios/App/App/capacitor.config.json',j=JSON.parse(fs.readFileSync(c));j.loggingBehavior='production';fs.writeFileSync(c,JSON.stringify(j))}
execFileSync('npx',['esbuild','src/native.js','--bundle','--format=iife','--target=safari17','--minify',`--outfile=${P}native.js`],{stdio:'inherit'});
