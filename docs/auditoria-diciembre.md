# Diciembre: auditoría de 34 incisos y alcance del piloto

**Decisión:** probar la ayuda progresiva solo en los cuatro incisos del dron. Los resultados numéricos de los 34 incisos se sostienen con los datos o con los supuestos indicados abajo. Hay datos que la fuente no fija, una ambigüedad en la consigna de consumo instantáneo y oportunidades para que el estudiante elija la estrategia antes de verla. No hace falta reescribir el simulacro ni la mesa.

## Qué se cotejó

- 17 incisos de [Ejercicios adicionales](../evaluaciones/diciembre/ejercicios.html), contra el [PDF original](../material/pdf/ejercicios-diciembre.pdf) y su [transcripción](../material/texto/ejercicios-diciembre.html).
- 10 incisos del [simulacro](../evaluaciones/diciembre/simulacro.html), contra el [enunciado limpio disponible](../material/texto/examen-simulacro.html). El Word original se menciona en la transcripción, pero no está en el repositorio: su redacción y el puntaje completo no se pudieron cotejar.
- 7 incisos de la [mesa](../evaluaciones/diciembre/cohete.html), contra la [foto original](../material/vistas/mesa-diciembre-cohete.jpeg) y su [transcripción](../material/texto/mesa-diciembre-cohete.html). Se cotejaron consignas, datos, gráfico, puntajes por inciso y los tres criterios de la hoja. La transcripción sintetiza frases; no es una copia literal. Los puntajes suman 10; la hoja no distribuye puntos entre los tres criterios. No se agregan ponderaciones.
- [Índice de práctica](../evaluaciones/analisis-matematico/index.html), [guía de diciembre](../evaluaciones/diciembre/README.md) y los dos cuadernos teóricos, en el repositorio y en Pages. La base `10c503d` ya incorpora el PR #79, que retiró el lector de voz de Derivadas antes del piloto. Ese retiro fue deliberado y el lector de voz no se implementará en esta sección. Ese cuaderno no se modifica. Tampoco se verificaron especificaciones reales de DJI ni se pretende validar experimentalmente ninguno de los modelos.

## Hallazgos por inciso

**✓** Correcto con el modelo. **Mejora** Oportunidad pedagógica, no un error de cálculo. **Dependencia** Dato, fuente o supuesto necesario. **Error** Problema efectivo de redacción o interpretación. **Opcional** Recurso no imprescindible.

### Ejercicios adicionales · 17

