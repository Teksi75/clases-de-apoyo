---
published: false
---
# Solucionario · Examen simulacro de diciembre: Helicópteros

[Guía para empezar](README.md) · [Enunciado completo del simulacro](../../material/texto/examen-simulacro.md).

La altura del primer helicóptero, que llamaremos $h_1$, es $h_1(t) = 25t \cdot (4 - t)$. La letra $t$ indica el tiempo desde el inicio del vuelo, medido en **minutos**, y $h_1(t)$ indica la altura en **metros** en ese instante. Vamos a usar tres ideas:

- **Altura:** para saber a qué altura está el helicóptero, reemplazamos $t$ por el tiempo que nos interesa.
- **Velocidad vertical:** para saber qué tan rápido cambia la altura en un instante, usamos su **derivada**. Escribimos $h_1'(t)$ y la medimos en metros por minuto ($\mathrm{m/min}$). Si es positiva, el helicóptero sube; si es negativa, baja.
- **Distancia recorrida:** contamos todos los metros de subida y todos los de bajada, aunque al final el helicóptero vuelva al punto de partida.

**Intento autónomo.** Leé cada consigna e intentá resolverla antes de abrir las ayudas. Si te trabás, abrí primero la pista conceptual y después la orientación del planteo. En el solucionario podés abrir directamente la resolución y, dentro de ella, la interpretación y comprobación.

Los enlaces de teoría se abren en esta misma pestaña. Usá **Atrás del navegador** para retomar el inciso; si la ayuda se cerró, volvé a abrirla.

## 1. Comparar dos alturas

> El altímetro registró dos medidas: una al minuto de ascender y otra dos minutos después de la primera. ¿Cuál de las dos indica mayor altura? (0,5 puntos).

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · comparar dos alturas</summary>

¿Desde qué momento se cuentan los dos minutos que separan los registros?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · comparar dos alturas</summary>

**Se conoce.** Tenemos la función de altura $h_1(t)$ y cómo se ubican los dos registros en el tiempo.

**Se busca.** Las dos alturas en metros, para decidir cuál es mayor o si son iguales.

