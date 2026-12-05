const EXCLUDE = new Set('nav button input select textarea option label fieldset output script style template svg img canvas video audio iframe'.split(' '));
const BLOCK = new Set('article section div h1 h2 h3 h4 h5 h6 p li dt dd blockquote pre figcaption caption summary tr'.split(' '));

function isHidden(element) {
  const style = element.ownerDocument?.defaultView?.getComputedStyle(element);
  return style?.display === 'none' || style?.visibility === 'hidden' || style?.visibility === 'collapse' || style?.contentVisibility === 'hidden';
}

/** Read visible prose in DOM order. A resolver returns a complete oral alternative or null. */
export function collectSpeech(root, { resolveSpeech, isHidden: hidden = isHidden } = {}) {
  const blocks = [];
  let buffer = '';
  let owner = root;
  function flush() {
    const text = buffer.replace(/\s+/g, ' ').replace(/ +([,.!?;:])/g, '$1').trim();
    if (text) blocks.push({ text, element: owner });
    buffer = '';
  }
  function walk(node) {
    if (node?.nodeType === 3) { buffer += node.data; return; }
    if (node?.nodeType !== 1) return;
    const tag = node.localName;
    if (EXCLUDE.has(tag) || node.hasAttribute('hidden') || node.hasAttribute('inert') ||
        node.hasAttribute('data-reader-ignore') || node.getAttribute('aria-hidden') === 'true' || hidden(node)) return;
    const separate = BLOCK.has(tag) || (tag === 'math' && (owner === root || node.getAttribute('display') === 'block'));
    const previous = owner;
    if (separate) { flush(); owner = node; }
    const explicit = node.getAttribute('data-speech')?.trim();
    const alternative = explicit || resolveSpeech?.(node)?.trim();
    if (alternative) buffer += ` ${alternative} `;
    else if (tag === 'br' || tag === 'math') buffer += ' ';
    else if (tag === 'details' && !node.hasAttribute('open')) {
      walk(Array.from(node.childNodes).find(child => child.localName === 'summary'));
    } else if (tag === 'tr') {
      let hasCell = false;
      for (const cell of node.childNodes) {
        if (cell.localName !== 'td' && cell.localName !== 'th') continue;
        const before = buffer;
        if (hasCell) buffer = `${buffer.trimEnd().replace(/[.!?;:,]$/, '')}. `;
        const separator = buffer;
        walk(cell);
        if (buffer === separator) buffer = before;
        else hasCell = true;
      }
    } else {
      for (const child of node.childNodes) walk(child);
    }
    if (separate) { flush(); owner = previous; }
  }
  walk(root);
  flush();
  return blocks;
}
