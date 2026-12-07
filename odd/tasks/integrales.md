# Cuaderno de Integrales

Continuación de Análisis Matemático en la rama `feat/integrales`. Fuentes: TP4 (6 ejercicios, 22 incisos), ficha 04, ficha 05 (EVA2), planificación (encuentros 10–12) y los siete problemas de diciembre.

Dependencias: no tocar `evaluaciones/diciembre` (trabajo paralelo del piloto del dron), ni los lectores existentes, ni la infraestructura compartida de voz. Criterio de aceptación: vista previa funcional + matriz de cobertura + informe de validación; sin fusión a `main` ni publicación.

## Specs

- S1 — Política condicional del lector de voz: «La incorporación del lector de voz requiere autorización expresa para el material correspondiente.» «La utilización de la infraestructura editorial compartida no implica necesariamente habilitar todas sus funcionalidades.» «Los cuadernos sin lector deben seguir cumpliendo los restantes requisitos de accesibilidad.» «Los lectores existentes deben conservar su estado actual.» «Las comprobaciones específicas del reproductor serán obligatorias únicamente en materiales donde se encuentre habilitado.» «Los atributos data-speech pueden mantenerse cuando se conozca la verbalización pedagógica de las expresiones matemáticas.» «La presencia de data-speech no implica autorización para activar el lector.» «Si posteriormente se autoriza incorporar voz, se reutilizará el reproductor nuevo compartido.»
- S2 — Alcance de la actualización de instrucciones: «Actualiza de manera coherente y acotada: AGENTS.md. docs/infraestructura-editorial.md. docs/reproductor-pedagogico.md, cuando resulte necesario para evitar contradicciones.» «No realices una reescritura general de estos documentos.» «Revisa también si existen otras instrucciones directamente relacionadas que deban ajustarse para garantizar la coherencia de esta política.» «Documenta la decisión y las modificaciones realizadas.» «No modifiques los lectores existentes, la infraestructura de reproducción ni los materiales ajenos a esta tarea.»
- S3 — Plantilla editorial: «Utiliza templates/cuaderno/index.html como punto de partida, respetando las instrucciones del repositorio.» «No incluya el fieldset de controles de voz.» «No incorpore reader-dock.» «No cargue player.css ni recursos específicos de reproducción que no sean necesarios.» «Mantenga el control de tamaño de texto.» «Mantenga MathML, estructura semántica, navegación mediante teclado y demás mecanismos de accesibilidad.» «Preserve los atributos data-speech cuando aporten información semántica y sean coherentes con los cuadernos existentes.» «No es necesario modificar globalmente la plantilla para retirar el lector.» «Utiliza Derivadas como precedente de implementación y validación, verificando el estado real del código.»
- S4 — Título y subtítulo exactos: «Integrales: reconstruir y acumular» y «De conocer una tasa de cambio a descubrir cuánto cambió una magnitud.»
- S5 — Fuentes y secuencia: «Encuentro 10: Primitivas.» «Encuentro 11: Acumulación.» «Encuentro 12: Integración EVA2.» «Reconoce explícitamente que los encuentros 2 al 12 constituyen esquemas de planificación y no clases completamente desarrolladas.» «El cuaderno debe contribuir a desarrollar esos esquemas pedagógicos sin presentar como existente un contenido que todavía no ha sido elaborado.» «Incorpora como referencia obligatoria: conocimiento/05-integracion.md» «Revisa también los documentos académicos originales asociados a EVA2.» «La instancia integradora final debe considerar sus objetivos y contenidos reales.» «No confundas EVA2 con el TP4.» «Confirma contra el PDF original los seis ejercicios y sus 22 incisos.» «Verifica particularmente el enunciado, el modelo matemático, las unidades y el dominio temporal del ejercicio 4 antes de utilizarlo como hilo conductor.» «El ejemplo v(t) = 4 + 2t y la acumulación de 21 MB durante los primeros tres segundos solo deberán conservarse si son coherentes con la fuente y las unidades correspondientes.» «No mantengas un ejemplo incorrecto simplemente porque aparece en el prompt inicial.»
- S6 — Unidades: «Distingue claramente: Bit y byte. Mbps: megabits por segundo. MB/s: megabytes por segundo. Cantidad de información transferida. Tasa de transferencia. Tiempo de transferencia.» «Cuando corresponda, explica que un byte contiene ocho bits y que, utilizando prefijos equivalentes: 1 MB/s = 8 Mbps.» «Verifica la coherencia de las unidades de cada ejercicio original.» «Si un enunciado contiene una ambigüedad, inconsistencia o convención particular, consérvalo fielmente y añade una aclaración pedagógica diferenciada.» «No corrijas silenciosamente los documentos académicos originales.»
- S7 — Diciembre: «Amplía la matriz de articulación conceptual para considerar los siete problemas existentes: 1. Dron. 2. Temperatura de un reactor químico. 3. Consumo total de combustible. 4. Frenado de una moto. 5. Crecimiento de una colonia bacterial. 6. Simulacro de helicópteros. 7. Mesa de diciembre: cohete.» «No presupongas que todos requieren integrar.» «El dron y el reactor químico también son relevantes porque permiten distinguir situaciones donde corresponde evaluar una función, derivar, calcular un límite o integrar.» «No generes aplicaciones artificiales de las integrales en problemas que no las requieren.» «No modifiques esos materiales.»
- S8 — Recursos gráficos e interactividad: «Primero determina qué necesita comprender el estudiante. Después selecciona la representación o tecnología más adecuada.» «Si una representación SVG estática permite comunicar suficientemente el concepto, no es necesario convertirla en interactiva.» «Si la interacción aporta una posibilidad real de experimentación, predicción o comprensión, puede implementarse de manera localizada.» «Toda nueva interacción deberá: Ser utilizable mediante teclado. Disponer de etiquetas y estados accesibles. Respetar prefers-reduced-motion. Mantener una explicación textual equivalente. Funcionar en dispositivos móviles. Evitar dependencias externas y CDN. Mantener una complejidad técnica proporcional al beneficio pedagógico.» «No desarrolles una infraestructura genérica de actividades interactivas como proyecto paralelo.»
- S9 — Flujo ODD: «Antes de la primera modificación: Crea odd/tasks/integrales.md. Crea su espejo y el todo correspondiente según las convenciones existentes. Registra el alcance, las decisiones pedagógicas, las restricciones y los criterios de aceptación. Identifica las dependencias con otros trabajos. Establece la rama de feature correspondiente. Comprueba el estado del espacio de trabajo y preserva las modificaciones ajenas.» «Realiza commits coherentes por unidad de trabajo, separando preferentemente: 1. La actualización de las instrucciones relativas al lector. 2. La estructura editorial del cuaderno. 3. Las unidades pedagógicas. 4. Los recursos gráficos e interactivos, cuando corresponda. 5. Las comprobaciones y correcciones finales.» «No mezcles modificaciones ajenas a la tarea.» «No fusiones la rama a main ni publiques sin aprobación expresa.»
- S10 — Integración futura (documentar, no ejecutar): «Incorporación de Integrales a la tabla Materias del README.md.» «Creación o actualización de la sección correspondiente en README.md.» «Enlaces desde las fichas de conocimiento.» «Enlaces desde la planificación.» «Registro en material/catalogo.json de las fuentes y metadatos requeridos, incluyendo huella y páginas cuando corresponda.» «Incorporación a la navegación general del proyecto.» «Articulación con los cuadernos anteriores.» «Referencias hacia y desde los materiales de diciembre.» «Verifica la aplicabilidad concreta de cada requisito antes de ejecutarlo.» «No ejecutes todavía las modificaciones que impliquen integrar el nuevo material en la versión de producción o interferir con trabajos paralelos.»
- S11 — Punto de control: «El punto de control obligatorio será la presentación de una vista previa funcional del cuaderno completo, acompañada de la matriz de cobertura académica y el informe de validación.» «No integrar, fusionar a producción ni publicar sin mi aprobación explícita.» «Si aparece una nueva contradicción, distingue entre aquellas que puedes resolver mediante las decisiones aquí establecidas y aquellas que realmente requieren una decisión adicional.» «Evita detener innecesariamente el desarrollo por cuestiones que ya hayan quedado resueltas.»
- S12 — Prioridad pedagógica: «El objetivo no es producir una recopilación de fórmulas y procedimientos de integración, sino construir un recorrido pedagógico que permita al estudiante comprender qué significa integrar, por qué funciona, cuándo debe hacerlo y cómo aplicar ese conocimiento en situaciones nuevas.» «No diseñes el material desde la perspectiva de quien ya conoce la matemática, sino desde la perspectiva de quien está intentando aprenderla.» «La estructura de siete capítulos continúa siendo una propuesta flexible.» «No amplíes innecesariamente el alcance matemático ni técnico.»

## Tasks

- T1 · S1, S2 · inline · Política condicional del lector de voz en `AGENTS.md`, `docs/infraestructura-editorial.md` y `docs/reproductor-pedagogico.md`, con la decisión documentada · verificado · `a059f01`.
- T2 · S3, S4, S9 · inline · Estructura editorial desde la plantilla: portada con motivo SVG original, índice, control de tamaño, raíz de lectura, esqueleto de capítulos y prueba de contrato · verificado · commit de este corte.
- T3 · S5, S6, S12 · worker acotado · Verificación del TP4 contra el PDF y capítulos 1–2 (de una tasa a una cantidad; reconstruir una función) · verificado · commit de este corte.
- T4 · S5, S12 · worker acotado · Capítulos 3–4 (elegir una regla de integración; del rectángulo a la integral) · verificado · commit de este corte.
- T5 · S5, S6, S12 · worker acotado · Capítulos 5–6 (interpretar acumulaciones y signos; encontrar un instante desconocido) · verificado · commit de este corte.
- T6 · S5, S7, S12 · worker acotado · Capítulo 7 (elegir la herramienta, articulación con los siete problemas de diciembre y con EVA2) y actividad integradora · verificado · commit de este corte.
- T7 · S8 · worker interrumpido por cuota, completado en línea · Recursos gráficos e interactivos localizados, con explicación textual equivalente · verificado · commit de este corte.
- T8 · S9, S11 · en línea · Validación integral: pruebas, teclado, reflujo, rutas, ausencia de voz, diciembre intacto · verificado · commit de este corte.
- T9 · S10, S11 · en línea · Vista previa, matriz de cobertura, informe de validación y propuesta de integración documentada sin ejecutar · verificado · commit de este corte.

