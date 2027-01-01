const C='f20-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=[
 "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
 "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js",
 "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/environments/RoomEnvironment.js",
 "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(FILES),...CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)))])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// omat tiedostot: verkko ensin (päivitykset näkyvät), kirjastot ja fontit: välimuisti ensin
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const own=new URL(q.url).origin===location.origin;
 const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(q,copy));}return r;});
 e.respondWith(own?net().catch(()=>caches.match(q,{ignoreSearch:true})):caches.match(q.url).then(h=>h||net()));});
