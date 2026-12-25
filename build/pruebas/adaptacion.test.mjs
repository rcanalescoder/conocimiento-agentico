// Pruebas del ancla de las adaptaciones del equipo (campo adaptaBase): una pieza del equipo que adapta otra dice sobre
// qué versión y huella de su base se hizo, y si la base cambia de contenido, la construcción falla hasta revisarla.
// Uso: node --test build/pruebas/adaptacion.test.mjs. Trabaja sobre copias de build/pruebas/ejemplo/; equipo/ real no se toca.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generar, huellaDe, huellaDeElemento, leerCapa, componer, huellaIndice } from '../nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const EJEMPLO = path.join(AQUI, 'ejemplo');
const ESQUEMAS = path.join(AQUI, '..', '..', 'catalog', 'schemas');
const FECHA = '2026-01-03';
const ADAPTACION = 'equipo/artifacts/prompts/EQ-P-001';
const BASE = 'catalog/artifacts/prompts/P-001';

function conCambio(cambiar) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'adaptacion-'));
  fs.cpSync(EJEMPLO, raiz, { recursive: true });
  try {
    cambiar(raiz);
    return generar(raiz, { generado: FECHA, esquemasDir: ESQUEMAS });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
}
const leeJson = (raiz, ruta) => JSON.parse(fs.readFileSync(path.join(raiz, ruta), 'utf8'));
const escribeJson = (raiz, ruta, v) => fs.writeFileSync(path.join(raiz, ruta), JSON.stringify(v, null, 2) + '\n');
const hay = (lista, patron) => lista.some((e) => patron.test(e));

/** Pone adaptaBase en la adaptación y, si se pide, apunta su aprobación en cambios.json, como haría `aprueba`. */
function anclar(raiz, ancla, { aprobar = true } = {}) {
  const ficha = leeJson(raiz, `${ADAPTACION}/ficha.json`);
  if (ancla === undefined) delete ficha.adaptaBase; else ficha.adaptaBase = ancla;
  escribeJson(raiz, `${ADAPTACION}/ficha.json`, ficha);
  if (!aprobar) return;
  const datos = fs.readFileSync(path.join(raiz, ADAPTACION, ficha.archivo || 'peticion.md'));
  const cambios = leeJson(raiz, 'equipo/cambios.json');
  cambios.push({ fecha: '2026-01-04', iteracion: 'Iteración de prueba', que: { es: 'EQ-P-001 dice sobre qué versión de P-001 se hizo' },
    elementos: ['EQ-P-001'], aprobadoPor: 'Persona de prueba', tipo: 'cambio', huellas: { 'EQ-P-001': huellaDeElemento(ficha, datos) } });
  escribeJson(raiz, 'equipo/cambios.json', cambios);
}
const anclaVigente = (raiz) => { const b = leeJson(raiz, `${BASE}/ficha.json`); return { version: b.version, huella: b.huella }; };

/** El libro publica otra versión de la base: contenido, huella y versión nuevos, y el equipo concilia equipo/base.json. */
function nuevaVersionDeLaBase(raiz) {
  const ficha = leeJson(raiz, `${BASE}/ficha.json`);
  const fichero = path.join(raiz, BASE, ficha.archivo || 'peticion.md');
  const datos = Buffer.concat([fs.readFileSync(fichero), Buffer.from('\nCorrección: comprueba también los valores límite.\n')]);
  fs.writeFileSync(fichero, datos);
  ficha.versionAnterior = { version: ficha.version, huella: ficha.huella };
  ficha.version = '1.1';
  ficha.huella = huellaDe(datos);
  escribeJson(raiz, `${BASE}/ficha.json`, ficha);
  const base = leeJson(raiz, 'equipo/base.json');
  base.base.huella = huellaIndice(componer(leerCapa(path.join(raiz, 'catalog'), 'libro'), null, { id: 'general' }));
  escribeJson(raiz, 'equipo/base.json', base);
}

test('una adaptación anclada a la versión vigente de su base pasa, y el índice del equipo lo dice', () => {
  const r = conCambio((raiz) => anclar(raiz, anclaVigente(raiz)));
  assert.deepEqual(r.errores, []);
  assert.equal(hay(r.avisos, /\[adaptacion\]/), false);
  const propia = r.salidas.equipo.indice.piezas.find((p) => p.id === 'EQ-P-001');
  const base = r.salidas.equipo.indice.piezas.find((p) => p.id === 'P-001');
  assert.deepEqual(propia.adaptaBase, { version: base.version, huella: base.huella });
  // Las demás piezas no ganan el campo: el índice general no cambia ni un byte.
  assert.equal('adaptaBase' in base, false);
  assert.equal(r.salidas.general.indice.huella, conCambio(() => {}).salidas.general.indice.huella);
});

