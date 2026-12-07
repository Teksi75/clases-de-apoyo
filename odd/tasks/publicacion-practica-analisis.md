# Publicación de práctica y evaluaciones de Análisis Matemático
Rama de integración limpia, basada en `main` de GitHub Pages; no se publica el DOCX original.

## Specs

- S1: «me parece correcta tu recomendación "recomiendo preparar\n una rama limpia que conserve la transcripción y deje el original en local" realiza la publición»

## Tasks

- T1 · S1 · Preparar cortes y verificar que el archivo original no esté en el historial público · parent · hecho · `952018f`, `769bc9d`, `7007080`, `fd2e037`, `2cd55ff`.
- T2 · S1 · Integrar los PR en la rama de integración y comprobar requisitos del repositorio · parent · hecho · `f3419bb` (PR #64–#67).
- T3 · S1 · Publicar desde `main` y comprobar URL, destinos y anclas · parent · hecho · `246211b` (PR #63).

## Log

- L1: me parece correcta tu recomendación "recomiendo preparar
 una rama limpia que conserve la transcripción y deje el original en local" realiza la publición
- L2: selección exacta del menú: «Cadena en una rama de integración» (`chain_strategy=feature-branch-chain`).
- L3: cortes de 139, 276, 225 y 297 líneas, separados en PR #64–#67. El asistente de aislamiento del verificador no admitió el directorio temporal y no ejecutó la auditoría independiente. Comprobación local exacta superada para cada rama: caminos, todos los objetos y ancestros de la rama pública (sin Word), diez consignas intactas, catálogo consistente. Doce pruebas automatizadas superadas. El árbol final de `main` coincide con el árbol auditado y su historial no contiene el Word ni sus objetos.
- L4: Pages sirve `https://teksi75.github.io/clases-de-apoyo/evaluaciones/analisis-matematico/`. Se comprobaron la portada, los seis destinos con HTTP 200 y las dos anclas desde Teoría. El Word devuelve HTTP 404 y se conserva intacto en la rama local anterior.
