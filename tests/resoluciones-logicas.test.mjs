import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = new URL('../resoluciones-logicas/index.html', import.meta.url);

test('publica un cuaderno navegable con recursos locales y cinco capítulos seleccionables', async () => {
  const html = await readFile(page, 'utf8');
  assert.match(html, /<html lang="es-AR">/);
  assert.match(html, /<title>Resoluciones lógicas · Clases de Apoyo<\/title>/);
  assert.match(html, /<main\b[^>]*\bid="contenido"[^>]*\btabindex="-1"/);
  assert.match(html, /<fieldset data-size-controls hidden>/);
  assert.match(html, /<fieldset data-reader-controls hidden>/);
  assert.match(html, /<button[^>]+data-reader-launch[^>]+aria-controls="lector"[^>]+aria-expanded="false"[^>]*>Escuchar<\/button>/);
  assert.match(html, /<div id="lector"[^>]+data-reader-dock[^>]+hidden[^>]*>[\s\S]*?<fieldset data-reader-controls hidden>/);
  assert.match(html, /<button[^>]+data-reader-close[^>]*>Cerrar lector<\/button>/);
  assert.match(html, /data-reading-content/);
  assert.match(html, /<math data-speech="[^"<>]+">/);
  assert.match(html, /href="#contenido"/);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);

  const chapters = [...html.matchAll(/<article id="([^"]+)" data-reader-start="[^"]+">/g)]
    .map((match) => match[1]);
  const index = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.equal(chapters.length, 5);
  assert.deepEqual([...index.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]), chapters);

  const assets = [...html.matchAll(/<(?:link|script)\b[^>]*\b(?:href|src)="([^"]+)"/g)]
    .map((match) => match[1]);
  assert.deepEqual(assets, ['design-tokens.css', 'notebook.css', 'accessibility.css', 'reader-dock.css', 'notebook.mjs', 'reader-dock.mjs']
    .map((name) => `../assets/shared/${name}`));
  await Promise.all(assets.map((path) => readFile(new URL(path, page))));
});

test('la portada usa dos líneas editoriales y excluye la puntuación decorativa del nombre', async () => {
  const html = await readFile(page, 'utf8');
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  assert.ok(heading);
  assert.match(heading, /Resoluciones<span[^>]*aria-hidden="true">\/<\/span>\s+<span class="logic-title-second">lógicas<span[^>]*aria-hidden="true">\.<\/span><\/span>/);
  assert.match(html, /<svg class="notebook-motif"[^>]*aria-hidden="true"[^>]*>[\s\S]*?<path class="logic-motif-zero"/);
});

test('el seguimiento conserva el fragmento a la vista sin desplazar el texto que ya cabe', async () => {
  const { getReaderScrollDelta } = await import('../assets/shared/reader-dock.mjs');
  assert.equal(getReaderScrollDelta({ top: 40, bottom: 100 }, 180), 0);
  assert.equal(getReaderScrollDelta({ top: 120, bottom: 180 }, 180), 12);
  assert.equal(getReaderScrollDelta({ top: -10, bottom: 45 }, 180), -22);
  assert.equal(getReaderScrollDelta({ top: 170, bottom: 460 }, 180), 158);
});
