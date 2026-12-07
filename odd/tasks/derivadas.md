# Cuaderno de Derivadas

Continuación de Análisis Matemático en la rama `Teksi75/derivadas`. Fuentes: TP3, ficha 03 y evaluaciones de diciembre.

## Specs

- S1 — «Antes de avanzar, revisa los contenidos existentes, su estructura, metodología, recursos didácticos y decisiones de diseño. Utilízalos como punto de partida, preservando la continuidad conceptual y evitando repeticiones innecesarias o saltos injustificados en el nivel de dificultad.»
- S2 — «Introducir los conceptos desde la intuición hacia la formalización matemática.» «Relacionar las representaciones algebraicas, gráficas, numéricas y verbales de un mismo concepto.» «Desarrollar los razonamientos paso a paso, evitando saltos algebraicos o conceptuales injustificados.»
- S3 — «Explicar no solamente cómo se realiza un procedimiento, sino también por qué funciona, qué significa y cuándo debe utilizarse.» «Incorporar ejemplos resueltos con dificultad progresiva.» «Identificar errores frecuentes, explicar sus causas y ofrecer estrategias para evitarlos.» «Incorporar instancias de práctica y autoevaluación que permitan al estudiante comprobar su comprensión.»
- S4 — «Construye un puente pedagógico entre la teoría y la resolución autónoma de los ejercicios de evaluación.» «El propósito es que el estudiante adquiera conocimientos transferibles y pueda resolver problemas nuevos, incluso cuando estos se presenten de manera diferente a los ejemplos estudiados.»
- S5 — «Prioriza la reutilización de los componentes y funcionalidades existentes antes de introducir nuevas dependencias o soluciones particulares. Evita generar subsistemas aislados o complejidad técnica innecesaria.» «Una vez finalizado, deberá quedar correctamente integrado dentro de su arquitectura, navegación y organización de contenidos.»
- S6 — «Realiza la implementación de manera incremental, verificando en cada etapa:» «No amplíes innecesariamente el alcance del trabajo ni refactorices componentes que no estén directamente relacionados con los objetivos de esta etapa.»
- S7 — «No diseñes el material desde la perspectiva de quien ya conoce la matemática, sino desde la perspectiva de quien está intentando aprenderla.»

## Tasks

- T1 · S1–S3, S5–S7 · inline · Cuaderno base y puente de tasa media a derivada · verificado · `d2a8c4a`.
- T2 · S2–S4, S7 · inline · Reglas, composición, interpretación y salida a práctica · verificado · `48f6ff8`.
- T3 · S4–S6 · inline · Navegación de entrada y comprobación integral · verificado con pendientes manuales en L2 · commit `feat: integrate derivatives notebook and verify navigation` (este corte).

## Log

### L1 — solicitud original

Avancemos con el desarrollo del material, teniendo en cuenta los siguientes lineamientos pedagógicos, conceptuales y técnicos.

## 1. Contexto y continuidad del proyecto

Este desarrollo no constituye un material aislado. Debe entenderse como una continuación natural del trabajo realizado en:

https://teksi75.github.io/clases-de-apoyo/teoria/index

donde ya desarrollamos los temas de **Funciones y Límites**.

Antes de avanzar, revisa los contenidos existentes, su estructura, metodología, recursos didácticos y decisiones de diseño. Utilízalos como punto de partida, preservando la continuidad conceptual y evitando repeticiones innecesarias o saltos injustificados en el nivel de dificultad.

## 2. Prioridad absoluta: el enfoque pedagógico

La prioridad fundamental del proyecto es el aprendizaje, por encima de la sofisticación técnica, la estética o la exhaustividad académica.

El material debe estar diseñado y redactado para que cualquier estudiante, independientemente de su nivel inicial de conocimientos, pueda comprender, aprender y aplicar progresivamente los conceptos desarrollados.

Esto implica:

- No dar por sentado que el estudiante domina los conocimientos previos indispensables.
- Introducir los conceptos desde la intuición hacia la formalización matemática.
- Explicar no solamente cómo se realiza un procedimiento, sino también por qué funciona, qué significa y cuándo debe utilizarse.
- Desarrollar los razonamientos paso a paso, evitando saltos algebraicos o conceptuales injustificados.
- Incorporar ejemplos resueltos con dificultad progresiva.
- Utilizar gráficos, diagramas, representaciones visuales y recursos interactivos cuando aporten un beneficio pedagógico real.
- Relacionar las representaciones algebraicas, gráficas, numéricas y verbales de un mismo concepto.
- Identificar errores frecuentes, explicar sus causas y ofrecer estrategias para evitarlos.
- Incorporar instancias de práctica y autoevaluación que permitan al estudiante comprobar su comprensión.
- Mantener el rigor matemático sin convertirlo en una barrera para el aprendizaje.

