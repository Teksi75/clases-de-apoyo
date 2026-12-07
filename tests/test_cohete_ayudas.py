"""Contrato público de las ayudas en el solucionario de la mesa de diciembre."""
import unittest
from urllib.parse import unquote, urlsplit

from test_analisis_practica_index import Document, ROOT, text


PAGE = ROOT / 'evaluaciones/diciembre/cohete.html'
INCISOS = (
    ('Velocidad en función del tiempo', '[1 punto]',
     'Determinar la expresión de la velocidad en función del tiempo v(t). '
     'Explicar paso a paso cómo se obtiene.'),
    ('Altura y aumento entre las mediciones', '[2 puntos]',
     'Encontrar la función que representa la altura del cohete en función del tiempo, sabiendo que '
     'inicialmente está a 0 metros. Un inspector mide la altura a los 5 segundos y, luego, 3 segundos '
     'después. ¿Cuánto aumentó la altura entre las mediciones? Explicar cómo se calcula en forma exacta.'),
    ('Mensaje de estado', '[1,5 puntos]',
     '¿Cuándo se recibirá el mensaje de estado desde el cohete? Explicar cómo se plantea el problema.'),
    ('Cierre de las ventanas herméticas', '[1 punto]',
     'El controlador A dice que las ventanas herméticas se cerraron a los 4 segundos y el controlador B '
     'dice que se cerraron a los 3 segundos. El controlador equivocado será despedido. Determinar quién '
     'se equivoca y quién tiene razón. ¿Cuál será despedido?'),
    ('Cinta que registra el aviso V1', '[1 punto]',
     'La grabadora registra los primeros 7 segundos en la cinta primaria y el resto en la secundaria. '
     '¿En qué cinta se grabó el aviso de no retorno V1? Explicar paso a paso cómo se obtiene esa información.'),
    ('Comparación del consumo de combustible', '[1,5 puntos]',
     '¿En qué intervalo gasta más combustible el cohete: entre 2 y 4 segundos o entre 6 y 8 segundos? '
     'Justificar matemáticamente.'),
    ('Costo del lanzamiento', '[2 puntos]',
     '¿Cuál fue el costo del lanzamiento? Explicar el análisis. Incluir el costo del combustible durante '
     'los primeros 9 segundos del lanzamiento.'),
)
THEORY_PATHS = {f'../../{notebook}/index.html' for notebook in ('derivadas', 'integrales', 'teoria')}


class VisibleDocument(Document):
    def handle_data(self, data):
        # In MathML, the TeX annotation is the source, not a second visible formula.
        if not any(e[0] == 'annotation' for e in self.stack):
            super().handle_data(data)


