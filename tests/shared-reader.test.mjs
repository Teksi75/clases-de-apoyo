import assert from 'node:assert/strict';
import test from 'node:test';
import { collectSpeech } from '../assets/shared/speech-content.mjs';
import { createReader } from '../assets/shared/reader.mjs';

const text = data => ({ nodeType: 3, data });
function element(localName, attributes = {}, ...children) {
  const node = { nodeType: 1, localName, getAttribute: key => attributes[key] ?? null,
    hasAttribute: key => Object.hasOwn(attributes, key), childNodes: children.map(child => typeof child === 'string' ? text(child) : child) };
  for (const child of node.childNodes) child.parentElement = node;
  return node;
}

test('lee en orden, omite interfaz y nodos ocultos, y respeta las frases de autoría', () => {
  const expressions = [
    ['P = m * g', 'El peso es igual a la masa multiplicada por la aceleración de la gravedad'],
    ['F = m * a', 'La fuerza es igual a la masa multiplicada por la aceleración'],
    ['v = d/t', 'La velocidad es igual a la distancia dividida por el tiempo'],
    ['x²', 'Equís elevado al cuadrado'], ['√25', 'Raíz cuadrada de veinticinco'],
    ['a = Δv/Δt', 'La aceleración es igual a la variación de velocidad dividida por la variación del tiempo'],
  ];
  const prose = element('p', {}, 'Primero ', element('strong', {}, 'los datos'), '. ',
    element('math', {}, 'sin descripción'), element('button', {}, 'Control'), 'Después el cálculo.');
  const chapter = element('article', {}, element('h2', {}, 'Capítulo'), element('nav', {}, 'Menú'), prose,
    element('p', { hidden: '' }, 'oculto'), element('p', { 'aria-hidden': 'true' }, 'decoración'),
    element('details', {}, element('summary', {}, 'Pista'), element('p', {}, 'No revelar')),
    element('ol', {}, element('li', {}, 'Primer paso', element('ul', {}, element('li', {}, 'Subpaso')), 'Cierre')),
    element('table', {}, element('caption', {}, 'Datos'), element('tr', {}, element('th', {}, 'Número'), element('td', {}, 'Uno'))),
    element('figure', {}, element('svg', {}, 'ignorar'), element('figcaption', {}, 'Descripción')),
    ...expressions.map(([formula, speech]) => element('math', { 'data-speech': speech }, formula)));
  const result = collectSpeech(chapter);
  assert.deepEqual(result.map(block => block.text), ['Capítulo', 'Primero los datos. Después el cálculo.', 'Pista',
    'Primer paso', 'Subpaso', 'Cierre', 'Datos', 'Número. Uno', 'Descripción', ...expressions.map(pair => pair[1])]);
  assert.equal(result[1].element, prose);
  assert.deepEqual(collectSpeech(chapter, { isHidden: node => node === prose || node.hasAttribute('hidden') })
    .map(block => block.text).includes(result[1].text), false);
});

const voices = [
  { lang: 'es-AR', voiceURI: 'remota', localService: false },
  { lang: 'es-ES', voiceURI: 'peninsular', localService: true },
  { lang: 'es-AR', voiceURI: 'argentina', localService: true },
];
class Utterance { constructor(text) { this.text = text; } }

test('solo reproduce voces locales, mantiene una única cola y respeta pausa, velocidad y detención', () => {
  const spoken = [], log = [];
  const synthesis = Object.assign(new EventTarget(), {
    getVoices: () => voices, speak: entry => spoken.push(entry), cancel: () => log.push('cancel'),
    pause: () => log.push('pause'), resume: () => log.push('resume'),
  });
  const reader = createReader({ synthesis, Utterance });
  assert.deepEqual(reader.snapshot.voices.map(voice => voice.voiceURI), ['argentina', 'peninsular']);
  reader.setVoice('peninsular');
  reader.setRate(1.25);
  reader.setBlocks([{ text: 'Primero' }, { text: 'Después' }]);
  reader.play(); reader.play();
  assert.deepEqual(spoken.map(item => [item.text, item.voice.voiceURI, item.rate]), [['Primero', 'peninsular', 1.25]]);
  reader.pause(); assert.equal(reader.snapshot.state, 'paused');
  reader.resume(); assert.equal(reader.snapshot.state, 'playing');
  assert.deepEqual(log.slice(-2), ['pause', 'resume']);
  spoken[0].onend();
  assert.deepEqual(spoken.map(item => item.text), ['Primero', 'Después']);
  reader.stop(); spoken[1].onend();
  assert.equal(reader.snapshot.state, 'stopped');
  assert.equal(spoken.length, 2);
  reader.play(); spoken.at(-1).onerror({ error: 'interrupted' });
  assert.equal(reader.snapshot.state, 'error');
});

test('sin motor o sin voces locales nunca arranca una voz remota', () => {
  assert.equal(createReader({ synthesis: null, Utterance }).snapshot.supported, false);
  const reader = createReader({ synthesis: { getVoices: () => voices.slice(0, 1), speak: () => assert.fail() }, Utterance });
  reader.setBlocks([{ text: 'No enviar' }]); reader.play();
  assert.equal(reader.snapshot.state, 'error');
});

test('con allowOnlineVoices ofrece también las voces en línea y puede elegirlas', () => {
  const spoken = [];
  const synthesis = Object.assign(new EventTarget(), {
    getVoices: () => voices, speak: entry => spoken.push(entry), cancel: () => {},
  });
  const reader = createReader({ synthesis, Utterance, allowOnlineVoices: true });
  // El orden por región del motor no cambia: es-AR primero y, a igualdad, el orden del navegador.
  assert.deepEqual(reader.snapshot.voices.map(voice => voice.voiceURI), ['remota', 'argentina', 'peninsular']);
  assert.equal(reader.setVoice('remota'), true);
  reader.setBlocks([{ text: 'Con voz en línea' }]);
  reader.play();
  assert.deepEqual(spoken.map(item => [item.text, item.voice.voiceURI]), [['Con voz en línea', 'remota']]);
});
