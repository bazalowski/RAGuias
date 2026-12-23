#!/usr/bin/env python3
"""Comprueba y prepara todas las guías para publicar.

    python3 herramientas/montar.py               comprueba y escribe todo
    python3 herramientas/montar.py --comprobar   solo comprueba, no escribe nada
    python3 herramientas/montar.py --quitar-ids  permite borrar marcas de una guía ya publicada

Cada carpeta con un guia.json es una guía. Hay dos clases:
  - Con motor común (lo normal): los datos van en guia.json, los textos en ruta.md y trucos.md, y las imágenes en img/. Lo demás se escribe solo.
  - Con "motor": "propio": la carpeta trae su index.html y su app.js, como las primeras guías de Pokémon. Su ruta.md también se convierte aquí.

Si algo está mal, dice qué y dónde, y no escribe nada.
"""
import hashlib, json, pathlib, re, struct, sys, unicodedata

RAIZ = pathlib.Path(__file__).resolve().parent.parent
COMUN = RAIZ / 'comun'
TIPOS = ('progreso', 'final', 'perdible', '')
IMAGENES = ('.webp', '.png', '.gif', '.jpg', '.jpeg', '.svg')
PROPIOS = ['datos.js', 'contenido.js', 'ruta.js', 'app.js']
LECTURA = ['../comun/piezas.js', '../comun/panel.js', '../comun/lector.js']
leer = lambda p: p.read_text(encoding='utf-8')
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
huella = lambda *t: hashlib.sha1('\0'.join(t).encode()).hexdigest()[:8]
sin_v = lambda t: re.sub(r'\?v=[0-9a-f]{8}', '', t)


# ---------- colores: de dos colores del juego sale el tema entero, claro y oscuro, siempre legible
def rgb(h):
    if not re.fullmatch(r'#[0-9a-fA-F]{6}', str(h)):
        raise ValueError(f'«{h}» no es un color. Escríbelo como #1a2b3c')
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
hexa = lambda c: '#%02x%02x%02x' % tuple(max(0, min(255, round(v))) for v in c)
mezcla = lambda a, b, t: hexa([x * t + y * (1 - t) for x, y in zip(rgb(a), rgb(b))])
def luz(h):
    v = [x / 255 for x in rgb(h)]
    v = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]
def contraste(a, b):
    a, b = sorted((luz(a), luz(b)), reverse=True)
    return (a + .05) / (b + .05)
def ajusta(color, fondos, minimo, hacia):
    for i in range(41):
        c = mezcla(color, hacia, 1 - i / 40)
        if all(contraste(c, f) >= minimo for f in fondos):
            return c
    return hacia
def tema(t):
    p, a = t['principal'], t['acento']
    N, B = '#0b0c12', '#ffffff'
    cl = dict(bg=B, card=B, card2=mezcla(p, B, .07), line=mezcla(p, B, .24))
    os_ = dict(bg=mezcla(p, N, .16), card=mezcla(p, N, .3), card2=mezcla(p, N, .42), line=mezcla(p, '#8a8f9c', .55))
    f1, f2 = [cl[k] for k in ('bg', 'card', 'card2')], [os_[k] for k in ('bg', 'card', 'card2')]
    cl |= dict(ink=ajusta(mezcla(p, N, .35), f1, 9, N), mut=ajusta(mezcla(p, '#5a5f6b', .3), f1, 4.6, N), agua=ajusta(p, f1, 4.6, N), rail=ajusta(p, [B], 5.5, N))
    os_ |= dict(ink=ajusta(mezcla(p, B, .1), f2, 9, B), mut=ajusta(mezcla(p, '#c3c7d1', .25), f2, 4.6, B), agua=ajusta(a, f2, 4.6, B), rail=mezcla(p, '#05060a', .22))
    v = {k: f'light-dark({cl[k]},{os_[k]})' for k in cl}
    v |= {'orof': a, 'orot': max(('#1a1208', B), key=lambda c: contraste(c, a))}
    for k, c in (t.get('colores') or {}).items():
        v[k] = c
    return ';'.join(f'--{k}:{c}' for k, c in v.items())