class CoheteAyudas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = VisibleDocument(PAGE)
        reading, = [e for e in cls.doc.elements if 'data-reading-content' in e[1]]
        children = cls.children_of(reading)
        starts = [i for i, e in enumerate(children) if e[0] == 'h2'] + [len(children)]
        cls.sections = [children[start:end] for start, end in zip(starts, starts[1:])]

    @classmethod
    def children_of(cls, parent):
        return [e for e in cls.doc.elements if e[2] and e[2][-1] is parent]

    def assert_disclosure(self, disclosure, label):
        self.assertEqual(disclosure[:2], ('details', {}))
        summary, *body = self.children_of(disclosure)
        self.assertEqual(summary[:2], ('summary', {'class': 'notebook-disclosure-accent'}))
        self.assertEqual(text(summary), label)
        self.assertTrue(body)
        return body

    def test_preserves_seven_original_prompts_and_scores(self):
        self.assertEqual(len(self.sections), len(INCISOS))
        self.assertEqual(len(self.doc.select('blockquote')), len(INCISOS))
        for number, ((topic, score, prompt), (heading, quote, *_)) in enumerate(
                zip(INCISOS, self.sections), 1):
            with self.subTest(inciso=number):
                self.assertEqual(text(heading), f'{number}. {topic}')
                self.assertEqual(quote[0], 'blockquote')
                self.assertEqual([text(e) for e in self.doc.select('strong', quote)], [score])
                self.assertEqual(text(quote), f'{score} {prompt}')
                self.assertTrue(any(unquote(a[1].get('href', '')) == '#' + heading[1]['id']
                                    for a in self.doc.select('a')))

    def test_three_independent_closed_disclosures_and_one_closed_child(self):
        for (topic, _, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=topic):
                self.assertEqual([e[0] for e in section], ['h2', 'blockquote', 'details', 'details', 'details'])
                hint, orientation, solution = section[2:]
                for disclosure, label in zip((hint, orientation, solution),
                                             ('Pista conceptual', 'Orientación del planteo', 'Resolución completa')):
                    self.assert_disclosure(disclosure, f'{label} · {topic[0].lower() + topic[1:]}')
                self.assertFalse(self.doc.select('details', hint))
                self.assertFalse(self.doc.select('details', orientation))
                checks = self.doc.select('details', solution)
                self.assertEqual(len(checks), 1)
                check, = checks
                self.assertIs(check[2][-1], solution)
                self.assert_disclosure(check, f'Interpretación y comprobación · {topic[0].lower() + topic[1:]}')
                self.assertEqual([text(e) for e in self.doc.select('strong', check)
                                  if text(e) in {'Interpretación.', 'Comprobación.'}],
                                 ['Interpretación.', 'Comprobación.'])
                self.assertFalse(any(text(e) == 'Comprobación.' and check not in e[2]
                                     for e in self.doc.select('strong', solution)))

    def test_conceptual_hint_is_only_an_orienting_question(self):
        for (topic, _, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=topic):
                self.assertEqual(section[2][0], 'details')
                _, *body = self.children_of(section[2])
                self.assertEqual([e[0] for e in body], ['p'])
                self.assertEqual(self.children_of(body[0]), [])
                question = text(body[0])
                self.assertRegex(question, r'^¿[^¿?]+\?$')
                self.assertNotRegex(question.lower(), r'\d|[=<>]|\b(?:primaria|secundaria|intermedio)\b')
                self.assertNotRegex(question.lower(), r'\b(?:deriv\w*|integr\w*|igual\w*|sustitu\w*|divid\w*)\b')

    def test_every_orientation_links_to_real_theory_in_the_same_tab(self):
        ids_by_path = {}
        orientation_links = []
        for (topic, _, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=topic):
                self.assertEqual(section[3][0], 'details')
                links = self.doc.select('a', section[3])
                self.assertTrue(links)
                for link in links:
                    orientation_links.append(link)
                    self.assertNotIn('target', link[1])
                    href = urlsplit(link[1]['href'])
                    self.assertFalse(href.scheme or href.netloc or href.query or href.path.startswith('/'))
                    self.assertIn(href.path, THEORY_PATHS)
                    self.assertTrue(href.fragment)
                    if href.path not in ids_by_path:
                        target = Document(PAGE.parent / href.path)
                        ids_by_path[href.path] = [e[1]['id'] for e in target.elements if 'id' in e[1]]
                    self.assertEqual(ids_by_path[href.path].count(unquote(href.fragment)), 1, link[1]['href'])
        self.assertEqual([link for link in self.doc.select('a')
                          if urlsplit(link[1].get('href', '')).path in THEORY_PATHS], orientation_links)

    def test_only_text_size_script_and_no_voice_or_inline_events(self):
        script, = self.doc.select('script')
        self.assertEqual(script[1], {'type': 'module', 'src': '../../evaluaciones/analisis-matematico/tamano.mjs'})
        self.assertEqual(text(script), '')
        self.assertFalse(any(k.startswith(('data-reader-', 'data-speech', 'on'))
                             for _, attrs, _, _ in self.doc.elements for k in attrs))
