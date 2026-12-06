import { SpeechReader } from '../../lectura/engine.js';
import { collectSpeech } from './speech-content.mjs';

/**
 * Reuse the existing queue. By default only voices that synthesize on the device are offered;
 * `allowOnlineVoices` also offers the voices the browser reports as network-backed, whose text
 * leaves the device through the browser vendor's service.
 */
export function createReader({ synthesis = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance, onChange, allowOnlineVoices = false, allowSystemVoice = false } = {}) {
  const available = typeof synthesis?.speak === 'function' ? {
    getVoices: () => Array.from(synthesis.getVoices?.() ?? []).filter(voice => allowOnlineVoices || voice.localService === true),
    addEventListener: (...args) => synthesis.addEventListener?.(...args),
    removeEventListener: (...args) => synthesis.removeEventListener?.(...args),
    speak: utterance => synthesis.speak(utterance),
    cancel: () => synthesis.cancel?.(), pause: () => synthesis.pause?.(), resume: () => synthesis.resume?.(),
  } : null;
  return new SpeechReader({ synthesis: available, Utterance, onChange, allowSystemVoice: allowOnlineVoices && allowSystemVoice });
}

const STATUS = {
  idle: 'Listo para leer.', playing: 'Reproduciendo.', paused: 'En pausa.',
  stopped: 'Lectura detenida.', finished: 'Lectura terminada.', error: 'No se pudo reproducir la lectura.',
};
let mounted = false;

/** Enhance one editorial notebook and leave its static content untouched. */
export function mountReader({ controls, content, resolveSpeech, allowOnlineVoices = false }) {
  if (mounted || !controls || !content) return;
  const fields = ['play', 'pause', 'resume', 'stop', 'voice', 'rate', 'start', 'status']
    .map(name => controls.querySelector(`[data-reader-${name}]`));
  if (fields.some(field => !field)) return;
  const [play, pause, resume, stop, voice, rate, start, status] = fields;
  const document = controls.ownerDocument;
  const view = document.defaultView;
  const targets = new Map();
  for (const candidate of content.querySelectorAll('[id][data-reader-start]')) {
    const title = candidate.getAttribute('data-reader-start').trim();
    if (!title || targets.has(candidate.id)) continue;
    targets.set(candidate.id, candidate);
    start.add(new view.Option(title, candidate.id));
  }
  let highlighted;
  let voiceOptions;
  function setStatus(message) { if (message !== status.textContent) status.textContent = message; }
  function render(snapshot) {
    const { supported, voices, state, block } = snapshot;
    const choices = voices.map(item => [item.voiceURI, `${item.name} (${item.lang})`]);
    const signature = JSON.stringify(choices);
    if (signature !== voiceOptions) {
      voiceOptions = signature;
      voice.replaceChildren(...(choices.length ? choices : [['', allowOnlineVoices ? 'Sin voces en español' : 'Sin voces locales en español']])
        .map(([value, label]) => new view.Option(label, value)));
    }
    if (snapshot.voice) voice.value = snapshot.voice.voiceURI;
    const active = state === 'playing' || state === 'paused';
    const focusInTransport = [pause, resume, stop].includes(document.activeElement);
    play.disabled = !supported || !voices.length || active;
    pause.disabled = state !== 'playing';
    resume.disabled = state !== 'paused';
    stop.disabled = !active;
    voice.disabled = !supported || !voices.length || active;
    rate.disabled = !supported || active;
    start.disabled = !supported || active;
    const next = active ? block?.element : undefined;
    if (highlighted !== next) {
      highlighted?.removeAttribute('data-speaking');
      highlighted = next;
      highlighted?.setAttribute('data-speaking', '');
    }
    setStatus(!supported ? 'Este navegador no ofrece síntesis de voz.'
      : !voices.length ? (allowOnlineVoices ? 'No hay voces en español disponibles en este dispositivo.' : 'No hay voces locales en español disponibles en este dispositivo.') : STATUS[state]);
    if (!active && focusInTransport && !play.disabled) play.focus();
  }

  const reader = createReader({ synthesis: view.speechSynthesis, Utterance: view.SpeechSynthesisUtterance, onChange: render, allowOnlineVoices });
  mounted = true;
  play.addEventListener('click', () => {
    if (play.disabled) return;
    const focused = document.activeElement === play;
    // Start at the chosen scope, respecting hidden ancestors of every block.
    const target = targets.get(start.value);
    const blocks = collectSpeech(content, { resolveSpeech })
      .filter(block => !target || target.contains(block.element));
    if (!blocks.length) { setStatus('No hay texto visible en el apartado elegido.'); return; }
    reader.setBlocks(blocks);
    reader.play();
    if (focused && !pause.disabled) pause.focus();
  });
  function transition(control, action, next) {
    control.addEventListener('click', () => {
      const focused = document.activeElement === control;
      action();
      if (focused && !next.disabled) next.focus();
    });
  }
  transition(pause, () => reader.pause(), resume);
  transition(resume, () => reader.resume(), pause);
  transition(stop, () => reader.stop(), play);
  voice.addEventListener('change', () => reader.setVoice(voice.value));
  rate.addEventListener('change', () => reader.setRate(Number(rate.value)));
  view.addEventListener('pagehide', () => {
    if (['playing', 'paused'].includes(reader.snapshot.state)) reader.stop();
  });
  render(reader.snapshot);
  controls.hidden = false;
}
