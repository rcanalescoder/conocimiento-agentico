// Pruebas de los ADR en el servidor MCP: cómo se rotulan en search, qué dice get de cada uno, cómo los cuenta el resumen,
// y que un catálogo sin ADR da exactamente la misma salida de siempre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { salidasDe, salidaPrueba } from './salidas-ayuda.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const SERVIDOR = join(aqui, '..', 'conocimiento-agentico-mcp.mjs');
const RAIZ = join(aqui, '..', '..');
const base = JSON.parse(readFileSync(join(aqui, 'catalogo-prueba.json'), 'utf8'));

const CAD = '2027-06-30';
function adr(id, titulo, ambito, decision) {
  const contenido = `# ${titulo}\n\nTexto de la decisión ${id}.\n`;
  return {
    alias: [], papel: null, descripcion: { es: 'Decisión de prueba.' }, grupo: null, version: '1.0', versionAnterior: null, hook: null, incompleto: false,
    capacidadesPropuestas: [], aplicabilidad: { es: 'Solo en la prueba' }, relaciones: [], relacionesInversas: [], origen: 'equipo', estado: 'aprobado-por-el-equipo',
    adapta: null, desde: '2026-01-04', id, tipo: 'adr', titulo: { es: titulo }, contenido, fichero: `artifacts/adrs/${id}/adr.md`, capacidades: ['CAP-0001'],
    procedencia: { fuente: 'equipo', iteracion: 'Iteración de prueba', aprobadoPor: 'Persona de prueba' },
    huella: 'sha256:' + createHash('sha256').update(contenido, 'utf8').digest('hex'), ambito, decision
  };
}
const dec = (o = {}) => ({ estado: 'vigente', sustituidaPor: null, excepcionDe: null, excepcion: null, ...o });
const conAdr = structuredClone(base);
conAdr.piezas.push(
  adr('EQ-ADR-001', 'Todo secreto vive en el gestor de secretos', 'empresa', dec()),
  adr('EQ-ADR-002', 'Las migraciones se aplican a mano', 'proyecto', dec({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-001' })),
  adr('EQ-ADR-003', 'Este proyecto guarda un secreto en el repositorio', 'proyecto',
    dec({ excepcionDe: 'EQ-ADR-001', excepcion: { motivo: { es: 'Migración pendiente del gestor' }, caduca: CAD } }))
);
const carpeta = mkdtempSync(join(tmpdir(), 'mcp-adr-'));
const CATALOGO_ADR = join(carpeta, 'catalogo.json');
writeFileSync(CATALOGO_ADR, JSON.stringify(conAdr));

const server = (catalogo, ...args) => spawnSync(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', catalogo, ...args], { encoding: 'utf8' });
async function una(tool, args) {
  // salidasDe lleva sus propias consultas; para una llamada suelta usamos un cliente mínimo.
  const { spawn } = await import('node:child_process');
  return new Promise((res, rej) => {
    const h = spawn(process.execPath, [SERVIDOR, '--acepto-aviso=1', '--catalogo', CATALOGO_ADR], { stdio: ['pipe', 'pipe', 'pipe'] });
    let b = '';
    h.stdout.setEncoding('utf8');
    h.stdout.on('data', (d) => { b += d; if (b.includes('\n')) { h.kill(); res(JSON.parse(b.split('\n')[0]).result.content.map((c) => c.text).join('\n')); } });
    h.on('error', rej);
    h.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } }) + '\n');
  });
}

test('search rotula cada ADR con su ámbito y su estado', async () => {
  const r = await una('search', { consulta: 'adr', tipo: 'adr' });
  assert.match(r, /- EQ-ADR-001 · adr · .* · ADR de empresa \(con candado\) · vigente/);
  assert.match(r, /- EQ-ADR-002 · adr · .* · ADR de proyecto · sustituido por EQ-ADR-001/);
  assert.match(r, /- EQ-ADR-003 · adr · .* · ADR de proyecto · vigente · excepción de EQ-ADR-001/);
});

test('los ADR se encuentran con «decisiones de la empresa», «norma» y «ADR»', async () => {
  const empresa = await una('search', { consulta: 'decisiones de la empresa' });
  assert.match(empresa, /EQ-ADR-001/);
  assert.doesNotMatch(empresa, /EQ-ADR-002/, 'una decisión de proyecto no es de la empresa');
  assert.match(await una('search', { consulta: 'norma' }), /EQ-ADR-001/);
  const todas = await una('search', { consulta: 'ADR' });
  for (const id of ['EQ-ADR-001', 'EQ-ADR-002', 'EQ-ADR-003']) assert.match(todas, new RegExp(id));
});

test('get de un ADR de empresa vigente dice que tiene candado y qué hacer', async () => {
  const r = await una('get', { id: 'EQ-ADR-001' });
  assert.match(r, /ámbito de empresa \(con candado\) · estado vigente/);
  assert.match(r, /Es una decisión de la empresa: el proyecto no puede saltársela\. Si no se puede cumplir, hay que pedir una excepción \(un ADR de proyecto con motivo y caducidad, aprobado por quien puede\); no la ignores ni la sustituyas en silencio\./);
  assert.doesNotMatch(r, /Ya no está vigente/);
});

