'use strict';
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),de=n=>n.toLocaleString('de-AT');
const REG=['Südeuropa','Westeuropa','Mittel- und Osteuropa','Nordeuropa'],KON=['Afrika & Naher Osten','Amerika','Asien','Europa','Ozeanien'],HEX=['#d23c2a','#1f4fa8'],BN=['Van-Trips Europa','Roadtrips weltweit'];
const MON=['Jänner','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],MK=['Jän','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const tage=s=>(s.match(/\d+/g)||[1]).map(n=>n*(/Woche/.test(s)?7:1));

// ---- Touren: je 50 aus zwei Büchern plus ähnliche. c = Buch: 0 Van (rot), 1 Roadtrips weltweit (blau). Reisezeit und Dauer der ähnlichen Touren sind geschätzt. ----
const ZEIT={'Der Wald der blauen Blumen':[4,5],'Das Rosental':[5,6],'Das Königreich der Tulpen':[4,5],'Weihnachtszauber':[12,1,2,3],'Rund um das Stilfser Joch':[6,7,8,9,10],'Gebirgszüge im Westen Österreichs':[6,7,8,9,10],'Die Transfogarascher Hochstraße':[7,8,9,10],'Die Adlerstraße':[6,7,8,9],'Die Trollstraße':[6,7,8,9],'Die Westfjorde':[6,7,8,9],'Käsetour in den Niederlanden':[4,5,6,7,8,9],'Das Fürstentum Andorra':[6,7,8,9],'Zwischen Alt Pirineu und Aigüestortes':[6,7,8,9],'Die Pyrenäen von Aragonien':[6,7,8,9],'In dem Park Los Valles Occidentales':[6,7,8,9],'Das Valbonatal':[6,7,8,9],'Nationalpark Triglav':[6,7,8,9],'Die Puszta-Ebene':[4,5,6,9,10]};
const zeit=(n,a)=>ZEIT[n]||(a<30?[1,2,3,4,5,6,7,8,9,10,11,12]:a<38.7?[3,4,5,9,10,11]:a<43.7?[4,5,6,9,10]:a<57?[5,6,7,8,9]:[6,7,8]);
const T=[],ID={};
for(const[s,r,t,l,,,m,k]of ROUTEN){const b=BUCH[s],d=tage(b.dauer);
 const x={id:''+s,c:0,kon:'Europa',p:s,ww:s+3,sp:s+4,r,t,l,m,k,...b,d0:d[0],d1:d.at(-1)};T.push(ID[s]=x);
 b.sim.forEach((q,i)=>{const n=Math.max(1,Math.round(q.km/90)),e=Math.max(n+1,Math.round(q.km/50));
  const y={id:s+'-'+(i+1),c:0,kon:'Europa',p:s+4,r,t:q.n,l:q.l,k:q.k,km:q.km,ca:q.ca,web:q.web,weg:q.weg,a:q.a,b:q.b,m:zeit(q.n,q.weg[0][0]),d0:n,d1:e,dauer:n+' bis '+e+' Tage',eltern:x};T.push(ID[y.id]=y)})}
for(const[p,b]of Object.entries(ROADTRIPS)){const s=+p,fertig=q=>{q.c=1;q.kon=KONT(...q.weg[0]);q.flug=!AUTO(q);
  if(!q.dauer){q.dg=1;const n=Math.max(1,Math.round(q.km/250)),e=q.km<=80?1:Math.max(n+1,Math.round(q.km/150));q.dauer=e===1?'1 Tag':n+' bis '+e+' Tage'}
  const d=tage(q.dauer);q.d0=d[0];q.d1=d.at(-1);T.push(ID[q.id]=q);return q};
 const x=fertig({ww:s+3,sp:s+4,...b,id:'w'+s,p:s});
 b.sim.forEach((q,i)=>fertig({...q,id:'w'+s+'-'+(i+1),p:x.sp,t:q.n,eltern:x,zg:!q.mb}))}
for(const x of T){x.mitte=x.weg[x.weg.length>>1];x.such=(x.t+' '+x.l+' '+x.k+' '+(x.stops?x.stops.map(s=>s[0]).join(' '):x.a+' '+x.b)).toLowerCase()}
const std=x=>x.flug?'Flug':x.an?.text?x.an.text:x.an?(x.an.h<1?'unter 1':de(x.an.h<10?Math.round(x.an.h*2)/2:Math.round(x.an.h)))+' h':'-';

const KEY='van-routen-v1';let S={fav:[],done:[]};try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({fav:S.fav,done:S.done}))}catch{}};
// Filter gelten nur bis zum Schließen: beim Öffnen soll immer die ganze Karte da sein.
const F0={q:'',m:0,h:0,t:0,r:'',s:'',a:false};let F={...F0},B='',vis=T,sim=false,wahl=null,cur=null,unter=null,view='karte',vorher='karte';

