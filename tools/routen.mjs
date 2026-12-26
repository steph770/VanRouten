// Berechnet echte Straßenverläufe und Fahrzeiten ab Wien mit OSRM (Open Source Routing Machine, Daten: OpenStreetMap).
// Läuft in GitHub Actions. Unveränderte Touren werden übersprungen. Ergebnis: wege.json
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
const V=6,WIEN=[48.2082,16.3738],BASE='https://router.project-osrm.org/route/v1/driving/';
const w={window:{}};vm.runInNewContext(fs.readFileSync('buch.js','utf8'),w);const B=w.window.BUCH;
vm.runInNewContext(fs.readFileSync('roadtrips.js','utf8'),w);const W=w.window.ROADTRIPS;
vm.runInNewContext(fs.readFileSync('ebooks.js','utf8'),w);const E=w.window.EBOOKS;
let alt={};try{alt=JSON.parse(fs.readFileSync('wege.json','utf8'))}catch{}
const D=Math.PI/180,hav=(a,b)=>12742*Math.asin(Math.sqrt(Math.sin((a[0]-b[0])*D/2)**2+Math.cos(a[0]*D)*Math.cos(b[0]*D)*Math.sin((a[1]-b[1])*D/2)**2));
const sleep=t=>new Promise(r=>setTimeout(r,t));let n=0;
async function osrm(pts,geo){
 const u=BASE+pts.map(p=>p[1]+','+p[0]).join(';')+'?steps=true&continue_straight=false&geometries=geojson&overview='+(geo?'full':'false');
 for(let i=0;i<4;i++){await sleep(1200+i*5000);n++;
  try{const r=await fetch(u,{headers:{'User-Agent':'VanRouten/1.0 (privates Hobbyprojekt, github.com/steph770/VanRouten)'},signal:AbortSignal.timeout(60000)});
   if(r.status===400){console.log('  400',(await r.text()).slice(0,120));return null}
   if(!r.ok){console.log('  HTTP',r.status);continue}
   const j=await r.json(),x=j.routes[0];let f=0;for(const l of x.legs)for(const s of l.steps)if(s.mode!=='driving'&&s.mode!=='pushing bike')f+=s.duration;
   return{km:x.distance/1000,h:x.duration/3600,f:f/3600,weit:Math.max(...j.waypoints.map(q=>q.distance)),g:geo&&x.geometry.coordinates.map(c=>[c[1],c[0]])}
  }catch(e){console.log('  Fehler',e.message)}}
 return null}
// Fähren, die OSRM nicht kennt oder umfährt: Strecke vor und nach der Fähre getrennt berechnen, dazwischen gerade Linie
const FAEHRE=[[[54.97,-5.02],[54.62,-5.9]],[[53.348,-6.2],[53.41,-2.99]],[[67.284,14.39],[67.9,13.05]],[[55.64,-4.823],[55.577,-5.139]],[[56.412,-5.476],[56.471,-5.706]],[[52.588,-9.362],[52.613,-9.383]]];
async function strecke(P){const S=[[]];P.forEach((p,i)=>{const f=i&&FAEHRE.find(([a,b])=>hav(P[i-1],a)<20&&hav(p,b)<20);if(f){S.at(-1).push(f[0]);S.push([f[1]])}S.at(-1).push(p)});
 const G=[];let weit=0;for(const s of S){const u=s.filter((p,i)=>!i||hav(p,s[i-1])>.05);if(u.length<2){G.push(...u);continue}const r=await osrm(u,1);if(!r)return null;G.push(...r.g);weit=Math.max(weit,r.weit)}
 return{g:G,weit}}
// Stichfahrten an Zwischenpunkten entfernen, außer sie führen zu einem Halt
function stiche(P,halte){let i=1;const O=[...P];
 while(i<O.length-1){let k=1;let w=0;while(i-k>=0&&i+k<O.length&&hav(O[i-k],O[i+k])<.006&&(w+=hav(O[i-k],O[i-k+1]))<4)k++;k--;
  if(k>0&&w>.05&&w<4&&!halte.some(h=>hav(h,O[i])<1.2)){O.splice(i-k+1,2*k);i=Math.max(1,i-k)}else i++}
 return O}
function dp(P,t){const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;const st=[[0,P.length-1]];
 while(st.length){const[a,b]=st.pop(),c=Math.cos(P[a][0]*D),ax=P[a][1]*c,ay=P[a][0],dx=P[b][1]*c-ax,dy=P[b][0]-ay,L=dx*dx+dy*dy;let m=0,k=0;
  for(let i=a+1;i<b;i++){const px=P[i][1]*c-ax,py=P[i][0]-ay,u=L?Math.max(0,Math.min(1,(px*dx+py*dy)/L)):0,d=(px-u*dx)**2+(py-u*dy)**2;if(d>m){m=d;k=i}}
  if(m>t*t){keep[k]=1;st.push([a,k],[k,b])}}
 return P.filter((_,i)=>keep[i])}