test('get de un ADR sustituido apunta al que lo sustituye', async () => {
  const r = await una('get', { id: 'EQ-ADR-002' });
  assert.match(r, /ámbito de proyecto · estado sustituida/);
  assert.match(r, /Sustituida por: EQ-ADR-001/);
  assert.match(r, /Ya no está vigente: mira EQ-ADR-001\./);
  assert.doesNotMatch(r, /Es una decisión de la empresa/);
});

test('get de un ADR con excepción enseña de cuál es, el motivo y la caducidad', async () => {
  const r = await una('get', { id: 'EQ-ADR-003' });
  assert.match(r, /Excepción de: EQ-ADR-001 · motivo: Migración pendiente del gestor · caduca el 2027-06-30/);
  assert.doesNotMatch(r, /Es una decisión de la empresa|Ya no está vigente/);
});

test('--prueba y get catalogo cuentan los ADR; los demás datos siguen igual', async () => {
  const p = server(CATALOGO_ADR, '--prueba').stdout;
  assert.match(p, /^ADR: 1 de empresa vigentes \(con candado\), 1 de proyecto vigentes, 1 sustituidos\.$/m);
  const g = await una('get', { id: 'catalogo' });
  assert.match(g, /^ADR: 1 de empresa vigentes \(con candado\), 1 de proyecto vigentes, 1 sustituidos\.$/m);
  assert.match(await una('search', { consulta: 'secreto' }), /\nADR: 1 de empresa vigentes/, 'el resumen acompaña a las búsquedas');
});

test('la versión es la 0.10.0 y la ayuda habla de los ADR y del aviso legal', () => {
  assert.match(server(CATALOGO_ADR, '--version').stdout, /0\.10\.0/);
  assert.match(server(CATALOGO_ADR, '--help').stdout, /Aviso legal, versión 1/);
  assert.match(server(CATALOGO_ADR, '--help').stdout, /adr/);
});

// Un catálogo sin ADR tiene que dar la misma salida de siempre. salidas-referencia.json se grabó con el servidor 0.2.0
// sobre las dos ediciones selladas de entonces. Se leen del archivo de ediciones y no de dist/, que cambia con cada
// edición nueva (la 0.3.0 del equipo ya trae ADR).
const REFERENCIA = JSON.parse(readFileSync(join(aqui, 'salidas-referencia.json'), 'utf8'));
const SELLADAS = { equipo: '0.2.0', general: '1.0.0' };
// La huella de cada edición con la que se grabó la referencia. Si el catálogo es otro (por ejemplo, quien empieza el suyo
// borra las ediciones del ejemplo y sella una 0.2.0 propia), la prueba no tiene sentido y se salta.
const HUELLAS = {
  equipo: 'sha256:35353c6825b78ba165ad6b7a7df2eaa7318b92e3b4600e8f477ae2609f314241',
  general: 'sha256:40e6eb237d979c2de86c879b0e32f8be62871e85e8545b8f3fba08299baf6738'
};
const rutaDe = (nombre) => join(RAIZ, 'ediciones', nombre, SELLADAS[nombre], 'catalogo.json');
const motivoDeSalto = (nombre) => {
  const motivo = `la referencia se grabó con la edición ${nombre} ${SELLADAS[nombre]} del ejemplo; este catálogo es otro`;
  if (!existsSync(rutaDe(nombre))) return motivo + ' (no existe ediciones/' + nombre + '/' + SELLADAS[nombre] + '/catalogo.json)';
  const huella = JSON.parse(readFileSync(rutaDe(nombre), 'utf8')).huella;
  return huella === HUELLAS[nombre] ? false : motivo + ` (huella ${String(huella).slice(0, 19)}…, la de referencia es ${HUELLAS[nombre].slice(0, 19)}…)`;
};
for (const nombre of ['equipo', 'general']) {
  test(`sin ADR la salida es idéntica a la de antes (${nombre} ${SELLADAS[nombre]})`, { skip: motivoDeSalto(nombre) }, async () => {
    const ruta = rutaDe(nombre);
    const c = JSON.parse(readFileSync(ruta, 'utf8'));
    assert.ok(!c.piezas.some((p) => p.tipo === 'adr'), 'este catálogo ya tiene ADR: hay que regrabar salidas-referencia.json con cuidado');
    const ahora = { prueba: salidaPrueba(SERVIDOR, ruta), ...(await salidasDe(SERVIDOR, ruta)) };
    assert.deepEqual(Object.keys(ahora).sort(), Object.keys(REFERENCIA[nombre]).sort()); // el orden de llegada de las respuestas no importa
    for (const k of Object.keys(ahora)) assert.equal(ahora[k], REFERENCIA[nombre][k], k);
  });
}
