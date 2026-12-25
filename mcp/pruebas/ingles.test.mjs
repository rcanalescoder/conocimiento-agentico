// Pruebas de --idioma en: el servidor junta catalogo-en.json con el catálogo y devuelve el contenido en inglés.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const aqui = dirname(fileURLToPath(import.meta.url));
const SERVIDOR = join(aqui, '..', 'conocimiento-agentico-mcp.mjs');
const CATALOGO = join(aqui, 'catalogo-prueba.json');
const UNIR = join(aqui, '..', '..', 'web', 'traduccion-en', 'unir.mjs');
const EQUIPO = join(aqui, '..', '..', 'dist', 'equipo', 'catalogo.json');

// Habla con el servidor: manda las llamadas en orden y devuelve el texto de cada respuesta (más lo que salió por stderr).
function consulta(args, llamadas, env = {}) {
  return new Promise((resolve, reject) => {
    const hijo = spawn(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...args], { stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env, ...env } });
    const salida = []; let buffer = '', err = '';
    const t = setTimeout(() => { hijo.kill(); reject(new Error('Sin respuesta')); }, 20000);
    hijo.stderr.setEncoding('utf8'); hijo.stderr.on('data', (d) => { err += d; });
    hijo.stdout.setEncoding('utf8');
    hijo.stdout.on('data', (d) => {
      buffer += d; let i;
      while ((i = buffer.indexOf('\n')) >= 0) {
        const m = JSON.parse(buffer.slice(0, i)); buffer = buffer.slice(i + 1);
        salida[m.id - 1] = m.result.content ? m.result.content.map((c) => c.text).join('\n') : m.result;
        if (salida.filter((x) => x !== undefined).length === llamadas.length) { clearTimeout(t); hijo.kill(); resolve({ salida, stderr: err }); }
      }
    });
    llamadas.forEach(([name, a], k) => hijo.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: k + 1, method: 'tools/call', params: { name, arguments: a } }) + '\n'));
  });
}

// Una carpeta temporal con una copia del catálogo de pruebas y, si se pide, su traducción escrita a mano.
const cat = JSON.parse(readFileSync(CATALOGO, 'utf8'));
const EN = {
  formato: 'catalogo-agentico-en/1',
  capacidades: { 'CAP-0004': { nombre: 'Password and secrets management', que: 'Never keep passwords in the code or in the repository.' } },
  piezas: {
    'P-007': { titulo: 'What to do when a test fails', contenido: 'When a test fails, do not delete it. Zephyr rules apply.\n' },
    'H-01': { titulo: 'Block edits to tests', orden: './block.sh' },
    'S-aclarar': { titulo: 'clarify', descripcion: 'Asks questions before planning.' }
  },
  grupos: { 'Peticiones para calidad': 'Quality requests' }
};
function carpeta(conIngles) {
  const d = mkdtempSync(join(tmpdir(), 'mcp-en-'));
  copyFileSync(CATALOGO, join(d, 'catalogo.json'));
  if (conIngles) writeFileSync(join(d, 'catalogo-en.json'), JSON.stringify(EN));
  return join(d, 'catalogo.json');
}

