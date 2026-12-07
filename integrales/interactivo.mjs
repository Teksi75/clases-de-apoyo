export function counterAt(t, constant) {
  return 4 * t + t ** 2 + constant;
}

export function counterSlope(t) {
  return 4 + 2 * t;
}

const intervalEnd = 3;
export const exactTotal = counterAt(intervalEnd, 0);

export function rectangleSums(n) {
  // Sobre cada tramo, el trapecio promedia los dos rectángulos.
  const width = intervalEnd / n;
  const gap = (counterSlope(intervalEnd) - counterSlope(0)) * width;
  return { below: exactTotal - gap / 2, above: exactTotal + gap / 2, gap };
}

const format = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 3 });
const megabytes = value => `${format.format(value)} ${value === 1 ? 'megabyte' : 'megabytes'}`;

function mountRectangles(section) {
  const controls = section.querySelector('#rectangulos-controles');
  const count = section.querySelector('#rectangulos-subdivisiones');
  const status = section.querySelector('#rectangulos-estado');
  const lower = section.querySelector('#rectangulos-defecto');
  const upper = section.querySelector('#rectangulos-exceso');
  const cuts = section.querySelector('#rectangulos-cortes');
  if (!controls || !count || !status || !lower || !upper || !cuts) return;

  function render() {
    const n = count.valueAsNumber;
    const { below, above, gap } = rectangleSums(n);
    const x = t => 48 + 84 * t;
    const y = t => 160 - 11 * counterSlope(t);
    const bottom = [];
    const top = [];
    const sides = [];
    for (let i = 0; i < n; i++) {
      const left = intervalEnd * i / n;
      const right = intervalEnd * (i + 1) / n;
      bottom.push(`M${x(left)} ${y(left)}H${x(right)}`);
      top.push(`M${x(left)} ${y(right)}H${x(right)}`);
      sides.push(`M${x(right)} 160V${y(left)}`);
    }
    lower.setAttribute('d', bottom.join(' '));
    upper.setAttribute('d', top.join(' '));
    cuts.setAttribute('d', sides.join(' '));
    status.textContent = `${n} ${n === 1 ? 'tramo' : 'tramos'}. Por defecto: ${megabytes(below)}. Por exceso: ${megabytes(above)}. Valor exacto: ${megabytes(exactTotal)}. Brecha: ${megabytes(gap)}. Cuantos más tramos, menor es la brecha.`;
  }

  count.addEventListener('input', render);
  render();
  controls.hidden = false;
}

function mountFamily(section) {
  const controls = section.querySelector('#primitivas-controles');
  const constant = section.querySelector('#primitivas-constante');
  const required = section.querySelector('#primitivas-condicion');
  const status = section.querySelector('#primitivas-estado');
  const graph = section.querySelector('#primitivas-grafico');
  const target = section.querySelector('#primitivas-objetivo');
  if (!controls || !constant || !required || !status || !graph || !target) return;

  function render() {
    const initial = counterAt(0, constant.valueAsNumber);
    const requiredInitial = Number(required.value);
    graph.setAttribute('transform', `translate(0 ${-3 * initial})`);
    target.setAttribute('transform', `translate(0 ${-3 * requiredInitial})`);
    const verdict = initial === requiredInitial ? 'Cumple' : 'No cumple';
    status.textContent = `Con C igual a ${megabytes(initial)}, el contador empieza en ${megabytes(initial)}. ${verdict} la condición de empezar en ${megabytes(requiredInitial)}. A los 2 segundos, la pendiente sigue siendo de ${counterSlope(2)} megabytes por segundo.`;
  }

  constant.addEventListener('input', render);
  required.addEventListener('change', render);
  render();
  controls.hidden = false;
}

if (typeof document !== 'undefined') {
  const rectangles = document.getElementById('aproximaciones-con-rectangulos');
  const family = document.getElementById('familia-y-condicion-inicial');
  if (rectangles) mountRectangles(rectangles);
  if (family) mountFamily(family);
}
