# Práctica y evaluaciones de Análisis Matemático

Los enunciados y las resoluciones se mantienen separados para permitir una práctica sin respuestas a la vista. Las fuentes editables están en `material/texto/` y `evaluaciones/diciembre/`. El documento de Word original se conserva fuera de la edición pública; la transcripción del simulacro es la fuente de consulta.

## Regenerar los seis materiales

Editá los `.md` en `material/texto/` y `evaluaciones/diciembre/`, sin quitar `published: false`: GitHub Pages sirve el HTML generado en la misma ruta. Conservá separados los enunciados y las resoluciones.

Desde la raíz, con Python y Pandoc 3.11:

```bash
python evaluaciones/analisis-matematico/generar.py
python evaluaciones/analisis-matematico/generar.py --check
```

Las siete páginas comparten los estilos editoriales del proyecto y el tamaño de texto. Esta edición no usa narración.