// ---- Karte ----
// Kartenprojektion je Linie nur einmal rechnen (unsere Linien ändern sich nie), das macht den Zoom deutlich schneller
L.Polyline.prototype._projectLatlngs=function(P,out,bd){if(!(P[0]instanceof L.LatLng)){for(const r of P)this._projectLatlngs(r,out,bd);return}
 let c=P._w;if(!c){c=P._w=new Float64Array(P.length*2);P.forEach((q,i)=>{const p=L.CRS.EPSG3857.latLngToPoint(q,0);c[2*i]=p.x;c[2*i+1]=p.y})}
 const k=2**this._map.getZoom(),o=this._map.getPixelOrigin(),r=Array(P.length);for(let i=0;i<r.length;i++)bd.extend(r[i]=new L.Point(Math.round(c[2*i]*k)-o.x,Math.round(c[2*i+1]*k)-o.y));out.push(r)};
const breit=()=>innerWidth>=760;
const map=L.map('map',{zoomSnap:.1,touchZoom:false,bounceAtZoomLimits:false,minZoom:.4,maxZoom:15,maxBounds:[[-62,-200],[84,200]],maxBoundsViscosity:.8,attributionControl:false,fadeAnimation:false});
L.control.attribution({prefix:false}).addAttribution('Karte: Natural Earth, Routen: <a href="https://project-osrm.org" target="_blank" rel="noopener">OSRM</a>').addTo(map);
const start=()=>map.fitBounds(breit()?[[35.5,-22],[68.5,31]]:[[36,-10],[62,27]],{animate:false}),welt=()=>map.fitBounds([[-46,-158],[66,176]],{animate:false});start();
for(const[n,z]of[['basis',200],['strassen',250],['linien',450]])map.createPane(n).style.zIndex=z;
const bas=L.svg({pane:'basis',padding:.4}),flach=L.canvas({pane:'linien',padding:.3});
// Ab dieser Vergrößerung liegt die echte Straßenkarte darunter
const AB=8;L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{pane:'strassen',minZoom:AB,maxZoom:19,noWrap:true,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
const pinsL=L.layerGroup().addTo(map),orte=L.layerGroup().addTo(map),halteL=L.layerGroup().addTo(map);let ORT=[],halte=[];
const icon=(c,t)=>L.divIcon({className:c,html:'<span>'+esc(t)+'</span>',iconSize:[0,0]});
const LO={renderer:flach,pane:'linien',interactive:false,className:'weg',lineCap:'round',lineJoin:'round',smoothFactor:1.2};
function linien(){for(const x of T){if(x.z)continue;const p=x.pfad||x.weg;x.z=[L.polyline(p,{...LO,color:'#fff'}),L.polyline(p,{...LO,color:HEX[x.c]})]}}
const sichtbar=x=>cur?(x===cur||x.eltern===cur):vis.includes(x)&&(!x.eltern||sim||F.a||x===wahl);
function malen(){const fokus=unter||cur||wahl,z=map.getZoom(),k=z<2.5?-1:z<5?0:z<7?1:2;
 const an=[];for(const x of T){const s=sichtbar(x);if(!s){x.z.forEach(l=>l.remove());continue}an.push(x)}
 an.sort((a,b)=>(a===fokus)-(b===fokus)||!!b.eltern-!!a.eltern);
 for(const x of an){const f=x===fokus,blass=fokus&&!f&&!cur,w=(x.eltern?2:3)+k+(f?2:0),d=x.eltern&&!f?'1 '+(w+3):null;
  x.z[0].setStyle({weight:w+(x.eltern&&!f?2:3),opacity:blass?.35:.95});x.z[1].setStyle({weight:w,opacity:blass?.35:1,dashArray:d});x.z.forEach(l=>{l.addTo(map);l.bringToFront()})}
 beschriften()}
function beschriften(){pinsL.clearLayers();orte.clearLayers();const z=map.getZoom(),sz=map.getSize(),bd=map.getBounds().pad(.05),box=cur?[[0,0,62,106]]:[[0,0,62,106],[sz.x-250,0,sz.x,62]];
 const frei=r=>!box.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);
 if(!cur){const L1=T.filter(x=>sichtbar(x)&&!x.eltern||x===wahl).sort((a,b)=>(b===wahl)-(a===wahl)||S.fav.includes(b.id)-S.fav.includes(a.id)||b.km-a.km);
  for(const x of L1){const p=map.latLngToContainerPoint(x.mitte),r=[p.x-17,p.y-13,p.x+17,p.y+13];if(x!==wahl&&!frei(r)){if(z<4&&frei([p.x-3,p.y-3,p.x+3,p.y+3]))L.marker(x.mitte,{interactive:false,keyboard:false,icon:L.divIcon({className:'punkt k'+x.c,iconSize:[10,10]})}).addTo(pinsL);continue}box.push(r);
   L.marker(x.mitte,{interactive:false,keyboard:false,icon:L.divIcon({className:'pin k'+x.c+(S.fav.includes(x.id)?' fav':'')+(x===wahl?' on':''),html:x.p,iconSize:[34,26]})}).addTo(pinsL)}}
 // Seitenschilder der ähnlichen Touren: auf der Übersicht erst ab mittlerer Vergrößerung
 const P=halte.map(h=>({h,p:map.latLngToContainerPoint(h.at)}));for(const{p}of P)box.push([p.x-7,p.y-7,p.x+7,p.y+7]);
 if(cur||z>=4.8)for(const x of T){if(!x.eltern||x===wahl||!sichtbar(x))continue;const p=map.latLngToContainerPoint(x.mitte),r=[p.x-16,p.y-12,p.x+16,p.y+12];if(!bd.contains(x.mitte)||!frei(r))continue;box.push(r);
  L.marker(x.mitte,{interactive:false,keyboard:false,icon:L.divIcon({className:'pin s k'+x.c+(S.fav.includes(x.id)?' fav':''),html:x.p,iconSize:[32,24]})}).addTo(pinsL)}
 for(const{h,p}of P){const e=h.m.getElement()?.firstChild;if(!e)continue;e.style.display='';const w=e.offsetWidth||h.n.length*8;let ok=0;
  for(const[x,y]of[[10,-7],[-w-10,-7],[-w/2,9],[-w/2,-23]]){const q=[p.x+x,p.y+y,p.x+x+w,p.y+y+14];if(q[0]<2||q[2]>sz.x-2||!frei(q))continue;box.push(q);e.style.cssText=`left:${x}px;top:${y}px`;ok=1;break}
  if(!ok)e.style.display='none'}
 if(z<4||z>=AB)return;const max=z<5?1:z<6?2:z<7?4:6;
 for(const o of ORT)if((o.c||o.r<=max)&&bd.contains(o.at)){const p=map.latLngToContainerPoint(o.at),r=[p.x-4,p.y-8,p.x+12+o.n.length*7,p.y+8];if(!frei(r))continue;box.push(r);L.marker(o.at,{icon:icon('ort',o.n),interactive:false,keyboard:false}).addTo(orte)}}
