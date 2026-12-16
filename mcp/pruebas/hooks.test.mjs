// El MCP entrega el programa de cada hook, en los dos idiomas, y no lo entrega si alguien lo ha cambiado.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CATALOGO = path.join(RAIZ, 'dist/general/catalogo.json');
function pide(catalogo, nombre, id) {
  const r = spawnSync(process.execPath, [path.join(RAIZ, 'mcp/conocimiento-agentico-mcp.mjs'), '--acepto-aviso=1', '--catalogo', catalogo], {
    encoding: 'utf8', input: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: nombre, arguments: { id } } }) + '\n' });
  return JSON.parse(r.stdout.trim().split('\n').pop()).result;
}

test('download entrega la configuración y el programa exactos', () => {
  for (const id of ['H-01', 'H-02', 'H-03', 'H-04', 'H-05', 'H-06', 'H-07', 'H-08']) {
    const r = pide(CATALOGO, 'download', id);
    assert.ok(!r.isError, r.content[0].text);
    const carpeta = path.join(RAIZ, 'catalog/artifacts/hooks', id);
    const k = JSON.parse(fs.readFileSync(path.join(carpeta, 'configuracion.json'), 'utf8'));
    const textos = r.content.map((c) => c.text);
    assert.ok(textos.includes(fs.readFileSync(path.join(carpeta, k.programa.fichero), 'utf8')), id);
    assert.ok(textos.join('\n').includes(k.programa.fichero));
  }
});

test('get enseña el programa', () => {
  assert.match(pide(CATALOGO, 'get', 'H-08').content[0].text, /Programa que ejecuta \(vigilar-terminal\.mjs\)/);
});

test('un programa cambiado no se entrega', () => {
  const c = JSON.parse(fs.readFileSync(CATALOGO, 'utf8'));
  c.piezas.find((p) => p.id === 'H-02').programa.contenido += '\n// añadido por otro';
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'cat-')), 'catalogo.json');
  fs.writeFileSync(f, JSON.stringify(c));
  for (const n of ['get', 'download']) { const r = pide(f, n, 'H-02'); assert.ok(r.isError); assert.ok(!JSON.stringify(r).includes('añadido por otro')); }
});
