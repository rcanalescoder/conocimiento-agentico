// Pruebas del control de aprobación, de punta a punta, sobre una copia del catálogo de ejemplo.
// Uso: node --test admin/pruebas/   ·   El proyecto real no se toca: todo ocurre en una carpeta temporal.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { generar, huellaDe, huellaIndice, componer, leerCapa } from '../../build/nucleo.mjs';
import { fichaAdr, decision, escribeAdr } from '../../build/pruebas/adr-ayuda.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.dirname(path.dirname(AQUI));
const CLI = path.join(RAIZ, 'admin', 'propuestas.mjs');
const APROBADORA = 'Persona de prueba';

/** Proyecto de ejemplo en una carpeta temporal, con una propuesta PR-0001 que trae la pieza EQ-P-002 para el hueco CAP-0003. */
function proyecto() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'aprobacion-'));
  fs.cpSync(path.join(RAIZ, 'build', 'pruebas', 'ejemplo'), raiz, { recursive: true });
  fs.cpSync(path.join(RAIZ, 'catalog', 'schemas'), path.join(raiz, 'catalog', 'schemas'), { recursive: true });
  const d = path.join(raiz, 'admin', 'propuestas', 'PR-0001', 'equipo', 'artifacts', 'prompts', 'EQ-P-002');
  fs.mkdirSync(d, { recursive: true });
  const contenido = 'Texto de la pieza propuesta, tal como lo leerá quien apruebe.\n';
  fs.writeFileSync(path.join(d, 'peticion.md'), contenido);
  fs.writeFileSync(path.join(d, 'ficha.json'), JSON.stringify({
    id: 'EQ-P-002', alias: [], tipo: 'peticion', papel: null, titulo: { es: 'Pieza propuesta' }, descripcion: { es: 'Para la prueba.' }, grupo: null,
    version: '1.0', huella: huellaDe(Buffer.from(contenido)), archivo: 'peticion.md', versionAnterior: null, capacidades: ['CAP-0003'], capacidadesPropuestas: [],
    aplicabilidad: { es: 'Sin restricciones conocidas' }, relaciones: [], procedencia: { fuente: 'equipo', iteracion: 'Iteración de prueba' }, estado: 'propuesta'
  }, null, 2) + '\n');
  fs.writeFileSync(path.join(raiz, 'admin', 'propuestas', 'PR-0001', 'propuesta.json'), JSON.stringify({
    id: 'PR-0001', fecha: '2026-01-04', estado: 'pendiente', proponente: 'Un agente', iteracion: 'Iteración de prueba', sesion: 'registro/de/prueba',
    que: { es: 'Una pieza para el hueco CAP-0003' }, motivo: { es: 'Porque hacía falta en la iteración.' }, evidencia: [], sustituye: false, decision: null
  }, null, 2) + '\n');
  // Las dos ediciones del ejemplo ya están publicadas: quedan selladas, como en el proyecto real.
  const r = generar(raiz);
  assert.deepEqual(r.errores, []);
  fs.writeFileSync(path.join(raiz, 'admin', 'ediciones.json'), JSON.stringify({
    general: { [r.salidas.general.indice.version]: { huella: r.salidas.general.indice.huella, sellada: '2026-01-03' } },
    equipo: { [r.salidas.equipo.indice.version]: { huella: r.salidas.equipo.indice.huella, sellada: '2026-01-03' } }
  }, null, 2));
  return { raiz, antes: r, pieza: path.join(d, 'peticion.md'), ficha: path.join(d, 'ficha.json') };
}
const cli = (raiz, ...a) => { const r = spawnSync('node', [CLI, ...a, '--raiz', raiz], { encoding: 'utf8' }); return { codigo: r.status, texto: r.stdout + r.stderr }; };
const revisionDe = (raiz, id = 'PR-0001') => new RegExp(id + ' · .*revisión ([0-9a-f]{12})').exec(cli(raiz, 'lista').texto)[1];
const limpia = (raiz) => fs.rmSync(raiz, { recursive: true, force: true });
const estadoDelEquipo = (raiz) => JSON.stringify(fs.readdirSync(path.join(raiz, 'equipo'), { recursive: true }).sort().map((f) => {
  const p = path.join(raiz, 'equipo', f); return fs.statSync(p).isFile() ? [f, huellaDe(fs.readFileSync(p))] : [f];
}));

