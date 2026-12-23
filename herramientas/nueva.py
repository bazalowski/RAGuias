#!/usr/bin/env python3
"""Crea la carpeta de una guía nueva con todos los logros de RetroAchievements ya puestos.

    python3 herramientas/nueva.py 1                                   (número del juego)
    python3 herramientas/nueva.py https://retroachievements.org/game/1 --carpeta sonic
    python3 herramientas/nueva.py --json juego.json --carpeta sonic   (con la respuesta de la API ya guardada)

Para descargar hace falta tu clave de la API: está en retroachievements.org, Settings, Keys, «Web API Key».
Ponla en la variable de entorno RA_API_KEY. Es privada: no la escribas en ningún archivo del repositorio.

    python3 herramientas/nueva.py --actualizar carpeta                pone al día porcentajes, puntos y logros nuevos
"""
import argparse, json, os, pathlib, re, sys, unicodedata, urllib.parse, urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
TIPO = {'progression': 'progreso', 'win_condition': 'final', 'missable': 'perdible'}
CONSOLA = {'Mega Drive': 'Mega Drive', 'SNES/Super Famicom': 'Super Nintendo', 'NES/Famicom': 'NES'}
CAMPO = lambda o, *n: next((o[k] for k in n if o.get(k) is not None), None)  # la API usa ID o id según cómo se pida

def baja(n):
    clave = os.environ.get('RA_API_KEY')
    if not clave: sys.exit('Falta tu clave: ponla en la variable RA_API_KEY, o usa --json con la respuesta guardada. Más ayuda con --help.')
    try:
        with urllib.request.urlopen(urllib.request.Request('https://retroachievements.org/API/API_GetGameExtended.php?' + urllib.parse.urlencode({'i': n, 'y': clave}), headers={'User-Agent': 'RAGuias/1.0'}), timeout=40) as r:
            return json.load(r)
    except Exception as e:  # sin enseñar la dirección: lleva la clave dentro
        sys.exit(f'RetroAchievements no ha respondido bien ({getattr(e, "code", type(e).__name__)}). Revisa la clave y el número del juego.')