## Log

### L1 — solicitud original

# Desarrollo del cuaderno pedagógico de Análisis Matemático: Integrales — reconstruir y acumular

## 1. Objetivo general

Desarrollar un nuevo cuaderno educativo interactivo dedicado a Integrales, concebido como una continuación natural de los materiales de Funciones, Límites y Derivadas ya desarrollados dentro del proyecto Clases de Apoyo.

Título propuesto:

**Integrales: reconstruir y acumular**

Subtítulo:

De conocer una tasa de cambio a descubrir cuánto cambió una magnitud.

El objetivo no es producir una recopilación de fórmulas y procedimientos de integración, sino construir un recorrido pedagógico que permita al estudiante comprender qué significa integrar, por qué funciona, cuándo debe hacerlo y cómo aplicar ese conocimiento en situaciones nuevas.

El material debe poder ser utilizado de manera autónoma por estudiantes con diferentes niveles de conocimientos previos.

## 2. Contexto y ecosistema del proyecto

Este desarrollo forma parte del proyecto paraguas:

https://teksi75.github.io/clases-de-apoyo/

Debe mantener una continuidad conceptual, pedagógica, visual y técnica con los siguientes cuadernos:

**Funciones y Límites:**

https://teksi75.github.io/clases-de-apoyo/teoria/index.html

**Derivadas: medir el cambio:**

https://teksi75.github.io/clases-de-apoyo/derivadas/index.html

El nuevo cuaderno debe constituir el siguiente eslabón de un recorrido coherente:

- Funciones: representar relaciones entre magnitudes.
- Límites: comprender tendencias y procesos de aproximación.
- Derivadas: medir e interpretar tasas de cambio.
- Integrales: reconstruir funciones y calcular acumulaciones.
- Práctica y evaluaciones: seleccionar y aplicar autónomamente las herramientas aprendidas.

No desarrollar Integrales como un micrositio independiente ni introducir una identidad visual, metodología o arquitectura técnica desconectada del resto del proyecto.

Antes de implementar, analiza los materiales existentes y determina qué componentes, convenciones, estilos y decisiones pedagógicas deben preservarse y reutilizarse.

## 3. Fuentes de contenido obligatorias

Revisa integralmente los siguientes materiales antes de definir el contenido definitivo.

### Ficha de conocimiento de Integrales

https://teksi75.github.io/clases-de-apoyo/conocimiento/04-integrales.md

Utilízala como referencia conceptual, matemática y pedagógica.

### Trabajo práctico N.º 4 de Integrales

https://teksi75.github.io/clases-de-apoyo/material/pdf/tp4%20integrales.pdf

Constituye la fuente académica principal para determinar los contenidos y procedimientos que deben desarrollarse.

Revisa sus seis ejercicios y 22 incisos, verificando esta distribución contra el documento original.

### Planificación y secuencia didáctica

https://teksi75.github.io/clases-de-apoyo/planificacion/secuencia.html

Presta especial atención a:

- Encuentro 10: primitivas y familias de funciones.
- Encuentro 11: acumulación e integral definida.
- Encuentro 12: integración de conocimientos y selección de herramientas matemáticas.

### Materiales de preparación para diciembre

https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/

Revisa los ejercicios adicionales, el simulacro de helicópteros y la mesa de diciembre sobre el lanzamiento de un cohete.

Identifica los conocimientos y habilidades que el estudiante deberá adquirir para abordar esos problemas autónomamente.

### Materiales complementarios

Identifica en el repositorio la ficha de conocimiento correspondiente a EVA2, posiblemente ubicada en `conocimiento/05-integracion.md`, y sus documentos originales.

Verifica su disponibilidad y contenido antes de incorporarlos como referencia.

No inventes rutas, consignas ni requisitos académicos que no puedan verificarse.

Ante discrepancias entre las fuentes, documenta la situación y prioriza los documentos académicos originales para determinar el alcance de los contenidos.

## 4. Principio pedagógico rector

La prioridad absoluta del proyecto es el aprendizaje.

El material debe estar diseñado y redactado para que cualquier estudiante pueda avanzar progresivamente en su comprensión, independientemente de su nivel inicial de conocimientos.

Esto implica:

- Introducir los conceptos desde la intuición hacia la formalización matemática.
- Recuperar los conocimientos previos cuando sean necesarios.
- Explicar qué significa cada procedimiento, por qué funciona y cuándo corresponde utilizarlo.
- Evitar saltos algebraicos o conceptuales injustificados.
- Relacionar las representaciones verbales, algebraicas, numéricas y gráficas.
- Incorporar ejemplos con dificultad progresiva.
- Utilizar representaciones visuales cuando aporten un beneficio pedagógico real.
- Identificar dificultades frecuentes y explicar cómo abordarlas.
- Incorporar actividades de comprensión, práctica y comprobación.
- Favorecer la transferencia del conocimiento a situaciones nuevas.
- Mantener el rigor matemático sin convertirlo en una barrera para el aprendizaje.

No confundas accesibilidad cognitiva con simplificación excesiva.

No diseñes el material desde la perspectiva de quien ya conoce la matemática, sino desde la perspectiva de quien está intentando aprenderla.

## 5. Hilo conductor conceptual

El cuaderno de Derivadas permitió aprender a determinar cómo cambia una magnitud.

El nuevo cuaderno debe comenzar planteando el problema inverso:

**Si conocemos cómo cambia una magnitud, ¿podemos determinar cuánto cambió o reconstruir la función que la representa?**

Utiliza esta pregunta como hilo conductor del desarrollo.

Distingue desde el comienzo dos problemas fundamentales:

### A. Calcular una variación acumulada

Si conocemos una tasa de cambio durante un intervalo, podemos determinar la variación neta de la magnitud correspondiente.

### B. Reconstruir una función

Si conocemos la derivada de una función, podemos encontrar una familia de primitivas.

Para determinar una función concreta, necesitamos incorporar las condiciones iniciales correspondientes o información equivalente.

Ambos problemas están relacionados, pero no son idénticos.

La distinción debe mantenerse a lo largo de todo el cuaderno.

## 6. Ejemplo transversal: transferencia de datos

Utiliza preferentemente el ejercicio 4 del TP4 como hilo conductor inicial, verificando previamente su enunciado y modelo matemático.

La tasa de transmisión de datos está representada por:

v(t) = 4 + 2t

donde la tasa se expresa en MB/s y el tiempo en segundos.

Este modelo permite construir progresivamente los conceptos mediante una situación familiar y matemáticamente accesible.

Desarrolla una secuencia que permita estudiar:

1. Qué significa una tasa de transmisión.
2. Cómo calcular una cantidad transmitida cuando la tasa es constante.
3. Por qué una multiplicación directa puede resultar insuficiente cuando la tasa cambia.
4. Cómo aproximar la cantidad acumulada mediante pequeños intervalos de tiempo.
5. Cómo representar cada aporte mediante un rectángulo.
6. Cómo mejorar las aproximaciones aumentando las subdivisiones.
7. Cómo obtener el valor exacto mediante una interpretación geométrica.
8. Cómo expresar formalmente la acumulación mediante una integral definida.
9. Cómo recuperar una función de cantidad acumulada utilizando primitivas.
10. Cómo incorporar una condición inicial.

Por ejemplo, para los primeros tres segundos, la acumulación puede calcularse geométricamente mediante el área de un trapecio, obteniendo 21 MB.

Esta situación permite que el estudiante conozca el significado del resultado antes de introducir las técnicas formales de integración.

Aprovecha también la continuidad con las situaciones de descarga de datos planteadas en el cuaderno de Derivadas.

No es obligatorio utilizar este ejemplo en todos los apartados. Debe funcionar como referencia conceptual recurrente cuando resulte pedagógicamente útil.

## 7. Estructura pedagógica propuesta

Considera la siguiente organización como punto de partida.

Puedes ajustarla después de auditar las fuentes y los cuadernos existentes, siempre que justifiques las modificaciones y preserves la cobertura académica.

### Capítulo 1. De una tasa a una cantidad

Pregunta orientadora:

¿Cómo podemos calcular cuánto se acumuló cuando conocemos una tasa que cambia?

Desarrollar:

- Magnitudes y tasas de cambio.
- Relación con el cuaderno de Derivadas.
- Acumulación con tasas constantes.
- Acumulación con tasas variables.
- Interpretación de unidades.
- Aproximaciones iniciales mediante intervalos.
- Diferencia entre valor instantáneo y cantidad acumulada.

### Capítulo 2. Reconstruir una función

Pregunta orientadora:

¿Qué función pudo haber producido esta derivada?

Desarrollar:

- Concepto de primitiva o antiderivada.
- Integración como problema inverso de la derivación.
- Familias de primitivas.
- Constante de integración.
- Interpretación gráfica de las familias.
- Condiciones iniciales.
- Reconstrucción de funciones concretas.
- Comprobación mediante derivación.

Explica por qué conocer una derivada no permite recuperar automáticamente toda la información de la función original.

### Capítulo 3. Elegir una regla de integración

Pregunta orientadora:

¿Cómo encontramos una primitiva según la estructura de la función?

Desarrollar los procedimientos requeridos por el TP4:

- Integral de una constante.
- Regla de las potencias.
- Excepción correspondiente a 1/x.
- Linealidad.
- Funciones exponenciales.
- Funciones trigonométricas.
- Funciones con argumentos lineales.
- Compensación de factores internos.
- Restricciones de dominio cuando correspondan.

Recupera especialmente la regla de la cadena del cuaderno de Derivadas.

No presentes las reglas de integración como una colección de fórmulas arbitrarias.

Utiliza la derivación para justificar y comprobar las primitivas obtenidas.

### Capítulo 4. Del rectángulo a la integral

