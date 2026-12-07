"""Public HTML checks for the LaTeX notation and the drone figure."""
from pathlib import Path
import unittest
from xml.etree import ElementTree

from test_analisis_practica_index import Document, MATERIALS

ROOT = Path(__file__).resolve().parents[1]
SOLUTIONS = ROOT / 'evaluaciones/diciembre'


class AnalisisPracticaMatematica(unittest.TestCase):
    def test_expressions_are_semantic_mathml_with_latex_source(self):
        for prompt, solution in MATERIALS:
            for page in (ROOT / f'material/texto/{prompt}.html', SOLUTIONS / f'{solution}.html'):
                with self.subTest(page=page.relative_to(ROOT)):
                    doc = Document(page)
                    maths = doc.select('math')
                    self.assertTrue(maths)
                    self.assertFalse(doc.select('code'), 'math must not be presented as code')
                    for math in maths:
                        self.assertEqual(math[1].get('xmlns'), 'http://www.w3.org/1998/Math/MathML')
                        self.assertNotEqual(math[1].get('aria-hidden'), 'true')
                        annotations = doc.select('annotation', math)
                        self.assertTrue(any(e[1].get('encoding') == 'application/x-tex' and ''.join(e[3]).strip()
                                            for e in annotations))

    def test_drone_graph_is_described_svg_instead_of_text_art(self):
        doc = Document(SOLUTIONS / 'ejercicios.html')
        self.assertFalse(doc.select('pre'))
        image, = [entry for entry in doc.select('img') if entry[1]['src'] == 'dron-altura-tangente.svg']
        self.assertIn('tangente', image[1]['alt'].lower())
        self.assertTrue(any(parent[0] == 'figure' for parent in image[2]))
        graph = ElementTree.parse(SOLUTIONS / image[1]['src']).getroot()
        self.assertEqual(graph.tag, '{http://www.w3.org/2000/svg}svg')
        self.assertTrue(graph.get('viewBox'))
        elements = {el.get('id'): el for el in graph.iter() if el.get('id')}
        names = graph.get('aria-labelledby', '').split()
        self.assertEqual(len(names), 2)
        self.assertTrue(all(elements[name].text.strip() for name in names))
        self.assertEqual(elements['parabola'].get('d').split()[0:2], elements['tangente'].get('d').split()[0:2])
        self.assertFalse(elements['parabola'].get('stroke-dasharray'))
        self.assertTrue(elements['tangente'].get('stroke-dasharray'))
