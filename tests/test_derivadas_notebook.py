"""Contrato público del cuaderno de Derivadas."""
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'derivadas' / 'index.html'


class Notebook(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.feed(PAGE.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def attrs(self, tag):
        return [attrs for name, attrs in self.tags if tag == name]


class DerivadasNotebook(unittest.TestCase):
    def test_cover_motif_geometry(self):
        tags = Notebook().tags
        start = next(i for i, (tag, attrs) in enumerate(tags)
                     if tag == 'svg' and 'notebook-motif' in attrs.get('class', '').split())
        _, *parts = tags[start:start + 7]
        axes, curve, tangent, secant, a, b = [attrs for _, attrs in parts]
        self.assertEqual(axes['d'], 'M34 168H288 M42 176V26')
        self.assertEqual(curve['d'], 'M50 152 Q157 161 264 42')

        def coords(path):
            values = list(map(float, re.findall(r'-?\d+(?:\.\d+)?', path['d'])))
            return list(zip(values[::2], values[1::2]))

        def ordinate(x):
            t = (x - 50) / 214
            return 152 + 18*t - 128*t*t

        ax, ay = (float(a[k]) for k in ('cx', 'cy'))
        bx, by = (float(b[k]) for k in ('cx', 'cy'))
        self.assertEqual((ax, bx), (157, 236))
        self.assertAlmostEqual(ay, ordinate(ax))
        self.assertAlmostEqual(by, ordinate(bx))
        self.assertEqual(coords(secant), [(ax, ay), (bx, by)])
        left, touch, right = coords(tangent)
        self.assertEqual(left[1], 168)
        self.assertEqual(touch, (ax, ay))
        self.assertGreater(right[0], bx)
        slope = (18 - 256 * (ax - 50) / 214) / 214
        for x, y in (left, right):
            self.assertAlmostEqual((y - ay) / (x - ax), slope)
            self.assertGreater(y, ordinate(x))
        self.assertLess((ay + by) / 2, ordinate((ax + bx) / 2))

    def test_inbound_notebook_routes(self):
        readme = (ROOT / 'README.md').read_text(encoding='utf-8')
        materials = readme.split('## Materias\n', 1)[1].split('\n## ', 1)[0]
        analysis = readme.split('## Análisis matemático\n', 1)[1].split('\n## ', 1)[0]
        december = ROOT / 'evaluaciones/diciembre/README.md'
        markdown_sources = (
            (ROOT / 'README.md', 'Materias', materials, 'derivadas/index.html'),
            (ROOT / 'README.md', 'Análisis matemático', analysis, 'derivadas/index.html'),
            (december, 'Preparación', december.read_text(encoding='utf-8'),
             '../../derivadas/index.html'),
        )
        for source, section, content, href in markdown_sources:
            with self.subTest(source=source.relative_to(ROOT), section=section):
                self.assertRegex(content, rf'\[[^\]\n]*Derivadas[^\]\n]*\]\({re.escape(href)}\)')
                self.assertEqual((source.parent / href).resolve(), PAGE)

        for source in (ROOT / 'teoria/plantilla.html', ROOT / 'teoria/index.html'):
            with self.subTest(source=source.relative_to(ROOT)):
                html = source.read_text(encoding='utf-8')
                navigation = html.split('<div class="chapter-shortcuts"', 1)[1].split('</div>', 1)[0]
                links = re.findall(r'<a\b[^>]*\bhref="([^"]+)"[^>]*>[^<]*Derivadas', navigation)
                self.assertEqual(links, ['../derivadas/index.html'])
                self.assertEqual((source.parent / links[0]).resolve(), PAGE)

        self.assertTrue(PAGE.is_file())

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
            self.assertTrue(chapter['data-reader-start'])
        styles = [attrs['href'] for attrs in page.attrs('link')]
        self.assertEqual(styles, [f'../assets/shared/{name}.css' for name in
                                  ('design-tokens', 'notebook', 'accessibility')])
        module = '../assets/shared/notebook.mjs'
        self.assertEqual(page.attrs('script'), [{'type': 'module', 'src': module}])
        for href in [*hrefs, *styles, module]:
            with self.subTest(href=href):
                route = urlsplit(href)
                self.assertFalse(route.scheme or route.netloc or route.path.startswith('/'))
                if not route.path:
                    self.assertIn(route.fragment, ids)
                    continue
                target = PAGE.parent / unquote(route.path)
                # GitHub Pages serves repository Markdown as HTML.
                self.assertTrue(target.is_file() or (
                    target.suffix == '.html' and target.with_suffix('.md').is_file()
                ), target)
                if route.fragment and target.suffix == '.html' and target.is_file():
                    self.assertIn(f'id="{route.fragment}"', target.read_text(encoding='utf-8'))

    def test_shared_controls_and_accessible_learning_material(self):
        page = Notebook()
        for name in ('size-controls', 'size-less', 'size-more', 'size-reset', 'size-value',
                     'reader-controls', 'reader-start', 'reader-play', 'reader-pause',
                     'reader-resume', 'reader-stop', 'reader-voice', 'reader-rate',
                     'reader-status', 'reading-content'):
            self.assertTrue(any(f'data-{name}' in a for _, a in page.tags), name)
        self.assertTrue(page.attrs('math'))
        self.assertTrue(all(a.get('data-speech') and 'aria-hidden' not in a
                            for a in page.attrs('math')))
        self.assertTrue(page.attrs('details'))
        self.assertTrue(all('data-reader-ignore' in a and 'open' not in a
                            for a in page.attrs('details')))
        graphs = [a for a in page.attrs('svg') if a.get('role') == 'img']
        self.assertTrue(graphs)
        for graph in graphs:
            self.assertTrue(graph['aria-labelledby'])
            for ref in graph['aria-labelledby'].split():
                self.assertTrue(any(a.get('id') == ref for _, a in page.tags), ref)


if __name__ == '__main__':
    unittest.main()
