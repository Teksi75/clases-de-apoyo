# Integrar el reproductor pedagógico sin cambiar el motor

Fluidos es el piloto. La barra compartida está en [`assets/shared/player.mjs`](../assets/shared/player.mjs) y [`player.css`](../assets/shared/player.css). Su adaptador está en [`lectura/ui.js`](../lectura/ui.js); [`fluidos/lector.js`](../fluidos/lector.js) aporta el título, los selectores y las reglas de Fluidos. No hace falta que otro cuaderno adopte su extractor, narrador ni motor.

## Dos adaptadores, un panel

| Material | Adaptador | Contenido | Motor |
| --- | --- | --- | --- |
| Fluidos | `lectura/ui.js` | `lectura/extractor.js` con narrador matemático | `SpeechReader` directo |
| Resoluciones lógicas | [`reader-player.mjs`](../assets/shared/reader-player.mjs) | `speech-content.mjs` con `data-speech` y tablas | `createReader` de `reader.mjs` |

## Incorporar un material

Estos pasos corresponden a materiales con lectura en voz alta autorizada. Sin esa autorización, el cuaderno no incorpora reproductor, no monta lector ni panel, y mantiene el resto de los mecanismos de accesibilidad.

1. **Prepará el contenido en el adaptador.** Un fragmento es una unidad pedagógica asociada a un elemento visible: por ejemplo, un párrafo, paso, encabezado o fórmula de bloque. Dale texto narrable y un contexto de lectura. No conviertas los cortes internos de síntesis en fragmentos visibles. Conservá el MathML y las frases de autoría en `data-speech`.
2. **Conectá el motor que ya funciona.** La vista `mountPlayer()` recibe `materialTitle` y `onAction`. Convertí sus acciones en operaciones del motor, y pasale a `render()` el estado, la posición por fragmento dentro del contexto, los mensajes y las opciones. El [contrato en el módulo](../assets/shared/player.mjs) describe los valores admitidos. No lleves un segundo contador en la vista. Abrir, ampliar o minimizar no debe arrancar la voz; cerrar debe detenerla.
3. **Reemplazá la barra anterior.** Montá una sola vista y apuntá al espacio de reserva medido por `--lector-space`. El adaptador vincula el fragmento activo con su elemento y aplica el seguimiento por encima del panel sin darle foco. Separá las preferencias y la posición de cada material; no persistas la reproducción activa. Cargá módulos y estilos por rutas relativas al cuaderno.
4. **Compará antes y después.** Verificá la secuencia narrable, las fórmulas y tablas que el material ya narra, la navegación, abrir en silencio, pausa, cierre, foco, progresión, voz no disponible y seguimiento. Probá en HTTP debajo del subdirectorio del sitio, a 320 px, en paisaje y con texto ampliado. Distinguí pruebas simuladas, eventos de voz nativa, escucha real y lector de pantalla.

## Resoluciones lógicas: integrado con adaptador propio

[`reader-player.mjs`](../assets/shared/reader-player.mjs) monta el panel compartido sobre la extracción editorial existente: `collectSpeech` para el texto, con prioridad de `data-speech`, y `createReader` para la cola, las voces y la velocidad. No usa el adaptador de Fluidos. Los capítulos son los elementos `[id][data-reader-start]`: «Todo el cuaderno» más cada artículo, y elegir un capítulo lee solo ese artículo. El resaltado usa la clase compartida `.lector-activo`, el seguimiento reutiliza `getReaderScrollDelta` de `reader-dock.mjs` y la lectura se detiene al salir de la página.

La página declara título y política de voces en la raíz de lectura: `data-reader-title` y `data-reader-voices="any"`. Ya no carga `reader-dock.mjs` ni `reader-dock.css`, y el fieldset anterior se retiró para que exista una sola barra. `reader.mjs` y `notebook.mjs` siguen igual para la plantilla, que mantiene el fieldset en línea.

## Política de voces

Cada material decide si acepta las voces que el navegador informa como disponibles en línea. Esas voces suelen sonar mejor, pero el texto leído sale del equipo y pasa por el servicio del navegador.

| Material | Política | Cómo se declara |
| --- | --- | --- |
| Fluidos | Todas las voces en español que informe el navegador | Adaptador en `lectura/ui.js` |
| Resoluciones lógicas | Todas las voces en español que informe el navegador; en Android, prueba la voz automática si la lista viene vacía | `data-reader-voices="any"` en la raíz de lectura |
| Plantilla y cuadernos nuevos con voz autorizada | Solo voces locales | Sin el atributo |

Un cuaderno sin autorización de voz no declara ninguna de estas políticas: no carga `reader-player.mjs`, `player.css` ni `reader-dock`, y el fieldset de voz no existe en la página.

El selector no distingue unas de otras. «Voz automática (español)» no es un modelo detectado: al pulsar reproducir, el lector le pide al navegador que elija una voz para ese idioma. Si la API del navegador informa un fallo con esa opción, el lector muestra el error. Los cuadernos con política de solo voces locales no usan esta alternativa.

En Android, pausar cancela la locución y reanudar reinicia el corte en curso (hasta 200 caracteres), sin volver al inicio del apartado. En escritorio se conserva la pausa nativa.