| Inciso | Resultado o control | Hallazgo |
| --- | --- | --- |
| 1.1 · Modo sport | 5 m/s en el despegue; no supera 5 m/s. | Mejora: distinguir el límite por derecha en el despegue (t = 0) de la derivada bilateral que la teoría construye en un punto interior (segundo 1). Las medias mayores que 5 no contradicen la respuesta. |
| 1.2 · Gráfico | Tangente en (0, 0): y = 5t; su pendiente es 5 m/s. | ✓ SVG: 0–2,5 s y 0–25 m, recta discontinua y parábola continua. Mejora: leer la pendiente sobre la recta, no como altura real ni como ángulo en píxeles. |
| 1.3 · Techo | (−5 + √185)/4 s ≈ 2,15 s; la otra raíz es negativa. | Mejora: decidir primero qué dato es la salida; con altura creciente se trata del primer contacto. |
| 1.4 · Vuelo libre | h(5) = 75 m. | Mejora: evaluación directa, condicionada a que siga rigiendo el modelo sin techo; el cuaderno teórico solo usa el tramo inicial. |
| 2.1 · Inicio del reactor | T(0) = 60 °C; T′(0) = 6 °C por unidad de t. | Dependencia: no se especifican segundos ni minutos. Mejora: signo de la tasa, no signo de la temperatura; modelar desde t = 0 implica lectura por derecha. |
| 2.2 · Tasa en t = 4 | 6e⁻¹·² ≈ 1,81 °C por unidad de t, alrededor del 30 % de la inicial. | ✓ Calienta más lentamente; «lenta» es relativa a la tasa inicial. |
| 2.3 · Estabilización | T(t) tiende a 80 °C sin alcanzarlos en tiempo finito: compuesto C. | Mejora: contrastar 80 °C con el límite 0 de T′, que tiene otras unidades. Usar el ejemplo de la CPU de Derivadas, no repetirlo. |
| 3.1 · Dos horas | 5 L; verificación con tasa media de 2,5 L/h. | ✓ La suma integra una tasa variable; exacta para el modelo, estimativa para el auto. Mejora: derivar el término con su coeficiente (0,25t² → 0,5t), no solo la potencia. |
| 3.2 · 120 km | 1,5 h a velocidad constante; consumo de 3,5625 L. | ✓ Verificar km/(km/h) antes de integrar; la salida no es tasa ni combustible restante. |
| 3.3 · Instantáneo | C(t) = 0,5t + 2 L/h ya está dada; el acumulado es 0,25t² + 2t L. | Error de formulación: el encabezado habla de total y el inciso pide una tasa dada. El solucionario ya distingue la lectura literal de la alternativa; conservar esa distinción. |
| 3.4 · Tanque | 10 h; la raíz −18 h no es física. | Dependencia: el modelo aproximado debe seguir siendo válido para ese horizonte. La positividad de la tasa justifica el primer agotamiento. |
| 4.1 · Velocidad de la moto | v(t) = −2t² + 6t + 20 m/s. | Dependencia: expresar t en segundos y a en m/s² como convención coherente. «Frenado» no describe todo el tramo: inicialmente acelera. |
| 4.2 · Detención | 5 s; −2 s fuera del dominio. | ✓ v = 0, no a = 0; v > 0 antes de 5 s. No interpretar el polinomio posterior como continuación garantizada. |
| 4.3 · Distancia | 275/3 m ≈ 91,67 m. | ✓ Integrar v da desplazamiento; aquí coincide con distancia porque v no cambia de signo. Mejora: derivar −(2/3)t³ completo para verificar la primitiva, incluido el coeficiente. |
| 5.1 · Población | N(t) = 1500e⁰·²ᵗ − 1000, N(0) = 500. | ✓ La constante negativa ajusta el modelo, no es una población; no extrapolar al tiempo anterior al experimento. |
| 5.2 · Cinco horas | 1500e − 1000 ≈ 3077,42; unas 3077 bacterias. | ✓ Separar valor continuo del modelo, estimación entera y tasa. No multiplicar la tasa inicial por cinco como si fuera constante. |
| 5.3 · Condición inicial | Selecciona una curva entre las de igual derivada. | Mejora: contrastar población inicial + acumulación y familia de primitivas. Si el dato fuese aceleración y se buscara posición, harían falta dos condiciones independientes. |

### Simulacro · 10

| Inciso | Resultado o control | Hallazgo |
| --- | --- | --- |
| 1 · Altímetro | 75 m a 1 min y a 3 min; no a 2 min. | ✓ Dos instantes, una altura; la simetría permite comprobar. |
| 2 · Alerta | Regreso a los 4 min; otra raíz en t = 0. | Dependencia: se interpreta como alerta de aterrizaje, no como señal de estar en el suelo antes de despegar. |
| 3 · Velocidades | 50 m/min a 60 s; 25 m/min a 90 s. | ✓ Convertir las entradas a minutos antes de derivar/evaluar. |
| 4 · Instante del máximo | 2 min. | ✓ Cambio de signo de + a − en el dominio del vuelo. Alternativa existente: vértice; derivada nula no basta. |
| 5 · Altura máxima | 100 m de altura y de subida por partir de 0 m. | ✓ La salida buscada no es el tiempo ni la distancia del vuelo completo. |
| 6 · Altura del V2 | 125t − 25t² + C. | Dependencia: no hay altura inicial; C = 0 es supuesto, no dato oficial. |
| 7 · Consumo al minuto | 525 L el primero, 700 L el V2. | ✓ Sin descenso en el primer minuto; el valor de C se cancela. |
| 8 · Velocidades iniciales | 100 y 125 m/min. | Mejora: otro ejemplo de tasa en un extremo; no repetir su deducción si se enlaza el piloto. |
| 9 · Alturas máximas | V2 sube 156,25 m; primero, 100 m. | Dependencia: solo se concluye que V2 llega más alto si se comparan con igual nivel inicial; sin ese dato se comparan ascensos, no alturas absolutas. |
| 10 · Costos | $2.450.000 y $3.828.125 si vuelven al nivel de partida. | Dependencia: final de vuelo al regresar al nivel inicial. El texto dice «desplazados», pero el combustible depende de distancia; el desplazamiento neto es cero. Opcional: gráfico posición-tiempo con ambos tramos. |

