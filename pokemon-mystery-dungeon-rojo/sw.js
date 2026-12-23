// Escrito por herramientas/montar.py. Guarda la guía y las insignias para abrirla sin internet después de la primera visita.
const G='pmd',C=G+'-bbe28282';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "../comun/base.css?v=bbe28282", "datos.js?v=bbe28282", "contenido.js?v=bbe28282", "ruta.js?v=bbe28282", "app.js?v=bbe28282", "../comun/piezas.js?v=bbe28282", "../comun/panel.js?v=bbe28282", "../comun/lector.js?v=bbe28282", "../comun/descarga.js?v=bbe28282", "img/pokemon.webp"])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>new RegExp('^'+G+'-[0-9a-f]{8}$').test(n)&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='media.retroachievements.org'){e.respondWith(caches.open(G+'-insignias').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
 if(u.origin!=location.origin||u.pathname.endsWith('_100.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
