// Escrito por herramientas/montar.py. Guarda la guía y las insignias para abrirla sin internet después de la primera visita.
const G='pmd',C=G+'-275ff869';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "../comun/base.css?v=275ff869", "datos.js?v=275ff869", "contenido.js?v=275ff869", "app.js?v=275ff869", "../comun/juego.js?v=275ff869", "../comun/img/marco-esmeralda.png", "../comun/img/marco-oro.png", "../comun/img/marco-pmd.png", "../comun/img/marco-rojofuego.png", "../comun/img/medallas-hoenn.png", "../comun/img/medallas-johto.png", "../comun/img/medallas-kanto.png", "img/pokemon.webp"])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(G+'-')&&n!=C&&n!=G+'-insignias').map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='media.retroachievements.org'){e.respondWith(caches.open(G+'-insignias').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
 if(u.origin!=location.origin||u.pathname.endsWith('_100.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
