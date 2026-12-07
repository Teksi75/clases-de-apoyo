# Notación matemática y gráfico del cuaderno de práctica
Contenido en la rama de revisión del cuaderno, sin integrar a producción.

## Specs

- S1: «todavía falta usar LaTex para las expresiones matemática (es requisito del proyecto)»
- S2: «seriá más  presentables que en lugar de usar texto para realizar el gráfico uses SVG.»

## Tasks

- T1 · S1–S2 · Expresiones de la guía de ejercicios y SVG del dron · writer · hecho · `bef0840`, `b4b5e51`.
- T2 · S1 · Expresiones del simulacro de helicópteros · writer · hecho · `bef0840`, `046162f`.
- T3 · S1 · Expresiones de la mesa sobre el cohete · writer · hecho · `bef0840`, `046162f`.
- T4 · S1–S2 · Regenerar HTML, verificar notación y gráfico, actualizar la vista previa · parent · hecho · `bef0840`, `046162f`.

## Log

- L1: Dame el link de lo que ya se desplegó y está siendo modificado, y todavía falta usar LaTex para las expresiones matemática (es requisito del proyecto) y seriá más  presentables que en lugar de usar texto para realizar el gráfico uses SVG.
- L2: producción `https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/`; vista previa local `http://127.0.0.1:8734/clases-de-apoyo/evaluaciones/analisis-matematico/`; rama local revisable del PR #72, sin integrar a `main`.
- L3: seis HTML regenerados y reproducibles; 472 expresiones MathML en el navegador, SVG del dron servido con `image/svg+xml`; preservados los 34 incisos y los dos destinos de Teoría. La primera pasada detectó desborde en fórmulas internas a 320 px/160 %. La plantilla ahora mantiene el desplazamiento dentro de cada fórmula larga y las seis páginas pasan. Nueve pruebas Python y seis Node aprobadas; no se comprobó un lector de pantalla. Pandoc emite el aviso conocido de desuso de `--mathml`.
- L4: cortes locales de 86, 436 y 342 líneas; se mantiene en una unidad el desarrollo del dron con su SVG. Vista previa actualizada; no se subieron commits ni se actualizó producción.