Pregunta orientadora:

¿Cómo podemos sumar una cantidad de aportes cada vez más pequeños?

Desarrollar:

- Partición de un intervalo.
- Ancho y altura de los rectángulos.
- Interpretación de las unidades.
- Aproximaciones por defecto y por exceso cuando correspondan.
- Convergencia de las aproximaciones bajo condiciones adecuadas.
- Interpretación intuitiva de las sumas de Riemann.
- Integral definida.
- Significado de sus componentes.
- Relación con los límites.
- Teorema fundamental del cálculo.
- Regla de Barrow.

No conviertas este apartado en una demostración universitaria excesivamente formal.

El objetivo es que el estudiante comprenda por qué una primitiva permite calcular una acumulación definida.

Distingue la integral definida, la función de acumulación y la familia de primitivas.

### Capítulo 5. Interpretar acumulaciones y signos

Pregunta orientadora:

¿Qué significa realmente el resultado de una integral?

Desarrollar:

- Acumulaciones positivas y negativas.
- Integral como acumulación neta.
- Interpretación geométrica mediante áreas con signo.
- Diferencia entre integral definida y área geométrica total.
- Inversión de los límites de integración.
- División de un intervalo en tramos.
- Relación entre velocidad, desplazamiento y distancia.
- Interpretación física y análisis dimensional.

Recupera el problema del carro sobre un riel desarrollado en el cuaderno de Derivadas.

Utilízalo como oportunidad para explicar que un desplazamiento neto nulo no significa ausencia de movimiento.

### Capítulo 6. Encontrar un instante desconocido

Pregunta orientadora:

¿Cuándo se alcanza una cantidad acumulada determinada?

Desarrollar:

- Construcción de una función de acumulación.
- Planteo de ecuaciones a partir de una cantidad objetivo.
- Resolución algebraica cuando sea posible.
- Ecuaciones cuadráticas.
- Uso de logaritmos cuando corresponda.
- Aproximaciones gráficas o numéricas sencillas cuando no exista un despeje elemental.
- Verificación de las soluciones.
- Restricciones del dominio físico.
- Interpretación de resultados aproximados.

Utiliza los ejercicios de descarga de archivos y escritura en memoria RAM del TP4 como referencias principales.

### Capítulo 7. Practicar y pasar a diciembre

Pregunta orientadora:

¿Cómo sabemos qué herramienta matemática corresponde utilizar en cada situación?

Integra los conocimientos de Funciones, Límites, Derivadas e Integrales.

El estudiante debe aprender a reconocer cuándo corresponde:

- Evaluar una función.
- Resolver una ecuación.
- Calcular una variación.
- Determinar una tasa media.
- Calcular un límite.
- Derivar.
- Integrar.
- Reconstruir una función mediante condiciones iniciales.
- Buscar un instante desconocido.
- Interpretar un resultado matemático en su contexto físico.

Incorpora actividades de transferencia que no indiquen anticipadamente qué operación debe realizarse.

Finaliza con una transición clara hacia los materiales de práctica y evaluaciones de diciembre.

## 8. Familias de primitivas y constante de integración

Otorga especial importancia a este concepto.

El estudiante debe comprender que diferentes funciones pueden tener exactamente la misma derivada.

Por ejemplo:

F₁(x) = x²

F₂(x) = x² + 3

F₃(x) = x² − 4

Todas tienen como derivada 2x.

Por lo tanto, conocer la derivada permite recuperar una familia de funciones:

F(x) = x² + C

Desarrolla una representación visual que permita comprender que la constante modifica la posición vertical de la función, pero no sus pendientes correspondientes.

Considera un recurso interactivo sencillo que permita modificar la constante C y observar simultáneamente:

- La expresión algebraica.
- El desplazamiento vertical de la gráfica.
- La conservación de la derivada.
- El cumplimiento o incumplimiento de una condición inicial.

Explica también por qué una condición inicial permite seleccionar una función determinada dentro de la familia de primitivas.

Aclara las restricciones de dominio cuando la familia de primitivas deba considerarse sobre intervalos separados.

Esta sección debe preparar especialmente al estudiante para los problemas de frenado, crecimiento poblacional y comparación de helicóptero.

## 9. Integración y regla de la cadena

Aprovecha los contenidos del apartado 4 del cuaderno de Derivadas.

No enseñes la compensación de factores internos como una regla mecánica sin justificación.

Por ejemplo, al integrar:

∫ 3 sen(4x) dx

el estudiante debe reconocer que derivar −cos(4x) produce 4 sen(4x).

Esto permite comprender por qué es necesario compensar el factor 4 para obtener:

−(3/4) cos(4x) + C

Utiliza este procedimiento como modelo de razonamiento:

1. Reconocer la estructura de la función.
2. Proponer una posible primitiva.
3. Derivarla.
4. Identificar los factores que deben compensarse.
5. Ajustar la expresión.
6. Comprobar el resultado.

Establece una continuidad explícita entre las reglas de derivación y las reglas de integración.

No introduzcas técnicas avanzadas de sustitución que excedan las necesidades académicas del TP4.

## 10. Representaciones visuales e interactividad

Mantén la filosofía de los cuadernos existentes.

Los gráficos deben funcionar como herramientas de pensamiento y experimentación, no como elementos decorativos.

Considera especialmente los siguientes recursos:

### A. Aproximaciones mediante rectángulos

Una representación de una tasa de transmisión variable que permita modificar la cantidad de subdivisiones.

Debe mostrar cómo evolucionan las aproximaciones y cómo se relacionan con el valor exacto, cuando este pueda calcularse.

### B. Familias de primitivas

Una representación que permita modificar la constante de integración y observar cómo cambia la función sin alterar su derivada.

### C. Acumulación con signo

Una representación de una tasa positiva en una parte del intervalo y negativa en otra.

Debe permitir diferenciar acumulación neta, aportes positivos, aportes negativos y suma de áreas geométricas.

### D. Condiciones iniciales

Un recurso que permita observar cómo una condición inicial selecciona una función concreta dentro de una familia de primitivas.

Evalúa si puede integrarse con el recurso anterior, evitando duplicaciones.

### E. Función de acumulación

Una representación que relacione una tasa de cambio con la cantidad acumulada hasta un instante variable.

Permite recuperar visualmente la relación entre derivación e integración.

Estos recursos son candidatos pedagógicos, no una lista de componentes que deban implementarse indiscriminadamente.

Prioriza aquellos que aporten mayor comprensión conceptual con menor complejidad técnica.

Utiliza SVG y componentes compartidos cuando sean adecuados y compatibles con la arquitectura existente.

Verifica la corrección matemática de todas las representaciones.

Incluye escalas, unidades, leyendas, descripciones accesibles y diferenciación visual que no dependa exclusivamente del color.

Toda actividad interactiva debe conservar una explicación textual suficiente para comprender el contenido sin depender exclusivamente de la interacción.

## 11. Cobertura académica del TP4

El cuaderno debe proporcionar las herramientas necesarias para abordar todos los ejercicios del TP4.

Verifica especialmente la cobertura de:

| Material académico | Contenido necesario |
|---|---|
| TP4, ejercicio 1 | Primitivas elementales. |
| TP4, ejercicio 2 | Funciones con argumentos lineales y compensación de factores. |
| TP4, ejercicio 3 | Descarga de archivos y determinación de tiempos. |
| TP4, ejercicio 4 | Transferencia de datos y acumulación de tasas lineales. |
| TP4, ejercicio 5 | Potencia instantánea y energía acumulada. |
| TP4, ejercicio 6 | Escritura en memoria RAM y resolución de cantidades objetivo. |

Comprueba esta correspondencia contra el PDF original.

No es necesario transformar el cuaderno en un solucionario exhaustivo de los 22 incisos.

Selecciona ejemplos representativos que cubran las estructuras matemáticas y las dificultades relevantes.

Combina:

- Ejemplos completamente desarrollados.
- Ejemplos parcialmente guiados.
- Actividades con pistas opcionales.
- Ejercicios de comprobación.
- Problemas de transferencia sin estrategia indicada.

Distingue los ejercicios originales del TP4 de las actividades pedagógicas adicionales elaboradas para el cuaderno.

## 12. Articulación con las evaluaciones de diciembre

El cuaderno de Integrales constituye una antesala conceptual y procedimental de los materiales de evaluación.

Considera especialmente las siguientes relaciones:

| Problema de diciembre | Aprendizaje que debe proporcionar Integrales |
|---|---|
| Consumo de combustible | Acumulación de una tasa y determinación de tiempos desconocidos. |
| Frenado de una motocicleta | Reconstrucción de la velocidad mediante integración y condición inicial. |
| Colonia bacteriana | Integración de exponenciales y reconstrucción de funciones. |
| Helicópteros | Condiciones iniciales, desplazamiento y distancia recorrida. |
| Lanzamiento de un cohete | Interpretación geométrica y física de una integral definida. |

La correspondencia debe servir para identificar los conocimientos necesarios, no para reproducir anticipadamente las resoluciones completas de los exámenes.

Enseña al estudiante a reconocer estructuras matemáticas equivalentes en contextos diferentes.

Por ejemplo:

- Transferencia de datos y consumo de combustible.
- Potencia instantánea y energía acumulada.
- Tasa de crecimiento y variación de una población.
- Velocidad y desplazamiento.
- Aceleración y variación de velocidad.

No limites la enseñanza a un entrenamiento mecánico para aprobar diciembre.

El propósito es construir conocimientos transferibles.

## 13. Precisiones matemáticas fundamentales

Mantén especial rigor en las siguientes distinciones.

### Primitivas e integrales definidas

Una integral indefinida representa una familia de primitivas.

Una integral definida representa un valor de acumulación neta sobre un intervalo, cuando existe.

### Condiciones iniciales

Conocer una derivada permite determinar una familia de primitivas.

Para recuperar una función concreta es necesario conocer una condición inicial o información equivalente, considerando el intervalo de definición.

Si se desea reconstruir una posición a partir de una aceleración, generalmente serán necesarias tanto la velocidad inicial como la posición inicial.

