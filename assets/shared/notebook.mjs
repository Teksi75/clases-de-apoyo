import { mountTextSize } from './text-size.mjs';
import { mountReader } from './reader.mjs';

const content = document.querySelector('[data-reading-content]');
const controls = document.querySelector('[data-reader-controls]');
mountTextSize({ controls: document.querySelector('[data-size-controls]'), content });
// `data-reader-voices="any"` opts one notebook into the browser's network-backed voices.
mountReader({ controls, content, allowOnlineVoices: controls?.dataset.readerVoices === 'any' });
