// Escrito por herramientas/montar.py. Solo se ocupa de la portada: cada guía tiene el suyo.
const C='portada-cfd68db1',L=["./", "comun/base.css?v=cfd68db1", "comun/temas.css?v=cfd68db1", "comun/juegos.js?v=cfd68db1", "comun/descarga.js?v=cfd68db1", "manifest.webmanifest", "comun/img/icono-192.png", "comun/img/icono-512.png", "comun/img/portada-esmeralda.webp", "comun/img/portada-mystery-dungeon-rojo.webp", "comun/img/portada-oro.webp", "comun/img/portada-rojo-fuego.webp"],S=new Set(L.map(x=>new URL(x,self.registration.scope).pathname));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('portada-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!S.has(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
