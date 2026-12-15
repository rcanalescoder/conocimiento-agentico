// Pruebas del generador. Uso: node --test build/pruebas/
// Los datos de prueba viven en build/pruebas/ejemplo/; el equipo/ real nunca se toca.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { aprobadosEnElEquipo, fichaAdr, decision, excepcion } from './adr-ayuda.mjs';
import { generar, huellaIndice, huellaDe, huellaDeElemento, validarContraEsquema, crc32 } from '../nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const EJEMPLO = path.join(AQUI, 'ejemplo');
const ESQUEMAS = path.join(AQUI, '..', '..', 'catalog', 'schemas');
const FECHA = '2026-01-03';

/** Copia el ejemplo a una carpeta temporal, le aplica `cambiar(raiz)` y ejecuta el generador. */
function conCambio(cambiar = () => {}) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'catalogo-prueba-'));
  fs.cpSync(EJEMPLO, raiz, { recursive: true });
  try {
    cambiar(raiz);
    return generar(raiz, { generado: FECHA, esquemasDir: ESQUEMAS });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
}
const tocarFicha = (raiz, ruta, fn) => {
  const f = path.join(raiz, ruta);
  const ficha = JSON.parse(fs.readFileSync(f, 'utf8'));
  fn(ficha);
  fs.writeFileSync(f, JSON.stringify(ficha, null, 2) + '\n');
};
const hay = (errores, patron) => errores.some((e) => patron.test(e));

test('el catálogo de ejemplo pasa y da las cifras esperadas', () => {
  const r = conCambio();
  assert.deepEqual(r.errores, []);
  const c = r.salidas.general.indice.cifras;
  assert.deepEqual(c, { dimensiones: 2, capacidades: 3, conPieza: 2, conPiezaPropuesta: 0, sinPieza: 1, peticiones: 2, skills: 1, hooks: 1, adr: 0, enElArranque: 1, propias: 0 });
  assert.ok(r.avisos.some((a) => a.startsWith('[hueco]')), 'avisa de los huecos sin fallar');
  assert.ok(r.avisos.some((a) => a.startsWith('[pendiente]')));
  const i = r.salidas.general.indice;
  assert.equal(i.arranque.pieza, 'P-000');
  assert.equal(i.piezas[0].id, 'P-000', 'las piezas van por tipo y luego por identificador');
  assert.deepEqual(i.piezas.find((p) => p.id === 'P-001').relacionesInversas, [{ tipo: 'ampliada-por', pieza: 'P-002' }]);
  assert.equal(i.huella, huellaIndice(i));
  assert.deepEqual(i.capacidades.find((c) => c.id === 'CAP-0001').piezas, ['P-001', 'S-ejemplo'], 'la petición de arranque no cuenta como pieza de la capacidad');
});

test('falla, y no genera nada, si una pieza no tiene capacidad', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'catalog/artifacts/prompts/P-001/ficha.json', (f) => { f.capacidades = []; }));
  assert.ok(hay(r.errores, /\[sin-capacidad\] pieza P-001/));
  assert.equal(r.salidas, null);
});

test('falla si una pieza apunta a una capacidad que no existe', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'catalog/artifacts/prompts/P-001/ficha.json', (f) => { f.capacidades = ['CAP-9999']; }));
  assert.ok(hay(r.errores, /\[sin-capacidad\] pieza P-001: apunta a la capacidad inexistente CAP-9999/));
  assert.equal(r.salidas, null);
});

test('falla si dos elementos comparten identificador', () => {
  const r = conCambio((raiz) => fs.copyFileSync(path.join(raiz, 'catalog/capabilities/CAP-0002.json'), path.join(raiz, 'catalog/capabilities/CAP-0004.json')));
  assert.ok(hay(r.errores, /\[duplicado\] capacidad CAP-0002/));
  assert.equal(r.salidas, null);
});

test('falla si dos piezas comparten identificador', () => {
  const r = conCambio((raiz) => fs.cpSync(path.join(raiz, 'catalog/artifacts/prompts/P-001'), path.join(raiz, 'catalog/artifacts/prompts/P-001-copia'), { recursive: true }));
  assert.ok(hay(r.errores, /\[duplicado\] pieza P-001/));
  assert.equal(r.salidas, null);
});

