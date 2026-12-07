---
published: false
---
# Solucionario · Mesa de diciembre: lanzamiento de un cohete

[Guía para empezar](README.md) · [Enunciado, especificaciones y foto del gráfico](../../material/texto/mesa-diciembre-cohete.md).

`t` es el tiempo desde el lanzamiento, medido en segundos (s); `v(t)` es la velocidad vertical en ese instante, medida en metros por segundo (m/s). El modelo solo vale para `0 ≤ t ≤ 9`. La recta del gráfico ayuda a ver cómo cambia la velocidad; para calcular usamos los datos exactos de las especificaciones, no valores estimados a ojo.

## 1. Velocidad en función del tiempo

> **[1 punto]** Determinar la expresión de la velocidad en función del tiempo `v(t)`. Explicar paso a paso cómo se obtiene.

**Pista.** En la expresión `v(t) = kt + v₀`, ¿qué término queda cuando `t = 0`?

1. `v₀` es la velocidad inicial: `v(0) = k · 0 + v₀ = v₀`. Como el cohete arranca en reposo, `v₀ = 0 m/s`.
2. `k` es la pendiente: indica cuánto aumenta la velocidad por cada segundo. Con el dato `v(2) = 24 m/s`, dividimos el cambio de velocidad por el tiempo transcurrido: `k = (24 m/s − 0 m/s) / (2 s − 0 s) = 12 m/s²`.
3. Entonces **`v(t) = 12t`**, con `t` en segundos y el resultado en m/s, para `0 ≤ t ≤ 9`.

**Comprobación.** La expresión da `v(0) = 0 m/s` y `v(2) = 24 m/s`, los dos datos exactos del enunciado.

## 2. Altura y aumento entre las mediciones

> **[2 puntos]** Encontrar la función que representa la altura del cohete en función del tiempo, sabiendo que inicialmente está a 0 metros. Un inspector mide la altura a los 5 segundos y, luego, 3 segundos después. ¿Cuánto aumentó la altura entre las mediciones? Explicar cómo se calcula en forma exacta.

**Pista.** La altura ganada se acumula a medida que pasa el tiempo. En un gráfico de velocidad contra tiempo, la ganancia de altura es el área bajo la recta: multiplicar segundos por m/s da metros.

1. Llamemos `h(t)` a la altura en metros. Entre `0` y `t`, la recta forma un triángulo con el eje horizontal: su base es `t` segundos y su altura en el gráfico es `v(t) = 12t` m/s (no es la altura del cohete). El área es `t · 12t / 2 = 6t²` metros. Como `h(0) = 0 m`, resulta **`h(t) = 6t²`**, para `0 ≤ t ≤ 9`.
2. La integral definida escribe matemáticamente esa misma acumulación: `h(t) − h(0) = ∫₀ᵗ v(u) du`. Acá `u` nombra el tiempo que va de `0` a `t` dentro de la integral. Integramos `12u` usando `6u²`, cuya derivada respecto de `u` es `12u`, y restamos los valores en los extremos: `6t² − 6 · 0² = 6t²` metros.
3. La segunda medición se hace en `5 s + 3 s = 8 s`. Las alturas son `h(5) = 6 · 5² = 150 m` y `h(8) = 6 · 8² = 384 m`. El aumento exacto es **`384 m − 150 m = 234 m`**. Equivale a restar las dos áreas triangulares acumuladas y quedarse solo con el área entre los segundos 5 y 8.

**Comprobación.** Entre esas mediciones queda un trapecio bajo la recta, con velocidades de `60 m/s` y `96 m/s` en los extremos. Su área es `(60 m/s + 96 m/s) / 2 · 3 s = 234 m`.

## 3. Mensaje de estado

> **[1,5 puntos]** ¿Cuándo se recibirá el mensaje de estado desde el cohete? Explicar cómo se plantea el problema.

**Pista.** El disparador del mensaje es una **altura**, no una velocidad. Igualá la función de altura a 100 metros.

1. Con `t` en segundos, `h(t) = 100 m` se traduce en `6t² = 100`. Al dividir por 6 obtenemos `t² = 50/3`.
2. Tomamos la raíz cuadrada no negativa (`√`), porque un tiempo negativo queda fuera del modelo. El mensaje se **envía a los `√(50/3) s ≈ 4,08 s`** del lanzamiento.
3. El enunciado no da un tiempo de transmisión. Si se considera instantánea la comunicación, como se supone para responder la consigna, se recibe en ese mismo instante. Sin ese supuesto, el modelo solo permite determinar el momento de envío.

**Comprobación.** Al sustituir el valor exacto en la altura, `6 · (√(50/3))² = 100 m`. Además, el resultado queda entre los 4 y los 5 segundos, cuando las alturas son `96 m` y `150 m`, respectivamente.

