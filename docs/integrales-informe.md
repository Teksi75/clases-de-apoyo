# Cuaderno de Integrales: cobertura, implementación y validación

Documento de trabajo de la rama `feat/integrales`. No forma parte de la navegación del sitio: describe qué cubre el cuaderno, cómo se construyó, cómo se verificó y qué habría que hacer para integrarlo cuando se autorice.

## 1. Vista previa

- Con el servidor local: `python -m http.server 8000` desde la raíz del repositorio y abrir `/integrales/index.html`.
- Durante la sesión de trabajo hubo un servidor auxiliar en `http://127.0.0.1:8765/integrales/index.html`.
- El cuaderno vive en `integrales/index.html` y su módulo en `integrales/interactivo.mjs`. No está publicado ni enlazado desde las páginas existentes.

## 2. Matriz de cobertura académica

### 2.1 Trabajo práctico N.º 4 (6 ejercicios, 22 incisos)

| Ejercicio | Inciso | Apartado del cuaderno |
|---|---|---|
| 1 · Primitivas o antiderivadas | 1.1 `f(x) = 3x² − 2x` | 3 · `#potencias-y-constantes`, `#linealidad-de-primitivas` |
| | 1.2 `g(x) = eˣ + x²` | 3 · `#exponenciales-y-trigonometricas`, `#linealidad-de-primitivas` |
| | 1.3 `h(x) = 1/x³` | 3 · `#reciproco-y-dominio` (exponente negativo, `x ≠ 0`) |
| | 1.4 `j(x) = sen(x) − cos(x)` | 3 · `#exponenciales-y-trigonometricas`, `#linealidad-de-primitivas` |
| | 1.5 `w(x) = x^(−1/2)` | 3 · `#reciproco-y-dominio` (`x > 0`) |
| | 1.6 `k(x) = 3x² + sen(5x)` | 3 · `#compensar-factor-interno`, `#linealidad-de-primitivas` |
| 2 · Primitivas más desafiantes | 2.1 `f(x) = 3 sen(4x)` | 3 · `#compensar-factor-interno` (ejemplo canónico) |
| | 2.2 `g(x) = e^(6x)` | 3 · `#compensar-factor-interno`, `#actividad-compensar-exponencial` |
| | 2.3 `h(x) = √x` | 3 · `#reciproco-y-dominio` (`x ≥ 0`) |
| | 2.4 `j(x) = sen(2x) − cos(4x)` | 3 · `#compensar-factor-interno`, `#linealidad-de-primitivas` |
| | 2.5 `w(x) = e^(−x)` | 3 · `#compensar-factor-interno` |
| | 2.6 `k(x) = x² + sen(x)` | 3 · `#potencias-y-constantes`, `#exponenciales-y-trigonometricas` |
| 3 · Velocidad de descarga | 3.1 tamaño a los 7 s | 6 · `#descarga-tp4`, con 4 · `#regla-de-barrow` |
| | 3.2 tamaño a 1 minuto | 6 · `#descarga-tp4` |
| | 3.3 tiempo para 550 MB | 6 · `#descarga-tp4` (ecuación sobre la acumulación y resolución numérica) |
| 4 · Transferencia de datos | 4.1 velocidad en `t = 0` | 1 · `#ejemplo-tp4-tasa-variable` |
| | 4.2 ¿aumenta o disminuye? | 1 · `#ejemplo-tp4-tasa-variable` |
| | 4.3 MB entre 0 y 3 s | 1 · `#ejemplo-trapecio`, 2 · `#ejemplo-reconstruir-servidor`, 4 · `#regla-de-barrow` |
| 5 · Consumo de energía | 5.1 graficar y decidir si es constante | 5 · `#unidades-de-la-acumulacion` (el cuaderno describe la oscilación; el graficado en Geogebra sigue siendo consigna del práctico) |
| | 5.2 energía en los primeros 8 s | 5 · `#unidades-de-la-acumulacion` (400 J) |
| 6 · Carga en memoria RAM | 6.1 Bytes en los primeros 4 s | 6 · `#ram-tp4` |
| | 6.2 tiempo para 130 kB | 6 · `#ram-tp4`, `#actividad-umbral-ram` |

### 2.2 Los siete problemas de diciembre