test('falla si la huella de una ficha no coincide con su contenido', () => {
  const r = conCambio((raiz) => {
    const f = path.join(raiz, 'catalog/artifacts/prompts/P-001/peticion.md');
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('Escribe', 'Escribo'));
  });
  assert.ok(hay(r.errores, /\[huella\] pieza P-001/));
  assert.equal(r.salidas, null);
});

test('falla si una relación apunta a algo que no existe', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'catalog/artifacts/prompts/P-002/ficha.json', (f) => { f.relaciones = [{ tipo: 'amplia', pieza: 'P-999' }]; }));
  assert.ok(hay(r.errores, /\[relacion\] pieza P-002: amplia la pieza inexistente P-999/));
  assert.equal(r.salidas, null);
});

test('falla si falta un campo obligatorio del esquema', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'catalog/artifacts/prompts/P-001/ficha.json', (f) => { delete f.version; }));
  assert.ok(hay(r.errores, /\[esquema\].*falta el campo obligatorio «version»/));
  assert.equal(r.salidas, null);
  const r2 = conCambio((raiz) => tocarFicha(raiz, 'catalog/capabilities/CAP-0001.json', (f) => { delete f.dimension; }));
  assert.ok(hay(r2.errores, /\[esquema\].*falta el campo obligatorio «dimension»/));
});

test('falla si el equipo parte de otra versión del general', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'equipo/base.json', (f) => { f.base.version = '0.9.0'; }));
  assert.ok(hay(r.errores, /\[base\]/));
});

test('dos capas: la pieza del equipo aparece en el catálogo del equipo con origen «equipo» y no en el general', () => {
  const r = conCambio();
  assert.deepEqual(r.errores, []);
  const { general, equipo } = r.salidas;
  assert.equal(general.indice.piezas.some((p) => p.id === 'EQ-P-001'), false);
  assert.equal(general.indice.capacidades.some((c) => c.id === 'EQ-CAP-001'), false);
  assert.equal(general.indice.cambios, undefined);
  const propia = equipo.indice.piezas.find((p) => p.id === 'EQ-P-001');
  assert.equal(propia.origen, 'equipo');
  assert.equal(propia.adapta, 'P-001');
  assert.deepEqual(propia.relaciones, [{ tipo: 'adapta', pieza: 'P-001' }]);
  assert.equal(equipo.indice.capacidades.find((c) => c.id === 'EQ-CAP-001').origen, 'equipo');
  // La adaptación no borra la original, que conserva su origen
  const original = equipo.indice.piezas.find((p) => p.id === 'P-001');
  assert.equal(original.origen, 'libro');
  assert.ok(original.relacionesInversas.some((r) => r.tipo === 'adaptada-por' && r.pieza === 'EQ-P-001'));
  // Una pieza local también cuelga de una capacidad
  assert.ok(equipo.indice.capacidades.find((c) => c.id === 'EQ-CAP-001').piezas.includes('EQ-P-001'));
  assert.ok(equipo.indice.dimensiones.find((d) => d.id === 'beta').capacidades.includes('EQ-CAP-001'));
  assert.equal(equipo.indice.cifras.propias, 2);
  assert.equal(equipo.indice.cifras.peticiones, 3);
  assert.equal(equipo.indice.base.huella, general.indice.huella);
  assert.equal(equipo.indice.cambios.length, 1);
  // El zip del equipo lleva la pieza propia; el del general, no
  assert.ok(Buffer.from(equipo.ficheros['catalogo.zip']).includes(Buffer.from('artifacts/prompts/EQ-P-001/peticion.md')));
  assert.equal(Buffer.from(general.ficheros['catalogo.zip']).includes(Buffer.from('EQ-P-001')), false);
});

// ---------- Control de aprobación ----------
const FICHA_PROPIA = 'equipo/artifacts/prompts/EQ-P-001/ficha.json';

test('una pieza del equipo en estado «propuesta» no se publica: no se genera nada', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, FICHA_PROPIA, (f) => { f.estado = 'propuesta'; }));
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-P-001: está en equipo\/ con estado «propuesta»/));
  assert.equal(r.salidas, null);
});

test('una pieza del equipo sin entrada en cambios.json no se publica', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'equipo/cambios.json', (c) => { c[0].elementos = ['EQ-CAP-001']; delete c[0].huellas['EQ-P-001']; }));
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-P-001: no tiene entrada en equipo\/cambios\.json/));
  assert.equal(r.salidas, null);
});

