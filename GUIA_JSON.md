# Cómo se escribe una guía

Una guía es una carpeta con cuatro cosas. Todo lo demás lo escribe `herramientas/montar.py`.

| Archivo | Qué lleva |
|---|---|
| `ruta.md` | El texto de la guía, por etapas. **Es lo más importante.** |
| `trucos.md` | Artículos sueltos. El primero, las mecánicas ocultas. |
| `guia.json` | Los datos: logros, objetos, mapas, jefes y colores. |
| `img/` | Las imágenes. |

La carpeta [`ejemplo/`](ejemplo/ruta.md) es una guía inventada y corta que usa todo. Las cuatro de Pokémon son la referencia de cuánto hay que explicar.

## El texto: `ruta.md`

```
# De Pueblo Primavera a Ciudad Malva
Un párrafo que diga qué se consigue en esta etapa y qué se puede perder.

## Ciudad Malva (Violet City) | malva
Texto normal, en párrafos. Con «Rocky Balboa» se cita un logro que se consigue
aquí, y con [Onix] un objeto, un jefe o un mapa de la guía.

@ Falkner

> Se pierde. Gana a los entrenadores antes que al líder: después ya no luchan.

> Truco. En esta casilla hay una Potion oculta.
```

| Se escribe | Qué hace |
|---|---|
| `# Título` | Empieza una etapa. |
| `## Lugar (Nombre en el juego) \| mapa` | Empieza un lugar. El mapa se pone al lado del texto y debajo sale la lista de lo que hay en él. |
| `\| -mapa` | Mueve el mapa, pero sin repetir la lista. |
| `«Logro»` | Un logro que **se consigue ahí**. Sale en el resumen del final de la etapa. |
| `‹Logro›` | Un logro que solo se nombra. |
| `[Cosa]` o `[como lo digo\|Cosa]` | Enlace a un objeto, jefe o mapa por su nombre. |
| `@ Jefe` | La ficha entera del combate. |
| `> Se pierde. …` | Aviso en rojo. Todos se reúnen solos en una tabla. |
| `> Truco. …`, `> Ojo. …` | Nota aparte. |
| `@ perdibles` | La tabla con todos los avisos. Va en la primera etapa. |
| `### Título`, `- lista`, `1. lista`, `\| tabla \|`, `**negrita**`, `[texto](https://…)` | Lo de siempre. |

Para citar otra cosa entre comillas, usa “estas”.

`trucos.md` se escribe igual. Cada `# Título` es un artículo, y el primero se llama `# Mecánicas ocultas`.

### Qué hace buena una etapa

- Se entiende sin haber jugado. Dice **qué** hacer, **por qué** y **con qué dato**.
- Los avisos van en el sitio donde ocurren, antes de que sea tarde.
- Nada de telegramas («Ruta 32: TM05»). Si algo es una lista, que sea una tabla.
- Cada logro se explica en el lugar donde se consigue.

## Los datos: `guia.json`

| Campo | Qué es |
|---|---|
| `id` | Nombre interno. Minúsculas, números y guiones. **No se cambia nunca**: el progreso va unido a él. |
| `estado` | `borrador` (se puede abrir, no sale en la portada) o `publicada`. |
| `ra` | Número del juego en RetroAchievements. |
| `titulo`, `corto`, `consola`, `frase` | Título, título para la cabecera, consola y qué trae la guía. |
| `portada` | Imagen apaisada, de unos 600×400. Mejor una captura o un trozo de mapa. |
| `tema.principal`, `tema.acento` | Dos colores del juego (`#24507a`). De ahí salen el tema claro y el oscuro, siempre legibles. |
| `tema.pixel` | `false` si el juego no es de píxeles. |
| `totales` | Logros y puntos que dice RetroAchievements. Si no cuadran, no se publica. |
| `nombres` | Opcional. Cambia el nombre de una sección: `{"jefes": "Combates", "coleccion": "Objetos"}`. |

- **`grupos`**: secciones de la lista de logros. `id`, `titulo`, `texto`.
- **`logros`**: los pone `nueva.py`. Tú completas:
  - `desc`: la descripción en español. `original` se queda en inglés para saber si el set cambia.
  - `grupo`: el `id` de un grupo.
  - `como`: cómo se hace. Obligatorio para publicar.
  - `jugadores`: lo útil de los comentarios de RetroAchievements, con tus palabras.
  - `cuenta`: el `id` de una colección, si el logro es reunirla entera.
  - `tipo`: `progreso`, `final`, `perdible` o vacío.
- **`colecciones`**: objetos, personajes, coches… `id`, `titulo`, `texto` e `items`. Cada uno: `id`, `nombre`, y opcionales `zona`, `donde`, `nota`, `img`, `perdible`.
- **`mapas`**: `id`, `titulo`, `img` y `puntos`. Cada punto: `item` (escrito `coleccion-id`), `x`, `y` en píxeles de la imagen.
- **`jefes`**: `id`, `nombre`, y opcionales `lugar`, `debil`, `como`, `img`, `logros`.
- **`fuentes`** y **`sinComprobar`**: de dónde sale todo y qué no se ha podido confirmar.

Las secciones vacías no aparecen.

## Lo que se comprueba solo

`montar.py` no escribe nada si una guía publicada tiene un fallo. Mira que los totales cuadren, que existan las imágenes, que cada «logro», [cosa], jefe y mapa citado exista, que no haya `id` repetidos y que los puntos caigan dentro del mapa. También avisa si desaparece una marca que alguien ya pudo tocar, si un logro no se explica en ningún sitio y si una etapa se queda demasiado corta. Un borrador con fallos no frena a las demás.
