// El método fijado: el esquema (catalog/metodo/esquema.json) y sus siete plantillas, y que las piezas lo cumplen.
//   (0) el esquema es coherente consigo mismo y con sus plantillas
//   (a) los valores de serie que repiten los hooks, en castellano y en inglés, son los del esquema
//   (b) toda ruta o nombre de fichero del esquema que aparece en una pieza es el publicado o un alias declarado
//   (c) las siete plantillas existen en los dos idiomas y llevan las claves del esquema
//   (d) un proyecto correcto pasa el comprobador del modelo común; tres variantes rotas fallan con un mensaje claro
// Sin ningún modelo: con las mismas entradas, el mismo resultado.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const leer = (...r) => fs.readFileSync(path.join(RAIZ, ...r), 'utf8');
const E = JSON.parse(leer('catalog/metodo/esquema.json'));
const plantilla = (idioma, nombre) => leer('catalog/metodo/plantillas', idioma, nombre);
const nombreEn = (es) => E.plantillas.lista[es].en;

// ---------- Nombres publicados y alias, por edición ----------
const sinBarra = (r) => r.replace(/\/+$/, '');
function nombres() {
  const publicados = { es: new Set(), en: new Set() };
  const alias = { es: new Set(), en: new Set() };
  const anota = (es, en, al = []) => {
    publicados.es.add(sinBarra(es)); publicados.en.add(sinBarra(en ?? es));
    for (const a of al) { alias.es.add(sinBarra(a)); alias.en.add(sinBarra(a)); }
  };
  for (const v of Object.values(E.carpetas)) anota(v.ruta, v.en, v.alias);
  for (const v of Object.values(E.ficheros)) anota(v.ruta, v.en, v.alias);
  for (const v of Object.values(E.cambio.ficheros)) anota(v.nombre, v.en, v.alias);
  for (const v of [...E.ficherosSinForma, ...E.carpetasSinForma]) anota(v.ruta, v.en);
  for (const [es, v] of Object.entries(E.plantillas.lista)) anota(`docs/plantillas/${es}`, `docs/templates/${v.en}`);
  for (const ed of ['es', 'en']) for (const a of [...alias[ed]]) if (publicados[ed].has(a)) alias[ed].delete(a);
  return { publicados, alias };
}
const N = nombres();

// ---------- (0) El esquema ----------
test('el esquema: las expresiones compilan y aceptan lo que deben aceptar', () => {
  const ejemplos = {
    'entidades.intencion.id': [['INT-0001'], ['INT-1', 'PAY-4821']],
    'entidades.requisito.id': [['FR-018', 'NFR-001', 'SEC-001'], ['FR-18', 'REQ-0018']],
    'entidades.requisito.citaDesdeFuera': [['pagos:FR-018'], ['FR-018', 'Pagos:FR-018']],
    'entidades.caso.id': [['FR-018-C03'], ['FR-018-3', 'C03']],
    'entidades.decision.id': [['ADR-003', 'EQ-ADR-003'], ['ADR-3', 'adr-003']],
    'entidades.termino.id': [['saldoDisponible'], ['saldo-disponible', 'SaldoDisponible']],
    'entidades.termino.citaDesdeFuera': [['pagos:saldoDisponible'], ['saldoDisponible']],
    'entidades.piezaDelCatalogo.id': [['P-142', 'H-02', 'S-diente'], ['P-NUEVA', 'P-14', 'S-Diente']],
    'cambio.nombre': [['limite-diario'], ['Límite diario', 'limite_diario']]
  };
  for (const [ruta, [si, no]] of Object.entries(ejemplos)) {
    const re = new RegExp(ruta.split('.').reduce((o, k) => o?.[k], E));
    for (const x of si) assert.ok(re.test(x), `${ruta} rechaza ${x}`);
    for (const x of no) assert.ok(!re.test(x), `${ruta} acepta ${x}`);
  }
});

