// La herramienta kit: entrega el modelo del proyecto y el extractor del visor con las mismas huellas que la web.
// Equivalencia comprobada en tres sitios: los zip que publica la web (web/edificio/…/descargas), la lista de ficheros del zip
// (la que da unzip) y lo que dice el MCP, que además los coteja con la huella del índice del catálogo (dist/*/catalogo.json).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, realpathSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(aqui, '..', '..');
const SERVIDOR = join(RAIZ, 'mcp', 'conocimiento-agentico-mcp.mjs');
const CATALOGO = join(RAIZ, 'dist', 'general', 'catalogo.json');
const ZIPS = { modelo: 'web/edificio/modelo/descargas/modelo-materiales.zip', visor: 'web/edificio/visor/descargas/visor-extractor.zip', valor: 'web/edificio/valor/descargas/mapa-valor.zip' };
const sha = (b) => 'sha256:' + createHash('sha256').update(b).digest('hex');
const cat = JSON.parse(readFileSync(CATALOGO, 'utf8'));
const TOPE = 300 * 1024; // lo que el MCP entrega de una vez

// Del zip del modelo las pruebas no fijan nombres (los pone quien lo arma): cogen un documento y los dos ficheros mayores.
const unDocumento = () => contenidoDelZip(ZIPS.modelo).find((f) => f.ruta.endsWith('.md') && f.bytes <= TOPE).ruta;
const losMayores = () => contenidoDelZip(ZIPS.modelo).sort((a, b) => b.bytes - a.bytes).slice(0, 2);