### Distancia y desplazamiento

La integral de una velocidad con signo permite determinar el desplazamiento.

La integral de la rapidez permite calcular la distancia recorrida.

En movimiento unidimensional, la rapidez es el valor absoluto de la velocidad.

Ambas cantidades coinciden en magnitud cuando no existen cambios de sentido, pero no necesariamente en situaciones generales.

### Acumulación y valor inicial

La acumulación de una tasa de cambio representa una variación.

Para calcular el valor final de una magnitud, puede ser necesario incorporar su valor inicial.

No confundir población acumulada con población final, ni incremento de velocidad con velocidad final.

### Área geométrica e integral

No identificar automáticamente una integral definida con una superficie positiva.

Explica el signo de las contribuciones y la posibilidad de cancelación.

### Unidades

El producto de las unidades del integrando por las unidades de la variable de integración debe resultar coherente con la magnitud acumulada.

Por ejemplo:

- MB/s × s = MB.
- W × s = J.
- m/s × s = m.
- m/s² × s = m/s.
- Bacterias/hora × hora = bacterias.

La coherencia dimensional es una condición necesaria, pero no suficiente, para garantizar la corrección de un resultado.

### Dominio y existencia

No apliques automáticamente reglas de integración fuera del dominio de las funciones correspondientes.

Diferencia la validez algebraica de un modelo de su dominio de interpretación física.

No generalices resultados obtenidos en intervalos específicos a situaciones donde no resulten aplicables.

## 14. Tratamiento pedagógico del error

Identifica y explica dificultades previsibles, especialmente:

- Olvidar la constante de integración.
- Añadir innecesariamente una constante a una integral definida ya evaluada.
- Aplicar la regla de potencias al exponente −1.
- Confundir derivar con integrar.
- Omitir la compensación de factores internos.
- Aplicar incorrectamente los signos de las primitivas trigonométricas.
- Confundir tasa instantánea con cantidad acumulada.
- Confundir desplazamiento con distancia.
- Interpretar todas las integrales como áreas positivas.
- Olvidar las condiciones iniciales.
- Confundir variación acumulada con valor final.
- Mezclar unidades.
- Invertir incorrectamente los límites de integración.
- Aceptar soluciones incompatibles con el dominio físico.
- Redondear prematuramente.
- Aplicar procedimientos sin interpretar qué magnitud se está calculando.

No te limites a marcar un procedimiento como incorrecto.

Explica por qué falla y proporciona una estrategia de comprobación o recuperación del razonamiento.

Prioriza la comprobación mediante derivación cuando se estudien primitivas.

Evita convertir cada ejercicio en una lista extensa de advertencias repetitivas.

## 15. Actividades, ayudas progresivas y autonomía

Mantén la metodología pedagógica de los cuadernos existentes.

Incorpora, según corresponda:

- Preguntas de comprensión conceptual.
- Actividades de predicción antes de realizar un cálculo.
- Ejemplos guiados.
- Comprobaciones independientes.
- Pistas inicialmente ocultas.
- Resoluciones consultables bajo demanda.
- Problemas de transferencia.
- Actividades integradoras.

La ayuda debe permitir que el estudiante decida cuánto acompañamiento necesita.

No muestres automáticamente todas las respuestas.

En las actividades de transferencia, solicita que el estudiante:

1. Identifique las magnitudes relevantes.
2. Interprete qué debe determinar.
3. Seleccione una herramienta matemática.
4. Justifique su elección.
5. Desarrolle una resolución.
6. Compruebe e interprete el resultado.

Incluye al menos una actividad integradora en la que no se indique anticipadamente si corresponde evaluar, derivar, integrar o resolver una ecuación.

No atribuyas al código la capacidad de certificar que se ha producido un aprendizaje.

El material debe ofrecer oportunidades para desarrollar y observar la autonomía intelectual del estudiante.

Su adquisición efectiva requiere evidencias de desempeño.

## 16. Continuidad visual, técnica y de navegación

Antes de diseñar la interfaz, realiza una auditoría de los cuadernos de Funciones, Límites y Derivadas.

Identifica y preserva:

- Identidad visual.
- Tipografía.
- Jerarquía de títulos.
- Estructura de navegación.
- Organización de capítulos y apartados.
- Estilos de fórmulas.
- Componentes de ejemplos y actividades.
- Mecanismos para mostrar y ocultar pistas.
- Recursos gráficos.
- Controles de accesibilidad.
- Adaptabilidad a computadoras, tabletas y teléfonos.
- Componentes y recursos compartidos.

Reutiliza las soluciones existentes antes de desarrollar alternativas nuevas.

Evita introducir una nueva biblioteca, sistema de diseño o dependencia si la infraestructura actual permite resolver adecuadamente la necesidad.

El nuevo cuaderno debe percibirse como parte del mismo ecosistema educativo, no como un desarrollo realizado por separado.

Prepara una navegación coherente entre:

- Proyecto principal.
- Funciones y Límites.
- Derivadas.
- Integrales.
- Práctica y evaluaciones de Análisis Matemático.

Utiliza referencias a apartados específicos mediante anclas estables cuando corresponda.

Comprueba la existencia real de las rutas y los identificadores utilizados.

No generes enlaces rotos ni modifiques innecesariamente las rutas existentes.

La integración definitiva en la navegación general se realizará únicamente después de la aprobación de la vista previa.

## 17. Accesibilidad y decisión sobre el lector de voz

Esta disposición tiene carácter obligatorio.

**No implementar, incorporar ni activar lectura en voz alta en el nuevo cuaderno de Integrales.**

Esta decisión forma parte del alcance definido para la presente producción de Análisis Matemático.

La existencia de mecanismos de lectura en otros materiales del proyecto no constituye una autorización para incorporarlos en Integrales.

Por lo tanto:

- No desarrollar un lector de voz independiente.
- No incorporar el reproductor compartido al nuevo cuaderno.
- No recuperar reproductores anteriores.
- No agregar controles de reproducción de voz.
- No incorporar dependencias, configuraciones o código específicamente destinados a la lectura en voz alta.
- No dedicar recursos de implementación o validación a esta funcionalidad.
- No modificar ni desactivar lectores existentes en otros cuadernos o materiales.
- No modificar la infraestructura compartida de voz.

Sí mantener y verificar los restantes mecanismos de accesibilidad:

- Control de tamaño de texto.
- Navegación mediante teclado.
- Fórmulas en LaTeX con representación MathML accesible.
- Descripciones significativas de los SVG.
- Estructura semántica del documento.
- Contraste y legibilidad.
- Indicadores de foco.
- Compatibilidad con tecnologías de asistencia.
- Diseño adaptable.
- Controles accesibles para actividades interactivas.
- Correcta ocultación de pistas y soluciones.

La decisión de no incorporar lectura en voz alta no debe interpretarse como una renuncia a la accesibilidad general ni a la compatibilidad con lectores de pantalla.

Si en una etapa futura se autoriza incorporar voz, deberá reutilizarse el reproductor nuevo compartido.

Esa eventual incorporación queda fuera del alcance actual.

## 18. Coordinación con trabajos paralelos

Actualmente existe otro trabajo en ejecución dedicado al refinamiento pedagógico de los solucionarios y evaluaciones de diciembre.

Por lo tanto:

- No modificar los solucionarios de diciembre.
- No modificar los enunciados originales de los exámenes.
- No implementar en diciembre mecanismos de ayuda progresiva.
- No modificar los materiales que estén siendo desarrollados por otro agente.
- No interferir con cambios pendientes en otras ramas o espacios de trabajo.
- No sobrescribir cambios ajenos.
- No introducir refactorizaciones generales.

Los materiales de diciembre constituyen una referencia pedagógica y académica para Integrales, no un conjunto de archivos que deban modificarse en esta tarea.

Si detectas oportunidades para establecer enlaces desde diciembre hacia el nuevo cuaderno, documenta las rutas y anclas propuestas para su integración posterior.

Procura que el nuevo material pueda desarrollarse de manera independiente, manteniendo la coherencia necesaria para su futura incorporación al ecosistema.

## 19. Límites del alcance académico

No introduzcas contenidos avanzados que excedan las necesidades del TP4, la planificación y las evaluaciones.

Salvo que las fuentes académicas indiquen expresamente lo contrario, quedan fuera del alcance:

- Integración por partes.
- Sustituciones generales complejas.
- Fracciones parciales.
- Integrales impropias.
- Volúmenes de revolución.
- Integrales múltiples.
- Métodos numéricos avanzados.
- Demostraciones formales extensas de teoría universitaria.

Sí desarrollar las bases conceptuales necesarias para comprender:

- Primitivas.
- Constantes de integración.
- Condiciones iniciales.
- Acumulaciones.
- Integrales definidas.
- Interpretación geométrica.
- Teorema fundamental del cálculo.
- Regla de Barrow.
- Aplicaciones contextualizadas.

Evita ampliar el alcance solamente porque un contenido resulte matemáticamente relacionado.

La selección debe responder a una necesidad pedagógica o académica concreta.

## 20. Fases de trabajo

### Fase 1. Auditoría y diseño

Antes de modificar archivos:

1. Lee AGENTS.md y las instrucciones aplicables del repositorio.
2. Revisa las fuentes académicas y la planificación.
3. Audita los cuadernos existentes.
4. Identifica los componentes reutilizables.
5. Determina el estado de los trabajos paralelos.
6. Define una estructura pedagógica definitiva.
7. Construye una matriz de cobertura entre contenidos, TP4 y evaluaciones.
8. Identifica dependencias, riesgos y posibles inconsistencias.

Presenta un diagnóstico inicial breve y un plan de implementación.

No prolongues innecesariamente esta etapa ni conviertas el diagnóstico en un proyecto independiente.

Si no existen bloqueos importantes, continúa con la implementación.

### Fase 2. Desarrollo incremental

Implementa el cuaderno por unidades pedagógicas completas.

Prioriza:

1. Relación entre tasa y acumulación.
2. Primitivas y condiciones iniciales.
3. Reglas de integración.
4. Integral definida y teorema fundamental del cálculo.
5. Interpretación y aplicaciones.
6. Actividades integradoras y transición hacia diciembre.

