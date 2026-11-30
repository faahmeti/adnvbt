const C='adn-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Rrjeti i pari (version i ri kur ka internet), cache kur nuk ka internet
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{
   const r=await Promise.race([fetch(e.request,{cache:'no-store'}),new Promise((_,rej)=>setTimeout(()=>rej(new Error('t')),5000))]);
   if(r&&r.ok)c.put(e.request,r.clone());
   return r;
  }catch(x){
   const m=await c.match(e.request,{ignoreSearch:true});
   return m||Response.error();
  }
 })());
});
