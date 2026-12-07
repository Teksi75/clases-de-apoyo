"""Contrato público del cuaderno de Integrales."""
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'integrales' / 'index.html'
SHARED_STYLES = ('design-tokens', 'notebook', 'accessibility')
SHARED_MODULE = '../assets/shared/notebook.mjs'


class Notebook(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.feed(PAGE.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def handle_endtag(self, tag):
        self.tags.append(('/' + tag, {}))

    def attrs(self, tag):
        return [attrs for name, attrs in self.tags if tag == name]

    def motif_paths(self):
        start = next(i for i, (tag, attrs) in enumerate(self.tags)
                     if tag == 'svg' and 'notebook-motif' in attrs.get('class', '').split())
        end = next(i for i, (tag, _) in enumerate(self.tags[start:], start) if tag == '/svg')
        return [attrs['d'] for tag, attrs in self.tags[start:end] if tag == 'path']


def coords(path):
    values = list(map(float, re.findall(r'-?\d+(?:\.\d+)?', path)))
    return list(zip(values[::2], values[1::2]))


class IntegralesNotebook(unittest.TestCase):
    def test_cover_motif_geometry(self):
        """El motivo dibuja v(t) = 4 + 2t en 0 ≤ t ≤ 5 con cinco rectángulos por defecto."""
        paths = Notebook().motif_paths()
        axes, rectangles, line = paths[0], paths[1:6], paths[6]
        self.assertEqual(axes, 'M34 168H288 M42 176V26')
        self.assertEqual(len(rectangles), 5)

        def abscissa(t):
            return 50 + 40 * t

        def ordinate(rate):
            return 168 - 10 * rate

        def rate(t):
            return 4 + 2 * t

        self.assertEqual(coords(line),
                         [(abscissa(0), ordinate(rate(0))), (abscissa(5), ordinate(rate(5)))])
        for k, rectangle in enumerate(rectangles):
            with self.subTest(rectangle=k):
                left, top_left, top_right, right = coords(rectangle)
                self.assertEqual(left, (abscissa(k), ordinate(0)))
                self.assertEqual(right, (abscissa(k + 1), ordinate(0)))
                self.assertEqual(top_left, (abscissa(k), ordinate(rate(k))))
                self.assertEqual(top_right, (abscissa(k + 1), ordinate(rate(k))))
                # Por defecto: la altura es la tasa del extremo izquierdo y queda bajo la recta.
                self.assertGreater(top_left[1], ordinate(rate(k + 1)))

    def test_local_resources_and_navigation(self):
        page = Notebook()
        ids = [attrs['id'] for _, attrs in page.tags if 'id' in attrs]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(page.attrs('html')[0]['lang'], 'es-AR')
        self.assertEqual(len(page.attrs('main')), 1)
        self.assertEqual(len(page.attrs('h1')), 1)
        self.assertEqual(page.attrs('a')[0]['href'], '#contenido')
        self.assertEqual(page.attrs('main')[0].get('tabindex'), '-1')
        hrefs = [link['href'] for link in page.attrs('a')]
        chapters = page.attrs('article')
        self.assertTrue(chapters)
        for chapter in chapters:
            self.assertIn(f"#{chapter['id']}", hrefs)
        styles = [attrs['href'] for attrs in page.attrs('link')]
        self.assertEqual(styles, [f'../assets/shared/{name}.css' for name in SHARED_STYLES]
                         + ['cuaderno.css'])
        scripts = page.attrs('script')
        self.assertIn({'type': 'module', 'src': SHARED_MODULE}, scripts)
        self.assertTrue(all(script.get('type') == 'module' for script in scripts))
        for href in [*hrefs, *styles, *[script['src'] for script in scripts]]:
            with self.subTest(href=href):
                route = urlsplit(href)
                self.assertFalse(route.scheme or route.netloc or route.path.startswith('/'))
                if not route.path:
                    self.assertIn(route.fragment, ids)
                    continue
                target = PAGE.parent / unquote(route.path)
                # GitHub Pages sirve el Markdown del repositorio como HTML.
                self.assertTrue(target.is_file() or (
                    target.suffix == '.html' and target.with_suffix('.md').is_file()
                ), target)
                if route.fragment and route.path:
                    # Un ancla solo se puede verificar contra el HTML publicado.
                    self.assertTrue(target.is_file(), f'ancla sin destino verificable: {href}')
                if route.fragment and target.suffix == '.html' and target.is_file():
                    self.assertIn(f'id="{route.fragment}"', target.read_text(encoding='utf-8'))

    def test_notebook_does_not_mount_read_aloud(self):
        page = Notebook()
        reader_attrs = {name for _, attrs in page.tags for name in attrs
                        if name.startswith('data-reader-')}
        self.assertEqual(reader_attrs, set())
        for name in ('player.css', 'reader-dock.css', 'reader-dock.mjs', 'reader-player.mjs'):
            self.assertNotIn(name, PAGE.read_text(encoding='utf-8'))

    def test_shared_controls_and_accessible_learning_material(self):
        page = Notebook()
        for name in ('size-controls', 'size-less', 'size-more', 'size-reset', 'size-value',
                     'reading-content'):
            self.assertTrue(any(f'data-{name}' in a for _, a in page.tags), name)
        self.assertTrue(page.attrs('math'))
        self.assertTrue(all(a.get('data-speech') and 'aria-hidden' not in a
                            for a in page.attrs('math')))
        self.assertTrue(page.attrs('details'))
        self.assertTrue(all('open' not in a for a in page.attrs('details')))
        summaries = page.attrs('summary')
        self.assertTrue(summaries)
        # El despliegue reutiliza el color compartido de la base editorial.
        self.assertTrue(all('notebook-disclosure-accent' in a.get('class', '').split()
                            for a in summaries))
        for graph in [a for a in page.attrs('svg') if a.get('role') == 'img']:
            self.assertTrue(graph['aria-labelledby'])
            for ref in graph['aria-labelledby'].split():
                self.assertTrue(any(a.get('id') == ref for _, a in page.tags), ref)

    def test_wide_formulas_are_scrollable(self):
        """Las fórmulas que no entran a 320 px con el texto al 160 % van en un contenedor desplazable."""
        html = PAGE.read_text(encoding='utf-8')
        for prefix in ('Veintiún megabytes menos cinco megabytes',
                       'La potencia es cincuenta más diez veces el coseno',
                       'La velocidad de descarga es cincuenta por uno menos la exponencial',
                       'Al derivar menos coseno de cuatro equis',
                       'La tasa a los seis segundos menos la tasa a los cuatro'):
            with self.subTest(formula=prefix):
                opening = html.rindex('<math', 0, html.index(f'data-speech="{prefix}'))
                self.assertIn('class="notebook-scroll"', html[opening - 160:opening])

    def test_inbound_notebook_routes(self):
        """La navegación entrante existe y resuelve al cuaderno."""
        readme = (ROOT / 'README.md').read_text(encoding='utf-8')
        materials = readme.split('## Materias\n', 1)[1].split('\n## ', 1)[0]
        analysis = readme.split('## Análisis matemático\n', 1)[1].split('\n## ', 1)[0]
        sources = (
            (ROOT / 'README.md', 'Materias', materials, 'integrales/index.html'),
            (ROOT / 'README.md', 'Análisis matemático', analysis, 'integrales/index.html'),
            (ROOT / 'evaluaciones/diciembre/README.md', 'Preparación',
             (ROOT / 'evaluaciones/diciembre/README.md').read_text(encoding='utf-8'),
             '../../integrales/index.html'),
            (ROOT / 'planificacion/secuencia.md', 'Secuencia',
             (ROOT / 'planificacion/secuencia.md').read_text(encoding='utf-8'),
             '../integrales/index.html'),
            (ROOT / 'conocimiento/04-integrales.md', 'Ficha 04',
             (ROOT / 'conocimiento/04-integrales.md').read_text(encoding='utf-8'),
             '../integrales/index.html'),
            (ROOT / 'conocimiento/05-integracion.md', 'Ficha 05',
             (ROOT / 'conocimiento/05-integracion.md').read_text(encoding='utf-8'),
             '../integrales/index.html'),
            (ROOT / 'derivadas/index.html', 'Derivadas',
             (ROOT / 'derivadas/index.html').read_text(encoding='utf-8'),
             '../integrales/index.html'),
        )
        for source, section, content, href in sources:
            with self.subTest(source=source.relative_to(ROOT), section=section):
                if source.suffix == '.html':
                    pattern = rf'<a\b[^>]*\bhref="{re.escape(href)}"[^>]*>[^<]*Integrales'
                else:
                    pattern = rf'\[[^\]\n]*Integrales[^\]\n]*\]\({re.escape(href)}'
                self.assertRegex(content, pattern)
                self.assertEqual((source.parent / href).resolve(), PAGE)

if __name__ == '__main__':
    unittest.main()
