# Guías al 100 %

Guías interactivas en español para sacar el platino en RetroAchievements.

- [Pokémon Oro](pokemon-oro/): 72 logros
- [Pokémon Rojo Fuego](pokemon-rojo-fuego/): 61 logros
- [Pokémon Esmeralda](pokemon-esmeralda/): 197 logros
- [Pokémon Mystery Dungeon: Equipo de Rescate Rojo](pokemon-mystery-dungeon-rojo/): 127 logros

## Añadir un juego

1. Consigue tu clave de RetroAchievements (Settings, Keys, «Web API Key») y ponla en la variable `RA_API_KEY`. Es privada: nunca va en el repositorio.
2. `python3 herramientas/nueva.py https://retroachievements.org/game/NÚMERO` crea la carpeta con todos los logros.
3. Rellena su `guia.json` y pon las imágenes en `img/`. Cada campo está explicado en [GUIA_JSON.md](GUIA_JSON.md), y [ejemplo/](ejemplo/) los usa todos.
4. `python3 herramientas/montar.py` lo comprueba todo y prepara la web. Si algo falla, dice qué y dónde.
5. Cambia `estado` a `publicada`, vuelve a ejecutar `montar.py` y súbelo.

Para encargárselo a Claude, usa [PROMPT_GUIAS.md](PROMPT_GUIAS.md). Para poner al día los porcentajes y los logros nuevos de una guía: `python3 herramientas/nueva.py --actualizar carpeta`.

## Qué hay en el repositorio

| Qué | Para qué |
|---|---|
| `*/guia.json` | Los datos de cada guía. Es lo que se edita. |
| `comun/motor.js` | Convierte un `guia.json` en una guía. |
| `comun/panel.js` | Lo que comparten todas: cabecera, índice de etapas, orden de logros, mando. |
| `comun/base.css` | El diseño. |
| `comun/descarga.js` | Hace el archivo único para usar sin internet, en el momento. |
| `herramientas/` | `nueva.py` y `montar.py`. |
| `vercel.json` | Configuración para publicar en Vercel. En GitHub Pages no hace nada. |

Las cuatro guías de Pokémon son anteriores al motor común (`"motor": "propio"`): además de su `guia.json` tienen `app.js`, `contenido.js` y `datos.js`.

**No se editan a mano**, los escribe `montar.py`: `sw.js`, `archivos.json`, `comun/juegos.js`, `comun/temas.css` y, en las guías con motor común, `index.html` y `datos.js`.

## Créditos

[pret](https://github.com/pret) (pokegold, pokefirered, pokeemerald y pmd-red), [PokeAPI](https://github.com/PokeAPI/pokeapi), [Pokémon Showdown](https://github.com/smogon/pokemon-showdown), [WikiDex](https://www.wikidex.net/wiki/Islas_Sete) y la comunidad de [RetroAchievements](https://retroachievements.org).

Guías de fans, gratuitas y sin relación con los autores de los juegos ni con RetroAchievements. Los juegos y sus imágenes son de sus dueños.
