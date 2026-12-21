#!/usr/bin/env python3
"""Prepara las guías para publicar. Ejecútalo después de tocar cualquier archivo:

    python3 herramientas/montar.py

Para cada carpeta con guía: pone la versión en los enlaces, escribe sw.js (uso sin internet)
y genera el archivo único *_100.html con todo dentro. No hay que editar esos dos a mano.
"""
import base64, hashlib, json, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
COMUN = RAIZ / 'comun'
GUIAS = {
    'pokemon-oro': ('oro', 'Pokemon_Oro_100.html'),
    'pokemon-rojo-fuego': ('rojofuego', 'Pokemon_Rojo_Fuego_100.html'),
    'pokemon-esmeralda': ('esmeralda', 'Pokemon_Esmeralda_100.html'),
    'pokemon-mystery-dungeon-rojo': ('pmd', 'Pokemon_Mystery_Dungeon_Red_100.html'),
}
TIPO = {'.webp': 'image/webp', '.png': 'image/png'}
ARCHIVOS = ['datos.js', 'contenido.js', 'app.js']
leer = lambda p: p.read_text(encoding='utf-8')
dato = lambda p: f'data:{TIPO[p.suffix]};base64,' + base64.b64encode(p.read_bytes()).decode()

SW = """// Escrito por herramientas/montar.py. Guarda la guía y las insignias para abrirla sin internet después de la primera visita.
const G='__G__',C=G+'-__V__';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(__L__)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(G+'-')&&n!=C&&n!=G+'-insignias').map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='media.retroachievements.org'){e.respondWith(caches.open(G+'-insignias').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
 if(u.origin!=location.origin||u.pathname.endsWith('_100.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
"""

css = leer(COMUN / 'base.css')
juego = leer(COMUN / 'juego.js')
css_dentro = re.sub(r'url\((img/[^)]+)\)', lambda m: f'url({dato(COMUN / m[1])})', css)
imgs_comun = sorted(set(re.findall(r'url\((img/[^)]+)\)', css)))

for carpeta, (clave, unico) in GUIAS.items():
    d = RAIZ / carpeta
    html = re.sub(r'\?v=[0-9a-f]{8}', '', leer(d / 'index.html'))
    js = {n: leer(d / n) for n in ARCHIVOS}
    imgs = sorted(p.relative_to(d).as_posix() for p in (d / 'img').rglob('*.webp'))
    v = hashlib.sha1((css + juego + html + ''.join(js.values()) + str([(d / i).stat().st_size for i in imgs])).encode()).hexdigest()[:8]
    con_v = html
    enlaces = ['../comun/base.css', *ARCHIVOS, '../comun/juego.js']
    for n in enlaces:
        assert f'"{n}"' in con_v, (carpeta, n)
        con_v = con_v.replace(f'"{n}"', f'"{n}?v={v}"')
    (d / 'index.html').write_text(con_v, encoding='utf-8')
    lista = ['./'] + [f'{n}?v={v}' for n in enlaces] + ['../comun/' + i for i in imgs_comun] + imgs
    (d / 'sw.js').write_text(SW.replace('__G__', clave).replace('__V__', v).replace('__L__', json.dumps(lista)), encoding='utf-8')
    uno = html.replace('<link rel="stylesheet" href="../comun/base.css">', '<style>' + css_dentro + '</style>')
    fijas = json.dumps({i: dato(d / i) for i in imgs})
    for n, t in js.items():
        antes = f'<script>window.IMG={fijas};</script>\n' if n == 'datos.js' else ''
        uno = uno.replace(f'<script src="{n}"></script>', antes + '<script>' + t + '</script>')
    uno = uno.replace('<script src="../comun/juego.js"></script>', '<script>' + juego + '</script>')
    assert 'src="' not in uno.split('<script>')[0] and '<script src' not in uno, carpeta
    (d / unico).write_text(uno, encoding='utf-8')
    print(carpeta, v, f'{len(uno) // 1024} KB')

# portada: versión y uso sin internet
h = re.sub(r'\?v=[0-9a-f]{8}', '', leer(RAIZ / 'index.html'))
v = hashlib.sha1((css + h + leer(COMUN / 'juegos.js')).encode()).hexdigest()[:8]
for n in ('comun/base.css', 'comun/juegos.js'):
    h = h.replace(f'"{n}"', f'"{n}?v={v}"')
(RAIZ / 'index.html').write_text(h, encoding='utf-8')
hojas = [f'{c}/img/pokemon.webp' for c in GUIAS]
fondos = ['comun/' + p.relative_to(COMUN).as_posix() for p in sorted((COMUN / 'img').iterdir())]
lista = ['./', f'comun/base.css?v={v}', f'comun/juegos.js?v={v}', 'manifest.webmanifest', *fondos, *hojas]
(RAIZ / 'sw.js').write_text("""// Escrito por herramientas/montar.py. Solo se ocupa de la portada: cada guía tiene el suyo.
const C='portada-__V__',L=__L__,S=new Set(L.map(x=>new URL(x,self.registration.scope).pathname));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('portada-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!S.has(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
""".replace('__V__', v).replace('__L__', json.dumps(lista)), encoding='utf-8')
print('portada', v)