### Mesa de diciembre · 7

| Inciso | Resultado o control | Hallazgo |
| --- | --- | --- |
| 1 · Velocidad | v(t) = 12t en m/s, 0 ≤ t ≤ 9 s. | ✓ Pendiente 12 m/s² a partir de los datos exactos. La recta impresa pasa por el origen y se prolonga un poco hacia la izquierda; no amplía el dominio declarado. |
| 2 · Altura | h(t) = 6t² m; de 5 a 8 s aumenta 234 m. | ✓ Área del trapecio o diferencia de alturas; distinguir altura del gráfico (m/s) de altura del cohete (m). |
| 3 · Aviso | Envío a √(50/3) s ≈ 4,08 s. | Dependencia: la consigna pide recepción, pero no da retardo; coincide con el envío solo si se desprecia. |
| 4 · Ventanas | h(3) = 54 m, h(4) = 96 m: B tiene razón. | ✓ Basta comprobar candidatos y distinguir los segundos de los metros. |
| 5 · V1 | Se supera 80 m/s después de 20/3 s; cinta primaria para el inicio del aviso. | Dependencia: no hay un mínimo del conjunto t > 20/3. No se especifica la duración del aviso: si fuera sostenido mientras v > 80, también quedaría registrado en la secundaria. |
| 6 · Combustible | 5400 L de 2 a 4 s; 12 600 L de 6 a 8 s. | ✓ Duran lo mismo, no recorren lo mismo; el consumo es en L/m. Opcional: gráfico auxiliar de las dos áreas en el solucionario, separado de la foto. |
| 7 · Costo | 134 881 000 pesos con combustible para los primeros 9 s. | ✓ 12 m/s² identifica el modelo intermedio; 486 m implican 36 450 L. No extrapolar más allá de 9 s. |

## Qué reutilizar y qué dejar para después