// Lo que hay dentro de cada zip, según el programa unzip (independiente del lector del MCP).
function contenidoDelZip(ruta) {
  const dir = mkdtempSync(join(realpathSync(tmpdir()), 'kit-'));
  try {
    execFileSync('unzip', ['-q', join(RAIZ, ruta), '-d', dir]);
    const lista = execFileSync('unzip', ['-Z1', join(RAIZ, ruta)]).toString().split('\n').filter((x) => x && !x.endsWith('/'));
    return lista.map((r) => { const datos = readFileSync(join(dir, r)); return { ruta: r, bytes: datos.length, huella: sha(datos), modo: (statSync(join(dir, r)).mode & 0o777).toString(8), datos }; });
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

let web, base;
const servir = { sustituir: new Map() };
before(async () => {
  web = createServer((req, res) => {
    const ruta = decodeURIComponent(req.url.split('?')[0]);
    const m = ruta.match(/^\/(modelo|visor)\/descargas\/([^/]+)$/);
    const quien = m && m[1];
    if (!quien || !ZIPS[quien].endsWith('/' + m[2])) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': 'application/zip' }).end(servir.sustituir.get(quien) || readFileSync(join(RAIZ, ZIPS[quien])));
  });
  await new Promise((r) => web.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${web.address().port}/`;
});
after(() => web.close());

function cliente(args = [], catalogo = CATALOGO) {
  const hijo = spawn(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', catalogo, '--kit', base, ...args], { stdio: ['pipe', 'pipe', 'pipe'] });
  let buffer = ''; const esperas = new Map(); let n = 0;
  hijo.stdout.setEncoding('utf8');
  hijo.stdout.on('data', (d) => {
    buffer += d; let i;
    while ((i = buffer.indexOf('\n')) >= 0) {
      const l = buffer.slice(0, i); buffer = buffer.slice(i + 1);
      let m; try { m = JSON.parse(l); } catch { continue; }
      if (m.id !== undefined && esperas.has(m.id)) { esperas.get(m.id)(m); esperas.delete(m.id); }
    }
  });
  const pide = (method, params) => new Promise((res, rej) => {
    const id = ++n; const t = setTimeout(() => rej(new Error('Sin respuesta a ' + method)), 30000);
    esperas.set(id, (m) => { clearTimeout(t); res(m); });
    hijo.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
  });
  return { llama: async (name, args) => (await pide('tools/call', { name, arguments: args })).result, pide, cierra: () => { hijo.stdin.end(); hijo.kill(); } };
}
const texto = (r) => r.content.map((c) => c.text).join('\n');
// «- ruta · bytes bytes · sha256:…» de la lista que da el MCP
const lista = (t) => [...t.matchAll(/^- (.+) · (\d+) bytes · (sha256:[0-9a-f]{64}) · modo ([0-7]+)$/gm)].map((m) => ({ ruta: m[1], bytes: Number(m[2]), huella: m[3], modo: m[4] }));
const porRuta = (a, b) => (a.ruta < b.ruta ? -1 : 1);

for (const que of ['modelo', 'visor']) {
  test(`kit ${que}: el MCP, el zip de la web y el índice del catálogo dicen lo mismo (ficheros y huellas)`, async () => {
    const zipWeb = readFileSync(join(RAIZ, ZIPS[que]));
    const indice = cat.kit[que];
    assert.equal(indice.huella, sha(zipWeb), 'el índice del catálogo no lleva la huella del zip publicado: node build/construir.mjs');
    assert.equal(indice.bytes, zipWeb.length);
    const equipo = JSON.parse(readFileSync(join(RAIZ, 'dist', 'equipo', 'catalogo.json'), 'utf8'));
    assert.deepEqual(equipo.kit, cat.kit, 'el catálogo del equipo y el del libro llevan el mismo kit');
    const c = cliente();
    try {
      const r = await c.llama('kit', { que });
      assert.ok(!r.isError, texto(r));
      const t = texto(r);
      assert.ok(t.includes(`Huella del zip: ${sha(zipWeb)}`));
      assert.ok(t.includes(`Descarga: ${base}${indice.ruta}`));
      assert.ok(t.includes(`versión ${indice.version}`));
      const delZip = contenidoDelZip(ZIPS[que]).map(({ ruta, bytes, huella, modo }) => ({ ruta, bytes, huella, modo })).sort(porRuta);
      assert.deepEqual(lista(t).sort(porRuta), delZip);
      assert.ok(delZip.length > 5);
      if (que === 'modelo') assert.ok(delZip.some((f) => f.modo === '755'), 'las órdenes del ejemplo llevan modo 755');
    } finally { c.cierra(); }
  });
}

test('kit: un fichero se entrega con sus bytes exactos y su huella, y es el mismo que hay dentro del zip de la web', async () => {
  const c = cliente();
  try {
    const documentos = contenidoDelZip(ZIPS.modelo).filter((f) => f.ruta.endsWith('.md') && f.bytes <= TOPE).slice(0, 2);
    for (const [que, fichero] of [...documentos.map((f) => ['modelo', f.ruta]), ['visor', 'extraer.mjs'], ['visor', 'LEEME.md']]) {
      const esperado = contenidoDelZip(ZIPS[que]).find((x) => x.ruta === fichero);
      const r = await c.llama('kit', { que, fichero });
      assert.ok(!r.isError, texto(r));
      assert.equal(r.content[1].text, esperado.datos.toString('utf8'), `${que}/${fichero}`);
      assert.ok(r.content[0].text.includes(esperado.huella));
    }
  } finally { c.cierra(); }
});

test('kit: la web (página del modelo y del visor) anuncia la misma huella y el mismo tamaño que el índice', () => {
  const modelo = readFileSync(join(RAIZ, 'web/edificio/modelo/modelo-datos.js'), 'utf8');
  const d = JSON.parse(modelo.slice(modelo.indexOf('{'), modelo.lastIndexOf('}') + 1)).descarga;
  assert.equal('sha256:' + d.sha256, cat.kit.modelo.huella);
  assert.equal(d.bytes, cat.kit.modelo.bytes);
  const visor = readFileSync(join(RAIZ, 'web/edificio/visor/visor-datos.js'), 'utf8');
  const v = JSON.parse(visor.slice(visor.indexOf('{'), visor.lastIndexOf('}') + 1)).ficheros.find((f) => f.id === 'extractor');
  assert.equal(v.nombre, 'visor-extractor.zip');
  assert.equal(v.bytes, cat.kit.visor.bytes);
  assert.ok(cat.kit.visor.huella.startsWith('sha256:' + v.huella));
});

test('kit: un zip que no es el del índice se rechaza y no se entrega nada', async () => {
  servir.sustituir.set('modelo', Buffer.concat([readFileSync(join(RAIZ, ZIPS.modelo)), Buffer.from('x')]));
  const c = cliente();
  try {
    const r = await c.llama('kit', { que: 'modelo' });
    assert.equal(r.isError, true);
    assert.match(texto(r), /No se usa .*su huella es sha256:[0-9a-f]{64} y el catálogo dice /s);
  } finally { c.cierra(); servir.sustituir.delete('modelo'); }
});

for (const [orden, cual] of ['el fichero mayor', 'el segundo mayor'].entries()) {
  test(`kit: ${cual} del modelo se recompone por trozos y su huella coincide con la del fichero entero`, async () => {
    const c = cliente();
    try {
      const esperado = losMayores()[orden];
      const fichero = esperado.ruta;
      const trozo = Math.min(150 * 1024, Math.ceil(esperado.bytes / 4));
      const piezas = [];
      let desde = 0, vueltas = 0;
      for (;;) {
        const r = await c.llama('kit', { que: 'modelo', fichero, desde, hasta: desde + trozo });
        assert.ok(!r.isError, texto(r));
        assert.ok(r.content[0].text.includes(esperado.huella), 'cada trozo lleva la huella del fichero entero');
        const buf = Buffer.from(r.content[1].text, 'utf8');
        assert.ok(buf.length <= trozo);
        piezas.push(buf);
        vueltas++;
        const sig = r.content[0].text.match(/siguiente: desde=(\d+)/);
        if (!sig) { assert.match(r.content[0].text, /ninguno/); break; }
        desde = Number(sig[1]);
        assert.ok(vueltas < 50);
      }
      assert.ok(vueltas >= 3, `${vueltas} trozos`);
      assert.equal(sha(Buffer.concat(piezas)), esperado.huella);
      assert.ok(Buffer.concat(piezas).equals(esperado.datos));
    } finally { c.cierra(); }
  });
}

test('kit: con una edición fijada (…/ediciones/<versión>/catalogo.json) se sirven los zip archivados con ella aunque los de la web viva sean otros', async () => {
  const dir = mkdtempSync(join(realpathSync(tmpdir()), 'kit-ed-'));
  servir.sustituir.set('modelo', Buffer.from('un modelo posterior, que ya no es el de la edición'));
  servir.sustituir.set('visor', Buffer.from('un extractor posterior'));
  try {
    const carpeta = join(dir, 'ediciones', 'general', cat.version);
    mkdirSync(join(carpeta, 'kit'), { recursive: true });
    writeFileSync(join(carpeta, 'catalogo.json'), readFileSync(CATALOGO));
    for (const z of Object.values(ZIPS)) writeFileSync(join(carpeta, 'kit', basename(z)), readFileSync(join(RAIZ, z)));
    const c = cliente([], join(carpeta, 'catalogo.json'));
    try {
      for (const que of ['modelo', 'visor']) {
        const r = await c.llama('kit', { que });
        assert.ok(!r.isError, texto(r));
        assert.ok(texto(r).includes(cat.kit[que].huella), que);
        const f = await c.llama('kit', { que, fichero: que === 'modelo' ? unDocumento() : 'LEEME.md' });
        assert.ok(!f.isError, texto(f));
      }
    } finally { c.cierra(); }
    // Sin el archivo de la edición, la web viva (con otra huella) se rechaza.
    rmSync(join(carpeta, 'kit'), { recursive: true });
    const c2 = cliente([], join(carpeta, 'catalogo.json'));
    try {
      const r = await c2.llama('kit', { que: 'modelo' });
      assert.equal(r.isError, true);
    } finally { c2.cierra(); }
  } finally { servir.sustituir.clear(); rmSync(dir, { recursive: true, force: true }); }
});

test('kit: errores claros (parámetros, fichero que no existe, fichero demasiado grande, catálogo sin kit)', async () => {
  const c = cliente();
  try {
    assert.equal((await c.llama('kit', {})).isError, true);
    assert.match(texto(await c.llama('kit', { que: 'otra' })), /«valor», «modelo» o «visor»/);
    assert.match(texto(await c.llama('kit', { que: 'modelo', fichero: '../etc/passwd' })), /no tiene el fichero/);
    const [mayor] = losMayores();
    if (mayor.bytes > TOPE) {
      const grande = await c.llama('kit', { que: 'modelo', fichero: mayor.ruta });
      assert.equal(grande.isError, true);
      assert.match(texto(grande), /Pídelo por trozos.*modelo-materiales\.zip \(huella sha256:/s);
    }
    assert.match(texto(await c.llama('kit', { que: 'modelo', desde: 5 })), /solo se usan junto a/);
    assert.match(texto(await c.llama('kit', { que: 'modelo', fichero: mayor.ruta, desde: -1 })), /número entero/);
    assert.match(texto(await c.llama('kit', { que: 'modelo', fichero: mayor.ruta, desde: 99999999 })), /pasa del final/);
  } finally { c.cierra(); }
  const dir = mkdtempSync(join(realpathSync(tmpdir()), 'kit-sin-'));
  try {
    const sin = JSON.parse(readFileSync(CATALOGO, 'utf8')); delete sin.kit;
    writeFileSync(join(dir, 'catalogo.json'), JSON.stringify(sin));
    const c2 = cliente([], join(dir, 'catalogo.json'));
    try {
      const r = await c2.llama('kit', { que: 'visor' });
      assert.equal(r.isError, true);
      assert.match(texto(r), /no trae el kit «visor»/);
    } finally { c2.cierra(); }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
