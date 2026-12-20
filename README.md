# Guías completistas

Guías interactivas en español para completar juegos al 100% en RetroAchievements.

- [Pokémon Oro](pokemon-oro/): 72 logros
- [Pokémon Esmeralda](pokemon-esmeralda/): 197 logros
- [Pokémon Rojo Fuego](pokemon-rojo-fuego/): 61 logros
- [Pokémon Mystery Dungeon: Equipo de Rescate Rojo](pokemon-mystery-dungeon-rojo/): 127 logros

Todas incluyen una sección de **mecánicas ocultas** comprobadas en el código del juego, para sacar los logros antes y con menos intentos.

## Añadir una guía

Para hacer una guía nueva con la misma calidad, usa el prompt de [PROMPT_GUIAS.md](PROMPT_GUIAS.md).

1. Crea una carpeta con el nombre del juego y pon dentro su `index.html`.
2. Copia el bloque de una guía en el `index.html` principal y cambia el enlace y los textos.

## Qué hay en `pokemon-oro/`

- `index.html`, `estilo.css` y `app.js`: la página.
- `contenido.js`: los textos que se pueden editar a mano (ruta, logros, combates y trucos).
- `datos.js`: mapas, objetos, árboles, tiendas, los 366 combates, apariciones y Pokédex, sacados del código del juego.
- `img/`: mapas e imágenes del juego.
- `sw.js`: permite abrir la guía sin internet después de la primera visita.
- `Pokemon_Oro_100.html`: la guía entera en un solo archivo, para descargar.

## Qué hay en `pokemon-rojo-fuego/`

Lo mismo que en Oro, con sus propios datos: 357 mapas, 452 combates con revanchas, la Torre Desafío, tiendas con precios y los 170 Pokémon que cuentan. El progreso se guarda aparte del de Oro.

## Créditos

[pret/pokefirered](https://github.com/pret/pokefirered), [PokeAPI](https://github.com/PokeAPI/pokeapi), [WikiDex](https://www.wikidex.net/wiki/Islas_Sete) y la comunidad de [RetroAchievements](https://retroachievements.org/game/515), para Rojo Fuego.

[pret/pokegold](https://github.com/pret/pokegold), [PokeAPI/sprites](https://github.com/PokeAPI/sprites), [mapa de Johto de SimplyBLG](https://simplyblgdev.github.io/Pokemon/Johto), [Pokémon Showdown](https://github.com/smogon/pokemon-showdown), Bulbapedia, [Project Pokémon](https://projectpokemon.org/docs/other/generation-2-headbutt-mechanics-r100/), [RetroAchievements](https://retroachievements.org/game/576) y la checklist de tomojin.

Guías de fans, gratuitas y sin relación con Nintendo, Game Freak ni RetroAchievements. Pokémon, sus mapas y sus imágenes son de sus dueños.

[pret/pokeemerald](https://github.com/pret/pokeemerald), PokeAPI y la comunidad de [RetroAchievements](https://retroachievements.org/game/668), para Esmeralda.


## Qué hay en `pokemon-mystery-dungeon-rojo/`

Una sola página con todo dentro. Pisos, reglas, Pokémon de cada piso, probabilidad de reclutar, zonas amigas y sprites sacados de [pret/pmd-red](https://github.com/pret/pmd-red). Insignias, porcentaje de jugadores y consejos de los comentarios de [RetroAchievements](https://retroachievements.org/game/2816).
