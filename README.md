# Clases de apoyo

Materiales, ejercicios y evaluaciones de clases de apoyo en distintas materias. Los originales se conservan sin modificaciones y cada tema remite a su fuente.

**Prioridad actual:** Matemática y Análisis Matemático. Las clases de computación están suspendidas por el momento; su material se conserva.

## Materias

| Materia | Cuaderno en HTML | Fuentes editables |
|---|---|---|
| Análisis matemático | [Funciones / Límites](teoria/index.html) | [teoria/README.md](teoria/README.md) |
| Análisis matemático · Derivadas | [Cuaderno de Derivadas](derivadas/index.html) | Edición directa en HTML |
| Análisis matemático · Integrales | [Cuaderno de Integrales](integrales/index.html) | Edición directa en HTML |
| Mecánica de fluidos | [Mecánica de los fluidos](fluidos/index.html) | [fluidos/README.md](fluidos/README.md) |
| Informática · Unidad 2 | [Resoluciones lógicas](resoluciones-logicas/index.html) | Sin fuentes editables: HTML único |

## Análisis matemático

Base de conocimiento y planificación inicial para preparar clases a partir de material de Matemática de 5.º año y un libro de consulta de cálculo.

1. Abrir el [cuaderno de teoría en HTML: Funciones / Límites](teoria/index.html), con ambos apuntes completos, fórmulas e índice navegable sin conexión. Se conservan la [guía y fuentes editables](teoria/README.md): [funciones](teoria/01-funciones.md) y [límites, asíntotas y continuidad](teoria/02-limites.md), con conceptos desarrollados, ejemplos y autocontrol. Consultar el [índice de conocimiento](conocimiento/README.md) para ubicar temas y ejercicios.
2. Recorrer la [secuencia de clases propuesta](planificacion/secuencia.html).
3. Abrir los [diagnósticos en HTML](evaluaciones/diagnosticos/index.html) para leerlos e imprimirlos en el navegador. Las [fuentes editables en Markdown](evaluaciones/diagnosticos/README.md) se conservan. Las pruebas son exclusivamente de Matemática y permiten ajustar el punto de partida.
4. Usar la [primera clase: funciones y modelos](clases/analisis/clase-01.md) según los resultados del diagnóstico.
5. Como material de consulta adicional, los [exámenes de diagnóstico de Stewart en HTML](evaluaciones/stewart/index.html) reúnen álgebra, geometría analítica, funciones y trigonometría, con desarrollos y respuestas. También está disponible el [extracto original en PDF](material/pdf/stewart-examenes-diagnostico.pdf). Son las páginas 22 a 26 del [libro completo](material/pdf/JAMES_STEWART_Sexta_edicion_Sexta_edicio.pdf); en el libro están numeradas xx a xxiv.
6. La [resolución pedagógica de EVA1](evaluaciones/eva1.html) desarrolla los incisos a–d paso a paso, con fórmulas, tablas y gráfica disponibles sin conexión.
7. La [resolución del TP2 · Límites](evaluaciones/tp2.html) reúne la lectura de los gráficos originales, cálculo de límites, asíntotas, continuidad y el modelo del peaje. Distingue valores exactos de aproximaciones y señala las limitaciones del PDF. Se puede abrir sin conexión; conserva la estética y la navegación del cuaderno de teoría.

Después de Funciones y Límites, seguí con el [cuaderno de Derivadas](derivadas/index.html): pasá de la tasa media a la instantánea, practicá las reglas y usá las unidades para interpretar qué cambia antes de abordar las evaluaciones.

Cuando tengas las tasas, seguí con el [cuaderno de Integrales](integrales/index.html): reconstruí una función a partir de su derivada y calculá cuánto se acumuló cuando la tasa cambia, sin perder de vista las unidades ni los dominios de cada modelo.

### Práctica y evaluaciones de Análisis Matemático

Abrí el [índice de práctica y evaluaciones](evaluaciones/analisis-matematico/index.html): ejercicios contextualizados, un simulacro sobre helicópteros y una mesa de examen sobre el lanzamiento de un cohete. Entrá por los **enunciados** si querés intentar resolverlos por tu cuenta, o por las **resoluciones** para consultar pistas, pasos y comprobaciones. También podés empezar por la [guía para elegir qué herramienta usar](evaluaciones/diciembre/README.md).

## Mecánica de fluidos

Abrir el [cuaderno de Mecánica de los Fluidos](fluidos/index.html): siete capítulos de hidrostática con fórmulas, esquemas y diecisiete ejercicios resueltos, más un capítulo de evaluaciones con el examen del Tema 1 y la Recuperación de Saberes, y el capítulo del Trabajo Práctico n.º 1, transcriptos y resueltos. Es material de Física, independiente de la secuencia de Análisis Matemático. Se conservan las [fuentes editables](fluidos/README.md).

