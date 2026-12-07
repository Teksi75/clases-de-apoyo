---
published: false
---
# Solucionario · Mesa de diciembre: lanzamiento de un cohete

[Guía para empezar](README.md) · [Enunciado, especificaciones y foto del gráfico](../../material/texto/mesa-diciembre-cohete.md).

$t$ es el tiempo desde el lanzamiento, medido en segundos (s); $v(t)$ es la velocidad vertical en ese instante, medida en metros por segundo (m/s). El modelo solo vale para $0 \le t \le 9$. La recta del gráfico ayuda a ver cómo cambia la velocidad; para calcular usamos los datos exactos de las especificaciones, no valores estimados a ojo.

Los recuadros de cita conservan las consignas y los puntajes del examen. Las ayudas y las aclaraciones docentes pertenecen al solucionario; el gráfico, las especificaciones y los criterios de corrección se pueden consultar en el enunciado.

**Intento autónomo.** Probá resolver cada inciso antes de abrir la pista y la orientación. Si abrís la resolución, podés intentar la comprobación antes de desplegarla. Los enlaces de teoría abren en la misma pestaña; usá **Atrás del navegador** para volver al inciso.

## 1. Velocidad en función del tiempo

> **[1 punto]** Determinar la expresión de la velocidad en función del tiempo $v(t)$. Explicar paso a paso cómo se obtiene.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · velocidad en función del tiempo</summary>

¿Qué rasgos de la recta te dicen cómo arranca el cohete y cómo cambia su velocidad?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · velocidad en función del tiempo</summary>

**Datos y objetivo.** La velocidad sigue una recta: es nula al lanzamiento y vale $24\,\mathrm{m/s}$ a los $2\,\mathrm{s}$. Buscamos la función $v(t)$, que da la velocidad en m/s para cada tiempo en segundos del intervalo del modelo.

