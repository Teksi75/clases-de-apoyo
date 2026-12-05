import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = new URL('../resoluciones-logicas/index.html', import.meta.url);

test('publica un cuaderno navegable con recursos locales y cinco capítulos seleccionables', async () => {
  const html = await readFile(page, 'utf8');
  assert.match(html, /<html lang="es-AR">/);
  assert.match(html, /<h1>Resoluciones lógicas<\/h1>/);
  assert.match(html, /<main\b[^>]*\bid="contenido"[^>]*\btabindex="-1"/);
  assert.match(html, /<fieldset data-size-controls hidden>/);
  assert.match(html, /<fieldset data-reader-controls hidden>/);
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
  assert.deepEqual(assets, ['design-tokens.css', 'notebook.css', 'accessibility.css', 'notebook.mjs']
    .map((name) => `../assets/shared/${name}`));
  await Promise.all(assets.map((path) => readFile(new URL(path, page))));
});