1. **Prioridad: hacer que se elija una estrategia.** En práctica guiada, mantener la consigna limpia y dejar abiertas a elección la pista, la orientación, la resolución y la comprobación. Antes de calcular, identificar qué se conoce, qué se busca, su unidad y el dominio. Una unidad compatible es necesaria, pero no demuestra que el cálculo sea correcto. En simulacro y mesa, conservar el acceso a la consigna sin ayudas y las aclaraciones en el solucionario separado.
2. **Articular, no repetir.** [Funciones](../teoria/index.html#funciones-evaluar-buscar-preimágenes-y-encontrar-raíces) ya distingue evaluar, buscar entradas y hallar ceros; también cubre dominio y lectura de parábolas. [Límites](../teoria/index.html#limites-límites-laterales-y-lectura-gráfica) cubre lateralidad, lectura gráfica y, en su apartado de asíntotas, comportamiento al infinito. [Derivadas](../derivadas/index.html#cambio-medio) ya construye la tasa a partir de secantes en un punto interior, enseña reglas y [trabaja signos y la CPU](../derivadas/index.html#interpretar). Su [apartado 6](../derivadas/index.html#practica) enlaza a enunciados, propone el carro y cierra con una justificación oral; la guía de diciembre conviene como mapa de magnitudes y recorrido, no como otra introducción a la tasa instantánea. Simplificar esa redundancia y considerar retornos explícitos desde teoría es trabajo posterior. En el piloto, los enlaces abren en la misma pestaña y se vuelve con Atrás.
3. **Conservar explicaciones locales en integrales.** Hay [ficha de conocimiento](../conocimiento/04-integrales.md), [TP4](../material/pdf/tp4%20integrales.pdf) y diagnóstico, pero no se encontró un cuaderno específico de integrales enlazado en el recorrido. Dejar por ahora el área con signo, las unidades, las primitivas y las condiciones iniciales donde hacen falta. Un futuro recurso debe distinguir acumulación neta, distancia con cambios de signo y recuperación de funciones a partir de sus tasas.
4. **Conservar los gráficos que ya cumplen una función.** Derivadas muestra secantes y tangente interior sin el origen; el SVG del piloto pone el foco en el despegue y ambas curvas parten de (0, 0). No precisan interactividad ni otro gráfico. Si hay una fase posterior, priorizar la lectura de las áreas del cohete, la distancia de ida y vuelta del simulacro y la diferencia entre temperatura y tasa del reactor; no intervenir los originales.

## Cómo revisar el piloto

- [Vista previa local](http://127.0.0.1:8765/clases-de-apoyo/evaluaciones/diciembre/ejercicios.html#dron) · [versión publicada](https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/ejercicios.html#dron). En la vista local también se puede entrar por [Práctica y evaluaciones](http://127.0.0.1:8765/clases-de-apoyo/evaluaciones/analisis-matematico/index.html#ejercicios). El servidor escucha solo en este equipo. Para reabrir el HTML sin ese servidor, ejecutá `python -m http.server 8000 --bind 127.0.0.1` desde la raíz y abrí `http://127.0.0.1:8000/evaluaciones/diciembre/ejercicios.html#dron` (esa opción no genera la guía Markdown como lo hace Pages).
- El cambio estudiantil vive en [la fuente del solucionario](../evaluaciones/diciembre/ejercicios.md) y [su HTML generado](../evaluaciones/diciembre/ejercicios.html). Reutiliza `<details>` y `<summary>` nativos, el control de tamaño, Pandoc/MathML y el SVG existente. Las [pruebas](../tests/test_piloto_dron.py) comprueban la estructura pública: consignas, ayudas cerradas, enlaces reales, actividad nueva, comprobación como despliegue propio y ausencia de voz o scripts de ayuda.
- En Chromium: enlace de salto y foco, Tab, Enter y Espacio; estado contraído/expandido en el árbol accesible y ausencia de la respuesta y la figura mientras están cerradas; la comprobación permanece oculta al abrir la resolución y se alcanza con Tab; enlace a la teoría y regreso con Atrás; reflujo a 320 px con 100 % y 160 %, persistencia del tamaño al recargar y restablecimiento. Contraste calculado sobre el fondo: texto 14,07:1, texto secundario 8,23:1 y acento/foco 6,59:1. Se verificaron las escalas y trazos del SVG. Falta una prueba manual con NVDA, VoiceOver u otro lector de pantalla real, en particular la lectura de MathML.
- Pasaron las 13 pruebas focalizadas de diciembre y el control de sincronización de los seis HTML. La ejecución de Python con el comando directo en Windows falló por la codificación por defecto y por la ruta fija `/usr/bin/pandoc` de una prueba preexistente. Pasaron las 150 pruebas de Python al ejecutar con UTF‑8 explícito y resolver esa ruta al Pandoc instalado, sin cambiar las pruebas ni sus aserciones. Pasaron las dos pruebas de Node del control de tamaño. Con Chrome local explícito, la suite amplia de Node tuvo 67 aprobadas y dos fallos del lector de Fluidos (`lector-extractor` y `lector-math`); ambos se reprodujeron en la base `10c503d`, sin cambios del piloto. Pandoc mantiene una advertencia preexistente por la opción `--mathml`. La revisión nativa del PR fue aprobada sin correcciones; sus cuatro observaciones informativas quedaron atendidas.

La vista previa permite revisar qué ayudas aparecen y cuándo. Evaluar si el estudiante ya puede prescindir de ellas requiere observar cómo elige y justifica un planteo nuevo, no medir aperturas ni dar por demostrada la transferencia.