Verifica cada unidad antes de avanzar a la siguiente.

Reutiliza los componentes existentes.

Incorpora únicamente los recursos gráficos e interactivos que aporten un beneficio pedagógico identificable.

### Fase 3. Validación integral

Comprueba:

- Corrección matemática.
- Cobertura académica.
- Progresión de dificultad.
- Claridad de las explicaciones.
- Coherencia entre representaciones.
- Funcionamiento de las actividades.
- Accesibilidad.
- Comportamiento en dispositivos móviles.
- Navegación.
- Integridad de rutas y anclas.
- Compatibilidad con GitHub Pages.
- Ausencia de modificaciones ajenas al alcance.
- Ausencia de funcionalidades de voz incorporadas al nuevo cuaderno.

### Fase 4. Vista previa y revisión

Prepara una vista previa funcional del cuaderno completo.

La vista previa debe permitir revisar:

- Contenido.
- Diseño.
- Secuencia pedagógica.
- Gráficos.
- Actividades.
- Ayudas.
- Navegación.
- Compatibilidad con el ecosistema existente.

No es necesario detener el trabajo después de cada capítulo para solicitar aprobación.

La revisión formal se realizará sobre una versión completa y funcional, salvo que aparezca un bloqueo que requiera una decisión del responsable del proyecto.

### Fase 5. Integración y publicación

Esta fase queda fuera del alcance de la implementación inicial.

Una vez aprobada la vista previa, se podrá autorizar expresamente:

- La integración en la navegación principal.
- La incorporación de enlaces desde otros materiales.
- La coordinación definitiva con las evaluaciones de diciembre.
- La fusión a producción.
- La publicación en GitHub Pages.

**No integrar, fusionar a producción ni publicar sin aprobación explícita.**

## 21. Entregables

Al finalizar, presenta:

### A. Cuaderno funcional de Integrales

Una versión completa, navegable y pedagógicamente coherente, disponible como vista previa.

### B. Matriz de cobertura académica

Indica qué apartados del cuaderno proporcionan las herramientas necesarias para cada uno de los ejercicios del TP4 y para las aplicaciones relevantes de diciembre.

Identifica cualquier contenido pendiente o deliberadamente excluido.

### C. Informe de implementación

Describe de manera concisa:

- Estructura pedagógica adoptada.
- Decisiones de diseño.
- Componentes existentes reutilizados.
- Nuevos componentes desarrollados.
- Archivos modificados.
- Representaciones gráficas e interactivas incorporadas.
- Articulación con Funciones, Límites y Derivadas.
- Referencias previstas hacia diciembre.
- Aspectos de accesibilidad verificados.
- Limitaciones y dependencias pendientes.

### D. Informe de validación

Detalla:

- Verificaciones matemáticas realizadas.
- Pruebas técnicas ejecutadas.
- Comprobaciones de accesibilidad.
- Compatibilidad con diferentes dispositivos.
- Incidencias encontradas y corregidas.
- Aspectos que no pudieron verificarse.
- Confirmación de que no se incorporó lectura en voz alta.
- Confirmación de que no se modificaron los materiales de diciembre.
- Confirmación de que no se publicó ni integró el material sin autorización.

### E. Propuesta de integración posterior

Indica las rutas, anclas y modificaciones mínimas que serían necesarias para incorporar el nuevo cuaderno al ecosistema una vez aprobado.

No ejecutes todavía esa integración.

## 22. Criterio fundamental de éxito

El nuevo cuaderno debe permitir que un estudiante pueda avanzar desde una comprensión intuitiva de la acumulación hasta la utilización fundamentada de las integrales.

El estudiante debe encontrar oportunidades para aprender a:

- Interpretar una tasa de cambio.
- Comprender qué significa acumular.
- Reconstruir funciones.
- Seleccionar y justificar reglas de integración.
- Utilizar condiciones iniciales.
- Interpretar integrales definidas.
- Diferenciar acumulación neta y cantidad total.
- Comprobar resultados.
- Reconocer estructuras matemáticas comunes en problemas diferentes.
- Seleccionar autónomamente herramientas de Análisis Matemático.

Los criterios verificables de la entrega serán la corrección matemática, la cobertura académica, la claridad didáctica, la accesibilidad, el funcionamiento técnico y la coherencia con el ecosistema.

La autonomía intelectual del estudiante constituye el objetivo pedagógico de largo plazo, pero su adquisición efectiva requiere observar su desempeño.

El éxito del proyecto no consiste en que el estudiante pueda leer muchas explicaciones, sino en que encuentre las condiciones necesarias para construir progresivamente su propio razonamiento matemático.

Diseña el material para que, a medida que avance, necesite cada vez menos ayuda.

La tecnología debe favorecer el aprendizaje, no sustituirlo.

### L2 — decisiones que autorizan la implementación

La auditoría es correcta. Acepto las observaciones realizadas y autorizo continuar con el desarrollo del cuaderno de Integrales bajo las siguientes decisiones, que complementan y, cuando corresponda, sustituyen las instrucciones del prompt anterior.

## 1. Resolver la contradicción sobre el lector de voz

Adopto la opción B: actualizar las instrucciones permanentes del repositorio para que la incorporación del lector de voz sea condicional.

La decisión de no implementar lectura en voz alta comprende la producción actual de Análisis Matemático, pero no constituye una prohibición general para otros materiales educativos del proyecto Clases de Apoyo.

La política debe establecer que:

- La incorporación del lector de voz requiere autorización expresa para el material correspondiente.
- La utilización de la infraestructura editorial compartida no implica necesariamente habilitar todas sus funcionalidades.
- Los cuadernos sin lector deben seguir cumpliendo los restantes requisitos de accesibilidad.
- Los lectores existentes deben conservar su estado actual.
- Las comprobaciones específicas del reproductor serán obligatorias únicamente en materiales donde se encuentre habilitado.
- Los atributos data-speech pueden mantenerse cuando se conozca la verbalización pedagógica de las expresiones matemáticas.
- La presencia de data-speech no implica autorización para activar el lector.
- Si posteriormente se autoriza incorporar voz, se reutilizará el reproductor nuevo compartido.

Actualiza de manera coherente y acotada:

- AGENTS.md.
- docs/infraestructura-editorial.md.
- docs/reproductor-pedagogico.md, cuando resulte necesario para evitar contradicciones.

No realices una reescritura general de estos documentos.

Revisa también si existen otras instrucciones directamente relacionadas que deban ajustarse para garantizar la coherencia de esta política.

Documenta la decisión y las modificaciones realizadas.

No modifiques los lectores existentes, la infraestructura de reproducción ni los materiales ajenos a esta tarea.

## 2. Aplicación de la plantilla editorial

Utiliza templates/cuaderno/index.html como punto de partida, respetando las instrucciones del repositorio.

Para Integrales, adapta la instancia de la plantilla de modo que:

- No incluya el fieldset de controles de voz.
- No incorpore reader-dock.
- No cargue player.css ni recursos específicos de reproducción que no sean necesarios.
- Mantenga el control de tamaño de texto.
- Mantenga MathML, estructura semántica, navegación mediante teclado y demás mecanismos de accesibilidad.
- Preserve los atributos data-speech cuando aporten información semántica y sean coherentes con los cuadernos existentes.

No es necesario modificar globalmente la plantilla para retirar el lector.

Aprovecha que la infraestructura compartida ya contempla el funcionamiento de cuadernos sin controles de voz.

Utiliza Derivadas como precedente de implementación y validación, verificando el estado real del código.

## 3. Correcciones relativas a las fuentes académicas

Incorpora las precisiones identificadas durante la auditoría.

### Secuencia didáctica

Utiliza las denominaciones y objetivos reales establecidos en planificacion/secuencia.md:

- Encuentro 10: Primitivas.
- Encuentro 11: Acumulación.
- Encuentro 12: Integración EVA2.

Reconoce explícitamente que los encuentros 2 al 12 constituyen esquemas de planificación y no clases completamente desarrolladas.

El cuaderno debe contribuir a desarrollar esos esquemas pedagógicos sin presentar como existente un contenido que todavía no ha sido elaborado.

### EVA2

Incorpora como referencia obligatoria:

conocimiento/05-integracion.md

Revisa también los documentos académicos originales asociados a EVA2.

La instancia integradora final debe considerar sus objetivos y contenidos reales.

No confundas EVA2 con el TP4.

### Trabajo práctico de Integrales

Confirma contra el PDF original los seis ejercicios y sus 22 incisos.

Verifica particularmente el enunciado, el modelo matemático, las unidades y el dominio temporal del ejercicio 4 antes de utilizarlo como hilo conductor.

El ejemplo v(t) = 4 + 2t y la acumulación de 21 MB durante los primeros tres segundos solo deberán conservarse si son coherentes con la fuente y las unidades correspondientes.

Si existen diferencias, adapta el desarrollo pedagógico a los datos verificados.

No mantengas un ejemplo incorrecto simplemente porque aparece en el prompt inicial.

## 4. Tratamiento de unidades: Mbps y MB/s

Incorpora la advertencia identificada en la ficha de EVA2.

Distingue claramente:

- Bit y byte.
- Mbps: megabits por segundo.
- MB/s: megabytes por segundo.
- Cantidad de información transferida.
- Tasa de transferencia.
- Tiempo de transferencia.

Cuando corresponda, explica que un byte contiene ocho bits y que, utilizando prefijos equivalentes:

1 MB/s = 8 Mbps.

Verifica la coherencia de las unidades de cada ejercicio original.

Si un enunciado contiene una ambigüedad, inconsistencia o convención particular, consérvalo fielmente y añade una aclaración pedagógica diferenciada.

No corrijas silenciosamente los documentos académicos originales.

Utiliza estas situaciones como oportunidades para enseñar análisis dimensional y validación de resultados, sin desviar innecesariamente el contenido hacia una unidad de informática.

## 5. Articulación completa con diciembre

Amplía la matriz de articulación conceptual para considerar los siete problemas existentes:

1. Dron.
2. Temperatura de un reactor químico.
3. Consumo total de combustible.
4. Frenado de una moto.
5. Crecimiento de una colonia bacterial.
6. Simulacro de helicóptero.
7. Mesa de diciembre: cohete.

No presupongas que todos requieren integrar.

El dron y el reactor químico también son relevantes porque permiten distinguir situaciones donde corresponde evaluar una función, derivar, calcular un límite o integrar.

Inclúyelos como referencias para la elección justificada de herramientas matemáticas y para la integración conceptual de los cuadernos.

No generes aplicaciones artificiales de las integrales en problemas que no las requieren.

Recuerda que existe otro trabajo en ejecución sobre los solucionarios de diciembre, particularmente sobre el ejercicio piloto del dron.

No modifiques esos materiales.

## 6. Recursos gráficos e interactividad

La ausencia de precedentes de actividades interactivas con JavaScript en Teoría y Derivadas no constituye una prohibición para Integrales.

Sin embargo, tampoco justifica introducir interactividad indiscriminadamente.

Aplica el siguiente criterio:

Primero determina qué necesita comprender el estudiante. Después selecciona la representación o tecnología más adecuada.

Utiliza preferentemente HTML, CSS, SVG y JavaScript nativo cuando corresponda, respetando la arquitectura existente.

Considera especialmente:

- Familias de primitivas y constante de integración.
- Aproximaciones mediante rectángulos.
- Acumulaciones con signo.
- Funciones de acumulación.

Estos recursos continúan siendo candidatos, no entregables obligatorios.

Si una representación SVG estática permite comunicar suficientemente el concepto, no es necesario convertirla en interactiva.

Si la interacción aporta una posibilidad real de experimentación, predicción o comprensión, puede implementarse de manera localizada.

Toda nueva interacción deberá:

- Ser utilizable mediante teclado.
- Disponer de etiquetas y estados accesibles.
- Respetar prefers-reduced-motion.
- Mantener una explicación textual equivalente.
- Funcionar en dispositivos móviles.
- Evitar dependencias externas y CDN.
- Mantener una complejidad técnica proporcional al beneficio pedagógico.

No desarrolles una infraestructura genérica de actividades interactivas como proyecto paralelo.

## 7. Flujo de trabajo ODD

Aplica el flujo ODD establecido en el repositorio.

Antes de la primera modificación:

- Crea odd/tasks/integrales.md.
- Crea su espejo y el todo correspondiente según las convenciones existentes.
- Registra el alcance, las decisiones pedagógicas, las restricciones y los criterios de aceptación.
- Identifica las dependencias con otros trabajos.
- Establece la rama de feature correspondiente.
- Comprueba el estado del espacio de trabajo y preserva las modificaciones ajenas.

Documenta también la decisión relativa a la política condicional del lector de voz.

Realiza commits coherentes por unidad de trabajo, separando preferentemente:

1. La actualización de las instrucciones relativas al lector.
2. La estructura editorial del cuaderno.
3. Las unidades pedagógicas.
4. Los recursos gráficos e interactivos, cuando corresponda.
5. Las comprobaciones y correcciones finales.

Adapta esta división a las convenciones reales del flujo ODD.

No mezcles modificaciones ajenas a la tarea.

No fusiones la rama a main ni publiques sin aprobación expresa.

## 8. Requisitos de integración futura

Incorpora al documento de trabajo las obligaciones que deberán cumplirse cuando se autorice la integración definitiva.

Según las convenciones existentes del repositorio, considera:

- Incorporación de Integrales a la tabla Materias del README.md.
- Creación o actualización de la sección correspondiente en README.md.
- Enlaces desde las fichas de conocimiento.
- Enlaces desde la planificación.
- Registro en material/catalogo.json de las fuentes y metadatos requeridos, incluyendo huella y páginas cuando corresponda.
- Incorporación a la navegación general del proyecto.
- Articulación con los cuadernos anteriores.
- Referencias hacia y desde los materiales de diciembre.

Verifica la aplicabilidad concreta de cada requisito antes de ejecutarlo.

En esta etapa, documenta las modificaciones de integración que serán necesarias.

No ejecutes todavía las modificaciones que impliquen integrar el nuevo material en la versión de producción o interferir con trabajos paralelos.

## 9. Prioridad pedagógica y control del alcance

Mantén vigente el objetivo central del prompt original.

El cuaderno debe enseñar a comprender las integrales como herramientas para reconstruir funciones y calcular acumulaciones, estableciendo una continuidad natural con Derivadas.

Prioriza:

- Comprensión conceptual.
- Rigor matemático.
- Progresión de dificultad.
- Interpretación de magnitudes y unidades.
- Justificación de procedimientos.
- Elección de herramientas matemáticas.
- Transferencia.
- Accesibilidad.
- Coherencia con el ecosistema existente.

La estructura de siete capítulos continúa siendo una propuesta flexible.

Ajústala si las fuentes académicas o la secuencia pedagógica justifican una organización mejor.

No amplíes innecesariamente el alcance matemático ni técnico.

## 10. Autorización para continuar

Con estas decisiones quedan resueltas las contradicciones y tensiones identificadas durante la auditoría.

Puedes comenzar la implementación siguiendo el prompt original y las precisiones de este mensaje.

No es necesario solicitar otra aprobación para iniciar el desarrollo.

Actualiza primero las instrucciones y la documentación ODD conforme a las decisiones adoptadas.

Después desarrolla incrementalmente el cuaderno de Integrales, realizando las verificaciones matemáticas, pedagógicas y técnicas correspondientes.

Mantén los cambios en la rama de trabajo.

El punto de control obligatorio será la presentación de una vista previa funcional del cuaderno completo, acompañada de la matriz de cobertura académica y el informe de validación.

No integrar, fusionar a producción ni publicar sin mi aprobación explícita.

Si aparece una nueva contradicción, distingue entre aquellas que puedes resolver mediante las decisiones aquí establecidas y aquellas que realmente requieren una decisión adicional.

Evita detener innecesariamente el desarrollo por cuestiones que ya hayan quedado resueltas.

### L3 — decisión de política del lector de voz (T1)

- Opción B adoptada: la incorporación del lector de voz queda condicionada a autorización expresa del material; la producción actual de Análisis Matemático no la tiene.
- `AGENTS.md:7` separa el control de tamaño (obligatorio) del lector de voz (condicional), y declara que usar la infraestructura compartida no implica habilitar todas sus funcionalidades, que un cuaderno sin lector mantiene el resto de los requisitos de accesibilidad y que los lectores existentes conservan su estado.
- `AGENTS.md:8` aclara que mantener `data-speech` no autoriza activar el lector.
- `AGENTS.md:11` hace condicional la verificación del lector y sus controles.
- `docs/infraestructura-editorial.md:9` conserva el fieldset de tamaño y `[data-reading-content]`, y vuelve condicional el fieldset de voz; en un cuaderno sin voz no se cargan `player.css`, `reader-dock.css` ni `reader-dock.mjs`.
- `docs/infraestructura-editorial.md:16` documenta que sin `[data-reader-controls]` `mountReader` no monta nada y el cuaderno funciona sin voz.
- `docs/infraestructura-editorial.md:21` y `docs/reproductor-pedagogico.md:35` limitan la política de voces locales a los cuadernos nuevos con voz autorizada.
- `docs/infraestructura-editorial.md:31` y `docs/reproductor-pedagogico.md` explican que conservar `data-speech` no habilita el lector.
- `docs/infraestructura-editorial.md:35` hace condicionales las comprobaciones del reproductor.
- Revisados sin cambios necesarios: `README.md`, `conocimiento/README.md`, `docs/auditoria-diciembre.md` (registro de una decisión seccional compatible), `fluidos/README.md` y `lectura/EXTRACCION.md` (documentan lectores existentes), `templates/cuaderno/index.html` (la plantilla no se modifica globalmente).
- No se modificó ningún lector existente ni `assets/shared/`.

### L4 — evidencia de estructura (T2) y límite de corte

- `integrales/index.html` nace de `templates/cuaderno/index.html` con las rutas `../assets/shared/`, sin fieldset de voz, sin `reader-dock`, sin `player.css` y con el control de tamaño intacto.
- Portada con el título y el subtítulo de S4 y un motivo SVG original: la tasa `v(t) = 4 + 2t` en `0 ≤ t ≤ 5` con cinco rectángulos por defecto, con la escala declarada en el comentario del SVG.
- `tests/test_integrales_notebook.py` verifica la geometría del motivo, los recursos locales y la navegación, la ausencia de cualquier atributo `data-reader-*`, los controles compartidos y la accesibilidad, y que la integración en `README.md`, `evaluaciones/diciembre/README.md` y Teoría siga diferida.
- Verificación: `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 5 pruebas, OK.
- Límite de corte: el primer commit (`a059f01`) incluye este documento con L1 y L2 textuales, por eso supera las ~400 líneas; los cortes siguientes quedan acotados a unidades de trabajo.

### L5 — verificación del TP4 y capítulos 1–2 (T3)

- El PDF original se leyó con PyMuPDF a 160 dpi (dos páginas) y se cotejó con `material/texto/tp4 integrals.txt`: 6 ejercicios y 22 incisos (6+6+3+3+2+2). El texto extraído corrompe exponentes, fracciones y el radical, por eso la fuente de verdad es el PDF.
- Ejercicio 4 confirmado: «La velocidad de transmisión de datos (en MB por segundo) de un servidor está modelada por la función v(t) = 4 + 2t para 0 ≤ t ≤ 5, donde t se mide en segundos»; incisos 1 (velocidad en t = 0), 2 (aumenta o disminuye en los primeros 5 s) y 3 (MB entre 0 y 3 s). Sin clave de respuestas.
- Coherencia del hilo conductor: v(0) = 4 MB/s; la tasa crece 2 MB/s por segundo; entre 0 y 3 s se transmiten 21 MB (trapecio de bases 4 y 10 MB/s por 3 s, o integral de 4 + 2t entre 0 y 3). El ejemplo del prompt inicial se conserva porque coincide con la fuente y sus unidades.
- Ejercicio 3: V(t) = 50(1 − e^(−0,3t)) en MB/s. Ejercicio 5: P(t) = 50 + 10 cos((π/4)t) en W durante 8 s, energía en J. Ejercicio 6: r(t) = 200 e^(−0,2t) en kB/s para 0 ≤ t ≤ 10.
- Capítulos 1 y 2 redactados por un worker con superficie acotada a `integrales/index.html`; revisión del diff hecha por el padre: 10 fórmulas MathML, todas con `data-speech`; 5 bloques `<details>` cerrados; una figura informativa con `role="img"`, `aria-labelledby`, `<title>`, `<desc>` y pie visible; ningún atributo de voz ni script nuevo.
- Resultados recalculados por el worker y verificados: 4 MB/s × 3 s = 12 MB; tramos de 1 s dan 18 y 24 MB; tramos de 0,5 s dan 19,5 y 22,5 MB (brecha de 6 a 3 MB); trapecio 21 MB; familia 4t + t² + C con C = 0 da 21 MB a los 3 s y con C = 8 MB marca 29 MB con los mismos 21 MB nuevos.
- Los tres enlaces a diciembre apuntan a los enunciados publicados (`material/texto/ejercicios-diciembre.html` y `material/texto/examen-simulacro.html`), verificados en el sitio con 200 y con las anclas presentes. La prueba de contrato ahora exige que toda ancla tenga un HTML destino verificable.
- Verificación: `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 5 pruebas, OK.

