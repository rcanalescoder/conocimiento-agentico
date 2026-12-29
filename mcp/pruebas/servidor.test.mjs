// Pruebas del servidor MCP: se arranca como proceso hijo y se habla el protocolo de verdad.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { leerCapa, componer } from '../../build/nucleo.mjs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const SERVIDOR = join(aqui, '..', 'conocimiento-agentico-mcp.mjs');
const BUSCAR = join(aqui, '..', 'buscar.js');
const CATALOGO = join(aqui, 'catalogo-prueba.json');

// Cliente mínimo: lanza el servidor, manda una petición y espera su respuesta.
function cliente(args = ['--catalogo', CATALOGO], env = {}) {
  const hijo = spawn(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...args], { stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env, ...env } });
  let buffer = '';
  const lineas = [];
  const esperas = new Map();
  hijo.stdout.setEncoding('utf8');
  hijo.stdout.on('data', (d) => {
    buffer += d;
    let i;
    while ((i = buffer.indexOf('\n')) >= 0) {
      const l = buffer.slice(0, i); buffer = buffer.slice(i + 1);
      lineas.push(l);
      let m; try { m = JSON.parse(l); } catch { continue; }
      if (m.id !== undefined && esperas.has(m.id)) { esperas.get(m.id)(m); esperas.delete(m.id); }
    }
  });
  let n = 0;
  const api = {
    lineas,
    enviaCrudo: (s) => hijo.stdin.write(s + '\n'),
    notifica: (method, params) => hijo.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n'),
    pide(method, params) {
      const id = ++n;
      return new Promise((res, rej) => {
        const t = setTimeout(() => rej(new Error('Sin respuesta a ' + method)), 20000);
        esperas.set(id, (m) => { clearTimeout(t); res(m); });
        hijo.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
      });
    },
    async llama(name, args) { return (await api.pide('tools/call', { name, arguments: args })).result; },
    cierra() { hijo.stdin.end(); hijo.kill(); }
  };
  return api;
}
const texto = (r) => r.content.map((c) => c.text).join('\n');
const cat = JSON.parse(readFileSync(CATALOGO, 'utf8'));

test('initialize devuelve la versión pedida si la conoce y la más reciente si no', async () => {
  const c = cliente();
  try {
    for (const v of ['2025-06-18', '2025-03-26', '2024-11-05']) {
      const r = (await c.pide('initialize', { protocolVersion: v, capabilities: {}, clientInfo: { name: 't', version: '1' } })).result;
      assert.equal(r.protocolVersion, v);
    }
    const r = (await c.pide('initialize', { protocolVersion: '1999-01-01' })).result;
    assert.equal(r.protocolVersion, '2025-06-18');
    assert.deepEqual(r.capabilities, { tools: {} });
    assert.equal(r.serverInfo.name, 'conocimiento-agentico');
    assert.match(r.serverInfo.version, /^\d+\.\d+\.\d+/);
    assert.match(r.instructions, /castellano/);
    assert.match(r.instructions, /HUECO/);
    assert.match(r.instructions, /sin permiso/);
    c.notifica('notifications/initialized');
    c.notifica('notifications/desconocida', {});
    assert.deepEqual((await c.pide('ping')).result, {});
    const e = await c.pide('metodo/inexistente');
    assert.equal(e.error.code, -32601);
  } finally { c.cierra(); }
});

test('tools/list: cinco herramientas de solo lectura y propose, la única que escribe, sin poder publicar ni borrar', async () => {
  const c = cliente();
  try {
    const { tools } = (await c.pide('tools/list')).result;
    assert.deepEqual(tools.map((t) => t.name).sort(), ['download', 'get', 'kit', 'novedades', 'propose', 'search']);
    for (const t of tools) {
      assert.equal(t.inputSchema.type, 'object');
      if (t.name === 'propose') {
        assert.equal(t.annotations.readOnlyHint, false);
        assert.equal(t.annotations.destructiveHint, false);
        assert.match(t.description, /SIN CONSOLIDAR/);
        assert.match(t.description, /no cambia el catálogo ni publica nada/);
        continue;
      }
      assert.equal(t.annotations.readOnlyHint, true);
      assert.doesNotMatch(t.name + ' ' + t.description, /escrib|instal|ejecut|borra|elimin|write|install|exec/i);
    }
    assert.equal((await c.pide('tools/call', { name: 'otra', arguments: {} })).error.code, -32602);
  } finally { c.cierra(); }
});