map.on('zoomend',malen);map.on('moveend',beschriften);
map.on('click',e=>{const kand=T.filter(x=>x.z[1]._map&&sichtbar(x));let best=null,bd=26;
 for(const x of kand){const q=map.latLngToContainerPoint(x.mitte).distanceTo(e.containerPoint);let d=q<18?q/3:99;
  const c=x.z[1].closestLayerPoint(e.layerPoint);if(c)d=Math.min(d,c.distance+(x.eltern?3:0));if(d<bd){bd=d;best=x}}
 if(cur){if(best&&best!==cur)gehe('seite-'+best.id);return}
 waehle(best)});
// Nur Länder und Seen in der Nähe des Ausschnitts zeichnen, sonst rechnet das Handy bei jedem Zoom die ganze Welt neu
const LAND=[];function umgebung(){const b=map.getBounds().pad(.8),w=map.getZoom()<4;let neu=0;for(const o of LAND){const s=b.intersects(o.b)&&(o.land||!w||o.gross);if(s===!!o.l._map)continue;if(s){o.l.addTo(map);neu|=o.land}else o.l.remove()}
 if(neu)for(const o of LAND)if(o.land&&o.l._map)o.l.bringToBack()}
map.on('moveend',umgebung);
fetch('basis.json').then(r=>r.json()).then(a=>{for(const o of a)if(o.k!=='ort'){const l=L.polygon(o.p,{renderer:bas,pane:'basis',className:o.k,interactive:false,smoothFactor:.7,stroke:o.k==='land',color:'',fillColor:'',fillOpacity:1,weight:1}),b=l.getBounds();LAND.push({l,b,land:o.k==='land',gross:(b.getNorth()-b.getSouth())*(b.getEast()-b.getWest())>1.5})}umgebung();
 ORT=a.filter(o=>o.k==='ort').sort((p,q)=>q.c-p.c||p.r-q.r);beschriften()}).catch(()=>{});