test('el esquema: ningún alias choca con un nombre publicado y cada palabra de estado tiene un solo significado', () => {
  for (const ed of ['es', 'en']) for (const a of N.alias[ed]) assert.ok(!N.publicados[ed].has(a));
  // Un alias del esquema tampoco puede ser el nombre publicado de otra entrada en castellano.
  const vistos = new Map();
  for (const v of [...Object.values(E.carpetas), ...Object.values(E.ficheros), ...Object.values(E.cambio.ficheros)]) for (const a of v.alias ?? []) {
    assert.ok(!vistos.has(a), `${a} está repetido como alias`); vistos.set(a, 1);
    assert.ok(!N.publicados.es.has(sinBarra(a)), `${a} es alias y nombre publicado en castellano`);
  }
  for (const [grupo, def] of Object.entries(E.estados)) {
    const vistos = new Map();
    for (const [valor, d] of Object.entries(def.valores)) for (const w of [valor, ...(d.alias ?? [])]) {
      assert.ok(!vistos.has(w), `estados.${grupo}: ${w} significa ${vistos.get(w)} y ${valor}`);
      vistos.set(w, valor);
    }
  }
});

test('el esquema: la estructura dice lo que la regla de numeración del catálogo dice', () => {
  assert.match(E.entidades.piezaDelCatalogo.regla, /P-NUEVA/);
  assert.match('CAP-0113', /^CAP-\d{4}$/);
  assert.ok(E.estados.acuerdo.transiciones.some((t) => t.de === 'proposed' && t.a === 'ratified'));
  assert.ok(E.estados.acuerdo.transiciones.some((t) => t.a === 'deprecated'));
  assert.ok(E.estados.acuerdo.prohibidas.some((t) => /agente nunca escribe ratified ni deprecated/.test(t)));
});

// ---------- (c) Las siete plantillas ----------
test('(c) las siete plantillas existen en castellano y en inglés, y solo esas', () => {
  const nombresEs = Object.keys(E.plantillas.lista);
  assert.equal(nombresEs.length, 7);
  const sobran = (idioma, esperadas) => fs.readdirSync(path.join(RAIZ, 'catalog/metodo/plantillas', idioma)).filter((n) => !esperadas.includes(n));
  assert.deepEqual(sobran('es', nombresEs), []);
  assert.deepEqual(sobran('en', nombresEs.map(nombreEn)), []);
  for (const n of nombresEs) {
    assert.ok(plantilla('es', n).trim().length > 20, `falta es/${n}`);
    assert.ok(plantilla('en', nombreEn(n)).trim().length > 20, `falta en/${nombreEn(n)}`);
  }
});

const estados = (g) => new Set(Object.entries(E.estados[g].valores).flatMap(([v, d]) => [v, ...(d.alias ?? [])]));