test('cambiar el contenido de una pieza aprobada invalida la aprobación', () => {
  const r = conCambio((raiz) => {
    const texto = 'Contenido cambiado después de aprobarlo.\n';
    fs.writeFileSync(path.join(raiz, 'equipo/artifacts/prompts/EQ-P-001/peticion.md'), texto);
    tocarFicha(raiz, FICHA_PROPIA, (f) => { f.huella = huellaDe(Buffer.from(texto)); }); // la huella de contenido está bien puesta
  });
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-P-001: ha cambiado desde que Persona de prueba lo aprobó/));
  assert.equal(r.salidas, null);
});

test('cambiar la ficha de una pieza aprobada (por ejemplo, lo que dice cubrir) también la invalida', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, FICHA_PROPIA, (f) => { f.capacidades = ['CAP-0001', 'CAP-0002', 'EQ-CAP-001']; }));
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-P-001: ha cambiado desde que/));
});

test('cambiar una capacidad propia aprobada también la invalida', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'equipo/capabilities/EQ-CAP-001.json', (f) => { f.nombre.es = 'Otra cosa'; }));
  assert.ok(hay(r.errores, /\[aprobacion\] capacidad EQ-CAP-001: ha cambiado desde que/));
});

test('no vale que apruebe alguien que no está en la lista de aprobadores', () => {
  const r = conCambio((raiz) => {
    tocarFicha(raiz, 'equipo/cambios.json', (c) => { c[0].aprobadoPor = 'Un agente cualquiera'; });
    tocarFicha(raiz, FICHA_PROPIA, (f) => { f.procedencia.aprobadoPor = 'Un agente cualquiera'; });
  });
  assert.ok(hay(r.errores, /\[aprobacion\] cambio del 2026-01-02: «Un agente cualquiera» no está entre quienes pueden aprobar/));
  assert.equal(r.salidas, null);
});

test('la ficha y el cambio tienen que nombrar al mismo aprobador', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, FICHA_PROPIA, (f) => { f.procedencia.aprobadoPor = 'Otra persona'; }));
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-P-001: su ficha dice que la aprobó «Otra persona»/));
});

test('la huella de aprobación no depende del estado ni de quién aprueba, y sí de todo lo demás', () => {
  const ficha = JSON.parse(fs.readFileSync(path.join(EJEMPLO, FICHA_PROPIA), 'utf8'));
  const datos = fs.readFileSync(path.join(EJEMPLO, 'equipo/artifacts/prompts/EQ-P-001/peticion.md'));
  const h = huellaDeElemento(ficha, datos);
  const propuesta = structuredClone(ficha); propuesta.estado = 'propuesta'; delete propuesta.procedencia.aprobadoPor;
  assert.equal(huellaDeElemento(propuesta, datos), h, 'lo que se propone y lo que se incorpora tienen la misma huella');
  const otra = structuredClone(ficha); otra.titulo.es = 'Otro título';
  assert.notEqual(huellaDeElemento(otra, datos), h);
  assert.notEqual(huellaDeElemento(ficha, Buffer.from('otro contenido')), h);
});

test('una propuesta en admin/propuestas/ no aparece en ningún catálogo, ni en el zip', () => {
  const r = conCambio((raiz) => {
    const d = path.join(raiz, 'admin/propuestas/PR-0001/equipo/artifacts/prompts/EQ-P-777');
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'peticion.md'), 'Propuesta que nadie ha aprobado.\n');
    fs.writeFileSync(path.join(d, 'ficha.json'), JSON.stringify({ id: 'EQ-P-777', estado: 'propuesta' }));
  });
  assert.deepEqual(r.errores, []);
  for (const capa of ['general', 'equipo']) {
    assert.equal(JSON.stringify(r.salidas[capa].indice).includes('EQ-P-777'), false);
    assert.equal(Buffer.from(r.salidas[capa].ficheros['catalogo.zip']).includes(Buffer.from('EQ-P-777')), false);
    assert.equal(Buffer.from(r.salidas[capa].ficheros['catalogo.zip']).includes(Buffer.from('nadie ha aprobado')), false);
  }
});

test('una retirada apuntada en los cambios exige que el elemento ya no esté', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'equipo/cambios.json', (c) => {
    c.push({ fecha: '2026-01-05', iteracion: 'Iteración de prueba', que: { es: 'Se retira' }, elementos: ['EQ-P-001'], aprobadoPor: 'Persona de prueba', tipo: 'retirada' });
  }));
  assert.ok(hay(r.errores, /\[referencia\] cambio del 2026-01-05: dice que EQ-P-001 se retiró y sigue en equipo\//));
});

