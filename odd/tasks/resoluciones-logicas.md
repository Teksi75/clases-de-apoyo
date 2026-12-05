# Resoluciones lógicas

Estado: cuaderno implementado y verificado en navegador; comprobación humana de asistencia pendiente. Fuente autorizada: únicamente `base-didactica-resoluciones-logicas.md` de Descargas; conservar sin cambios.

## Specs

- S1: «Leé primero AGENTS.md y aplicá el sistema editorial y de accesibilidad del repositorio por defecto. La nueva web debe tener su propia carpeta y ruta, usar los estilos y controles compartidos, e incluir un motivo SVG original relacionado con el razonamiento lógico. No dupliques componentes ni migres materiales existentes.»
- S2: «Organizá el contenido como un cuaderno de estudio autónomo: portada, índice navegable y capítulos con definiciones, ejemplos y ejercicios según lo que traiga el material. Conservá el sentido y el nivel pedagógico de la fuente. Si encontrás un error o una ambigüedad que cambie el significado, señalalo en lugar de corregirlo en silencio.»
- S3: «Incluí los controles de tamaño y el lector de voz compartido. Si hay expresiones simbólicas, preservá su representación semántica y agregá data-speech cuando la lectura oral sea clara y fiel al contexto. No desarrolles analizadores ni diccionarios nuevos.»
- S4: «Usá esta web como piloto para completar la validación pendiente: escritorio y móvil, teclado y foco, aumento al 160 %, persistencia, voz local real y, si está disponible, un lector de pantalla. Verificá también las rutas relativas para GitHub Pages. Informá qué comprobaste efectivamente y qué quedó pendiente. No hagas push ni publiques sin que te lo pida.»
- S5: «el material debe estar diseñado para que cualquier persona pueda entenderlo, aprenderlo y aplicarlo con facilidad, sin importar qué tan complejo sea el tema original»

## Tasks

- T1 [hecho] · S1–S3, S5 · Cuaderno autónomo y progresión didáctica · inline · `6fffbb9`.
- T2 [hecho] · S4 · Validación automatizada, navegador y síntesis nativa · inline · commit `fix: keep notebook voice controls within mobile viewports`.
- T3 [bloqueado] · S4 · Escucha efectiva y lector de pantalla · falta una comprobación humana con salida de audio y una tecnología de asistencia activa.
- T4 [hecho] · Ajuste final de portada y lector discreto · rama `feat/resoluciones-logicas-acabado`.
- T5 [en curso] · Integrar los dos PR sin publicar una versión intermedia.

## Log

- L1: «este es el trabajo a desarrollar, analiza antes de hacer y dime si puedes ejecutar las siguientes instrucciones: Creá una nueva web educativa titulada Resoluciones lógicas en este repositorio, a partir de
base-didactica-resoluciones-logicas.md, que está en mi carpeta Descargas de Windows. Te autorizo a leer
únicamente ese archivo fuera del repositorio. Si no lo encontrás, pedime la ruta exacta. No modifiques el
archivo fuente.

Leé primero AGENTS.md y aplicá el sistema editorial y de accesibilidad del repositorio por defecto. La nueva
web debe tener su propia carpeta y ruta, usar los estilos y controles compartidos, e incluir un motivo SVG
original relacionado con el razonamiento lógico. No dupliques componentes ni migres materiales existentes.

Organizá el contenido como un cuaderno de estudio autónomo: portada, índice navegable y capítulos con
definiciones, ejemplos y ejercicios según lo que traiga el material. Conservá el sentido y el nivel
pedagógico de la fuente. Si encontrás un error o una ambigüedad que cambie el significado, señalalo en lugar
de corregirlo en silencio.

Incluí los controles de tamaño y el lector de voz compartido. Si hay expresiones simbólicas, preservá su
representación semántica y agregá data-speech cuando la lectura oral sea clara y fiel al contexto. No
desarrolles analizadores ni diccionarios nuevos.

Usá esta web como piloto para completar la validación pendiente: escritorio y móvil, teclado y foco, aumento
al 160 %, persistencia, voz local real y, si está disponible, un lector de pantalla. Verificá también las
rutas relativas para GitHub Pages. Informá qué comprobaste efectivamente y qué quedó pendiente. No hagas
push ni publiques sin que te lo pida.»
- L2: «Avanza y dime si crees que hace falta reformas hazlas, el material debe estar diseñado para que cualquier persona pueda entenderlo, aprenderlo y aplicarlo con facilidad, sin importar qué tan complejo sea el tema original»
- L3: Chromium en escritorio y a 320 px emulados: enlace de salto y foco de teclado, acceso al capítulo desde el índice, 160 % y regreso a 100 % conservados tras recargar. Con nombres largos de voces, el documento medía 355 px a 320 px; al acotar la columna de la etiqueta Voz en el piloto, el documento queda en 320 px. Los recursos del cuaderno y sus importaciones respondieron bajo `/clases-de-apoyo/`. El árbol de accesibilidad expone título, controles con nombre y MathML. Contraste de texto, etiquetas y enlaces sobre el fondo base: 14,07:1; 8,23:1; 6,59:1.
- L4: 30 pruebas dirigidas pasan con Node 24. La suite completa no pudo terminar en Windows: el helper existente invoca `/usr/bin/chromium` y ese ejecutable devuelve `ENOENT`; sin cambiar ni omitir esas pruebas para declarar un pase global.
- L5: Con Microsoft Laura (`es-ES`, local) y velocidad 0,75×, Chromium informó síntesis activa en el capítulo elegido. Se observaron reproducción, pausa, reanudación, detención y la devolución de foco a Reproducir. La prueba sin voz local pasó con un motor simulado; no se escuchó físicamente el audio ni se probó con un lector de pantalla real.
- L6: «ok acepto tu propuesta publiquemos Resoluciones primero con el cambio en el título, procede».
- L7: Se verificaron los dos tonos, la puntuación decorativa fuera del nombre accesible del encabezado, la portada a 320 px y la voz local activa con seguimiento. Pasaron 32 pruebas dirigidas. Se eligió revisar en dos partes y publicar juntas desde la rama de integración; el reproductor universal queda fuera de esta entrega.