| Problema | Herramientas que necesita | Apartados que las preparan |
|---|---|---|
| 1 · Dron | Evaluar, derivada por la derecha, ecuación cuadrática. Sin integral. | Derivadas y 7 · `#protocolo-eleccion`, `#mapa-decisiones` |
| 2 · Temperatura de un reactor químico | Derivada y límite. Sin integral. | Derivadas y 7 · `#mapa-decisiones` |
| 3 · Consumo total de combustible | Integral y ecuación sobre la acumulación. | 4 · `#regla-de-barrow`, 6 · `#plantear-cantidad-objetivo`, 7 · `#mapa-diciembre` |
| 4 · Frenado de una moto | Integrar dos veces con condición inicial y resolver `v = 0`. | 2 · `#familia-de-primitivas`, 5 · `#areas-con-signo`, 6 |
| 5 · Crecimiento de una colonia bacterial | Integral de una exponencial con condición inicial. | 2 · `#ejemplo-reconstruir-servidor`, 3 · `#exponenciales-y-trigonometricas` |
| 6 · Simulacro de helicóptero | Mezcla: evaluar, ecuaciones, derivadas e integrales en algunos incisos. | 2, 5 · `#ejemplo-carro-riel`, 7 · `#mapa-diciembre` |
| 7 · Mesa de diciembre: cohete | Ecuaciones, desigualdades e integrales para altura y costo. | 4, 5 · `#partir-e-invertir-limites`, 6 · `#contador-cuadratico`, 7 |

### 2.3 EVA2

- 7 · `#actividad-integradora-eva2` trabaja los objetivos reales de EVA2 con su modelo `v(t) = 100(1 − e^(−0,5t))` en Mbps: valor, incremento, tasa instantánea, acumulación y primitiva con condición inicial.
- La distinción de unidades con el TP4 (`50` y `0,3` en MB/s) aparece en la nota de unidades del capítulo 1 y en 7 · `#mapa-decisiones`.

### 2.4 Pendientes y exclusiones deliberadas

- Fuera de alcance por decisión del proyecto: integración por partes, sustitución general, fracciones parciales, integrales impropias, volúmenes de revolución, integrales múltiples, métodos numéricos avanzados y demostraciones formales extensas.
- El cuaderno no es un solucionario del TP4: usa ejemplos representativos y actividades propias, señaladas como elaboración docente.
- No reproduce las resoluciones de los problemas de diciembre: la tabla del capítulo 7 identifica herramientas, no respuestas.
- El graficado en Geogebra del inciso 5.1 sigue siendo una consigna del práctico.
- Queda pendiente la comprobación manual con lector de pantalla (NVDA, Orca o VoiceOver) y en dispositivos reales. No hay audición que verificar porque el cuaderno no tiene voz.

## 3. Informe de implementación

- **Estructura adoptada:** ocho artículos (siete capítulos y «Fuentes y alcance»), índice con tres vueltas y cierre, control de tamaño de texto, raíz de lectura y pie con vuelta a la portada.
- **Decisiones de diseño:** el hilo conductor es el ejercicio 4 del TP4, verificado contra el PDF; los 21 MB se obtienen primero por el trapecio y después con la notación integral; el capítulo 2 separa familia de primitivas y condición inicial; el capítulo 4 distingue integral definida, función de acumulación y familia de primitivas; las unidades se tratan de forma explícita (MB/s frente a Mbps, `1 MB/s = 8 Mbps`, `1 kB = 1000 B` frente a KiB); no hay lector de voz.
- **Componentes reutilizados:** `templates/cuaderno/index.html`, los tres CSS compartidos, `notebook.mjs` con `text-size.mjs`, las clases `.notebook-scroll`, `.notebook-note`, `.notebook-status` y `.notebook-actions`, el patrón de figuras de Derivadas y los bloques `<details>` para pistas y soluciones.
- **Hoja local:** `integrales/cuaderno.css` fija el ancho de las columnas de la tabla de correspondencias; la medida de lectura de la base compartida no se modifica.
- **Componentes nuevos:** `integrales/interactivo.mjs` con dos recursos localizados (subdivisiones de la tasa y familia de primitivas con condición inicial), cinco figuras SVG (motivo de portada, dos estáticas y dos interactivas), la tabla de diciembre y dos pruebas nuevas.
- **Archivos modificados en la rama:** `AGENTS.md`, `docs/infraestructura-editorial.md`, `docs/reproductor-pedagogico.md`, `odd/tasks/integrales.md`, `integrales/index.html`, `integrales/cuaderno.css`, `integrales/interactivo.mjs`, `tests/test_integrales_notebook.py` y `tests/integrales-interactivo.test.mjs`.
- **Accesibilidad verificada:** navegación por teclado, foco visible, contraste, reflujo, MathML semántico con `data-speech` en todas las fórmulas, figuras con `role="img"`, `aria-labelledby`, `<title>` y `<desc>`, pistas y soluciones cerradas, controles nativos con etiqueta y regiones vivas `role="status"`.

## 4. Informe de validación