## Resoluciones lógicas

Abrir el [cuaderno de Resoluciones lógicas](resoluciones-logicas/index.html): cinco capítulos de Informática para pasar del enunciado a un algoritmo que se puede explicar y comprobar, con pseudocódigo, decisiones, casos, bucles y diagramas de flujo, más prácticas con su comprobación. Funciona sin conexión y se lee con el mismo reproductor de voz que el cuaderno de Mecánica de los Fluidos. No tiene fuentes editables: el cuaderno es un único HTML.

## Estructura

| Carpeta o archivo | Contenido |
|---|---|
| [material/pdf/](material/pdf/) | PDF originales importados y extracto de los exámenes de diagnóstico de Stewart. |
| [material/catalogo.json](material/catalogo.json) | Inventario, páginas, rutas y huellas SHA-256. |
| [material/texto/](material/texto/) | Texto extraído por página y transcripciones de EVA2 y de las prácticas de diciembre. |
| [material/vistas/](material/vistas/) | Imágenes de EVA2 para cotejar el manuscrito y foto original de la mesa de diciembre. |
| [teoria/](teoria/README.md) | Apuntes desarrollados de funciones y límites para estudiantes de secundario; elaboración docente con fuentes identificadas. |
| [fluidos/](fluidos/README.md) | Cuaderno de Mecánica de los Fluidos en HTML, sin conexión: densidad, presión, hidrostática, Pascal, empuje y estabilidad, con ejercicios y sus resoluciones, un capítulo de evaluaciones con dos exámenes y el capítulo del Trabajo Práctico n.º 1, transcriptos y resueltos. Se genera desde Markdown con Pandoc. |
| [conocimiento/](conocimiento/) | Fichas temáticas, prerrequisitos, alertas y referencias. |
| [resoluciones-logicas/](resoluciones-logicas/index.html) | Cuaderno de Resoluciones lógicas en HTML, sin conexión: pseudocódigo, decisiones, casos, bucles y diagramas de flujo, con prácticas y sus comprobaciones. Es un único HTML, sin fuentes editables. |
| [planificacion/](planificacion/) | Secuencia ajustable y plantilla para nuevas clases. |
| [evaluaciones/diagnosticos/](evaluaciones/diagnosticos/) | Cuatro pruebas matemáticas por tema y guía docente separada; sin computación ni electrónica. |
| [clases/analisis/](clases/analisis/) | Clases de Análisis Matemático. |
| `clases/*.html` | Clases preexistentes de Programación; se preservan sin cambios. |

## Alcance de esta base

Es una base documental local en Markdown: se puede leer, buscar y ampliar sin instalar una aplicación ni un servicio. No incluye base vectorial, plataforma de alumnos ni un solucionario completo. El material elaborado está en español, siguiendo la convención de las clases existentes y de las fuentes.

La secuencia es una propuesta, no un calendario cerrado. La duración, cantidad definitiva de encuentros y conocimientos previos del grupo se ajustan antes de desarrollar el curso completo. El nivel de referencia sale de los PDF; no se presupone que el grupo ya domina esos contenidos.

## Consultar y mantener

Abrir este archivo con un visor Markdown y seguir los enlaces relativos. Para buscar en los textos desde la raíz del proyecto:

```bash
grep -Rni 'continuidad' conocimiento material/texto
```

Para volver a extraer un PDF con Poppler instalado:

```bash
pdftotext -layout 'material/pdf/TP2 LIMITES.pdf' 'material/texto/TP2 LIMITES.txt'
```

**La extracción no reemplaza al PDF:** puede alterar fracciones, exponentes, funciones por tramos y orden de columnas; los gráficos no se recuperan como texto. En particular, el [texto extraído de los diagnósticos de Stewart](material/texto/stewart-examenes-diagnostico.txt) contiene símbolos matemáticos incorrectos y sirve solo para búsquedas aproximadas: consultá el PDF para leer o utilizar los ejercicios y las respuestas. EVA2 no tiene capa de texto, por lo que su `.txt` está vacío de contenido útil. Consultar su [transcripción revisada](material/texto/eva2-transcripcion.md) y el original. TP2 produce una advertencia de ligadura al extraer: conservarla como limitación conocida, no como contenido matemático.

Al incorporar material, conservar el original, registrar su huella y páginas en el catálogo y enlazarlo desde las fichas y la planificación. No atribuir a los PDF ejercicios nuevos: identificarlos como elaboración docente.

Para sumar una materia a la portada, agregá una fila en la tabla de **Materias** y una sección `## <Materia>` con los enlaces a su contenido publicado.
