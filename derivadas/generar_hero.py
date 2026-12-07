"""Regenera el SVG de portada: python derivadas/generar_hero.py."""
import argparse
import re
from fractions import Fraction
from pathlib import Path


PAGE = Path(__file__).with_name('index.html')
MOTIF = re.compile(r'^    <svg class="notebook-motif"[^\n]*\n.*?^    </svg>', re.M | re.S)


def svg_motif():
    # Preserve the original quadratic Bézier. Its middle control point is
    # halfway in x, so the Bézier parameter is linear in SVG x coordinates.
    x0, x2 = 50, 264
    y0, y1, y2 = 152, 161, 42
    width = x2 - x0
    x1 = Fraction(x0 + x2, 2)
    linear, square = 2 * (y1 - y0), y0 - 2 * y1 + y2
    xa, xb = 157, 236
    axis_y, right = 168, 268

    def f(x):
        t = Fraction(x - x0, width)
        return y0 + linear*t + square*t*t

    def derivative(x):
        t = Fraction(x - x0, width)
        return (linear + 2*square*t) / width

    def number(value):
        return f'{float(value):.9f}'.rstrip('0').rstrip('.')

    ya, yb = f(xa), f(xb)
    slope = derivative(xa)
    left = xa + (axis_y - ya) / slope
    tangent_end = ya + slope * (right - xa)

    return f'''    <svg class="notebook-motif" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <!-- Coordenadas generadas por generar_hero.py. -->
      <path d="M34 {axis_y}H288 M42 176V26" fill="none" stroke="var(--muted)"/>
      <path d="M{x0} {y0} Q{number(x1)} {y1} {x2} {y2}" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M{number(left)} {axis_y} L{xa} {number(ya)} L{right} {number(tangent_end)}" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M{xa} {number(ya)} {xb} {number(yb)}" fill="none" stroke="var(--muted)" stroke-dasharray="5 4" stroke-width="2"/>
      <circle cx="{xa}" cy="{number(ya)}" r="5" fill="currentColor"/>
      <circle cx="{xb}" cy="{number(yb)}" r="4" fill="currentColor"/>
    </svg>'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verificá el SVG sin escribir el HTML.')
    args = parser.parse_args()
    original = PAGE.read_bytes()
    newline = '\r\n' if b'\r\n' in original else '\n'
    html = original.decode('utf-8').replace('\r\n', '\n')
    updated, count = MOTIF.subn(lambda _: svg_motif(), html)
    if count != 1:
        parser.exit(1, f'Se esperaba un único SVG de portada; se encontraron {count}.\n')
    if html != updated:
        if args.check:
            parser.exit(1, 'El SVG de portada está desactualizado. Ejecutá python derivadas/generar_hero.py.\n')
        PAGE.write_bytes(updated.replace('\n', newline).encode('utf-8'))


if __name__ == '__main__':
    main()
