// Shared player on Resoluciones lógicas: its own engine and extraction, one player, no old dock.
import assert from 'node:assert/strict';
import { withBrowser } from './lector-browser-helper.mjs';

const stub = `
  window.spoken = []; window.voices = []; window.active = null; window.cancels = 0; window.pauses = 0; window.resumes = 0; window.errors = [];
  addEventListener('error', event => errors.push(event.message));
  addEventListener('unhandledrejection', event => errors.push(String(event.reason)));
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  Object.defineProperty(window, 'speechSynthesis', { value: {
    getVoices: () => voices, speak: utterance => { active = utterance; spoken.push(utterance); },
    addEventListener: (...args) => addEventListener(...args), removeEventListener: (...args) => removeEventListener(...args),
    cancel: () => { cancels++; active = null; }, pause: () => pauses++, resume: () => resumes++,
  }});
`;
const sampleVoices = `voices = [
  { name: 'Argentina', lang: 'es-AR', voiceURI: 'ar', localService: true },
  { name: 'Google español de Estados Unidos', lang: 'es-US', voiceURI: 'us', localService: false },
  { name: 'Helena', lang: 'es-ES', voiceURI: 'es', localService: true },
]; dispatchEvent(new Event('voiceschanged'));`;

async function start({ call, evaluate, url }) {
  const target = url('resoluciones-logicas/index.html');
  await call('Page.navigate', { url: target });
  for (let i = 0; i < 100; i++) {
    if (await evaluate(`location.href === ${JSON.stringify(target)} && document.readyState === 'complete' && !!document.querySelector('[data-lector-open]')`)) break;
    await new Promise(resolve => setTimeout(resolve, 50));
    if (i === 99) assert.fail('No se montó el reproductor compartido en Resoluciones lógicas');
  }
  await evaluate(`window.get = name => document.querySelector('[data-lector-' + name + ']')`);
}

