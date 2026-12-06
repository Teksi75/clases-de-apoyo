import { createReader } from './reader.mjs';
import { collectSpeech } from './speech-content.mjs';
import { mountPlayer } from './player.mjs';
import { getReaderScrollDelta } from './reader-dock.mjs';

const STATUS = {
  idle: 'Listo para reproducir.', playing: 'Leyendo.', paused: 'En pausa.',
  stopped: 'Detenido.', finished: 'Lectura terminada.', error: 'Error de lectura.',
};
const RATES = [0.75, 1, 1.25, 1.5];
const HEADING = 'h2, h3';
const EMPTY_SCOPE = 'No hay texto visible en el apartado elegido.';
const option = (value, label) => ({ value: String(value), label });
const menu = (options, value) => ({ options, value: String(value) });

/**
 * Shared player for notebooks that keep the editorial extraction: `collectSpeech` for the text
 * (authored `data-speech` first, tables row by row) and `createReader` for the queue, voices and rate.
 * Chapters are the `[id][data-reader-start]` scopes; reading one reads only that article.
 * The page declares its voice policy on the content root: `data-reader-voices="any"` also offers
 * the network-backed voices the browser reports, otherwise only voices local to the device.
 * @param {{content: Element, launcherHost: Element, panelHost?: Element, before?: Element|null,
 *   materialTitle?: string, allowOnlineVoices?: boolean, resolveSpeech?: (element: Element) => string|null}} options
 */
