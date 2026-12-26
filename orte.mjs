import fs from 'node:fs';const Q=JSON.parse(fs.readFileSync('fragen.json','utf8'));let R={};try{R=JSON.parse(fs.readFileSync('antworten.json','utf8'))}catch{}
for(const q of Q){if(R[q]?.length)continue;const[c,t]=q.split('|');
 for(let i=0;i<3;i++){await new Promise(r=>setTimeout(r,1150+i*4000));
  try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=de&countrycodes='+c+'&q='+encodeURIComponent(t),{headers:{'User-Agent':'VanRouten/1.0 (privates Hobbyprojekt, github.com/steph770/VanRouten)'}});
   if(!r.ok){console.log(r.status,q);continue}const j=await r.json();R[q]=j.map(x=>[+(+x.lat).toFixed(4),+(+x.lon).toFixed(4),x.category+'/'+x.type,x.display_name.slice(0,90),+(+x.importance).toFixed(2)]);if(!j.length)console.log('leer',q);break}catch(e){console.log(e.message,q)}}}
fs.writeFileSync('antworten.json',JSON.stringify(R,null,0));
