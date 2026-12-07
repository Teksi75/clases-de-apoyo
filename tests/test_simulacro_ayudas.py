"""Public disclosure contract for the December helicopter practice exam."""
import re
import unittest
from urllib.parse import unquote, urlsplit

from test_analisis_practica_index import Document, ROOT, text
from test_piloto_dron import VisiblePrompts


PAGE = ROOT / 'evaluaciones/diciembre/simulacro.html'
INCISOS = (
    ('Comparar dos alturas', 'comparar-dos-alturas',
     'El altímetro registró dos medidas: una al minuto de ascender y otra dos minutos después de la primera. ¿Cuál de las dos indica mayor altura? (0,5 puntos).'),
    ('Alerta al tocar el suelo', 'alerta-al-tocar-el-suelo',
     'Una bocina de alerta suena en la cabina cuando el helicóptero toca el suelo. Determinar cuándo suena la alerta.'),
    ('Comparar velocidades a los 60 y a los 90 segundos', 'comparar-velocidades-a-los-60-y-a-los-90-segundos',
     '¿Cuándo asciende más rápido: a los 60 segundos o a los 90 segundos de iniciado el vuelo?'),
    ('Instante de altura máxima', 'instante-de-altura-máxima',
     'Según la función, el helicóptero asciende y desciende. Determinar cuándo alcanza la altura máxima.'),
    ('Altura máxima', 'altura-máxima',
     'Determinar cuántos metros como máximo ascendió el helicóptero.'),
    ('Función de altura del V2', 'función-de-altura-del-v2',
     'El fabricante creó un nuevo modelo de helicóptero, el V2. Su velocidad de ascenso está dada por $V_2(t) = 125 - 50t$. Determinar la función que modela su altura.'),
    ('Combustible hasta el primer minuto', 'combustible-hasta-el-primer-minuto',
     'Por cada metro que se mueve, el helicóptero gasta 7 litros de combustible. ¿Cuál de los dos modelos gastó más combustible hasta cumplir el minuto de vuelo?'),
    ('Comparar velocidades iniciales', 'comparar-velocidades-iniciales',
     '¿Cuál de los dos modelos inicia su vuelo más rápido?'),
    ('Comparar alturas máximas', 'comparar-alturas-máximas',
     '¿Cuál de los dos modelos alcanza mayor altura de vuelo?'),
    ('Costo de cada vuelo completo', 'costo-de-cada-vuelo-completo',
     r'Si el combustible cuesta \$ 1750 por litro, ¿cuál es el costo de vuelo de cada modelo? Ayuda: calcular los metros desplazados para cada modelo y luego determinar el combustible consumido.'),
)
LEVELS = ('Pista conceptual', 'Orientación del planteo', 'Resolución completa',
          'Interpretación y comprobación')
THEORY_PATHS = {f'../../{name}/index.html' for name in ('teoria', 'derivadas', 'integrales')}