// Zwei-Finger-Zoom über Pointer Events. Greift auch, wenn ein Finger auf Knopf oder Kurzkarte liegt oder noch eine Zoomanimation läuft.
{const el=$('buehne'),F2=new Map();let g=null,raf=0;
 const pt=e=>{const r=$('map').getBoundingClientRect();return L.point(e.clientX-r.left,e.clientY-r.top)},zwei=()=>[...F2.values()].slice(0,2);
 const beginn=()=>{map._stop();if(map._animatingZoom)map._onZoomTransitionEnd();const[a,b]=zwei();g={d:Math.max(20,a.distanceTo(b)),z:map.getZoom(),ll:map.containerPointToLatLng(a.add(b).divideBy(2)),neu:null}};
 const ende=()=>{if(!g)return;cancelAnimationFrame(raf);const n=g.neu;g=null;if(n){map._resetView(n[0],n[1]);map.fire('zoomend')}};
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;if(e.isPrimary)F2.clear();F2.set(e.pointerId,pt(e));if(F2.size===2)beginn()},true);
 addEventListener('pointermove',e=>{if(!F2.has(e.pointerId))return;F2.set(e.pointerId,pt(e));if(!g||F2.size<2)return;
  const[a,b]=zwei(),z=Math.max(map.getMinZoom(),Math.min(map.getMaxZoom(),map.getScaleZoom(a.distanceTo(b)/g.d,g.z))),m=a.add(b).divideBy(2).subtract(map.getSize().divideBy(2));
  if(!g.neu&&Math.abs(z-g.z)<.02)return;if(!g.neu)map._moveStart(true,false);
  g.neu=[map.unproject(map.project(g.ll,z).subtract(m),z),z];cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(g?.neu)map._move(g.neu[0],g.neu[1],{pinch:true,round:false})})},true);
 for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(F2.delete(e.pointerId)&&F2.size<2)ende()},true)}