test('el equipo fija la huella del general: mismo número de versión con otro contenido no pasa', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'catalog/capabilities/CAP-0003.json', (f) => { f.nombre.es = 'Nombre cambiado sin subir la versión'; }));
  assert.ok(hay(r.errores, /\[base\] el equipo parte del general 1\.0\.0 con huella/));
  assert.equal(r.salidas, null);
});

test('una versión sellada no se reutiliza con otro contenido', () => {
  const sella = (raiz, r0) => {
    fs.mkdirSync(path.join(raiz, 'admin'), { recursive: true });
    fs.writeFileSync(path.join(raiz, 'admin/ediciones.json'), JSON.stringify({
      general: { [r0.salidas.general.indice.version]: { huella: r0.salidas.general.indice.huella, sellada: '2026-01-03' } },
      equipo: { [r0.salidas.equipo.indice.version]: { huella: r0.salidas.equipo.indice.huella, sellada: '2026-01-03' } }
    }));
  };
  const r0 = conCambio();
  assert.deepEqual(r0.sinSellar, ['general', 'equipo'], 'sin libro de ediciones, todo está sin sellar');
  const igual = conCambio((raiz) => sella(raiz, r0));
  assert.deepEqual(igual.errores, []);
  assert.deepEqual(igual.sinSellar, []);
  const cambiada = conCambio((raiz) => { sella(raiz, r0); tocarFicha(raiz, 'equipo/base.json', (f) => { f.equipo.nombre.es = 'Otro nombre'; }); });
  assert.ok(hay(cambiada.errores, /\[edicion\] el catálogo «equipo» 0\.1\.0 se selló el 2026-01-03/));
  assert.equal(cambiada.salidas, null);
  const subida = conCambio((raiz) => { sella(raiz, r0); tocarFicha(raiz, 'equipo/base.json', (f) => { f.equipo.nombre.es = 'Otro nombre'; f.equipo.version = '0.2.0'; }); });
  assert.deepEqual(subida.errores, []);
  assert.deepEqual(subida.sinSellar, ['equipo']);
});

test('una pieza del equipo sin capacidad también falla', () => {
  const r = conCambio((raiz) => tocarFicha(raiz, 'equipo/artifacts/prompts/EQ-P-001/ficha.json', (f) => { f.capacidades = []; }));
  assert.ok(hay(r.errores, /\[sin-capacidad\] pieza EQ-P-001/));
});

test('sin capa del equipo solo sale el general', () => {
  const r = conCambio((raiz) => fs.rmSync(path.join(raiz, 'equipo'), { recursive: true }));
  assert.deepEqual(r.errores, []);
  assert.deepEqual(Object.keys(r.salidas), ['general']);
});

test('el zip es determinista y válido', () => {
  const a = conCambio().salidas.general.ficheros;
  const b = conCambio().salidas.general.ficheros;
  assert.equal(huellaDe(a['catalogo.zip']), huellaDe(b['catalogo.zip']));
  assert.equal(huellaDe(a['huellas.json']), huellaDe(b['huellas.json']));
  const huellas = JSON.parse(a['huellas.json']);
  // En huellas.json la huella va sin prefijo, tal como la imprime `shasum -a 256`.
  assert.equal('sha256:' + huellas['catalogo.zip'].sha256, huellaDe(a['catalogo.zip']));
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'zip-prueba-'));
  try {
    const zip = path.join(carpeta, 'catalogo.zip');
    fs.writeFileSync(zip, a['catalogo.zip']);
    const t = spawnSync('unzip', ['-t', zip], { encoding: 'utf8' });
    if (t.error) return; // sin unzip en la máquina: se omite esta comprobación
    assert.equal(t.status, 0, t.stdout + t.stderr);
    assert.match(t.stdout, /No errors detected/);
  } finally { fs.rmSync(carpeta, { recursive: true, force: true }); }
});

test('crc32 y el validador de esquemas', () => {
  assert.equal(crc32(Buffer.from('123456789')), 0xcbf43926);
  const esquema = { type: 'object', required: ['a'], properties: { a: { type: 'string', minLength: 1 }, b: { type: ['integer', 'null'] } } };
  assert.deepEqual(validarContraEsquema({ a: 'x', b: null }, esquema), []);
  assert.equal(validarContraEsquema({ b: 1 }, esquema).length, 1);
  assert.equal(validarContraEsquema({ a: '', b: 'no' }, esquema).length, 2);
});