class SimulacroAyudas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = Document(PAGE)
        reading, = [e for e in cls.doc.elements if 'data-reading-content' in e[1]]
        children = cls.children(reading)
        starts = [i for i, e in enumerate(children) if e[0] == 'h2'] + [len(children)]
        cls.sections = [children[start:end] for start, end in zip(starts, starts[1:])]

    @classmethod
    def children(cls, parent):
        return [e for e in cls.doc.elements if e[2] and e[2][-1] is parent]

    def assert_disclosure(self, disclosure, label):
        self.assertEqual(disclosure[0], 'details')
        self.assertEqual(disclosure[1], {})  # Closed and independent.
        children = self.children(disclosure)
        summary, = [e for e in children if e[0] == 'summary']
        self.assertIs(children[0], summary)
        self.assertEqual(summary[1], {'class': 'notebook-disclosure-accent'})
        self.assertEqual(text(summary), label)
        self.assertGreater(len(children), 1)

    def test_original_prompts_scores_headings_and_fragments(self):
        prompts = [prompt for _, _, prompt in INCISOS]
        self.assertEqual(re.findall(r'^> (.*)$', PAGE.with_suffix('.md').read_text(encoding='utf-8'),
                                    re.MULTILINE), prompts)
        visible = [p.replace(r'\$', '$').replace('$V_2(t) = 125 - 50t$', 'V2(t)=125−50t')
                   for p in prompts]
        self.assertEqual(VisiblePrompts(PAGE).prompts, visible)
        self.assertEqual(len(self.sections), len(INCISOS))
        nav_links = {unquote(e[1]['href']) for nav in self.doc.select('nav')
                     for e in self.doc.select('a', nav)}
        for number, ((topic, anchor, _), (heading, quote, *_)) in enumerate(zip(INCISOS, self.sections), 1):
            with self.subTest(inciso=number):
                self.assertEqual((text(heading), heading[1]['id'], quote[0]),
                                 (f'{number}. {topic}', anchor, 'blockquote'))
                self.assertIn('#' + anchor, nav_links)

    def test_four_closed_disclosures_with_check_directly_inside_resolution(self):
        self.assertEqual(len(self.doc.select('details')), 40)
        for (topic, anchor, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=anchor):
                self.assertEqual([e[0] for e in section], ['h2', 'blockquote'] + ['details'] * 3)
                *_, hint, orientation, solution = section
                check, = self.doc.select('details', solution)
                self.assertIs(check[2][-1], solution)
                self.assertIs(self.children(solution)[-1], check)
                for disclosure, level in zip((hint, orientation, solution, check), LEVELS):
                    self.assert_disclosure(disclosure, f'{level} · {topic[0].lower() + topic[1:]}')
                labels = {'Interpretación.', 'Comprobación.'}
                markers = [e for e in self.doc.select('strong', solution) if text(e) in labels]
                self.assertEqual([text(e) for e in markers], ['Interpretación.', 'Comprobación.'])
                self.assertTrue(all(any(ancestor is check for ancestor in e[2]) for e in markers))
                self.assertTrue(any(not any(ancestor is check for ancestor in e[2])
                                    for e in self.doc.select('math', solution)))

    def test_conceptual_hints_are_questions_without_calculations_or_procedures(self):
        for (_, anchor, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=anchor):
                hint_disclosure = section[2]
                self.assertEqual(hint_disclosure[0], 'details')
                children = self.children(hint_disclosure)
                self.assertEqual([e[0] for e in children], ['summary', 'p'])
                _, question = children
                self.assertEqual(self.children(question), [])
                hint = text(question)
                self.assertRegex(hint, r'^¿[^¿?]+\?$')
                self.assertLessEqual(len(hint.split()), 25)
                self.assertNotRegex(hint.lower(),
                                    r'\d|[=+*/]|deriv|integr|evalu|sustitu|igual[áa]|sum[áa]|rest[áa]|multiplic|divid|resolv')

    def test_each_orientation_links_to_unique_theory_anchors_in_same_tab(self):
        orientations = []
        for (_, anchor, _), section in zip(INCISOS, self.sections):
            with self.subTest(inciso=anchor):
                self.assertEqual(len(section), 5)
                orientation = section[3]
                orientations.append(orientation)
                self.assertTrue(self.doc.select('a', orientation))
        links = [e for e in self.doc.select('a') if any(
            parent[0] == 'details' for parent in e[2]) or urlsplit(e[1]['href']).path in THEORY_PATHS]
        self.assertTrue(links)
        targets = {}
        for link in links:
            route = link[1]['href']
            with self.subTest(route=route):
                href = urlsplit(route)
                self.assertTrue(any(p is o for p in link[2] for o in orientations))
                self.assertNotIn('target', link[1])
                self.assertFalse(href.scheme or href.netloc or href.query or href.path.startswith('/'))
                self.assertIn(href.path, THEORY_PATHS)
                self.assertTrue(href.fragment)
                if href.path not in targets:
                    targets[href.path] = Document(PAGE.parent / href.path)
                self.assertEqual(sum(e[1].get('id') == unquote(href.fragment)
                                     for e in targets[href.path].elements), 1)

    def test_orientations_name_data_goal_and_units_before_tool(self):
        units = ('metros', 'minutos', 'm/min', 'minutos', 'metros',
                 'metros', 'litros', 'm/min', 'metros', 'pesos')
        for (_, anchor, _), section, unit in zip(INCISOS, self.sections, units):
            with self.subTest(inciso=anchor):
                orientation = section[3]
                self.assertEqual(orientation[0], 'details')
                paragraphs = self.doc.select('p', orientation)
                data, goal, tool = paragraphs[:3]
                self.assertTrue(text(data).startswith('Se conoce.'))
                self.assertTrue(text(goal).startswith('Se busca.'))
                self.assertIn(unit, text(goal))
                self.assertTrue(text(tool).startswith('Herramienta.'))

    def test_exact_results_and_explicit_assumptions(self):
        answers = (('75 m',), ('4 min',), ('50 m/min', '25 m/min'), ('2 min',), ('100 m',), (),
                   ('525 L', '700 L'), ('100 m/min', '125 m/min'), ('156,25 m', '100 m'),
                   ('$ 2.450.000', '$ 3.828.125', '0 m'))
        for number, (section, results) in enumerate(zip(self.sections, answers), 1):
            with self.subTest(inciso=number):
                solution = section[4]
                self.assertEqual(solution[0], 'details')
                check, = self.doc.select('details', solution)
                for result in results:
                    self.assertIn(result, text(check))
                if number == 6:
                    self.assertIn('h_2(t) = 125t - 25t^2 + C',
                                  [text(e) for e in self.doc.select('annotation', solution)])
                if number in (6, 9, 10):
                    orientation = section[3]
                    self.assertIn('no da la altura inicial del V2', text(orientation))
                    self.assertIn('C = 0', [text(e) for e in self.doc.select('annotation', orientation)])
                    self.assertIn('Supuesto de altura inicial.',
                                  [text(e) for e in self.doc.select('strong', orientation)])
                if number == 10:
                    self.assertIn('regreso al nivel de despegue', text(orientation))
                    self.assertIn('Supuesto de final del vuelo.',
                                  [text(e) for e in self.doc.select('strong', orientation)])

    def test_only_the_text_size_module_and_no_reader_or_inline_handlers(self):
        script, = self.doc.select('script')
        self.assertEqual(script[1], {'type': 'module', 'src': '../../evaluaciones/analisis-matematico/tamano.mjs'})
        self.assertEqual(text(script), '')
        self.assertFalse(any(k.startswith(('data-reader-', 'data-speech', 'on'))
                             for _, attrs, _, _ in self.doc.elements for k in attrs))