test('search encuentra una pieza por un problema, marca huecos y respeta filtros', async () => {
  const c = cliente();
  try {
    let r = await c.llama('search', { consulta: 'qué hago cuando falla una prueba' });
    assert.ok(!r.isError);
    assert.match(texto(r), /P-007/);
    r = await c.llama('search', { consulta: 'datos personales' });
    assert.match(texto(r), /CAP-0002/);
    assert.match(texto(r), /P-006/);
    r = await c.llama('search', { consulta: 'contraseñas' });
    const t = texto(r);
    assert.match(t, /CAP-0004/);
    assert.match(t, /HUECO: el catálogo sabe que esto hace falta y todavía no tiene una pieza para resolverlo/);
    // filtro de tipo
    r = await c.llama('search', { consulta: 'pruebas', tipo: 'hook' });
    assert.match(texto(r), /H-01/);
    assert.doesNotMatch(texto(r), /P-007/);
    assert.doesNotMatch(texto(r), /## Capacidades/);
    r = await c.llama('search', { consulta: 'pruebas', tipo: 'capacidad' });
    assert.doesNotMatch(texto(r), /## Piezas/);
    // filtro de dimensión
    r = await c.llama('search', { consulta: 'pruebas', dimension: 'seguridad' });
    assert.doesNotMatch(texto(r), /CAP-0003|H-01/);
    // límite
    r = await c.llama('search', { consulta: 'pruebas', limite: 1, tipo: 'capacidad' });
    assert.equal((texto(r).match(/^- CAP-/gm) || []).length, 1);
    // errores de parámetros
    for (const args of [{}, { consulta: '' }, { consulta: 3 }, { consulta: 'x', tipo: 'otro' }, { consulta: 'x', dimension: 'no-existe' }, { consulta: 'x', limite: 0 }]) {
      const e = await c.llama('search', args);
      assert.equal(e.isError, true, JSON.stringify(args));
    }
  } finally { c.cierra(); }
});

test('get: pieza, alias, arranque, capacidad, dimensión y catalogo', async () => {
  const c = cliente();
  try {
    let t = texto(await c.llama('get', { id: 'P-006' }));
    assert.match(t, /# P-006/);
    assert.match(t, /Procedencia: Libro .*página 361/);
    assert.match(t, /Revisa dónde guarda la aplicación/);
    const s = texto(await c.llama('get', { id: 'aclarar' }));
    assert.match(s, /# S-aclarar/);
    assert.equal(texto(await c.llama('get', { id: 's-ACLARAR' })), s);
    t = texto(await c.llama('get', { id: 'arranque' }));
    assert.match(t, /# P-000/);
    t = texto(await c.llama('get', { id: 'H-01' }));
    assert.match(t, /PreToolUse/);
    assert.match(t, /solo se tiene la configuración/);
    t = texto(await c.llama('get', { id: 'EQ-P-001' }));
    assert.match(t, /iteración Etapa 2, aprobado por Ana/);
    t = texto(await c.llama('get', { id: 'CAP-0002' }));
    assert.match(t, /P-006/);
    assert.match(t, /EQ-P-001/);
    assert.equal(texto(await c.llama('get', { id: 'datos-personales' })), t);
    t = texto(await c.llama('get', { id: 'CAP-0004' }));
    assert.match(t, /HUECO/);
    t = texto(await c.llama('get', { id: 'seguridad' }));
    assert.match(t, /CAP-0002/);
    assert.match(t, /1 huecos/);
    t = texto(await c.llama('get', { id: 'catalogo' }));
    assert.match(t, /Catálogo de prueba/);
    assert.match(t, /Versión 0\.0\.1/);
    assert.match(t, /seguridad · Seguridad · ¿Está protegido\? · 1 huecos de 2/);
    assert.match(t, /leanpub\.com/);
    assert.ok(t.length < 3000, 'el resumen debe ser compacto');
    // errores
    assert.equal((await c.llama('get', { id: 'P-999' })).isError, true);
    assert.equal((await c.llama('get', {})).isError, true);
  } finally { c.cierra(); }
});

test('download entrega el contenido exacto con la huella del índice y no instala nada', async () => {
  const c = cliente();
  try {
    for (const p of cat.piezas) {
      const r = await c.llama('download', { id: p.id });
      assert.ok(!r.isError, p.id);
      assert.equal(r.content.length, 2);
      assert.equal(r.content[1].text, p.contenido);
      assert.equal('sha256:' + createHash('sha256').update(r.content[1].text, 'utf8').digest('hex'), p.huella);
      assert.match(r.content[0].text, new RegExp(p.huella.replace(':', ':')));
      assert.match(r.content[0].text, /no instala nada/);
      assert.match(r.content[0].text, new RegExp(p.fichero.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')));
    }
    assert.equal((await c.llama('download', { id: 'CAP-0001' })).isError, true);
    assert.equal((await c.llama('download', { id: 'no-existe' })).isError, true);
    assert.equal((await c.llama('download', {})).isError, true);
  } finally { c.cierra(); }
});

test('si el contenido no coincide con la huella, get y download dan error', async () => {
  // Copia con un contenido alterado, solo en memoria del hijo: se pasa por una URL data no, se usa un fichero temporal ya existente no.
  // Para no escribir en disco, se sirve el catálogo alterado por HTTP local.
  const { createServer } = await import('node:http');
  const roto = structuredClone(cat);
  roto.piezas[1].contenido += ' alterado';
  const http = createServer((q, s) => { s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(roto)); });
  await new Promise((r) => http.listen(0, '127.0.0.1', r));
  const c = cliente(['--catalogo', `http://127.0.0.1:${http.address().port}/catalogo.json`]);
  try {
    const d = await c.llama('download', { id: roto.piezas[1].id });
    assert.equal(d.isError, true);
    assert.match(texto(d), /huella/);
    assert.equal((await c.llama('get', { id: roto.piezas[1].id })).isError, true);
    assert.ok(!(await c.llama('get', { id: roto.piezas[2].id })).isError);
  } finally { c.cierra(); http.close(); }
});

test('catálogo inaccesible o con otro formato: isError con ayuda para usar una copia local', async () => {
  const c = cliente(['--catalogo', join(aqui, 'no-existe.json')]);
  try {
    const r = await c.llama('search', { consulta: 'pruebas' });
    assert.equal(r.isError, true);
    assert.match(texto(r), /copia local/);
    assert.match(texto(r), /--catalogo/);
    assert.match(texto(r), /CONOCIMIENTO_AGENTICO_CATALOGO/);
  } finally { c.cierra(); }
  const d = cliente(['--catalogo', join(aqui, 'servidor.test.mjs')]);
  try {
    assert.equal((await d.llama('get', { id: 'catalogo' })).isError, true);
  } finally { d.cierra(); }
});

test('la variable de entorno CONOCIMIENTO_AGENTICO_CATALOGO elige el catálogo', async () => {
  const c = cliente([], { CONOCIMIENTO_AGENTICO_CATALOGO: CATALOGO });
  try { assert.ok(!(await c.llama('get', { id: 'catalogo' })).isError); } finally { c.cierra(); }
});

test('por stdout solo sale protocolo', async () => {
  const c = cliente();
  try {
    c.enviaCrudo('esto no es json');
    await c.pide('initialize', { protocolVersion: '2025-06-18' });
    await c.llama('search', { consulta: 'pruebas' });
    await c.llama('get', { id: 'P-999' });
    assert.ok(c.lineas.length >= 4);
    for (const l of c.lineas) {
      const m = JSON.parse(l);
      assert.equal(m.jsonrpc, '2.0');
    }
    assert.equal(JSON.parse(c.lineas[0]).error.code, -32700);
  } finally { c.cierra(); }
});

test('--help, --version y --prueba', () => {
  const corre = (...a) => spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...a], { encoding: 'utf8' });
  let r = corre('--help');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /claude mcp add conocimiento-agentico/);
  r = corre('--version');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /conocimiento-agentico \d+\.\d+\.\d+/);
  r = corre('--prueba', '--catalogo', CATALOGO);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Catálogo de prueba · versión 0\.0\.1/);
  assert.match(r.stdout, /5 capacidades \/ 3 peticiones y la de arranque \/ 1 skills \/ 1 hooks/);
  r = corre('--prueba', '--catalogo', join(aqui, 'no-existe.json'));
  assert.equal(r.status, 1);
});

test('un catálogo leído por la web se recarga pasado un rato; si la recarga falla, sigue el anterior', async () => {
  const { createServer } = await import('node:http');
  let sirve = { ...structuredClone(cat), version: '0.1.0' };
  let roto = false;
  const http = createServer((q, s) => { if (roto) { s.statusCode = 500; return s.end('caído'); } s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(sirve)); });
  await new Promise((r) => http.listen(0, '127.0.0.1', r));
  const c = cliente(['--catalogo', `http://127.0.0.1:${http.address().port}/catalogo.json`], { CONOCIMIENTO_AGENTICO_CADUCA_MS: '40' });
  try {
    assert.match(texto(await c.llama('search', { consulta: 'pruebas' })), /v0\.1\.0/);
    sirve = { ...structuredClone(cat), version: '0.2.0' };
    await new Promise((r) => setTimeout(r, 80));
    assert.match(texto(await c.llama('search', { consulta: 'pruebas' })), /v0\.2\.0/, 'se entera de la edición nueva sin reiniciar');
    roto = true;
    await new Promise((r) => setTimeout(r, 80));
    const r = await c.llama('search', { consulta: 'pruebas' });
    assert.ok(!r.isError);
    assert.match(texto(r), /v0\.2\.0/, 'con el servidor caído sigue respondiendo con el último que leyó');
  } finally { c.cierra(); http.close(); }
});