test('--idioma en: get de una pieza trae el texto inglés, con la huella del original', async () => {
  const { salida } = await consulta(['--catalogo', carpeta(true), '--idioma', 'en'], [['get', { id: 'P-007' }], ['download', { id: 'P-007' }]]);
  assert.match(salida[0], /# P-007 · What to do when a test fails/);
  assert.match(salida[0], /do not delete it\. Zephyr/);
  assert.doesNotMatch(salida[0], /no la borres/);
  assert.match(salida[0], /traducción inglesa/);
  assert.match(salida[0], /Grupo: Quality requests/);
  assert.match(salida[1], /traducción inglesa/);
  assert.match(salida[1], /Zephyr rules apply/);
  const p = cat.piezas.find((x) => x.id === 'P-007');
  assert.ok(salida[1].includes(p.huella), 'la huella es la del original');
});

test('--idioma en: get de una capacidad trae su nombre y su «qué es» en inglés; la orden del hook también', async () => {
  const { salida } = await consulta(['--catalogo', carpeta(true), '--idioma=en'], [['get', { id: 'CAP-0004' }], ['get', { id: 'H-01' }], ['get', { id: 'S-aclarar' }]]);
  assert.match(salida[0], /# CAP-0004 · Password and secrets management/);
  assert.match(salida[0], /Qué es: Never keep passwords/);
  assert.match(salida[1], /orden \.\/block\.sh/);
  assert.match(salida[2], /Descripción: Asks questions before planning\./);
  // lo que no está traducido sigue en castellano
  assert.match((await consulta(['--catalogo', carpeta(true), '--idioma', 'en'], [['get', { id: 'CAP-0001' }]])).salida[0], /Aclarar el encargo/);
});

test('--idioma en: search encuentra por palabras inglesas y por castellanas, y las listas salen en inglés', async () => {
  const args = ['--catalogo', carpeta(true), '--idioma', 'en'];
  const { salida } = await consulta(args, [['search', { consulta: 'zephyr' }], ['search', { consulta: 'passwords' }], ['search', { consulta: 'contraseñas' }], ['search', { consulta: 'prueba falle' }]]);
  assert.match(salida[0], /P-007 · peticion · What to do when a test fails/);
  assert.match(salida[1], /CAP-0004 · Password and secrets management/);
  assert.match(salida[2], /CAP-0004 · Password and secrets management/);
  assert.match(salida[3], /P-007/);
  const es = await consulta(['--catalogo', carpeta(true)], [['search', { consulta: 'zephyr' }]]);
  assert.match(es.salida[0], /0 capacidades, 0 piezas/, 'sin --idioma en no se busca en inglés');
});

test('sin --idioma el servidor sigue en castellano aunque exista catalogo-en.json; con CONOCIMIENTO_AGENTICO_IDIOMA=en pasa a inglés', async () => {
  const ruta = carpeta(true);
  const es = await consulta(['--catalogo', ruta], [['get', { id: 'P-007' }], ['get', { id: 'CAP-0004' }]]);
  assert.match(es.salida[0], /Qué hacer cuando falla una prueba/);
  assert.match(es.salida[1], /Gestión de contraseñas y secretos/);
  const en = await consulta(['--catalogo', ruta], [['get', { id: 'CAP-0004' }]], { CONOCIMIENTO_AGENTICO_IDIOMA: 'en' });
  assert.match(en.salida[0], /Password and secrets management/);
});

test('--idioma en sin catalogo-en.json: sigue en castellano y lo dice una sola vez por stderr', async () => {
  const { salida, stderr } = await consulta(['--catalogo', carpeta(false), '--idioma', 'en'], [['get', { id: 'CAP-0004' }], ['search', { consulta: 'contraseñas' }], ['get', { id: 'P-007' }]]);
  assert.match(salida[0], /Gestión de contraseñas y secretos/);
  assert.match(salida[1], /CAP-0004/);
  assert.match(salida[2], /Qué hacer cuando falla una prueba/);
  assert.equal(stderr.match(/traducción inglesa/g).length, 1);
  assert.match(stderr, /catalogo-en\.json/);
});

test('--idioma en con un catalogo-en.json de otro formato: se ignora y se sigue en castellano', async () => {
  const ruta = carpeta(false);
  writeFileSync(join(dirname(ruta), 'catalogo-en.json'), JSON.stringify({ formato: 'otro/1' }));
  const { salida, stderr } = await consulta(['--catalogo', ruta, '--idioma', 'en'], [['get', { id: 'CAP-0004' }]]);
  assert.match(salida[0], /Gestión de contraseñas y secretos/);
  assert.match(stderr, /catalogo-agentico-en\/1/);
});

test('--idioma en: las instrucciones y la descripción de search lo dicen; --help y --version', async () => {
  const hijo = (args) => spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', ...args], { encoding: 'utf8' });
  assert.match(hijo(['--help']).stdout, /--idioma en\|es/);
  assert.match(hijo(["--version"]).stdout, /0\.10\.0/);
  const r = spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', carpeta(true), '--idioma', 'en'], {
    input: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) + '\n' + JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }) + '\n', encoding: 'utf8' });
  const [i, l] = r.stdout.trim().split('\n').map((x) => JSON.parse(x));
  assert.match(i.result.instructions, /en inglés/);
  assert.doesNotMatch(i.result.instructions, /El contenido está en castellano/);
  assert.match(l.result.tools.find((x) => x.name === 'search').description, /en inglés o en castellano/);
});