await withBrowser(async context => {
  const { evaluate, call } = context;
  await start(context);
  await evaluate(sampleVoices);

  assert.deepEqual(await evaluate(`({
    players: document.querySelectorAll('[data-lector]').length,
    oldReader: document.querySelectorAll('[data-reader-dock], [data-reader-launch], [data-reader-controls]').length,
    speech: spoken.length, barHidden: get('bar').hidden,
    reserve: parseFloat(getComputedStyle(document.body).paddingBottom),
    math: document.querySelectorAll('math').length, narrated: document.querySelectorAll('math[data-speech]').length,
    policy: document.querySelector('[data-reading-content]').dataset.readerVoices, errors,
  })`), { players: 1, oldReader: 0, speech: 0, barHidden: true, reserve: 0, math: 1, narrated: 1, policy: 'any', errors: [] },
  'una sola barra, cerrada y en silencio');

  assert.deepEqual(await evaluate(`(() => { get('open').click(); return {
    speech: spoken.length, expanded: get('open').getAttribute('aria-expanded'), bar: !get('bar').hidden,
    title: get('material').textContent, status: get('status').textContent,
    highlighted: document.querySelectorAll('.lector-activo').length,
    focus: document.activeElement === get('play'),
    reserve: parseFloat(getComputedStyle(document.body).paddingBottom) > 0,
  }; })()`), { speech: 0, expanded: 'true', bar: true, title: 'Resoluciones lógicas', status: 'Listo para reproducir.',
    highlighted: 0, focus: true, reserve: true }, 'abrir no reproduce');

  const expected = await evaluate(`import('../assets/shared/speech-content.mjs').then(({ collectSpeech }) => {
    const all = collectSpeech(document.querySelector('[data-reading-content]'));
    const chapter = document.getElementById('condiciones');
    const scoped = all.filter(block => chapter.contains(block.element));
    return { total: all.length, chapter: scoped.length, chapterFirst: scoped[0].text, chapterSecond: scoped[1].text,
      chapterLast: scoped.at(-1).text, wholeFirst: all[0].text };
  })`);
  assert.ok(expected.total > 60 && expected.chapter > 10);

  assert.deepEqual(await evaluate(`({
    voices: [...get('voice').options].map(option => option.value), voice: get('voice').value,
    chapters: [...get('chapter').options].map(option => option.textContent),
    points: get('point').options.length, progress: get('progress').textContent, location: get('location').textContent,
    notice: get('voices-status').textContent,
  })`), { voices: ['ar', 'us', 'es'], voice: 'ar',
    chapters: ['Todo el cuaderno', '1. Del problema al pseudocódigo', '2. Tomar decisiones', '3. Elegir un caso con SEGÚN',
      '4. Repetir con bucles', '5. Dibujar un diagrama de flujo'],
    points: expected.total, progress: `Fragmento 1 de ${expected.total}`, location: 'Todo el cuaderno / Cómo estudiar con este cuaderno',
    notice: '' }, 'voces en línea y locales, capítulos y progreso');

  assert.deepEqual(await evaluate(`(() => { const chapter = get('chapter');
    chapter.value = 'condiciones'; chapter.dispatchEvent(new Event('change'));
    return { speech: spoken.length, progress: get('progress').textContent, points: get('point').options.length,
      headings: [...get('heading').options].map(option => option.textContent), location: get('location').textContent };
  })()`), { speech: 0, progress: `Fragmento 1 de ${expected.chapter}`, points: expected.chapter,
    headings: ['2. Tomar decisiones', 'Ejemplo resuelto: categorías de una maratón', 'Práctica: par o impar', 'Dos decisiones que el apunte no resuelve'],
    location: '2. Tomar decisiones' }, 'elegir capítulo no reproduce y limita el alcance');

  assert.deepEqual(await evaluate(`(() => { get('play').click(); const first = spoken.at(-1); get('next').click(); return {
    first: first.text, voice: first.voice.voiceURI, second: spoken.at(-1).text, speech: spoken.length,
    status: get('status').textContent, progress: get('progress').textContent,
    highlighted: document.querySelectorAll('.lector-activo').length,
  }; })()`), { first: expected.chapterFirst, voice: 'ar', second: expected.chapterSecond, speech: 2,
    status: 'Leyendo.', progress: `Fragmento 2 de ${expected.chapter}`, highlighted: 1 },
  'siguiente avanza dentro del capítulo');

  assert.deepEqual(await evaluate(`(() => { const point = get('point'); point.value = String(point.options.length - 1); point.dispatchEvent(new Event('change'));
    get('play').click(); get('next').click();
    return { progress: get('progress').textContent, text: spoken.at(-1).text, inChapter: document.getElementById('condiciones').contains(document.querySelector('.lector-activo')) };
  })()`), { progress: `Fragmento ${expected.chapter} de ${expected.chapter}`, text: expected.chapterLast, inChapter: true },
  'siguiente en el último fragmento del capítulo no sale del capítulo');

  const run = await evaluate(`(() => {
    const chapter = get('chapter'); chapter.value = ''; chapter.dispatchEvent(new Event('change'));
    get('play').click();
    const texts = []; let changes = 0, last = get('progress').textContent, guard = 0;
    while (!get('status').textContent.includes('terminada') && guard++ < 5000) {
      const utterance = spoken.at(-1); texts.push(utterance.text); utterance.onend();
      const now = get('progress').textContent; if (now !== last) { changes++; last = now; }
    }
    return { guard, texts, changes, final: get('progress').textContent, status: get('status').textContent, highlighted: document.querySelectorAll('.lector-activo').length };
  })()`);
  assert.ok(run.guard < 5000);
  assert.equal(run.final, `Fragmento ${expected.total} de ${expected.total}`);
  assert.equal(run.changes, expected.total - 1, 'cada fragmento cuenta una vez, no cada trozo de síntesis');
  assert.ok(run.texts.length > expected.total, 'hay trozos de síntesis que no son fragmentos');
  assert.ok(run.texts.some(text => text.includes('la edad es mayor o igual que dieciocho')), 'lee la frase de autoría');
  assert.equal(run.texts.some(text => text.includes('≥')), false, 'no lee el símbolo');
  assert.equal(run.highlighted, 0);

  assert.deepEqual(await evaluate(`(() => { const before = spoken.length;
    get('play').click(); const first = spoken.at(-1).text;
    get('play').click(); const paused = get('status').textContent; get('play').click(); const resumed = get('status').textContent;
    get('minimize').click();
    const mini = { bar: get('bar').hidden, mini: !get('mini').hidden, status: get('mini-status').textContent, speech: spoken.length - before };
    get('restore').click();
    const restored = { bar: !get('bar').hidden, focus: document.activeElement === get('minimize'), speech: spoken.length - before };
    window.late = spoken.at(-1); const beforeClose = window.cancels; get('close').click(); const closed = window.cancels - beforeClose;
    late.onend(); late.onerror({ error: 'late' });
    return { first, paused, resumed, mini, restored, closed, late: spoken.length - before, active: window.active,
      highlighted: document.querySelectorAll('.lector-activo').length, hidden: get('bar').hidden && get('mini').hidden,
      reserve: parseFloat(getComputedStyle(document.body).paddingBottom), focus: document.activeElement === get('open'),
      expanded: get('open').getAttribute('aria-expanded') };
  })()`), { first: expected.wholeFirst, paused: 'En pausa.', resumed: 'Leyendo.',
    mini: { bar: true, mini: true, status: 'Leyendo.', speech: 1 }, restored: { bar: true, focus: true, speech: 1 },
    closed: 1, late: 1, active: null, highlighted: 0, hidden: true, reserve: 0, focus: true, expanded: 'false' },
  'pausa, minimizar sin reiniciar, cierre con foco y eventos obsoletos');

  const follow = await evaluate(`(() => { scrollTo(0, 300); get('open').click(); get('play').click();
    const focused = document.activeElement; let occluded = 0, moved = 0;
    for (let i = 0; i < 12; i++) {
      const before = scrollY; spoken.at(-1).onend();
      const block = document.querySelector('.lector-activo'); if (!block) break;
      const rect = block.getBoundingClientRect(), dock = innerHeight - parseFloat(getComputedStyle(document.body).paddingBottom);
      if (rect.bottom > dock + 1 && Math.abs(rect.top - 12) > 3) occluded++;
      if (scrollY !== before) moved++;
    }
    const focusKept = document.activeElement === focused;
    dispatchEvent(new WheelEvent('wheel', { deltaY: 10 })); const suspended = !get('follow').hidden;
    get('follow').click(); const resumed = get('follow').hidden;
    get('settings-toggle').click(); const preference = get('follow-enabled'); preference.click();
    dispatchEvent(new WheelEvent('wheel', { deltaY: 10 }));
    const disabled = !preference.checked && get('follow').hidden;
    preference.click(); get('settings-toggle').click();
    return { occluded, moved, focusKept, suspended, resumed, disabled, status: get('status').textContent };
  })()`);
  assert.ok(follow.moved >= 1, 'el seguimiento desplaza cuando el fragmento queda tapado');
  delete follow.moved;
  assert.deepEqual(follow, { occluded: 0, focusKept: true, suspended: true, resumed: true, disabled: true, status: 'Leyendo.' },
  'el seguimiento mantiene el texto sobre la barra sin mover el foco y se puede suspender o desactivar');

  for (const [width, height] of [[320, 640], [640, 320]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    assert.deepEqual(await evaluate(`(async () => {
      const bar = get('bar'), toggle = get('settings-toggle'), settings = get('settings');
      const frame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      bar.style.fontSize = '';
      bar.style.fontSize = parseFloat(getComputedStyle(bar).fontSize) * 1.6 + 'px';
      if (!settings.hidden) { toggle.click(); await frame(); }
      dispatchEvent(new WheelEvent('wheel', { deltaY: 10 }));
      await frame();
      const compact = bar.getBoundingClientRect().height;
      toggle.click(); await frame();
      const box = bar.getBoundingClientRect(), config = settings.getBoundingClientRect();
      return {
        width: innerWidth, compactFits: compact < innerHeight / 2,
        fits: document.documentElement.scrollWidth <= innerWidth && box.top > 0 && box.right <= innerWidth &&
          config.top >= box.top && Math.abs(box.height - parseFloat(getComputedStyle(document.body).paddingBottom)) < 1,
        targets: [...bar.querySelectorAll('button, select, .lector-seguimiento')].filter(element => element.getClientRects().length)
          .every(element => { const rect = element.getBoundingClientRect(); return rect.width >= 44 && rect.height >= 44 && rect.right <= box.right; }),
      };
    })()`), { width, compactFits: true, fits: true, targets: true }, `reflujo a ${width} × ${height} con controles al 160 %`);
  }
  assert.deepEqual(await evaluate(`(() => { get('close').click(); return errors; })()`), []);
  console.log('PASS reproductor compartido en Resoluciones lógicas');
}, { beforeNavigate: stub });

await withBrowser(async context => {
  const { evaluate } = context;
  await start(context);
  assert.deepEqual(await evaluate(`(() => { get('open').click(); get('play').click();
    const link = document.querySelector('.notebook-index a[href="#bucles"]'); link.click();
    return { speech: spoken.length, status: get('status').textContent, mini: get('mini-status').textContent,
      hash: location.hash, options: get('voice').options.length, errors };
  })()`), { speech: 0, status: 'No hay voces en español disponibles.', mini: 'No hay voces en español disponibles.',
    hash: '#bucles', options: 0, errors: [] }, 'sin voces el cuaderno sigue navegable');
}, { beforeNavigate: stub });

await withBrowser(async context => {
  const { evaluate } = context;
  await start(context);
  assert.deepEqual(await evaluate(`(() => { get('open').click();
    const option = get('voice').options[0]?.textContent;
    const before = spoken.length;
    get('play').click();
    const first = spoken.at(-1);
    const playing = get('status').textContent;
    first?.onerror({ error: 'voice-unavailable' });
    const failure = get('status').textContent;
    const afterError = spoken.length;
    ${sampleVoices}
    const afterDiscovery = spoken.length;
    get('play').click();
    return { option, before, lang: first?.lang, explicitVoice: Boolean(first?.voice), playing, failure,
      afterError, afterDiscovery, nextVoice: spoken.at(-1)?.voice?.voiceURI, errors };
  })()`), { option: 'Voz automática (español)', before: 0, lang: 'es', explicitVoice: false, playing: 'Leyendo.',
    failure: 'El navegador no pudo reproducir la voz automática en español.',
    afterError: 1, afterDiscovery: 1, nextVoice: 'ar', errors: [] });
}, { beforeNavigate: stub + `Object.defineProperty(navigator, 'userAgent', { value: 'Mozilla/5.0 (Linux; Android 15)' });` });

await withBrowser(async context => {
  const { evaluate } = context;
  await start(context);
  assert.deepEqual(await evaluate(`(() => { get('open').click(); get('play').click();
    return { speech: typeof speechSynthesis, status: get('status').textContent,
      narrated: document.querySelectorAll('math[data-speech]').length, chapters: document.querySelectorAll('article[id]').length, errors };
  })()`), { speech: 'undefined', status: 'La síntesis de voz no está disponible.', narrated: 1, chapters: 5, errors: [] },
  'sin API de voz el cuaderno sigue disponible');
}, { beforeNavigate: `window.errors = []; addEventListener('error', event => errors.push(event.message));
  Object.defineProperty(window, 'speechSynthesis', { value: undefined }); Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: undefined });` });