def logros(j):
    a = CAMPO(j, 'Achievements', 'achievements') or {}
    total = CAMPO(j, 'NumDistinctPlayers', 'numDistinctPlayers', 'NumDistinctPlayersCasual') or 0
    r = []
    for x in sorted(a.values() if isinstance(a, dict) else a, key=lambda x: (CAMPO(x, 'DisplayOrder', 'displayOrder') or 0, CAMPO(x, 'ID', 'id'))):
        n = CAMPO(x, 'NumAwarded', 'numAwarded') or 0
        r.append({'id': int(CAMPO(x, 'ID', 'id')), 'titulo': CAMPO(x, 'Title', 'title').strip(), 'original': (CAMPO(x, 'Description', 'description') or '').strip(), 'desc': (CAMPO(x, 'Description', 'description') or '').strip(),
                  'puntos': int(CAMPO(x, 'Points', 'points') or 0), 'tipo': TIPO.get(CAMPO(x, 'type', 'Type') or '', ''), 'insignia': str(CAMPO(x, 'BadgeName', 'badgeName') or ''), 'pct': round(n / total * 100, 2) if total else 0, 'grupo': 'todos', 'como': '', 'jugadores': ''})
    if not r: sys.exit('Ese juego no tiene logros en RetroAchievements.')
    return r

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('juego', nargs='?'); p.add_argument('--json'); p.add_argument('--carpeta'); p.add_argument('--actualizar', metavar='CARPETA')
    o = p.parse_args()
    lee = lambda f: json.loads(pathlib.Path(f).read_text(encoding='utf-8'))
    if o.actualizar:
        f = RAIZ / o.actualizar / 'guia.json'
        if not f.is_file(): sys.exit(f'No existe {o.actualizar}/guia.json')
        g = lee(f)
        if g.get('motor') == 'propio': sys.exit('Las guías con motor propio se actualizan a mano.')
        n = logros(lee(o.json) if o.json else baja(g['ra'])); viejos = {l['id']: l for l in g['logros']}; nuevos = []
        for l in n:
            v = viejos.pop(l['id'], None)
            if v:
                if v.get('original', l['original']) != l['original']: print(f"  cambió «{l['titulo']}»: {l['original']}  (revisa «desc» y «como»)")
                v |= {k: l[k] for k in ('titulo', 'original', 'puntos', 'tipo', 'insignia', 'pct')}
            else:
                print(f"  logro nuevo: {l['titulo']}"); l['grupo'] = g['grupos'][0]['id']
            nuevos.append(v or l)
        for v in viejos.values(): print(f"  ya no está en RetroAchievements: {v['titulo']} ({v['id']}). Lo he quitado de la lista: quítalo también de la ruta.")
        g['logros'] = nuevos; g['totales'] = {'logros': len(nuevos), 'puntos': sum(l['puntos'] for l in nuevos)}
        f.write_text(json.dumps(g, ensure_ascii=False, indent=1) + '\n', encoding='utf-8'); print(f'{o.actualizar}: al día.'); return
    if not (o.juego or o.json): p.error('di qué juego: su número o su enlace')
    num = int(re.search(r'(\d+)/?$', o.juego.split('?')[0])[1]) if o.juego and re.search(r'(\d+)/?$', o.juego.split('?')[0]) else None
    if not o.json and not num: p.error('no veo el número del juego en ese enlace')
    j = lee(o.json) if o.json else baja(num)
    titulo = CAMPO(j, 'Title', 'title'); cons = CAMPO(j, 'ConsoleName', 'consoleName') or ''
    nombre = o.carpeta or re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', titulo).encode('ascii', 'ignore').decode().lower()).strip('-')
    if not re.fullmatch(r'[a-z][a-z0-9-]*', nombre): sys.exit(f'«{nombre}» no vale como carpeta: minúsculas, números y guiones, empezando por letra. Usa --carpeta.')
    d = RAIZ / nombre
    if d.exists(): sys.exit(f'Ya existe la carpeta {nombre}. Para ponerla al día: --actualizar {nombre}')
    L = logros(j)
    g = {'$ayuda': 'Qué es cada campo: GUIA_JSON.md', 'id': nombre, 'estado': 'borrador', 'ra': int(CAMPO(j, 'ID', 'id') or num), 'titulo': titulo, 'corto': titulo, 'consola': CONSOLA.get(cons, cons), 'frase': 'Pendiente: una frase con lo que trae la guía.', 'portada': '',
         'tema': {'principal': '#24507a', 'acento': '#f5b52c', 'pixel': True}, 'totales': {'logros': len(L), 'puntos': sum(l['puntos'] for l in L)}, 
         'grupos': [{'id': 'todos', 'titulo': 'Todos los logros', 'texto': ''}], 'logros': L, 'colecciones': [], 'mapas': [], 'jefes': [], 'fuentes': [f"Logros, puntos y porcentajes: [RetroAchievements](https://retroachievements.org/game/{int(CAMPO(j, 'ID', 'id') or num)})."], 'sinComprobar': []}
    (d / 'img').mkdir(parents=True); (d / 'guia.json').write_text(json.dumps(g, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    (d / 'ruta.md').write_text('''# Antes de empezar
Un párrafo que diga cuántas partidas hacen falta, qué es lo difícil y qué se decide aquí.

## La ROM y el emulador
Activa el modo hardcore antes de cargar el juego y comprueba que sale el aviso de RetroAchievements.

> Se pierde. Escribe así cada cosa que obligue a repetir, en el sitio de la ruta donde pasa.

## Todo lo que se puede perder
@ perdibles
''', encoding='utf-8')
    (d / 'trucos.md').write_text('# Mecánicas ocultas\nLo que el juego no explica, con el número exacto y cómo se usa.\n', encoding='utf-8')
    t = {k: sum(1 for l in L if l['tipo'] == k) for k in ('progreso', 'final', 'perdible')}
    print(f"Creada {nombre}/ con {len(L)} logros y {g['totales']['puntos']} puntos ({t['progreso']} de progreso, {t['final']} de final, {t['perdible']} perdibles).\nAhora escribe {nombre}/ruta.md y {nombre}/trucos.md, completa {nombre}/guia.json, pon las imágenes en {nombre}/img/ y ejecuta herramientas/montar.py.")

main()
