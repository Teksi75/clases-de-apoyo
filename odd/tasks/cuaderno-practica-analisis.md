# Unificación editorial de Práctica y Evaluaciones
Una misma familia visual para el índice, los tres enunciados y las tres resoluciones; sin cambiar el material matemático ni las rutas públicas.

## Specs

- S1: «no se respetó la estética definida por el proyecto en las webs» y «tampoco se mantuvo la estética (diseño) establecido en los links a partir de https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/ y tampoco en esta.»
- S2: «Unificar el diseño sin lector de voz» · «Aplicar el mismo diseño a las siete páginas, mantener el control de tamaño de texto y dejar la voz fuera de esta etapa.»

## Tasks

- T1 · S1–S2 · Plantilla editorial y generación de seis páginas estáticas · writer · hecho · `cad167d` + `cf357df`, `56acafb`, `b2ea951`, `a686ce2`.
- T2 · S1–S2 · Ajuste del índice con el mismo control de texto y enlaces · parent · hecho · `b794dcf`.
- T3 · S1–S2 · Verificación de rutas, contenido, accesibilidad y reflujo · parent · hecho localmente · `b794dcf`.

## Log

- L1: como primera apróximación está bien no se respetó la estética definida por el proyecto en las webs un detalle menor para esta estapa es que no se usó el modelo de lector en voz alta que deben tener las web es el que se vé en https://teksi75.github.io/clases-de-apoyo/fluidos/index.html y en https://teksi75.github.io/clases-de-apoyo/resoluciones-logicas/index.html  de todos modos en este proyecto podríamos presindir de el como en https://teksi75.github.io/clases-de-apoyo/teoria/index.html. Por otro lado tampoco se mantuvo la estética (diseño) establecido en los links a partir de https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/ y tampoco en esta.
- L2: eligió «Unificar el diseño sin lector de voz».
- L3: los siete HTML usan tokens y controles de texto compartidos, sin cargar el reproductor. Generación reproducible; las seis fuentes conservan íntegro el contenido. Siete pruebas Python y seis Node aprobadas. En Chromium: foco y navegación por teclado, los dos saltos desde Teoría, regreso al índice y reflujo a 320 px con texto al 160 %. El clic automatizado no alcanzó el primer enlace de Teoría a tamaño móvil; ambos enlaces se verificaron con activación por teclado. No se comprobó un lector de pantalla ni un despliegue real.
- L4: revisión `review-889a115155d37bab` aprobada y reconocida después de la corrección de Pandoc `cf357df`; Pandoc 3.11 acepta `--mathml` con aviso de desuso. Sin cambios a módulos compartidos. Cortes locales: infraestructura 190 líneas netas; enunciados 362, soluciones de práctica 335, soluciones de exámenes 405 e índice/pruebas 183. No publicado.
