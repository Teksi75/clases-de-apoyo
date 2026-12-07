import { mountTextSize } from '../../assets/shared/text-size.mjs';

mountTextSize({
  controls: document.querySelector('[data-size-controls]'),
  content: document.querySelector('[data-reading-content]'),
});
