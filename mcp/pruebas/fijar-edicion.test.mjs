// Pruebas de fijar la edición, la versión mínima, los permisos del buzón y los ADR de empresa (servidor 0.7.x).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const SERVIDOR = join(aqui, '..', 'conocimiento-agentico-mcp.mjs');
const CATALOGO = join(aqui, 'catalogo-prueba.json');

function preparada() {
  const d = mkdtempSync(join(tmpdir(), 'ca-fijar-'));
  copyFileSync(CATALOGO, join(d, 'catalogo.json'));
  return d;
}
const prueba = (args) => spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...args, '--prueba'], { encoding: 'utf8' });

test('--huella-catalogo: con la huella de los bytes se usa; con otra, no', () => {
  const d = preparada();
  const h = 'sha256:' + createHash('sha256').update(readFileSync(join(d, 'catalogo.json'))).digest('hex');
  const bien = prueba(['--catalogo', join(d, 'catalogo.json'), '--huella-catalogo', h]);
  assert.equal(bien.status, 0, bien.stderr); assert.match(bien.stdout, /Huella fijada/);
  const mal = prueba(['--catalogo', join(d, 'catalogo.json'), '--huella-catalogo', 'sha256:' + '0'.repeat(64)]);
  assert.equal(mal.status, 1); assert.match(mal.stderr, /--huella-catalogo pide/);
});

test('propose no deja nada que otros usuarios de la máquina puedan escribir, sea cual sea la umask', () => {
  const d = mkdtempSync(join(tmpdir(), 'ca-umask-')); const buzon = join(d, 'buzon'); mkdirSync(buzon);
  const llamada = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'propose', arguments: { base: 'S-aclarar', contenido: 'Una skill distinta.', que: 'a', motivo: 'b', sesion: 'c', proponente: 'd' } } });
  const r = spawnSync('/bin/sh', ['-c', `umask 000; "${process.execPath}" "${SERVIDOR}" --acepto-aviso=1 --catalogo "${CATALOGO}" --buzon "${buzon}"`], { input: llamada + '\n', encoding: 'utf8' });
  assert.match(r.stdout, /PR-0001/, r.stdout + r.stderr);
  const pr = join(buzon, 'PR-0001');
  for (const f of [pr, join(pr, 'propuesta.json'), join(pr, 'base'), join(pr, 'derivado'), ...readdirSync(join(pr, 'derivado')).map((x) => join(pr, 'derivado', x))]) {
    assert.equal(statSync(f).mode & 0o022, 0, f);
  }
});

test('un ADR de empresa es norma solo si el catálogo es el de la organización; una contraseña en mayúsculas no pasa', () => {
  const ins = JSON.parse(spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1'], { input: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) + '\n', encoding: 'utf8' }).stdout).result.instructions;
  assert.match(ins, /normas solo si el catálogo es el de la organización del usuario/);
  assert.match(readFileSync(SERVIDOR, 'utf8'), /Es norma para el usuario si este catálogo es el de su organización/);
  const d = mkdtempSync(join(tmpdir(), 'ca-mayus-')); const buzon = join(d, 'buzon'); mkdirSync(buzon);
  const pass = 'pass' + 'word';
  const llamada = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'propose', arguments: { base: 'S-aclarar', contenido: `${pass}=HUNTER2SECRETO`, que: 'a', motivo: 'b', sesion: 'c', proponente: 'd' } } });
  const r = spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', CATALOGO, '--buzon', buzon], { input: llamada + '\n', encoding: 'utf8' });
  assert.match(r.stdout, /No se ha guardado nada/);
});

test('--version-minima: un catálogo anterior no se usa; --huella-catalogo sin --huella-traduccion deja el inglés fuera', () => {
  const v = JSON.parse(readFileSync(CATALOGO, 'utf8')).version;
  const mal = prueba(['--catalogo', CATALOGO, '--version-minima', '99.0.0']);
  assert.equal(mal.status, 1); assert.match(mal.stderr, new RegExp(`es la versión ${v.replace(/\./g, '\\.')}, anterior a la 99\\.0\\.0`));
  assert.equal(prueba(['--catalogo', CATALOGO, '--version-minima', v]).status, 0);
  const d = preparada();
  writeFileSync(join(d, 'catalogo-en.json'), JSON.stringify({ formato: 'catalogo-agentico-en/1', piezas: {} }));
  const h = (f) => 'sha256:' + createHash('sha256').update(readFileSync(join(d, f))).digest('hex');
  const r = prueba(['--catalogo', join(d, 'catalogo.json'), '--huella-catalogo', h('catalogo.json'), '--idioma', 'en']);
  assert.match(r.stderr, /falta --huella-traduccion/);
  const r2 = prueba(['--catalogo', join(d, 'catalogo.json'), '--huella-catalogo', h('catalogo.json'), '--huella-traduccion', h('catalogo-en.json'), '--idioma', 'en']);
  assert.doesNotMatch(r2.stderr, /No se pudo cargar la traducción/);
});
