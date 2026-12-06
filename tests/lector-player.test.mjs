import assert from 'node:assert/strict';
import { withBrowser } from './lector-browser-helper.mjs';

await withBrowser(async ({ evaluate, call }) => {
  assert.deepEqual(await evaluate(`(() => {
    const open = document.querySelector('[data-lector-open]');
    open.click();
    const bar = document.querySelector('[data-lector-bar]');
    const progress = bar.querySelector('progress');
    return { speech: spoken.length, open: open.getAttribute('aria-expanded'),
      max: progress?.max ?? null, value: progress?.value ?? null,
      count: bar.querySelector('[data-lector-point]').options.length,
      tabbable: progress?.tabIndex ?? null,
      unavailable: bar.querySelector('[role=status]').textContent.includes('No hay voces') };
  })()`), { speech: 0, open: 'true', max: 25, value: 1, count: 25, tabbable: -1, unavailable: true });

  assert.deepEqual(await evaluate(`(() => {
    voices.push({ name: 'Argentina', lang: 'es-AR', voiceURI: 'ar', localService: true },
      { name: 'México remota', lang: 'es-MX', voiceURI: 'mx', localService: false });
    dispatchEvent(new Event('voiceschanged'));
    const get = name => document.querySelector('[data-lector-' + name + ']');
    const meter = get('bar').querySelector('progress');
    const point = get('point'); point.selectedIndex = 1; point.dispatchEvent(new Event('change'));
    const voice = get('voice'); voice.value = 'mx'; voice.dispatchEvent(new Event('change'));
    const play = get('play'); play.click();
    const first = spoken.at(-1), start = meter.value;
    const playing = play.getAttribute('aria-label') === 'Pausar';
    play.click();
    const paused = play.getAttribute('aria-label') === 'Reanudar' && get('status').textContent === 'En pausa.';
    play.click();
    const resumed = play.getAttribute('aria-label') === 'Pausar' && active === first && spoken.length === 1;
    first.onend();
    const chunk = meter.value;
    const second = spoken.at(-1);
    get('settings-toggle').click(); get('settings-toggle').click(); get('minimize').click();
    const miniFocus = document.activeElement === get('mini-play');
    get('restore').click();
    const same = active === second && second !== first;
    const restored = document.activeElement === get('minimize') && get('settings').hidden;
    get('settings-toggle').click(); get('stop').click();
    const stopped = active === null && meter.value === 2 && get('status').textContent === 'Detenido.';
    get('play').click();
    const restarted = spoken.at(-1).text === first.text && meter.value === 2;
    second.onend();
    get('next').click();
    const next = meter.value, last = spoken.at(-1), beforeClose = spoken.length;
    get('close').click(); last.onend();
    return {start, chunk, next, same, miniFocus, restored, stopped, restarted,
      playing, paused, resumed, voice: first.voice.voiceURI, focused: document.activeElement === get('open'),
      expanded: get('open').getAttribute('aria-expanded'),
      hidden: get('bar').hidden && get('mini').hidden,
      cancelled: active === null && spoken.length === beforeClose};
  })()`), {start: 2, chunk: 2, next: 3, same: true, miniFocus: true, restored: true,
    stopped: true, restarted: true, playing: true, paused: true, resumed: true,
    voice: 'mx', focused: true, expanded: 'false', hidden: true, cancelled: true});

  assert.deepEqual(await evaluate(`(() => {
    const get = name => document.querySelector('[data-lector-' + name + ']');
    get('open').click(); get('settings-toggle').click();
    const preference = get('follow-enabled');
    const before = spoken.length;
    preference.click(); get('close').click(); get('open').click();
    get('settings-toggle').click();
    dispatchEvent(new WheelEvent('wheel', {deltaY:10}));
    const disabled = !preference.checked && get('follow').hidden;
    preference.click(); dispatchEvent(new WheelEvent('wheel', {deltaY:10}));
    const suspended = preference.checked && !get('follow').hidden;
    get('follow').click();
    return {disabled, suspended, resumed: preference.checked && get('follow').hidden,
      silent: spoken.length === before};
  })()`), {disabled: true, suspended: true, resumed: true, silent: true});

  await evaluate(`document.querySelector('[data-lector-follow-enabled]').click()`);
  await call('Page.reload');
  for (let i = 0; i < 100 && !await evaluate(`!!document.querySelector('[data-lector-open]')`); i++) {
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  assert.deepEqual(await evaluate(`(() => {
    const get = name => document.querySelector('[data-lector-' + name + ']');
    get('open').click(); get('settings-toggle').click();
    const disabled = !get('follow-enabled').checked;
    get('follow-enabled').click();
    const mini = get('minimize'); mini.click();
    const unavailable = get('mini-status').textContent.includes('No hay voces');
    get('restore').click();
    for (let i=0; i<6; i++) document.querySelector('#texto-mas').click();
    return {disabled, unavailable, speech:spoken.length, size:document.querySelector('#texto-tamano').textContent,
      atLimit:document.querySelector('#texto-mas').disabled};
  })()`), {disabled:true, unavailable:true, speech:0, size:'120%', atLimit:true});
  for (const [width, height] of [[320, 640], [640, 320], [1280, 900]]) {
    await call('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor:1, mobile:width < 900});
    assert.deepEqual(await evaluate(`(async () => {
      const get = name => document.querySelector('[data-lector-' + name + ']');
      const bar = get('bar'), toggle = get('settings-toggle'), settings = get('settings');
      const frame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const reserve = () => parseFloat(getComputedStyle(document.body).paddingBottom);
      bar.style.fontSize = '';
      bar.style.fontSize = parseFloat(getComputedStyle(bar).fontSize) * 1.6 + 'px';
      dispatchEvent(new WheelEvent('wheel', {deltaY:10}));
      await frame(); const compact = bar.getBoundingClientRect().height;
      if (innerWidth !== ${width} || compact >= innerHeight / 2) {
        throw new Error('Compacto al 160 %: ' + JSON.stringify({width:innerWidth, height:innerHeight, compact}));
      }
      toggle.click(); await frame();
      const box = bar.getBoundingClientRect(), config = settings.getBoundingClientRect();
      const expanded = toggle.getAttribute('aria-expanded') === 'true' &&
        document.getElementById(toggle.getAttribute('aria-controls')) === settings;
      const fits = document.documentElement.scrollWidth <= innerWidth && box.top > 0 && box.right <= innerWidth &&
        config.top >= box.top && config.height > 44 && box.height > compact && Math.abs(box.height - reserve()) < 1;
      const targets = [...bar.querySelectorAll('button, select, .lector-seguimiento')].filter(e => e.getClientRects().length)
        .every(e => { const r = e.getBoundingClientRect(); return r.width >= 44 && r.height >= 44 && r.right <= box.right; });
      settings.querySelector('select').focus({preventScroll:true});
      document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape', bubbles:true}));
      const escape = document.activeElement === toggle && settings.hidden;
      toggle.click(); get('minimize').click(); await frame();
      const mini = Math.abs(get('mini').getBoundingClientRect().height - reserve()) < 1 && reserve() > 0;
      get('restore').click(); await frame();
      const restored = settings.hidden && toggle.getAttribute('aria-expanded') === 'false' && Math.abs(compact - reserve()) < 1;
      return {expanded, fits, targets, escape, mini, restored};
    })()`), {expanded:true, fits:true, targets:true, escape:true, mini:true, restored:true}, `reflujo a ${width} × ${height}, controles al 160 % y tamaño de lectura máximo de Fluidos`);
  }
}, {beforeNavigate: `
  window.spoken = []; window.voices = []; window.active = null;
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  Object.defineProperty(window, 'speechSynthesis', {value: {
    getVoices: () => voices, speak: u => { active = u; spoken.push(u); },
    addEventListener: (...args) => addEventListener(...args), removeEventListener: (...args) => removeEventListener(...args),
    cancel: () => { active = null; }
  }});
`});
