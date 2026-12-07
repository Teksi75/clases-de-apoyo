# Auditoría de diciembre y piloto del dron

Base: `origin/main` (`10c503d`). Rama aislada; no integrar, enviar ni publicar.

## Specs

- S1: «Revisa los 34 incisos distribuidos entre los ejercicios adicionales, el simulacro y la mesa de diciembre.» «Distingue entre errores efectivos, oportunidades de mejora, dependencias pendientes y propuestas opcionales.»
- S2: «Limita la primera implementación a los cuatro incisos del ejercicio del dron.» «Conserva las notaciones originales.» «En el despegue, el incremento temporal admisible es positivo. Por lo tanto, la velocidad inicial del modelo físico se interpreta mediante un límite por la derecha.» «Si se utiliza la derivada ordinaria de la extensión polinómica, distingue explícitamente esa extensión algebraica del dominio físico del problema.»
- S3: «Implementa un mecanismo piloto de revelación progresiva de ayudas en el ejercicio del dron.» «Nivel 1. Intento autónomo»; «Nivel 2. Pista conceptual»; «Nivel 3. Orientación del planteo»; «Nivel 4. Resolución desarrollada»; «Nivel 5. Interpretación y comprobación». «Permite consultar directamente la resolución completa cuando el estudiante utilice la página como solucionario.» En el piloto, el nivel 5 es un despliegue propio dentro de la resolución completa.
- S4: «Utiliza referencias directas a los apartados pertinentes de los cuadernos existentes.» «Verifica las anclas reales en el código. No inventes rutas ni identificadores de apartados.» «Facilita el regreso al ejercicio desde el cual se consultó la teoría, reutilizando los mecanismos de navegación existentes.» «No sustituyas automáticamente el gráfico existente ni dupliques el desarrollado en la teoría.»
- S5: «Como parte del piloto, incorpora una nueva actividad de transferencia complementaria que permita aplicar las estrategias estudiadas en el ejercicio del dron.» «No indicar anticipadamente la herramienta matemática que debe utilizarse.» «Solicitar elegir y justificar una estrategia.» «Mantener la pista y la solución inicialmente ocultas.»
- S6: «No agregar ni activar lectura en voz alta en los materiales de práctica y evaluación.» «Comprueba que las ayudas progresivas comuniquen correctamente su estado expandido o contraído.» «Verifica que las soluciones ocultas no queden expuestas anticipadamente mediante tecnologías de asistencia.» El lector de voz queda fuera de esta sección: su retiro fue deliberado y no se implementará. La compatibilidad con lectores de pantalla sigue siendo un requisito de accesibilidad.
- S7: «Preparar una vista previa funcional que permita revisar las mejoras y compararlas con la versión publicada.» «Finaliza la tarea con la vista previa y el informe, dejando la extensión, integración y publicación pendientes de aprobación explícita.»

## Tasks

- T1 · S1 · informe de auditoría y continuación validado (17 + 10 + 7, enlaces y comprobaciones) · inline · `a4dd538`
- T2 · S2–S6 · ayudas, transferencia y pruebas públicas RED/GREEN · worker acotado y verificación inline · `d7a7309` · observaciones de revisión: L7
- T3 · S6–S7 · Chromium, vista previa y verificaciones focalizadas aprobados · inline · evidencia en el commit de cierre de este registro

## Log

- L1 · «Refinamiento pedagógico de Práctica y evaluaciones de Análisis Matemático»: «La presente etapa comprende una auditoría general y una implementación piloto limitada al ejercicio del dron. No implica modificar masivamente el material ni publicar los cambios.»
- L2 · Revisión previa: cotejo de 17 + 10 + 7 incisos; PDF de ejercicios, transcripción disponible del simulacro, foto de la mesa, soluciones, teoría, guía y anclas. La rama incorpora por avance rápido `10c503d` (PR #79), que coincide con lo observado en Derivadas publicado y retira su voz independientemente del piloto. No se editarán los cuadernos ni sus controles.
- L3 · Límites de unidades locales: `a4dd538` (auditoría), `d7a7309` (piloto autocontenido, HTML generado y pruebas); la forma de entrega pública queda fuera del alcance. Assess del piloto: riesgo nativo medio; revisión adicional no requerida.
- L4 · Chromium a 320 px y 160 %, teclado, árbol accesible, enlaces y regreso comprobados. No equivale a una prueba manual con lector de pantalla.
- L5 · 150 pruebas Python con UTF-8 y resolución del Pandoc instalado; 67 pruebas Node aprobadas y dos fallos de Fluidos reproducidos en `10c503d`. Los seis HTML están sincronizados y Pages sigue sirviendo el solucionario original.
- L6 · «el lector de voz ha sido sacado por un pedido deliberado para esta sección del proyecto no será implementado». El retiro es definitivo para esta sección: no se agrega, no se restaura y no se propone como pendiente.
- L7 · «soluciona las Observaciones informativas y luego publica en producción». R2-001, R2-002 y R2-003 corregidas. Para R3-001 se eligió «Comprobación aparte»: la interpretación y comprobación de cada inciso del dron es un despliegue propio dentro de la resolución completa. La actividad de transferencia conserva su resolución con la comprobación incluida.
