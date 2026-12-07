---
published: false
---
# Solucionario · Examen simulacro de diciembre: Helicópteros

[Guía para empezar](README.md) · [Enunciado completo del simulacro](../../material/texto/examen-simulacro.md).

La altura del primer helicóptero, que llamaremos `h₁`, es `h₁(t) = 25t · (4 − t)`. La letra `t` indica el tiempo desde el inicio del vuelo, medido en **minutos**, y `h₁(t)` indica la altura en **metros** en ese instante. Vamos a usar tres ideas:

- **Altura:** para saber a qué altura está el helicóptero, reemplazamos `t` por el tiempo que nos interesa.
- **Velocidad vertical:** para saber qué tan rápido cambia la altura en un instante, usamos su **derivada**. Escribimos `h₁′(t)` y la medimos en metros por minuto (`m/min`). Si es positiva, el helicóptero sube; si es negativa, baja.
- **Distancia recorrida:** contamos todos los metros de subida y todos los de bajada, aunque al final el helicóptero vuelva al punto de partida.

## 1. Comparar dos alturas

> El altímetro registró dos medidas: una al minuto de ascender y otra dos minutos después de la primera. ¿Cuál de las dos indica mayor altura? (0,5 puntos).

**Pista.** El segundo registro no es en el minuto 2: pasan dos minutos **desde el primero**.

**Resolución.** El primero se tomó en `t = 1` y el segundo en `t = 1 + 2 = 3`.

- Primer registro: `h₁(1) = 25 · 1 · (4 − 1) = 75 m`.
- Segundo registro: `h₁(3) = 25 · 3 · (4 − 3) = 75 m`.

**Respuesta y comprobación.** Ninguna medida es mayor: las dos indican **75 m**. Los factores `1` y `3` aparecen en orden inverso, pero su producto es el mismo.

## 2. Alerta al tocar el suelo

> Una bocina de alerta suena en la cabina cuando el helicóptero toca el suelo. Determinar cuándo suena la alerta.

**Pista.** Buscá cuándo la altura vale cero y distinguí el despegue del regreso al suelo.

**Resolución.** Planteamos `25t · (4 − t) = 0`. Para que un producto sea cero, al menos uno de sus factores debe ser cero. Como `25` no es cero, quedan dos posibilidades:

- `t = 0`: es el comienzo del vuelo, cuando el helicóptero todavía está en el suelo.
- `4 − t = 0`, es decir, `t = 4`: es el regreso al suelo después de volar.

**Respuesta y comprobación.** La alerta de aterrizaje suena a los **4 min**: `h₁(4) = 25 · 4 · 0 = 0 m`. Entre los minutos 0 y 4, tanto `t` como `4 − t` son positivos, así que no toca el suelo antes.

## 3. Comparar velocidades a los 60 y a los 90 segundos

> ¿Cuándo asciende más rápido: a los 60 segundos o a los 90 segundos de iniciado el vuelo?

**Pista.** Pasá los segundos a minutos dividiendo por 60. Compará velocidades, no alturas.

**Resolución.** Los 60 segundos son `60/60 = 1 min` y los 90 segundos son `90/60 = 1,5 min`. Al desarrollar el producto, `h₁(t) = 100t − 25t²`. Para derivar, el término `100t` aporta `100` y `−25t²` aporta `−25 · 2t = −50t`. Por tanto, la velocidad vertical del primer helicóptero es `V₁(t) = h₁′(t) = 100 − 50t`.

- A los 60 s: `V₁(1) = 100 − 50 · 1 = 50 m/min`.
- A los 90 s: `V₁(1,5) = 100 − 50 · 1,5 = 25 m/min`.

**Respuesta y comprobación.** Asciende más rápido a los **60 s**. Ambas velocidades son positivas (en ambos instantes sube) y `50 m/min` es el doble de `25 m/min`.

## 4. Instante de altura máxima

