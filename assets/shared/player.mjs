const icons = {
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14h3v6H3zm15 0h3v6h-3z"/>',
  previous: '<path d="M5 5v14m13-14L8 12l10 7z"/>',
  next: '<path d="M19 5v14M6 5l10 7-10 7z"/>',
  play: '<path fill="currentColor" d="m9 5 11 7-11 7z"/>',
  pause: '<path stroke-width="3" d="M9 5v14m6-14v14"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M10 3h4l1 3 3 1 3 2v4l-2 2-1 3-3 1-1 2h-4l-1-2-3-1-1-3-2-2V9l3-2 3-1z"/>',
  minimize: '<path d="m5 9 7 7 7-7"/>',
  restore: '<path d="m5 15 7-7 7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  follow: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',
};
const svg = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const button = (name, label, icon = name, attributes = '') => `<button type="button" data-lector-${name} aria-label="${label}" title="${label}" ${attributes}>${svg(icon)}</button>`;
let nextId = 0;

/** @typedef {{options: Array<{value: string, label: string}>, value: string}} PlayerMenu */
/**
 * @typedef {object} PlayerSnapshot
 * @property {'idle'|'playing'|'paused'|'stopped'|'finished'|'error'} state
 * @property {string} location Display title for the current reading context.
 * @property {string} status Localized transport status (including errors or unavailability).
 * @property {string} voiceNotice Additional voice discovery information for settings.
 * @property {{value: number, max: number}|null} progress 1-based fragment position within the current context, or null. Never seconds or synthesis chunks.
 * @property {{chapter: PlayerMenu, heading: PlayerMenu, point: PlayerMenu, voice: PlayerMenu, rate: PlayerMenu}} menus Menus with opaque string values.
 */
/**
 * Renders native controls; the adapter owns transport, queue, persistence, voice policy and following.
 * `onAction(type, value?)` receives open, close, play (toggle), stop, previous, next, follow,
 * follow-enabled (boolean), or a menu name (string). No action is dispatched by rendering.
 * Minimize, restore and settings disclosure are view-only; `presentation` is readable by the adapter.
 * Call `show('open'|'closed')` in response to open/close to update visibility and focus, `render(snapshot)`
 * for transport and menus, and `setFollow({ enabled, suspended })` for the separate follow presentation.
 * `contains(target)` identifies events inside the dock so adapters can distinguish content interaction.
 * The optional spaceTarget receives `--lector-space`, the visible dock's measured border-box height.
 * `destroy()` removes the view and releases its measured space.
 * @param {{launcherHost: Element, panelHost: Element, before?: Element|null, spaceTarget?: HTMLElement, materialTitle?: string, onSpaceIncrease?: () => void, onAction: (type: string, value?: string|boolean) => void}} options
 */