test('una propuesta pendiente no aparece en ningún catálogo generado', () => {
  const { raiz, antes } = proyecto();
  try {
    const r = generar(raiz);
    assert.deepEqual(r.errores, []);
    assert.equal(r.salidas.equipo.indice.huella, antes.salidas.equipo.indice.huella);
    for (const capa of ['general', 'equipo']) {
      assert.equal(JSON.stringify(r.salidas[capa].indice).includes('EQ-P-002'), false);
      assert.equal(Buffer.from(r.salidas[capa].ficheros['catalogo.zip']).includes(Buffer.from('tal como lo leerá')), false);
    }
  } finally { limpia(raiz); }
});

test('revisa enseña qué cambiaría y deja la revisión que hay que citar, sin tocar equipo/', () => {
  const { raiz } = proyecto();
  try {
    const equipoAntes = estadoDelEquipo(raiz);
    const r = cli(raiz, 'revisa', 'PR-0001');
    assert.equal(r.codigo, 0, r.texto);
    assert.match(r.texto, /Huecos que deja de haber: CAP-0003/);
    assert.match(r.texto, /El catálogo del libro no cambia: misma huella/);
    assert.match(r.texto, new RegExp('--revision ' + revisionDe(raiz)));
    assert.ok(fs.existsSync(path.join(raiz, 'admin/propuestas/PR-0001/REVISION.md')));
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
  } finally { limpia(raiz); }
});

test('no aprueba quien no está en la lista, ni con otra revisión, ni sin versión nueva; y no deja nada a medias', () => {
  const { raiz } = proyecto();
  try {
    const equipoAntes = estadoDelEquipo(raiz);
    const rev = revisionDe(raiz);
    let r = cli(raiz, 'aprueba', 'PR-0001', '--por', 'Un agente', '--revision', rev, '--version', '0.2.0');
    assert.equal(r.codigo, 1); assert.match(r.texto, /no está entre quienes pueden aprobar/);
    r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', '000000000000', '--version', '0.2.0');
    assert.equal(r.codigo, 1); assert.match(r.texto, /La revisión no coincide/);
    r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', rev.slice(0, 6), '--version', '0.2.0');
    assert.equal(r.codigo, 1, 'seis caracteres no bastan');
    r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', rev, '--version', '0.1.0');
    assert.equal(r.codigo, 1); assert.match(r.texto, /Hace falta una versión nueva/);
    r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', rev);
    assert.equal(r.codigo, 1);
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
    assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json'), 'utf8')).estado, 'pendiente');
  } finally { limpia(raiz); }
});

test('si la propuesta cambia después de leerla, la revisión leída ya no sirve', () => {
  const { raiz, pieza, ficha } = proyecto();
  try {
    const leida = revisionDe(raiz);
    const texto = 'Texto de la pieza propuesta, cambiado una palabra después de la revisión.\n';
    fs.writeFileSync(pieza, texto);
    const f = JSON.parse(fs.readFileSync(ficha, 'utf8')); f.huella = huellaDe(Buffer.from(texto)); fs.writeFileSync(ficha, JSON.stringify(f, null, 2));
    assert.notEqual(revisionDe(raiz), leida);
    const r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', leida, '--version', '0.2.0');
    assert.equal(r.codigo, 1); assert.match(r.texto, /La revisión no coincide/);
    // También cambia si se toca la nota del cambio, que acaba publicada
    const p = path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json');
    const antes = revisionDe(raiz);
    const j = JSON.parse(fs.readFileSync(p, 'utf8')); j.que.es = 'Otra descripción'; fs.writeFileSync(p, JSON.stringify(j));
    assert.notEqual(revisionDe(raiz), antes);
  } finally { limpia(raiz); }
});

