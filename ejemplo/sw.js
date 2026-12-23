// Escrito por herramientas/montar.py. Guarda la guía y las insignias para abrirla sin internet después de la primera visita.
const G='ejemplo',C=G+'-c947b571';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "../comun/base.css?v=c947b571", "datos.js?v=c947b571", "../comun/piezas.js?v=c947b571", "../comun/panel.js?v=c947b571", "../comun/lector.js?v=c947b571", "../comun/motor.js?v=c947b571", "../comun/descarga.js?v=c947b571", "img/gema.png", "img/guardian.png", "img/llave1.png", "img/llave2.png", "img/llave3.png", "img/llave4.png", "img/mapa.png", "img/portada.png", "img/reina.png"])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>new RegExp('^'+G+'-[0-9a-f]{8}$').test(n)&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='media.retroachievements.org'){e.respondWith(caches.open(G+'-insignias').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
 if(u.origin!=location.origin||u.pathname.endsWith('_100.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