export function mountPlayer({ launcherHost, panelHost, before = null, spaceTarget, materialTitle = '', onSpaceIncrease, onAction }) {
  const doc = panelHost.ownerDocument;
  const id = `lector-${++nextId}`;
  const trigger = doc.createElement('button');
  trigger.type = 'button';
  trigger.dataset.lectorOpen = '';
  trigger.setAttribute('aria-controls', id);
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = `${svg('headphones')} Escuchar`;
  launcherHost.append(trigger);

  const panel = doc.createElement('section');
  panel.id = id;
  panel.className = 'lector';
  panel.dataset.lector = '';
  panel.setAttribute('aria-label', 'Lector de voz');
  panel.innerHTML = `
    <div class="lector-barra" data-lector-bar hidden>
      <div class="lector-informacion">
        <span class="lector-insignia">${svg('headphones')}</span>
        <span class="lector-material" data-lector-material hidden></span>
        <strong data-lector-location></strong>
        <span class="lector-metadata"><span data-lector-status role="status"></span> <span data-lector-progress></span></span>
        <progress data-lector-meter aria-label="Progreso por fragmentos" hidden></progress>
      </div>
      <div class="lector-transporte" role="group" aria-label="Controles de lectura">
        ${button('previous', 'Fragmento anterior')}
        ${button('play', 'Reproducir')}
        ${button('next', 'Fragmento siguiente')}
        ${button('follow', 'Seguir lectura', 'follow', 'hidden')}
      </div>
      <div class="lector-preferencias">
        ${button('settings-toggle', 'Configuración', 'settings', `aria-expanded="false" aria-controls="${id}-configuracion"`)}
      </div>
      <div class="lector-ventana">
        ${button('minimize', 'Minimizar')}
        ${button('close', 'Cerrar lector')}
      </div>
      <div class="lector-configuracion" id="${id}-configuracion" data-lector-settings hidden>
        <label>Capítulo <select data-lector-chapter></select></label>
        <label>Encabezado <select data-lector-heading></select></label>
        <label>Punto de lectura <select data-lector-point></select></label>
        <label>Voz <select data-lector-voice></select></label>
        <label>Velocidad <select data-lector-rate></select></label>
        <p data-lector-voices-status></p>
        <p>La voz y la velocidad cambian en el próximo fragmento.</p>
        <label class="lector-seguimiento"><input type="checkbox" data-lector-follow-enabled> Seguir el texto durante la lectura</label>
        <button type="button" data-lector-stop>Detener</button>
      </div>
    </div>
    <div class="lector-mini" data-lector-mini hidden>
      <span data-lector-mini-status role="status"></span>
      ${button('mini-play', 'Reproducir', 'play')}
      ${button('mini-follow', 'Seguir lectura', 'follow', 'hidden')}
      ${button('restore', 'Restaurar lector')}
      ${button('mini-close', 'Cerrar lector', 'close')}
    </div>`;
  panelHost.insertBefore(panel, before);
  const $ = name => panel.querySelector(`[data-lector-${name}]`);
  const bar = $('bar'), mini = $('mini'), settings = $('settings'), toggle = $('settings-toggle');
  const material = $('material');
  material.textContent = materialTitle;
  material.hidden = !materialTitle;
  let presentation = 'closed', reserved = 0;
  const focus = element => element.focus({ preventScroll: true });
  const updateSpace = () => {
    const visible = presentation === 'open' ? bar : presentation === 'minimized' ? mini : null;
    const height = visible?.getBoundingClientRect().height ?? 0;
    if (height === reserved) return;
    const grew = height > reserved;
    reserved = height;
    spaceTarget?.style.setProperty('--lector-space', `${height}px`);
    if (grew) onSpaceIncrease?.();
  };
  const observer = new doc.defaultView.ResizeObserver(updateSpace);
  observer.observe(bar); observer.observe(mini);
  doc.defaultView.addEventListener('resize', updateSpace);

  function disclose(expanded) {
    settings.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    updateSpace();
  }
  function show(state, target = state === 'closed' ? trigger : $('play')) {
    presentation = state;
    bar.hidden = state !== 'open';
    mini.hidden = state !== 'minimized';
    trigger.setAttribute('aria-expanded', String(state !== 'closed'));
    if (state !== 'open') disclose(false);
    else updateSpace();
    focus(target);
  }
  trigger.addEventListener('click', () => {
    if (presentation === 'minimized') show('open', $('minimize'));
    else if (presentation === 'closed') onAction('open');
    else focus($('play'));
  });
  const dispatch = (name, type = name) => $(name).addEventListener('click', () => onAction(type));
  for (const name of ['play', 'previous', 'next', 'stop', 'close', 'follow']) dispatch(name);
  for (const name of ['play', 'close', 'follow']) dispatch(`mini-${name}`, name);
  $('minimize').addEventListener('click', () => show('minimized', $('mini-play')));
  $('restore').addEventListener('click', () => show('open', $('minimize')));
  toggle.addEventListener('click', () => disclose(settings.hidden));
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (!settings.hidden) { disclose(false); focus(toggle); }
    else onAction('close');
    event.preventDefault();
  });
  const menus = ['chapter', 'heading', 'point', 'voice', 'rate'];
  for (const name of menus) $(name).addEventListener('change', event => onAction(name, event.target.value));
  $('follow-enabled').addEventListener('change', event => onAction('follow-enabled', event.target.checked));

  return {
    get presentation() { return presentation; },
    /** Top of the visible dock in viewport coordinates, or null while closed. */
    dockTop() {
      const visible = presentation === 'open' ? bar : presentation === 'minimized' ? mini : null;
      return visible ? visible.getBoundingClientRect().top : null;
    },
    show,
    contains(target) { return Boolean(target?.nodeType && panel.contains(target)); },
    setFollow({ enabled, suspended }) {
      $('follow-enabled').checked = enabled;
      for (const prefix of ['', 'mini-']) {
        const control = $(`${prefix}follow`);
        const wasFocused = doc.activeElement === control;
        control.hidden = !enabled || !suspended;
        if (control.hidden && wasFocused) focus($(`${prefix}play`));
      }
    },
    render(snapshot) {
      for (const name of menus) {
        const control = $(name);
        const { options, value } = snapshot.menus[name];
        // Keep native menus intact during transport updates (including voice discovery events that do not change them).
        if (options.length !== control.options.length || options.some((item, i) => {
          const option = control.options[i];
          return item.value !== option.value || item.label !== option.textContent;
        })) control.replaceChildren(...options.map(({ value: id, label }) => new doc.defaultView.Option(label, id)));
        control.value = value;
      }
      const { progress, location, status, voiceNotice, state } = snapshot;
      const meter = $('meter');
      const position = progress ? `Fragmento ${progress.value} de ${progress.max}` : '';
      if (progress) {
        meter.max = progress.max;
        meter.value = progress.value;
        meter.setAttribute('aria-valuetext', position);
      }
      meter.hidden = !progress;
      if (!progress) { meter.removeAttribute('value'); meter.removeAttribute('max'); meter.removeAttribute('aria-valuetext'); }
      const copy = (name, value) => { const node = $(name); if (node.textContent !== value) node.textContent = value; };
      copy('progress', position);
      copy('location', location);
      copy('status', status);
      copy('mini-status', status);
      copy('voices-status', voiceNotice);
      const label = state === 'playing' ? 'Pausar' : state === 'paused' ? 'Reanudar' : 'Reproducir';
      for (const name of ['play', 'mini-play']) {
        const control = $(name);
        if (control.getAttribute('aria-label') === label) continue;
        control.setAttribute('aria-label', label);
        control.title = label;
        control.innerHTML = svg(state === 'playing' ? 'pause' : 'play');
      }
    },
    destroy() {
      observer.disconnect();
      doc.defaultView.removeEventListener('resize', updateSpace);
      panel.remove(); trigger.remove();
      spaceTarget?.style.removeProperty('--lector-space');
    },
  };
}
