from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import unittest
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'planificacion/secuencia.html'
SOURCE = PAGE.with_suffix('.md')
LEGACY = {
    'secuencia-propuesta-de-análisis-matemático', 'recorrido-y-evidencias',
    'práctica-integradora-opcional--diciembre', 'cómo-ajustar-sin-perder-dependencias',
    'precauciones-transversales', 'preparación-pendiente',
    'análisis-matemático--preparación-para-el-examen-de-diciembre', 'cómo-trabajar',
    'los-seis-encuentros', 'para-el-docente-y-para-reforzar',
}
LESSONS = (
    '1-funciones-y-modelos', '2-límites-y-continuidad', '3-derivadas-valor-tasa-y-tendencia',
    '4-integrales-reconstruir-y-acumular', '5-integración-elegir-la-herramienta',
    '6-simulacro-y-devolución',
)


class PageParser(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids, self.links = [], []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'a' and 'href' in attrs:
            self.links.append(attrs['href'])


class ItineraryTests(unittest.TestCase):
    def setUp(self):
        self.html = PAGE.read_text(encoding='utf-8')
        self.source = SOURCE.read_text(encoding='utf-8')
        self.page = PageParser(self.html)

    def test_all_six_map_entries_and_historic_fragments(self):
        self.assertEqual(Counter(self.page.ids), dict.fromkeys(self.page.ids, 1))
        self.assertLessEqual(LEGACY.union(LESSONS), set(self.page.ids))
        overview = re.search(r'<nav[^>]*class="route-map"[^>]*>(.*?)</nav>', self.html, re.S)[1]
        self.assertEqual(PageParser(overview).links, [f'#{lesson}' for lesson in LESSONS])

    def test_each_lesson_has_three_stages_and_sequential_navigation(self):
        articles = re.findall(r'<article\b.*?</article>', self.html, re.S)
        self.assertEqual(len(articles), 6)
        for i, article in enumerate(articles):
            with self.subTest(lesson=i + 1):
                self.assertEqual(re.findall(r'data-stage="([a-z]+)"', article), ['study', 'practice', 'check'])
                nav = article.split('<nav', 1)[1]
                expected = ([f'#{LESSONS[i - 1]}'] if i else []) + ['#los-seis-encuentros']
                expected += [f'#{LESSONS[i + 1]}'] if i + 1 < len(LESSONS) else []
                self.assertEqual(PageParser(nav).links, expected)

    def test_simulacro_explicitly_requires_only_one_exam(self):
        lesson = self.html.split(f'id="{LESSONS[-1]}"', 1)[1].split('</article>', 1)[0]
        practice = lesson.split('data-stage="practice"', 1)[1].split('</section>', 1)[0]
        text = ' '.join(re.sub(r'<[^>]*>', ' ', practice).split())
        self.assertIn('Resolvé un solo examen, sin ayudas', text)

    def test_preserves_approved_links_and_uses_native_closed_complement(self):
        approved_links = re.findall(r'\]\(([^)]+)\)', self.source)
        normalized = [unquote(url).replace('secuencia-ampliada.md', 'secuencia-ampliada.html') for url in approved_links]
        candidate = Counter(map(unquote, self.page.links))
        self.assertLessEqual(Counter(normalized), candidate)
        self.assertRegex(self.html, r'<details\s+class="route-extra">\s*<summary\b')
        for href in self.page.links:
            url = urlsplit(href)
            with self.subTest(href=href):
                self.assertFalse(url.netloc or url.scheme or href.startswith('/'))
                destination = PAGE.parent / unquote(url.path) if url.path else PAGE
                if not destination.is_file() and destination.suffix == '.html':
                    destination = destination.with_suffix('.md')
                self.assertTrue(destination.is_file(), destination)
                if url.fragment:
                    self.assertIn(unquote(url.fragment), PageParser(destination.read_text(encoding='utf-8')).ids)

    def test_shared_text_size_without_activating_a_new_reader(self):
        self.assertIn('src="../assets/shared/notebook.mjs"', self.html)
        for marker in ('controls', 'less', 'more', 'value', 'reset'):
            self.assertIn(f'data-size-{marker}', self.html)
        self.assertIn('data-reading-content', self.html)
        self.assertNotIn('data-reader-controls', self.html)
        self.assertTrue(self.source.startswith('---\npublished: false\n---\n'))
        integrals = (ROOT / 'integrales/index.html').read_text(encoding='utf-8')
        self.assertNotIn('../planificacion/secuencia.md', integrals)
        self.assertEqual(integrals.count('../planificacion/secuencia.html'), 2)
