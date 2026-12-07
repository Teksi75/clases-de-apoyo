"""Public HTML contract for the December drone pilot and its extra activity."""
import unittest
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

from test_analisis_practica_index import Document, ROOT, text


PAGE = ROOT / 'evaluaciones/diciembre/ejercicios.html'
INCISOS = (
    ('modo-sport', '1.1. Modo sport',
     'El fabricante DJI informa que, si se lo despega a una velocidad superior a 5 m/s, '
     'el dron ingresa en el modo sport. Determinar si despegó con ese modo activado.'),
    ('gráfico-y-tangente', '1.2. Interpretación gráfica',
     'Graficar h(t) e indicar en el gráfico qué significado geométrico tiene lo calculado en el punto anterior.'),
    ('llegada-al-techo', '1.3. Llegada al techo',
     'El techo del lugar tiene una altura de 20 metros. Determinar cuánto tarda el dron en tocarlo.'),
    ('altura-en-vuelo-libre', '1.4. Altura en vuelo libre',
     'Si el dron no volara en un lugar cerrado, ¿a qué altura llegaría a los 5 segundos de vuelo?'),
)
TRANSFER = 'Elaboración pedagógica adicional · Transferencia'
DERIVADAS = '../../derivadas/index.html#'
FUNCIONES = '../../teoria/index.html#funciones-'
EXPECTED_REFERENCES = {
    DERIVADAS + 'cambio-medio',
    DERIVADAS + 'cambio-instantaneo',
    DERIVADAS + 'reglas',
    DERIVADAS + 'interpretar',
    FUNCIONES + 'dominio-codominio-e-imagen',
    FUNCIONES + 'evaluar-buscar-preimágenes-y-encontrar-raíces',
}


class VisiblePrompts(HTMLParser):
    """Visible text of every blockquote; LaTeX annotations inside MathML are source, not content."""

    def __init__(self, path):
        super().__init__()
        self.prompts = []
        self._chunks = None
        self._depth = 0
        self._annotations = 0
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        if self._chunks is None:
            if tag == 'blockquote':
                self._chunks, self._depth = [], 0
            return
        if tag not in Document.VOID:
            self._depth += 1
        if tag == 'annotation':
            self._annotations += 1

    def handle_endtag(self, tag):
        if self._chunks is None:
            return
        if tag == 'annotation':
            self._annotations -= 1
        if tag == 'blockquote' and self._depth == 0:
            self.prompts.append(' '.join(''.join(self._chunks).split()))
            self._chunks = None
        elif tag not in Document.VOID:
            self._depth -= 1

    def handle_data(self, data):
        if self._chunks is not None and not self._annotations:
            self._chunks.append(data)


def solution_label(heading):
    return f'Resolución completa · {heading.split(". ", 1)[1].lower()}'


def check_label(heading):
    return f'Interpretación y comprobación · {heading.split(". ", 1)[1].lower()}'