def medida(p):
    """Ancho y alto de una imagen sin instalar nada."""
    b = p.read_bytes()
    if b[:8] == b'\x89PNG\r\n\x1a\n':
        return struct.unpack('>II', b[16:24])
    if b[:4] == b'RIFF' and b[8:12] == b'WEBP':
        k = b[12:16]
        if k == b'VP8X':
            return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
        if k == b'VP8L':
            n = int.from_bytes(b[21:25], 'little')
            return (n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1
        if k == b'VP8 ':
            w, h = struct.unpack('<HH', b[26:30])
            return w & 0x3fff, h & 0x3fff
    return None


# ---------- textos: ruta.md y trucos.md son etapas o artículos que empiezan por «# »
def etapas(t):
    return [x.strip() for x in re.split(r'^(?=# )', t, flags=re.M) if x.startswith('# ')]


# ---------- comprobación
class Fallos(list):
    def __init__(self, guia):
        super().__init__(); self.guia, self.avisos = guia, []
    def mal(self, t): self.append(t)
    def ojo(self, t): self.avisos.append(t)

def comprueba(d, g, F, quitar):
    """Revisa una guía del motor común y completa lo que se puede calcular (ids de pasos, medidas de mapas)."""
    def pide(o, k, donde, tipo=str):
        v = o.get(k)
        ok = isinstance(v, tipo) and not isinstance(v, bool) and v != ''
        if not ok: F.mal(f'{donde}: falta «{k}» o no es válido')
        return v if ok else tipo()
    def imagen(p, donde):
        if p and not (d / p).is_file(): F.mal(f'{donde}: no existe la imagen {p}')
        elif p and pathlib.Path(p).suffix.lower() not in IMAGENES: F.mal(f'{donde}: {p} no es una imagen')
    def unico(l, donde):
        v = set()
        for x in l:
            if x in v: F.mal(f'{donde}: el id «{x}» está repetido')
            v.add(x)
        return v
    publicada = g.get('estado') == 'publicada'
    for k in ('titulo', 'consola', 'frase'): pide(g, k, 'guia.json')
    if not g.get('portada'): (F.mal if publicada else F.ojo)('falta la «portada»: una imagen apaisada, de 600×400 o parecida')
    imagen(g.get('portada'), 'portada')
    t = g.get('tema') or {}
    for k in ('principal', 'acento'):
        try: rgb(t.get(k))
        except ValueError as e: F.mal(f'tema.{k}: {e}')
    L = pide(g, 'logros', 'guia.json', list)
    R, T = (etapas(leer(d / n)) if (d / n).is_file() else [] for n in ('ruta.md', 'trucos.md'))
    if not R: F.mal('falta ruta.md, o ninguna línea empieza por «# »: cada etapa empieza así')
    for k in ('grupos', 'fuentes'): g.setdefault(k, [])
    ids = unico([l.get('id') for l in L], 'logros'); grupos = unico([x.get('id') for x in g['grupos']], 'grupos')
    cols = g.get('colecciones') or []; cid = unico([c.get('id') for c in cols], 'colecciones')
    for l in L:
        q = f"logro {l.get('id')} «{l.get('titulo', '')}»"
        pide(l, 'id', q, int); pide(l, 'titulo', q); pide(l, 'desc', q); pide(l, 'puntos', q, int)
        if l.get('tipo', '') not in TIPOS: F.mal(f"{q}: tipo «{l['tipo']}». Vale progreso, final, perdible o vacío")
        if l.get('grupo') not in grupos: F.mal(f"{q}: su grupo «{l.get('grupo')}» no está en «grupos»")
        if l.get('cuenta') and l['cuenta'] not in cid: F.mal(f"{q}: cuenta la colección «{l['cuenta']}», que no existe")
        if not isinstance(l.get('pct', 0), (int, float)): F.mal(f'{q}: «pct» tiene que ser un número')
    tot = g.get('totales') or {}
    real = {'logros': len(L), 'puntos': sum(l.get('puntos') or 0 for l in L)}
    for k, v in real.items():
        if k in tot and tot[k] != v: F.mal(f'hay {v} {k}, pero en RetroAchievements son {tot[k]} («totales»)')
    items = set()
    for c in cols:
        pide(c, 'id', 'colección'); pide(c, 'titulo', f"colección {c.get('id')}")
        if not re.fullmatch(r'[a-z0-9]+', str(c.get('id'))): F.mal(f"colección «{c.get('id')}»: el id solo puede llevar minúsculas y números")
        for i in c.get('items') or []:
            pide(i, 'id', f"colección {c.get('id')}"); pide(i, 'nombre', f"{c.get('id')}-{i.get('id')}"); imagen(i.get('img'), f"{c.get('id')}-{i.get('id')}")
        if not c.get('items'): F.mal(f"colección {c.get('id')}: está vacía")
        items |= {f"{c.get('id')}-{x}" for x in unico([i.get('id') for i in c.get('items') or []], f"colección {c.get('id')}")}
    mapas = unico([m.get('id') for m in g.get('mapas') or []], 'mapas')
    for m in g.get('mapas') or []:
        q = f"mapa {m.get('id')}"; pide(m, 'titulo', q); imagen(pide(m, 'img', q), q); m.setdefault('puntos', [])
        if m.get('img') and (d / m['img']).is_file():
            s = medida(d / m['img'])
            if s: m['ancho'], m['alto'] = s
            elif not (m.get('ancho') and m.get('alto')): F.mal(f'{q}: escribe «ancho» y «alto» en píxeles')
        for p in m['puntos']:
            if p.get('item') not in items: F.mal(f"{q}: el punto «{p.get('item')}» no es de ninguna colección (se escribe coleccion-id)")
            if not all(isinstance(p.get(k), (int, float)) for k in 'xy') or not (0 <= p['x'] <= m.get('ancho', 9e9) and 0 <= p['y'] <= m.get('alto', 9e9)): F.mal(f"{q}: el punto «{p.get('item')}» cae fuera de la imagen")
    # textos: que cada «logro», [cosa], @ jefe y mapa exista de verdad
    llano = lambda t: re.sub(r'[^a-z0-9?!♀♂]', '', unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode() if t.isascii() is False else t.lower())
    tit = {llano(l.get('titulo', '')): l['id'] for l in L if l.get('id')}; citados = set()
    cosas = {llano(i.get('nombre', '')) for c in cols for i in c.get('items') or []} | {llano(j.get('nombre', '')) for j in g.get('jefes') or []} | {llano(m.get('titulo', '')) for m in g.get('mapas') or []}
    jefes = {llano(j.get('nombre', '')): j for j in g.get('jefes') or []}
    for nombre, textos in (('ruta.md', R), ('trucos.md', T)):
        for n, t in enumerate(textos, 1):
            q = f"{nombre}, «{t.splitlines()[0][2:]}»"
            for a, x in re.findall(r'([«‹])([^»›]+)[»›]', t):
                k = tit.get(llano(x)) or next((v for u, v in tit.items() if u.startswith(llano(x))), None)
                if not k: F.mal(f'{q}: no hay ningún logro que se llame «{x}». Para citar otra cosa usa “comillas así”')
                elif a == '«': citados.add(k)
            for x in re.findall(r'\[([^\]]+)\](?!\()', re.sub(r'[«‹][^»›]+[»›]', '', t)):
                if llano(x.split('|')[-1]) not in cosas: F.mal(f'{q}: [{x}] no es ningún objeto, jefe ni mapa de la guía')
            for l in t.splitlines():
                if l.startswith('@ ') and l != '@ perdibles':
                    if llano(l[2:]) not in jefes: F.mal(f'{q}: no hay ningún jefe que se llame «{l[2:]}»')
                    else: citados |= set(jefes[llano(l[2:])].get('logros') or [])
                if nombre == 'ruta.md' and l.startswith('## ') and '|' in l:
                    for m in l.split('|', 1)[1].split(','):
                        if m.strip().lstrip('-') not in mapas: F.mal(f"{q}: el mapa «{m.strip()}» no existe (en «{l[3:]}»)")
    for j in g.get('jefes') or []:
        q = f"jefe {j.get('nombre')}"; pide(j, 'id', q); pide(j, 'nombre', q); imagen(j.get('img'), q)
        for a in j.get('logros') or []:
            if a not in ids: F.mal(f'{q}: el logro {a} no existe')
    jid = unico([j.get('id') for j in g.get('jefes') or []], 'jefes')
    # contenido que falta: en borrador se avisa; publicada, no se deja pasar
    falta = F.mal if publicada else F.ojo
    if not any('ecánicas ocultas' in t.splitlines()[0] for t in T): falta('trucos.md no tiene el artículo «# Mecánicas ocultas»')
    corta = [t.splitlines()[0][2:] for t in R if len(t) < 700]
    if corta: F.ojo(f"etapas muy cortas para una guía que se lee: {', '.join(corta[:5])}")
    if not g['fuentes']: falta('sin «fuentes»')
    n = sum(1 for l in L if not l.get('como'))
    if n: falta(f'{n} logros sin explicar cómo se hacen («como»)')
    if ids - citados: F.ojo(f'{len(ids - citados)} logros no salen en ningún paso de la ruta')
    if publicada and not tot: F.mal('faltan los «totales» de RetroAchievements para comprobar que no falta ningún logro')
    # marcas que tenía la versión anterior y ahora no están: alguien perdería progreso
    todas = {f'a{i}' for i in ids} | items | {f'j-{i}' for i in jid}
    viejo = d / 'archivos.json'
    if viejo.is_file() and not quitar:
        perdidas = set(json.loads(leer(viejo)).get('ids', [])) - todas
        if perdidas and publicada: F.mal(f"desaparecen {len(perdidas)} marcas que ya se podían haber tocado: {', '.join(sorted(perdidas)[:6])}. Recupera esos id, o usa --quitar-ids si es a propósito")
    g['ruta'], g['trucos'] = R, T
    return sorted(todas)


# ---------- páginas
PAGINA = '''<!DOCTYPE html>
<html lang="es" data-juego="{id}" data-motor>
<head>
<meta charset="utf-8">
<!-- Escrito por herramientas/montar.py a partir de guia.json. No se edita a mano. -->
<title>{titulo} al 100 %</title>
<meta name="description" content="{desc}">{robots}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="{color}">
<link rel="stylesheet" href="../comun/base.css">
<style>[data-juego="{id}"]{{{tema}}}</style>
</head>
<body>
<header class="hud"><h1>{corto}</h1><nav class="rail" aria-label="Secciones"></nav></header>
<main></main>
<script src="datos.js"></script>
<script src="../comun/piezas.js"></script>
<script src="../comun/panel.js"></script>
<script src="../comun/lector.js"></script>
<script src="../comun/motor.js"></script>
<script src="../comun/descarga.js"></script>
</body>
</html>
'''
SW = """// Escrito por herramientas/montar.py. Guarda la guía y las insignias para abrirla sin internet después de la primera visita.
const G='__G__',C=G+'-__V__';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(__L__)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>new RegExp('^'+G+'-[0-9a-f]{8}$').test(n)&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(u.host=='media.retroachievements.org'){e.respondWith(caches.open(G+'-insignias').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));return}
 if(u.origin!=location.origin||u.pathname.endsWith('_100.html'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
"""
SW_PORTADA = """// Escrito por herramientas/montar.py. Solo se ocupa de la portada: cada guía tiene el suyo.
const C='portada-__V__',L=__L__,S=new Set(L.map(x=>new URL(x,self.registration.scope).pathname));
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('portada-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!S.has(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
"""
# las guías antiguas tenían un archivo único guardado en esta dirección; ahora se hace en el momento
DESVIO = '<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Descargar la guía</title><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="0;url=./#ruta"><p>La descarga está ahora <a href="./#ruta">dentro de la guía</a>.</p></html>\n'
html_ = lambda s: s.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')


def main():
    solo, quitar = '--comprobar' in sys.argv, '--quitar-ids' in sys.argv
    salida, fichas, claves, errores = {}, [], {}, 0
    css, motor, desc = (leer(COMUN / n) for n in ('base.css', 'motor.js', 'descarga.js'))
    panel = ''.join(leer(COMUN / n) for n in ('piezas.js', 'panel.js', 'lector.js', 'pokemon.js'))
    fondos = sorted(set(re.findall(r'url\((img/[^)]+)\)', css)))
    temas = []
    for f in sorted(RAIZ.glob('*/guia.json')):
        d, F = f.parent, Fallos(f.parent.name)
        try: g = json.loads(leer(f))
        except json.JSONDecodeError as e:
            print(f'\n✗ {d.name}\n   - guia.json está mal escrito en la línea {e.lineno}: {e.msg}'); errores += 1; continue
        propio = g.get('motor') == 'propio'
        gid = str(g.get('id', ''))
        if not re.fullmatch(r'[a-z][a-z0-9-]*', gid): F.mal('«id»: solo minúsculas, números y guiones, y que empiece por letra')
        g.setdefault('clave', f'{gid}100.v1')
        for k in (gid, g['clave']):
            if k in claves: F.mal(f'«{k}» ya lo usa la guía {claves[k]}')
            claves[k] = d.name
        if g.get('estado', 'borrador') not in ('borrador', 'publicada'): F.mal('«estado» tiene que ser borrador o publicada')
        g.setdefault('estado', 'borrador')
        antes = json.dumps(g, ensure_ascii=False)
        ids = [] if propio else comprueba(d, g, F, quitar)
        if propio and not (RAIZ / g.get('portada', 'x')).is_file(): F.mal('no existe su portada')
        print(f"{'✗' if F else '✓'} {d.name}" + ('' if g['estado'] == 'publicada' else ' (borrador: no sale en la portada)'))
        for t in F: print('   -', t)
        for t in F.avisos: print('   · aviso:', t)
        if F:
            if g['estado'] == 'publicada': errores += len(F)
            else: print('   (es un borrador: lo salto y no frena a los demás)')
            continue
        imgs = sorted(p.relative_to(d).as_posix() for p in (d / 'img').rglob('*') if p.suffix.lower() in IMAGENES)
        peso = str([(d / i).stat().st_size for i in imgs])
        if propio:
            pts, corto = g['puntos'], g['titulo']
            enlaces = ['../comun/base.css', *PROPIOS, *LECTURA, *( [] if gid == 'pmd' else ['../comun/pokemon.js']), '../comun/descarga.js']
            pag = sin_v(leer(d / 'index.html'))
            salida[d / 'ruta.js'] = '// Escrito por herramientas/montar.py a partir de ruta.md. No se edita a mano.\nwindow.RUTA=' + js(etapas(leer(d / 'ruta.md'))) + ';\n'
            cont = ''.join(salida.get(d / n) or leer(d / n) for n in PROPIOS)
        else:
            limpio = {k: v for k, v in g.items() if k not in ('ruta', 'trucos')}
            if json.dumps(limpio, ensure_ascii=False) != antes: salida[f] = json.dumps(limpio, ensure_ascii=False, indent=1) + '\n'
            t = g['tema']; tm = tema(t)
            pts, corto = {f"a{l['id']}": l['puntos'] for l in g['logros']}, g.get('corto') or g['titulo']
            enlaces = ['../comun/base.css', 'datos.js', '../comun/piezas.js', '../comun/panel.js', '../comun/lector.js', '../comun/motor.js', '../comun/descarga.js']
            pag = PAGINA.format(id=gid, titulo=html_(g['titulo']), corto=html_(corto), desc=html_(f"Guía interactiva en español para los {len(pts)} logros de {g['titulo']} en RetroAchievements. {g['frase']}"),
                                robots='' if g['estado'] == 'publicada' else '\n<meta name="robots" content="noindex">', color=ajusta(t['principal'], ['#ffffff'], 5.5, '#0b0c12'), tema=tm)
            cont = salida[d / 'datos.js'] = '// Escrito por herramientas/montar.py a partir de guia.json. No se edita a mano.\nwindow.DATOS=' + js({k: v for k, v in g.items() if k not in ('totales', 'estado', '$ayuda')}) + ';\n'
            temas.append(f'[data-juego="{gid}"]{{{tm}}}')
        v = huella(css, panel, motor, desc, pag, cont, peso)
        for n in enlaces:
            assert f'"{n}"' in pag, (d.name, n)
            pag = pag.replace(f'"{n}"', f'"{n}?v={v}"')
        salida[d / 'index.html'] = pag
        salida[d / 'sw.js'] = SW.replace('__G__', gid).replace('__V__', v).replace('__L__', json.dumps(['./'] + [f'{n}?v={v}' for n in enlaces] + ['../comun/' + i for i in fondos] + imgs))
        nombre = g.get('unico') or re.sub(r'[^A-Za-z0-9]+', '_', d.name) + '_100.html'
        salida[d / 'archivos.json'] = json.dumps({'nombre': nombre, 'img': imgs, 'ids': ids}, ensure_ascii=False) + '\n'
        if g.get('unico'): salida[d / g['unico']] = DESVIO
        fi = dict(k=gid, dir=d.name, t=g['titulo'], c=g['consola'], key=g['clave'], d=g['frase'], pts=pts, img=g['portada'] if propio else f"{d.name}/{g['portada']}")
        if g.get('pixel') is False or (g.get('tema') or {}).get('pixel') is False: fi['liso'] = 1
        if g['estado'] == 'publicada': fichas.append((g.get('orden', 1000), g['titulo'], fi))
    if errores:
        print(f"\n{errores} {'cosa' if errores == 1 else 'cosas'} por arreglar. No he escrito nada."); return 1
    fichas = [x[2] for x in sorted(fichas, key=lambda x: x[:2])]
    salida[COMUN / 'juegos.js'] = '// Escrito por herramientas/montar.py con los guia.json publicados. No se edita a mano.\nwindow.JUEGOS=[\n' + ',\n'.join(js(x) for x in fichas) + '\n];\n'
    salida[COMUN / 'temas.css'] = '/* Escrito por herramientas/montar.py: colores de cada guía, para la portada. */\n' + '\n'.join(temas) + '\n'
    por = sin_v(leer(RAIZ / 'index.html')); usa = ['comun/base.css', 'comun/temas.css', 'comun/juegos.js', 'comun/descarga.js']
    v = huella(css, por, salida[COMUN / 'juegos.js'], salida[COMUN / 'temas.css'], desc)
    for n in usa:
        assert f'"{n}"' in por, n
        por = por.replace(f'"{n}"', f'"{n}?v={v}"')
    salida[RAIZ / 'index.html'] = por
    lista = ['./'] + [f'{n}?v={v}' for n in usa] + ['manifest.webmanifest'] + ['comun/' + p.relative_to(COMUN).as_posix() for p in sorted((COMUN / 'img').iterdir())]
    lista += [x['img'] for x in fichas if not x['img'].startswith('comun/')]
    salida[RAIZ / 'sw.js'] = SW_PORTADA.replace('__V__', v).replace('__L__', json.dumps(lista))
    if solo:
        print('\nTodo bien. No he escrito nada (--comprobar).'); return 0
    n = 0
    for p, t in salida.items():
        if not p.is_file() or leer(p) != t: p.write_text(t, encoding='utf-8'); n += 1
    print(f"\nListo: {len(fichas)} guías en la portada, {n} archivos actualizados."); return 0


if __name__ == '__main__': sys.exit(main())
