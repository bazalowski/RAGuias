# Prompt base: guía al 100% de un juego de RetroAchievements

Copia el bloque de abajo en una conversación nueva con Claude (o con otro agente con acceso a GitHub y a la web). Cambia solo lo que va entre `<< >>`.

---

```
Quiero una guía al 100% en español para este set de RetroAchievements:
<<https://retroachievements.org/game/NÚMERO>>

Repositorio: <<usuario/RAGuias>> (GitHub Pages). Carpeta nueva: <<nombre-del-juego>>/.
Tienes permiso para hacer commit y push a main de ese repo. Nada fuera de él.
Uso la guía en tablet, en una Retroid Pocket 5 (960×544) y en el navegador del PC.

## Cómo trabajar
1. Antes de empezar, razona el plan y optimízalo: qué datos necesitas, de dónde salen
   y en qué orden. Usa una lista de tareas visible.
2. Logros (fuente: RetroAchievements):
   - Todos los logros con id, título, descripción, puntos, tipo (progreso, final,
     se puede fallar) e insignia (número de imagen).
   - El % de jugadores que tiene cada uno.
   - Lee los comentarios de cada logro. Resume los consejos útiles con tus palabras
     y márcalos como «Jugadores». Avisa de los logros que fallan o que dan problemas.
   - Detecta las reglas del set (límites de nivel, de equipo, de objetos, modo hardcore).
3. Datos del juego (fuente: el código, no las wikis):
   - Busca el desensamblado o decompilación en github.com/pret u otro proyecto
     público. Saca de ahí mapas, objetos visibles y ocultos, entrenadores, encuentros,
     tiendas, probabilidades, sprites y textos.
   - Si no hay código público, usa wikis grandes y di en la guía qué no está comprobado.
   - Cruza la guía con el código y corrige cualquier dato que no cuadre.
4. Mecánicas ocultas (lo más importante):
   - Busca en el código las reglas que el juego no explica y que ayudan al 100%:
     fórmulas de captura o reclutamiento, probabilidades de encuentro, habilidades
     que cambian lo que aparece, objetos que se recogen solos, fallos del juego
     aprovechables, contadores escondidos, límites de turnos o tiempo, cosas que se
     pierden para siempre.
   - Para cada una: qué hace, el número exacto, y cómo usarla para sacar logros
     antes. Adáptala a las reglas del set (si un logro tiene límite de nivel, no
     propongas algo que lo rompa).
   - Ponlas en una sección «Mecánicas ocultas para exprimir el juego», abierta
     por defecto, y cítalas donde toquen (en el logro o la zona correspondiente).
   - No inventes: si no lo has visto en el código o en una fuente fiable, no va.
5. Diseño y funciones (reutiliza lo que ya hay en el repo, no lo rehagas):
   - Lee README.md. El diseño y la capa de juego están en comun/ (base.css y
     juego.js) y se comparten. Copia la estructura de la guía más parecida:
     index.html, app.js, datos.js, contenido.js e img/.
   - Dale su propio mundo visual: un tema nuevo en base.css con colores de la
     interfaz del juego y el marco de sus ventanas, sacado del código.
   - Rellena window.GUIA al final de app.js para que funcionen el compañero, la
     tarjeta, el siguiente paso y el camino de etapas. El compañero y los rangos
     salen del juego (evoluciones, categorías, medallas), no se inventan.
   - Secciones: partida (ruta), mapa o mazmorras, logros con insignias reales,
     colección con cómo conseguir cada cosa, combates o jefes, trucos y mecánicas.
   - Progreso en el navegador, con exportar e importar. Nunca cambies los nombres
     de las marcas de una guía publicada: se perdería el progreso.
   - Sprites y mapas reales. Nada de tiers inventados: si hay ranking, que sea
     con datos, de más a menos fuerte.
   - Añádela a comun/juegos.js y a herramientas/montar.py, y ejecuta montar.py.
6. Comprueba antes de publicar:
   - Sin errores en consola. Sin scroll horizontal.
   - Capturas a 1280×800 (tablet/PC), 960×544 en oscuro (Retroid) y 390×844 (móvil).
     Míralas y arregla lo que se vea mal.
   - Totales de logros y puntos iguales a RetroAchievements.
   - Marca y desmarca cosas, evoluciona al compañero, prueba el mando, el archivo
     descargado y la guía sin internet.
   - Muestras al azar de datos contra el código.
7. Publica: commit, push, espera a GitHub Pages y abre la guía en vivo.
   Enlázala en la portada (index.html) y en el README.
8. Al acabar, avísame en español, corto: qué hay, enlace, y qué queda sin comprobar.

Responde siempre en español, claro y corto. Ahorra tokens: no repitas lo que ya
sabes ni me cuentes cada paso.
```

---

## Reparto en equipo

- **Persona A**: logros, % y comentarios (paso 2). Revisa los consejos de los jugadores.
- **Persona B**: juega con la guía en borrador y apunta lo que no cuadra o lo que falta.
- Antes de publicar, la otra persona prueba la guía en su dispositivo.

## Guías hechas con este método

Pokémon Oro, Rojo Fuego, Esmeralda y Mystery Dungeon: Equipo de Rescate Rojo. Úsalas como referencia de calidad.