test('aprobar incorpora la pieza con su aprobador y su huella, y el catálogo del libro queda idéntico', () => {
  const { raiz, antes } = proyecto();
  try {
    const rev = revisionDe(raiz);
    const r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', rev, '--version', '0.2.0', '--fecha', '2026-01-05');
    assert.equal(r.codigo, 0, r.texto);
    const g = generar(raiz);
    assert.deepEqual(g.errores, []);
    assert.equal(g.salidas.general.indice.huella, antes.salidas.general.indice.huella, 'el general no cambia');
    assert.equal(Buffer.compare(g.salidas.general.ficheros['catalogo.zip'], antes.salidas.general.ficheros['catalogo.zip']), 0, 'ni su zip');
    const eq = g.salidas.equipo.indice;
    assert.equal(eq.version, '0.2.0');
    assert.deepEqual(g.sinSellar, ['equipo']);
    const pieza = eq.piezas.find((p) => p.id === 'EQ-P-002');
    assert.equal(pieza.origen, 'equipo');
    assert.equal(pieza.estado, 'aprobado-por-el-equipo');
    assert.equal(pieza.procedencia.aprobadoPor, APROBADORA);
    assert.equal(pieza.desde, '2026-01-05');
    assert.deepEqual(eq.capacidades.find((c) => c.id === 'CAP-0003').piezas, ['EQ-P-002']);
    const cambio = eq.cambios.at(-1);
    assert.deepEqual([cambio.tipo, cambio.propuesta, cambio.aprobadoPor, cambio.elementos], ['alta', 'PR-0001', APROBADORA, ['EQ-P-002']]);
    assert.match(cambio.huellas['EQ-P-002'], /^sha256:[0-9a-f]{64}$/);
    assert.match(fs.readFileSync(path.join(raiz, 'equipo/cambios.md'), 'utf8'), /PR-0001[\s\S]*Lo aprobó:\*\* Persona de prueba/);
    const p = JSON.parse(fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json'), 'utf8'));
    assert.equal(p.estado, 'aprobada');
    assert.ok(p.decision.revision.startsWith('sha256:' + rev));
    // No se puede decidir dos veces
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', rev, '--version', '0.3.0').codigo, 1);
    assert.equal(cli(raiz, 'rechaza', 'PR-0001', '--por', APROBADORA, '--motivo', 'tarde').codigo, 1);
  } finally { limpia(raiz); }
});

test('después de aprobar, cambiar un byte de la pieza impide generar; y volver a la versión sellada, también', () => {
  const { raiz } = proyecto();
  try {
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 0);
    const pieza = path.join(raiz, 'equipo/artifacts/prompts/EQ-P-002/peticion.md');
    const ficha = path.join(raiz, 'equipo/artifacts/prompts/EQ-P-002/ficha.json');
    const original = fs.readFileSync(pieza), fichaOriginal = fs.readFileSync(ficha);
    const texto = original.toString().replace('Texto', 'texto');
    fs.writeFileSync(pieza, texto);
    const f = JSON.parse(fichaOriginal); f.huella = huellaDe(Buffer.from(texto)); fs.writeFileSync(ficha, JSON.stringify(f, null, 2));
    let g = generar(raiz);
    assert.ok(g.errores.some((e) => /\[aprobacion\] pieza EQ-P-002: ha cambiado desde que Persona de prueba lo aprobó/.test(e)), g.errores.join('\n'));
    assert.equal(g.salidas, null);
    fs.writeFileSync(pieza, original); fs.writeFileSync(ficha, fichaOriginal);
    assert.deepEqual(generar(raiz).errores, []);
    // Reutilizar el número de una edición sellada con el contenido nuevo
    const base = path.join(raiz, 'equipo/base.json');
    const b = JSON.parse(fs.readFileSync(base, 'utf8')); b.equipo.version = '0.1.0'; fs.writeFileSync(base, JSON.stringify(b, null, 2));
    g = generar(raiz);
    assert.ok(g.errores.some((e) => /\[edicion\] el catálogo «equipo» 0\.1\.0 se selló/.test(e)), g.errores.join('\n'));
  } finally { limpia(raiz); }
});

test('si la incorporación falla a mitad, equipo/ queda exactamente como estaba', () => {
  const { raiz } = proyecto();
  try {
    // cambios.md convertido en carpeta: la escritura del registro para personas fallará después de copiar la pieza
    fs.rmSync(path.join(raiz, 'equipo/cambios.md'), { force: true });
    fs.mkdirSync(path.join(raiz, 'equipo/cambios.md'));
    const equipoAntes = estadoDelEquipo(raiz);
    const r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0');
    assert.equal(r.codigo, 1);
    assert.match(r.texto, /equipo\/ queda como estaba/);
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
    assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json'), 'utf8')).estado, 'pendiente');
  } finally { limpia(raiz); }
});