for (const idioma of ['es', 'en']) {
  const t = (n) => plantilla(idioma, idioma === 'es' ? n : nombreEn(n));
  test(`(c) plantillas ${idioma}: requisito.md lleva exactamente las claves de la cabecera del esquema`, () => {
    const cab = t('requisito.md').match(/^---\n([\s\S]*?)\n---/)[1];
    const claves = [...cab.matchAll(/^([a-z_]+):/gm)].map((m) => m[1]);
    assert.deepEqual(claves, Object.keys(E.entidades.requisito.cabecera));
    const rel = [...cab.matchAll(/^ {2}([a-z_]+):/gm)].map((m) => m[1]).join(', ');
    assert.equal(rel, E.entidades.requisito.cabecera.relations.replace(/^obligatoria: /, ''));
    assert.equal(cab.match(/^status: (\S+)/m)[1], 'proposed');
    assert.match(cab.match(/^id: (\S+)/m)[1], /^(FR|NFR|SEC)-0{3}$/);
  });
  test(`(c) plantillas ${idioma}: el inventario de pruebas protegidas lleva las cinco claves, en orden`, () => {
    const claves = [...t('dientes.yaml').matchAll(/^#\s*-?\s+([a-z]+):/gm)].map((m) => m[1]);
    assert.deepEqual(claves, idioma === 'es' ? E.entidades.pruebaProtegida.claves : E.entidades.pruebaProtegida.clavesEn);
    assert.ok(/^\[\]\s*$/m.test(t('dientes.yaml')), 'sin entradas, solo la lista vacía (los hooks cuentan las líneas con guion)');
  });
  test(`(c) plantillas ${idioma}: casos.md con identificador y estado válidos`, () => {
    const filas = t('casos.md').split('\n').filter((l) => /^\| FR-/.test(l));
    assert.ok(filas.length >= 1);
    for (const f of filas) {
      const c = f.split('|').map((x) => x.trim());
      assert.match(c[1].replace('000', '018'), new RegExp(E.entidades.caso.id));
      assert.ok(estados('caso').has(c[5]), `estado ${c[5]}`);
    }
  });
  test(`(c) plantillas ${idioma}: adr.md con estado conocido y el apartado que lee H-09`, () => {
    const x = t('adr.md');
    assert.ok(estados('decision').has(x.match(/^(?:Estado|Status): (.+)$/m)[1]));
    assert.ok(x.includes(idioma === 'es' ? 'Cómo se comprueba:' : 'How it is checked:'));
  });
  test(`(c) plantillas ${idioma}: la ficha del glosario tiene las ocho columnas y un estado válido`, () => {
    const lineas = t('glosario.md').split('\n').filter((l) => l.startsWith('|'));
    const cab = lineas[0].split('|').map((x) => x.trim()).filter(Boolean);
    assert.equal(cab.length, 8);
    assert.deepEqual(cab.slice(0, 2), idioma === 'es' ? ['Término', 'Identificador'] : ['Term', 'Identifier']);
    assert.ok(cab.includes(idioma === 'es' ? 'No usar' : 'Avoid'));
    assert.ok(estados('acuerdo').has(lineas[2].split('|').map((x) => x.trim())[7]));
  });
  test(`(c) plantillas ${idioma}: delta.md y cierre.md tienen los apartados que piden sus skills`, () => {
    const d = t('delta.md');
    for (const h of idioma === 'es' ? ['Añadidos', 'Modificados', 'Eliminados', 'Renombrados'] : ['Added', 'Modified', 'Removed', 'Renamed']) assert.ok(d.includes(`## ${h}`), h);
    assert.ok(/FR-000/.test(d));
    const c = t('cierre.md');
    for (const w of idioma === 'es' ? ['Leí:', 'Toqué:', 'Ejecuté:', 'Aprendizajes:', 'P-066'] : ['Read:', 'Touched:', 'Ran:', 'Lessons:', 'P-066']) assert.ok(c.includes(w), w);
  });
}

// ---------- (a) Valores de serie de los hooks ----------
const aIngles = (v) => {
  const mapa = new Map();
  for (const x of [...Object.values(E.carpetas), ...Object.values(E.ficheros)]) { mapa.set(sinBarra(x.ruta), x.en); }
  for (const x of Object.values(E.cambio.ficheros)) mapa.set(x.nombre, x.en);
  const uno = (r) => { const en = mapa.get(sinBarra(r)); return en === undefined ? r : sinBarra(en) + (r.endsWith('/') ? '/' : ''); };
  return Array.isArray(v) ? v.map(uno) : typeof v === 'string' && !/[\\^]/.test(v) && !/\s/.test(v) ? uno(v) : v;
};
const hooks = {
  es: (h) => { const dir = path.join(RAIZ, 'catalog/artifacts/hooks', h); const f = fs.readdirSync(dir).find((n) => n.endsWith('.mjs')); return fs.readFileSync(path.join(dir, f), 'utf8'); },
  en: (h) => fs.readFileSync(path.join(RAIZ, 'web/traduccion-en/programas', JSON.parse(leer('web/traduccion-en/piezas', `${h}.json`)).programa), 'utf8')
};
function valorEnPrograma(texto, clave) {
  const llamada = texto.match(new RegExp(`(?:^|[\\s{,])'?${clave.replace('.', '\\.')}'?: \\['[a-z]+', ([A-Z_]+)(\\.source)?\\]`));
  if (!llamada) return { falta: true };
  const def = texto.match(new RegExp(`^const ${llamada[1]} = (.+);$`, 'm'))?.[1];
  assert.ok(def, `no encuentro const ${llamada[1]}`);
  return { valor: def.startsWith('/') ? def.slice(1, def.lastIndexOf('/')) : Function(`return ${def}`)() };
}
for (const idioma of ['es', 'en']) {
  test(`(a) hooks en ${idioma}: sus valores de serie son los del esquema`, () => {
    let comprobados = 0;
    for (const [clave, v] of Object.entries(E.valoresDeSerie)) {
      if (!v.hooks) continue;
      for (const h of v.hooks) {
        const k = idioma === 'es' ? clave : v.claveEn;
        const r = valorEnPrograma(hooks[idioma](h), k);
        assert.ok(!r.falta, `${h} (${idioma}) no lee la clave ${k}`);
        const esperado = idioma === 'es' ? v.valor : (v.valorEn ?? aIngles(v.valor));
        assert.deepEqual(r.valor, esperado, `${clave} en ${h} (${idioma})`);
        comprobados++;
      }
    }
    assert.ok(comprobados >= 20, `solo ${comprobados} valores comprobados`);
  });
}
test('(a) H-02 y H-08 reconocen como ratificado todo lo que el esquema llama ratified, y nada más', () => {
  const v = E.estados.acuerdo.valores;
  for (const idioma of ['es', 'en']) for (const h of ['H-02', 'H-08']) {
    const fuente = hooks[idioma](h).match(/^const [A-Z_]+ = (\/\^\\W\*\(estado.+\/[a-z]*);$/m)?.[1];
    assert.ok(fuente, `${h} ${idioma}: no encuentro la expresión de lo ratificado`);
    const re = Function(`return ${fuente}`)();
    for (const w of ['ratified', ...v.ratified.alias]) assert.ok(re.test(`status: ${w}`), `${h} ${idioma} no reconoce ${w}`);
    for (const w of ['proposed', 'deprecated', ...v.proposed.alias, ...v.deprecated.alias]) assert.ok(!re.test(`status: ${w}`), `${h} ${idioma} toma por ratificado ${w}`);
  }
});

// ---------- (b) Las rutas que nombran las piezas ----------
function textosDePiezas(idioma) {
  const salida = [];
  const anda = (d) => { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) anda(p); else salida.push(p); } };
  if (idioma === 'es') { anda(path.join(RAIZ, 'catalog/artifacts')); anda(path.join(RAIZ, 'catalog/starter')); if (fs.existsSync(path.join(RAIZ, 'equipo/artifacts'))) anda(path.join(RAIZ, 'equipo/artifacts')); }
  else { anda(path.join(RAIZ, 'web/traduccion-en/piezas')); anda(path.join(RAIZ, 'web/traduccion-en/programas')); }
  return salida.filter((f) => /\.(md|mjs)$/.test(f));
}
const RAICES = 'intentions|specs|cases|contracts|adr|tests|changes|docs|desechables|throwaway';
const RE_RUTA = new RegExp(`(?<![\\w./<-])((?:\\.claude/hooks/)?(?:${RAICES})/[\\w.<>*{}/-]*[\\w>*}/])`, 'g');
const LIBRES = { es: ['specs', 'cases', 'adr', 'tests', 'contracts', 'intentions'], en: ['specs', 'cases', 'adr', 'tests', 'contracts', 'intentions'] };
function veredicto(idioma, ruta) {
  const t = sinBarra(ruta.replace(/[.,;:)]+$/, ''));
  if (N.publicados[idioma].has(t) || N.alias[idioma].has(t)) return 'ok';
  const otra = idioma === 'es' ? 'en' : 'es';
  const [raiz, ...resto] = t.split('/');
  if (N.publicados[otra].has(t) && !N.publicados[idioma].has(t)) return `es el nombre de la edición ${otra === 'en' ? 'inglesa' : 'castellana'}`;
  // Debajo de una carpeta con nombre propio de la edición se valida la carpeta.
  const carpetasPropias = [...N.publicados[idioma]].filter((p) => !p.endsWith('.md') && !p.endsWith('.yaml') && !p.endsWith('.json'));
  if (t.startsWith(`${idioma === 'es' ? 'tests/dientes' : 'tests/teeth'}/`)) return 'ok';
  if (N.publicados[otra].has(`${raiz}/${resto[0]}`) && !N.publicados[idioma].has(`${raiz}/${resto[0]}`) && !(raiz === 'tests' || raiz === 'specs')) return `usa la carpeta de la edición ${otra === 'en' ? 'inglesa' : 'castellana'}`;
  if (raiz === 'changes') {
    const cambios = idioma === 'es' ? 'changes/archivo' : 'changes/archive';
    if (t === 'changes' || t === cambios) return 'ok';
    const partes = t.startsWith(cambios + '/') ? resto.slice(2) : resto.slice(1);
    if (!partes.length) return 'ok';
    const f = partes.join('/');
    const propios = [...N.publicados[idioma], ...N.alias[idioma]].filter((x) => !x.includes('/'));
    return propios.includes(f) || /^[*<]/.test(f) || /<|\*/.test(f) ? 'ok' : `«${f}» no es un fichero de un cambio`;
  }
  if (raiz === 'docs') return `«${t}» no está en el esquema`;
  if (raiz === 'desechables' || raiz === 'throwaway') return idioma === 'es' && raiz === 'desechables' || idioma === 'en' && raiz === 'throwaway' ? 'libre' : `usa la carpeta de la edición ${otra === 'en' ? 'inglesa' : 'castellana'}`;
  if (raiz === '.claude') return N.publicados[idioma].has(t) ? 'ok' : 'libre';
  if (LIBRES[idioma].includes(raiz)) return 'libre';
  return `«${t}» no está en el esquema`;
}
// Tokens sueltos que son un nombre de la otra edición: se miran los nombres de fichero del esquema cuando van solos.
function sueltos(idioma, texto) {
  const archivo = (x) => /\.(md|yaml|json)$/.test(x);
  const base = (x) => x.split('/').pop();
  const universo = new Set([...N.publicados.es, ...N.publicados.en].filter(archivo).map(base));
  // Un nombre suelto vale si es el nombre de fichero de alguna ruta publicada (o alias) de esa edición.
  const propios = new Set([...N.publicados[idioma], ...N.alias[idioma]].filter(archivo).map(base));
  const malos = [];
  for (const m of texto.matchAll(/(?<![\w./<-])([a-z][a-z-]*\.(?:md|yaml|json))(?![\w/-])/g)) {
    const n = m[1];
    if (universo.has(n) && !propios.has(n)) malos.push(n);
  }
  return malos;
}
// Hallazgos reales ya conocidos y todavía por resolver en las piezas: no tapan los nuevos.
const CONOCIDOS = new Set(JSON.parse(leer('build/pruebas/metodo-conocidos.json')).map((x) => `${x.idioma}|${x.pieza}|${x.token}`));
for (const idioma of ['es', 'en']) {
  test(`(b) piezas en ${idioma}: toda ruta del esquema es la publicada o un alias declarado`, () => {
    const nuevos = [];
    let vistas = 0;
    for (const f of textosDePiezas(idioma)) {
      const texto = fs.readFileSync(f, 'utf8');
      const pieza = path.relative(RAIZ, f);
      const hallados = new Set();
      for (const m of texto.matchAll(RE_RUTA)) { vistas++; const v = veredicto(idioma, m[1]); if (v !== 'ok' && v !== 'libre') hallados.add(`${m[1]} → ${v}`); }
      for (const n of sueltos(idioma, texto)) hallados.add(`${n} → es el nombre de la otra edición y no un alias`);
      for (const h of hallados) {
        const token = h.split(' → ')[0];
        if (!CONOCIDOS.has(`${idioma}|${pieza}|${token}`)) nuevos.push(`${pieza}: ${h}`);
      }
    }
    assert.ok(vistas > 50, `solo ${vistas} rutas vistas`);
    assert.deepEqual(nuevos, [], 'rutas que ni son el nombre publicado ni un alias declarado:\n' + nuevos.join('\n'));
  });
}