**Herramienta.** Usá el valor inicial y el cociente entre el cambio de velocidad y el tiempo transcurrido: dos puntos de la recta fijan la pendiente, que es constante. En [Medir un cambio promedio](../../derivadas/index.html#cambio-medio) se divide un cambio de posición por tiempo; acá dividimos un cambio de velocidad por tiempo.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · velocidad en función del tiempo</summary>

1. $v_0$ es la velocidad inicial: $v(0) = k \cdot 0 + v_0 = v_0$. Como el cohete arranca en reposo, $v_0 = 0\,\mathrm{m/s}$.
2. $k$ es la pendiente: indica cuánto aumenta la velocidad por cada segundo. Con el dato $v(2) = 24\,\mathrm{m/s}$, dividimos el cambio de velocidad por el tiempo transcurrido: $k = \frac{24\,\mathrm{m/s} - 0\,\mathrm{m/s}}{2\,\mathrm{s} - 0\,\mathrm{s}} = 12\,\mathrm{m/s^2}$.
3. Entonces **$v(t) = 12t$**, con $t$ en segundos y el resultado en m/s, para $0 \le t \le 9$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · velocidad en función del tiempo</summary>

**Interpretación.** En un gráfico de velocidad contra tiempo, la ordenada da la velocidad y la pendiente da la aceleración. La recta impresa no amplía el intervalo de validez del modelo.

**Comprobación.** La expresión da $v(0) = 0\,\mathrm{m/s}$ y $v(2) = 24\,\mathrm{m/s}$, los dos datos exactos del enunciado.

</details>

</details>

## 2. Altura y aumento entre las mediciones

> **[2 puntos]** Encontrar la función que representa la altura del cohete en función del tiempo, sabiendo que inicialmente está a 0 metros. Un inspector mide la altura a los 5 segundos y, luego, 3 segundos después. ¿Cuánto aumentó la altura entre las mediciones? Explicar cómo se calcula en forma exacta.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · altura y aumento entre las mediciones</summary>

¿Cómo se relaciona la altura ganada durante un tramo con la velocidad a lo largo de ese tramo?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · altura y aumento entre las mediciones</summary>

**Datos y objetivo.** Conocemos la velocidad del inciso 1, la altura inicial de $0\,\mathrm{m}$ y los tiempos de medición: a los $5\,\mathrm{s}$ y $3\,\mathrm{s}$ después. Buscamos la altura $h(t)$ y el aumento entre las mediciones, ambos en metros.

**Herramienta.** Integrá la velocidad para acumular el cambio de altura; derivar la altura, en cambio, devuelve la velocidad. Sumá la acumulación a la altura inicial y compará las alturas en ambos instantes. También podés usar el área bajo la recta de velocidad en el intervalo que corresponda: segundos por m/s da metros. Repasá [De una tasa a una cantidad](../../integrales/index.html#tasa-a-cantidad) y [Reconstruir una función](../../integrales/index.html#reconstruir).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · altura y aumento entre las mediciones</summary>

1. Llamemos $h(t)$ a la altura en metros. Entre $0$ y $t$, la recta forma un triángulo con el eje horizontal: su base es $t$ segundos y su altura en el gráfico es $v(t) = 12t$ m/s (no es la altura del cohete). El área es $\frac{t \cdot 12t}{2} = 6t^2$ metros. Como $h(0) = 0\,\mathrm{m}$, resulta **$h(t) = 6t^2$**, para $0 \le t \le 9$.
2. La integral definida escribe matemáticamente esa misma acumulación: $h(t) - h(0) = \int_0^t v(u)\,\mathrm{d}u$. Acá $u$ nombra el tiempo que va de $0$ a $t$ dentro de la integral. Integramos $12u$ usando $6u^2$, cuya derivada respecto de $u$ es $12u$, y restamos los valores en los extremos: $6t^2 - 6 \cdot 0^2 = 6t^2$ metros.
3. La segunda medición se hace en $5\,\mathrm{s} + 3\,\mathrm{s} = 8\,\mathrm{s}$. Las alturas son $h(5) = 6 \cdot 5^2 = 150\,\mathrm{m}$ y $h(8) = 6 \cdot 8^2 = 384\,\mathrm{m}$. El aumento exacto es **$384\,\mathrm{m} - 150\,\mathrm{m} = 234\,\mathrm{m}$**. Equivale a restar las dos áreas triangulares acumuladas y quedarse solo con el área entre los segundos 5 y 8.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · altura y aumento entre las mediciones</summary>

**Interpretación.** El aumento de altura es un desplazamiento vertical, no una velocidad. En este tramo coincide con la distancia recorrida porque el cohete no desciende.

**Comprobación.** Entre esas mediciones queda un trapecio bajo la recta, con velocidades de $60\,\mathrm{m/s}$ y $96\,\mathrm{m/s}$ en los extremos. Su área es $\frac{60\,\mathrm{m/s} + 96\,\mathrm{m/s}}{2} \cdot 3\,\mathrm{s} = 234\,\mathrm{m}$.

</details>

</details>

## 3. Mensaje de estado

> **[1,5 puntos]** ¿Cuándo se recibirá el mensaje de estado desde el cohete? Explicar cómo se plantea el problema.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · mensaje de estado</summary>

¿Qué magnitud dispara el envío y qué magnitud pide la pregunta?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · mensaje de estado</summary>

**Datos y objetivo.** Las especificaciones dan la altura de emisión, $100\,\mathrm{m}$, y el inciso 2 da $h(t)$. Buscamos el tiempo de recepción en segundos desde el lanzamiento.

**Herramienta.** Buscá una preimagen de la altura de emisión: conocés la salida de $h(t)$, en metros, y necesitás la entrada, en segundos. Conservá solo tiempos del dominio del modelo. Repasá [Evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces) y [Dominio, codominio e imagen](../../teoria/index.html#funciones-dominio-codominio-e-imagen).

**Aclaración docente.** El enunciado no da el retardo de transmisión. El tiempo de recepción coincide con el de emisión solo si se desprecia ese retardo.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · mensaje de estado</summary>

1. Con $t$ en segundos, $h(t) = 100\,\mathrm{m}$ se traduce en $6t^2 = 100$. Al dividir por 6 obtenemos $t^2 = \frac{50}{3}$.
2. Tomamos la raíz cuadrada no negativa ($\sqrt{\;}$), porque un tiempo negativo queda fuera del modelo. El mensaje se **envía a los $\sqrt{\frac{50}{3}}\,\mathrm{s} \approx 4{,}08\,\mathrm{s}$** del lanzamiento.
3. **Aclaración docente.** Si se desprecia el retardo de transmisión, el mensaje se recibe en ese mismo instante. Sin ese supuesto, el modelo solo permite determinar el momento de envío.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · mensaje de estado</summary>

**Interpretación.** El resultado exacto ubica el envío. Los 4,08 s son un redondeo y solo aproximan el tiempo de recepción cuando se desprecia el retardo.

**Comprobación.** Al sustituir el valor exacto en la altura, $6 \cdot \left(\sqrt{\frac{50}{3}}\right)^2 = 100\,\mathrm{m}$. Además, el resultado queda entre los 4 y los 5 segundos, cuando las alturas son $96\,\mathrm{m}$ y $150\,\mathrm{m}$, respectivamente.

</details>

</details>

## 4. Cierre de las ventanas herméticas

> **[1 punto]** El controlador A dice que las ventanas herméticas se cerraron a los 4 segundos y el controlador B dice que se cerraron a los 3 segundos. El controlador equivocado será despedido. Determinar quién se equivoca y quién tiene razón. ¿Cuál será despedido?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · cierre de las ventanas herméticas</summary>

¿Las afirmaciones de los controladores hablan de la misma magnitud que dispara el cierre?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · cierre de las ventanas herméticas</summary>

**Datos y objetivo.** Según las especificaciones, el cierre ocurre a $54\,\mathrm{m}$. Conocemos $h(t)$ y los tiempos que proponen A y B. Buscamos el instante de cierre, en segundos, para decidir quién tiene razón.

**Herramienta.** Buscá la preimagen de la altura de cierre y compará ese tiempo con los dos candidatos. También podés evaluar $h(t)$ en los tiempos propuestos para ver cuál alcanza la altura requerida. Repasá la diferencia en [Evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · cierre de las ventanas herméticas</summary>

1. Con $t$ en segundos, $h(t) = 54\,\mathrm{m}$ da $6t^2 = 54$, así que $t^2 = 9$ y el único tiempo válido es $t = 3\,\mathrm{s}$.
2. **B tiene razón. A se equivoca y será despedido.**

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · cierre de las ventanas herméticas</summary>

**Interpretación.** La afirmación del controlador se contrasta con el instante en que se alcanza la altura de cierre, no con la velocidad que lleva el cohete en ese momento.

**Comprobación.** A los $3\,\mathrm{s}$, $h(3) = 54\,\mathrm{m}$; a los $4\,\mathrm{s}$, $h(4) = 96\,\mathrm{m}$, así que para entonces el cohete ya había alcanzado la altura de cierre.

</details>

</details>

## 5. Cinta que registra el aviso V1

> **[1 punto]** La grabadora registra los primeros 7 segundos en la cinta primaria y el resto en la secundaria. ¿En qué cinta se grabó el aviso de no retorno V1? Explicar paso a paso cómo se obtiene esa información.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · cinta que registra el aviso V1</summary>

¿Alcanzar el umbral y superarlo significan lo mismo para el aviso?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · cinta que registra el aviso V1</summary>

**Datos y objetivo.** Conocemos $v(t)$, el umbral de $80\,\mathrm{m/s}$ y el cambio de cinta a los $7\,\mathrm{s}$. Buscamos el tiempo de cruce del umbral, en segundos, y qué cinta registra el inicio del aviso.

**Herramienta.** Usá una ecuación para ubicar la frontera donde la velocidad iguala el umbral y una desigualdad estricta para identificar cuándo lo supera. Compará ese cruce con el cambio de cinta. En [Evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces), la salida conocida es acá la velocidad, no la altura.

**Aclaración docente.** El enunciado no especifica cuánto dura el aviso: podemos determinar en qué cinta empieza, no si queda grabado entero en una sola.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · cinta que registra el aviso V1</summary>

1. Con $t$ en segundos, $12t = 80$ da $t = \frac{20}{3}\,\mathrm{s} = 6\frac{2}{3}\,\mathrm{s}$. En ese instante la velocidad es **exactamente** $80\,\mathrm{m/s}$: todavía no los supera.
2. La desigualdad $12t > 80$ da $t > \frac{20}{3}\,\mathrm{s}$ dentro del intervalo del modelo. En un modelo continuo no hay un primer instante estrictamente mayor que $\frac{20}{3}\,\mathrm{s}$: la velocidad ya es mayor que $80\,\mathrm{m/s}$ inmediatamente después del cruce.
3. Como $\frac{20}{3}\,\mathrm{s} < 7\,\mathrm{s}$, el cohete pasa a estar por encima del umbral antes del cambio de cinta. El margen entre el cruce y el cambio es $7\,\mathrm{s} - \frac{20}{3}\,\mathrm{s} = \frac{1}{3}\,\mathrm{s}$. El **inicio del aviso** queda en **la cinta primaria**.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · cinta que registra el aviso V1</summary>

**Interpretación.** El cruce marca la frontera: en la igualdad aún no se emite el aviso. **Aclaración docente.** Si el aviso se mantuviera mientras la velocidad supera el umbral, también quedaría grabado en la cinta secundaria. La consigna no fija su duración.

**Comprobación.** A los $6{,}75\,\mathrm{s}$, cuando aún graba la primaria, $v(6{,}75) = 81\,\mathrm{m/s} > 80\,\mathrm{m/s}$.

</details>

</details>

## 6. Comparación del consumo de combustible

> **[1,5 puntos]** ¿En qué intervalo gasta más combustible el cohete: entre 2 y 4 segundos o entre 6 y 8 segundos? Justificar matemáticamente.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · comparación del consumo de combustible</summary>

¿Dos tramos que duran lo mismo tienen por qué consumir la misma cantidad de combustible?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · comparación del consumo de combustible</summary>

**Datos y objetivo.** El consumo es de $75\,\mathrm{L/m}$ y conocemos las alturas a partir del inciso 2. Buscamos los litros gastados de $2$ a $4\,\mathrm{s}$ y de $6$ a $8\,\mathrm{s}$ para comparar los intervalos.

**Herramienta.** Restá alturas para obtener el desplazamiento. Como la velocidad no es negativa en el dominio, el cohete no baja y ese desplazamiento coincide con la distancia recorrida, en metros. Multiplicá esa distancia por el consumo por metro, no por la duración del tramo. Repasá [Interpretar acumulaciones y signos](../../integrales/index.html#signos).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · comparación del consumo de combustible</summary>

1. Entre $2\,\mathrm{s}$ y $4\,\mathrm{s}$: $h(4) - h(2) = 96\,\mathrm{m} - 24\,\mathrm{m} = 72\,\mathrm{m}$. Consume $72\,\mathrm{m} \cdot 75\,\mathrm{L/m} = 5\,400\,\mathrm{L}$.
2. Entre $6\,\mathrm{s}$ y $8\,\mathrm{s}$: $h(8) - h(6) = 384\,\mathrm{m} - 216\,\mathrm{m} = 168\,\mathrm{m}$. Consume $168\,\mathrm{m} \cdot 75\,\mathrm{L/m} = 12\,600\,\mathrm{L}$.
3. Gasta más **entre los 6 y los 8 segundos**, con una diferencia de $12\,600\,\mathrm{L} - 5\,400\,\mathrm{L} = 7\,200\,\mathrm{L}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · comparación del consumo de combustible</summary>

**Interpretación.** Una duración igual no implica una distancia igual. El consumo depende de la distancia recorrida, no del desplazamiento neto en general: acá coinciden porque no hay descenso.

**Comprobación.** Los intervalos duran lo mismo, pero como la velocidad crece, el área bajo la recta (los metros recorridos) es mayor en el segundo intervalo.

</details>

</details>

## 7. Costo del lanzamiento

> **[2 puntos]** ¿Cuál fue el costo del lanzamiento? Explicar el análisis. Incluir el costo del combustible durante los primeros 9 segundos del lanzamiento.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · costo del lanzamiento</summary>

¿Qué parte del costo corresponde al modelo y qué parte depende del recorrido?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · costo del lanzamiento</summary>

**Datos y objetivo.** Conocemos $v(t)$, $h(t)$, los precios y las aceleraciones de los tres modelos, el consumo de $75\,\mathrm{L/m}$ y el precio de $1\,780$ pesos por litro. Buscamos el costo del modelo más el del combustible de los primeros $9\,\mathrm{s}$, en pesos.

**Herramienta.** Derivá la velocidad para obtener la aceleración en m/s² e identificar el modelo. Calculá la distancia recorrida en el tramo para convertir metros en litros y luego litros en pesos. Ese recorrido coincide con el desplazamiento porque no hay descenso. Repasá [Interpretar tasas y signos](../../derivadas/index.html#interpretar) y [Interpretar acumulaciones y signos](../../integrales/index.html#signos).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · costo del lanzamiento</summary>

1. La aceleración mide el cambio de velocidad por segundo. Es la derivada $v'(t)$ de la velocidad respecto del tiempo. Como $v(t) = 12t$, obtenemos $a(t) = v'(t) = 12\,\mathrm{m/s^2}$, una aceleración constante. De las tres aceleraciones de referencia (10, 12 y 14 m/s²), coincide con la del **modelo intermedio**, que cuesta **70.000.000 de pesos sin combustible**.
2. De $0\,\mathrm{s}$ a $9\,\mathrm{s}$, el cohete recorre $h(9) - h(0) = 6 \cdot 9^2\,\mathrm{m} - 0\,\mathrm{m} = 486\,\mathrm{m}$. Consume $486\,\mathrm{m} \cdot 75\,\mathrm{L/m} = 36\,450\,\mathrm{L}$.
3. A $1\,780\,\text{pesos}/\mathrm{L}$, esos litros cuestan $36\,450\,\mathrm{L} \cdot 1\,780\,\text{pesos}/\mathrm{L} = 64\,881\,000\,\text{pesos}$.
4. El total, contando el modelo y el combustible de los primeros 9 segundos, es **$70\,000\,000 + 64\,881\,000 = 134\,881\,000\,\text{pesos}$**.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · costo del lanzamiento</summary>

**Interpretación.** El total incluye un importe fijo por el modelo y un importe variable por el recorrido. No estima combustible más allá de los primeros 9 segundos.

**Comprobación.** Cada metro recorrido cuesta $75\,\mathrm{L/m} \cdot 1\,780\,\text{pesos}/\mathrm{L} = 133\,500\,\text{pesos}/\mathrm{m}$ en combustible. Multiplicar esa tarifa por $486\,\mathrm{m}$ vuelve a dar $64\,881\,000\,\text{pesos}$.

</details>

</details>