// ---------- El candado de los ADR ----------
const EMPRESA = 'equipo/artifacts/adrs/EQ-ADR-001/ficha.json';
/** Monta ADR aprobados en el equipo del ejemplo y genera. `cambiar(raiz)` se aplica después, para estropear algo. */
const conAdr = (fichas, { aprobadoPor, cambiar } = {}) => conCambio((raiz) => { aprobadosEnElEquipo(raiz, fichas, aprobadoPor); if (cambiar) cambiar(raiz); });
const empresa = (id = 'EQ-ADR-001', d = decision()) => fichaAdr(id, 'empresa', d);
const proyecto = (id = 'EQ-ADR-002', d = decision()) => fichaAdr(id, 'proyecto', d);

test('candado: un ADR de empresa vigente y otro de proyecto sustituido por él se generan, y el índice lleva ámbito y decisión', () => {
  const r = conAdr([empresa(), proyecto('EQ-ADR-002', decision({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-001' }))]);
  assert.deepEqual(r.errores, []);
  const eq = r.salidas.equipo.indice;
  assert.equal(eq.cifras.adr, 2);
  const e = eq.piezas.find((p) => p.id === 'EQ-ADR-001'), p = eq.piezas.find((x) => x.id === 'EQ-ADR-002');
  assert.deepEqual([e.tipo, e.ambito, e.decision.estado], ['adr', 'empresa', 'vigente']);
  assert.deepEqual([p.ambito, p.decision], ['proyecto', { estado: 'sustituida', sustituidaPor: 'EQ-ADR-001', excepcionDe: null, excepcion: null }]);
  // Las piezas que no son ADR no ganan ningún campo: los catálogos ya sellados no cambian
  for (const x of eq.piezas.filter((q) => q.tipo !== 'adr')) assert.equal('ambito' in x || 'decision' in x, false, x.id);
  assert.equal(JSON.stringify(r.salidas.general.indice).includes('"ambito"'), false);
});

test('candado: el esquema pide ámbito y decisión a todo ADR, y los valida', () => {
  let r = conAdr([empresa()], { cambiar: (raiz) => tocarFicha(raiz, EMPRESA, (f) => { delete f.ambito; }) });
  assert.ok(hay(r.errores, /\[esquema\].*falta el campo obligatorio «ambito»/));
  r = conAdr([empresa()], { cambiar: (raiz) => tocarFicha(raiz, EMPRESA, (f) => { delete f.decision; }) });
  assert.ok(hay(r.errores, /\[esquema\].*falta el campo obligatorio «decision»/));
  r = conAdr([empresa()], { cambiar: (raiz) => tocarFicha(raiz, EMPRESA, (f) => { f.ambito = 'planeta'; f.decision.estado = 'quizá'; }) });
  assert.ok(hay(r.errores, /\[esquema\].*ambito: debe ser uno de/) && hay(r.errores, /\[esquema\].*decision\.estado: debe ser uno de/));
  r = conAdr([empresa()], { cambiar: (raiz) => tocarFicha(raiz, EMPRESA, (f) => { delete f.decision.excepcion; }) });
  assert.ok(hay(r.errores, /\[esquema\].*falta el campo obligatorio «excepcion»/));
  assert.equal(r.salidas, null);
});

test('candado: «sustituidaPor» tiene que apuntar a un ADR que existe', () => {
  const mal = conAdr([proyecto('EQ-ADR-002', decision({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-009' }))]);
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-002: «sustituidaPor» apunta a EQ-ADR-009, que no existe/));
  assert.equal(mal.salidas, null);
  // Apuntar a algo que existe, pero no es un ADR, tampoco vale
  const noAdr = conAdr([proyecto('EQ-ADR-002', decision({ estado: 'sustituida', sustituidaPor: 'EQ-P-001' }))]);
  assert.ok(hay(noAdr.errores, /\[esquema\].*sustituidaPor/) || hay(noAdr.errores, /\[candado\].*sustituidaPor/));
});

test('candado: «excepcionDe» tiene que apuntar a un ADR que existe', () => {
  const mal = conAdr([proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-009', excepcion: excepcion() }))]);
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-002: «excepcionDe» apunta a EQ-ADR-009, que no existe/));
  const bien = conAdr([empresa(), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: excepcion() }))]);
  assert.deepEqual(bien.errores, []);
  assert.equal(bien.salidas.equipo.indice.piezas.find((p) => p.id === 'EQ-ADR-002').decision.excepcion.caduca, '2027-06-30');
});

test('candado: un ADR de empresa solo lo sustituye otro de empresa', () => {
  const bien = conAdr([empresa('EQ-ADR-001', decision({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-002' })), empresa('EQ-ADR-002')]);
  assert.deepEqual(bien.errores, []);
  const mal = conAdr([empresa('EQ-ADR-001', decision({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-002' })), proyecto('EQ-ADR-002')]);
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-001: es de ámbito empresa y solo puede quedar sustituido por otro ADR de empresa, y EQ-ADR-002 es de ámbito «proyecto»/));
  assert.equal(mal.salidas, null);
});

test('candado: «excepcionDe» solo apunta a un ADR de empresa', () => {
  const mal = conAdr([proyecto('EQ-ADR-001'), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: excepcion() }))]);
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-002: «excepcionDe» apunta a EQ-ADR-001, de ámbito «proyecto»/));
  assert.equal(mal.salidas, null);
});

test('candado: solo un ADR de proyecto puede declarar una excepción', () => {
  const mal = conAdr([empresa('EQ-ADR-001'), empresa('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: excepcion() }))]);
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-002: declara «excepcionDe» y es de ámbito «empresa»/));
  assert.equal(mal.salidas, null);
});

test('candado: una excepción lleva motivo y fecha de caducidad válida, y sin «excepcionDe» no hay excepción', () => {
  const sin = conAdr([empresa(), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001' }))]);
  assert.ok(hay(sin.errores, /\[candado\] ADR EQ-ADR-002: es excepción de EQ-ADR-001 y le falta «excepcion»/));
  const fecha = conAdr([empresa(), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: excepcion('2027-02-30') }))]);
  assert.ok(hay(fecha.errores, /\[candado\] ADR EQ-ADR-002: «excepcion\.caduca» tiene que ser una fecha AAAA-MM-DD válida/));
  const huerfana = conAdr([proyecto('EQ-ADR-002', decision({ excepcion: excepcion() }))]);
  assert.ok(hay(huerfana.errores, /\[candado\] ADR EQ-ADR-002: lleva «excepcion» sin «excepcionDe»/));
  const sinMotivo = conAdr([empresa(), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: { caduca: '2027-06-30' } }))]);
  assert.ok(hay(sinMotivo.errores, /\[esquema\].*decision\.excepcion: el valor no cumple ninguna de las formas admitidas/));
});

test('candado: lo de empresa y las excepciones los aprueba alguien de «aprobadoresEmpresa» (y, si falta, de «aprobadores»)', () => {
  // Sin la lista nueva vale «aprobadores»: es el caso de los demás tests
  assert.deepEqual(conAdr([empresa()]).errores, []);
  const con = (lista) => (raiz) => tocarFicha(raiz, 'equipo/base.json', (b) => { b.equipo.aprobadoresEmpresa = lista; });
  // Con la lista, quien no está en ella no puede aprobar un ADR de empresa aunque esté en «aprobadores»
  const mal = conAdr([empresa()], { cambiar: con(['Otra persona']) });
  assert.ok(hay(mal.errores, /\[candado\] ADR EQ-ADR-001: es de ámbito empresa y lo aprobó «Persona de prueba».*aprobadoresEmpresa/));
  assert.equal(mal.salidas, null);
  assert.deepEqual(conAdr([empresa()], { cambiar: con(['Persona de prueba']) }).errores, []);
  // También la excepción de un ADR de proyecto
  const excep = () => [empresa('EQ-ADR-001'), proyecto('EQ-ADR-002', decision({ excepcionDe: 'EQ-ADR-001', excepcion: excepcion() }))];
  const malExcepcion = conAdr(excep(), { cambiar: con(['Otra persona']) });
  assert.ok(hay(malExcepcion.errores, /\[candado\] ADR EQ-ADR-002: es excepción de EQ-ADR-001 y lo aprobó «Persona de prueba»/));
  // Un ADR de proyecto corriente no necesita a la gente de empresa
  assert.deepEqual(conAdr([proyecto()], { cambiar: con(['Otra persona']) }).errores, []);
});

test('candado: la entrada que manda es la última que nombra al ADR', () => {
  // Un ADR de empresa aprobado por quien sí puede, y vuelto a aprobar después por alguien que no está en la lista de empresa
  const f = empresa();
  const r = conAdr([f], { cambiar: (raiz) => {
    tocarFicha(raiz, 'equipo/base.json', (b) => { b.equipo.aprobadores.push('Otra persona'); b.equipo.aprobadoresEmpresa = ['Persona de prueba']; });
    tocarFicha(raiz, 'equipo/cambios.json', (c) => { c.push({ ...c.at(-1), fecha: '2026-01-06', tipo: 'cambio', aprobadoPor: 'Otra persona' }); });
    tocarFicha(raiz, EMPRESA, (x) => { x.procedencia.aprobadoPor = 'Otra persona'; });
  } });
  assert.ok(hay(r.errores, /\[candado\] ADR EQ-ADR-001: es de ámbito empresa y lo aprobó «Otra persona» \(cambio del 2026-01-06\)/));
});

test('candado: un ADR vigente no declara «sustituidaPor», y uno sustituido tiene que decir por cuál', () => {
  const vigente = conAdr([empresa('EQ-ADR-001'), proyecto('EQ-ADR-002', decision({ estado: 'vigente', sustituidaPor: 'EQ-ADR-001' }))]);
  assert.ok(hay(vigente.errores, /\[candado\] ADR EQ-ADR-002: está «vigente» y declara «sustituidaPor» \(EQ-ADR-001\)/));
  assert.equal(vigente.salidas, null);
  const vigenteEmpresa = conAdr([empresa('EQ-ADR-001'), empresa('EQ-ADR-002', decision({ sustituidaPor: 'EQ-ADR-001' }))]);
  assert.ok(hay(vigenteEmpresa.errores, /\[candado\] ADR EQ-ADR-002: está «vigente» y declara «sustituidaPor»/));
  const huerfano = conAdr([proyecto('EQ-ADR-002', decision({ estado: 'sustituida' }))]);
  assert.ok(hay(huerfano.errores, /\[candado\] ADR EQ-ADR-002: está «sustituida» y no dice por cuál/));
});

test('candado: dos ADR no pueden sustituirse en círculo (ni uno a sí mismo)', () => {
  const sust = (por) => decision({ estado: 'sustituida', sustituidaPor: por });
  const dos = conAdr([proyecto('EQ-ADR-001', sust('EQ-ADR-002')), proyecto('EQ-ADR-002', sust('EQ-ADR-001'))]);
  assert.equal(dos.errores.filter((e) => /se sustituyen en círculo/.test(e)).length, 1, 'el círculo se cuenta una vez');
  assert.ok(hay(dos.errores, /\[candado\] ADR EQ-ADR-001 → EQ-ADR-002 → EQ-ADR-001: se sustituyen en círculo/));
  assert.equal(dos.salidas, null);
  const tres = conAdr([proyecto('EQ-ADR-001', sust('EQ-ADR-002')), proyecto('EQ-ADR-002', sust('EQ-ADR-003')), proyecto('EQ-ADR-003', sust('EQ-ADR-001'))]);
  assert.ok(hay(tres.errores, /se sustituyen en círculo/));
  const consigo = conAdr([proyecto('EQ-ADR-001', sust('EQ-ADR-001'))]);
  assert.ok(hay(consigo.errores, /\[candado\] ADR EQ-ADR-001: se sustituye a sí mismo/));
  // Una cadena sin círculo es válida: 001 la sustituye 002, que la sustituye 003 (de empresa)
  const cadena = conAdr([proyecto('EQ-ADR-001', sust('EQ-ADR-002')), proyecto('EQ-ADR-002', sust('EQ-ADR-003')), empresa('EQ-ADR-003')]);
  assert.deepEqual(cadena.errores, []);
});

test('candado: cambiar el ámbito o la decisión de un ADR aprobado invalida la aprobación', () => {
  const r = conAdr([proyecto()], { cambiar: (raiz) => tocarFicha(raiz, 'equipo/artifacts/adrs/EQ-ADR-002/ficha.json', (f) => { f.ambito = 'empresa'; }) });
  assert.ok(hay(r.errores, /\[aprobacion\] pieza EQ-ADR-002: ha cambiado desde que/));
});