// ---- Bausteine ----
const nr=x=>`<span class="nr k${x.c}${x.eltern?' s':''}"><small>Seite</small>${x.p}</span>`;
const mon=x=>`<div class="mon k${x.c}${x.eltern&&!x.mb||x.zg?' g':''}" role="img" aria-label="Beste Reisezeit: ${x.m.map(i=>MON[i-1]).join(', ')}">${MON.map((n,i)=>`<span class="${x.m.includes(i+1)?'j':''}">${n[0]}</span>`).join('')}</div>`;
const wert=x=>`<div class="wert"><span><strong>${std(x)}</strong>ab Wien</span><span><strong>${x.dauer}</strong>${x.dg||x.eltern&&!x.c?'geschätzt':'Tour'}</span><span><strong>${x.ca?'ca. ':''}${de(x.km)} km</strong>Strecke</span></div>`;
function waehle(x){wahl=x;const k=$('karte');k.hidden=!x;
 if(x){k.innerHTML=`<div class="o">${nr(x)}<div><b>${esc(x.t)}</b><i>${esc(x.eltern?x.l+', ähnlich wie S. '+x.eltern.p:x.l)}<br>Buch: ${BN[x.c]}</i></div><button class="zu" aria-label="Schließen">×</button></div>${wert(x)}${mon(x)}<button class="go" style="margin-top:12px">Route ansehen</button>`;
  k.querySelector('.zu').onclick=()=>waehle(null);k.querySelector('.go').onclick=()=>gehe('seite-'+x.id);
  const p=map.latLngToContainerPoint(x.mitte),u=map.getSize().y-k.offsetHeight-40;if(p.y>u&&view==='karte')map.panBy([0,p.y-u+20])}
 malen()}

// ---- Filter und Liste ----
const passt=x=>(B===''||x.c===B)&&(!F.q||x.such.includes(F.q)||F.q===''+x.p)&&(!F.m||x.m.includes(F.m))&&(!F.h||x.an&&x.an.h<=F.h)&&(!F.t||x.d0<=F.t)&&(F.r===''||(B===0?x.r:x.kon)===F.r)&&(!F.s||(F.s==='fav'?S.fav.includes(x.id):S.done.includes(x.id)===(F.s==='done')));
const aktiv=()=>Object.keys(F0).filter(k=>F[k]!==F0[k]).length;
function filtern(){vis=T.filter(passt);const n=vis.filter(x=>!x.eltern||F.a),a=aktiv(),so=$('sort').value;
 const w={s:x=>x.p,h:x=>x.an?x.an.h:999,d:x=>x.d0*100+x.d1,k:x=>x.km}[so];n.sort((p,q)=>w(p)-w(q)||p.c-q.c||p.p-q.p);
 const txt=n.length===1?'1 Route':n.length+' Routen';$('anz').textContent=txt;$('fok').textContent=n.length?txt+' zeigen':'Keine Route passt';$('reset').hidden=!a;
 document.querySelectorAll('.fb').forEach(b=>{b.textContent=a?'Filter ('+a+')':'Filter';b.classList.toggle('an',!!a)});
 $('ul').innerHTML=n.map(x=>`<li><button class="rt" data-id="${x.id}">${nr(x)}<span><b>${esc(x.t)}</b><i>${esc(x.l)}${B===''?', '+BN[x.c]:''}${S.fav.includes(x.id)?', gemerkt':''}${S.done.includes(x.id)?', gefahren':''}</i>${wert(x)}${mon(x)}</span></button></li>`).join('')||'<li class="leer">Keine Route passt zu diesen Filtern. Lockere einen Filter oder setze sie zurück.</li>';
 if(wahl&&!vis.includes(wahl))waehle(null);else malen()}
