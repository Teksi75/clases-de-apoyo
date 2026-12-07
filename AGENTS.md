# Clases de Apoyo — instrucciones del repositorio

## Trabajos nuevos

- Partí de [`templates/cuaderno/index.html`](templates/cuaderno/index.html) o reutilizá directamente los recursos de [`assets/shared/`](assets/shared/). La identidad editorial del cuaderno, los tokens compartidos y la accesibilidad son obligatorios. Tomá Fluidos como referencia editorial y Teoría como referencia gráfica, no como dependencias de las páginas nuevas.
- Conservá la paleta, la tipografía de sistema y el ancho de lectura definido en los estilos compartidos. Usá una portada editorial con masthead, disciplina, título, subtítulo, propósito pedagógico, entrada a la lectura y datos de edición. Dibujá un motivo SVG original y correcto para cada materia; no reutilices la parábola de Teoría por defecto.
- Incluí los controles compartidos de tamaño (reducir, aumentar, leer el valor y restablecer). El lector de voz (reproducir, pausar, reanudar, detener, elegir apartado, voz y velocidad) se incorpora únicamente cuando el material cuenta con autorización expresa para habilitarlo; cuando se incorpora, el audio empieza solo por acción del usuario y utiliza voces locales. Usar la infraestructura editorial compartida no implica habilitar todas sus funcionalidades: un cuaderno sin lector mantiene el resto de los requisitos de accesibilidad, y los lectores existentes conservan su estado actual.
- Conservá MathML semántico para las fórmulas. Cuando conozcas una lectura pedagógica, agregala en `data-speech` y actualizala al editar la expresión. No sustituyas esa interpretación por la pronunciación de los símbolos, ni infieras el significado de una letra fuera de contexto. En esta etapa no agregues analizadores, diccionarios ni inferencia automática. Mantener `data-speech` no autoriza activar el lector.
- Usá HTML semántico: idioma, títulos jerárquicos, índice, enlace de salto, foco visible, controles con nombre, alternativas para imágenes informativas y ARIA solo cuando haga falta. No escondas las fórmulas a lectores de pantalla ni repitas la frase oral como etiqueta solo para el lector integrado. Respetá `prefers-reduced-motion`.
- Mantené HTML/CSS/JS nativos y recursos locales con rutas relativas a la ubicación del documento. No uses rutas a la raíz del dominio, CDN, frameworks ni dependencias innecesarias. Conservá la compatibilidad con el subdirectorio de GitHub Pages.
- Antes de cerrar, comprobá rutas y navegación por teclado, foco, contraste y reflujo en pantallas angostas, incluso al ampliar texto. Verificá la preferencia de tamaño y la estructura accesible; cuando el material tenga el lector de voz habilitado, verificá también el lector y sus controles. Distinguí las pruebas automatizadas de las comprobaciones manuales con tecnologías de asistencia.

## Trabajos existentes

Las nuevas reglas se aplican por defecto exclusivamente a los nuevos trabajos. No migres, rediseñes ni incorpores estos componentes a páginas anteriores sin una solicitud expresa. Si te piden modificar un trabajo existente, respetá su implementación, estética y comportamiento salvo indicación contraria.

Consultá la [guía de integración y validación](docs/infraestructura-editorial.md).
