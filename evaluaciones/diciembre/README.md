# Matemática · Solucionario de diciembre

Elegí un enunciado e intentá el primer paso. Si no sabés por dónde empezar, leé solo la **pista**. Después podés seguir la resolución y usar la **comprobación** para revisar tu respuesta. No hace falta resolver los materiales en orden.

Si querés repasar cómo pasar de una tasa media a una instantánea e interpretar el resultado con sus unidades, empezá por el [cuaderno de Derivadas](../../derivadas/index.html). Para los problemas que piden acumular una tasa —combustible, frenado, colonia bacterial y parte del cohete—, el [cuaderno de Integrales](../../integrales/index.html#elegir-herramienta) trae las herramientas y el criterio para elegirlas. Después, elegí un enunciado para ponerlo en práctica.

| Material | Para intentar | Para revisar |
| --- | --- | --- |
| Ejercicios adicionales: dron, reactor, auto, moto y colonia | [Enunciados](../../material/texto/ejercicios-diciembre.html) | [17 incisos resueltos](ejercicios.html) |
| Simulacro: dos modelos de helicóptero | [Enunciado](../../material/texto/examen-simulacro.html) | [10 incisos resueltos](simulacro.html) |
| Mesa de diciembre: lanzamiento de un cohete | [Enunciado y gráfico](../../material/texto/mesa-diciembre-cohete.html) | [7 incisos resueltos](cohete.html) |

## Si estás empezando: qué herramienta elegir

Antes de hacer cuentas, anotá **qué buscás y en qué unidad**. Las cuatro preguntas siguientes se parecen, pero no piden lo mismo.

| Si te preguntan… | La idea | Un ejemplo chico |
| --- | --- | --- |
| ¿Cuánto vale en ese momento? | **Evaluar:** sustituí la entrada en la fórmula. `h(2)` se lee «la altura a los dos». | Si `h(t) = 3t`, entonces `h(2) = 6` metros cuando `t` está en segundos. |
| ¿Qué tan rápido cambia justo ahí? | **Derivar:** calculá la tasa instantánea. Imaginá que medís el cambio en intervalos cada vez más cortos. La prima (`′`) indica derivada. | Si una altura sube siempre `3 m` por segundo, su derivada es `3 m/s`. Si la velocidad cambia, la derivada de la altura puede ser distinta en cada instante. |
| ¿Cuánto se juntó durante un intervalo? | **Integrar:** sumá los aportes de la tasa a lo largo del tiempo. Si la tasa varía, no alcanza con multiplicar su valor inicial por la duración. | Una tasa constante de `3 L/h` durante `2 h` acumula `6 L`. La unidad `h` se cancela. |
| ¿A qué valor se acerca? | **Tomar un límite:** mirá la tendencia, aunque la función no llegue nunca a ese valor. | `1/t` vale `0,1` en `t = 10` y `0,01` en `t = 100`. Se acerca a cero cuando `t` crece. |

**Probá antes de seguir:** si tenés la velocidad de un vehículo en `m/s` y querés saber cuántos metros avanzó entre dos instantes sin cambiar de sentido, ¿te sirve derivar o integrar? Usá las unidades para decidir.

**Para comprobar:** integrar. Estás acumulando velocidad durante un intervalo: `(m/s) · s = m`. Derivar la velocidad daría aceleración, en `m/s²`, no metros.

Al terminar un inciso, probá explicarlo en voz alta: «Buscaba ___, usé ___ porque ___, y comprobé el resultado con ___».
