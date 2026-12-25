// La traducción inglesa (web/traduccion-en/) no puede llevar caracteres invisibles, igual que el catálogo en castellano.
// Uso: node --test build/pruebas/traduccion-invisibles.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { sinInvisibles, leeJson, cargaGuia } from '../../web/traduccion-en/unir.mjs';
import { primerInvisible } from '../nucleo.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TRADUCCION = path.join(RAIZ, 'web', 'traduccion-en');

test('una fuente de la traducción con un invisible se rechaza con su fichero, su línea y su código', () => {
  const f = path.join(TRADUCCION, 'piezas', 'X.md');
  assert.throws(() => sinInvisibles(f, 'Line one.\nLine\u200B two.\n'), /^Error: \[invisible\] web\/traduccion-en\/piezas\/X\.md:2 U\+200B:/);
  // La lectura real de una ficha traducida: el invisible viene escapado y solo se ve al interpretar el JSON
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'traduccion-'));
  try {
    const ficha = path.join(d, 'X.json');
    fs.writeFileSync(ficha, '{"titulo":"x\\u202Ey"}');
    assert.throws(() => leeJson(ficha), /\(escrito como escape\) U\+202E/);
    fs.writeFileSync(ficha, '{"titulo":"plain"}');
    assert.deepEqual(leeJson(ficha), { titulo: 'plain' });
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
  assert.equal(sinInvisibles(f, 'Plain English, with a tick ✅.\n'), 'Plain English, with a tick ✅.\n');
});

test('las fuentes de la traducción que hay en el repositorio no llevan invisibles', () => {
  const ficheros = [path.join(RAIZ, 'web/traduccion-en/guia-en.js')];
  for (const carpeta of ['', 'piezas', 'programas']) {
    const d = path.join(TRADUCCION, carpeta);
    for (const n of fs.readdirSync(d)) if (/\.(md|json|mjs)$/.test(n) && fs.statSync(path.join(d, n)).isFile()) ficheros.push(path.join(d, n));
  }
  assert.ok(ficheros.length > 100, `solo ${ficheros.length} ficheros`);
  // El texto de cada fichero y, en los JSON, también sus valores interpretados (por si vienen escapados)
  const valores = (f, t) => (f.endsWith('.json') ? JSON.stringify(JSON.parse(t)) : '');
  const malos = ficheros.map((f) => { const t = fs.readFileSync(f, 'utf8'); return [path.relative(RAIZ, f), primerInvisible(t) || primerInvisible(valores(f, t))]; }).filter(([, h]) => h);
  assert.deepEqual(malos, []);
  assert.ok(cargaGuia().capacidades, 'la guía inglesa se interpreta sin invisibles');
});
