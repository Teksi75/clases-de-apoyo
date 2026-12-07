---
published: false
---
# Solucionario · Ejercicios adicionales de diciembre

**Matemática · 5.º año.** [Guía para empezar](README.md) · [Enunciados para practicar sin ver las soluciones](../../material/texto/ejercicios-diciembre.md).

Leé el enunciado e intentá avanzar con la pista antes de mirar la resolución. El símbolo $=$ indica igualdad exacta; $\approx$ indica que redondeamos o que damos una estimación. En las cuentas, la coma separa los decimales.

## 1. Dron

> Un dron despega verticalmente. Su posición está modelada por $h(t) = 2t^2 + 5t$, con $t \ge 0$. El tiempo $t$ se mide en segundos y la altura $h$, en metros.

**Intento autónomo.** Leé cada consigna e intentá resolverla antes de abrir las ayudas. Si te trabás, abrí primero la pista conceptual y después la orientación del planteo. Si estás usando la página como solucionario, podés abrir directamente la resolución completa y, dentro de ella, la interpretación y comprobación.

Los enlaces de las ayudas abren la teoría en esta misma pestaña. Usá **Atrás del navegador** para volver al inciso y retomar la misma ayuda; si se cerró, volvé a abrirla.

### 1.1. Modo sport

> El fabricante DJI informa que, si se lo despega a una velocidad superior a 5 m/s, el dron ingresa en el modo sport. Determinar si despegó con ese modo activado.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · modo sport</summary>

¿Qué se compara con el umbral: la altura al despegar, la rapidez con que cambia justo en ese instante o el cambio promedio durante un tramo?

</details>
<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · modo sport</summary>

Armá el **cociente de cambios**: dividí el cambio de altura entre el despegue y un instante posterior por el tiempo transcurrido. Eso da una velocidad media; usá su **límite por la derecha** para pasar de un intervalo a la velocidad justo al despegar. Solo podés acercar el segundo instante al despegue desde tiempos posteriores. Compará el límite, no las medias, con el umbral.