## 4. Cierre de las ventanas herméticas

> **[1 punto]** El controlador A dice que las ventanas herméticas se cerraron a los 4 segundos y el controlador B dice que se cerraron a los 3 segundos. El controlador equivocado será despedido. Determinar quién se equivoca y quién tiene razón. ¿Cuál será despedido?

**Pista.** Calculá cuándo la altura vale 54 metros y compará ese instante con lo que afirma cada controlador.

1. Con `t` en segundos, `h(t) = 54 m` da `6t² = 54`, así que `t² = 9` y el único tiempo válido es `t = 3 s`.
2. **B tiene razón. A se equivoca y será despedido.**

**Comprobación.** A los `3 s`, `h(3) = 54 m`; a los `4 s`, `h(4) = 96 m`, así que para entonces el cohete ya había alcanzado la altura de cierre.

## 5. Cinta que registra el aviso V1

> **[1 punto]** La grabadora registra los primeros 7 segundos en la cinta primaria y el resto en la secundaria. ¿En qué cinta se grabó el aviso de no retorno V1? Explicar paso a paso cómo se obtiene esa información.

**Pista.** «Superar 80 m/s» significa `v(t) > 80 m/s`, no `v(t) = 80 m/s`. Primero encontrá dónde se cruza el umbral; después compará con el cambio de cinta.

1. Con `t` en segundos, `12t = 80` da `t = 20/3 s = 6⅔ s`. En ese instante la velocidad es **exactamente** `80 m/s`: todavía no los supera.
2. La desigualdad `12t > 80` da `t > 20/3 s` dentro del intervalo del modelo. En un modelo continuo no hay un primer instante estrictamente mayor que `20/3 s`: la velocidad ya es mayor que `80 m/s` inmediatamente después del cruce.
3. Como `20/3 s < 7 s`, el cohete pasa a estar por encima del umbral antes del cambio de cinta. El margen entre el cruce y el cambio es `7 s − 20/3 s = 1/3 s`. El aviso, que se emite al superar el umbral, queda en **la cinta primaria**.

**Comprobación.** A los `6,75 s`, cuando aún graba la primaria, `v(6,75) = 81 m/s > 80 m/s`.

## 6. Comparación del consumo de combustible

> **[1,5 puntos]** ¿En qué intervalo gasta más combustible el cohete: entre 2 y 4 segundos o entre 6 y 8 segundos? Justificar matemáticamente.

**Pista.** El consumo es de 75 litros (L) **por metro recorrido**, no por segundo. Como la velocidad no es negativa en el intervalo del modelo, el cohete no baja: los metros recorridos se obtienen restando alturas.

1. Entre `2 s` y `4 s`: `h(4) − h(2) = 96 m − 24 m = 72 m`. Consume `72 m · 75 L/m = 5.400 L`.
2. Entre `6 s` y `8 s`: `h(8) − h(6) = 384 m − 216 m = 168 m`. Consume `168 m · 75 L/m = 12.600 L`.
3. Gasta más **entre los 6 y los 8 segundos**, con una diferencia de `12.600 L − 5.400 L = 7.200 L`.

**Comprobación.** Los intervalos duran lo mismo, pero como la velocidad crece, el área bajo la recta (los metros recorridos) es mayor en el segundo intervalo.

## 7. Costo del lanzamiento

> **[2 puntos]** ¿Cuál fue el costo del lanzamiento? Explicar el análisis. Incluir el costo del combustible durante los primeros 9 segundos del lanzamiento.

**Pista.** Sumá dos importes: el precio del modelo, que se identifica por la aceleración, y el costo de los litros consumidos en los primeros 9 segundos.

1. La aceleración mide el cambio de velocidad por segundo. Es la derivada `v′(t)` de la velocidad respecto del tiempo. Como `v(t) = 12t`, la aceleración es constante e igual a `12 m/s²`. Según la lista, corresponde al **modelo intermedio**, que cuesta **70.000.000 de pesos sin combustible**.
2. De `0 s` a `9 s`, el cohete recorre `h(9) − h(0) = 6 · 9² m − 0 m = 486 m`. Consume `486 m · 75 L/m = 36.450 L`.
3. A `1.780 pesos/L`, esos litros cuestan `36.450 L · 1.780 pesos/L = 64.881.000 pesos`.
4. El total, contando el modelo y el combustible de los primeros 9 segundos, es **`70.000.000 + 64.881.000 = 134.881.000 pesos`**.

**Comprobación.** Cada metro recorrido cuesta `75 L/m · 1.780 pesos/L = 133.500 pesos/m` en combustible. Multiplicar esa tarifa por `486 m` vuelve a dar `64.881.000 pesos`.
