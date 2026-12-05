import assert from 'node:assert/strict';
import test from 'node:test';
import { mountTextSize } from '../assets/shared/text-size.mjs';

function fixture(storage) {
  const keys = ['less', 'more', 'reset', 'value'];
  const ui = Object.fromEntries(keys.map(key => [key, new EventTarget()]));
  const styles = new Map();
  const content = { style: { setProperty: (key, value) => styles.set(key, value) } };
  const controls = { hidden: true, querySelector: selector => ui[selector.slice(11, -1)] };
  mountTextSize({ controls, content, storage });
  return { controls, ui, scale: () => styles.get('--reading-scale'), click: key => ui[key].dispatchEvent(new Event('click')) };
}

test('el tamaño escala solo la lectura, tiene límites y se conserva hasta restablecerlo', () => {
  const data = new Map();
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  const view = fixture(storage);
  assert.equal(view.controls.hidden, false);
  assert.equal(view.ui.value.value, '100 %');
  for (let i = 0; i < 12; i++) view.click('more');
  assert.equal(view.ui.value.value, '160 %');
  assert.equal(view.scale(), '1.6');
  assert.equal(view.ui.more.disabled, true);
  const restored = fixture(storage);
  assert.equal(restored.ui.value.value, '160 %');
  for (let i = 0; i < 12; i++) restored.click('less');
  assert.equal(restored.ui.value.value, '90 %');
  assert.equal(restored.ui.less.disabled, true);
  restored.click('reset');
  assert.equal(restored.scale(), '1');
  assert.equal(fixture(storage).ui.value.value, '100 %');
});

test('el tamaño se puede cambiar con almacenamiento bloqueado o inválido', () => {
  const fail = () => { throw new Error('Almacenamiento bloqueado'); };
  const view = fixture({ getItem: fail, setItem: fail });
  view.click('more');
  assert.equal(view.ui.value.value, '110 %');
  assert.equal(fixture({ getItem: () => '999' }).scale(), '1');
});
