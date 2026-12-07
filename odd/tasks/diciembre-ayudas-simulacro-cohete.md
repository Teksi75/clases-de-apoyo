# Ayudas progresivas en el simulacro y la mesa de diciembre

Base: `origin/main` (`ca21fe2`). Rama `feat/diciembre-ayudas-simulacro-cohete`.

## Specs

- S1: «aplicar el criterio de resolución en https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/ejercicios.html#dron a los otros exámenes que figuran en https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/#ejercicios que son https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/simulacro.html y https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/cohete.html».
- S2: El criterio del piloto del dron es: consigna original intacta; tres despliegues nativos independientes (`Pista conceptual · <tema>`, `Orientación del planteo · <tema>`, `Resolución completa · <tema>`) y, dentro de la resolución, `Interpretación y comprobación · <tema>` como cuarto despliegue; resúmenes con `class="notebook-disclosure-accent"`; enlaces de teoría en la misma pestaña, sin `target`; sin voz ni scripts propios.
- S3: El simulacro conserva su función de transición a la resolución autónoma: el enunciado limpio (`material/texto/examen-simulacro.md`) no se modifica y el solucionario mantiene los diez incisos separados.
- S4: La mesa conserva la fidelidad al examen original: consignas, datos, gráfico, puntajes por inciso y los tres criterios de corrección no se alteran; no se inventan ponderaciones. Las aclaraciones docentes se distinguen de las consignas. El enunciado (`material/texto/mesa-diciembre-cohete.md`) no se modifica.
- S5: Las ayudas deben orientar la elección de estrategia, no solo la ejecución: cada inciso declara qué se conoce, qué se busca y su unidad antes de calcular. Distinguir posición, velocidad, aceleración, acumulación y comportamiento límite.
- S6: Preservar y hacer visibles los supuestos que la auditoría marcó: altura inicial del V2 y final del vuelo (simulacro 6, 9, 10); tiempo de transmisión del mensaje (cohete 3) y duración del aviso V1 (cohete 5).
- S7: Usar las anclas reales de los cuadernos: `derivadas/index.html#cambio-medio`, `#cambio-instantaneo`, `#reglas`, `#cadena`, `#interpretar`, `#practica`; `integrales/index.html#tasa-a-cantidad`, `#reconstruir`, `#reglas`, `#rectangulo-a-integral`, `#signos`, `#instante`, `#elegir-herramienta`; `teoria/index.html#funciones-evaluar-buscar-preimágenes-y-encontrar-raíces`, `#funciones-dominio-codominio-e-imagen`, `#funciones-leer-una-parábola-sin-derivadas`, `#limites-límites-al-infinito-y-asíntotas-horizontales`. Verificar cada ancla antes de enlazarla.
- S8: Mantener sin cambios el resto de los materiales, la navegación, el control de tamaño, Pandoc/MathML y las rutas relativas compatibles con GitHub Pages. No tocar `evaluaciones/diciembre/ejercicios.md`, `assets/shared/`, los cuadernos ni los enunciados.
- S9: Verificar con pruebas del contrato público (consignas y puntajes intactos, despliegues cerrados, anclas reales, comprobación separada) y en Chromium (teclado, estado accesible, reflujo a 320 px con 160 %).
- S10: «Hacerlo ahora en este hilo». La publicación requiere la aprobación posterior del responsable sobre la vista previa.

## Tasks

- T1 · S2, S3, S5–S8 · simulacro: diez incisos con ayudas progresivas · worker · commit pendiente
- T2 · S2, S4–S8 · mesa del cohete: siete incisos con ayudas progresivas · worker · commit pendiente
- T3 · S9–S10 · verificación y vista previa · inline · commit pendiente
## Log

- L1 · «la rama de integlares ya concluúdo su trbajo chequea como seguir» (mensaje del responsable; la rama de Integrales se fusionó en el PR #81 y se publicó en el PR #82, `main` en `ca21fe2`).
- L2 · «Queda como trabajo pendiente para otro hilo aplicar el criterio de resolución en https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/ejercicios.html#dron a los otros exámenes que figuran en https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/#ejercicios que son https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/simulacro.html y https://teksi75.github.io/clases-de-apoyo/evaluaciones/diciembre/cohete.html».
- L3 · Decisión del responsable: «Hacerlo ahora en este hilo».
- L4 · Dependencia resuelta: el cuaderno de Integrales ya existe con anclas verificables, así que los incisos de acumulación pueden enlazar teoría real. No hay trabajo paralelo sobre `evaluaciones/diciembre`; el único PR abierto es #42 (fluidos).
- L5 · Verificación: 7 pruebas del simulacro y 5 de la mesa en verde, más las 6 de práctica y la sincronización de los seis HTML. En Chromium, 40 y 28 desplegables con 10 y 7 comprobaciones anidadas; la conclusión permanece oculta hasta abrir la comprobación; 17 y 10 enlaces de teoría relativos y en la misma pestaña; sin desborde a 320 px con 160 %. Los enunciados limpios, el piloto del dron, los estilos compartidos y el generador no cambiaron. Se corrigió el rótulo de las siglas (V1) para no degradarlas a minúscula.