class PilotoDron(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = Document(PAGE)
        reading, = [e for e in cls.doc.elements if 'data-reading-content' in e[1]]
        children = [e for e in cls.doc.elements if e[2] and e[2][-1] is reading]
        start = next(i for i, e in enumerate(children) if e[1].get('id') == 'dron')
        end = next(i for i in range(start + 1, len(children)) if children[i][0] == 'h2')
        cls.drone = children[start:end]

    def sections(self):
        boundaries = [i for i, e in enumerate(self.drone)
                      if e[0] == 'h3' and e[1].get('id') != 'transferencia-dron']
        boundaries.append(next((i for i, e in enumerate(self.drone)
                                if e[1].get('id') == 'transferencia-dron'), len(self.drone)))
        return [self.drone[start:end] for start, end in zip(boundaries, boundaries[1:])]

    def assert_native_disclosures(self, disclosures, labels):
        self.assertEqual(len(disclosures), len(labels))
        for disclosure, label in zip(disclosures, labels):
            self.assertEqual(disclosure[0], 'details')
            self.assertEqual(disclosure[1], {})  # Closed, no exclusive grouping or accessibility override.
            children = [e for e in self.doc.elements if e[2] and e[2][-1] is disclosure]
            summary, = [child for child in children if child[0] == 'summary']
            self.assertIs(children[0], summary)
            self.assertEqual(summary[1], {'class': 'notebook-disclosure-accent'})
            self.assertEqual(text(summary), label)
            self.assertGreater(len(children), 1)

    def solution_of(self, heading, section):
        """The resolution disclosure of one inciso, located by its public label."""
        solution, = [e for e in section if e[0] == 'details'
                     and text(self.summary_of(e)) == solution_label(heading)]
        return solution

    def summary_of(self, disclosure):
        """The summary that names the disclosure itself, not one nested inside it."""
        summary, = [child for child in self.doc.elements
                    if child[0] == 'summary' and child[2] and child[2][-1] is disclosure]
        return summary

    def test_preserves_public_headings_and_original_prompts(self):
        self.assertEqual((self.drone[0][1]['id'], text(self.drone[0])), ('dron', '1. Dron'))
        sections = self.sections()
        self.assertEqual(len(sections), 4)
        visible = VisiblePrompts(PAGE).prompts
        quotes = self.doc.select('blockquote')
        for (anchor, heading, prompt), (h3, quote, *_) in zip(INCISOS, sections):
            self.assertEqual((h3[1]['id'], text(h3)), (anchor, heading))
            self.assertEqual((quote[0], visible[quotes.index(quote)]), ('blockquote', prompt))
            self.assertTrue(any(unquote(a[1].get('href', '')) == '#' + anchor
                                for a in self.doc.select('a')))

    def test_inciso_body_is_hidden_behind_three_independent_summaries(self):
        names = set()
        for anchor, heading, _ in INCISOS:
            with self.subTest(inciso=anchor):
                section, = [s for s in self.sections() if s[0][1]['id'] == anchor]
                topic = heading.split('. ', 1)[1].lower()
                labels = [f'{level} · {topic}' for level in
                          ('Pista conceptual', 'Orientación del planteo', 'Resolución completa')]
                self.assertEqual([e[0] for e in section], ['h3', 'blockquote'] + ['details'] * 3)
                self.assert_native_disclosures(section[2:], labels)
                names.update(labels)
                concept, _, solution = section[2:]
                self.assertIn('¿', text(concept))
                check, = [e for e in self.doc.elements if e[0] == 'details' and solution in e[2]]
                self.assert_native_disclosures([check], [check_label(heading)])
                self.assertTrue(any(text(e) == 'Comprobación.' for e in self.doc.select('strong', check)))
                self.assertFalse(any(text(e) == 'Comprobación.' for e in self.doc.select('strong', solution)
                                     if check not in e[2]))
        self.assertEqual(len(names), 12)

    def test_attempt_instructions_and_return_path_are_visible_without_answers(self):
        preface = self.drone[:self.drone.index(self.sections()[0][0])]
        self.assertEqual([e[0] for e in preface], ['h2', 'blockquote', 'p', 'p'])
        self.assertIn('Intento autónomo.', text(preface[2]))
        self.assertIn('resolución completa', text(preface[2]))
        self.assertIn('interpretación y comprobación', text(preface[2]))
        self.assertIn('Atrás del navegador', text(preface[3]))
        self.assertIn('misma ayuda', text(preface[3]))
        self.assertFalse(any(e[0] in {'math', 'a', 'img'}
                             for e in self.doc.elements if any(p is preface[2] or p is preface[3] for p in e[2])))

    def test_theory_links_are_inside_closed_help_and_resolve_in_same_tab(self):
        observed = set()
        for disclosure in (e for e in self.drone if e[0] == 'details'):
            for link in self.doc.select('a', disclosure):
                href = urlsplit(link[1]['href'])
                self.assertNotIn('target', link[1])
                self.assertFalse(href.scheme or href.netloc or href.path.startswith('/'))
                target = Document(PAGE.parent / href.path)
                fragment = unquote(href.fragment)
                self.assertEqual(sum(e[1].get('id') == fragment for e in target.elements), 1)
                observed.add(href.path + '#' + fragment)
        self.assertEqual(observed, EXPECTED_REFERENCES)

    def test_endpoint_limit_and_original_figure_are_in_their_solutions(self):
        sport, graph, *_ = self.sections()
        solution = self.solution_of(INCISOS[0][1], sport)
        limits = [text(e) for e in self.doc.select('annotation', solution) if r'\lim' in text(e)]
        self.assertTrue(any(r'\Delta t\to 0^+' in expr for expr in limits))
        self.assertIn('por la derecha', text(solution))
        self.assertIn('No se activó el modo sport', text(solution))
        image, = self.doc.select('img')
        self.assertEqual(image[1]['src'], 'dron-altura-tangente.svg')
        graph_solution = self.solution_of(INCISOS[1][1], graph)
        self.assertTrue(any(p is graph_solution for p in image[2]))
        self.assertTrue(any(p[0] == 'figure' for p in image[2]))

    def test_extra_transfer_is_unnumbered_and_reveals_hint_or_full_solution(self):
        start = next((i for i, e in enumerate(self.drone) if e[1].get('id') == 'transferencia-dron'), None)
        self.assertIsNotNone(start)
        label, prompt, hint, solution = self.drone[start:]
        self.assertEqual((label[0], text(label), prompt[0]), ('h3', TRANSFER, 'p'))
        self.assertTrue(any(a[1].get('href') == '#transferencia-dron' for a in self.doc.select('a')))
        self.assertIn('42 Wh', text(prompt))
        self.assertIn('Elegí y justificá tu estrategia', text(prompt))
        for spoiler in ('deriv', 'preimagen', 'ecuación', '1,5', '3,2'):
            self.assertNotIn(spoiler, text(prompt).lower())
        self.assertEqual([text(e) for e in self.doc.select('annotation', prompt)],
                         [r'E(t) = 30 + \frac{20t}{t+1}', r'0 \le t \le 4'])
        self.assert_native_disclosures([hint, solution], ['Pista · transferencia', 'Resolución completa y comprobación · transferencia'])
        self.assertIn('1,5', text(solution))
        self.assertIn('3,2', text(solution))
        self.assertTrue(any(text(e) == 'Comprobación.' for e in self.doc.select('strong', solution)))

    def test_pilot_does_not_add_voice_or_scripted_disclosures(self):
        scripts = self.doc.select('script')
        self.assertEqual([e[1].get('src') for e in scripts],
                         ['../../evaluaciones/analisis-matematico/tamano.mjs'])
        self.assertFalse(any(k.startswith(('data-reader-', 'data-speech', 'on'))
                             for _, attrs, _, _ in self.doc.elements for k in attrs))
