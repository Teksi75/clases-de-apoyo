import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { counterAt, counterSlope, exactTotal, rectangleSums } from '../integrales/interactivo.mjs';

test('las sumas de los extremos dan las estimaciones conocidas', () => {
  assert.equal(exactTotal, 21);
  const near = (actual, expected) =>
    assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} no es ${expected}`);
  for (const [n, below, above, gap] of [[1, 12, 30, 18], [3, 18, 24, 6], [6, 19.5, 22.5, 3], [30, 20.7, 21.3, 0.6]]) {
    const sums = rectangleSums(n);
    near(sums.below, below);
    near(sums.above, above);
    near(sums.gap, gap);
  }
});

test('en todo el rango la brecha es 18/n y las dos sumas encierran el total', () => {
  for (let n = 1; n <= 30; n++) {
    const { below, above, gap } = rectangleSums(n);
    const width = 3 / n;
    let leftSum = 0;
    let rightSum = 0;
    for (let i = 0; i < n; i++) {
      leftSum += (4 + 2 * i * width) * width;
      rightSum += (4 + 2 * (i + 1) * width) * width;
    }
    assert.ok(below < exactTotal && exactTotal < above);
    assert.ok(Math.abs(gap - 18 / n) < 1e-9, `brecha ${gap} con ${n} tramos`);
    assert.ok(Math.abs(below - leftSum) < 1e-12);
    assert.ok(Math.abs(above - rightSum) < 1e-12);
  }
});

test('la constante fija la lectura inicial y no cambia el aumento ni la pendiente', () => {
  for (const offset of [-10, 0, 8, 10]) {
    assert.equal(counterAt(0, offset), offset);
    assert.equal(counterAt(2, offset), 12 + offset);
    assert.equal(counterAt(5, offset), 45 + offset);
    assert.equal(counterAt(3, offset) - counterAt(0, offset), 21);
    assert.equal((counterAt(3, offset) - counterAt(1, offset)) / 2, counterSlope(2));
  }
  assert.deepEqual([0, 2, 5].map(counterSlope), [4, 8, 14]);
});

test('el módulo no contiene URLs externas ni atributos de voz', async () => {
  const source = await readFile(new URL('../integrales/interactivo.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /(?:https?:)?\/\/[\w.-]/i);
  assert.doesNotMatch(source, /data-reader-/i);
});