test('rechazar deja la propuesta con su motivo y fuera de equipo/', () => {
  const { raiz } = proyecto();
  try {
    const equipoAntes = estadoDelEquipo(raiz);
    assert.equal(cli(raiz, 'rechaza', 'PR-0001', '--por', APROBADORA).codigo, 1, 'sin motivo no se rechaza');
    const r = cli(raiz, 'rechaza', 'PR-0001', '--por', APROBADORA, '--motivo', 'Duplica una pieza del libro');
    assert.equal(r.codigo, 0, r.texto);
    const p = JSON.parse(fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json'), 'utf8'));
    assert.deepEqual([p.estado, p.decision.tipo, p.decision.motivo], ['rechazada', 'rechazada', 'Duplica una pieza del libro']);
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 1);
  } finally { limpia(raiz); }
});

/** Lo que hace build/construir.mjs, en la carpeta de la prueba: escribe dist/ con lo generado. */
function construye(raiz) {
  const r = generar(raiz);
  assert.deepEqual(r.errores, []);
  for (const [capa, { ficheros }] of Object.entries(r.salidas)) {
    const dir = path.join(raiz, 'dist', capa);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    for (const [nombre, datos] of Object.entries(ficheros)) fs.writeFileSync(path.join(dir, nombre), datos);
  }
  return r;
}

test('sellar archiva con la edición los tres zip del kit tal como los fija su índice, y no pisa un archivo distinto', () => {
  const { raiz } = proyecto();
  try {
    const ap = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0');
    assert.equal(ap.codigo, 0, ap.texto);
    const zips = { 'web/edificio/modelo/descargas/modelo-materiales.zip': 'zip del modelo, versión de esta edición', 'web/edificio/visor/descargas/visor-extractor.zip': 'zip del visor, versión de esta edición', 'web/edificio/valor/descargas/mapa-valor.zip': 'zip del mapa de valor, versión de esta edición' };
    for (const [r, t] of Object.entries(zips)) { fs.mkdirSync(path.dirname(path.join(raiz, r)), { recursive: true }); fs.writeFileSync(path.join(raiz, r), t); }
    // El kit entra en la huella del general: el equipo se concilia con la edición que lo lleva.
    const baseRuta = path.join(raiz, 'equipo/base.json');
    const base = JSON.parse(fs.readFileSync(baseRuta, 'utf8'));
    // Con kit el general cambia de contenido: sale como edición nueva (no se pisa la sellada).
    const catRuta = path.join(raiz, 'catalog/catalogo.json');
    const cat = JSON.parse(fs.readFileSync(catRuta, 'utf8')); cat.version = '1.0.1';
    fs.writeFileSync(catRuta, JSON.stringify(cat, null, 2) + '\n');
    base.base.version = '1.0.1';
    base.base = { ...base.base, huella: huellaIndice(componer(leerCapa(path.join(raiz, 'catalog'), 'libro'), null, { id: 'general' })) };
    fs.writeFileSync(baseRuta, JSON.stringify(base, null, 2) + '\n');
    const generado = construye(raiz);
    const fijado = generado.salidas.equipo.indice.kit;
    assert.ok(fijado && fijado.modelo && fijado.visor && fijado.valor, 'el índice fija el kit');
    const r = cli(raiz, 'sella', '--fecha', '2026-01-06');
    assert.equal(r.codigo, 0, r.texto);
    for (const [ruta, texto] of Object.entries(zips)) {
      const archivado = fs.readFileSync(path.join(raiz, 'ediciones/equipo/0.2.0/kit', path.basename(ruta)));
      assert.equal(archivado.toString(), texto);
    }
    for (const id of ['modelo', 'visor', 'valor']) {
      const a = fs.readFileSync(path.join(raiz, 'ediciones/equipo/0.2.0/kit', path.basename(fijado[id].ruta)));
      assert.equal(huellaDe(a), fijado[id].huella);
    }
    // Si el zip vivo cambia después de sellar, el catálogo ya no es el sellado y lo archivado no se toca.
    fs.writeFileSync(path.join(raiz, 'web/edificio/visor/descargas/visor-extractor.zip'), 'otro zip');
    const de = cli(raiz, 'sella');
    assert.notEqual(de.codigo, 0, 'con otro zip el catálogo generado ya no es el sellado');
    assert.equal(fs.readFileSync(path.join(raiz, 'ediciones/equipo/0.2.0/kit/visor-extractor.zip'), 'utf8'), zips['web/edificio/visor/descargas/visor-extractor.zip']);
  } finally { limpia(raiz); }
});