$('ul').onclick=e=>{const b=e.target.closest('.rt');if(b)gehe('seite-'+b.dataset.id)};$('sort').onchange=filtern;
const CH={fm:['m',MK.map((n,i)=>[i+1,n])],fh:['h',[[5,'bis 5 h'],[10,'bis 10 h'],[15,'bis 15 h'],[20,'bis 20 h'],[30,'bis 30 h']]],ft2:['t',[[3,'bis 3'],[5,'bis 5'],[7,'bis 7'],[10,'bis 10'],[14,'bis 14']]],fr:['r',[]],fs:['s',[['fav','Gemerkt'],['neu','Noch nicht gefahren'],['done','Gefahren']]]};
function chips(){CH.fr[1]=B===0?REG.map((n,i)=>[i,n]):B===1?KON.map(n=>[n,n]):[];$('fr').parentNode.hidden=B==='';for(const id in CH){const[k,o]=CH[id];$(id).innerHTML=o.map(([v,n],i)=>`<button type="button" data-i="${i}" aria-pressed="${F[k]===v}">${n}</button>`).join('')}$('q').value=F.q;$('fa').checked=F.a}
for(const id in CH)$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;const[k,o]=CH[id],v=o[b.dataset.i][0];F[k]=F[k]===v?F0[k]:v;$(id).querySelectorAll('button').forEach((c,i)=>c.setAttribute('aria-pressed',F[k]===o[i][0]));filtern()};
$('q').oninput=e=>{F.q=e.target.value.trim().toLowerCase();filtern()};$('fa').onchange=e=>{F.a=e.target.checked;filtern()};
$('reset').onclick=()=>{F={...F0};chips();filtern()};
document.querySelectorAll('.fb').forEach(b=>b.onclick=()=>{chips();$('fd').showModal()});$('fd').onclick=e=>{if(e.target===$('fd'))$('fd').close()};
// Buch wählen: der Kartenausschnitt springt nur mit, wenn das andere Buch sonst nicht zu sehen wäre
$('bw').onclick=e=>{const b=e.target.closest('button');if(!b)return;const alt=B;B=b.dataset.b===''?'':+b.dataset.b;if(B===alt)return;F.r='';
 document.querySelectorAll('#bw button').forEach(c=>c.setAttribute('aria-pressed',c===b));if(wahl)waehle(null);
 if(view==='karte'||breit()){B===1?welt():B===0?start():0}chips();filtern();$('panel').scrollTop=0};
$('sim').onclick=()=>{sim=!sim;$('sim').setAttribute('aria-pressed',sim);if(!sim&&wahl?.eltern)waehle(null);else malen()};