function enc(P){let o='',y=0,x=0;const e=v=>{v=v<0?~(v<<1):v<<1;let s='';while(v>=32){s+=String.fromCharCode((32|(v&31))+63);v>>=5}return s+String.fromCharCode(v+63)};
 for(const p of P){const a=Math.round(p[0]*1e4),b=Math.round(p[1]*1e4);o+=e(a-y)+e(b-x);y=a;x=b}return o}
const laenge=P=>P.slice(1).reduce((s,p,i)=>s+hav(P[i],p),0),r1=v=>Math.round(v*10)/10;
const T=[];for(const[s,x]of Object.entries(B)){T.push({id:s,km:x.km,weg:x.weg,halte:x.stops.map(h=>[h[1],h[2]]),haupt:1});x.sim.forEach((q,i)=>T.push({id:s+'-'+(i+1),km:q.km,weg:q.weg,halte:[q.weg[0],q.weg.at(-1)]}))}
for(const[s,x]of Object.entries(W)){const f=(id,q,h,haupt)=>T.push({id,km:q.kw||q.km,weg:q.weg,halte:h,haupt,welt:1,flug:!w.window.AUTO(q)});f('w'+s,x,x.stops.filter(h=>h[3]!==0).map(h=>[h[1],h[2]]),1);x.sim.forEach((q,i)=>f('w'+s+'-'+(i+1),q,[q.weg[0],q.weg.at(-1)],0))}
for(const[b,L]of Object.entries(E))for(const x of L){const h=x.stops.filter(v=>v[3]!==0).map(v=>[v[1],v[2]]);T.push({id:b+x.nr,km:x.km,weg:h,halte:h,haupt:0,welt:1});
 x.sim.forEach((q,i)=>{const a=x.stops[q.ab];if(!q.fest)T.push({id:b+x.nr+'-'+(i+1),km:Math.max(3,Math.round(hav([a[1],a[2]],q.at)*1.35)),weg:[[a[1],a[2]],q.at],halte:[[a[1],a[2]],q.at],haupt:0,welt:1,flug:1})})}
const neu={};let i=0;
for(const t of T){const hash=crypto.createHash('md5').update(JSON.stringify([V,t.km,t.weg,t.halte])).digest('hex').slice(0,8);
 if(alt[t.id]?.hash===hash&&alt[t.id].p&&(alt[t.id].an||t.flug)){neu[t.id]=alt[t.id];continue}
 const K=[];const a=await strecke(t.weg);if(a){a.g=stiche(a.g,t.halte);a.km=laenge(a.g);a.art='weg';K.push(a)}
 if(t.haupt){const b=await strecke(t.halte);if(b){b.g=stiche(b.g,t.halte);b.km=laenge(b.g);b.art='halte';K.push(b)}}
 K.sort((p,q)=>Math.abs(Math.log(p.km/t.km))-Math.abs(Math.log(q.km/t.km)));const k=K[0];
 const o0=alt[t.id]||{},an=o0.an||t.flug?null:await osrm([WIEN,t.weg[0]]),he=t.haupt&&!t.welt&&!o0.he?await osrm([t.weg.at(-1),WIEN]):null;
 const o={hash,buch:t.km};if(o0.an)o.an=o0.an;if(o0.he)o.he=o0.he;if(k){const g=dp(k.g,!t.welt||k.km<800?.0007:k.km<2500?.0015:.003);o.p=enc(g);o.km=Math.round(k.km);o.art=k.art;o.weit=Math.round(k.weit)}
 if(an)o.an={h:r1(an.h),f:r1(an.f),km:Math.round(an.km)};if(he)o.he={h:r1(he.h),f:r1(he.f)};
 neu[t.id]=o;console.log(++i,t.id,'Buch',t.km,'OSRM',K.map(q=>q.art+' '+Math.round(q.km)).join(' / '),'Anreise',JSON.stringify(o.an),'Heim',JSON.stringify(o.he),'weit',o.weit);
 fs.writeFileSync('wege.json','{\n'+Object.entries(neu).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n')}
fs.writeFileSync('wege.json','{\n'+Object.entries(neu).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n');
console.log(n,'Anfragen',Object.values(neu).filter(o=>!o.p).length,'unvollständig');
