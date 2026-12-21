# Qué lleva un `guia.json`

Una guía es una carpeta con este archivo y una subcarpeta `img/`. Todo lo demás lo escribe `herramientas/montar.py`. La carpeta [`ejemplo/`](ejemplo/guia.json) es una guía inventada que usa casi todos: mírala antes de empezar.

En los textos largos valen `**negrita**`, listas con `- `, enlaces `[texto](https://…)` y una línea en blanco entre párrafos.

## Lo básico

| Campo | Qué es |
|---|---|
| `id` | Nombre interno. Minúsculas, números y guiones. **No se cambia nunca**: el progreso va unido a él. |
| `estado` | `borrador` (se puede abrir, no sale en la portada) o `publicada`. |
| `ra` | Número del juego en RetroAchievements. |
| `titulo`, `corto`, `consola`, `frase` | Título, título para la cabecera, consola y una frase para la portada. |
| `portada` | Imagen apaisada, por ejemplo de 600×400. Mejor una captura o un trozo de mapa. |
| `tema.principal`, `tema.acento` | Dos colores del juego (`#24507a`). De ahí salen el tema claro y el oscuro, siempre legibles. |
| `tema.pixel` | `false` si el juego no es de píxeles, para que las imágenes se suavicen. |
| `totales` | Logros y puntos que dice RetroAchievements. Si no cuadran, no se publica. |
| `nombres` | Opcional. Cambia el nombre de una sección: `{"jefes": "Combates", "coleccion": "Objetos", "mapas": "Niveles"}`. |

## Contenido

- **`obligaARepetir`**: lista de textos. Lo que, si se pierde, obliga a empezar otra partida.
- **`grupos`**: secciones de la lista de logros. `id`, `titulo`, `texto`.
- **`logros`**: los pone `nueva.py`. Tú completas:
  - `desc`: la descripción en español. `original` se queda en inglés para saber si el set cambia.
  - `grupo`: el `id` de un grupo.
  - `como`: cómo se hace. Obligatorio para publicar.
  - `jugadores`: consejos de los comentarios de RetroAchievements, resumidos con tus palabras.
  - `cuenta`: el `id` de una colección, si el logro es reunirla entera. Saca un contador solo.
  - `tipo`: `progreso`, `final`, `perdible` o vacío.
- **`ruta`**: lista de etapas con `titulo` y `pasos`. Cada paso es de una de estas dos clases:
  - Con `texto`: una casilla propia. El `id` se pone solo y ya no cambia, así que puedes corregir y reordenar.
  - Con `logro` (un número): la casilla **es** ese logro.
  - Los dos pueden llevar `logros` (los relacionados), `perdible: true` y `mapa` (el `id` de un mapa).
- **`colecciones`**: listas para marcar (objetos, personajes, coches…). `id`, `titulo`, `texto` e `items`. Cada objeto: `id`, `nombre`, y opcionales `zona`, `donde`, `nota`, `img`, `perdible`.
- **`mapas`**: `id`, `titulo`, `img` y `puntos`. Cada punto: `item` (escrito `coleccion-id`), `x`, `y` en píxeles de la imagen.
- **`jefes`**: `id`, `nombre`, y opcionales `lugar`, `debil`, `como`, `img`, `logros`.
- **`mecanicas`**: lo que el juego no explica y ayuda al 100 %. `titulo` y `texto`. Obligatorio para publicar.
- **`trucos`**: igual, para el resto.
- **`fuentes`** y **`sinComprobar`**: de dónde sale todo y qué no se ha podido confirmar.

Las secciones vacías no aparecen: un juego sin mapas no tiene pestaña de mapas.

## Lo que se comprueba solo

`montar.py` no escribe nada si una guía publicada tiene un fallo. Mira que los totales cuadren, que existan todas las imágenes, que ningún enlace apunte a un logro, mapa u objeto que no existe, que no haya `id` repetidos y que los puntos caigan dentro del mapa. También **avisa si desaparece una marca que alguien ya pudo tocar**. Un borrador con fallos no frena a las demás.