// ---------- (d) El comprobador del modelo común, con un proyecto de prueba ----------
const COMPROBADOR = path.join(RAIZ, 'docs/propuestas/modelo-comun/comprobar-modelo.mjs');
function proyectoCorrecto() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'modelo-'));
  const pon = (r, t) => { fs.mkdirSync(path.dirname(path.join(d, r)), { recursive: true }); fs.writeFileSync(path.join(d, r), t); };
  const ficha = plantilla('es', 'requisito.md')
    .replace('FR-000 — Título corto', 'FR-001 — Avance libre').replace('id: FR-000', 'id: FR-001').replace('status: proposed', 'status: ratified')
    .replace('owner:', 'owner: Elena').replace('capability:', 'capability: bola').replace('ratified_by:', 'ratified_by: Elena')
    .replace('ratified_at:', 'ratified_at: 2026-12-14').replace('ratified_commit:', 'ratified_commit: abc1234')
    .replace('cases: []', 'cases: [cases/FR-001.md]').replace('verified_by: []', 'verified_by: [tests/fr-001.test.mjs]')
    .replace('Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.', 'Cuando una bola avance libre, el sistema DEBERÁ sumar su velocidad a su posición.').replace('Casos: `cases/FR-000.md`', 'Casos: `cases/FR-001.md`');
  pon('specs/bola/FR-001.md', ficha);
  pon('cases/FR-001.md', plantilla('es', 'casos.md').replace(/FR-000/g, 'FR-001').replace('<entrada>', '(100,300) v(3,-4)').replace('<resultado>', '(103,296)').replace('<qué deja decidido>', 'avance').replace('dudoso', 'ratificado'));
  pon('tests/fr-001.test.mjs', '');
  pon('tests/dientes.yaml', '- requisito: FR-001\n  version: 1\n  prueba: tests/fr-001.test.mjs\n  valor: 103,296\n  responsable: Elena\n');
  pon('intentions/proposito.md', '# Propósito\n'); pon('docs/glosario.md', plantilla('es', 'glosario.md')); pon('docs/metodo.md', '# Método\n'); pon('docs/relevo.md', '# Relevo\n'); pon('CLAUDE.md', '# Proyecto\n');
  return { d, pon };
}
const comprueba = (d) => spawnSync(process.execPath, [COMPROBADOR, d], { encoding: 'utf8' });

