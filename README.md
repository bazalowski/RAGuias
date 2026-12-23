# Guías al 100 %

Guías en español para completar juegos al 100 % en RetroAchievements. Se leen por etapas, con el mapa del juego al lado.

- [Pokémon Oro](pokemon-oro/): 72 logros
- [Pokémon Rojo Fuego](pokemon-rojo-fuego/): 61 logros
- [Pokémon Esmeralda](pokemon-esmeralda/): 197 logros
- [Pokémon Mystery Dungeon: Equipo de Rescate Rojo](pokemon-mystery-dungeon-rojo/): 127 logros

## Añadir un juego

1. Consigue tu clave de RetroAchievements (Settings, Keys, «Web API Key») y ponla en la variable `RA_API_KEY`. Es privada: nunca va en el repositorio.
2. `python3 herramientas/nueva.py https://retroachievements.org/game/NÚMERO` crea la carpeta con todos los logros.
3. Escribe `ruta.md` y `trucos.md`, completa `guia.json` y pon las imágenes en `img/`. Todo está explicado en [GUIA_JSON.md](GUIA_JSON.md), y [ejemplo/](ejemplo/) lo usa entero.
4. `python3 herramientas/montar.py` lo comprueba todo y prepara la web. Si algo falla, dice qué y dónde.
5. Cambia `estado` a `publicada`, vuelve a ejecutar `montar.py` y súbelo.

Para encargárselo a Claude, usa [PROMPT_GUIAS.md](PROMPT_GUIAS.md). Para poner al día los porcentajes y los logros nuevos de una guía: `python3 herramientas/nueva.py --actualizar carpeta`.

## Qué hay en el repositorio

| Qué | Para qué |
|---|---|
| `*/ruta.md` | El texto de cada guía. Para corregir una frase, se edita aquí y se ejecuta `montar.py`. |
| `*/guia.json` | Los datos de cada guía. |
| `comun/lector.js` | La ruta: índice, texto y mapa que sigue la lectura. |
| `comun/piezas.js` | El formato de los textos y la ficha de cada logro. |
| `comun/panel.js` | Cabecera, índices de sección, orden de logros y mando. |
| `comun/motor.js` | Convierte los archivos de una guía nueva en una guía. |
| `comun/pokemon.js` | Une la ruta con los mapas y datos de Oro, Rojo Fuego y Esmeralda. |
| `comun/base.css` | El diseño. |
| `comun/descarga.js` | Hace el archivo único para usar sin internet, en el momento. |
| `herramientas/` | `nueva.py` y `montar.py`. |
| `vercel.json` | Configuración para publicar en Vercel. En GitHub Pages no hace nada. |

Las cuatro guías de Pokémon son anteriores al motor común (`"motor": "propio"`): además de `ruta.md` y `guia.json` tienen `app.js`, `contenido.js` (logros, líderes y trucos) y `datos.js`.

**No se editan a mano**, los escribe `montar.py`: `sw.js`, `archivos.json`, `ruta.js`, `comun/juegos.js`, `comun/temas.css` y, en las guías con motor común, `index.html` y `datos.js`.

## Créditos

[pret](https://github.com/pret) (pokegold, pokefirered, pokeemerald y pmd-red), [PokeAPI](https://github.com/PokeAPI/pokeapi), [Pokémon Showdown](https://github.com/smogon/pokemon-showdown), [WikiDex](https://www.wikidex.net/wiki/Islas_Sete) y la comunidad de [RetroAchievements](https://retroachievements.org).

Guías de fans, gratuitas y sin relación con los autores de los juegos ni con RetroAchievements. Los juegos y sus imágenes son de sus dueños.
