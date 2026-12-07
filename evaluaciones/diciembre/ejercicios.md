---
published: false
---
# Solucionario · Ejercicios adicionales de diciembre

**Matemática · 5.º año.** [Guía para empezar](README.md) · [Enunciados para practicar sin ver las soluciones](../../material/texto/ejercicios-diciembre.md).

Leé el enunciado e intentá avanzar con la pista antes de mirar la resolución. El símbolo $=$ indica igualdad exacta; $\approx$ indica que redondeamos o que damos una estimación. En las cuentas, la coma separa los decimales.

## 1. Dron

> Un dron despega verticalmente. Su posición está modelada por $h(t) = 2t^2 + 5t$, con $t \ge 0$. El tiempo $t$ se mide en segundos y la altura $h$, en metros.

### 1.1. Modo sport

> El fabricante DJI informa que, si se lo despega a una velocidad superior a 5 m/s, el dron ingresa en el modo sport. Determinar si despegó con ese modo activado.

**Pista.** La altura inicial no es la velocidad inicial. Mirá cuánto sube el dron durante un intervalo muy corto al despegar.

1. En un intervalo de $\Delta t$ segundos después del despegue ($\Delta t > 0$), la **velocidad media** es el cambio de altura dividido por el tiempo transcurrido. Como $h(0) = 0$, queda:

   $$
   \frac{h(\Delta t) - h(0)}{\Delta t} = \frac{2(\Delta t)^2 + 5\Delta t}{\Delta t} = 2\Delta t + 5
   $$.

2. Si hacemos que $\Delta t$ se acerque a cero desde valores positivos, $2\Delta t$ se acerca a cero y la velocidad media se acerca a $5\,\mathrm{m/s}$. Ese valor al que se acerca es un **límite**. Aquí da la velocidad instantánea al despegar, llamada **derivada** de $h$ en $0$ y escrita $h'(0)$. No dividimos por cero: simplificamos con $\Delta t > 0$ y recién después tomamos el límite.
3. **No se activó el modo sport al despegar:** $h'(0) = 5\,\mathrm{m/s}$ y «superior a 5» significa estrictamente mayor que 5, no igual.

**Comprobación.** En los primeros $0{,}1\,\mathrm{s}$, la velocidad media es $5{,}2\,\mathrm{m/s}$; en los primeros $0{,}01\,\mathrm{s}$, es $5{,}02\,\mathrm{m/s}$. Se acercan a 5 desde arriba, pero ninguna de esas medias es la velocidad justo al despegar.

### 1.2. Gráfico y tangente

> Graficar $h(t)$ e indicar en el gráfico qué significado geométrico tiene lo calculado en el punto anterior.

**Pista.** Dibujá la altura y la recta que sale del mismo punto con la inclinación obtenida en 1.1.

1. Una función con término $t^2$ es cuadrática y su gráfica es una **parábola**. Solo mostramos el tramo inicial para $t \ge 0$; no hay tiempos negativos en el modelo.
2. La **recta tangente** en el despegue pasa por $(0; 0)$ y tiene pendiente $5\,\mathrm{m/s}$: sube 5 metros por cada segundo horizontal. Su ecuación es $y = 5t$, donde $y$ es la altura sobre el eje vertical. El valor de 1.1 es esa pendiente, no la altura del punto.

<figure>
<img src="dron-altura-tangente.svg" alt="Gráfico de altura en función del tiempo: la parábola continua y la tangente discontinua parten juntas del origen y luego la parábola queda por encima.">
<figcaption>Altura del dron y recta tangente en el despegue.</figcaption>
</figure>

Ambas coinciden exactamente en el origen. A $0{,}5\,\mathrm{s}$, la parábola está a $3\,\mathrm{m}$ y la recta discontinua a $2{,}5\,\mathrm{m}$. La parábola, de trazo continuo, se curva hacia arriba y se separa de la tangente a medida que pasa el tiempo.

**Comprobación.** A $2\,\mathrm{s}$, la parábola pasa por $(2; 18)$ y la recta por $(2; 10)$. Su diferencia es $8\,\mathrm{m}$, tal como da $h(t) - 5t = 2t^2$ al usar $t = 2$.

### 1.3. Llegada al techo

> El techo del lugar tiene una altura de 20 metros. Determinar cuánto tarda el dron en tocarlo.

**Pista.** Conocés la altura que querés alcanzar; buscá el tiempo que la produce.

1. Pedimos $h(t) = 20$, o sea, $2t^2 + 5t - 20 = 0$. Es una ecuación cuadrática porque contiene $t^2$ como mayor potencia de $t$.
2. Para $at^2 + bt + c = 0$, con $a \ne 0$, la fórmula cuadrática es $t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Acá $a$, $b$ y $c$ son los coeficientes: $2$, $5$ y $-20$. El símbolo $\sqrt{\ldots}$ indica raíz cuadrada y $\pm$ pide calcular dos opciones, una con suma y otra con resta.
3. Sustituyendo queda $t = \frac{-5 \pm \sqrt{25 + 160}}{4} = \frac{-5 \pm \sqrt{185}}{4}$. Con la resta, el tiempo es negativo y no corresponde al vuelo. **El dron toca el techo a los $\frac{-5 + \sqrt{185}}{4}\,\mathrm{s} \approx 2{,}15\,\mathrm{s}$.**

**Comprobación.** $h(2) = 18\,\mathrm{m}$, $h(2{,}2) = 20{,}68\,\mathrm{m}$ y $h(2{,}15) = 19{,}995\,\mathrm{m}$; el redondeo concuerda. La altura aumenta para $t \ge 0$ porque $2t^2$ y $5t$ aumentan allí, así que no hubo un contacto anterior.

### 1.4. Altura en vuelo libre

> Si el dron no volara en un lugar cerrado, ¿a qué altura llegaría a los 5 segundos de vuelo?

**Pista.** Ahora el dato es el tiempo; evaluá la función en ese instante sin imponer un techo.

1. $h(5) = 2\cdot 5^2 + 5\cdot 5 = 2\cdot 25 + 25 = 75$.
2. **Llegaría a $75\,\mathrm{m}$** según el modelo.

**Comprobación.** Los dos términos aportan $50\,\mathrm{m}$ y $25\,\mathrm{m}$. Es una altura mayor que la del techo: el resultado solo responde al caso hipotético sin ese obstáculo.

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
