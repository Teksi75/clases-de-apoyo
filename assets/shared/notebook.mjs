import { mountTextSize } from './text-size.mjs';
import { mountReader } from './reader.mjs';

const content = document.querySelector('[data-reading-content]');
mountTextSize({ controls: document.querySelector('[data-size-controls]'), content });
mountReader({ controls: document.querySelector('[data-reader-controls]'), content });