test('sellar apunta la edición nueva, la archiva tal como se publica y no cambia las ya selladas', () => {
  const { raiz } = proyecto();
  try {
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 0);
    const antes = JSON.parse(fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8'));
    const generado = construye(raiz);
    const r = cli(raiz, 'sella', '--fecha', '2026-01-06');
    assert.equal(r.codigo, 0, r.texto);
    const e = JSON.parse(fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8'));
    assert.deepEqual(e.general, antes.general);
    assert.deepEqual(e.equipo['0.1.0'], antes.equipo['0.1.0']);
    assert.equal(e.equipo['0.2.0'].sellada, '2026-01-06');
    assert.deepEqual(generar(raiz).sinSellar, []);
    // El archivo de la edición es, byte a byte, lo que había en dist/ al sellar.
    for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) {
      assert.deepEqual(fs.readFileSync(path.join(raiz, 'ediciones/equipo/0.2.0', n)), fs.readFileSync(path.join(raiz, 'dist/equipo', n)), n);
    }
    assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, 'ediciones/equipo/0.2.0/catalogo.json'), 'utf8')).huella, generado.salidas.equipo.indice.huella);
  } finally { limpia(raiz); }
});

test('no se sella una edición que no es la que hay generada en dist/', () => {
  const { raiz } = proyecto();
  try {
    construye(raiz); // dist/ con la 0.1.0
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 0);
    const antes = fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8');
    const r = cli(raiz, 'sella');
    assert.equal(r.codigo, 1, r.texto);
    assert.match(r.texto, /dist\/equipo no es esa edición/);
    assert.equal(fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8'), antes);
    assert.equal(fs.existsSync(path.join(raiz, 'ediciones/equipo/0.2.0')), false);
  } finally { limpia(raiz); }
});

test('una propuesta sin sesión (null, vacía o ausente) no está bien formada: revisa la rechaza y aprueba no toca nada', () => {
  for (const valor of [null, '', undefined]) {
    const { raiz } = proyecto();
    try {
      const f = path.join(raiz, 'admin/propuestas/PR-0001/propuesta.json');
      const p = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (valor === undefined) delete p.sesion; else p.sesion = valor;
      fs.writeFileSync(f, JSON.stringify(p, null, 2));
      const equipoAntes = estadoDelEquipo(raiz);
      const r = cli(raiz, 'revisa', 'PR-0001');
      assert.equal(r.codigo, 1, r.texto);
      assert.match(r.texto, /«sesion» es obligatoria/);
      const a = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0');
      assert.equal(a.codigo, 1, a.texto);
      assert.equal(estadoDelEquipo(raiz), equipoAntes);
    } finally { limpia(raiz); }
  }
});

test('aprueba exige una versión mayor que la actual; cambios.md sale de los datos y revisa avisa si no hay comparación', () => {
  const { raiz } = proyecto();
  try {
    const equipoAntes = estadoDelEquipo(raiz);
    for (const v of ['0.1.0', '0.0.9', '0.1', 'x']) {
      const r = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', v);
      assert.equal(r.codigo, 1, v + ' ' + r.texto);
      assert.match(r.texto, /mayor que la actual/);
    }
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
    assert.match(cli(raiz, 'revisa', 'PR-0001').texto, /La propuesta no trae comparación/);
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.10.0').codigo, 0);
    const md = fs.readFileSync(path.join(raiz, 'equipo/cambios.md'), 'utf8');
    assert.match(md, /Versión 0\.10\.0, con \d+ entradas?\./);
    assert.doesNotMatch(md, /tickets|noviembre/);
  } finally { limpia(raiz); }
});

