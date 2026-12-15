// Pruebas del aviso legal del servidor (0.6.0): sin --acepto-aviso=1 no da el catálogo y explica cómo aceptarlo;
// con él, cada respuesta de search, get y download termina con una línea del aviso.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const SERVIDOR = join(aqui, '..', 'conocimiento-agentico-mcp.mjs');
const CATALOGO = join(aqui, 'catalogo-prueba.json');
const URL_AVISO = 'https://hardment.com/conocimiento-agentico/aviso-legal.html';

// Manda los mensajes por stdin, cierra y devuelve las respuestas por id y lo que salió por stderr.
function habla(args, mensajes) {
  const entrada = mensajes.map((m, i) => JSON.stringify({ jsonrpc: '2.0', id: i + 1, ...m })).join('\n') + '\n';
  const r = spawnSync(process.execPath, [SERVIDOR, '--catalogo', CATALOGO, ...args], { input: entrada, encoding: 'utf8', timeout: 20000 });
  const porId = {};
  for (const l of r.stdout.split('\n').filter(Boolean)) { const m = JSON.parse(l); porId[m.id] = m; }
  return { porId, stderr: r.stderr };
}
const llamada = (name, args) => ({ method: 'tools/call', params: { name, arguments: args } });
const texto = (m) => m.result.content.map((c) => c.text).join('\n');

test('sin --acepto-aviso=1: las herramientas no dan el catálogo, enseñan el aviso y cómo aceptarlo', () => {
  const { porId, stderr } = habla([], [
    { method: 'initialize', params: { protocolVersion: '2025-06-18' } },
    { method: 'tools/list' },
    llamada('search', { consulta: 'contraseñas' }),
    llamada('get', { id: 'catalogo' }),
    llamada('download', { id: 'S-aclarar' }),
    llamada('novedades', { version: '0.0.1' }),
    llamada('propose', {})
  ]);
  assert.match(porId[1].result.instructions, /no ha aceptado el aviso legal/);
  assert.ok(porId[2].result.tools.length >= 5, 'la lista de herramientas sigue estando');
  for (const id of [3, 4, 5, 6, 7]) {
    const r = porId[id].result;
    assert.equal(r.isError, true);
    const t = texto(porId[id]);
    assert.match(t, /no está activado/);
    assert.ok(t.includes(URL_AVISO));
    assert.match(t, /--acepto-aviso=1/);
    assert.match(t, /Solo la persona puede aceptarlo/);
    assert.doesNotMatch(t, /S-aclarar|CAP-/, 'no da nada del catálogo');
  }
  assert.match(stderr, /falta --acepto-aviso=1/);
});

test('con --acepto-aviso=1: search, get y download terminan con la línea del aviso; download no cambia el contenido', () => {
  const { porId, stderr } = habla(['--acepto-aviso=1'], [
    { method: 'initialize', params: { protocolVersion: '2025-06-18' } },
    llamada('search', { consulta: 'contraseñas' }),
    llamada('get', { id: 'catalogo' }),
    llamada('download', { id: 'S-aclarar' })
  ]);
  assert.doesNotMatch(porId[1].result.instructions, /no ha aceptado/);
  assert.match(porId[1].result.instructions, /aviso legal/);
  for (const id of [2, 3, 4]) {
    assert.ok(!porId[id].result.isError, `respuesta ${id} correcta`);
    assert.ok(porId[id].result.content[0].text.endsWith(URL_AVISO), `respuesta ${id} acaba con el aviso`);
  }
  const c = JSON.parse(readFileSync(CATALOGO, 'utf8'));
  const pieza = c.piezas.find((p) => p.id === 'S-aclarar');
  assert.equal(porId[4].result.content[1].text, pieza.contenido, 'el contenido de la pieza llega tal cual');
  assert.match(stderr, /aviso legal, versión 1, aceptado/);
});

test('--aviso, --prueba, --novedades y --help hablan del aviso', () => {
  const corre = (...a) => spawnSync(process.execPath, [SERVIDOR, '--catalogo', CATALOGO, ...a], { encoding: 'utf8' });
  let r = corre('--aviso');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Aviso legal, versión 1/);
  assert.match(r.stdout, /tribunales de la ciudad de Madrid/);
  assert.match(r.stdout, /no un producto para producción/);
  assert.match(r.stdout, /hardment\.com\/#contacto/);
  assert.match(r.stdout, /--acepto-aviso=1/);
  r = corre('--aviso', '--idioma', 'en');
  assert.match(r.stdout, /Legal notice, version 1/);
  assert.match(r.stdout, /courts of the city of Madrid/);
  assert.match(r.stdout, /not a product for production use/);
  r = corre('--prueba');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /^Aviso legal, versión 1/);
  assert.match(r.stdout, /Todavía no lo has aceptado/);
  assert.doesNotMatch(r.stdout, /Búsqueda de ejemplo/);
  r = corre('--novedades');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /no has aceptado la versión 1 del aviso legal/);
  assert.match(r.stdout, /añade tú --acepto-aviso=1/);
  r = corre('--help');
  assert.match(r.stdout, /--acepto-aviso=1/);
  assert.match(r.stdout, /claude mcp add conocimiento-agentico -- node ~\/conocimiento-agentico-mcp\.mjs --acepto-aviso=1/);
});

test('la aceptación lleva la versión: sin número o con otra versión no vale', () => {
  for (const opcion of ['--acepto-aviso', '--acepto-aviso=0']) {
    const { porId, stderr } = habla([opcion], [
      { method: 'initialize', params: { protocolVersion: '2025-06-18' } },
      llamada('search', { consulta: 'contraseñas' })
    ]);
    assert.equal(porId[2].result.isError, true);
    const t = texto(porId[2]);
    assert.match(t, new RegExp(`La opción que se ha dado \\(${opcion}\\) no acepta esta versión del aviso`));
    assert.match(t, /--acepto-aviso=1/);
    assert.match(stderr, /falta --acepto-aviso=1/);
  }
});

test('el hook de novedades no trae la aceptación escrita: la tiene que añadir la persona', () => {
  const hook = readFileSync(join(aqui, '..', 'instrucciones', 'hook-novedades.json'), 'utf8');
  assert.doesNotMatch(hook, /acepto-aviso/);
});
