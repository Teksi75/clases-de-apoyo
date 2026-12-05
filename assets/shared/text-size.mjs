const KEY = 'clases-de-apoyo:reading-size:v1';
const MIN = 90;
const MAX = 160;
const DEFAULT = 100;
const STEP = 10;

export function mountTextSize({ controls, content, storage }) {
  if (!controls || !content) return;
  const [less, more, reset, value] = ['less', 'more', 'reset', 'value']
    .map(name => controls.querySelector(`[data-size-${name}]`));
  if (!less || !more || !reset || !value) return;

  let size = DEFAULT;
  try {
    storage ??= globalThis.localStorage;
    const saved = Number(storage?.getItem(KEY));
    if (saved >= MIN && saved <= MAX && saved % STEP === 0) size = saved;
  } catch { /* Reading controls remain usable with storage disabled. */ }

  function render() {
    content.style.setProperty('--reading-scale', String(size / 100));
    value.value = `${size} %`;
    less.disabled = size === MIN;
    more.disabled = size === MAX;
  }

  function apply(next) {
    size = Math.max(MIN, Math.min(MAX, next));
    render();
    try { storage?.setItem(KEY, String(size)); } catch { /* Optional persistence. */ }
  }

  less.addEventListener('click', () => apply(size - STEP));
  more.addEventListener('click', () => apply(size + STEP));
  reset.addEventListener('click', () => apply(DEFAULT));
  render();
  controls.hidden = false;
}