test('falla si la base cambia de contenido después de adaptarla', () => {
  const r = conCambio((raiz) => { anclar(raiz, anclaVigente(raiz)); nuevaVersionDeLaBase(raiz); });
  // Es el único error: el equipo ya concilió base.json, y aun así no se genera nada hasta revisar la adaptación.
  assert.equal(r.salidas, null);
  assert.equal(r.errores.length, 1, r.errores.join('\n'));
  assert.match(r.errores[0], /^\[adaptacion\] pieza EQ-P-001: se hizo sobre P-001 v1\.0 \(sha256:.{12}…\) y la base es ahora la v1\.1 \(sha256:.{12}…\)\. Revisa la adaptación/);
});

test('revisada sobre la base nueva y aprobada otra vez, vuelve a pasar', () => {
  const r = conCambio((raiz) => {
    anclar(raiz, anclaVigente(raiz));
    nuevaVersionDeLaBase(raiz);
    anclar(raiz, anclaVigente(raiz));
  });
  assert.deepEqual(r.errores, []);
  assert.equal(r.salidas.equipo.indice.piezas.find((p) => p.id === 'EQ-P-001').adaptaBase.version, '1.1');
});

test('misma versión con otro contenido también falla: manda la huella', () => {
  const r = conCambio((raiz) => anclar(raiz, { ...anclaVigente(raiz), huella: 'sha256:' + '0'.repeat(64) }));
  assert.ok(hay(r.errores, /^\[adaptacion\] pieza EQ-P-001: se hizo sobre P-001 v1\.0 \(sha256:0{12}…\) y la base es ahora la v1\.0/), r.errores.join('\n'));
});

test('cambiar solo la ficha de la base no obliga a revisar la adaptación', () => {
  const r = conCambio((raiz) => {
    anclar(raiz, anclaVigente(raiz));
    const ficha = leeJson(raiz, `${BASE}/ficha.json`);
    ficha.titulo = { ...ficha.titulo, es: 'Otro título para la misma pieza' };
    escribeJson(raiz, `${BASE}/ficha.json`, ficha);
    const base = leeJson(raiz, 'equipo/base.json');
    base.base.huella = huellaIndice(componer(leerCapa(path.join(raiz, 'catalog'), 'libro'), null, { id: 'general' }));
    escribeJson(raiz, 'equipo/base.json', base);
  });
  assert.deepEqual(r.errores, []);
});

test('poner el ancla es un cambio de la ficha: sin otra aprobación no entra', () => {
  const r = conCambio((raiz) => anclar(raiz, anclaVigente(raiz), { aprobar: false }));
  assert.ok(hay(r.errores, /^\[aprobacion\] pieza EQ-P-001: ha cambiado desde que/), r.errores.join('\n'));
});

test('una adaptación que ya estaba aprobada sin ancla solo da aviso', () => {
  const r = conCambio(() => {});
  assert.deepEqual(r.errores, []);
  assert.ok(hay(r.avisos, /^\[adaptacion\] pieza EQ-P-001: adapta P-001 y no dice sobre qué versión/));
});

test('un ancla sin «adapta» o mal formada no pasa', () => {
  const sinAdapta = conCambio((raiz) => {
    const ficha = leeJson(raiz, `${ADAPTACION}/ficha.json`);
    ficha.adapta = null;
    escribeJson(raiz, `${ADAPTACION}/ficha.json`, ficha);
    anclar(raiz, anclaVigente(raiz));
  });
  assert.ok(hay(sinAdapta.errores, /^\[adaptacion\] pieza EQ-P-001: lleva «adaptaBase» y no adapta ninguna pieza/), sinAdapta.errores.join('\n'));
  const sinHuella = conCambio((raiz) => anclar(raiz, { version: '1.0' }));
  assert.ok(hay(sinHuella.errores, /^\[esquema\] equipo\/artifacts\/prompts\/EQ-P-001\/ficha\.json/), sinHuella.errores.join('\n'));
  const huellaRara = conCambio((raiz) => anclar(raiz, { version: '1.0', huella: 'md5:abc' }));
  assert.ok(hay(huellaRara.errores, /^\[esquema\] equipo\/artifacts\/prompts\/EQ-P-001\/ficha\.json/), huellaRara.errores.join('\n'));
});