test('sellar no pisa una edición ya archivada con otro contenido, y no escribe nada', () => {
  const { raiz } = proyecto();
  try {
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 0);
    construye(raiz);
    // Quedó una edición 0.2.0 de otra historia (el ejemplo que se trae al empezar un catálogo nuevo) y el libro de ediciones está vacío.
    const archivada = path.join(raiz, 'ediciones/equipo/0.2.0');
    fs.mkdirSync(archivada, { recursive: true });
    for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) fs.writeFileSync(path.join(archivada, n), 'contenido de otra edición: ' + n);
    const antes = fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8');
    const libro = JSON.parse(antes); delete libro.equipo['0.1.0']; delete libro.equipo['0.2.0'];
    fs.writeFileSync(path.join(raiz, 'admin/ediciones.json'), JSON.stringify(libro, null, 2));
    const antesLibro = fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8');
    const r = cli(raiz, 'sella');
    assert.equal(r.codigo, 1, r.texto);
    assert.match(r.texto, /Lo archivado no se pisa/);
    assert.match(r.texto, /sube la versión/);
    assert.match(r.texto, /borra a mano/);
    for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) assert.equal(fs.readFileSync(path.join(archivada, n), 'utf8'), 'contenido de otra edición: ' + n);
    assert.equal(fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8'), antesLibro);
  } finally { limpia(raiz); }
});

test('sellar acepta una carpeta archivada que es idéntica a lo que se sella', () => {
  const { raiz } = proyecto();
  try {
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz), '--version', '0.2.0').codigo, 0);
    construye(raiz);
    const archivada = path.join(raiz, 'ediciones/equipo/0.2.0');
    fs.mkdirSync(archivada, { recursive: true });
    for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) fs.copyFileSync(path.join(raiz, 'dist/equipo', n), path.join(archivada, n));
    const r = cli(raiz, 'sella', '--fecha', '2026-01-06');
    assert.equal(r.codigo, 0, r.texto);
    assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, 'admin/ediciones.json'), 'utf8')).equipo['0.2.0'].sellada, '2026-01-06');
  } finally { limpia(raiz); }
});

// ---------- ADR: ámbito y candado ----------
/** Añade al proyecto la propuesta PR-0002: un ADR de empresa vigente (EQ-ADR-001) y uno de proyecto (EQ-ADR-002) que ella sustituye. */
function propuestaConAdr(raiz, { proyecto = decision({ estado: 'sustituida', sustituidaPor: 'EQ-ADR-001' }) } = {}) {
  const dir = path.join(raiz, 'admin', 'propuestas', 'PR-0002');
  const eq = path.join(dir, 'equipo');
  escribeAdr(eq, fichaAdr('EQ-ADR-001', 'empresa', decision(), { propuesta: true }));
  escribeAdr(eq, fichaAdr('EQ-ADR-002', 'proyecto', proyecto, { propuesta: true }));
  fs.writeFileSync(path.join(dir, 'propuesta.json'), JSON.stringify({
    id: 'PR-0002', fecha: '2026-01-04', estado: 'pendiente', proponente: 'Un agente', iteracion: 'Iteración de prueba', sesion: 'registro/de/prueba',
    que: { es: 'Una decisión de empresa que sustituye a una de proyecto' }, motivo: { es: 'La empresa ha decidido otra cosa.' }, evidencia: [], sustituye: false, decision: null
  }, null, 2) + '\n');
}
const conEmpresa = (raiz, lista) => {
  const f = path.join(raiz, 'equipo/base.json');
  const b = JSON.parse(fs.readFileSync(f, 'utf8')); b.equipo.aprobadoresEmpresa = lista; fs.writeFileSync(f, JSON.stringify(b, null, 2) + '\n');
};

