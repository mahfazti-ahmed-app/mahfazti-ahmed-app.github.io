const C='mahfazti-v18';
const CORE=['./','./index.html','./manifest.webmanifest','./wicon-192.png','./wicon-512.png','./wicon-maskable-512.png','./winter.css','./winter.js',
'https://cdn.tailwindcss.com','https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap','https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(CORE.map(async u=>{try{const r=await fetch(u,{mode:u.startsWith('http')?'no-cors':'same-origin',cache:'reload'});await c.put(u,r)}catch(_){}}));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.match(e.request,{ignoreSearch:false}).then(hit=>{const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit||(e.request.mode==='navigate'?caches.match('./index.html'):undefined));return hit||net}))});