Para repasar: [Medir un cambio promedio](../../derivadas/index.html#cambio-medio) llama $s(t)$ a la misma altura que acá escribimos $h(t)$, pero estudia un tramo acotado. En [Del promedio al instante](../../derivadas/index.html#cambio-instantaneo), la letra $h$ designa el desplazamiento temporal; en este ejercicio escribimos $\Delta t$ para ese incremento y reservamos $h(t)$ para la altura.

</details>
<details>
<summary class="notebook-disclosure-accent">Resolución completa · modo sport</summary>

1. La altura inicial es $h(0) = 0\,\mathrm{m}$. Para un intervalo de $\Delta t > 0$ segundos a partir del despegue, la **velocidad media** (en metros por segundo) es:

   $$
   \frac{h(\Delta t) - h(0)}{\Delta t}
   $$

   Al sustituir las alturas, queda:

   $$
   \frac{2(\Delta t)^2 + 5\Delta t}{\Delta t}
   $$

   Sacamos $\Delta t$ como factor común en el numerador y lo cancelamos con el denominador. Queda $2\Delta t + 5$.

2. Tomamos el límite de esa velocidad media:

   $$
   \lim_{\Delta t\to 0^+}(2\Delta t + 5) = 5.
   $$

   La escritura $\Delta t\to 0^+$ se lee «delta te tiende a cero por la derecha»: el incremento se acerca a cero con valores positivos, porque el dominio físico es $t \ge 0$. No dividimos por cero: simplificamos con $\Delta t > 0$ y recién después tomamos el límite. El resultado, en $\mathrm{m/s}$, da la velocidad inicial. Si escribimos $h'(0)$ para el modelo físico, se refiere a esta **derivada por la derecha**. Si extendemos el polinomio a todos los tiempos reales, su derivada ordinaria en $0$ también da $5\,\mathrm{m/s}$, pero la extensión admite incrementos negativos que no son tiempos de vuelo.

3. **No se activó el modo sport.** La velocidad inicial es exactamente $5\,\mathrm{m/s}$. «Superior a 5» significa estrictamente mayor que 5, y la igualdad no cumple la condición.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · modo sport</summary>

**Comprobación.** En los primeros $0{,}1\,\mathrm{s}$, la velocidad media es $5{,}2\,\mathrm{m/s}$; en los primeros $0{,}01\,\mathrm{s}$, es $5{,}02\,\mathrm{m/s}$. Esas medias se acercan a 5 desde arriba, pero ninguna es la velocidad justo al despegar.

</details>

</details>

### 1.2. Interpretación gráfica {#gráfico-y-tangente}

> Graficar $h(t)$ e indicar en el gráfico qué significado geométrico tiene lo calculado en el punto anterior.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · interpretación gráfica</summary>

¿Lo calculado en 1.1 describe una altura en el gráfico o una inclinación? ¿En qué punto del gráfico debería verse?

</details>
<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · interpretación gráfica</summary>

Usá un **gráfico de la función y su recta tangente**. Marcá los ejes con sus unidades y ubicá puntos de la curva evaluando $h(t)$ en tiempos permitidos, incluido el despegue. El cociente entre cambio de altura y cambio de tiempo es también la pendiente de la secante que une dos puntos de la curva. Su límite da la pendiente de la recta tangente, así que el punto de despegue y esa pendiente alcanzan para trazarla.

[Del promedio al instante](../../derivadas/index.html#cambio-instantaneo) muestra secantes que se acercan a un punto interior desde ambos lados. En el despegue, en cambio, solo hay puntos de la curva física hacia la derecha. [Interpretar tasas y signos](../../derivadas/index.html#interpretar) ayuda a leer la inclinación sin confundirla con el valor de la altura.

</details>
<details>
<summary class="notebook-disclosure-accent">Resolución completa · interpretación gráfica</summary>

1. En el eje horizontal va el tiempo $t$, en segundos; en el vertical, la altura $h(t)$, en metros. La función es cuadrática, así que la curva es una **parábola**. Para dibujar el tramo inicial del dominio $t \ge 0$, marcá, por ejemplo, $(0; 0)$, $(0{,}5; 3)$, $(1; 7)$ y $(2; 18)$.
2. En el origen, la secante que llega al punto $(\Delta t; h(\Delta t))$ tiene pendiente $2\Delta t + 5$ en metros por segundo. Cuando $\Delta t$ se acerca a cero por la derecha, esa pendiente tiende exactamente a $5\,\mathrm{m/s}$. A diferencia del punto interior de la teoría, el origen es un extremo del dominio físico: ahí la tangente se obtiene con secantes de un solo lado.
3. La **recta tangente** pasa por $(0; 0)$ y su pendiente es $5\,\mathrm{m/s}$. Su ecuación es $y = 5t$, donde $y$ es la altura sobre el eje vertical. El número obtenido en 1.1 mide esa inclinación, no la altura del punto.

<figure>
<img src="dron-altura-tangente.svg" alt="Gráfico de altura en función del tiempo: la parábola continua y la tangente discontinua parten juntas del origen y luego la parábola queda por encima.">
<figcaption>Altura del dron y recta tangente en el despegue.</figcaption>
</figure>

Ambas coinciden exactamente en el origen. A $0{,}5\,\mathrm{s}$, la parábola está a $3\,\mathrm{m}$ y la recta discontinua a $2{,}5\,\mathrm{m}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · interpretación gráfica</summary>

**Comprobación.** Tomá dos puntos de la **recta**, $(0; 0)$ y $(2; 10)$: la altura de la recta aumenta $10\,\mathrm{m}$ en $2\,\mathrm{s}$, así que la pendiente es $5\,\mathrm{m/s}$. En la **parábola**, a los $2\,\mathrm{s}$ la altura es $18\,\mathrm{m}$, no $10\,\mathrm{m}$. La diferencia es $8\,\mathrm{m}$, como predice $h(t) - 5t = 2t^2$ al usar $t = 2$.

</details>

</details>

### 1.3. Llegada al techo

> El techo del lugar tiene una altura de 20 metros. Determinar cuánto tarda el dron en tocarlo.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · llegada al techo</summary>

¿Cuál es el dato conocido y cuál es la incógnita? ¿Qué tiempos podrían representar un contacto con el techo después del despegue?

</details>
<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · llegada al techo</summary>

Buscá una **preimagen**: conocés la salida (la altura) y necesitás encontrar la entrada (el tiempo). Igualá $h(t)$ a la altura del techo y pasá todos los términos a un lado. La ecuación que queda es de segundo grado, así que la **fórmula cuadrática** da los candidatos. Revisá cuáles están en el dominio físico.

Para distinguir este problema de una evaluación directa, consultá [Evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces). Para filtrar los candidatos, repasá [Dominio, codominio e imagen](../../teoria/index.html#funciones-dominio-codominio-e-imagen).

</details>
<details>
<summary class="notebook-disclosure-accent">Resolución completa · llegada al techo</summary>

1. Buscamos la preimagen de 20: pedimos $h(t) = 20$, o sea, $2t^2 + 5t - 20 = 0$. Es una ecuación cuadrática porque la mayor potencia de la incógnita es $t^2$.
2. Para $at^2 + bt + c = 0$, con $a \ne 0$, la fórmula cuadrática es $t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Acá $a$, $b$ y $c$ son $2$, $5$ y $-20$. El símbolo $\sqrt{\ldots}$ indica raíz cuadrada y $\pm$ pide calcular dos opciones, una con suma y otra con resta.
3. Al sustituir, el discriminante (lo que está bajo la raíz) es $25 + 160 = 185$. Los candidatos son $t = \frac{-5 \pm \sqrt{185}}{4}$. Con la resta el tiempo es negativo; con la suma es positivo, porque $\sqrt{185} > 5$. Solo hay una raíz en el dominio físico, así que es el primer contacto. **El dron toca el techo a los $\frac{-5 + \sqrt{185}}{4}\,\mathrm{s}$**, el tiempo exacto, que redondeado da $2{,}15\,\mathrm{s}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · llegada al techo</summary>

**Comprobación.** $h(2) = 18\,\mathrm{m}$, $h(2{,}2) = 20{,}68\,\mathrm{m}$ y $h(2{,}15) = 19{,}995\,\mathrm{m}$. El tiempo exacto está entre 2 y $2{,}2\,\mathrm{s}$; el tiempo redondeado da una altura cercana a $20\,\mathrm{m}$, no exactamente igual. Para $t \ge 0$, la altura aumenta estrictamente porque ambos términos del polinomio aumentan allí: no pudo tocar el techo antes del tiempo hallado.

</details>

</details>

### 1.4. Altura en vuelo libre

> Si el dron no volara en un lugar cerrado, ¿a qué altura llegaría a los 5 segundos de vuelo?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · altura en vuelo libre</summary>

A diferencia de 1.3, ¿qué dato te dan ahora y qué cantidad te piden? ¿Sigue habiendo un techo que detenga el vuelo?

</details>
<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · altura en vuelo libre</summary>

Usá **evaluación directa**: el dato es el tiempo, que es la entrada de la función, y la incógnita es la altura, que es su salida. Reemplazá $t$ por el tiempo dado en todos los términos de $h(t)$. Esto supone que, sin el techo, el mismo modelo sigue describiendo el vuelo hasta ese instante.

Para contrastar este caso con 1.3, repasá [Evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces).

</details>
<details>
<summary class="notebook-disclosure-accent">Resolución completa · altura en vuelo libre</summary>

1. Si el vuelo continúa sin techo y el modelo sigue siendo válido hasta los $5\,\mathrm{s}$, usamos ese tiempo como entrada. No buscamos cuándo se alcanza una altura dada.
2. Sustituimos: $h(5) = 2\cdot 5^2 + 5\cdot 5$. Al sumar los aportes, queda $h(5) = 50 + 25 = 75$. **A los $5\,\mathrm{s}$ llegaría exactamente a $75\,\mathrm{m}$ en el modelo.**

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · altura en vuelo libre</summary>

**Comprobación.** Los términos aportan $50\,\mathrm{m}$ y $25\,\mathrm{m}$. El resultado supera los $20\,\mathrm{m}$ del techo: no describe el vuelo en el recinto de 1.3, donde el dron ya habría tocado el techo antes.

</details>

</details>

### Elaboración pedagógica adicional · Transferencia {#transferencia-dron}

La energía almacenada en una batería se modela por $E(t) = 30 + \frac{20t}{t+1}$, medida en vatios-hora (Wh), con el tiempo medido en minutos y $0 \le t \le 4$. ¿En qué instante se almacenan 42 Wh y a qué ritmo está cambiando la energía en ese mismo instante? Elegí y justificá tu estrategia para cada pregunta; incluí las unidades de tus resultados.

<details>
<summary class="notebook-disclosure-accent">Pista · transferencia</summary>

Primero distinguí la salida conocida de la entrada que hay que buscar: planteá una igualdad para encontrar ese tiempo. Después preguntate si el ritmo pedido corresponde a un intervalo completo o a un solo instante.

</details>
<details>
<summary class="notebook-disclosure-accent">Resolución completa y comprobación · transferencia</summary>

1. Buscamos el instante a partir de una salida conocida. Al plantear $E(t) = 42$ y restar 30, queda $\frac{20t}{t+1} = 12$. Como $t+1 > 0$ en el dominio, podemos multiplicar ambos lados por $t+1$: $20t = 12(t+1)$, así que $8t = 12$. El único candidato es $t = \frac{3}{2} = 1{,}5$, dentro del intervalo permitido. **Se almacenan 42 Wh al minuto $1{,}5$.**
2. Para hallar el ritmo en un instante, derivamos y luego evaluamos. La constante 30 no cambia. Por la [regla del cociente](../../derivadas/index.html#reglas), derivamos el numerador y lo multiplicamos por el denominador; restamos el numerador por la derivada del denominador y dividimos por el cuadrado del denominador:

   $$
   E'(t) = \frac{20(t+1)-20t}{(t+1)^2}.
   $$

   El numerador se reduce a 20:

   $$
   E'(t) = \frac{20}{(t+1)^2}.
   $$

   Para $t = 1{,}5$, calculamos $\frac{20}{(2{,}5)^2} = 3{,}2$. **En ese instante la energía aumenta a $3{,}2\,\mathrm{Wh/min}$**, no en $3{,}2\,\mathrm{Wh}$ durante un intervalo.

**Comprobación.** Al sustituir $t = 1{,}5$ en el modelo queda $30 + 30/2{,}5 = 42$ Wh. Entre $1{,}5$ y $1{,}6$ minutos, calculamos la tasa media dividiendo $E(1{,}6)-E(1{,}5)$ por $0{,}1$. Da aproximadamente $3{,}08\,\mathrm{Wh/min}$: es positiva y cercana a la tasa instantánea, aunque no tiene por qué ser igual.

</details>

## 2. Temperatura de un reactor químico

> La temperatura (en °C) de un pequeño reactor está dada por $T(t) = 80 - 20e^{-0{,}3t}$.

El enunciado no fija la unidad de $t$. Las tasas de esta sección se expresan en **°C por unidad de tiempo**; no podemos afirmar que sean por segundo o por minuto. La letra $e$ es la base de la exponencial natural ($e \approx 2{,}71828$), y $e^x$ significa elevarla al exponente que aparece como superíndice.

### 2.1. Calentamiento inicial

> Determinar si el reactor se está calentando o enfriando en $t = 0$.

**Pista.** Buscá el signo de la tasa de cambio, no el signo de la temperatura.

1. Escribimos $T'(t)$ para la tasa instantánea, la derivada de $T$. La regla de la exponencial dice que la derivada de $e^{kt}$, con $k$ constante, es $k\cdot e^{kt}$: la exponencial se conserva y se multiplica por lo que cambia el exponente por unidad de $t$.
2. El $80$ es constante y su derivada es cero. Así, $T'(t) = (-20)\cdot (-0{,}3)\cdot e^{-0{,}3t} = 6e^{-0{,}3t}$.
3. $T'(0) = 6e^0 = 6\,{}^\circ\mathrm{C}\text{ por unidad de tiempo}$. **Se está calentando** porque la tasa es positiva.

**Comprobación.** $T(0) = 80 - 20 = 60\,{}^\circ\mathrm{C}$, y enseguida el término que se resta baja de 20 porque $e^{-0{,}3t} < 1$ para $t > 0$. La temperatura sube desde $60\,{}^\circ\mathrm{C}$.

### 2.2. Tasa en $t = 4$

> Calcular la tasa instantánea de cambio de la temperatura en $t = 4$. Indicar si en ese momento la variación es rápida o lenta, comparándola con lo que sucede en $t = 0$.

**Pista.** Usá la función $T'$ de 2.1 y compará ambas tasas en las mismas unidades.

1. $T'(4) = 6e^{-0{,}3\cdot 4} = 6e^{-1{,}2} \approx 1{,}81\,{}^\circ\mathrm{C}\text{ por unidad de tiempo}$.
2. Sigue calentándose, pero **más lentamente que al inicio**, cuando la tasa era $6\,{}^\circ\mathrm{C}\text{ por unidad de tiempo}$. La tasa en $t = 4$ es aproximadamente el 30 % de la inicial. «Lenta» es una comparación, no un umbral absoluto.

**Comprobación.** $e^{-1{,}2} \approx 0{,}301$ está entre 0 y 1, así que al multiplicar 6 por ese factor la tasa queda positiva y menor que 6.

### 2.3. Temperatura de estabilización

> El compuesto A estabiliza el reactor a 85 °C; el B, a 82 °C; y el C, a 80 °C. Determinar qué compuesto utiliza el reactor.

**Pista.** Buscá a qué temperatura se acerca el reactor si dejás pasar mucho tiempo, no la temperatura en un instante particular. Para repasar esta diferencia, volvé a [Límites al infinito y asíntotas horizontales](../../teoria/index.html#limites-l%C3%ADmites-al-infinito-y-as%C3%ADntotas-horizontales).

1. Como $e^{-0{,}3t} = \frac{1}{e^{0{,}3t}}$ y el denominador crece sin límite, la fracción se acerca a cero.
2. Por eso $T(t)$ se acerca a $80\,{}^\circ\mathrm{C}$. En símbolos, $\lim_{t \to \infty} T(t) = 80\,{}^\circ\mathrm{C}$: la flecha indica que hacemos crecer $t$ sin cota, no que evaluamos $T$ en un tiempo llamado infinito.
3. **El modelo corresponde al compuesto C.** Estabilizarse a $80\,{}^\circ\mathrm{C}$ significa acercarse a ese valor; en el modelo no lo alcanza en un tiempo finito.

**Comprobación.** La exponencial es positiva para todo $t$ finito, así que siempre se resta algo a 80. El modelo no puede estabilizarse a $82\,{}^\circ\mathrm{C}$ ni a $85\,{}^\circ\mathrm{C}$.

## 3. Consumo total de combustible

> La tasa instantánea de consumo de combustible (en L/h) de un auto se aproxima por $C(t) = 0{,}5t + 2$, donde $t$ se mide en horas desde el inicio del viaje.

### 3.1. Litros consumidos en dos horas

> ¿Cuánto combustible consume el auto entre $t = 0$ y $t = 2$ horas?

**Pista.** La tasa cambia durante el viaje. Sumá lo gastado en intervalos cortitos: tasa en L/h por duración en h da litros.

1. La **integral definida** hace esa suma en el límite; gráficamente es el área bajo la curva de la tasa, que aquí es positiva. $\int_0^2 C(t)\,\mathrm{d}t$ indica integrar la tasa desde $0$ hasta $2$; $\mathrm{d}t$ señala que la variable de integración es el tiempo $t$.
2. Una **primitiva** es una función cuya derivada devuelve la tasa. Una para $C$ es $F(t) = 0{,}25t^2 + 2t$: al derivar $t^2$ se obtiene $2t$, y al derivar $t$ se obtiene $1$. El teorema fundamental del cálculo permite hacer la suma con $F(2) - F(0)$.
3. $F(2) - F(0) = (0{,}25\cdot 4 + 2\cdot 2) - 0 = 5$. **El modelo da $5\,\mathrm{L}$ en dos horas**; el consumo real es una estimación porque la tasa del enunciado es aproximada.

**Comprobación.** La tasa sube linealmente de $2\,\mathrm{L/h}$ a $3\,\mathrm{L/h}$, así que su promedio es $\frac{2 + 3}{2} = 2{,}5\,\mathrm{L/h}$. En $2\,\mathrm{h}$, eso da $5\,\mathrm{L}$.

### 3.2. Viaje de 120 km

> Si se hace un viaje de 120 km a una velocidad constante de 80 km/h, ¿cuánto combustible se necesita? Explicar qué representa físicamente el resultado. El viaje inicia en $t = 0$ horas.

**Pista.** Convertí la distancia a tiempo: el modelo toma horas, no kilómetros.

1. Como la velocidad es constante, tiempo = distancia ÷ velocidad: $120\,\mathrm{km} \div (80\,\mathrm{km/h}) = 1{,}5\,\mathrm{h}$ (una hora y media).
2. Usá la primitiva de 3.1: $F(1{,}5) - F(0) = 0{,}25\cdot (1{,}5)^2 + 2\cdot 1{,}5 = 0{,}5625 + 3 = 3{,}5625$.
3. **Se necesitan aproximadamente $3{,}56\,\mathrm{L}$** según el modelo. $3{,}5625\,\mathrm{L}$ es el total exacto calculado con esa tasa, no los litros por hora ni lo que queda en el tanque: representa todo lo consumido en recorrer los 120 km.

**Comprobación.** Las tasas inicial y final son $2$ y $2{,}75\,\mathrm{L/h}$. Como la tasa es lineal, su promedio es $2{,}375\,\mathrm{L/h}$; multiplicado por $1{,}5\,\mathrm{h}$ da $3{,}5625\,\mathrm{L}$.

### 3.3. Consumo instantáneo y consumo acumulado

> Encontrar la función que representa el consumo instantáneo en función del tiempo.

**Pista.** «Instantáneo» y «acumulado» no nombran la misma cantidad: mirá sus unidades.

1. Tomado literalmente, el inciso pide la **tasa instantánea** y **ya está dada**: $C(t) = 0{,}5t + 2$, en $\mathrm{L/h}$. No hay que integrarla para obtener esa tasa.
2. El encabezado habla de «consumo total». Si se buscaba la función de **litros acumulados desde el inicio**, entonces es $F(t) = 0{,}25t^2 + 2t$, en $\mathrm{L}$. Es la función de 3.1, que empieza en $F(0) = 0$ porque todavía no transcurrió tiempo, y es la que se usa en 3.4.

**Comprobación.** $C(0) = 2\,\mathrm{L/h}$ aunque $F(0) = 0\,\mathrm{L}$: el auto ya tiene una tasa de consumo en ese instante, pero aún no acumuló consumo. Además, $F'(t) = C(t)$.

### 3.4. Duración de un tanque de 45 litros

> Si el tanque tiene 45 litros, ¿cuánto tiempo se puede viajar hasta consumir todo el combustible?

**Pista.** Igualá 45 litros al consumo acumulado, no a la tasa en L/h.

1. $F(t) = 45$ se traduce en $0{,}25t^2 + 2t = 45$. Multiplicar por 4 y pasar todo al mismo lado da $t^2 + 8t - 180 = 0$.
2. Como $18 + (-10) = 8$ y $18\cdot (-10) = -180$, podemos escribirlo como $(t + 18)(t - 10) = 0$. Un producto es cero cuando alguno de sus factores es cero. Eso da $t = -18$ o $t = 10$; el tiempo negativo no corresponde al viaje.
3. **El tanque dura $10\,\mathrm{h}$ según el modelo**, si sale con 45 litros y la tasa dada sigue siendo válida durante todo ese tiempo.

**Comprobación.** $F(10) = 0{,}25\cdot 100 + 2\cdot 10 = 25 + 20 = 45\,\mathrm{L}$. Como la tasa es positiva para $t \ge 0$, antes de las $10\,\mathrm{h}$ todavía no se habían consumido los 45 litros.

## 4. Frenado de una moto

> La aceleración es $a(t) = -4t + 6$ y la velocidad inicial es $v(0) = 20\,\mathrm{m/s}$.

Usamos segundos para $t$ y $\mathrm{m/s^2}$ para la aceleración, en coherencia con la velocidad inicial en $\mathrm{m/s}$. Aunque el título dice «frenado», el modelo empieza con aceleración positiva: la moto gana velocidad al principio y frena después de $1{,}5\,\mathrm{s}$, cuando $a(t)$ pasa de positiva a negativa.

### 4.1. Función velocidad

> Obtener la función velocidad $v(t)$.

**Pista.** La aceleración es la derivada de la velocidad. Buscá qué función, al derivarla, da $-4t + 6$ y ajustá su valor inicial.

1. Una primitiva es $-2t^2 + 6t$. La **integral indefinida**, escrita $\int a(t)\,\mathrm{d}t$, representa todas las primitivas: $v(t) = -2t^2 + 6t + K$, donde $K$ es una constante. Sumar una constante no cambia la derivada, así que conocer la aceleración no alcanza para fijar $K$.
2. En $t = 0$ los términos con $t$ valen cero: $v(0) = K$. El enunciado da $v(0) = 20\,\mathrm{m/s}$, por eso **$v(t) = -2t^2 + 6t + 20$**, en $\mathrm{m/s}$.

**Comprobación.** Al derivar queda $v'(t) = -4t + 6 = a(t)$; al sustituir $t = 0$, queda $20\,\mathrm{m/s}$.

### 4.2. Instante de detención

> Determinar el instante en el cual la motocicleta se detiene completamente.

**Pista.** Estar detenida significa tener velocidad cero, no aceleración cero.

1. Igualá la velocidad a cero: $-2t^2 + 6t + 20 = 0$. Dividí ambos lados por $-2$: $t^2 - 3t - 10 = 0$.
2. Como $-5 + 2 = -3$ y $-5\cdot 2 = -10$, queda $(t - 5)(t + 2) = 0$. Las soluciones son $t = 5$ y $t = -2$.
3. Descartá el tiempo negativo. **La moto se detiene a los $5\,\mathrm{s}$.**

**Comprobación.** $v(5) = -50 + 30 + 20 = 0\,\mathrm{m/s}$. Para $0 \le t < 5$, $v(t) = 2(5 - t)(t + 2)$ es positiva, así que no se detuvo antes.

### 4.3. Distancia hasta detenerse

> Calcular la distancia total recorrida desde el inicio hasta que se detiene. Ayuda: integrar $v(t)$ en el intervalo correspondiente.

**Pista.** Integrar velocidad da desplazamiento. Como la moto no cambia de sentido antes de detenerse, aquí ese desplazamiento es también la distancia.

1. Del inciso anterior sabemos que $v(t) \ge 0$ entre $0$ y $5\,\mathrm{s}$. La integral $\int_0^5 v(t)\,\mathrm{d}t$ tiene unidades $(\mathrm{m/s})\cdot\mathrm{s} = \mathrm{m}$.
2. Una primitiva es $P(t) = -\frac{2}{3}t^3 + 3t^2 + 20t$. La derivada de $t^3$ es $3t^2$, por eso el primer coeficiente es $-\frac{2}{3}$.
3. $P(5) - P(0) = -\frac{250}{3} + 75 + 100 = \frac{275}{3}$. **La moto recorre $\frac{275}{3}\,\mathrm{m} \approx 91{,}67\,\mathrm{m}$.**

**Comprobación.** Al derivar $P$ recuperamos $v$. La distancia corresponde a una velocidad media de $\frac{275/3}{5} = \frac{55}{3}\,\mathrm{m/s} \approx 18{,}33\,\mathrm{m/s}$. Es positiva y menor que la velocidad máxima del intervalo, $v(1{,}5) = 24{,}5\,\mathrm{m/s}$: la velocidad aumenta hasta ese instante y después baja a cero.

## 5. Crecimiento de una colonia bacterial

> La tasa de crecimiento (bacterias/hora) está dada por $N'(t) = 300e^{0{,}2t}$. Al inicio del experimento había 500 bacterias.

### 5.1. Función para la cantidad de bacterias

> Obtener la función $N(t)$ integrando y calculando la constante de integración.

**Pista.** Buscá una función cuya derivada sea $300e^{0{,}2t}$ y que empiece en 500 bacterias.

1. Si $N(t)$ es la cantidad de bacterias a las $t$ horas, su derivada $N'(t)$ es la tasa de crecimiento. Al derivar $e^{0{,}2t}$ se obtiene $0{,}2e^{0{,}2t}$; para que el coeficiente final sea $300$, necesitamos multiplicar la exponencial por $\frac{300}{0{,}2} = 1500$.
2. Todas las primitivas de la tasa tienen la forma $N(t) = 1500e^{0{,}2t} + K$, con $K$ constante. En $t = 0$, $e^0 = 1$, así que $N(0) = 1500 + K = 500$ y $K = -1000$.
3. **$N(t) = 1500e^{0{,}2t} - 1000$**, en bacterias. La constante negativa es un ajuste del modelo, no una población negativa: en el intervalo del experimento ($t \ge 0$), $N(t) \ge 500$.

**Comprobación.** $N(0) = 1500 - 1000 = 500$ y $N'(t) = 1500\cdot 0{,}2e^{0{,}2t} = 300e^{0{,}2t}$.

### 5.2. Población a las cinco horas

> Determinar la cantidad de bacterias luego de 5 horas.

**Pista.** Evaluá la función $N$, no la tasa $N'$.

1. $N(5) = 1500e^{0{,}2\cdot 5} - 1000 = 1500e - 1000$.
2. El valor exacto del modelo es $1500e - 1000$ bacterias y su aproximación es $3077{,}42$. Como un recuento real es entero y el modelo es continuo, la estimación es **unas $3077\,\text{bacterias}$**.

**Comprobación.** La cantidad aumentó en $N(5) - N(0) = 1500(e - 1) \approx 2577{,}42$ bacterias y no en $300\cdot 5 = 1500$: ese último cálculo supondría una tasa constante, pero aquí empieza en $300\,\text{bacterias}/\mathrm{h}$ y crece.

### 5.3. Sentido de la condición inicial

> Explicar claramente cómo y por qué se usó la condición inicial $N(0) = 500$.

**Pista.** Dos colonias pueden sumar la misma cantidad de bacterias por hora sin tener el mismo tamaño.

1. La tasa informa cuánto cambia la población, pero no cuántas bacterias había de entrada. Por ejemplo, $1500e^{0{,}2t}$ y $1500e^{0{,}2t} - 1000$ tienen la misma derivada, pero sus valores iniciales son 1500 y 500.
2. Usamos $t = 0$ en la familia $1500e^{0{,}2t} + K$ y pedimos que diera 500. Eso fija $K = -1000$ y selecciona la curva que corresponde al experimento.
3. Otra forma de ver la misma función es $N(t) = 500 + 1500(e^{0{,}2t} - 1)$: **población inicial más bacterias añadidas** desde el inicio. El segundo término resulta de sumar la tasa durante el tiempo transcurrido, es decir, integrar $N'$ desde $0$ hasta $t$.

**Comprobación.** En $t = 0$ ese segundo término vale cero y queda exactamente $500\,\text{bacterias}$. Para $t > 0$ es positivo, como corresponde a una tasa de crecimiento positiva.