El objetivo no es simplificar excesivamente la matemática, sino hacer accesible su complejidad mediante una secuencia didáctica cuidadosamente construida.

## 3. Articulación con las evaluaciones

Este material, al igual que el de Funciones y Límites, constituye la antesala del material de preparación para las evaluaciones de diciembre:

https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/

Por lo tanto, revisa dichas evaluaciones para identificar:

- Los conocimientos necesarios para resolverlas.
- Las habilidades matemáticas que se espera que el estudiante desarrolle.
- Los procedimientos y estrategias de resolución requeridos.
- Las posibles dificultades conceptuales.
- Los contenidos previos que necesiten ser reforzados.

Construye un puente pedagógico entre la teoría y la resolución autónoma de los ejercicios de evaluación.

Sin embargo, evita limitar el desarrollo a un entrenamiento mecánico para aprobar un examen. El propósito es que el estudiante adquiera conocimientos transferibles y pueda resolver problemas nuevos, incluso cuando estos se presenten de manera diferente a los ejemplos estudiados.

## 4. Integración en el proyecto paraguas

Este desarrollo forma parte del proyecto general de Clases de Apoyo:

https://teksi75.github.io/clases-de-apoyo/

Una vez finalizado, deberá quedar correctamente integrado dentro de su arquitectura, navegación y organización de contenidos.

Preserva la coherencia con los materiales existentes en cuanto a:

- Identidad visual.
- Estructura de navegación.
- Metodología pedagógica.
- Componentes reutilizables.
- Accesibilidad.
- Diseño adaptable a computadoras, tabletas y dispositivos móviles.
- Recursos de lectura, interacción y acompañamiento al estudiante.

Prioriza la reutilización de los componentes y funcionalidades existentes antes de introducir nuevas dependencias o soluciones particulares. Evita generar subsistemas aislados o complejidad técnica innecesaria.

## 5. Criterios de implementación

Antes de implementar, analiza el estado actual del proyecto, identifica los recursos reutilizables y establece una secuencia de desarrollo coherente con los objetivos anteriores.

Realiza la implementación de manera incremental, verificando en cada etapa:

- La corrección matemática de los contenidos.
- La claridad de las explicaciones.
- La progresión de la dificultad.
- La coherencia entre teoría, ejemplos, ejercitación y evaluaciones.
- El funcionamiento de los recursos didácticos.
- La correcta integración con el proyecto general.
- La preservación de las funcionalidades existentes.

No amplíes innecesariamente el alcance del trabajo ni refactorices componentes que no estén directamente relacionados con los objetivos de esta etapa.

## 6. Criterio fundamental de éxito

El material estará correctamente desarrollado cuando un estudiante que inicialmente desconoce o no comprende el tema pueda recorrerlo de manera autónoma, construir una comprensión conceptual sólida y adquirir las herramientas necesarias para enfrentar las evaluaciones.

**No diseñes el material desde la perspectiva de quien ya conoce la matemática, sino desde la perspectiva de quien está intentando aprenderla.**

Ante cualquier decisión de diseño, contenido o implementación, utiliza este principio como criterio prioritario.

### L2 — evidencia de implementación

- T1: comprobación exacta de la tabla de secantes y de la autoevaluación; contrato HTML y pruebas compartidas aprobados.
- T2: cotejo visual con las cuatro páginas del TP3; contraste numérico de tasas, dominio y unidades revisados. El cuaderno no sustituye el práctico ni el solucionario de diciembre.
- T3: 138 pruebas de Python y 6 de JavaScript aprobadas. El generador de Teoría espera `/usr/bin/pandoc`; en Windows se verificó con el Pandoc en `PATH` sin modificar el generador. En navegador: navegación por teclado, foco, persistencia y restablecimiento de tamaño, contraste del texto y enlaces y reflujo a 320, 768 y 1280 px al 160 %. La voz real arrancó y terminó; pausa, reanudación y detención se verificaron con síntesis controlada. Queda pendiente la comprobación manual con lector de pantalla y de la audición completa.
- Los cambios se dividen en tres commits de implementación revisables. En esa etapa no se publicó en GitHub Pages.

### L3 — entrega autorizada

> perfecto publica el en produción para ello haz commit PR, etc

Estrategia elegida: PR encadenados hacia una rama de integración; `main` recibe el cuaderno completo al final. La rama de integración empieza con esta especificación de trabajo; el primer corte entrega el recorrido inicial (`d2a8c4a`) y el segundo completa reglas, transferencia, navegación y corrección geométrica de portada (`48f6ff8`, `a17c8d5` y el commit de la corrección). La captura queda como evidencia local, no como recurso de producción.
