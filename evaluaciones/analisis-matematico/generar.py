"""Regenera los seis cuadernos con Pandoc 3.11 (sin modificar el Markdown)."""

import argparse
from pathlib import Path
import posixpath
import re
import subprocess
import sys


HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
FRONT_MATTER = "---\npublished: false\n---\n"
# capítulo del índice, enunciado, desarrollo, subtítulo común
CHAPTERS = (
    ("ejercicios", "material/texto/ejercicios-diciembre.md",
     "evaluaciones/diciembre/ejercicios.md", "Límites, derivadas e integrales"),
    ("simulacro", "material/texto/examen-simulacro.md",
     "evaluaciones/diciembre/simulacro.md", "Altura, velocidad y distancia de vuelo"),
    ("cohete", "material/texto/mesa-diciembre-cohete.md",
     "evaluaciones/diciembre/cohete.md", "Velocidad y altura durante el lanzamiento"),
)
ROUTES = {
    source: source.removesuffix(".md") + ".html"
    for _, prompt, solution, _ in CHAPTERS
    for source in (prompt, solution)
}
ROUTES["evaluaciones/diciembre/README.md"] = "evaluaciones/diciembre/"


def render(source, counterpart, chapter, subtitle, solution):
    folder = posixpath.dirname(source)
    links = {
        posixpath.relpath(old, folder): posixpath.relpath(new, folder)
        + ("/" if new.endswith("/") else "")
        for old, new in ROUTES.items()
    }

    markdown = (ROOT / source).read_text(encoding="utf-8")
    if not markdown.startswith(FRONT_MATTER + "# "):
        raise ValueError(f"{source}: se esperaba el encabezado después de published: false")
    title, _, body = markdown[len(FRONT_MATTER) + 2:].partition("\n")
    if chapter == "simulacro" and not solution:
        # Este enunciado no tiene subtítulos; darle una entrada en el índice.
        body = body.replace('<a id="helicoptero"></a>',
                            '## Consignas\n\n<a id="helicoptero"></a>', 1)

    html = subprocess.run(
        ["pandoc", "--from=markdown-smart", "--to=html5", "--standalone",
         "--math-method=mathml", "--toc", "--toc-depth=3", "--wrap=none",
         "--template", str(HERE / "plantilla.html"),
         "--metadata", f"title={title}",
         "-V", f"chapter={chapter}", "-V", f"subtitle={subtitle}",
         "-V", f"stage={'Desarrollo' if solution else 'Enunciado'}",
         "-V", f"counterpart={posixpath.relpath(ROUTES[counterpart], folder)}",
         "-V", f"next-stage={'Volver al enunciado' if solution else 'Consultar el desarrollo'}",
         "-V", "purpose=" + ("Compará tu resolución con el desarrollo y sus comprobaciones."
                             if solution else "Intentá resolver las consignas antes de consultar el desarrollo.")],
        input=body, encoding="utf-8", stdout=subprocess.PIPE, check=True,
    ).stdout

    # Reescribir solo href completos del manifiesto, manteniendo los fragmentos.
    def rewrite(match):
        href, separator, fragment = match[2].partition("#")
        return match[1] + links.get(href, href) + separator + fragment + '"'

    html = re.sub(r'(<a\s[^>]*?\bhref=")([^"]*)"', rewrite, html)
    names = iter(("Combustible hasta el primer minuto", "Costo de cada vuelo completo")
                 if chapter == "simulacro" and solution else ())

    def wrap_table(match):
        name = next(names, "Tabla de resultados")
        return (f'<div class="notebook-scroll" tabindex="0" role="region" aria-label="{name}">\n'
                f'{match[0]}\n</div>')

    html = re.sub(r"<table\b.*?</table>", wrap_table, html, flags=re.DOTALL)
    return html.replace("<pre", '<pre tabindex="0"')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verifica sin escribir los HTML")
    args = parser.parse_args()
    stale = []
    for chapter, prompt, solution, subtitle in CHAPTERS:
        for source, counterpart in ((prompt, solution), (solution, prompt)):
            target = ROOT / ROUTES[source]
            if args.check and not target.is_file():
                stale.append(f"{ROUTES[source]}: falta")
                continue
            expected = render(source, counterpart, chapter, subtitle, source == solution)
            if args.check:
                if target.read_text(encoding="utf-8") != expected:
                    stale.append(f"{ROUTES[source]}: desactualizado")
            else:
                target.write_text(expected, encoding="utf-8", newline="\n")
    if stale:
        print("\n".join(stale), file=sys.stderr)
        return 1
    if args.check:
        print("6 HTML actualizados.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