export function mountReaderPlayer({ content, launcherHost, panelHost = content?.parentElement, before = content, materialTitle = '', allowOnlineVoices = false, resolveSpeech }) {
  if (!content || !launcherHost) throw new TypeError('Se requieren el contenido y el anfitrión del botón');
  const document = content.ownerDocument;
  const view = document.defaultView;
  const targets = new Map();
  for (const candidate of content.querySelectorAll('[id][data-reader-start]')) {
    const title = candidate.getAttribute('data-reader-start').trim();
    if (title && !targets.has(candidate.id)) targets.set(candidate.id, { element: candidate, title });
  }
  const all = collectSpeech(content, { resolveSpeech });
  let queue = all, context = '', selected = 0, highlighted = null, message = '';
  let followEnabled = true, followSuspended = false;
  const followKey = `lector-seguimiento:${view.location.pathname}`;
  try { followEnabled = view.sessionStorage.getItem(followKey) !== 'off'; } catch { /* preferencia en memoria */ }

  const player = mountPlayer({
    launcherHost, panelHost, before, spaceTarget: document.body, materialTitle, onSpaceIncrease: followActive, onAction,
  });
  const reader = createReader({
    synthesis: view.speechSynthesis, Utterance: view.SpeechSynthesisUtterance, onChange: render, allowOnlineVoices, allowSystemVoice: true,
  });

  const contextTitle = () => targets.get(context)?.title ?? 'Todo el cuaderno';
  function setContext(id) {
    context = targets.has(id) ? id : '';
    queue = targets.get(context) ? all.filter(block => targets.get(context).element.contains(block.element)) : all;
    selected = 0;
    message = queue.length ? '' : EMPTY_SCOPE;
    reader.setBlocks(queue);
  }
  function select(index) {
    if (index < 0 || index >= queue.length) return;
    if (reader.snapshot.state === 'finished') reader.stop();
    selected = index;
    message = '';
    reader.select(index);
  }
  function visibleIndex() {
    return queue.findIndex(({ element }) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > Math.min(96, view.innerHeight / 4) && rect.top < view.innerHeight && rect.right > 0 && rect.left < view.innerWidth;
    });
  }
  function followActive() {
    const dockTop = player.dockTop();
    if (!followEnabled || followSuspended || dockTop === null || !highlighted) return;
    const delta = getReaderScrollDelta(highlighted.getBoundingClientRect(), dockTop);
    if (Math.abs(delta) >= 1) view.scrollBy({ top: delta, behavior: 'instant' });
  }
  function updateFollowControls() { player.setFollow({ enabled: followEnabled, suspended: followSuspended }); }
  function togglePlayback() {
    const { state } = reader.snapshot;
    if (!queue.length) { message = EMPTY_SCOPE; render(state); return; }
    message = '';
    if (state === 'playing') reader.pause();
    else if (state === 'paused') reader.resume();
    else if (state === 'finished') reader.play();
    else reader.play(selected);
  }
  function move(delta) {
    message = '';
    if (['playing', 'paused'].includes(reader.snapshot.state)) {
      if (delta < 0) reader.previous(); else reader.next();
    } else select(Math.max(0, Math.min(queue.length - 1, selected + delta)));
  }
  function onAction(type, value) {
    switch (type) {
      case 'open': {
        if (player.presentation !== 'closed') return;
        followSuspended = false; updateFollowControls();
        const index = visibleIndex();
        if (index >= 0) select(index);
        player.show('open');
        break;
      }
      case 'close': {
        const x = view.scrollX, y = view.scrollY;
        followSuspended = false; updateFollowControls();
        player.show('closed'); reader.stop(); message = '';
        view.scrollTo({ left: x, top: y, behavior: 'instant' });
        break;
      }
      case 'chapter': setContext(value); break;
      case 'heading':
      case 'point': select(Number(value)); break;
      case 'voice': reader.setVoice(value); break;
      case 'rate': reader.setRate(Number(value)); break;
      case 'play': togglePlayback(); break;
      case 'stop': message = ''; reader.stop(); break;
      case 'previous': move(-1); break;
      case 'next': move(1); break;
      case 'follow':
        if (followEnabled) { followSuspended = false; updateFollowControls(); followActive(); }
        break;
      case 'follow-enabled':
        followEnabled = Boolean(value); followSuspended = false; updateFollowControls();
        try { view.sessionStorage.setItem(followKey, followEnabled ? 'on' : 'off'); } catch { /* preferencia en memoria */ }
        if (followEnabled) followActive();
        break;
    }
  }
  function render(snapshot) {
    if (['playing', 'paused', 'finished'].includes(snapshot.state) && snapshot.index >= 0) selected = snapshot.index;
    const current = queue[selected];
    const headings = queue.map((block, index) => ({ block, index })).filter(({ block }) => block.element.matches(HEADING));
    const headingNow = headings.filter(item => item.index <= selected).at(-1);
    const sectionTitle = context
      ? queue.slice(0, selected + 1).reverse().find(block => block.element.localName === 'h3')?.text
      : headingNow?.block.text;
    const automatic = snapshot.supported && snapshot.systemVoice;
    const unavailable = !snapshot.supported ? 'La síntesis de voz no está disponible.' :
      !snapshot.voices.length && !automatic ? 'No hay voces en español disponibles.' : '';
    const voiceOptions = automatic ? [option('', 'Voz automática (español)')] :
      snapshot.voices.map(item => option(item.voiceURI, `${item.name} (${item.lang})`));
    const transport = snapshot.error || STATUS[snapshot.state];
    const status = !unavailable || transport === unavailable ? transport :
      snapshot.state === 'idle' ? unavailable : `${transport} ${unavailable}`;
    player.render({
      state: snapshot.state, status: message || status,
      location: current ? [contextTitle(), sectionTitle].filter(Boolean).join(' / ') : EMPTY_SCOPE,
      progress: current ? { value: selected + 1, max: queue.length } : null,
      voiceNotice: !snapshot.supported ? 'La síntesis de voz no está disponible en este navegador.' :
        automatic ? 'El navegador no informa voces. Al reproducir se prueba su voz automática en español.' :
          unavailable || (!snapshot.hasArgentineVoice ? 'No hay voz argentina (es-AR); se usa otra voz en español.' : ''),
      menus: {
        chapter: menu([option('', 'Todo el cuaderno'), ...[...targets].map(([id, { title }]) => option(id, title))], context),
        heading: menu(headings.map(({ index, block }) => option(index, block.text)), headingNow?.index ?? ''),
        point: menu(queue.map((block, index) => option(index, block.text)), selected),
        voice: menu(voiceOptions, snapshot.voice?.voiceURI ?? ''),
        rate: menu(RATES.map(value => option(value, `${String(value).replace('.', ',')}×`)), snapshot.rate),
      },
    });
    const active = player.presentation !== 'closed' && ['playing', 'paused'].includes(snapshot.state) ? snapshot.block?.element ?? null : null;
    if (active !== highlighted) {
      highlighted?.classList.remove('lector-activo');
      highlighted = active;
      highlighted?.classList.add('lector-activo');
      if (active) followActive();
    }
  }
  function suspendFollow(event) {
    if (player.presentation === 'closed' || !followEnabled || followSuspended || player.contains(event.target) ||
        event.target?.closest?.('input, select, textarea, button, [contenteditable="true"]')) return;
    followSuspended = true; updateFollowControls();
    view.scrollTo({ left: view.scrollX, top: view.scrollY, behavior: 'instant' });
  }
  const onKey = event => {
    if (!event.altKey && !event.ctrlKey && !event.metaKey &&
        ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) suspendFollow(event);
  };
  const onPointer = event => {
    if (event.clientX >= document.documentElement.clientWidth || event.clientY >= document.documentElement.clientHeight) suspendFollow(event);
  };
  const onPageHide = () => { if (['playing', 'paused'].includes(reader.snapshot.state)) reader.stop(); };
  view.addEventListener('wheel', suspendFollow, { passive: true });
  view.addEventListener('touchmove', suspendFollow, { passive: true });
  view.addEventListener('keydown', onKey);
  view.addEventListener('pointerdown', onPointer);
  view.addEventListener('pagehide', onPageHide);

  reader.setBlocks(queue);
  updateFollowControls();
  render(reader.snapshot);
  return { destroy() {
    view.removeEventListener('wheel', suspendFollow); view.removeEventListener('touchmove', suspendFollow);
    view.removeEventListener('keydown', onKey); view.removeEventListener('pointerdown', onPointer);
    view.removeEventListener('pagehide', onPageHide);
    reader.destroy(); player.destroy();
  } };
}

if (typeof document !== 'undefined') {
  const content = document.querySelector('[data-reading-content]');
  const launcherHost = document.querySelector('.notebook-tools');
  if (content && launcherHost) {
    mountReaderPlayer({
      content, launcherHost,
      materialTitle: content.dataset.readerTitle?.trim() || '',
      allowOnlineVoices: content.dataset.readerVoices === 'any',
    });
  }
}
