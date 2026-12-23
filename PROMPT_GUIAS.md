# Prompt base: guía al 100 % de cualquier juego de RetroAchievements

Copia el bloque en una conversación nueva con Claude, u otro agente con acceso a GitHub y a la web. Cambia solo lo que va entre `<< >>`.

```
Quiero una guía al 100 % en español para este juego de RetroAchievements:
<<https://retroachievements.org/game/NÚMERO>>

Repositorio: <<bazalowski/RAGuias>>. Carpeta nueva: <<nombre-del-juego>>/.
Tienes permiso para hacer commit y push a main de ese repo. Nada fuera de él.
La uso en tablet, en una Retroid Pocket 5 (960×544) y en el navegador del PC.

Antes de nada lee README.md, GUIA_JSON.md, la carpeta ejemplo/ y dos etapas enteras de
pokemon-oro/ruta.md: ese es el nivel de detalle y el tono. La guía son sus textos
(ruta.md y trucos.md), sus datos (guia.json) y sus imágenes: no escribas páginas,
estilos ni programas nuevos.

1. Razona el plan y usa una lista de tareas visible.
2. Crea la carpeta con herramientas/nueva.py. Si no puedes llegar a RetroAchievements,
   pídeme el resultado de la API y usa --json.
3. Logros. Traduce «desc» y agrúpalos con sentido. Lee los comentarios de cada logro:
   resume lo útil con tus palabras en «jugadores» y avisa de los que fallan. Apunta las
   reglas del set (niveles, equipo, objetos, hardcore) y respétalas en todos los consejos.
4. Datos del juego. Por este orden: el código (desensamblado o decompilación pública),
   datos extraídos por la comunidad, wikis grandes. Cruza dos fuentes cuando no haya
   código. Lo que no puedas confirmar va en «sinComprobar». No inventes nada.
5. Ruta. Se lee, no se tacha: cada lugar explica qué hacer, por qué y con qué dato, como
   si se lo contaras a alguien que juega por primera vez. Una sola partida si se puede.
   Cada etapa abre diciendo qué se consigue y qué se puede perder. Los avisos van antes de
   que sea tarde. Todos los logros se explican en el lugar donde se consiguen. Nada de
   listas de tareas ni de telegramas.
6. Mecánicas ocultas: fórmulas, probabilidades, contadores escondidos, fallos
   aprovechables que el set permita. Qué hace, el número exacto y cómo usarlo. Las que
   sirven en un sitio concreto van también en ese sitio de la ruta, como «> Truco.».
7. Colecciones y mapas para todo lo que se cuente, con su sitio exacto. Imágenes reales
   del juego. Nada de clasificaciones inventadas: si hay orden, que salga de datos.
8. Tono: claro y directo, de tú. Frases completas. Sin relleno, sin frases de anuncio, sin
   emojis, sin niveles ni premios.
9. Ejecuta herramientas/montar.py hasta que no quede ningún fallo. Abre la guía a
   1280×800, 960×544 en oscuro y 390×844: sin errores ni scroll horizontal. Contrasta
   una muestra de datos con su fuente y léela entera una vez como si no supieras nada.
10. Déjala en «borrador» y pásame el enlace. Cuando te diga que sí, ponla «publicada»,
    ejecuta montar.py, súbela y compruébala en la web.

Responde en español, claro y corto. Al acabar: qué hay, enlace y qué queda sin comprobar.
```

## Reparto entre dos

- **Uno** hace logros, comentarios y ruta. **El otro**, datos, mapas y mecánicas.
- Cada uno en su juego, o repartiendo archivos si es el mismo: uno lleva `ruta.md` y el otro `guia.json` y `trucos.md`.
- El que no la ha hecho la prueba jugando, con la guía en borrador, antes de publicarla.
