# Base editorial para cuadernos nuevos

La infraestructura no cambia ni migra los materiales publicados. [Fluidos](https://teksi75.github.io/clases-de-apoyo/fluidos/index.html) fija la referencia de lectura (índice, capítulos, bloques editoriales); [Teoría](https://teksi75.github.io/clases-de-apoyo/teoria/index.html) inspira las portadas y sus motivos científicos. Ambos tienen selectores y dependencias propios: la base nueva no carga sus hojas de estilo ni sus controles.

## Crear un cuaderno

1. Copiá [`templates/cuaderno/index.html`](../templates/cuaderno/index.html) a la carpeta del trabajo. No copies los CSS ni los módulos. Desde una carpeta de primer nivel, cambiá `../../assets/shared/` por `../assets/shared/`. En carpetas más profundas, ajustá los `../` a la profundidad real. No uses `/assets/`: eso apunta a la raíz del dominio, fuera del sitio de proyecto.
2. Completá los datos de portada, títulos, índice y capítulos; retirales los marcadores a los ejemplos. Dibujá un SVG original, de trazo fino y científicamente correcto. Si es decorativo, dejalo fuera del árbol accesible. Si comunica información de estudio, incorporá una figura con descripción textual equivalente.
3. Conservá un único `main`, la jerarquía de títulos, el fieldset de tamaño y `[data-reading-content]`. El fieldset de voz se conserva solo en los materiales con lectura en voz alta autorizada; en un cuaderno sin voz, omitilo y no cargues `player.css`, `reader-dock.css` ni `reader-dock.mjs`. Mantené navegación y controles fuera de la raíz de lectura. Para una tabla ancha, usá un contenedor `.notebook-scroll` con `tabindex="0"`, `role="region"` y un nombre descriptivo; conservá el `caption` y los encabezados de la tabla.
4. Previsualizá desde la raíz con `python -m http.server 8000` y abrí `/templates/cuaderno/` o la ruta de tu trabajo. Usá HTTP, no `file://`: los módulos requieren un origen admitido por el navegador. GitHub Pages publica páginas estáticas con rutas relativas; para recursos nuevos, incluí los módulos y CSS en la misma publicación. No se necesita CDN, compilación ni un servicio de voz. No hay caché offline persistente garantizada para visitas nuevas.

## API de integración

- `design-tokens.css`: paleta, fuentes y medida de lectura. `notebook.css`: portada, índice, cuerpo y bloques. `accessibility.css`: foco, controles y resaltado de lectura.
- `text-size.mjs`: `mountTextSize({ controls, content, storage })` aplica tamaño solo al contenido de lectura (90–160 %, pasos de 10 puntos y reinicio a 100 %). Comparte la preferencia en el mismo origen; si el navegador bloquea el almacenamiento, el control sigue funcionando durante la visita.
- `reader.mjs`: `mountReader({ controls, content, resolveSpeech })` integra un lector por documento. Los elementos con `id` único y `data-reader-start="Nombre del apartado"` se ofrecen en «Leer desde». Marcá un `article`, `section` o bloque independiente; se lee solamente ese alcance. «Todo el cuaderno» lee la raíz completa. Reproducir no mueve el documento ni inicia automáticamente; el fragmento se resalta sin cambiar el foco del contenido. Si la página no incluye `[data-reader-controls]`, `mountReader` no monta nada y el cuaderno funciona sin voz: ese es el camino previsto para los materiales sin lectura en voz alta autorizada.
- `reader-dock.mjs` y `reader-dock.css` son una presentación optativa del lector en línea. Usá el botón `[data-reader-launch]` con `aria-controls` y `aria-expanded="false"`, y envolvé el fieldset de voz en `[data-reader-dock][hidden]`. La barra abre sin reproducir; mientras se lee, «Seguir el texto» mantiene el fragmento resaltado por encima de la barra sin mover el foco. Cerrar detiene la lectura y devuelve el foco a «Escuchar».
- `reader-player.mjs` y `player.css` presentan el mismo lector con el reproductor compartido. El módulo se monta solo cuando encuentra `[data-reading-content]` y `.notebook-tools`; crea el botón «Escuchar» y el panel, y el fieldset anterior no debe existir en la página. `data-reader-title` en la raíz de lectura nombra el material. Elegir un capítulo `[id][data-reader-start]` limita la lectura a ese artículo. [Resoluciones lógicas](../resoluciones-logicas/index.html) usa esta presentación; la plantilla sigue con el fieldset en línea.
- `speech-content.mjs`: extrae texto visible y frases explícitas en orden, incluidos los pies de figura y las tablas en orden de filas; no infiere relaciones entre celdas. Un texto didáctico visible en `figcaption` es preferible a depender de una imagen. Usá `data-reader-ignore` para quitar elementos de la voz sin cambiar su accesibilidad nativa. Un `resolveSpeech(element)` opcional puede devolver una frase o `null`; no debe modificar el DOM. `data-speech` tiene prioridad.
- El transporte reutiliza `lectura/engine.js` sin cargar la extracción, interfaz ni capa matemática anteriores. Por defecto solo admite voces en español identificadas como locales, priorizando AR, Latinoamérica y después las demás. Si no hay soporte o voz compatible, la interfaz lo informa y el documento sigue disponible. Pausa y reanudación dependen de la implementación de síntesis del sistema.
- `data-reader-voices="any"` en la raíz de lectura habilita, solo para ese cuaderno, las voces que el navegador informa como disponibles en línea. El texto leído sale del equipo y pasa por el servicio del navegador. [Resoluciones lógicas](../resoluciones-logicas/index.html) usa esta opción; la plantilla y los cuadernos nuevos con voz autorizada siguen con voces locales.

## Fórmulas y lectores de pantalla

```html
<math data-speech="Equís elevado al cuadrado">
  <msup><mi>x</mi><mn>2</mn></msup>
</math>
```

`data-speech` es una frase de autoría para el lector integrado, no una etiqueta ARIA. Revisá visual y oral juntos cuando edites una fórmula. El MathML sin frase explícita se omite en la voz integrada; permanece disponible para la tecnología de asistencia. El texto ordinario se lee como está escrito: no hay conversión de LaTeX, reglas por disciplina ni deducción del significado de símbolos. Conservar `data-speech` no habilita el lector: es la frase que queda disponible si la voz se autoriza más adelante, y el MathML sigue siendo accesible para las tecnologías de asistencia aunque el cuaderno no tenga voz.

## Validación antes de publicar

Ejecutá `node --test tests/shared-*.test.mjs` con Node 24. Revisá en el navegador escritorio y 320 px, teclado desde el enlace de salto, aumento al 160 %, recarga y restablecimiento. Cuando el material tenga lectura en voz alta habilitada, recorré además los controles de voz, probá con una voz local real y repetí sin una voz local; en un cuaderno sin voz, comprobá que no se monte ningún control de lectura. Para validar tecnologías de asistencia, comprobá jerarquía y navegación por encabezados, nombres de controles y lectura nativa de MathML con NVDA, Orca o VoiceOver en una combinación compatible. No equivales la verificación del HTML a una prueba real de lector de pantalla.