test('(d) un proyecto correcto, hecho con las plantillas del catálogo, pasa el comprobador del modelo común', () => {
  const { d } = proyectoCorrecto();
  const r = comprueba(d);
  assert.equal(r.status, 0, r.stdout);
  assert.match(r.stdout, /Cumple el modelo/);
});
test('(d) una clave en inglés que el esquema no declara falla y lo dice', () => {
  const { d, pon } = proyectoCorrecto();
  pon('specs/bola/FR-001.md', fs.readFileSync(path.join(d, 'specs/bola/FR-001.md'), 'utf8').replace('owner: Elena', 'owner: Elena\nreviewed_by: Marta'));
  const r = comprueba(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /clave\s+specs\/bola\/FR-001\.md: «reviewed_by» no es una clave de la cabecera/);
});
test('(d) una clave que solo es alias de lectura falla al escribirla (ratified_on por ratified_at)', () => {
  const { d, pon } = proyectoCorrecto();
  pon('specs/bola/FR-001.md', fs.readFileSync(path.join(d, 'specs/bola/FR-001.md'), 'utf8').replace('ratified_at:', 'ratified_on:'));
  const r = comprueba(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /«ratified_on» solo se lee: escribe ratified_at/);
});
test('(d) una clave desconocida en tests/dientes.yaml falla y lo dice', () => {
  const { d, pon } = proyectoCorrecto();
  pon('tests/dientes.yaml', '- requisito: FR-001\n  version: 1\n  prueba: tests/fr-001.test.mjs\n  expected: 103,296\n  responsable: Elena\n');
  const r = comprueba(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /«expected» no es una clave del inventario/);
});
test('(d) una ruta antigua falla y dice dónde va', () => {
  const { d, pon } = proyectoCorrecto();
  pon('pruebas/a.test.mjs', '');
  const r = comprueba(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /otro-sitio\s+pruebas: va en tests\//);
});
test('(d) un estado desconocido y un alias de lectura fallan y dicen cuál escribir', () => {
  const { d, pon } = proyectoCorrecto();
  const ficha = fs.readFileSync(path.join(d, 'specs/bola/FR-001.md'), 'utf8');
  pon('specs/bola/FR-001.md', ficha.replace('status: ratified', 'status: vigente'));
  let r = comprueba(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /estado\s+specs\/bola\/FR-001\.md: «vigente» no es proposed, ratified, deprecated/);
  pon('specs/bola/FR-001.md', ficha.replace('status: ratified', 'status: ratificado'));
  r = comprueba(d);
  assert.match(r.stdout, /«ratificado» solo se lee: escribe ratified/);
});
test('(d) un requisito retirado sin motivo ni sustituto falla', () => {
  const { d, pon } = proyectoCorrecto();
  pon('specs/bola/FR-001.md', fs.readFileSync(path.join(d, 'specs/bola/FR-001.md'), 'utf8').replace('status: ratified', 'status: deprecated'));
  const r = comprueba(d);
  assert.match(r.stdout, /retirada\s+specs\/bola\/FR-001\.md: falta replaced_by/);
});

test('(b) la comprobación detecta lo que debe: nombre de la otra edición, ruta antigua y fichero desconocido', () => {
  assert.equal(veredicto('es', 'tests/dientes.yaml'), 'ok');
  assert.match(veredicto('es', 'tests/teeth.yaml'), /edición inglesa/);
  assert.match(veredicto('en', 'docs/glosario.md'), /edición castellana/);
  assert.match(veredicto('es', 'docs/inventado.md'), /no está en el esquema/);
  assert.match(veredicto('es', 'changes/archive/x/tareas.md'), /ok|edición inglesa|cambio/);
  assert.equal(veredicto('es', 'changes/limite-diario/tareas.md'), 'ok');
  assert.equal(veredicto('es', 'changes/limite-diario/tasks.md'), 'ok'); // alias de lectura
  assert.match(veredicto('es', 'changes/limite-diario/notas.md'), /no es un fichero de un cambio/);
  assert.deepEqual(sueltos('es', 'usa closing.md y tasks.md'), ['closing.md']);
  assert.deepEqual(sueltos('en', 'usa cierre.md y tasks.md'), ['cierre.md']);
});

test('el generador mete el método en el índice y en el zip de los dos catálogos', async () => {
  const { generar, huellaDe } = await import('../nucleo.mjs');
  const r = generar(RAIZ);
  assert.deepEqual(r.errores, []);
  for (const capa of ['general', 'equipo']) {
    const { indice, ficheros } = r.salidas[capa];
    assert.equal(indice.metodo.plantillas.length, 7);
    assert.equal(indice.metodo.esquema.huella, huellaDe(Buffer.from(leer('catalog/metodo/esquema.json'), 'utf8')));
    const zip = ficheros['catalogo.zip'].toString('latin1');
    assert.ok(zip.includes('metodo/esquema.json'));
    for (const p of indice.metodo.plantillas) for (const x of [p.es, p.en]) assert.ok(zip.includes(x.fichero), x.fichero);
  }
  // Cambiar una plantilla cambia la huella del índice: la edición tiene que subir de versión.
});