> Según la función, el helicóptero asciende y desciende. Determinar cuándo alcanza la altura máxima.

**Pista.** Buscá el instante en que la velocidad cambia de positiva a negativa. Que sea cero no basta por sí solo para asegurar un máximo.

**Resolución.** Igualamos la velocidad a cero: `100 − 50t = 0`, por lo que `50t = 100` y `t = 2 min`.

**Respuesta y comprobación.** Llega a la altura máxima a los **2 min**. Antes de ese instante `100 − 50t > 0` y sube; después `100 − 50t < 0` y baja. El cambio ocurre dentro del vuelo, entre los minutos 0 y 4.

También podés hallar ese instante sin derivar: corresponde al vértice de la parábola. Repasá [cómo leer una parábola sin derivadas](../../teoria/index.html#funciones-leer-una-par%C3%A1bola-sin-derivadas).

## 5. Altura máxima

> Determinar cuántos metros como máximo ascendió el helicóptero.

**Pista.** Ya sabés **cuándo** llega más alto. Usá ese tiempo en la función de altura para hallar **cuánto** ascendió.

**Resolución.** `h₁(2) = 25 · 2 · (4 − 2) = 100 m`. Como `h₁(0) = 0 m`, la subida desde el punto de partida es `100 m − 0 m = 100 m`.

**Respuesta y comprobación.** Ascendió **100 m**. El resultado supera los `75 m` medidos tanto antes de la cima (minuto 1) como después (minuto 3). Todavía no contamos la bajada.

## 6. Función de altura del V2

> El fabricante creó un nuevo modelo de helicóptero, el V2. Su velocidad de ascenso está dada por `V₂(t) = 125 − 50t`. Determinar la función que modela su altura.

**Pista.** Buscá una función cuya derivada sea `125 − 50t`. Este procedimiento se llama **integrar**. La velocidad dice cómo cambia la altura, no desde qué altura empieza.

**Resolución.** Llamamos `h₂(t)` a la altura del V2. Una función que al derivar da `125` es `125t`; otra que al derivar da `−50t` es `−25t²`. Podemos sumar una constante `C` (una altura fija en metros) sin alterar la velocidad, porque la derivada de una constante es cero. Así, `h₂(t) = 125t − 25t² + C`, con `C = h₂(0)`.

**Supuesto de altura inicial.** El enunciado no da la altura inicial del V2. Para comparar alturas absolutas, suponemos que también despega desde `0 m`: `h₂(0) = 0 m`. Con ese supuesto, `C = 0`.

**Respuesta y comprobación.** Con ese punto de partida, **`h₂(t) = 125t − 25t² = 25t · (5 − t)`**, en metros. En `t = 0` vale `0 m`, y al derivarla recuperamos `125 − 50t` en `m/min`. Sin el supuesto, la respuesta es la familia de funciones con `C` sin determinar.

## 7. Combustible hasta el primer minuto

> Por cada metro que se mueve, el helicóptero gasta 7 litros de combustible. ¿Cuál de los dos modelos gastó más combustible hasta cumplir el minuto de vuelo?

**Pista.** Primero calculá cuántos metros recorrió cada modelo. Entre `t = 0` y `t = 1`, ambas velocidades son positivas: toda la distancia recorrida en este tramo es subida.

**Resolución.** Restamos la altura inicial a la altura al minuto de vuelo y multiplicamos el resultado por `7 L/m` (litros por metro).

| Modelo | Subida entre 0 y 1 min | Combustible |
| --- | ---: | ---: |
| Primero | `h₁(1) − h₁(0) = 75 − 0 = 75 m` | `75 · 7 = 525 L` |
| V2 | `h₂(1) − h₂(0) = (125 − 25) − 0 = 100 m` | `100 · 7 = 700 L` |

**Respuesta y comprobación.** El **V2** gasta más: **700 L** frente a **525 L**. Los `25 m` adicionales explican la diferencia de `25 · 7 = 175 L`. Si cambiara su altura inicial `C`, se sumaría a ambas alturas del V2 y se cancelaría al restarlas.

## 8. Comparar velocidades iniciales

> ¿Cuál de los dos modelos inicia su vuelo más rápido?

**Pista.** «Inicia» significa `t = 0`. Usá las funciones de velocidad en ese instante.

**Resolución.** `V₁(0) = 100 − 50 · 0 = 100 m/min` y `V₂(0) = 125 − 50 · 0 = 125 m/min`.

**Respuesta y comprobación.** El **V2** inicia más rápido, por **25 m/min**. Las dos velocidades iniciales son positivas, así que la diferencia compara ritmos de ascenso, no direcciones opuestas.

## 9. Comparar alturas máximas

> ¿Cuál de los dos modelos alcanza mayor altura de vuelo?

**Pista.** No tienen por qué llegar a su propia cima al mismo tiempo. Para el V2, buscá primero cuándo se anula `V₂(t)`.

**Resolución.** El primer modelo alcanza `100 m` a los `2 min` (incisos 4 y 5). Para el V2, `125 − 50t = 0` da `t = 125/50 = 2,5 min`, que equivale exactamente a 2 min y 30 s. Su velocidad es positiva antes y negativa después, así que ahí está su cima. Con `h₂(0) = 0`, su altura en ese instante es:

`h₂(2,5) = 25 · 2,5 · (5 − 2,5) = 25 · 2,5 · 2,5 = 156,25 m`.

**Respuesta y comprobación.** Si ambos despegan del mismo nivel, el **V2** alcanza mayor altura: **156,25 m** frente a **100 m**, una diferencia de **56,25 m**. Sin fijar la altura inicial del V2, podemos afirmar que sube `56,25 m` más desde su propio punto de partida, pero no comparar las alturas absolutas sin ese dato. Los decimales usados aquí son exactos, no aproximaciones.

## 10. Costo de cada vuelo completo

> Si el combustible cuesta $ 1750 por litro, ¿cuál es el costo de vuelo de cada modelo? Ayuda: calcular los metros desplazados para cada modelo y luego determinar el combustible consumido.

**Pista.** El **desplazamiento con signo** es altura final menos altura inicial: la subida suma y la bajada resta. El combustible depende de la **distancia total**: los metros de la bajada se suman a los de la subida.

**Resolución.** Para calcular el vuelo completo, tomamos como final el **regreso al nivel de despegue**. Para el primer modelo ese regreso al suelo ya se encontró en `t = 4 min`. Para el V2, con `h₂(0) = 0`, resolvemos `25t · (5 − t) = 0`: descartamos `t = 0` (el despegue) y obtenemos `t = 5 min`. El supuesto sobre dónde termina el vuelo es distinto del supuesto `h₂(0) = 0`: si el V2 empezara a una altura `C` y regresara a ese mismo nivel, la ecuación sería `h₂(t) = C` y también volvería a los 5 min. Si aterrizara a otro nivel, habría que determinar otro final.

| Modelo | Distancia: subida + bajada | Combustible a `7 L/m` | Costo a `$ 1750/L` |
| --- | ---: | ---: | ---: |
| Primero | `100 + 100 = 200 m` | `200 · 7 = 1400 L` | `1400 · 1750 = $ 2.450.000` |
| V2 | `156,25 + 156,25 = 312,5 m` | `312,5 · 7 = 2187,5 L` | `2187,5 · 1750 = $ 3.828.125` |

**Respuesta y comprobación.** El primer vuelo cuesta **$ 2.450.000** y el del **V2 cuesta $ 3.828.125**, sin redondear. Ambos terminan donde empezaron en altura: el desplazamiento con signo es **0 m** en cada caso, pero la distancia recorrida es el doble de la subida. Como el V2 sube y baja más metros, consume más litros y cuesta más.
