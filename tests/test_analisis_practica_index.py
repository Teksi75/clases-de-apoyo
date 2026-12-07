"""Contrato público del índice de práctica de Análisis Matemático."""
import unittest
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'evaluaciones/analisis-matematico/index.html'
TITLE = 'Práctica y evaluaciones de Análisis Matemático'
MATERIALS = (
    ('ejercicios-diciembre', 'ejercicios'),
    ('examen-simulacro', 'simulacro'),
    ('mesa-diciembre-cohete', 'cohete'),
)


class Document(HTMLParser):
    VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
            'link', 'meta', 'source', 'track', 'wbr'}

    def __init__(self, path=INDEX):
        super().__init__()
        self.elements = []
        self.stack = []
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        element = (tag, dict(attrs), tuple(self.stack), [])
        self.elements.append(element)
        if tag not in self.VOID:
            self.stack.append(element)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        for _, _, _, chunks in self.stack:
            chunks.append(data)

    def select(self, tag, within=None):
        return [element for element in self.elements if element[0] == tag
                and (within is None or within in element[2])]


def text(element):
    return ' '.join(''.join(element[3]).split())


class AnalisisPracticaIndex(unittest.TestCase):
    def test_generic_editorial_cover_and_keyboard_navigation(self):
        doc = Document()
        self.assertTrue(doc.select('html')[0][1]['lang'].startswith('es'))
        self.assertIn(TITLE, text(doc.select('title')[0]))
        self.assertEqual([text(e) for e in doc.select('h1')], [TITLE])
        self.assertEqual(len(doc.select('main')), 1)
        main = doc.select('main')[0]
        self.assertEqual(main[1].get('tabindex'), '-1')
        skip = doc.select('a')[0]
        self.assertIn('notebook-skip', skip[1]['class'].split())
        self.assertEqual(skip[1]['href'], '#' + main[1]['id'])
        ids = [attrs['id'] for _, attrs, _, _ in doc.elements if 'id' in attrs]
        self.assertEqual(len(ids), len(set(ids)))
        nav = doc.select('nav')[0]
        self.assertTrue(nav[1].get('aria-label'))
        index_targets = [attrs['href'] for _, attrs, _, _ in doc.select('a', nav)]
        sections = [attrs['id'] for _, attrs, _, _ in doc.select('article', main)]
        sections += [attrs['id'] for _, attrs, _, _ in doc.select('section', main)]
        self.assertEqual(index_targets, ['#' + target for target in sections])
        for _, attrs, _, _ in doc.select('a'):
            if attrs.get('href', '').startswith('#'):
                self.assertIn(attrs['href'][1:], ids)
        self.assertEqual(doc.select('svg', doc.select('header')[0])[0][1]
                         .get('aria-hidden'), 'true')

    def test_each_material_has_two_distinct_links_to_published_pages(self):
        doc = Document()
        articles = doc.select('article')
        self.assertEqual(len(articles), len(MATERIALS))
        expected = []
        for article, (source, solution) in zip(articles, MATERIALS):
            with self.subTest(material=source):
                routes = [f'../../material/texto/{source}.html',
                          f'../diciembre/{solution}.html']
                links = doc.select('a', article)
                self.assertEqual([link[1]['href'] for link in links], routes)
                self.assertIn('enunciado', text(links[0]).lower())
                self.assertIn('solución', text(links[1]).lower())
                for route in routes:
                    self.assertTrue((INDEX.parent / route).is_file(), route)
                expected.extend(routes)
        outbound = [link[1]['href'] for link in doc.select('a')
                    if not link[1]['href'].startswith('#')]
        self.assertEqual(outbound, expected)
        names = [text(link) for link in doc.select('a') if link[1]['href'] in expected]
        self.assertEqual(len(names), len(set(names)))
        help_section = doc.select('section')[0]
        self.assertIn('enunciado', text(help_section).lower())
        self.assertIn('solución', text(help_section).lower())

    def test_all_seven_pages_share_editorial_style_and_only_text_size(self):
        pages = [INDEX]
        for prompt, solution in MATERIALS:
            pages += [ROOT / f'material/texto/{prompt}.html',
                      ROOT / f'evaluaciones/diciembre/{solution}.html']
        for page in pages:
            with self.subTest(page=page.name):
                self.assert_editorial_page(page)

    def assert_editorial_page(self, page):
        doc = Document(page)
        styles = ['../../assets/shared/' + name for name in
                  ('design-tokens.css', 'notebook.css', 'accessibility.css')]
        self.assertEqual([attrs['href'] for _, attrs, _, _ in doc.select('link')
                          if attrs.get('rel') == 'stylesheet'], styles)
        scripts = [attrs for _, attrs, _, _ in doc.select('script')]
        self.assertEqual(len(scripts), 1)
        self.assertEqual(scripts[0].get('type'), 'module')
        self.assertEqual((page.parent / scripts[0]['src']).resolve(),
                         INDEX.parent / 'tamano.mjs')
        for route in [*styles, scripts[0]['src']]:
            self.assertTrue((page.parent / route).is_file(), route)
        self.assertTrue(doc.select('html')[0][1]['lang'].startswith('es'))
        self.assertEqual(len(doc.select('h1')), 1)
        main, = doc.select('main')
        self.assertEqual(main[1].get('tabindex'), '-1')
        self.assertEqual(doc.select('a')[0][1]['href'], '#' + main[1]['id'])
        reading, = [e for e in doc.elements if 'data-reading-content' in e[1]]
        self.assertIn(main, reading[2])
        size, = doc.select('fieldset', main)
        self.assertNotIn(reading, size[2])
        self.assertIn('data-size-controls', size[1])
        self.assertIn('hidden', size[1])
        self.assertTrue(text(doc.select('legend', size)[0]))
        buttons = doc.select('button', size)
        self.assertEqual(len(buttons), 3)
        for action in ('less', 'more', 'reset'):
            button, = [b for b in buttons if f'data-size-{action}' in b[1]]
            self.assertEqual(button[1].get('type'), 'button')
            self.assertTrue(button[1].get('aria-label') or text(button))
        value, = doc.select('output', size)
        self.assertIn('data-size-value', value[1])
        self.assertTrue(value[1].get('aria-label'))
        self.assertFalse(any(k.startswith('data-reader-') for _, attrs, _, _ in doc.elements for k in attrs))
        ids = [attrs['id'] for _, attrs, _, _ in doc.elements if 'id' in attrs]
        self.assertEqual(len(ids), len(set(ids)))
        for _, attrs, _, _ in doc.select('a'):
            if attrs.get('href', '').startswith('#'):
                self.assertIn(attrs['href'][1:], ids)

    def test_inbound_theory_fragments_still_lead_to_enunciados(self):
        for material, anchor in [('examen-simulacro', 'helicoptero'),
                                 ('ejercicios-diciembre', 'reactor')]:
            page = ROOT / f'material/texto/{material}.html'
            doc = Document(page)
            self.assertEqual(sum(e[1].get('id') == anchor for e in doc.elements), 1)
            self.assertNotIn('Comprobación.', page.read_text(encoding='utf-8'))