### L6 — capítulos 3–4 (T4)

- Capítulo 3 construye cada regla desde la derivación y hace comprobar derivando: constante, potencias, excepción en 1/x, linealidad, exponenciales, trigonométricas, argumentos lineales con compensación de factores internos y restricciones de dominio. Enlaza con la regla de la cadena de Derivadas (`../derivadas/index.html#cadena`).
- Capítulo 4 pasa de la partición y los rectángulos a las sumas de Riemann, la integral definida, el teorema fundamental y la regla de Barrow, y distingue los tres objetos: integral definida (número), función de acumulación (función del extremo superior) y familia de primitivas.
- Figura `#figura-brecha-rectangulos`: escala declarada `x = 48 + 84t`, `y = 160 − 11·v`; los escalones por defecto (4 a 9 MB/s) y por exceso (5 a 10 MB/s) coinciden con la recta `v(t) = 4 + 2t` en `0 ≤ t ≤ 3`. El pie declara 19,5 MB, 22,5 MB y la franja de 3 MB.
- Verificación del padre: 46 fórmulas MathML, todas con `data-speech` y ninguna `aria-hidden`; 9 bloques `<details>` cerrados; 3 SVG (1 decorativo y 2 informativos con `role="img"` y `aria-labelledby`); ids únicos; un solo `<script>` (el módulo compartido) y ningún atributo `data-reader-*`.
- Primitivas comprobadas derivando: `x³ − x²`, `eˣ + x³/3`, `−1/(2x²)`, `−cos x − sen x`, `2√x`, `x³ − (1/5)cos(5x)`, `−(3/4)cos(4x)`, `e^(6x)/6`, `−e^(−x)`, `x³/3 − cos x`. Acumulación entre 1 y 3 s: 21 − 5 = 16 MB.
- Sin técnicas fuera de alcance (integración por partes, sustitución general, fracciones parciales, integrales impropias).
- Verificación: `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 5 pruebas, OK.

### L7 — capítulos 5–6 (T5)

- Capítulo 5 desarrolla acumulaciones con signo, integral como acumulación neta, área geométrica total, inversión de límites, división en tramos, desplazamiento frente a distancia y análisis dimensional. Retoma el carro sobre el riel de Derivadas (`../derivadas/index.html#practica`): `p(t) = 20 + 6t − t²`, `v(t) = 6 − 2t`; entre 2 y 4 s los aportes son +1 y −1 m (desplazamiento 0 m, distancia 2 m) y entre 0 y 4 s son +9 y −1 m (desplazamiento 8 m, distancia 10 m; con límites invertidos, −8 m).
- Figura `#figura-areas-con-signo`: escala declarada `x = 60 + 120(t − 2)`, `y = 100 − 26·v`; el triángulo positivo es liso y el negativo rayado, con signos, para no depender solo del color.
- Capítulo 6 trabaja el instante desconocido con el TP4: ejercicio 3 (`D(t) = 50t + (500/3)(e^(−0,3t) − 1)`; 203,74 MB a los 7 s, 2833,33 MB a los 60 s, 550 MB a los ≈14,29 s resueltos numéricamente) y ejercicio 6 (`R(t) = 1000(1 − e^(−0,2t))`; ≈550,67 kB en los primeros 4 s, ≈550 671 B con `1 kB = 1000 B`; 130 kB a los ≈0,696 s; a los 10 s el modelo alcanza 864,66 kB y 900 kB queda fuera de alcance).
- Elaboración cuadrática sobre el hilo del ejercicio 4: `4t + t² = 32` da raíces 4 y −8 s; solo 4 s pertenece a `0 ≤ t ≤ 5` y reproduce 16 + 16 MB.
- Ejercicio 5 confirmado en 400 J. Unidades: `1 kB = 1000 B`, `1 KiB = 1024 B`, `1 MB/s = 8 Mbps`.
- Verificación del padre: 5 pruebas de contrato OK; sin atributos de voz, un solo `<script>` (el módulo compartido), ninguna fórmula sin `data-speech`, ningún `<details>` abierto, ids únicos.

### L8 — capítulo 7 y actividad integradora (T6)

- Capítulo 7 entrena el protocolo de seis pasos (magnitudes, qué se pide, herramienta, justificación, resolución, comprobación e interpretación) y agrega un mapa de decisiones, dos actividades de transferencia sin operación indicada y una actividad integradora construida sobre los objetivos reales de EVA2.
- Tabla `#tabla-diciembre` con las siete filas de diciembre, `<caption>`, encabezados y contenedor `.notebook-scroll`: distingue con honestidad qué problemas requieren integrar (combustible, moto, colonia, parte del simulacro de helicóptero y parte de la mesa del cohete) y cuáles no (dron, reactor químico), y señala que el original no explicita la altura inicial del V2.
- EVA2 incorporada como referencia obligatoria con su modelo `v(t) = 100(1 − e^(−0,5t))` en Mbps: `D(t) = 100t + 200e^(−0,5t) − 200` Mbits, `D(2) = 200/e ≈ 73,58` Mbits, incremento ≈ 8,55 Mbps, `v′(0) = 50` Mbps/s y estimación sin integrales de 500 Mbits entre 10 y 15 s. Se mantiene la distinción con el TP4 (`50` y `0,3` en MB/s) y la equivalencia `1 MB/s = 8 Mbps`.
- Verificación del padre: 5 pruebas de contrato OK; ninguna resolución de diciembre filtrada en el cuaderno (barrido de los resultados de los solucionarios); 86 fórmulas MathML todas con `data-speech`; 20 bloques `<details>` cerrados; ids únicos; un solo `<script>` y ningún atributo de voz.
- Los enlaces a diciembre apuntan a los enunciados publicados con anclas verificadas (`#dron`, `#temperatura-de-un-reactor-químico`, `#consumo-total-de-combustible`, `#frenado-de-una-moto`, `#crecimiento-de-una-colonia-bacterial`, `#helicoptero`, `#consignas`).

### L9 — recursos interactivos (T7)

- El worker delegado para T7 falló por cuota después de escribir `integrales/interactivo.mjs` y `tests/integrales-interactivo.test.mjs`, sin alcanzar a cablear el HTML. Se confirmó que no quedaba ningún hijo activo y el padre completó la unidad en línea, sin relanzar ni cambiar de ejecutor.
- `integrales/interactivo.mjs` exporta los cálculos puros (`counterAt`, `counterSlope`, `exactTotal`, `rectangleSums`) y solo toca el DOM cuando existe `document`; se carga como segundo módulo después de `../assets/shared/notebook.mjs`.
- Recurso A `#aproximaciones-con-rectangulos` (capítulo 4): control de cantidad de tramos (1 a 30) sobre `v(t) = 4 + 2t` entre 0 y 3 s, con las escaleras por defecto y por exceso, el valor exacto de 21 MB y la brecha `18/n` MB. Recurso B `#familia-y-condicion-inicial` (capítulo 2): control de `C` (−8 a 8 MB) y de la lectura inicial pedida (0 u 8 MB), con la curva `D(t) = 4t + t² + C`, la tangente en el segundo 2 y el verdict de cumplimiento.
- Ambos son mejoras progresivas: los controles arrancan con `hidden` y el módulo los revela; sin JavaScript quedan la figura estática (con `d` para 3 tramos y para `C = 0`), el pie y el párrafo explicativo. Controles nativos con `<label>`, región viva `role="status"`, sin animaciones ni transiciones, sin CSS nuevo y sin dependencias.
- Escalas declaradas en comentarios dentro de cada SVG: `x = 48 + 84t`, `y = 160 − 11·v` para los rectángulos; `x = 48 + 56t`, `y = 165 − 3·D` para la familia.
- Verificación: `node --test tests/integrales-interactivo.test.mjs` → 4 pruebas, 0 fallas; `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 5 pruebas, OK. La revisión del padre corrigió una igualdad estricta de punto flotante en la prueba (`gap` frente a `18/n`) y pasó a tolerancia.
- Comprobación estructural: 2 scripts de módulo con `src` relativo, ningún atributo de voz, 89 fórmulas MathML con `data-speech`, 20 bloques `<details>` cerrados, 6 SVG (5 informativos con `role="img"` y `aria-labelledby`), ids únicos y etiquetas `for` en los tres controles.
- Pendiente para T8: comprobar en navegador el montaje real de los dos recursos, el teclado, el reflujo a 320 px y el comportamiento sin JavaScript.

### L10 — validación integral (T8)

- Pruebas: `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 6 pruebas, OK (se agregó `test_wide_formulas_are_scrollable`); `node --test tests/integrales-interactivo.test.mjs` → 4 pruebas, 0 fallas.
- Navegador real (Chrome headless con DevTools Protocol, servido por `python -m http.server`): los dos recursos se montan y actualizan sus regiones vivas; el control de tramos responde al teclado (6 → 7 tramos, 19,714 y 22,286 MB con brecha de 2,571 MB); la familia desplaza la curva y el objetivo (`translate(0 -24)` con C = 8 MB) y declara el cumplimiento; el control de tamaño llega a 160 %; el orden de foco arranca en el enlace de salto (`a#contenido.notebook-skip`) y sigue por el inicio de lectura y el índice.
- Reflujo: sin desborde horizontal a 320 px (con el texto al 160 %), 768 px ni 1280 px. La primera pasada detectó desborde a 320 px con 160 %; se corrigió envolviendo cinco fórmulas anchas en contenedores `.notebook-scroll` (dos con `div` dentro de `li` y tres con `span` dentro de `p`) y se fijó la regresión con una prueba.
- Contraste medido sobre el fondo `rgb(32, 32, 32)`: párrafo 8,23; `h1` y `h2` 14,07; etiquetas 8,23; `figcaption` 14,07; estado 8,23; enlaces visibles 6,59. El enlace de salto queda fuera de pantalla hasta recibir foco, donde usa tinta sobre papel (14,07).
- Rutas: las 17 rutas enlazadas responden 200 en el servidor local. El único error de consola es el `favicon.ico` que pide el navegador, que no pertenece al cuaderno.
- Ausencia de voz: 0 elementos `[data-reader-controls]` y 0 atributos `data-reader-*` en el DOM; los dos scripts son módulos con `src` relativo.
- Alcance: `git diff --name-only origin/main...HEAD` solo toca `AGENTS.md`, `docs/infraestructura-editorial.md`, `docs/reproductor-pedagogico.md`, `odd/tasks/integrales.md`, `integrales/index.html`, `integrales/interactivo.mjs`, `tests/test_integrales_notebook.py` y `tests/integrales-interactivo.test.mjs`. Diciembre, Teoría, Derivadas, `assets/shared` y `README.md` quedan intactos.
- La suite completa de Python del repositorio se lanzó en segundo plano; su resultado se registra al cerrar la feature.