test('--prueba con --idioma en enseña el idioma', () => {
  const r = spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', carpeta(true), '--idioma', 'en', '--prueba'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Idioma: en/);
  assert.match(r.stdout, /Password and secrets management/);
});

test('con la traducción generada por unir.mjs sobre el catálogo del equipo, get devuelve el texto inglés de una skill', { skip: !existsSync(EQUIPO) || !existsSync(UNIR) }, async () => {
  const d = mkdtempSync(join(tmpdir(), 'mcp-en-real-'));
  copyFileSync(EQUIPO, join(d, 'catalogo.json'));
  const u = spawnSync(process.execPath, [UNIR, join(d, 'catalogo.json'), join(d, 'catalogo-en.json')], { encoding: 'utf8' });
  assert.equal(u.status, 0, u.stderr);
  const en = JSON.parse(readFileSync(join(d, 'catalogo-en.json'), 'utf8'));
  const real = JSON.parse(readFileSync(join(d, 'catalogo.json'), 'utf8'));
  const id = Object.keys(en.piezas).find((k) => en.piezas[k].contenido && real.piezas.some((p) => p.id === k && p.tipo === 'skill'));
  const cap = Object.keys(en.capacidades).find((k) => en.capacidades[k].nombre);
  const { salida } = await consulta(['--catalogo', join(d, 'catalogo.json'), '--idioma', 'en'], [['get', { id }], ['get', { id: cap }]]);
  assert.ok(salida[0].includes(en.piezas[id].contenido.trim().split('\n').pop().trim()), 'trae el texto inglés');
  assert.ok(salida[1].includes('# ' + cap + ' · ' + en.capacidades[cap].nombre));
});

test('una traducción de otra versión del catálogo se ignora, y un contenidoEs del propio catálogo no sirve de original', async () => {
  const ruta = carpeta(false);
  writeFileSync(join(dirname(ruta), 'catalogo-en.json'), JSON.stringify({ ...EN, version: '9.9.9' }));
  const a = await consulta(['--catalogo', ruta, '--idioma', 'en'], [['get', { id: 'CAP-0004' }]]);
  assert.match(a.salida[0], /Gestión de contraseñas y secretos/);
  assert.match(a.stderr, /versión 9\.9\.9/);
  // un catálogo con el contenido alterado y un contenidoEs «bueno»: la huella no cuadra y no se entrega
  const d = mkdtempSync(join(tmpdir(), 'mcp-en-')), mal = JSON.parse(JSON.stringify(cat));
  const p = mal.piezas.find((x) => x.id === 'P-007'); p.contenidoEs = p.contenido; p.contenido += ' alterado';
  writeFileSync(join(d, 'catalogo.json'), JSON.stringify(mal));
  const b = await consulta(['--catalogo', join(d, 'catalogo.json')], [['download', { id: 'P-007' }]]);
  assert.match(b.salida[0], /huella de P-007 no coincide/);
});

test('con --idioma en, los campos { es, en } que ya trae el catálogo también se buscan sin catalogo-en.json', async () => {
  const d = mkdtempSync(join(tmpdir(), 'mcp-en-')), bi = JSON.parse(JSON.stringify(cat));
  bi.capacidades.find((x) => x.id === 'CAP-0001').nombre = { es: 'Aclarar el encargo', en: 'Clarify the brief' };
  writeFileSync(join(d, 'catalogo.json'), JSON.stringify(bi));
  const { salida } = await consulta(['--catalogo', join(d, 'catalogo.json'), '--idioma', 'en'], [['search', { consulta: 'brief' }], ['get', { id: 'CAP-0001' }]]);
  assert.match(salida[0], /CAP-0001 · Clarify the brief/);
  assert.match(salida[1], /# CAP-0001 · Clarify the brief/);
});
