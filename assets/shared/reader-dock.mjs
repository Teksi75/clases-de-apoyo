export function getReaderScrollDelta({ top, bottom }, dockTop) {
  const margin = 12;
  const limit = dockTop - margin;
  if (bottom - top > limit - margin || top < margin) return top - margin;
  return Math.max(0, bottom - limit);
}

// Optional presentation layer: the existing reader still owns speech and its focus transitions.
function mountReaderDock(launch, dock, content) {
  const play = dock.querySelector('[data-reader-play]');
  const stop = dock.querySelector('[data-reader-stop]');
  const close = dock.querySelector('[data-reader-close]');
  const follow = dock.querySelector('[data-reader-follow]');
  const controls = dock.querySelector('[data-reader-controls]');
  if (!play || !stop || !close || !follow || controls?.hidden !== false) return;

  const { documentElement, defaultView: view } = dock.ownerDocument;
  function keepTextVisible() {
    if (dock.hidden || !follow.checked) return;
    const block = content.querySelector('[data-speaking]');
    if (!block) return;
    const delta = getReaderScrollDelta(block.getBoundingClientRect(), dock.getBoundingClientRect().top);
    if (Math.abs(delta) >= 1) view.scrollBy({ top: delta, behavior: 'instant' });
  }
  function syncDockSpace() {
    if (dock.hidden) return;
    const { height } = dock.getBoundingClientRect();
    documentElement.style.setProperty('--notebook-reader-space', `${height}px`);
    keepTextVisible();
  }

  const highlightObserver = new view.MutationObserver(keepTextVisible);
  const sizeObserver = new view.ResizeObserver(syncDockSpace);
  function closeDock() {
    if (!stop.disabled) stop.click();
    dock.hidden = true;
    launch.setAttribute('aria-expanded', 'false');
    highlightObserver.disconnect();
    sizeObserver.disconnect();
    documentElement.style.removeProperty('--notebook-reader-space');
    launch.focus();
  }
  launch.addEventListener('click', () => {
    if (!dock.hidden) {
      closeDock();
      return;
    }
    dock.hidden = false;
    launch.setAttribute('aria-expanded', 'true');
    syncDockSpace();
    highlightObserver.observe(content, { subtree: true, attributes: true, attributeFilter: ['data-speaking'] });
    sizeObserver.observe(dock);
    (play.disabled ? close : play).focus();
  });
  close.addEventListener('click', closeDock);
  dock.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) closeDock();
  });
  follow.addEventListener('change', keepTextVisible);
  launch.hidden = false;
}

if (typeof document !== 'undefined') {
  const launch = document.querySelector('[data-reader-launch]');
  const dock = document.querySelector('[data-reader-dock]');
  const content = document.querySelector('[data-reading-content]');
  if (launch && dock && content) mountReaderDock(launch, dock, content);
}