### L11 — entregables y cierre de la feature (T9)

- `docs/integrales-informe.md` reúne la vista previa, la matriz de cobertura académica (TP4, siete problemas de diciembre y EVA2, con pendientes y exclusiones), el informe de implementación, el informe de validación y la propuesta de integración posterior verificada punto por punto.
- Vista previa: `python -m http.server 8000` desde la raíz y abrir `/integrales/index.html`; durante la sesión hubo un servidor auxiliar en `http://127.0.0.1:8765/integrales/index.html`.
- Suite del repositorio: `node --test tests/shared-*.test.mjs` → 6 de 6. Python por archivo: 20 archivos en verde y 7 con fallas (`test_diagnostic_html`, `test_math_rendering`, `test_stewart_estetica`, `test_stewart_integracion`, `test_theory_html`, `test_theory_ux`, `test_tp2_html`); las siete se reproducen con idénticos conteos sobre una copia de `origin/main`, por lo que son preexistentes. `test_fluidos_html` cuelga también en la base y se excluyó.
- La propuesta de integración queda documentada y sin ejecutar: fila en la tabla Materias y sección en `README.md`, atajo propio en `derivadas/index.html` (que hoy no tiene `chapter-shortcuts`, y tocarlo requiere autorización expresa), enlaces desde `evaluaciones/diciembre/README.md` (coordinar con el trabajo paralelo), desde las fichas 04 y 05 y desde `planificacion/secuencia.md`. `material/catalogo.json` ya registra TP4 y EVA2 con huella y páginas, así que no hay fuente nueva que registrar. La prueba `test_integration_into_existing_pages_is_deferred` deberá retirarse o invertirse cuando la integración se autorice.
- No se fusionó nada a `main` ni se publicó. La rama `feat/integrales` queda lista para el punto de control.

### L12 — revisión nativa del corte de instrucciones

- El candidato de la rama completa (200 KB de evidencia y un contexto de pedido de 76 KB) excedió el presupuesto de contexto del proveedor: `lens_context_budget_exceeded`, sin autoridad creada. El proveedor indicó revisar cortes más chicos, así que se revisó solo el corte de instrucciones (`a059f01`, base `87433d5`) sin archivo de contexto de pedido.
- Resultado: **aprobado y acreditado** (`review-3ed36d80215ce6c7`, lente `readability`, autoridad quemada, linaje cerrado). Dos hallazgos no bloqueantes, sin corrección abierta.
- R2-001 (advertencia, `docs/infraestructura-editorial.md:9`): la lista de lo que no se carga en un cuaderno sin voz omitía `reader-player.mjs`, que monta el reproductor si encuentra la raíz de lectura y `.notebook-tools`. Corregido en este corte: la lista nombra `reader-player.mjs`, `player.mjs`, `player.css`, `reader-dock.mjs` y `reader-dock.css`.
- R2-002 (sugerencia, `odd/tasks/integrales.md:24`): T1 figuraba como pendiente en la foto revisada. Ya estaba corregido en el corte siguiente; no requiere cambios.
- La revisión nativa de los capítulos del cuaderno queda como candidatos propios si se autoriza revisarlos por separado: el cuaderno es material nuevo con pruebas propias, sin contrato previo de otros materiales.
- Verificación del padre: 6 pruebas de Python y 4 de Node en verde después del arreglo.

### L13 — ancho de la tabla de correspondencias

- Reporte del humano: el cuerpo central queda angosto y la primera columna de la tabla de diciembre se parte palabra por palabra.
- Diagnóstico: el ancho de lectura es la medida compartida (`--measure: 70ch` en `assets/shared/design-tokens.css`, aplicada por `.notebook-main` y `.notebook-reading` en `assets/shared/notebook.css:58,61`), y `AGENTS.md:6` pide conservarla. El problema no era la prosa sino la tabla: `.notebook-reading table` usa `inline-size: 100%` con distribución automática, así que la primera columna se colapsaba a su ancho mínimo y las etiquetas largas se partían.
- Corrección sin tocar la medida compartida: la tabla de diciembre pasa a dos columnas (problema · qué pide y dónde repasarlo), con `colgroup` y una hoja local `integrales/cuaderno.css` que fija `table-layout: fixed`, `min-inline-size: 32rem` y 11 rem para la primera columna. En pantallas angostas el contenedor `.notebook-scroll` la desplaza, como indica la guía editorial.
- Medición en navegador: a 1280 px la tabla mide 604 px con columnas de 176 y 428 px y sin desplazamiento; a 768 px, igual; a 320 px la tabla mide 512 px dentro de un contenedor de 273 px que desplaza, y la página no desborda (305/305). Sin atributos de voz.
- La prosa conserva la medida editorial: no se modificó `--measure` ni ningún archivo compartido.
- Verificación: 6 pruebas de Python y 4 de Node en verde; la prueba de contrato ahora admite `cuaderno.css` como hoja local después de las tres compartidas.

### L14 — color del desplegable

- Pedido del humano: que la flecha de los desplegables destaque, con la página de diciembre como referencia.
- La referencia no define color propio: usa el componente compartido `summary.notebook-disclosure-accent` (`assets/shared/notebook.css:72-76`, turquesa `#86DBC6` para el texto y, vía `::marker`, para el triángulo).
- Solución: se agregó esa clase a los 20 `<summary>` del cuaderno. No se agregó color nuevo ni se tocó CSS compartido.
- Medición en navegador: color computado `rgb(134, 219, 198)`, contraste 10,06:1 sobre `rgb(32, 32, 32)`, 20 de 20 desplegables marcados.
- La prueba de contrato ahora exige que todos los `<summary>` usen la clase compartida.

### L15 — integración autorizada (vista previa aprobada)

- El humano aprobó la vista previa y pidió completar las tareas pendientes antes de pasar a producción.
- Navegación entrante ejecutada: fila y párrafo de continuidad en `README.md`; enlace desde `evaluaciones/diciembre/README.md` (el otro worktree estaba limpio: no había trabajo paralelo sin commitear); desde `conocimiento/04-integrales.md` y `05-integracion.md`; desde los encuentros 10, 11 y 12 de `planificacion/secuencia.md`; y cierre «siguiente cuaderno» al final de `derivadas/index.html`.
- La prueba `test_integration_into_existing_pages_is_deferred` se reemplazó por `test_inbound_notebook_routes`, que exige y resuelve los siete enlaces entrantes (Markdown o HTML según el archivo).
- Verificación: 6 pruebas de Integrales, 5 de Derivadas, 4 de Node del módulo interactivo y 6 compartidas, todas en verde. En navegador, ambas páginas cargan sin errores de consola, sin desborde a 1280 px y con los enlaces nuevos resolviendo.
- Producción (fusión a `main` y publicación en GitHub Pages) queda pendiente de una autorización explícita y separada.

### L16 — publicación en producción

- Autorización explícita del humano: vista previa aprobada y opción «PR + fusión a main + publicar».
- Guardia de entrega: la evaluación nativa del rango `origin/main..HEAD` dio riesgo medio, `reviewDue: false` (bajo presupuesto).
- PR #81 desde `feat/integrales` hacia `main`, estado `CLEAN` y fusionado con merge commit `d2293d5`; `main` local actualizado por avance rápido.
- GitHub Pages construyó `d2293d5`: consulta de `pages/builds/latest` en estado `built`, sin error.
- Verificación en producción: `integrales/index.html`, `integrales/cuaderno.css` e `integrales/interactivo.mjs` responden 200; el HTML publicado es idéntico al blob del repositorio (sha256 `381b6e0c99eb3c05`), la diferencia con el archivo local era solo el CRLF del checkout de Windows. Cero atributos `data-reader-*` y cero referencias a `player.css` o `reader-dock` en el HTML publicado.
- Enlaces entrantes publicados: portada 2, `derivadas/index.html` 1, `evaluaciones/diciembre/README.md` 1, `planificacion/secuencia.md` 3.
- La rama remota `feat/integrales` se conserva, como en las entregas anteriores.