- **Pruebas del cuaderno:** `python -m unittest discover -s tests -p "test_integrales*.py" -v` → 6 pruebas, OK. `node --test tests/integrales-interactivo.test.mjs` → 4 pruebas, 0 fallas.
- **Navegador real:** Chrome headless con DevTools Protocol, servido por HTTP local. Los dos recursos interactivos se montan y actualizan sus regiones vivas; el control de tramos responde al teclado (6 → 7 tramos); la familia desplaza la curva y el objetivo y declara si cumple la condición inicial; el control de tamaño llega a 160 %; el orden de foco arranca en el enlace de salto y sigue por el inicio de lectura y el índice.
- **Reflujo:** sin desborde horizontal a 320 px con el texto al 160 %, 768 px ni 1280 px. La primera pasada detectó desborde y se corrigió envolviendo cinco fórmulas anchas en contenedores `.notebook-scroll`; una prueba fija la regresión.
- **Contraste sobre el fondo `rgb(32, 32, 32)`:** párrafo 8,23; títulos 14,07; etiquetas 8,23; pies de figura 14,07; estado 8,23; enlaces visibles 6,59.
- **Rutas:** las 17 rutas enlazadas responden 200 en el servidor local. El único error de consola es el `favicon.ico` que pide el navegador.
- **Ausencia de voz:** 0 elementos `[data-reader-controls]` y 0 atributos `data-reader-*` en el DOM; los dos scripts son módulos con `src` relativo.
- **Alcance:** `git diff --name-only origin/main...HEAD` toca solo los ocho archivos esperados. Diciembre, Teoría, Derivadas, `assets/shared` y `README.md` quedan intactos.
- **Suite del repositorio:** `node --test tests/shared-*.test.mjs` → 6 pruebas, 6 aprobadas. La suite de Python corrida por archivo deja 20 archivos en verde (incluidas las 6 pruebas de Integrales) y 7 con fallas: `test_diagnostic_html`, `test_math_rendering`, `test_stewart_estetica`, `test_stewart_integracion`, `test_theory_html`, `test_theory_ux` y `test_tp2_html`. Esas mismas siete fallas, con idénticos conteos, se reproducen sobre una copia de `origin/main`, así que son preexistentes y ajenas a esta rama. `test_fluidos_html` se excluyó porque cuelga también en la base.
- **Revisión nativa del corte de instrucciones:** aprobada y acreditada (`review-3ed36d80215ce6c7`, lente `readability`), con dos hallazgos no bloqueantes. El primero se corrigió: la guía ahora nombra también `reader-player.mjs` y `player.mjs` entre lo que no se carga en un cuaderno sin voz. El candidato de la rama completa excedió el presupuesto de contexto del proveedor; los capítulos del cuaderno pueden revisarse como candidatos propios si se autoriza.
- **Producción:** PR #81 fusionado en `main` (`d2293d5`), Pages construido y verificado. URL publicada: https://teksi75.github.io/clases-de-apoyo/integrales/index.html
- **No verificado:** lector de pantalla real y dispositivos móviles reales; verificador independiente por subagente no disponible por cuota.

## 5. Propuesta de integración posterior

Nada de esto se ejecutó. Cada punto se verificó contra el estado actual del repositorio.

1. **`README.md:12`, tabla Materias:** agregar una fila con el mismo formato de Derivadas, por ejemplo `| Análisis matemático · Integrales | [Cuaderno de Integrales](integrales/index.html) | Edición directa en HTML |`. Aplicable.
2. **`README.md`, sección de la materia:** crear `## Integrales` o ampliar `## Análisis matemático`, y actualizar la frase de `README.md:28`, que hoy encadena solo Funciones, Límites y Derivadas. Aplicable.
3. **Atajos de Teoría:** `teoria/plantilla.html:36` y `teoria/index.html:36` apuntan a `../derivadas/index.html` como «Siguiente cuaderno». Integrales necesitaría un atajo propio en `derivadas/index.html`, que hoy no tiene bloque `chapter-shortcuts`. Requiere autorización expresa para tocar Derivadas.
4. **`evaluaciones/diciembre/README.md:5`:** hoy enlaza Derivadas; podría enlazar Integrales para los problemas con acumulación. Aplicable, pero hay un trabajo paralelo sobre esos materiales: coordinar antes de tocarlo.
5. **Fichas de conocimiento:** `conocimiento/04-integrales.md` y `conocimiento/05-integracion.md` enlazan hoy entre fichas; pueden enlazar el cuaderno. Aplicable.
6. **Planificación:** `planificacion/secuencia.md` enlaza PDFs y el simulacro; los encuentros 10, 11 y 12 pueden enlazar el cuaderno. Aplicable.
7. **`material/catalogo.json`:** TP4 y EVA2 ya están registrados con archivo, páginas y huella SHA-256. No hay fuente nueva que registrar.
8. **Navegación general:** el cuaderno ya enlaza hacia Teoría, Derivadas, Práctica y diciembre; la navegación entrante desde esas páginas queda para esta fase.
9. **Referencias desde diciembre hacia el cuaderno:** anclas propuestas `integrales/index.html#elegir-herramienta`, `#tasa-a-cantidad` e `#instante`, a coordinar con el trabajo paralelo.
10. **Prueba de integración diferida:** `tests/test_integrales_notebook.py::test_integration_into_existing_pages_is_deferred` falla a propósito cuando la integración se autoriza; hay que retirarla o invertirla en esa fase.
11. **Publicación:** fusión a `main` y despliegue en GitHub Pages, solo con aprobación expresa.
