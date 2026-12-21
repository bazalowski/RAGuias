# Guías completistas

Guías interactivas en español para completar juegos al 100% en RetroAchievements.

- [Pokémon Oro](pokemon-oro/): 72 logros
- [Pokémon Esmeralda](pokemon-esmeralda/): 197 logros
- [Pokémon Rojo Fuego](pokemon-rojo-fuego/): 61 logros
- [Pokémon Mystery Dungeon: Equipo de Rescate Rojo](pokemon-mystery-dungeon-rojo/): 127 logros

Todas incluyen una sección de **mecánicas ocultas** comprobadas en el código del juego, para sacar los logros antes y con menos intentos.

## Cómo está montado

- `index.html`: la portada, «Elige partida». Lee tu progreso de cada guía.
- `comun/base.css`: el diseño de todas las guías, con un tema por juego (`data-juego`).
- `comun/juego.js`: la capa de juego (compañero, tarjeta, siguiente paso, camino de etapas, avisos, sonido y mando).
- `comun/juegos.js`: la lista de guías de la portada.
- `comun/img/`: marcos de ventana y medallas sacados de cada juego, y las imágenes de la portada.
- `herramientas/montar.py`: prepara todo para publicar.

Cada carpeta de guía tiene:

- `index.html` y `app.js`: la página.
- `contenido.js`: los textos que se pueden editar a mano (ruta, logros, combates y trucos).
- `datos.js`: lo sacado del código del juego.
- `img/`: mapas y sprites del juego.
- `sw.js` y `*_100.html`: uso sin internet y archivo único. **No se editan**: los escribe `montar.py`.

Después de cambiar cualquier cosa, ejecuta `python3 herramientas/montar.py` y sube los cambios.

## Añadir una guía

Para hacer una guía nueva con la misma calidad, usa el prompt de [PROMPT_GUIAS.md](PROMPT_GUIAS.md).

1. Crea su carpeta con la misma estructura.
2. Añade su tema en `comun/base.css` y su bloque en `comun/juegos.js`.
3. Añádela a `GUIAS` en `herramientas/montar.py` y ejecútalo.

## Créditos

[pret/pokefirered](https://github.com/pret/pokefirered), [PokeAPI](https://github.com/PokeAPI/pokeapi), [WikiDex](https://www.wikidex.net/wiki/Islas_Sete) y la comunidad de [RetroAchievements](https://retroachievements.org/game/515), para Rojo Fuego.

[pret/pokegold](https://github.com/pret/pokegold), [PokeAPI/sprites](https://github.com/PokeAPI/sprites), [mapa de Johto de SimplyBLG](https://simplyblgdev.github.io/Pokemon/Johto), [Pokémon Showdown](https://github.com/smogon/pokemon-showdown), Bulbapedia, [Project Pokémon](https://projectpokemon.org/docs/other/generation-2-headbutt-mechanics-r100/), [RetroAchievements](https://retroachievements.org/game/576) y la checklist de tomojin.

Guías de fans, gratuitas y sin relación con Nintendo, Game Freak ni RetroAchievements. Pokémon, sus mapas y sus imágenes son de sus dueños.

[pret/pokeemerald](https://github.com/pret/pokeemerald), PokeAPI y la comunidad de [RetroAchievements](https://retroachievements.org/game/668), para Esmeralda.

[pret/pokegold](https://github.com/pret/pokegold), para Oro. [pret/pokeemerald](https://github.com/pret/pokeemerald), para Esmeralda. [pret/pmd-red](https://github.com/pret/pmd-red) y la comunidad de [RetroAchievements](https://retroachievements.org/game/2816), para Mystery Dungeon.