test('una propuesta con un ADR de empresa y otro de proyecto sustituido por él: revisa dice ámbito y estado, y aprueba lo incorpora', () => {
  const { raiz, antes } = proyecto();
  try {
    propuestaConAdr(raiz);
    const equipoAntes = estadoDelEquipo(raiz);
    const r = cli(raiz, 'revisa', 'PR-0002');
    assert.equal(r.codigo, 0, r.texto);
    const hoja = fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0002/REVISION.md'), 'utf8');
    assert.match(hoja, /EQ-ADR-001 · pieza · adr/);
    assert.match(hoja, /Ámbito: \*\*empresa\*\* · decisión \*\*vigente\*\*/);
    assert.match(hoja, /Ámbito: \*\*proyecto\*\* · decisión \*\*sustituida\*\* · sustituida por EQ-ADR-001/);
    assert.match(hoja, /\| ADR \| 0 \| 2 ←/);
    assert.match(hoja, /Solo pueden aprobarla: Persona de prueba \(no hay «aprobadoresEmpresa»/);
    assert.doesNotMatch(hoja, /Pueden aprobar:/, 'con un ADR de empresa no se lista a los aprobadores generales');
    assert.match(hoja, /La versión actual del catálogo del equipo es la/);
    assert.equal(estadoDelEquipo(raiz), equipoAntes, 'revisa no toca equipo/');
    const rev = revisionDe(raiz, 'PR-0002');
    const a = cli(raiz, 'aprueba', 'PR-0002', '--por', APROBADORA, '--revision', rev, '--version', '0.2.0', '--fecha', '2026-01-05');
    assert.equal(a.codigo, 0, a.texto);
    const g = generar(raiz);
    assert.deepEqual(g.errores, []);
    assert.equal(g.salidas.general.indice.huella, antes.salidas.general.indice.huella, 'el general no cambia');
    const eq = g.salidas.equipo.indice;
    assert.equal(eq.cifras.adr, 2);
    const empresa = eq.piezas.find((p) => p.id === 'EQ-ADR-001'), proy = eq.piezas.find((p) => p.id === 'EQ-ADR-002');
    assert.deepEqual([empresa.ambito, empresa.decision.estado, empresa.procedencia.aprobadoPor], ['empresa', 'vigente', APROBADORA]);
    assert.deepEqual([proy.ambito, proy.decision.estado, proy.decision.sustituidaPor], ['proyecto', 'sustituida', 'EQ-ADR-001']);
  } finally { limpia(raiz); }
});

test('un ADR de empresa solo lo aprueba quien está en «aprobadoresEmpresa»; la orden se niega y equipo/ queda como estaba', () => {
  const { raiz } = proyecto();
  try {
    conEmpresa(raiz, ['Otra persona']);
    propuestaConAdr(raiz);
    const equipoAntes = estadoDelEquipo(raiz);
    const hoja = cli(raiz, 'revisa', 'PR-0002');
    assert.equal(hoja.codigo, 0, hoja.texto);
    assert.match(hoja.texto, /Solo pueden aprobarla: Otra persona \(lista «aprobadoresEmpresa»/);
    assert.match(hoja.texto, /--por "Otra persona"/, 'la orden propuesta usa a alguien que sí puede');
    const r = cli(raiz, 'aprueba', 'PR-0002', '--por', APROBADORA, '--revision', revisionDe(raiz, 'PR-0002'), '--version', '0.2.0');
    assert.equal(r.codigo, 1);
    assert.match(r.texto, /ámbito empresa.*«Persona de prueba» no está entre quienes pueden aprobarlo \(Otra persona\)/);
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
    assert.equal(JSON.parse(fs.readFileSync(path.join(raiz, 'admin/propuestas/PR-0002/propuesta.json'), 'utf8')).estado, 'pendiente');
    // Y la propuesta con solo piezas corrientes (PR-0001) la sigue aprobando quien está en «aprobadores»
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revisionDe(raiz, 'PR-0001'), '--version', '0.2.0').codigo, 0);
  } finally { limpia(raiz); }
});

test('una propuesta que rompe el candado no se puede revisar bien ni aprobar: dice cuál y no toca nada', () => {
  const { raiz } = proyecto();
  try {
    // El ADR de proyecto sigue «vigente» pero dice estar sustituido
    propuestaConAdr(raiz, { proyecto: decision({ estado: 'vigente', sustituidaPor: 'EQ-ADR-001' }) });
    const equipoAntes = estadoDelEquipo(raiz);
    const r = cli(raiz, 'revisa', 'PR-0002');
    assert.equal(r.codigo, 1);
    assert.match(r.texto, /\[candado\] ADR EQ-ADR-002: está «vigente» y declara «sustituidaPor»/);
    const a = cli(raiz, 'aprueba', 'PR-0002', '--por', APROBADORA, '--revision', revisionDe(raiz, 'PR-0002'), '--version', '0.2.0');
    assert.equal(a.codigo, 1);
    assert.match(a.texto, /\[candado\] ADR EQ-ADR-002/);
    assert.equal(estadoDelEquipo(raiz), equipoAntes);
  } finally { limpia(raiz); }
});