test('search dice de qué edición del catálogo sale la respuesta, con su huella', async () => {
  const c = cliente();
  try {
    const r = texto(await c.llama('search', { consulta: 'pruebas' }));
    if (typeof cat.huella === 'string') assert.ok(r.includes(cat.huella.slice(0, 19)), r.split('\n')[0]);
    assert.match(r, new RegExp('v' + String(cat.version).replace(/\./g, '\\.')));
  } finally { c.cierra(); }
});

test('la copia de buscar.js en el servidor es idéntica al fichero', () => {
  const fuente = readFileSync(SERVIDOR, 'utf8');
  const ini = fuente.indexOf('// <buscar>\n');
  const fin = fuente.indexOf('// </buscar>');
  assert.ok(ini >= 0 && fin > ini);
  const copia = fuente.slice(ini + '// <buscar>\n'.length, fin);
  assert.equal(copia, readFileSync(BUSCAR, 'utf8'), 'Copia desactualizada: vuelve a pegar mcp/buscar.js entre las marcas del servidor.');
});

test('el código fuente solo escribe dentro de propose, no borra, no lanza procesos y no evalúa código', () => {
  for (const f of [SERVIDOR, BUSCAR]) {
    const src = readFileSync(f, 'utf8');
    for (const prohibido of ['appendFile', 'createWriteStream', 'child_process', 'eval', 'new Function', 'unlink', 'rmSync', 'rename', 'copyFile']) {
      assert.ok(!src.includes(prohibido), `${f} contiene «${prohibido}»`);
    }
    assert.ok(!/\brm\(|\brmdir\(/.test(src), `${f} borra ficheros`);
    // Lo único que escribe es propose, y solo en el buzón: fuera de esa función no hay escrituras.
    const inicio = src.indexOf('async function herramientaPropose');
    const fin = src.indexOf('\n}\n', inicio);
    const fuera = inicio >= 0 ? src.slice(0, inicio).replace(/^import .*$/gm, '') + src.slice(fin) : src;
    for (const escritura of ['writeFile(', 'mkdir(', 'writeFileSync', 'mkdirSync']) assert.ok(!fuera.includes(escritura), `${f} escribe fuera de propose («${escritura}»)`);
    if (inicio >= 0) {
      const dentro = src.slice(inicio, fin);
      assert.ok(!/writeFile\((?!path\.join\(dir)/.test(dentro), 'propose escribe fuera de su carpeta del buzón');
      assert.ok(!/mkdir\((?!dir[),]|path\.join\(dir)/.test(dentro), 'propose crea carpetas fuera del buzón');
    }
  }
});

test('buscar.js es un script clásico, determinista y con la firma acordada', () => {
  const src = readFileSync(BUSCAR, 'utf8');
  assert.doesNotMatch(src, /^\s*(import|export)\s/m);
  assert.doesNotMatch(src, /\brequire\(|\bprocess\b|\bdocument\b|\bwindow\b/);
  const ctx = {}; ctx.globalThis = ctx;
  new Function('globalThis', src)(ctx);
  const f = ctx.buscarEnCatalogo;
  assert.equal(typeof f, 'function');
  const a = f(cat, 'pruebas'), b = f(cat, 'pruebas');
  assert.deepEqual(a, b);
  assert.ok(a.capacidades.every((x) => typeof x.id === 'string' && Number.isInteger(x.puntos)));
  assert.deepEqual(f(cat, 'pruebas', { tipo: 'hook' }).piezas.map((x) => x.id), ['H-01']);
  assert.equal(f(cat, 'pruebas', { tipo: 'hook' }).capacidades.length, 0);
  assert.equal(f(cat, 'pruebas', { limite: 1 }).piezas.length, 1);
  // sin acentos y sin mayúsculas
  assert.deepEqual(f(cat, 'CONTRASEÑAS').capacidades.map((x) => x.id), ['CAP-0004']);
  assert.deepEqual(f(cat, 'contrasenas').capacidades.map((x) => x.id), ['CAP-0004']);
  // si no hay nada con todas las palabras, se relaja a alguna
  assert.ok(f(cat, 'contraseñas zzzz').capacidades.some((x) => x.id === 'CAP-0004'));
  assert.deepEqual(f(cat, 'zzzz'), { capacidades: [], piezas: [] });
});

test('P-142 es la única entrada de inicio. Los accesos anteriores la explican sin modificar la descarga', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'mcp-inicio-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const indice = componer(leerCapa(join(aqui, '../../catalog'), 'libro'), null, { id: 'general' });
  assert.ok(!indice.piezas.some(p => ['P-150', 'P-151'].includes(p.id)));
  const fichero = join(dir, 'catalogo.json');
  writeFileSync(fichero, JSON.stringify(indice));
  const c = cliente(['--catalogo', fichero]);
  try {
    for (const [clave, pieza] of [['arranque', 'P-142 · Petición de inicio'], ['arranque-completo', 'P-142 · Guía del método'], ['guia-del-metodo', 'P-142 · Guía del método'], ['arranque-existente-completo', 'P-143 · Guía para aplicaciones que ya existen'], ['P-143', 'P-143 · Guía para aplicaciones que ya existen']])
      assert.match(texto(await c.llama('get', { id: clave })), new RegExp('^# ' + pieza), clave);
    // La guía del método se entrega entera, con su propia huella y diciendo por dónde se empieza.
    const guiaOriginal = readFileSync(join(aqui, '../../catalog/starter/P-142/guia.md'), 'utf8');
    for (const id of ['arranque-completo', 'guia-del-metodo']) {
      const guia = texto(await c.llama('get', { id }));
      assert.ok(guia.includes(guiaOriginal), id);
      assert.match(guia, /Para empezar, usa P-142/);
      assert.match(guia, /## Piezas para cada paso/);
      assert.equal((await c.llama('download', { id })).content[1].text, guiaOriginal);
    }
    const original = readFileSync(join(aqui, '../../catalog/starter/P-142/peticion.md'), 'utf8');
    const fichaInicio = texto(await c.llama('get', { id: 'arranque' }));
    assert.ok(fichaInicio.includes(original));
    assert.match(fichaInicio, /path: null/);
    assert.match(fichaInicio, /adapted/);
    assert.ok(fichaInicio.includes('catalog-hash: ' + indice.huella));
    assert.match(texto(await c.llama('get', { id: 'P-000' })), /^# P-000 · Texto original del libro/);
    for (const consulta of ['arranque', 'petición de inicio', 'starter prompt', 'start']) {
      const r = texto(await c.llama('search', { consulta, limite: 1 }));
      assert.match(r, /P-142/, consulta);
      assert.doesNotMatch(r, /P-000/);
    }
    for (const id of ['arranque-existente', 'P-150', 'p-150', 'P-151', 'p-151']) {
      const ficha = texto(await c.llama('get', { id }));
      assert.match(ficha, /^# P-142 · Petición de inicio/);
      assert.match(ficha, /P-142 sirve para una carpeta vacía, un proyecto empezado y una aplicación que ya existe/);
      const descarga = await c.llama('download', { id });
      assert.match(descarga.content[0].text, /P-142 sirve para una carpeta vacía, un proyecto empezado y una aplicación que ya existe/);
      assert.equal(descarga.content[1].text, original);
      assert.match(texto(await c.llama('search', { consulta: id })), /P-142 sirve para una carpeta vacía, un proyecto empezado y una aplicación que ya existe/);
    }
    // Quien empezó con la petición retirada no tiene que rehacer nada.
    const seguir = texto(await c.llama('novedades', { catalog: 'https://hardment.com/conocimiento-agentico/catalogo.json', desde: indice.version, piezas: [{ id: 'P-150', version: '1.0' }] }));
    assert.match(seguir, /P-150: tu proyecto empezó con esta petición y sigue siendo válida\. Para continuar, usa P-142/);
    assert.doesNotMatch(seguir, /ya no está en el catálogo/);
    assert.match(texto(await c.llama('get', { id: 'S-mapa-valor' })), /value-map\.json/);
  } finally { c.cierra(); }
});

test('novedades y el hook respetan el catálogo declarado en ambos idiomas', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'mcp-registro-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const fichero = join(dir, 'catalogo.json');
  const registro = join(dir, 'agent-knowledge.json');
  const general = 'https://hardment.com/conocimiento-agentico/catalogo.json';
  const equipo = 'https://hardment.com/conocimiento-agentico/equipo/catalogo.json';
  const base = { id: 'general', version: '1.0.31' };
  const indice = { ...cat, id: 'equipo', version: '0.15.27', base };
  const piezas = [{ id: 'S-aclarar', version: indice.piezas.find(p => p.id === 'S-aclarar').version }];
  writeFileSync(fichero, JSON.stringify(indice));
  for (const idioma of ['es', 'en']) {
    const ingles = idioma === 'en';
    const args = ['--catalogo', fichero, '--idioma', idioma];
    const c = cliente(args);
    const novedades = async (catalog, desde, lista = piezas) => texto(await c.llama('novedades', { catalog, desde, piezas: lista }));
    const hook = (catalog, version) => {
      writeFileSync(registro, JSON.stringify({ catalog, version, pieces: piezas }));
      const r = spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...args, '--novedades', registro], { encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
      return r.stdout;
    };
    try {
      const aviso = ingles ? /general base edition/ : /edición general de base/;
      const actual = ingles ? /up to date/ : /al día/;
      const incompatibles = ingles ? /does not match/ : /no coincide/;
      for (const r of [await novedades(general, base.version), hook(general, base.version)]) {
        assert.match(r, aviso);
        assert.match(r, actual);
        assert.match(r, /1\.0\.31/);
        assert.doesNotMatch(r, /0\.15\.27|mayor que|later version/);
      }
      const anterior = await novedades(general, '1.0.30', [{ id: 'EQ-P-001' }]);
      assert.match(anterior, ingles ? /newer version/ : /versión nueva/);
      assert.match(anterior, ingles ? /missing/ : /ya no está/);
      assert.match(await novedades(equipo, indice.version), actual);
      assert.equal(hook(equipo, indice.version), '');
      for (const r of [await novedades('https://otro.invalid/catalogo.json', '8.0'), hook('desconocido', '8.0')]) {
        assert.match(r, incompatibles);
        assert.doesNotMatch(r, /mayor que|later version|S-aclarar|otro\.invalid/);
      }
    } finally { c.cierra(); }
  }
  writeFileSync(fichero, JSON.stringify({ ...cat, id: 'general', version: base.version }));
  const c = cliente(['--catalogo', fichero]);
  try {
    assert.match(texto(await c.llama('novedades', { catalog: equipo, desde: indice.version })), /no coincide/);
    assert.match(texto(await c.llama('novedades', { catalog: general, desde: base.version })), /al día/);
  } finally { c.cierra(); }
});