**Herramienta.** Usá la **evaluación directa**: una vez ubicados los dos tiempos, cada uno es una entrada de la función y su altura es la salida. No hay que despejar el tiempo. Repasá [evaluar, buscar preimágenes y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · comparar dos alturas</summary>

1. El primer registro se tomó en $t = 1$. El segundo fue dos minutos más tarde: $t = 1 + 2 = 3$.
2. Sustituimos cada tiempo en la misma función:
   - Primer registro: $h_1(1) = 25 \cdot 1 \cdot (4 - 1) = 75\,\mathrm{m}$.
   - Segundo registro: $h_1(3) = 25 \cdot 3 \cdot (4 - 3) = 75\,\mathrm{m}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · comparar dos alturas</summary>

**Interpretación.** Ninguna medida es mayor: las dos indican **75 m**.

**Comprobación.** Los factores $1$ y $3$ aparecen en orden inverso, así que su producto es el mismo. Los dos tiempos quedan a un minuto de cada lado del eje de simetría de la parábola.

</details>

</details>

## 2. Alerta al tocar el suelo

> Una bocina de alerta suena en la cabina cuando el helicóptero toca el suelo. Determinar cuándo suena la alerta.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · alerta al tocar el suelo</summary>

¿Cómo distinguís el aterrizaje del momento en que el helicóptero aún no despegó?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · alerta al tocar el suelo</summary>

**Se conoce.** Tenemos la función de altura $h_1(t)$ y la alerta corresponde al contacto con el suelo, a altura cero.

**Se busca.** El instante de regreso al suelo, en minutos desde el despegue.

**Herramienta.** **Resolvé una ecuación**: la salida de la función está dada y falta la entrada. Buscá las raíces de la altura y elegí la que corresponde a un regreso. Repasá [la diferencia entre evaluar y encontrar raíces](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces) y [cómo interpretar el dominio](../../teoria/index.html#funciones-dominio-codominio-e-imagen).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · alerta al tocar el suelo</summary>

1. Igualamos la altura a cero: $25t \cdot (4 - t) = 0$. Un producto es cero si algún factor es cero. Como $25$ no es cero, quedan dos posibilidades:
   - $t = 0$: corresponde al comienzo, cuando el helicóptero todavía está en el suelo.
   - $4 - t = 0$, de donde $t = 4$: corresponde al contacto posterior al despegue.
2. Elegimos $t = 4\,\mathrm{min}$ porque la alerta se interpreta como señal de aterrizaje.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · alerta al tocar el suelo</summary>

**Interpretación.** La alerta suena a los **4 min**.

**Comprobación.** $h_1(4) = 25 \cdot 4 \cdot 0 = 0\,\mathrm{m}$. Entre los minutos 0 y 4, los factores $t$ y $4 - t$ son positivos, así que no toca el suelo antes.

</details>

</details>

## 3. Comparar velocidades a los 60 y a los 90 segundos

> ¿Cuándo asciende más rápido: a los 60 segundos o a los 90 segundos de iniciado el vuelo?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · comparar velocidades a los 60 y a los 90 segundos</summary>

¿Estar más alto en un instante significa estar subiendo más rápido?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · comparar velocidades a los 60 y a los 90 segundos</summary>

**Se conoce.** Tenemos la altura $h_1(t)$ con el tiempo en minutos y dos instantes expresados en segundos.

**Se busca.** Las velocidades verticales instantáneas, en m/min, para comparar los ritmos de ascenso.

**Herramienta.** **Derivá la altura**, porque buscamos su tasa de cambio en un instante, no la altura ni su cambio promedio. Luego evaluá la derivada con los tiempos en minutos. Repasá [del promedio al instante](../../derivadas/index.html#cambio-instantaneo) y [las reglas de derivación](../../derivadas/index.html#reglas).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · comparar velocidades a los 60 y a los 90 segundos</summary>

1. Convertimos los tiempos a la unidad del modelo: $\frac{60}{60} = 1\,\mathrm{min}$ y $\frac{90}{60} = 1{,}5\,\mathrm{min}$.
2. Desarrollamos el producto: $h_1(t) = 100t - 25t^2$. Al derivar, $100t$ aporta $100$ y $-25t^2$ aporta $-25 \cdot 2t = -50t$. Por tanto, $V_1(t) = h_1'(t) = 100 - 50t$.
3. Evaluamos la velocidad en cada instante:
   - A los 60 s: $V_1(1) = 100 - 50 \cdot 1 = 50\,\mathrm{m/min}$.
   - A los 90 s: $V_1(1{,}5) = 100 - 50 \cdot 1{,}5 = 25\,\mathrm{m/min}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · comparar velocidades a los 60 y a los 90 segundos</summary>

**Interpretación.** Asciende más rápido a los **60 s**: **50 m/min** frente a **25 m/min**.

**Comprobación.** Ambas velocidades son positivas, así que en ambos instantes sube. La primera velocidad es el doble de la segunda.

</details>

</details>

## 4. Instante de altura máxima

> Según la función, el helicóptero asciende y desciende. Determinar cuándo alcanza la altura máxima.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · instante de altura máxima</summary>

¿Qué le pasa al movimiento vertical al pasar de la subida a la bajada?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · instante de altura máxima</summary>

**Se conoce.** Tenemos la velocidad vertical $V_1(t) = 100 - 50t$ y el intervalo de vuelo del primer modelo, de 0 a 4 minutos.

**Se busca.** El tiempo de la cima en minutos, no la altura en metros.

**Herramienta.** **Resolvé la ecuación** que hace cero la velocidad y revisá el signo a ambos lados. La derivada mide la inclinación de la altura: pasar de positiva a negativa confirma un máximo; anularse no basta. Repasá [interpretar tasas y signos](../../derivadas/index.html#interpretar) o [leer el vértice sin derivadas](../../teoria/index.html#funciones-leer-una-par%C3%A1bola-sin-derivadas).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · instante de altura máxima</summary>

1. Planteamos $100 - 50t = 0$. Al sumar $50t$ a ambos lados queda $50t = 100$; al dividir por 50 resulta $t = \frac{100}{50} = 2\,\mathrm{min}$.
2. En el intervalo de vuelo, antes de ese instante $100 - 50t > 0$ y la altura crece. Después $100 - 50t < 0$ y la altura decrece. Por eso el candidato es la cima.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · instante de altura máxima</summary>

**Interpretación.** Llega a la altura máxima a los **2 min**.

**Comprobación.** Las raíces de la parábola de altura son 0 y 4, y el eje de simetría pasa por su punto medio: $(0 + 4)/2 = 2$. Da el mismo instante sin usar la derivada.

</details>

</details>

## 5. Altura máxima

> Determinar cuántos metros como máximo ascendió el helicóptero.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · altura máxima</summary>

¿Te piden el instante de la cima o cuántos metros hay desde el punto de partida hasta ella?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · altura máxima</summary>

**Se conoce.** Tenemos $h_1(t)$ y el instante de altura máxima del inciso anterior.

**Se busca.** La subida en metros desde el despegue hasta la cima.

**Herramienta.** **Evaluá la altura** en el instante de la cima y en el del despegue. La diferencia da cuánto ascendió: no hay que resolver otra ecuación ni contar la bajada. Repasá [cómo evaluar una función](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · altura máxima</summary>

1. A los 2 minutos la altura es $h_1(2) = 25 \cdot 2 \cdot (4 - 2) = 100\,\mathrm{m}$.
2. Al despegar, $h_1(0) = 25 \cdot 0 \cdot (4 - 0) = 0\,\mathrm{m}$. Restamos la altura inicial: $100 - 0 = 100\,\mathrm{m}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · altura máxima</summary>

**Interpretación.** Ascendió **100 m**. Como salió del suelo, la subida coincide con la altura máxima.

**Comprobación.** Los registros de los minutos 1 y 3 marcan 75 m, por debajo de la cima. Los 100 m cuentan solo la subida.

</details>

</details>

## 6. Función de altura del V2

> El fabricante creó un nuevo modelo de helicóptero, el V2. Su velocidad de ascenso está dada por $V_2(t) = 125 - 50t$. Determinar la función que modela su altura.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · función de altura del V2</summary>

¿La velocidad te dice desde qué altura empezó el vuelo o solo cómo cambia la altura?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · función de altura del V2</summary>

**Se conoce.** Tenemos la velocidad vertical $V_2(t)$ en m/min.

**Se busca.** Una función $h_2(t)$ que dé la altura en metros para cada tiempo de vuelo.

**Herramienta.** **Integrá la velocidad con signo** para hallar las primitivas: su derivada tiene que devolver $V_2(t)$. Acá buscamos una función, no una distancia total. Repasá [reconstruir una cantidad a partir de su tasa](../../integrales/index.html#reconstruir) y [las reglas de integración](../../integrales/index.html#reglas).

**Supuesto de altura inicial.** El enunciado no da la altura inicial del V2. Para comparar alturas absolutas con el primer modelo, suponemos que el V2 también despega desde $0\,\mathrm{m}$: $C = 0$. Este supuesto no es necesario para hallar la familia de alturas.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · función de altura del V2</summary>

1. Integramos término a término: una primitiva de $125$ es $125t$, y una de $-50t$ es $-50 \cdot \frac{t^2}{2} = -25t^2$.
2. Sumamos los términos y una sola constante de integración: $h_2(t) = 125t - 25t^2 + C$. La constante, medida en metros, no cambia la derivada. Al evaluar en $t = 0$, los dos términos con $t$ se anulan y queda $h_2(0) = C$.
3. Si suponemos que despega desde $0\,\mathrm{m}$, tomamos $C = 0$ y podemos escribir $h_2(t) = 125t - 25t^2 = 25t \cdot (5 - t)$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · función de altura del V2</summary>

**Interpretación.** Sin la altura inicial, la respuesta es una familia de funciones. Todas predicen los mismos cambios de altura, pero parten de niveles distintos.

**Comprobación.** Al derivar $125t - 25t^2 + C$ recuperamos $125 - 50t$ en m/min. Al evaluar en $t = 0$ queda $C$: vale 0 m solamente bajo el supuesto indicado.

</details>

</details>

## 7. Combustible hasta el primer minuto

> Por cada metro que se mueve, el helicóptero gasta 7 litros de combustible. ¿Cuál de los dos modelos gastó más combustible hasta cumplir el minuto de vuelo?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · combustible hasta el primer minuto</summary>

¿En el primer minuto hay algún tramo de bajada que también gaste combustible?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · combustible hasta el primer minuto</summary>

**Se conoce.** Tenemos las funciones de altura y velocidad de ambos modelos, el intervalo del primer minuto y el consumo de 7 litros por metro.

**Se busca.** El combustible total en litros de cada modelo en ese intervalo.

**Herramienta.** Revisá el signo de la velocidad. La distancia acumula **rapidez** (valor absoluto de la velocidad); si todo el tramo es de subida, coincide con el desplazamiento que da la diferencia de alturas. Multiplicá esos metros por el consumo por metro. Repasá [pasar de tasa a cantidad](../../integrales/index.html#tasa-a-cantidad) y [qué cambia cuando hay signos opuestos](../../integrales/index.html#signos).

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · combustible hasta el primer minuto</summary>

1. Entre los minutos 0 y 1, $V_1(t) = 100 - 50t$ y $V_2(t) = 125 - 50t$ son decrecientes. Al minuto aún valen $50\,\mathrm{m/min}$ y $75\,\mathrm{m/min}$, respectivamente. Por eso son positivas en todo el tramo y no hay bajada.
2. Calculamos $h(1) - h(0)$ para cada modelo y multiplicamos por $7\,\mathrm{L/m}$:

| Modelo | Subida entre 0 y 1 min | Combustible |
| --- | ---: | ---: |
| Primero | $h_1(1) - h_1(0) = 75 - 0 = 75\,\mathrm{m}$ | $75 \cdot 7 = 525\,\mathrm{L}$ |
| V2 | $h_2(1) - h_2(0) = (125 - 25 + C) - C = 100\,\mathrm{m}$ | $100 \cdot 7 = 700\,\mathrm{L}$ |

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · combustible hasta el primer minuto</summary>

**Interpretación.** El V2 gasta más: **700 L** frente a **525 L**. El resultado no requiere fijar su altura inicial: $C$ se cancela.

**Comprobación.** Los $100 - 75 = 25\,\mathrm{m}$ adicionales explican la diferencia: $25 \cdot 7 = 175\,\mathrm{L}$, igual a $700 - 525$.

</details>

</details>

## 8. Comparar velocidades iniciales

> ¿Cuál de los dos modelos inicia su vuelo más rápido?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · comparar velocidades iniciales</summary>

¿«Más rápido al inicio» compara un solo instante o lo que pasa durante todo un tramo?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · comparar velocidades iniciales</summary>

**Se conoce.** Tenemos $V_1(t)$ y $V_2(t)$; el despegue corresponde a $t = 0$.

**Se busca.** La velocidad inicial de cada modelo en m/min.

**Herramienta.** **Evaluá las funciones de velocidad** en el instante inicial. Ya tenemos las tasas instantáneas: no hay que derivarlas otra vez (eso daría aceleración) ni promediar el primer minuto. Para interpretar la tasa al comienzo, [del promedio al instante](../../derivadas/index.html#cambio-instantaneo) explica el significado de la derivada; en el despegue, los tiempos físicos posteriores se acercan por la derecha.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · comparar velocidades iniciales</summary>

1. Para el primer modelo, $V_1(0) = 100 - 50 \cdot 0 = 100\,\mathrm{m/min}$.
2. Para el V2, $V_2(0) = 125 - 50 \cdot 0 = 125\,\mathrm{m/min}$.
3. La diferencia inicial es $125 - 100 = 25\,\mathrm{m/min}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · comparar velocidades iniciales</summary>

**Interpretación.** El V2 inicia más rápido: **125 m/min** frente a **100 m/min**, una diferencia de **25 m/min**.

**Comprobación.** Las dos tasas son positivas, así que las dos describen ascensos, no movimientos en direcciones opuestas. Al restar las funciones de velocidad, sus términos con el tiempo se cancelan y queda la misma diferencia.

</details>

</details>

## 9. Comparar alturas máximas

> ¿Cuál de los dos modelos alcanza mayor altura de vuelo?

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · comparar alturas máximas</summary>

¿Saber cuánto subió cada modelo alcanza para comparar sus alturas si parten de niveles distintos?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · comparar alturas máximas</summary>

**Se conoce.** Tenemos las funciones de velocidad y altura, y la altura máxima del primer modelo.

**Se busca.** Comparar las alturas máximas en metros respecto del mismo nivel de referencia.

**Herramienta.** **Resolvé** cuándo se anula la velocidad del V2 y verificá el paso de subida a bajada. Después **evaluá** su función de altura en ese instante. Son dos preguntas distintas: cuándo ocurre la cima y qué altura tiene. Repasá [interpretar tasas y signos](../../derivadas/index.html#interpretar) y [evaluar o buscar una entrada](../../teoria/index.html#funciones-evaluar-buscar-preim%C3%A1genes-y-encontrar-ra%C3%ADces).

**Supuesto de altura inicial.** El enunciado no da la altura inicial del V2. Para comparar alturas absolutas a partir del mismo nivel, suponemos $C = 0$, como en el inciso 6.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · comparar alturas máximas</summary>

1. El primer modelo alcanza $100\,\mathrm{m}$ a los $2\,\mathrm{min}$ (incisos 4 y 5).
2. Para el V2, $125 - 50t = 0$ da $50t = 125$ y $t = \frac{125}{50} = 2{,}5\,\mathrm{min}$, exactamente 2 min y 30 s. La velocidad es positiva antes y negativa después, así que ese instante es su cima.
3. Con el mismo nivel de partida, $h_2(0) = 0$. Evaluamos:

   $$h_2(2{,}5) = 25 \cdot 2{,}5 \cdot (5 - 2{,}5) = 25 \cdot 2{,}5 \cdot 2{,}5 = 156{,}25\,\mathrm{m}.$$

   La diferencia es $156{,}25 - 100 = 56{,}25\,\mathrm{m}$.

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · comparar alturas máximas</summary>

**Interpretación.** Si despegan al mismo nivel, el V2 alcanza **156,25 m**, frente a **100 m** del primer modelo. Si el nivel inicial del V2 no se fija, sabemos que sube **56,25 m** más desde su propio punto de partida; no podemos concluir cuál llega más alto.

**Comprobación.** Con altura inicial $C$, la cima está a $156{,}25 + C$ metros. Al restar la altura de despegue queda $(156{,}25 + C) - C = 156{,}25\,\mathrm{m}$. Los decimales son exactos.

</details>

</details>

## 10. Costo de cada vuelo completo

> Si el combustible cuesta \$ 1750 por litro, ¿cuál es el costo de vuelo de cada modelo? Ayuda: calcular los metros desplazados para cada modelo y luego determinar el combustible consumido.

<details>
<summary class="notebook-disclosure-accent">Pista conceptual · costo de cada vuelo completo</summary>

¿La bajada deja de contar para el combustible si el helicóptero vuelve al punto de partida?

</details>

<details>
<summary class="notebook-disclosure-accent">Orientación del planteo · costo de cada vuelo completo</summary>

**Se conoce.** Tenemos las funciones de altura y velocidad, el consumo por metro y el precio por litro.

**Se busca.** El costo en pesos de cada vuelo completo, a partir de la distancia en metros y el combustible en litros.

**Herramienta.** **Resolvé** primero la ecuación de regreso para fijar el intervalo. Integrar la **velocidad con signo** acumula desplazamiento; integrar la **rapidez**, $|V(t)|$, acumula distancia. Como el vuelo tiene una sola subida y una sola bajada, podemos obtener esa distancia con las diferencias de altura de cada tramo, tomadas como positivas. El combustible depende de la distancia. Repasá [signos, desplazamiento y distancia](../../integrales/index.html#signos) y [elegir la herramienta](../../integrales/index.html#elegir-herramienta).

**Supuesto de final del vuelo.** Tomamos como final el primer **regreso al nivel de despegue**, no el instante de altura máxima.

**Supuesto de altura inicial.** El enunciado no da la altura inicial del V2. Usamos $C = 0$ para las alturas absolutas, pero la duración y la distancia no dependen de $C$ si regresa a su propio nivel de despegue.

</details>

<details>
<summary class="notebook-disclosure-accent">Resolución completa · costo de cada vuelo completo</summary>

1. Para el primer modelo, el regreso ocurre en $t = 4\,\mathrm{min}$ (inciso 2). Para el V2, la condición de regreso es $h_2(t) = C$. Restamos $C$ y obtenemos $25t \cdot (5 - t) = 0$. Descartamos $t = 0$ (el despegue) y queda $t = 5\,\mathrm{min}$. Si aterrizara a otro nivel, habría que resolver una ecuación distinta.
2. En cada vuelo, restamos la altura inicial a la de la cima para obtener la subida. La bajada cubre la misma cantidad de metros, pues termina al nivel de partida.
3. Sumamos subida y bajada. Multiplicamos la distancia por 7 litros por metro y luego los litros por 1750 pesos por litro:

| Modelo | Distancia: subida + bajada | Combustible a $7\,\mathrm{L/m}$ | Costo a $\text{\$}\,1750/\mathrm{L}$ |
| --- | ---: | ---: | ---: |
| Primero | $100 + 100 = 200\,\mathrm{m}$ | $200 \cdot 7 = 1400\,\mathrm{L}$ | $1400 \cdot 1750 = \text{\$}\,2{.}450{.}000$ |
| V2 | $156{,}25 + 156{,}25 = 312{,}5\,\mathrm{m}$ | $312{,}5 \cdot 7 = 2187{,}5\,\mathrm{L}$ | $2187{,}5 \cdot 1750 = \text{\$}\,3{.}828{.}125$ |

<details>
<summary class="notebook-disclosure-accent">Interpretación y comprobación · costo de cada vuelo completo</summary>

**Interpretación.** El primer vuelo cuesta **\$ 2.450.000** y el del V2 **\$ 3.828.125**, sin redondear. El V2 consume más porque recorre más metros. Ambos tienen un desplazamiento vertical de **0 m**: la bajada cancela la subida en el desplazamiento, pero se suma a ella en la distancia.

**Comprobación.** Al restar altura final menos inicial, el primer modelo da $0 - 0 = 0$ y el V2 da $C - C = 0$, en metros. En cambio, al multiplicar distancia por litros por metro y por pesos por litro se cancelan metros y litros: el resultado queda en pesos, como pide la consigna.

</details>

</details>