// ---- Detail ----
const gm=p=>'https://www.google.com/maps/search/?api=1&query='+p.join(',');
function dir(s,e,v){return 'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+s+'&destination='+e+(v.length?'&waypoints='+encodeURIComponent(v.map(p=>p.join(',')).join('|')):'')}
const tourLink=x=>{const P=x.stops?x.stops.filter(v=>v[3]!==0).map(v=>[v[1],v[2]]):x.weg;let v=P.slice(1,-1);if(v.length>9)v=v.filter((_,i)=>Math.floor(i*9/v.length)!==Math.floor((i-1)*9/v.length)||!i);return dir(P[0].join(','),P.at(-1).join(','),v)};
const ext=(u,t,c='')=>`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const faehre=x=>x.an&&x.an.f>=.3?` Davon rund ${de(x.an.f<10?Math.round(x.an.f*2)/2:Math.round(x.an.f))} h auf der Fähre oder im Autozug, ohne Wartezeit.`:'';
const linie=x=>x.c&&!x.pfad?'<p class="q">Verlauf auf der Karte vereinfacht: Der Routendienst findet hier keine passende Straße.</p>':x.kurz?'<p class="q">Die Linie zeigt den Grundverlauf. Die Buchroute macht unterwegs mehr Abstecher und ist daher länger.</p>':'';
const knoepfe=x=>`<button data-m="fav" data-id="${x.id}" aria-pressed="${S.fav.includes(x.id)}">${S.fav.includes(x.id)?'Gemerkt':'Merken'}</button><button data-m="done" data-id="${x.id}" aria-pressed="${S.done.includes(x.id)}">${S.done.includes(x.id)?'Gefahren':'Als gefahren abhaken'}</button>`;
function detail(){const x=cur;
 $('detail').innerHTML=`<button class="txt" id="back">${vorher==='liste'?'Zurück zur Liste':'Zurück zur Karte'}</button><h2>${esc(x.t)}</h2><p>${esc(x.k)}</p>
<div class="zahl"><div><strong>${std(x)}</strong>Anreise ab Wien</div><div><strong>${x.dauer.replace(/ Tage$/,'').replace(' bis ','-')}${/Tage$/.test(x.dauer)?' Tage':''}</strong>${x.dg?'Dauer geschätzt':'Tourdauer'}</div><div><strong>${x.ca?'ca. ':''}${de(x.km)} km</strong>Strecke</div></div>
${x.c?'<p class="q">Buch: '+BN[1]+'</p>':''}<div class="buch k${x.c}"><div><strong>S. ${x.p}</strong>Bericht und Karte</div><div><strong>S. ${x.ww}</strong>${x.c?'Wegweiser':'Roadmap'}</div><div><strong>S. ${x.sp}</strong>Ähnliche Touren</div></div>
<h3>Beste Reisezeit</h3>${mon(x)}<p class="q" style="margin-top:6px">${esc(x.zeit)}</p>
${x.hinweis?`<p><b>Hinweis:</b> ${esc(x.hinweis)}</p>`:''}
<div class="akt">${ext(tourLink(x),'Route in Google Maps','go')}${x.flug?'':ext(dir('Wien',x.weg[0].join(','),[]),'Anreise in Google Maps')}${knoepfe(x)}</div>
<dl><dt>Stationen</dt><dd>${x.stops.map(s=>esc(s[0])).join(' - ')}</dd><dt>Länder</dt><dd>${esc(x.l)}</dd>${x.essen?`<dt>Probieren</dt><dd>${esc(x.essen)}</dd>`:''}${x.c?`<dt>Anspruch</dt><dd>${['Leicht','Mittel','Legendär'][x.sg]}</dd>`:''}${x.kmt?`<dt>Länge</dt><dd>${esc(x.kmt)} km</dd>`:''}${x.tipp?`<dt>Tipp</dt><dd>${esc(x.tipp)}</dd>`:''}${x.he?`<dt>Heimfahrt</dt><dd>${std({an:x.he})} ab ${esc(x.stops.at(-1)[0])}</dd>`:''}</dl>
${x.flug?'<p class="q">Mit dem Auto ab Wien nicht sinnvoll erreichbar.</p>':`<p class="q">Fahrzeiten ohne Pausen und Stau.${faehre(x)}</p>`}${linie(x)}${x.unsicher?`<p class="q">${esc(x.unsicher)}.</p>`:''}
${x.c?(x.web?`<div class="akt">${ext('https://'+x.web,'Website')}</div>`:''):`<h3>${x.spot.art}</h3><p><b>${esc(x.spot.n)}</b><br>${esc(x.spot.d)}</p><div class="akt">${ext(gm(x.spot.at),'Platz in Google Maps')}${x.spot.web?ext('https://'+x.spot.web.replace(/^www\.spots/,'spots'),'Reservieren'):''}</div>`}
<h3>Ähnliche Touren auf S. ${x.sp}</h3><p class="q">${x.fehlt?'Diese Buchseite fehlt noch.':x.c?'Umrandete Monate und als geschätzt markierte Dauer stehen nicht im Buch.':'Reisezeit und Dauer nennt das Buch hier nicht, beides ist geschätzt.'}</p>
${T.filter(y=>y.eltern===x).map(y=>`<div class="sm" id="t${y.id}"><b>${esc(y.t)}</b><span class="q">${esc(y.l)}, ${y.a===y.b?'Rundtour ab '+esc(y.a):esc(y.a)+' - '+esc(y.b)}</span>${wert(y)}${mon(y)}<p style="margin-top:10px">${esc(y.k)}${faehre(y)}${y.kmt?' Länge: '+esc(y.kmt)+' km.':''}${y.unsicher?' '+esc(y.unsicher)+'.':''}</p>${linie(y)}<div class="akt"><button data-z="${y.id}">Auf der Karte zeigen</button>${ext(tourLink(y),'Google Maps')}${y.web?ext('https://'+y.web,'Website'):''}${knoepfe(y)}</div></div>`).join('')}`;
 $('back').onclick=()=>gehe(vorher);
 $('detail').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z)gehe('seite-'+b.dataset.z);
  if(b.dataset.m){const k=b.dataset.m,i=b.dataset.id,an=!S[k].includes(i);S[k]=an?[...S[k],i]:S[k].filter(s=>s!==i);save();b.setAttribute('aria-pressed',an);b.textContent=k==='fav'?(an?'Gemerkt':'Merken'):(an?'Gefahren':'Als gefahren abhaken');filtern()}}}
function zoom(x){const g=L.latLngBounds(x.pfad||x.weg);if(x.spot)g.extend(x.spot.at);map.fitBounds(g,{animate:false,paddingTopLeft:[62,34],paddingBottomRight:[breit()?62:44,34]})}
function halteSetzen(x){halteL.clearLayers();halte=[];if(!x)return;
 const add=(n,at,c)=>halte.push({n,at,m:L.marker(at,{icon:icon(c,n),interactive:false,keyboard:false}).addTo(halteL)});
 if(x.stops){const st=x.stops.filter((s,i)=>!i||s[0]!==x.stops[0][0]);for(const s of[st[0],st.at(-1),...st.slice(1,-1)])add(s[0],[s[1],s[2]],'stop k'+x.c);if(x.spot)add(x.spot.kurz,x.spot.at,'stop pick')}
 else{add(x.a,x.weg[0],'stop k'+x.c);if(x.b!==x.a)add(x.b,x.weg.at(-1),'stop k'+x.c)}}

// ---- Ansichten: #karte, #liste, #seite-10, #seite-10-2, zweites Buch #seite-w50, #seite-w50-2 ----
let blick=null,listY=0;
function gehe(h){if(location.hash==='#'+h)route();else location.hash=h}
function route(){const m=location.hash.match(/^#seite-(w?\d+)(?:-(\d))?$/),x=m&&ID[m[1]],u=x&&m[2]&&ID[m[1]+'-'+m[2]],v=x?'detail':location.hash==='#liste'?'liste':'karte';
 if(v==='detail'&&view!=='detail'){vorher=view;if(view==='karte')blick=[map.getCenter(),map.getZoom()];else listY=$('panel').scrollTop}
 const alt=cur,zurueck=view==='detail'&&v!=='detail',wechsel=view!==v;view=v;$('app').dataset.v=v;cur=x||null;unter=u||null;
 $('nk').toggleAttribute('aria-current',v==='karte');$('nl').toggleAttribute('aria-current',v==='liste');$('liste').hidden=v==='detail';$('detail').hidden=v!=='detail';
 if(wechsel)map.invalidateSize({animate:false});
 if(x){$('karte').hidden=true;wahl=null;if(alt!==x){detail();$('panel').scrollTop=0}
  document.querySelectorAll('.sm').forEach(e=>e.classList.toggle('on',!!u&&e.id==='t'+u.id));halteSetzen(u||x);malen();zoom(u||x);if(u)$('t'+u.id).scrollIntoView({block:'start'})}
 else{halteSetzen(null);if(zurueck){if(blick&&v==='karte')map.setView(blick[0],blick[1],{animate:false});else B===1?welt():start();if(v==='liste')$('panel').scrollTop=listY}malen()}}
addEventListener('hashchange',route);

function dekodieren(s){const P=[];let i=0,y=0,x=0;const n=()=>{let b,v=0,h=0;do{b=s.charCodeAt(i++)-63;v|=(b&31)<<h;h+=5}while(b>=32);return v&1?~(v>>1):v>>1};while(i<s.length){y+=n();x+=n();P.push([y/1e4,x/1e4])}return P}
const los=()=>{linien();chips();filtern();if(!/^#(liste|seite-)/.test(location.hash))history.replaceState(null,'','#karte');route()};
fetch('wege.json').then(r=>r.json()).then(w=>{for(const x of T){const o=w[x.id];if(!o)continue;// Küstenstraße mit vielen Fähren: der Routendienst weicht ins Inland aus, dann bleibt die vereinfachte Linie
  const q=o.km/(x.kw||x.km);if(o.p&&(x.c?q>.5&&q<(x.piste?1.15:1.4):!(x.eltern&&q>1.35))){x.pfad=dekodieren(o.p);x.kurz=x.c&&q<.8;x.mitte=x.pfad[x.pfad.length>>1]}x.an=o.an;x.he=o.he}
 // Kanaren: Fahrt nach Südspanien plus gut ein Tag Fähre, kein Routendienst rechnet das durch
 for(const i of['22-3','58-2'])ID[i].an={h:55,f:0,text:'über 50 h'}}).catch(()=>{}).then(los);
const ro=new ResizeObserver(()=>map.invalidateSize());ro.observe($('map'));
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
}
