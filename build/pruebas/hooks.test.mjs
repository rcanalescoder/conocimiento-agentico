// Los programas de los hooks del catálogo, ejecutados como los ejecuta Claude Code: JSON por la entrada y CLAUDE_PROJECT_DIR.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const N = {
  es: { dir: (id) => path.join(RAIZ, 'catalog/artifacts/hooks', id), inicio: 'inicio', proteger: 'proteger-ratificado', afecta: 'que-afecta', editar: 'tras-editar', pend: 'pendientes', relevo: 'anotar-relevo', terminal: 'vigilar-terminal',
    protegidas: 'tests/protected', estado: 'status: ratified', borrador: 'status: draft', constitucion: 'docs/constitution.md', docRelevo: 'docs/handover.md', punto: 'throwaway/workpoint.md', tareas: 'tasks.md', aplaz: '.claude/aplazamientos.txt', env: 'SDD_CAMBIO', conoce: 'Punto de trabajo' },
  en: { dir: () => path.join(RAIZ, 'web/traduccion-en/programas'), inicio: 'start', proteger: 'protect-ratified', afecta: 'what-applies', editar: 'after-edit', pend: 'pending', relevo: 'write-handover', terminal: 'watch-terminal',
    protegidas: 'tests/protected', estado: 'Status: ratified', borrador: 'Status: draft', constitucion: 'docs/constitution.md', docRelevo: 'docs/handover.md', punto: 'throwaway/workpoint.md', tareas: 'tasks.md', aplaz: '.claude/postponed.txt', env: 'SDD_CHANGE', conoce: 'Where we left off' }
};

function proyecto(n, ficheros = {}) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'proyecto con espacios '));
  const base = { [n.constitucion]: 'Regla uno', [n.docRelevo]: 'Vamos por la tarea 2', 'cases/COM-001.json': '{}', 'src/a.js': '', 'specs/COM-001.md': `# COM-001\n\n${n.estado}\n`, 'specs/COM-002.md': `# COM-002\n\n${n.borrador}\n`,
    'tests/a.test.mjs': '', 'tests/b.test.mjs': '', [`${n.protegidas}-tests.yaml`]: `- test: tests/a.test.mjs # comisión\n  rule: COM-001\n`, 'changes/tope/': null };
  for (const [f, t] of Object.entries({ ...base, ...ficheros })) {
    if (t === null) { fs.mkdirSync(path.join(d, f), { recursive: true }); continue; }
    fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true });
    fs.writeFileSync(path.join(d, f), t);
  }
  return d;
}
function lanza(n, id, nombre, d, entrada, env = {}) {
  const r = spawnSync(process.execPath, [path.join(n.dir(id), nombre + '.mjs')], { cwd: os.tmpdir(), input: typeof entrada === 'string' ? entrada : JSON.stringify(entrada), encoding: 'utf8', env: { ...process.env, SDD_CAMBIO: '', SDD_CHANGE: '', CLAUDE_PROJECT_DIR: d, ...env } });
  let decision = 'deja';
  if (r.status === 2) decision = 'bloquea';
  else if (r.status !== 0) decision = 'error ' + r.status;
  else if (r.stdout.includes('"ask"')) { JSON.parse(r.stdout); decision = 'pregunta'; }
  return { ...r, decision };
}

// H-04 devuelve el trabajo al agente con una decisión, no con un error.
const devuelve = (r) => r.status === 0 && r.stdout !== '' && JSON.parse(r.stdout).decision === 'block';

for (const [idioma, n] of Object.entries(N)) {
  test(`${idioma}: H-01 enseña las reglas, el relevo y el punto de trabajo`, () => {
    const d = proyecto(n, { [n.punto]: 'Rama: main' });
    const r = lanza(n, 'H-01', n.inicio, d, {});
    assert.equal(r.status, 0); assert.match(r.stdout, /Regla uno/); assert.match(r.stdout, /tarea 2/); assert.match(r.stdout, /Rama: main/);
    fs.rmSync(path.join(d, n.docRelevo));
    assert.equal(lanza(n, 'H-01', n.inicio, d, {}).status, 0);
    // Codex no da la carpeta del proyecto: si la sesión se abre en una de dentro, se sube hasta la que tiene .git.
    const g = proyecto(n, { '.git/HEAD': '', 'src/dentro/x.js': '' });
    assert.match(lanza(n, 'H-01', n.inicio, g, { cwd: path.join(g, 'src/dentro') }, { CLAUDE_PROJECT_DIR: '' }).stdout, /Regla uno/);
  });

  test(`${idioma}: H-03 pasa las pruebas también cuando la terminal borra un fichero de código`, () => {
    const d = proyecto(n, { 'src/b.js': '1', '.claude/x': '', 'package.json': JSON.stringify({ scripts: { test: 'node -e "require(\'fs\').statSync(\'src/b.js\')"' } }) });
    const git = (...a) => spawnSync('git', ['-c', 'user.name=x', '-c', 'user.email=x@example.com', '-c', 'core.hooksPath=/dev/null', ...a], { cwd: d });
    git('init', '-q'); git('add', '-A'); git('commit', '-qm', 'x');
    const e = () => lanza(n, 'H-03', n.editar, d, { tool_name: 'Bash', cwd: d, tool_input: { command: 'rm src/b.js' } });
    assert.equal(e().status, 0);
    fs.rmSync(path.join(d, 'src/b.js'));
    const r = e(); assert.equal(r.status, 2); assert.match(r.stderr, /src\/b\.js/); assert.match(r.stderr, /no desactives|do not switch off/);
  });

  test(`${idioma}: H-09 distingue decisiones y requisitos aunque project.json ponga otras carpetas`, () => {
    const d = proyecto(n, { '.claude/hooks/project.json': JSON.stringify({ agreements: ['docs/reglas', 'docs/decisiones'], approved: 'tests/protected-tests.yaml' }),
      'docs/reglas/COM-009.md': '---\nid: COM-009\nis-governed-by: ADR-003\n---\n# Tope\n\nLo cumple src/a.js\n', 'docs/decisiones/003-tope.md': '# ADR-003: el tope va en el servidor\n\nTexto.\n' });
    const t = JSON.parse(lanza(n, 'H-09', n.afecta, d, { tool_name: 'Read', tool_input: { file_path: path.join(d, 'src/a.js') } }).stdout).hookSpecificOutput.additionalContext;
    assert.ok(t.indexOf('docs/decisiones/003-tope.md') >= 0 && t.indexOf('docs/decisiones/003-tope.md') < t.indexOf('docs/reglas/COM-009.md'), t);
    assert.match(t, /COM-009\.md \((no sale|not listed)/);
  });

  test(`${idioma}: H-02 pregunta por lo ratificado y deja pasar lo demás`, () => {
    const d = proyecto(n);
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: f } }).decision;
    for (const f of ['cases/COM-001.json', 'cases/NUEVO.json', 'Cases/COM-001.json', 'src/../cases/COM-001.json', 'specs/COM-001.md', 'tests/a.test.mjs', `${n.protegidas}-tests.yaml`, `${n.protegidas}/x.mjs`, n.constitucion, '.claude/settings.json']) assert.equal(e(path.join(d, f)), 'pregunta', f);
    for (const f of ['src/a.js', 'src/nuevo/b.js', 'specs/COM-002.md', 'specs/COM-003.md', 'tests/b.test.mjs', 'tests/nueva.test.mjs', n.docRelevo, 'src/cases/x.js']) assert.equal(e(path.join(d, f)), 'deja', f);
    fs.symlinkSync(path.join(d, 'cases'), path.join(d, 'atajo'));
    assert.equal(e(path.join(d, 'atajo/COM-001.json')), 'bloquea');
    assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { notebook_path: path.join(d, 'cases/n.ipynb') } }).decision, 'pregunta');
  });

  test(`${idioma}: H-02 y H-08 reconocen una ficha ratificada en su cabecera, con el «status: ratified» del modelo 3.0`, () => {
    const ficha = (estado) => `---\nid: FR-018\n${estado}\nversion: 2\n---\n\nTexto del requisito.\n`;
    const d = proyecto(n, { 'specs/juego/FR-018.md': ficha('status: ratified'), 'specs/juego/FR-019.md': ficha('estado: ratificado'), 'specs/juego/FR-020.md': ficha('status: "approved"'),
      'specs/juego/FR-021.md': ficha('status: proposed'), 'specs/juego/FR-022.md': ficha('estado: propuesto'),
      'specs/juego/FR-023.md': ficha('status: ratified-old'), 'specs/juego/FR-024.md': ficha('status: proposed') + '\nEjemplo:\n\nstatus: ratified\n' });
    const edita = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    const ordena = (f) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command: `sed -i 's/200/250/' ${f}` } }).decision;
    for (const x of ['018']) { const f = `specs/juego/FR-${x}.md`; assert.equal(edita(f), 'pregunta', f); assert.equal(ordena(f), 'pregunta', f); }
    for (const x of ['019', '020', '021', '022', '023', '024']) { const f = `specs/juego/FR-${x}.md`; assert.equal(edita(f), 'deja', f); assert.equal(ordena(f), 'deja', f); }
  });

  test(`${idioma}: H-02 y H-08 leen el inventario de pruebas aprobadas con «test:», y una entrada sin ella (también la «prueba:» del 2.10) bloquea`, () => {
    const inv = (t) => proyecto(n, { [`${n.protegidas}-tests.yaml`]: t });
    const edita = (d, f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    const ordena = (d, f) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command: `echo x > ${f}` } }).decision;
    const formas = {
      ingles: '- requirement: FR-018\n  revision: r1\n  test: tests/a.test.mjs\n  value: 200\n  owner: reglas\n- requirement: FR-019\n  test: tests/b.test.mjs\n'
    };
    for (const [nombre, texto] of Object.entries(formas)) {
      const d = inv(texto);
      assert.equal(edita(d, 'src/a.js'), 'deja', nombre);
      assert.equal(edita(d, 'tests/a.test.mjs'), 'pregunta', nombre);
      assert.equal(edita(d, 'tests/b.test.mjs'), 'pregunta', nombre);
      assert.equal(ordena(d, 'src/a.js'), 'deja', nombre);
      assert.equal(ordena(d, 'tests/b.test.mjs'), 'pregunta', nombre);
    }
    assert.equal(edita(inv('- requisito: FR-018\n  prueba: tests/a.test.mjs\n'), 'src/a.js'), 'bloquea');
    const roto = inv('- requirement: FR-018\n  test: tests/a.test.mjs\n- requirement: FR-019\n  value: 3\n');
    assert.equal(edita(roto, 'src/a.js'), 'bloquea');
  });

  test(`${idioma}: H-02 admite una prueba que cubre varios casos y protege esa prueba`, () => {
    const par = ['requirement', 'case'];
    const inventario = `- ${par[0]}: FR-001\n  ${par[1]}: FR-001-C01\n  test: tests/a.test.mjs\n  value: 32\n- ${par[0]}: FR-001\n  ${par[1]}: FR-001-C02\n  test: tests/a.test.mjs\n  value: 212\n`;
    const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: inventario });
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    assert.equal(e('tests/a.test.mjs'), 'pregunta');
    assert.equal(e('tests/b.test.mjs'), 'deja');
    assert.equal(e('src/a.js'), 'deja');
    assert.equal(e(`${n.protegidas}-tests.yaml`), 'pregunta');
    // La misma prueba escrita dos veces sin pareja de requisito y caso tampoco es un error.
    const sin = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- test: tests/a.test.mjs\n- test: tests/a.test.mjs\n` });
    assert.equal(lanza(n, 'H-02', n.proteger, sin, { tool_input: { file_path: path.join(sin, 'src/a.js') } }).decision, 'deja');
  });

  test(`${idioma}: H-02 no se deja engañar por un inventario con claves o rutas escritas de otra forma`, () => {
    const [R, C, T] = ['requirement', 'case', 'test'];
    const a = `- ${R}: FR-001\n  ${C}: C01\n  ${T}: tests/a.test.mjs\n`;
    const malos = {
      'clave entre comillas': a + `- ${R}: FR-001\n  "${C}": C01\n  ${T}: tests/b.test.mjs\n`,
      'espacio antes de los dos puntos': a + `- ${R}: FR-001\n  ${C} : C01\n  ${T}: tests/b.test.mjs\n`,
      'claves del 2.10': a + `- requisito: FR-001\n- caso: C01\n  prueba: tests/b.test.mjs\n`,
      'dos pruebas en una entrada y ninguna en la siguiente': `- ${R}: FR-001\n  ${T}: tests/a.test.mjs\n  ${T}: tests/b.test.mjs\n- ${R}: FR-002\n`,
      'dos casos en la misma entrada': `- ${R}: FR-001\n  ${C}: C01\n  ${C}: C02\n  ${T}: tests/a.test.mjs\n`,
      'comillas mal cerradas': `- ${R}: FR-001\n  ${T}: "tests/a.test.mjs\n`,
      'caso sin requisito': `- ${C}: C01\n  ${T}: tests/a.test.mjs\n`
    };
    for (const [nombre, inventario] of Object.entries(malos)) {
      const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: inventario });
      assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { file_path: path.join(d, 'src/a.js') } }).decision, 'bloquea', nombre);
    }
    // Una ruta escrita como «./tests/a.test.mjs», con barras repetidas o con «..» protege la misma prueba.
    for (const ruta of ['./tests/a.test.mjs', 'tests//a.test.mjs']) {
      const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${C}: C01\n  ${T}: ${ruta}\n- ${R}: FR-001\n  ${C}: C02\n  ${T}: '${ruta}'\n` });
      const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
      assert.equal(e('tests/a.test.mjs'), 'pregunta', ruta);
      assert.equal(e('tests/b.test.mjs'), 'deja', ruta);
    }
    // Una entrada con «..» invalida el inventario: normalizarla protegería otro fichero.
    const con = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: src/../tests/a.test.mjs\n` });
    assert.equal(lanza(n, 'H-02', n.proteger, con, { tool_input: { file_path: path.join(con, 'src/a.js') } }).decision, 'bloquea');
    // Un inventario antiguo, sin caso, sigue valiendo.
    const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${T}: tests/a.test.mjs\n  rule: COM-001\n- ${R}: FR-002\n  ${T}: "tests/b.test.mjs" # comisión\n` });
    assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, 'tests/b.test.mjs') } }).decision, 'pregunta');
  });

  test(`${idioma}: H-02 admite el inventario vacío «[]» y protege el enlace y el destino de una prueba que es un enlace`, () => {
    const [R, C, T] = ['requirement', 'case', 'test'];
    for (const vacio of ['[]\n', '# sin pruebas todavía\n\n[]\n']) {
      const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: vacio });
      const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
      assert.equal(e('src/a.js'), 'deja', vacio);
      assert.equal(e('tests/a.test.mjs'), 'deja', vacio);
      assert.equal(e(`${n.protegidas}-tests.yaml`), 'pregunta', vacio);
    }
    const mezcla = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `[]\n- ${T}: tests/a.test.mjs\n` });
    assert.equal(lanza(n, 'H-02', n.proteger, mezcla, { tool_input: { file_path: path.join(mezcla, 'src/a.js') } }).decision, 'bloquea');
    // El inventario nombra un enlace a una prueba: pasar por el enlace bloquea y el destino queda protegido.
    const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${C}: C01\n  ${T}: tests/enlace.test.mjs\n` });
    fs.symlinkSync(path.join(d, 'tests/a.test.mjs'), path.join(d, 'tests/enlace.test.mjs'));
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    // Una entrada del inventario que pasa por un enlace invalida el inventario y lo dice; el inventario sigue pudiéndose arreglar.
    const r = lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, 'src/a.js') } });
    assert.equal(r.decision, 'bloquea'); assert.match(r.stderr, /tests\/enlace\.test\.mjs/);
    assert.equal(e(`${n.protegidas}-tests.yaml`), 'pregunta');
    // Un enlace que sale del proyecto, o que lleva a una carpeta, bloquea.
    const fuera = fs.mkdtempSync(path.join(os.tmpdir(), 'fuera '));
    fs.writeFileSync(path.join(fuera, 'x.test.mjs'), '');
    for (const destino of [path.join(fuera, 'x.test.mjs'), path.join(d, 'src')]) {
      const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: tests/mal.test.mjs\n` });
      fs.symlinkSync(destino, path.join(m, 'tests/mal.test.mjs'));
      assert.equal(lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } }).decision, 'bloquea', destino);
    }
  });

  test(`${idioma}: H-02 decide el proyecto con la ruta pedida (un enlace a otro repositorio) y no admite «[]» mezclado con entradas`, () => {
    const [R, T] = ['requirement', 'test'];
    const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: tests/enlace.test.mjs\n` });
    // El destino está en otro repositorio, con su propio .git y sin inventario.
    const otro = fs.mkdtempSync(path.join(os.tmpdir(), 'otro repositorio '));
    fs.mkdirSync(path.join(otro, '.git'));
    fs.writeFileSync(path.join(otro, 'x.test.mjs'), '');
    fs.symlinkSync(path.join(otro, 'x.test.mjs'), path.join(d, 'tests/enlace.test.mjs'));
    // El inventario manda aunque el destino salga del proyecto: ese enlace se rechaza, no se deja editar.
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    assert.notEqual(e('tests/enlace.test.mjs'), 'deja');
    // Un enlace dentro del proyecto a un fichero protegido también bloquea.
    const d2 = proyecto(n);
    fs.symlinkSync(path.join(d2, 'cases/COM-001.json'), path.join(d2, 'src/atajo.json'));
    const e2 = (f) => lanza(n, 'H-02', n.proteger, d2, { tool_name: 'Edit', tool_input: { file_path: path.join(d2, f) } }).decision;
    assert.equal(e2('src/atajo.json'), 'bloquea');
    for (const mezcla of [`- ${T}: tests/a.test.mjs\n[]\n`, `[]\n- ${T}: tests/a.test.mjs\n`, `- ${T}: tests/a.test.mjs\n  []\n`, '[]\n[]\n']) {
      const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: mezcla });
      assert.equal(lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } }).decision, 'bloquea', mezcla);
    }
  });

  test(`${idioma}: H-02 bloquea siempre una ruta que sale del proyecto por un enlace, de fichero o de carpeta`, () => {
    const [T] = ['test'];
    const b = fs.mkdtempSync(path.join(os.tmpdir(), 'repositorio B '));
    fs.mkdirSync(path.join(b, '.git')); fs.mkdirSync(path.join(b, 'cases')); fs.mkdirSync(path.join(b, 'otra'));
    fs.writeFileSync(path.join(b, 'cases/x.json'), '{}'); fs.writeFileSync(path.join(b, 'otra/libre.js'), '');
    const a = proyecto(n);
    fs.symlinkSync(path.join(b, 'cases/x.json'), path.join(a, 'src/atajo.json'));
    fs.symlinkSync(b, path.join(a, 'tests/otro'));
    const e = (f, env) => lanza(n, 'H-02', n.proteger, a, { tool_name: 'Edit', tool_input: { file_path: path.join(a, f) } }, env);
    for (const f of ['src/atajo.json', 'tests/otro/cases/x.json', 'tests/otro/otra/libre.js', 'tests/otro/nuevo.js']) {
      const r = e(f);
      assert.equal(r.decision, 'bloquea', f);
      assert.match(r.stderr, /enlace|link/, f);
    }
    // Un enlace que se queda dentro del proyecto sigue protegiendo lo que protege el destino.
    assert.equal(e('src/a.js').decision, 'deja');
    // «[]» seguido de una nota tampoco se acepta después de una entrada, y solo con la nota vale como inventario vacío.
    const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${T}: tests/a.test.mjs\n[] # nada\n` });
    assert.equal(lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } }).decision, 'bloquea');
    const v = proyecto(n, { [`${n.protegidas}-tests.yaml`]: '[] # sin pruebas todavía\n' });
    assert.equal(lanza(n, 'H-02', n.proteger, v, { tool_input: { file_path: path.join(v, 'src/a.js') } }).decision, 'deja');
  });

  test(`${idioma}: H-02 con la raíz del entorno: desde una subcarpeta y con un enlace roto que apunta fuera`, () => {
    const b = fs.mkdtempSync(path.join(os.tmpdir(), 'repositorio B '));
    fs.mkdirSync(path.join(b, '.git')); fs.mkdirSync(path.join(b, 'src')); fs.writeFileSync(path.join(b, 'src/libre.js'), '');
    const a = proyecto(n);
    fs.mkdirSync(path.join(a, '.git'));
    fs.symlinkSync(b, path.join(a, 'tests/otro'));
    // El destino de este enlace no existe todavía, pero su carpeta sí.
    fs.symlinkSync(path.join(b, 'src/nuevo.js'), path.join(a, 'src/nuevo.js'));
    const SIN = { CLAUDE_PROJECT_DIR: undefined };
    const desde = (cwd, f) => lanza(n, 'H-02', n.proteger, a, { cwd: path.join(a, cwd), tool_input: { file_path: f } }, SIN);
    // Sin variable, el proyecto es el de la carpeta de trabajo (A/src), no el repositorio al que lleva el enlace.
    for (const f of ['../tests/otro/src/libre.js', '../tests/otro/nueva/x.js']) {
      const r = desde('src', f);
      assert.equal(r.decision, 'bloquea', f);
      assert.match(r.stderr, /enlace|link/, f);
    }
    assert.equal(desde('src', 'nuevo.js').decision, 'bloquea');
    assert.equal(desde('src', 'otro-nuevo.js').decision, 'deja');
    // Lo mismo con la variable del entorno.
    const e = (f) => lanza(n, 'H-02', n.proteger, a, { tool_name: 'Edit', tool_input: { file_path: path.join(a, f) } }).decision;
    assert.equal(e('src/nuevo.js'), 'bloquea');
    assert.equal(e('tests/otro/nueva/x.js'), 'bloquea');
  });

  test(`${idioma}: H-02 no sigue enlaces simbólicos: «..» detrás de un enlace, enlace a un destino protegido y enlace dentro de un worktree`, () => {
    const a = proyecto(n);
    const b = fs.mkdtempSync(path.join(os.tmpdir(), 'repositorio B '));
    fs.mkdirSync(path.join(b, 'src')); fs.writeFileSync(path.join(b, 'src/a.js'), '');
    const e = (f) => lanza(n, 'H-02', n.proteger, a, { tool_name: 'Edit', tool_input: { file_path: f } });
    // 1. «..» detrás de un enlace: léxicamente es src/a.js, físicamente es el de otro sitio.
    fs.mkdirSync(path.join(a, 'tests/x'), { recursive: true });
    fs.symlinkSync(path.join(b, 'src'), path.join(a, 'tests/x/enlace'));
    for (const f of [`${a}/tests/x/enlace/../a.js`, `${a}/tests/x/enlace/../../../src/a.js`, 'tests/x/enlace/../a.js']) {
      const r = e(f); assert.equal(r.decision, 'bloquea', f); assert.match(r.stderr, /enlace|link/, f);
    }
    // 2. Un enlace relativo a un destino protegido del propio proyecto.
    fs.symlinkSync('../cases/COM-001.json', path.join(a, 'src/atajo.json'));
    const r2 = e(path.join(a, 'src/atajo.json')); assert.equal(r2.decision, 'bloquea'); assert.match(r2.stderr, /enlace|link/);
    assert.equal(e(path.join(a, 'cases/COM-001.json')).decision, 'pregunta');
    // 3. Un enlace dentro de un worktree del proyecto.
    const w = path.join(a, 'copias/x');
    fs.mkdirSync(path.join(w, 'src'), { recursive: true }); fs.mkdirSync(path.join(w, '.git'));
    fs.symlinkSync(b, path.join(w, 'src/fuera'));
    fs.writeFileSync(path.join(w, 'src/libre.js'), '');
    for (const f of [`${w}/src/fuera/a.js`, `${w}/src/fuera`]) assert.equal(e(f).decision, 'bloquea', f);
    assert.equal(e(`${w}/src/libre.js`).decision, 'deja');
    // Una ruta con «.» y barras repetidas dentro del proyecto sigue valiendo.
    assert.equal(e(`${a}//src/./nuevo.js`).decision, 'deja');
    assert.equal(e(`${a}/src/../cases/COM-001.json`).decision, 'pregunta');
  });

  test(`${idioma}: H-02 con un submódulo no pierde lo del padre, y desde otra copia de trabajo una ruta relativa se recorre desde su carpeta`, () => {
    const [R, T] = ['requirement', 'test'];
    // 1. tests/mod/ y specs/mod/ tienen su propio .git, pero el proyecto principal protege esos ficheros.
    const a = proyecto(n, { 'tests/mod/a.mjs': '', 'tests/mod/libre.mjs': '', 'specs/mod/M-001.md': `# M-001\n\n${n.estado}\n`, 'specs/mod/M-002.md': `# M-002\n\n${n.borrador}\n`,
      [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: tests/mod/a.mjs\n` });
    fs.mkdirSync(path.join(a, 'tests/mod/.git')); fs.mkdirSync(path.join(a, 'specs/mod/.git'));
    const e = (f) => lanza(n, 'H-02', n.proteger, a, { tool_name: 'Edit', tool_input: { file_path: path.join(a, f) } }).decision;
    assert.equal(e('tests/mod/a.mjs'), 'pregunta');
    assert.equal(e('specs/mod/M-001.md'), 'pregunta');
    assert.equal(e('tests/mod/libre.mjs'), 'deja');
    assert.equal(e('specs/mod/M-002.md'), 'deja');
    // 2. Con CLAUDE_PROJECT_DIR=A y trabajando en B (otra copia de trabajo), «../src/a.js» es el de B y es libre.
    const A = proyecto(n); const B = proyecto(n);
    fs.mkdirSync(path.join(B, '.git')); fs.mkdirSync(path.join(B, 'lib'));
    const desde = (f) => lanza(n, 'H-02', n.proteger, A, { cwd: path.join(B, 'lib'), tool_input: { file_path: f } });
    assert.equal(desde('../src/a.js').decision, 'deja');
    assert.equal(desde('../cases/COM-001.json').decision, 'pregunta');
    assert.equal(desde(path.join(B, 'src/a.js')).decision, 'deja');
  });

  test(`${idioma}: H-02 une lo que protegen todos los repositorios que contienen la ruta, también los de otra copia, y admite «..» en una ruta absoluta legítima`, () => {
    const [R, T] = ['requirement', 'test'];
    const A = proyecto(n);
    const B = proyecto(n, { 'tests/mod/a.mjs': '', 'tests/mod/libre.mjs': '', 'lib/x.js': '', [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: tests/mod/a.mjs\n` });
    fs.mkdirSync(path.join(B, '.git')); fs.mkdirSync(path.join(B, 'tests/mod/.git'));
    const desde = (f) => lanza(n, 'H-02', n.proteger, A, { cwd: path.join(B, 'lib'), tool_input: { file_path: f } });
    // Con el proyecto A y trabajando en B, el submódulo de B no hace perder el inventario de B.
    assert.equal(desde('../tests/mod/a.mjs').decision, 'pregunta');
    assert.equal(desde('../tests/mod/libre.mjs').decision, 'deja');
    assert.equal(desde(path.join(B, 'tests/mod/a.mjs')).decision, 'pregunta');
    // Una ruta absoluta con «..» que no pasa por enlaces es legítima.
    assert.equal(desde(`${B}/lib/../src/a.js`).decision, 'deja');
    assert.equal(desde(`${B}/lib/../cases/COM-001.json`).decision, 'pregunta');
    assert.equal(lanza(n, 'H-02', n.proteger, B, { tool_input: { file_path: `${B}/lib/../tests/mod/a.mjs` } }).decision, 'pregunta');
    // Pero un enlace por debajo de la raíz de su repositorio sigue bloqueando.
    fs.symlinkSync(path.join(B, 'src'), path.join(B, 'lib/enlace'));
    assert.equal(desde(`${B}/lib/enlace/../src/a.js`).decision, 'bloquea');
  });

  test(`${idioma}: H-02 en Codex solo cuenta las cabeceras en la columna 0; el inventario configurado admite barras invertidas; la ancla vale en Windows`, () => {
    const parche = (...lineas) => `*** Begin Patch\n${lineas.join('\n')}\n*** End Patch`;
    const SIN = { CLAUDE_PROJECT_DIR: undefined };
    const d = proyecto(n);
    const ed = (patch) => lanza(n, 'H-02', n.proteger, d, { session_id: 's', turn_id: 't', cwd: d, hook_event_name: 'PreToolUse', tool_name: 'apply_patch', tool_input: { command: patch } }, SIN).decision;
    for (const contenido of [' *** Update File: cases/COM-001.json', '+*** Update File: cases/COM-001.json', '-*** Add File: cases/COM-001.json', ' *** Move to: cases/x.json']) {
      assert.equal(ed(parche('*** Update File: src/a.js', '@@', contenido, '+x')), 'deja', contenido);
    }
    assert.equal(ed(parche('*** Update File: src/a.js', '@@', ' hola', '*** Move to: cases/x.json')), 'bloquea');
    // La lista de pruebas configurada con barras invertidas, y con barras invertidas dentro de ella.
    const [R, T, K] = ['requirement', 'test', 'approved'];
    const c = proyecto(n, { 'tests/lista.yaml': `- ${R}: FR-009\n  ${T}: tests\\b.test.mjs\n` });
    fs.mkdirSync(path.join(c, '.claude/hooks'), { recursive: true });
    fs.writeFileSync(path.join(c, '.claude/hooks', n.config), JSON.stringify({ [K]: 'tests\\lista.yaml' }));
    const e = (f) => lanza(n, 'H-02', n.proteger, c, { tool_name: 'Edit', tool_input: { file_path: path.join(c, f) } }).decision;
    assert.equal(e('tests/b.test.mjs'), 'pregunta');
    assert.equal(e('tests/nueva.test.mjs'), 'deja');
    // El ancla de una ruta absoluta de Windows parte de su raíz («C:\\») y no la repite.
    const fuente = fs.readFileSync(path.join(n.dir('H-02'), n.proteger + '.mjs'), 'utf8');
    const nombre = idioma === 'en' ? 'anchorOf' : 'anclaDe';
    const cuerpo = new RegExp(`function ${nombre}\\([\\s\\S]*?\\n}\\n`).exec(fuente)[0];
    const ancla = new Function(`${cuerpo}; return ${nombre};`)();
    const existe = (p) => ['C:\\repo', 'C:\\repo\\tests', 'C:\\repo\\lib'].includes(p);
    const r1 = ancla('C:\\repo\\tests\\a.mjs', existe, path.win32);
    assert.deepEqual(Object.values(r1), ['C:\\repo\\tests', 'a.mjs']);
    const r2 = ancla('C:\\repo\\lib\\..\\src\\a.js', existe, path.win32);
    assert.deepEqual(Object.values(r2), ['C:\\repo\\lib', '..\\src\\a.js']);
    const r3 = ancla('/repo/tests/a.mjs', (p) => p === '/repo' || p === '/repo/tests', path.posix);
    assert.deepEqual(Object.values(r3), ['/repo/tests', 'a.mjs']);
  });

  test(`${idioma}: H-02 lee el estado solo en la cabecera y en la columna 0, con o sin BOM; el inventario admite «---» y rechaza entradas con «..» tras un enlace`, () => {
    const [R, T] = ['requirement', 'test'];
    const ficha = (cabecera, cuerpo = 'texto') => `---\n${cabecera}\n---\n${cuerpo}\n`;
    const d = proyecto(n, {
      'specs/anidada.md': ficha('status: ratified\nrevision_anterior:\n  status: proposed'),
      'specs/anidada-inversa.md': ficha('revision_anterior:\n  status: ratified\nstatus: proposed'),
      'specs/bom.md': '\uFEFF' + ficha('status: proposed', 'status: ratified'),
      'specs/bom-ratificada.md': '\uFEFF' + ficha('status: ratified'),
      'specs/cuerpo.md': ficha('title: x', 'status: ratified'),
      'specs/sin-cabecera.md': 'Status: ratified\n'
    });
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    assert.equal(e('specs/anidada.md'), 'pregunta');
    assert.equal(e('specs/anidada-inversa.md'), 'deja');
    assert.equal(e('specs/bom.md'), 'deja');
    assert.equal(e('specs/bom-ratificada.md'), 'pregunta');
    assert.equal(e('specs/cuerpo.md'), 'deja');
    assert.equal(e('specs/sin-cabecera.md'), 'pregunta');
    // El marcador de documento YAML, con o sin comentario, en la primera línea útil.
    for (const inv of [`--- # Pruebas aprobadas\n- ${R}: FR-001\n  ${T}: tests/a.test.mjs\n`, `---\n[]\n`, `# nota\n---\n- ${T}: tests/a.test.mjs\n`]) {
      const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: inv });
      assert.equal(lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } }).decision, 'deja', inv);
    }
    for (const inv of [`---\n---\n- ${T}: tests/a.test.mjs\n`, `- ${T}: tests/a.test.mjs\n---\n`]) {
      const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: inv });
      assert.equal(lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } }).decision, 'bloquea', inv);
    }
    // «tests/actual» es un enlace: «tests/actual/../a.test.mjs» no vale y el mensaje nombra la entrada.
    const m = proyecto(n, { [`${n.protegidas}-tests.yaml`]: `- ${R}: FR-001\n  ${T}: tests/actual/../a.test.mjs\n` });
    fs.symlinkSync(path.join(m, 'src'), path.join(m, 'tests/actual'));
    const r = lanza(n, 'H-02', n.proteger, m, { tool_input: { file_path: path.join(m, 'src/a.js') } });
    assert.equal(r.decision, 'bloquea'); assert.match(r.stderr, /tests\/actual\/\.\.\/a\.test\.mjs/);
  });

  test(`${idioma}: H-02 sobre la base de conformidad del modelo (dos casos en el mismo fichero de prueba)`, () => {
    // Se copia fuera del repositorio: si este vive dentro de una carpeta protegida (un worktree en .claude/worktrees/), H-02 protegería también README.md.
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'conformidad '));
    fs.cpSync(path.join(RAIZ, 'docs/propuestas/modelo-de-datos/conformidad', idioma === 'es' ? 'base-es' : 'base-en'), d, { recursive: true });
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    assert.equal(e(`${n.protegidas}/FR-001.test.mjs`), 'pregunta');
    assert.equal(e(`${n.protegidas}-tests.yaml`), 'pregunta');
    assert.equal(e('README.md'), 'deja');
  });

  test(`${idioma}: H-02 bloquea si no puede comprobarlo`, () => {
    const par = ['requirement', 'case'];
    for (const malo of [`- ${par[0]}: FR-001\n  ${par[1]}: FR-001-C01\n  test: tests/a.test.mjs\n- ${par[0]}: FR-001\n  ${par[1]}: FR-001-C01\n  test: tests/b.test.mjs\n`, `- test: tests/no-existe.mjs\n`, '- regla: COM-001\n']) {
      const d = proyecto(n, { [`${n.protegidas}-tests.yaml`]: malo });
      assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { file_path: path.join(d, 'src/a.js') } }).decision, 'bloquea', malo);
      // El inventario roto se tiene que poder arreglar.
      assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { file_path: path.join(d, `${n.protegidas}-tests.yaml`) } }).decision, 'pregunta');
    }
    const d = proyecto(n);
    for (const malo of ['', 'no es json', { tool_input: {} }]) assert.equal(lanza(n, 'H-02', n.proteger, d, malo).decision, 'bloquea');
  });

  test(`${idioma}: H-08 pregunta si Git va a saltarse las comprobaciones del proyecto`, () => {
    const d = proyecto(n);
    const o = (command) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command } }).decision;
    for (const c of ['git commit --no-verify -m "x"', 'git commit -n -m x', 'git commit -anm x', 'git commit --no-veri -m x', 'git -C . commit -m x --no-verify', 'git push --no-verify', 'npm test && git push origin main --no-verify', 'git merge --no-verify otra', 'git -c core.hooksPath=/dev/null commit -m x', 'git config core.hooksPath /dev/null'])
      assert.equal(o(c), 'pregunta', c);
    for (const c of ['git commit -m "quita --no-verify"', 'git commit -m --no-verify', 'git commit -am x', 'git commit -m "x" -- -n', 'git push -n', 'git log -n 3', 'git merge -n otra', 'git config --get core.hooksPath', 'echo "git commit --no-verify"'])
      assert.equal(o(c), 'deja', c);
  });
  test(`${idioma}: H-08 pregunta por las órdenes que pueden cambiar lo ratificado`, () => {
    const d = proyecto(n);
    const o = (command) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command } }).decision;
    for (const c of ["sed -i 's/3/4/' cases/COM-001.json", 'echo {} > cases/COM-001.json', 'cat x >> specs/COM-001.md', 'rm -r cases', 'cd cases && rm COM-001.json', `mv a ${d}/cases/b`, 'git checkout HEAD~1 -- cases/', 'git rm tests/a.test.mjs', 'node -e "fs.writeFileSync(\'cases/a\',1)"', 'npm test; rm cases/COM-001.json', 'cat a | tee cases/COM-001.json', 'find cases -delete', 'FOO=1 rm cases/x', 'rm .claude/settings.json', `rm ${n.protegidas}-tests.yaml`,
      'git restore .', 'git checkout -- .', 'git reset --hard', 'git stash', 'git clean -fd', 'rm -rf *', 'rm -rf .', 'find . -name "*.json" -delete', 'git show --output=cases/a.json HEAD:cases/a.json', 'rm specs/COM-001.md', 'rm -r specs', 'for f in cases/*.json; do rm "$f"; done', 'for f in cases/*.json; do sed -i s/3/4/ "$f"; done', 'if [ -f cases/COM-001.json ]; then rm cases/COM-001.json; fi', 'sed -n 1p cases/COM-001.json > cases/COM-001.json', 'sed -n -i 1p cases/COM-001.json', 'sort -o cases/COM-001.json cases/COM-001.json', 'sed -i s/a/b/ specs/*.md', 'sed -i s/a/b/ specs/COM-002.md specs/COM-001.md']) assert.equal(o(c), 'pregunta', c);
    for (const c of ['npm test', 'cat cases/COM-001.json', 'grep -r tope cases specs | head -5', 'git diff cases/', 'git add cases/COM-001.json && git commit -m "x"', 'ls cases 2>/dev/null', 'cat cases/a 2>&1 | wc -l', 'rm src/a.js', 'rm tests/b.test.mjs', 'mkdir showcases', 'node scripts/mover.mjs datos fuentes',
      'cd cases && cat COM-001.json', 'for f in specs/COM-001.md cases/COM-001.json; do echo "== $f"; tail -c 200 "$f" | od -c; done', 'if [ -f cases/COM-001.json ]; then cat cases/COM-001.json; fi', 'sed -n 1,5p cases/COM-001.json', 'sort cases/COM-001.json | uniq | cut -c1-20', 'for f in src/*.js; do rm "$f"; done', 'sed -i s/a/b/ specs/COM-002.md', 'echo x > specs/COM-003.md', 'git checkout otra-rama', 'git stash list', 'find . -name "*.js"', 'rm src/*.tmp', 'npx eslint .', 'git add . && git commit -m "cambia cases/"']) assert.equal(o(c), 'deja', c);
    // Si el agente ya está dentro de una carpeta protegida, la orden no la nombra.
    const en = (cwd, command) => lanza(n, 'H-08', n.terminal, d, { cwd: path.join(d, cwd), tool_input: { command } }).decision;
    assert.equal(en('cases', 'rm COM-001.json'), 'pregunta'); assert.equal(en('cases', 'cat COM-001.json'), 'deja'); assert.equal(en('src', 'rm a.js'), 'deja');
    for (const malo of ['no es json', { tool_input: {} }]) assert.equal(lanza(n, 'H-08', n.terminal, d, malo).decision, 'bloquea');
  });

  test(`${idioma}: H-09 reconoce el título inglés del modelo y el anterior`, () => {
    for (const titulo of ['How it is checked', 'Verification']) {
      const d = proyecto(n, { 'adr/ADR-003.md': `# ADR-003\n\n## Decision\n\nUse src/a.js.\n\n## ${titulo}\n\nRun the boundary test.\n` });
      const r = lanza(n, 'H-09', n.afecta, d, { tool_name: 'Read', tool_input: { file_path: path.join(d, 'src/a.js') } });
      assert.match(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /(?:Cómo se comprueba|How it is checked): Run the boundary test\./);
    }
  });

  test(`${idioma}: H-09 enseña los requisitos, las decisiones y los contratos que nombran el fichero, y no bloquea nunca`, () => {
    const d = proyecto(n, { 'src/juego/bolas.js': '', 'src/pantalla/b.js': '', 'specs/juego/FR-018.md': '---\nid: FR-018\nrelations:\n  is-governed-by: ADR-003\n  implemented_by: src/juego/bolas.js\n---\nComo mucho, 200 bolas.\n',
      'adr/003-tope.md': '# ADR-003\n\nEl tope se aplica al crear las bolas.\n', 'adr/030-otra.md': 'Otra cosa.', 'contracts/estructura.json': '{"partes":{"juego":["src/juego/**"]}}' });
    const pide = (f) => lanza(n, 'H-09', n.afecta, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } });
    const r = pide('src/juego/bolas.js'), t = JSON.parse(r.stdout).hookSpecificOutput;
    assert.equal(r.status, 0); assert.equal(t.hookEventName, 'PreToolUse'); assert.equal(t.permissionDecision, undefined);
    for (const x of ['specs/juego/FR-018.md', ': Como mucho, 200 bolas.', 'adr/003-tope.md: El tope se aplica', 'contracts/estructura.json']) assert.ok(t.additionalContext.includes(x), x);
    assert.ok(!t.additionalContext.includes('030-otra'));
    assert.match(JSON.parse(pide('src/juego/nuevo.js').stdout).hookSpecificOutput.additionalContext, /estructura\.json/);
    for (const f of ['src/pantalla/b.js', 'specs/juego/FR-018.md', 'cases/COM-001.json']) assert.equal(pide(f).stdout, '', f);
    for (const malo of ['', 'no es json', { tool_input: {} }]) assert.equal(lanza(n, 'H-09', n.afecta, d, malo).status, 0);
  });

  test(`${idioma}: H-09 dice si el requisito tiene prueba aprobada, enseña de una decisión qué se decidió y cómo se comprueba, y relaciona un fichero citado sin carpeta`, () => {
    const largo = 'Estado: aceptada. ' + 'Se habló mucho antes de decidir. '.repeat(12);
    const d = proyecto(n, { 'src/juego/bolas.js': '', 'src/juego/partida.js': '',
      'specs/juego/FR-018.md': '---\nid: FR-018\nimplemented_by: src/juego/bolas.js\n---\nComo mucho, 200 bolas.\n',
      'specs/juego/FR-019.md': '---\nid: FR-019\nis-governed-by: ADR-003\n---\nCódigo en `partida.js`. La partida termina sin vidas.\n',
      'specs/juego/FR-180.md': '---\nid: FR-180\n---\nOtra cosa, en otro.partida.js y en src/otra/partida.js.\n',
      'adr/003-sin-reloj.md': `# ADR-003\n\n${largo}\n\n## Decisión\n\nEl juego no usa reloj.\n\n## Cómo se comprueba\n\n### En local\n\nCon una regla de ESLint.\n\n## Descartado\n\nNada.\n`,
      'adr/004-sin-vigilante.md': '# ADR-004\n\n## Decision\n\nTodo pasa por src/juego/bolas.js.\n',
      [n.protegidas + '-tests.yaml']: '- requirement: FR-018\n  value: 200\n- requirement: FR-0190 # FR-019 todavía no\n  description: Se parece a FR-019\n', 'specs/carpeta.md/x.txt': '' });
    const pide = (f) => JSON.parse(lanza(n, 'H-09', n.afecta, d, { tool_input: { file_path: path.join(d, f) } }).stdout).hookSpecificOutput.additionalContext;
    const bolas = pide('src/juego/bolas.js'), partida = pide('src/juego/partida.js');
    assert.match(bolas, /FR-018\.md \((sale en tests\/protected-tests\.yaml: tiene prueba aprobada|listed in tests\/protected-tests\.yaml: it has an approved test)\): Como mucho/);
    assert.match(bolas, /004-sin-vigilante\.md: Todo pasa por src\/juego\/bolas\.js\. (No tiene un apartado «Cómo se comprueba»|It has no \"How it is checked\" section)\./);
    assert.match(partida, /FR-019\.md \((no sale en tests\/protected-tests\.yaml: sin prueba aprobada|not listed in tests\/protected-tests\.yaml: no approved test)\) \((lo cita solo por el nombre|names it only by its name)/);
    assert.match(partida, /003-sin-reloj\.md: El juego no usa reloj\. (Cómo se comprueba|How it is checked): En local: Con una regla de ESLint\./);
    assert.ok(!partida.includes('Se habló mucho') && !partida.includes('FR-180') && !partida.includes('Descartado'));
  });

  test(`${idioma}: H-03 pasa las pruebas al editar código y cuenta el fallo`, () => {
    const pk = (t) => ({ 'package.json': JSON.stringify({ scripts: { test: t } }) });
    const bien = proyecto(n, pk('node -e ""')), mal = proyecto(n, pk('node -e "console.log(\'esperaba 25\');process.exit(1)"'));
    const e = (d, f) => lanza(n, 'H-03', n.editar, d, { tool_input: { file_path: path.join(d, f) } });
    assert.equal(e(bien, 'src/a.js').status, 0);
    const r = e(mal, 'src/a.js'); assert.equal(r.status, 2); assert.match(r.stderr, /esperaba 25/);
    assert.equal(e(mal, 'README.md').status, 0);
    assert.equal(e(proyecto(n), 'src/a.js').status, 2); // sin package.json no se calla
    assert.equal(lanza(n, 'H-03', n.editar, bien, 'no es json').status, 2);
  });

  test(`${idioma}: H-04 avisa y, si se le dice el cambio en curso, no deja terminar`, () => {
    const d = proyecto(n, { [`changes/tope/${n.tareas}`]: '- [x] hecha\n- [ ] escribir la prueba\n- [ ] publicar la nota\n' });
    const a = lanza(n, 'H-04', n.pend, d, {}); assert.equal(a.status, 0); assert.match(JSON.parse(a.stdout).systemMessage, /2/);
    assert.equal(lanza(n, 'H-04', n.pend, proyecto(n), {}).stdout, '');
    const e = (cambio) => lanza(n, 'H-04', n.pend, d, {}, { [n.env]: cambio });
    assert.ok(!devuelve(e(''))); assert.match(JSON.parse(e('').stdout).systemMessage, /2/);
    // Sin la lista de tareas no se sabe qué queda: deja terminar y lo dice.
    const sinLista = e('no-existe'); assert.ok(!devuelve(sinLista)); assert.match(JSON.parse(sinLista.stdout).systemMessage, /changes\/no-existe\/tasks\.md/);
    // Si insiste sin cerrar ninguna tarea, puede parar y se avisa a la persona; si cierra alguna, sigue.
    const otra = (activo) => lanza(n, 'H-04', n.pend, d, { session_id: path.basename(d), stop_hook_active: activo }, { [n.env]: 'tope' });
    assert.ok(devuelve(otra(false))); const para = otra(true); assert.equal(para.status, 0); assert.match(JSON.parse(para.stdout).systemMessage, /publicar la nota/);
    const lista = path.join(d, `changes/tope/${n.tareas}`), antes = fs.readFileSync(lista, 'utf8');
    fs.writeFileSync(lista, antes.replace('- [ ] publicar', '- [x] publicar')); assert.ok(devuelve(otra(true))); fs.writeFileSync(lista, antes);
    const r = e('tope'); assert.ok(devuelve(r)); assert.match(JSON.parse(r.stdout).reason, /escribir la prueba/);
    fs.mkdirSync(path.join(d, '.claude'), { recursive: true });
    fs.writeFileSync(path.join(d, n.aplaz), 'tope: publicar\n'); assert.ok(devuelve(e('tope')));
    fs.writeFileSync(path.join(d, n.aplaz), 'tope: publicar\ntope: escribir la prueba\n'); assert.equal(e('tope').stdout, '');
    // Una casilla sin texto cuenta como abierta y no se lleva la línea siguiente.
    fs.writeFileSync(lista, '- [ ]\n- [x] hecha\n'); const vacia = e('tope'); assert.ok(devuelve(vacia)); assert.doesNotMatch(JSON.parse(vacia.stdout).reason, /hecha/);
  });

  test(`${idioma}: H-06 y H-07 anotan el punto de trabajo, con Git y sin él`, () => {
    const d = proyecto(n, { [`changes/tope/${n.tareas}`]: '- [ ] escribir la prueba\n' });
    assert.equal(lanza(n, 'H-06', n.relevo, d, {}).status, 0);
    spawnSync('git', ['init', '-q', '-b', 'main'], { cwd: d });
    assert.equal(lanza(n, 'H-07', n.relevo, d, {}).status, 0);
    const t = fs.readFileSync(path.join(d, n.punto), 'utf8');
    assert.match(t, new RegExp(n.conoce)); assert.match(t, /main/); assert.match(t, /src\//); assert.match(t, /tope: escribir la prueba/);
  });

  test(`${idioma}: si el agente pasa a otra copia del repositorio, se vigila esa`, () => {
    const d = proyecto(n, { [`changes/tope/${n.tareas}`]: '- [x] hecha\n' });
    const copia = proyecto(n, { '.git': 'gitdir: otra', [`changes/tope/${n.tareas}`]: '- [ ] de la copia\n', 'package.json': JSON.stringify({ scripts: { test: 'node -e "process.exit(1)"' } }) });
    const dentro = path.join(d, '.claude/worktrees/x'); fs.mkdirSync(path.dirname(dentro), { recursive: true }); fs.cpSync(copia, dentro, { recursive: true });
    for (const c of [copia, dentro]) {
      const e = (f) => lanza(n, 'H-02', n.proteger, d, { cwd: c, tool_input: { file_path: path.join(c, f) } }).decision;
      assert.equal(e('cases/COM-001.json'), 'pregunta'); assert.equal(e('tests/a.test.mjs'), 'pregunta');
      // Dentro de .claude/ del proyecto, lo del padre no se pierde: se pregunta por todo.
      assert.equal(e('src/a.js'), c === dentro ? 'pregunta' : 'deja');
      const o = (command) => lanza(n, 'H-08', n.terminal, d, { cwd: c, tool_input: { command } }).decision;
      assert.equal(o('rm tests/a.test.mjs'), 'pregunta'); assert.equal(o('rm src/a.js'), 'deja');
      assert.equal(lanza(n, 'H-03', n.editar, d, { cwd: c, tool_input: { file_path: path.join(c, 'src/a.js') } }).status, 2);
      assert.match(lanza(n, 'H-04', n.pend, d, { cwd: c }).stdout, /1/);
      assert.ok(devuelve(lanza(n, 'H-04', n.pend, d, { cwd: c, session_id: path.basename(c) }, { [n.env]: 'tope' })));
      lanza(n, 'H-06', n.relevo, d, { cwd: c }); assert.ok(fs.existsSync(path.join(c, n.punto)));
    }
    assert.ok(!fs.existsSync(path.join(d, n.punto)));
  });
}

// Lo que el proyecto tiene distinto va en .claude/hooks/project.json, sin tocar los programas; las claves son las mismas en los dos idiomas.
Object.assign(N.es, { config: 'project.json', k: { protegido: 'protected', carpetas: 'folders', ficheros: 'files', alEmpezar: 'onStart', codigo: 'code', pruebas: 'tests', cambios: 'changes', tareas: 'tasks', nota: 'note', acuerdos: 'agreements', aprobadas: 'approved', noEsCodigo: 'notCode' } });
Object.assign(N.en, { config: 'project.json', k: { protegido: 'protected', carpetas: 'folders', ficheros: 'files', alEmpezar: 'onStart', codigo: 'code', pruebas: 'tests', cambios: 'changes', tareas: 'tasks', nota: 'note', acuerdos: 'agreements', aprobadas: 'approved', noEsCodigo: 'notCode' } });

for (const [idioma, n] of Object.entries(N)) {
  const k = n.k;
  const fichaConfig = (d, contenido) => {
    fs.mkdirSync(path.join(d, '.claude/hooks'), { recursive: true });
    fs.writeFileSync(path.join(d, '.claude/hooks', n.config), typeof contenido === 'string' ? contenido : JSON.stringify(contenido));
  };
  const edita = (d, f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } });
  const ordena = (d, command) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command } });

  test(`${idioma}: H-02 y H-08 protegen las carpetas de la configuración y dejan de proteger las que se quitan`, () => {
    const d = proyecto(n);
    fichaConfig(d, { [k.protegido]: { [k.carpetas]: ['src/'] } });
    assert.equal(edita(d, 'src/a.js').decision, 'pregunta');
    assert.equal(edita(d, 'cases/COM-001.json').decision, 'deja');
    assert.equal(edita(d, `${n.protegidas}/x.mjs`).decision, 'deja');
    assert.equal(ordena(d, 'rm src/a.js').decision, 'pregunta');
    assert.equal(ordena(d, 'rm cases/COM-001.json').decision, 'deja');
    // Los ficheros que la configuración no menciona siguen con su valor por defecto.
    assert.equal(edita(d, n.constitucion).decision, 'pregunta');
    assert.equal(ordena(d, `rm ${n.constitucion}`).decision, 'pregunta');
    // Una ruta con «./» o barras repetidas protege lo mismo que escrita limpia.
    for (const carpeta of ['cases/./', 'cases//', './cases', 'cases\\']) {
      fichaConfig(d, { [k.protegido]: { [k.carpetas]: [carpeta] } });
      assert.equal(edita(d, 'cases/COM-001.json').decision, 'pregunta', carpeta);
      assert.equal(ordena(d, 'rm cases/COM-001.json').decision, 'pregunta', carpeta);
      assert.equal(edita(d, 'src/a.js').decision, 'deja', carpeta);
    }
    fichaConfig(d, { [k.protegido]: { [k.ficheros]: ['docs/otro.md'] } });
    assert.equal(edita(d, 'docs/otro.md').decision, 'pregunta');
    assert.equal(edita(d, n.constitucion).decision, 'deja');
    assert.equal(edita(d, 'cases/COM-001.json').decision, 'pregunta');
  });

  test(`${idioma}: .claude/ sigue protegida aunque la configuración no la nombre`, () => {
    const d = proyecto(n);
    const rutaConfig = `.claude/hooks/${n.config}`;
    for (const c of [{ [k.protegido]: { [k.carpetas]: [] } }, { [k.protegido]: { [k.carpetas]: ['src/'], [k.ficheros]: [] } }, {}]) {
      fichaConfig(d, c);
      assert.equal(edita(d, rutaConfig).decision, 'pregunta');
      assert.equal(edita(d, '.claude/hooks/' + n.proteger + '.mjs').decision, 'pregunta');
      assert.equal(ordena(d, `rm ${rutaConfig}`).decision, 'pregunta');
      assert.equal(ordena(d, `sed -i s/a/b/ ${rutaConfig}`).decision, 'pregunta');
    }
  });

  test(`${idioma}: con una configuración rota, H-02 y H-08 bloquean y H-01 y H-09 avisan sin fallar`, () => {
    const malas = ['esto no es json', '[]', { [k.protegido]: 'cases/' }, { [k.protegido]: { [k.carpetas]: 'cases/' } }, { [k.protegido]: { [k.carpetas]: [3] } }, { [k.protegido]: { [k.ficheros]: ['../fuera'] } },
      { [k.protegido]: { [k.carpetas]: ['/etc'] } }, { [k.protegido]: { [k.carpetas]: [''] } }, { [k.protegido]: { [k.carpetas]: ['.'] } }];
    for (const [i, mala] of malas.entries()) {
      const d = proyecto(n);
      fichaConfig(d, mala);
      const e = edita(d, 'src/a.js');
      assert.equal(e.decision, 'bloquea', JSON.stringify(mala));
      assert.match(e.stderr, new RegExp(n.config.replace('.', '\\.')));
      if (typeof mala === 'object' && !Array.isArray(mala)) assert.match(e.stderr, /protected/);
      const o = ordena(d, 'ls');
      assert.equal(o.decision, 'bloquea', JSON.stringify(mala));
      assert.match(o.stderr, new RegExp(n.config.replace('.', '\\.')));
      // La configuración rota se puede arreglar: editar .claude/ no se bloquea, se pregunta.
      assert.equal(edita(d, `.claude/hooks/${n.config}`).decision, 'pregunta');
      if (i > 1) continue; // H-01 y H-09 solo avisan de las claves que leen: aquí, de un JSON que no es un objeto.
      const h9 = lanza(n, 'H-09', n.afecta, d, { tool_input: { file_path: path.join(d, 'src/a.js') } });
      assert.equal(h9.status, 0); assert.match(h9.stderr, new RegExp(n.config.replace('.', '\\.')));
      const h1 = lanza(n, 'H-01', n.inicio, d, {});
      assert.equal(h1.status, 0); assert.match(h1.stderr, new RegExp(n.config.replace('.', '\\.'))); assert.match(h1.stdout, /Regla uno/);
    }
    // Una clave con el tipo mal no estropea las demás: H-01 sigue con su valor por defecto para esa y usa las buenas de otro hook.
    const d = proyecto(n);
    fichaConfig(d, { [k.alEmpezar]: 'docs/x.md', [k.acuerdos]: ['specs'] });
    const h1 = lanza(n, 'H-01', n.inicio, d, {});
    assert.equal(h1.status, 0); assert.match(h1.stderr, new RegExp(k.alEmpezar)); assert.match(h1.stdout, /Regla uno/);
    // Una expresión regular que no compila es un error.
    fichaConfig(d, { [k.codigo]: '(' });
    const h3 = lanza(n, 'H-03', n.editar, d, { tool_input: { file_path: path.join(d, 'src/a.js') } });
    assert.match(h3.stderr, new RegExp(k.codigo));
  });

  test(`${idioma}: H-03 usa la orden de pruebas y el patrón de código de la configuración`, () => {
    const d = proyecto(n, { 'src/x.py': '' });
    const edit = (f) => lanza(n, 'H-03', n.editar, d, { tool_input: { file_path: path.join(d, f) } });
    fichaConfig(d, { [k.pruebas]: 'node -e "process.exit(3)"' });
    assert.equal(edit('src/a.js').decision, 'bloquea');
    assert.equal(edit('src/x.py').decision, 'deja');
    fichaConfig(d, { [k.pruebas]: 'node -e "process.exit(3)"', [k.codigo]: '\\.py$' });
    assert.equal(edit('src/a.js').decision, 'deja');
    assert.equal(edit('src/x.py').decision, 'bloquea');
    fichaConfig(d, { [k.pruebas]: 'node -e "process.exit(0)"', [k.codigo]: '\\.py$' });
    assert.equal(edit('src/x.py').decision, 'deja');
    // Unos minutos que no caben en un plazo de Node se rechazan con un aviso y se usan los de por defecto.
    fichaConfig(d, { [k.pruebas]: 'node -e "process.exit(0)"', minutes: 1e100 });
    const largo = edit('src/x.py');
    assert.equal(largo.decision, 'deja'); assert.match(largo.stderr, /minut/);
  });

  test(`${idioma}: H-01 lee la lista de ficheros de la configuración`, () => {
    const d = proyecto(n, { 'notas/extra.md': 'Nota extra' });
    fichaConfig(d, { [k.alEmpezar]: ['notas/extra.md'] });
    const r = lanza(n, 'H-01', n.inicio, d, {});
    assert.equal(r.status, 0); assert.match(r.stdout, /Nota extra/); assert.doesNotMatch(r.stdout, /Regla uno/); assert.equal(r.stderr, '');
  });

  test(`${idioma}: H-04 y H-06 usan cambios, tareas y nota de la configuración`, () => {
    const d = proyecto(n, { 'trabajo/uno/pendiente.md': '- [ ] algo\n- [x] hecho\n', ['changes/tope/' + n.tareas]: '- [ ] no cuenta\n' });
    fichaConfig(d, { [k.cambios]: 'trabajo', [k.tareas]: 'pendiente.md', [k.nota]: 'otra/nota.md' });
    const a = lanza(n, 'H-04', n.pend, d, {});
    assert.equal(a.status, 0); assert.match(JSON.parse(a.stdout).systemMessage, /trabajo\/: 1/);
    const e = lanza(n, 'H-04', n.pend, d, { session_id: 'config-' + path.basename(d) }, { [n.env]: 'uno' });
    assert.ok(devuelve(e)); assert.match(JSON.parse(e.stdout).reason, /trabajo\/uno\/pendiente\.md/);
    lanza(n, 'H-06', n.relevo, d, {});
    assert.ok(fs.existsSync(path.join(d, 'otra/nota.md'))); assert.ok(!fs.existsSync(path.join(d, n.punto)));
    assert.match(fs.readFileSync(path.join(d, 'otra/nota.md'), 'utf8'), /uno: algo/);
    assert.doesNotMatch(fs.readFileSync(path.join(d, 'otra/nota.md'), 'utf8'), /no cuenta/);
  });

  test(`${idioma}: H-09 usa acuerdos, aprobadas y noEsCodigo de la configuración`, () => {
    const d = proyecto(n, { 'src/juego/bolas.js': '', 'specs/juego/FR-018.md': '---\nid: FR-018\n---\nCódigo en src/juego/bolas.js.\n', 'contracts/estructura.json': '{"partes":{"juego":["src/juego/**"]}}', 'otras/aprobadas.yaml': '- FR-018\n' });
    const pide = (f = 'src/juego/bolas.js') => lanza(n, 'H-09', n.afecta, d, { tool_name: 'Read', tool_input: { file_path: path.join(d, f) } });
    const contexto = (r) => (r.stdout ? JSON.parse(r.stdout).hookSpecificOutput.additionalContext : '');
    assert.match(contexto(pide()), /FR-018/); assert.match(contexto(pide()), /contracts\/estructura\.json/);
    fichaConfig(d, { [k.aprobadas]: 'otras/aprobadas.yaml' });
    assert.match(contexto(pide()), /otras\/aprobadas\.yaml/);
    fichaConfig(d, { [k.acuerdos]: ['contracts'] });
    assert.doesNotMatch(contexto(pide()), /FR-018/); assert.match(contexto(pide()), /contracts\/estructura\.json/);
    fichaConfig(d, { [k.noEsCodigo]: '^src/' });
    assert.equal(pide().stdout, '');
  });
}

// Codex: las mismas piezas con las entradas reales de Codex (herramienta apply_patch con el parche en tool_input.command, herramienta Bash, sin CLAUDE_PROJECT_DIR).
for (const [idioma, n] of Object.entries(N)) {
  const k = n.k;
  const SIN = { CLAUDE_PROJECT_DIR: undefined };
  const parche = (...lineas) => `*** Begin Patch\n${lineas.join('\n')}\n*** End Patch`;
  const codex = (d, tool_name, tool_input, hook_event_name = 'PreToolUse') => ({ session_id: '01a28899', turn_id: '01a28899', cwd: d, hook_event_name, model: 'gpt-6.3-astra', permission_mode: 'default', tool_name, tool_input, tool_use_id: 'exec-8614a69c' });
  const edita = (d, patch, env = SIN) => lanza(n, 'H-02', n.proteger, d, codex(d, 'apply_patch', { command: patch }), env);
  const ordena = (d, command, env = SIN) => lanza(n, 'H-08', n.terminal, d, codex(d, 'Bash', { command }), env);
  const config = (d, carpeta, contenido) => {
    fs.mkdirSync(path.join(d, carpeta, 'hooks'), { recursive: true });
    fs.writeFileSync(path.join(d, carpeta, 'hooks', n.config), JSON.stringify(contenido));
  };

  test(`${idioma}: Codex, H-02 lee las rutas del parche: bloquea lo protegido, nombra cuáles y deja pasar lo libre`, () => {
    const d = proyecto(n);
    const protegido = edita(d, parche('*** Update File: cases/COM-001.json', '@@', '-{}', '+{"valor":2}'));
    assert.equal(protegido.decision, 'bloquea'); assert.match(protegido.stderr, /cases\/COM-001\.json/); assert.equal(protegido.stdout, '');
    assert.equal(edita(d, parche('*** Update File: src/a.js', '@@', '-', '+// x')).decision, 'deja');
    assert.equal(edita(d, parche('*** Add File: src/nuevo.js', '+x')).decision, 'deja');
    // Si alguna ruta está protegida, se protege la llamada entera, y el mensaje nombra solo las protegidas.
    const mezcla = edita(d, parche('*** Update File: src/a.js', '@@', '-', '+x', '*** Delete File: cases/COM-001.json', '*** Update File: specs/COM-001.md', '@@', '-a', '+b'));
    assert.equal(mezcla.decision, 'bloquea'); assert.match(mezcla.stderr, /cases\/COM-001\.json, specs\/COM-001\.md/); assert.ok(!mezcla.stderr.includes('src/a.js'));
    // Mover un fichero libre a una carpeta protegida también se protege.
    assert.equal(edita(d, parche('*** Update File: src/a.js', '*** Move to: cases/a.js', '@@', '-', '+x')).decision, 'bloquea');
    // Con rutas absolutas y desde otra carpeta de trabajo.
    assert.equal(edita(d, parche(`*** Update File: ${path.join(d, 'cases/COM-001.json')}`, '@@', '-a', '+b')).decision, 'bloquea');
  });

  test(`${idioma}: Codex, un parche sin rutas reconocibles: H-02 bloquea, H-03 y H-09 no hacen nada`, () => {
    const d = proyecto(n);
    const vacio = parche('@@', '-a', '+b');
    assert.equal(edita(d, vacio).decision, 'bloquea');
    assert.equal(lanza(n, 'H-03', n.editar, d, codex(d, 'apply_patch', { command: vacio }, 'PostToolUse'), SIN).status, 0);
    const r = lanza(n, 'H-09', n.afecta, d, codex(d, 'apply_patch', { command: vacio }), SIN);
    assert.equal(r.status, 0); assert.equal(r.stdout, '');
  });

  test(`${idioma}: sin CLAUDE_PROJECT_DIR H-02 y H-08 bloquean con código 2 y el motivo`, () => {
    const d = proyecto(n);
    const sin = ordena(d, 'rm cases/COM-001.json');
    assert.equal(sin.decision, 'bloquea'); assert.equal(sin.stdout, ''); assert.match(sin.stderr, /cases/); assert.match(sin.stderr, idioma === 'es' ? /no puede preguntarte desde un hook/ : /cannot ask you from a hook/);
    assert.equal(ordena(d, 'ls src').decision, 'deja');
    assert.equal(ordena(d, 'echo x >> .codex/hooks/' + n.config).decision, 'bloquea');
    assert.equal(ordena(d, 'sed -i "" s/a/b/ specs/COM-001.md').decision, 'bloquea');
  });

  test(`${idioma}: la configuración puede estar en .codex/hooks/; si están las dos, H-02 y H-08 bloquean`, () => {
    const d = proyecto(n);
    config(d, '.codex', { [k.protegido]: { [k.carpetas]: ['src/'] } });
    assert.equal(edita(d, parche('*** Update File: src/a.js', '@@', '-', '+x')).decision, 'bloquea');
    assert.equal(edita(d, parche('*** Update File: cases/COM-001.json', '@@', '-', '+x')).decision, 'deja');
    assert.equal(ordena(d, 'rm src/a.js').decision, 'bloquea');
    assert.equal(edita(d, parche('*** Update File: .codex/hooks/' + n.config, '@@', '-', '+x')).decision, 'bloquea');
    config(d, '.claude', { [k.protegido]: { [k.carpetas]: ['specs/'] } });
    const dos = edita(d, parche('*** Update File: src/a.js', '@@', '-', '+x'));
    assert.equal(dos.decision, 'bloquea'); assert.match(dos.stderr, /\.codex\/hooks/);
    assert.equal(ordena(d, 'ls src').decision, 'bloquea');
    // Los que no protegen avisan y siguen con los valores por defecto.
    assert.equal(lanza(n, 'H-09', n.afecta, d, codex(d, 'Bash', { command: 'cat src/a.js' }), SIN).status, 0);
    assert.match(lanza(n, 'H-01', n.inicio, d, { cwd: d }, SIN).stderr, /\.codex\/hooks/);
  });

  test(`${idioma}: Codex, H-01 y H-04 a H-07 toman la carpeta del cwd de la entrada`, () => {
    const d = proyecto(n, { [`changes/tope/${n.tareas}`]: '- [ ] algo\n' });
    const r = lanza(n, 'H-01', n.inicio, d, { cwd: d, hook_event_name: 'SessionStart', source: 'startup' }, SIN);
    assert.equal(r.status, 0); assert.match(r.stdout, /Regla uno/);
    assert.match(lanza(n, 'H-04', n.pend, d, codex(d, undefined, undefined, 'Stop'), SIN).stdout, /1/);
  });

  test(`${idioma}: Codex, H-03 tras una orden de terminal pasa las pruebas si ha cambiado código`, () => {
    const git = (d, ...a) => spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: d, encoding: 'utf8' });
    const d = proyecto(n, { 'package.json': JSON.stringify({ scripts: { test: 'node -e "console.log(\'fallo visible 77\');process.exit(1)"' } }), '.claude/hooks/x': '' });
    git(d, 'init', '-q'); git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'base');
    const despues = () => lanza(n, 'H-03', n.editar, d, codex(d, 'Bash', { command: 'sed -i "" s/a/b/ src/a.js' }, 'PostToolUse'), SIN);
    assert.equal(despues().status, 0); // nada ha cambiado: no hace nada
    fs.writeFileSync(path.join(d, 'src/a.js'), 'export const a = 2;\n');
    const mal = despues(); assert.equal(mal.status, 2); assert.match(mal.stderr, /fallo visible 77/); assert.match(mal.stderr, /src\/a\.js/);
    fs.writeFileSync(path.join(d, 'package.json'), JSON.stringify({ scripts: { test: 'node -e ""' } }));
    assert.equal(despues().status, 0); // las pruebas pasan y se anota
    fs.writeFileSync(path.join(d, 'package.json'), JSON.stringify({ scripts: { test: 'node -e "process.exit(1)"' } }));
    assert.equal(despues().status, 0); // no hay código nuevo desde que pasaron
    fs.writeFileSync(path.join(d, 'src/b.js'), 'export const b = 1;\n');
    assert.equal(despues().status, 2); // código nuevo: se vuelve a comprobar
    // Con Claude Code y la variable, igual; sin Git no hace nada.
    const sinGit = proyecto(n, { 'package.json': JSON.stringify({ scripts: { test: 'node -e "process.exit(1)"' } }) });
    assert.equal(lanza(n, 'H-03', n.editar, sinGit, codex(sinGit, 'Bash', { command: 'ls' }, 'PostToolUse'), SIN).status, 0);
    // Con un parche que toca código, las pruebas se pasan aunque no haya Git.
    assert.equal(lanza(n, 'H-03', n.editar, sinGit, codex(sinGit, 'apply_patch', { command: parche('*** Update File: src/a.js', '@@', '-', '+x') }, 'PostToolUse'), SIN).status, 2);
  });

  test(`${idioma}: H-09 da primero las decisiones y nombra los documentos que no caben`, () => {
    const mas = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [`specs/juego/FR-1${String(i).padStart(2, '0')}.md`, `---\nid: FR-1${String(i).padStart(2, '0')}\n---\nAfecta a src/uno.js.\n`]));
    const d = proyecto(n, { 'src/uno.js': '', ...mas, 'adr/007-guardar.md': '# Guardar\n\n## Decisión\n\nSe guarda en src/uno.js antes de contestar.\n' });
    const texto = JSON.parse(lanza(n, 'H-09', n.afecta, d, codex(d, 'Bash', { command: 'cat src/uno.js' }), SIN).stdout).hookSpecificOutput.additionalContext;
    const lineas = texto.split('\n').filter((l) => l.startsWith('- '));
    assert.equal(lineas.length, 13); assert.match(lineas[0], /^- adr\/007-guardar\.md: Se guarda/);
    for (const f of Object.keys(mas)) assert.ok(texto.includes(f), f);
    assert.match(lineas[12], /FR-111\.md, .*FR-114\.md\.$/);
  });

  test(`${idioma}: Codex, H-09 da el contexto al nombrar ficheros en una orden de terminal o en un parche (como mucho tres)`, () => {
    const d = proyecto(n, { 'src/juego/bolas.js': '', 'src/uno.js': '', 'src/dos.js': '', 'src/tres.js': '', 'specs/juego/FR-018.md': '---\nid: FR-018\n---\nComo mucho, 200 bolas. Código en src/juego/bolas.js, src/uno.js, src/dos.js y src/tres.js.\n' });
    const pide = (tool_name, tool_input) => lanza(n, 'H-09', n.afecta, d, codex(d, tool_name, tool_input), SIN);
    const r = pide('Bash', { command: `cat src/juego/bolas.js | head -20` });
    assert.equal(r.status, 0); assert.match(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /FR-018\.md/);
    assert.equal(pide('Bash', { command: 'ls src' }).stdout, '');
    assert.equal(pide('Bash', { command: 'cat specs/juego/FR-018.md' }).stdout, '');
    assert.equal(pide('Bash', { command: 'cat src/no-existe.js' }).stdout, '');
    const tres = JSON.parse(pide('Bash', { command: 'cat src/juego/bolas.js src/uno.js src/dos.js src/tres.js' }).stdout).hookSpecificOutput.additionalContext;
    assert.equal((tres.match(/Antes de cambiar|Before changing/g) || []).length, 3);
    const p = JSON.parse(pide('apply_patch', { command: parche('*** Update File: src/uno.js', '@@', '-', '+x') }).stdout).hookSpecificOutput.additionalContext;
    assert.match(p, /src\/uno\.js/);
  });

  test(`${idioma}: ask solo si es Claude con certeza: con la variable heredada pero con turn_id (Codex) H-02 y H-08 bloquean con 2`, () => {
    const d = proyecto(n);
    const heredada = { CLAUDE_PROJECT_DIR: d };
    const parcheCasos = parche('*** Update File: cases/COM-001.json', '@@', '-a', '+b');
    const e = edita(d, parcheCasos, heredada);
    assert.equal(e.decision, 'bloquea'); assert.equal(e.stdout, ''); assert.match(e.stderr, /cases\/COM-001\.json/);
    const o = ordena(d, 'rm cases/COM-001.json', heredada);
    assert.equal(o.decision, 'bloquea'); assert.equal(o.stdout, '');
    // Sin turn_id (Claude Code), con la variable, sigue preguntando.
    const claude = (nombre, id, tool_name, tool_input) => lanza(n, id, nombre, d, { session_id: 's', cwd: d, hook_event_name: 'PreToolUse', tool_name, tool_input }, heredada);
    assert.equal(claude(n.proteger, 'H-02', 'Edit', { file_path: path.join(d, 'cases/COM-001.json') }).decision, 'pregunta');
    assert.equal(claude(n.terminal, 'H-08', 'Bash', { command: 'rm cases/COM-001.json' }).decision, 'pregunta');
  });

  test(`${idioma}: H-08 respeta las comillas al partir la orden y no confunde ejecutar una prueba con cambiarla`, () => {
    const d = proyecto(n);
    const t = (c) => ordena(d, c).decision;
    for (const c of ["rg -n 'a|b' .claude", 'grep "x;y" cases/COM-001.json', "echo '$(rm cases/COM-001.json)'", "grep -c 'a && b' cases/COM-001.json",
      `node --test tests/a.test.mjs`, `node --test tests/a.test.mjs tests/b.test.mjs`]) assert.equal(t(c), 'deja', c);
    for (const c of ['echo "a" | tee cases/COM-001.json', 'echo "$(rm cases/COM-001.json)"', 'echo "$(ls | rm cases/COM-001.json)"', 'echo `rm cases/COM-001.json`', 'rm "cases/COM-001.json"', "rm 'cases/COM-001.json'",
      'echo "a;b"; rm cases/COM-001.json', "echo 'x' && rm cases/COM-001.json", 'node --test tests/a.test.mjs > tests/a.test.mjs', 'node -e "1" tests/a.test.mjs', 'node --eval 1 --test tests/a.test.mjs',
      'node --test --test-update-snapshots tests/a.test.mjs', 'node --test --watch tests/a.test.mjs', 'node -r ./x.js --test tests/a.test.mjs', 'node --import ./x.mjs --test tests/a.test.mjs', 'node -p 1 tests/a.test.mjs']) assert.equal(t(c), 'bloquea', c);
  });

  test(`${idioma}: H-08 ejecutar un fichero protegido no es cambiarlo`, () => {
    const d = proyecto(n, { comprobar: '#!/bin/sh\n', 'scripts/comprobar.mjs': '' });
    fs.mkdirSync(path.join(d, '.claude/hooks'), { recursive: true });
    fs.writeFileSync(path.join(d, '.claude/hooks', n.config), JSON.stringify({ [k.protegido]: { [k.carpetas]: ['cases/'], [k.ficheros]: ['comprobar', 'scripts/comprobar.mjs'] } }));
    const t = (c) => ordena(d, c).decision;
    for (const c of ['./comprobar', 'node scripts/comprobar.mjs', 'bash comprobar --rapido', 'sh ./comprobar', 'npm test', 'npm run comprobar', 'npm run comprobar -- --rapido', '"./comprobar"'.replace(/"/g, '')]) assert.equal(t(c), 'deja', c);
    for (const c of ['./comprobar > cases/x.json', './comprobar cases/', 'bash -c "rm cases/x.json"', 'cp x comprobar', 'node -e "1" scripts/comprobar.mjs', 'node --eval 1 scripts/comprobar.mjs', 'bash comprobar cases/', 'npm run comprobar cases/', 'cd cases && ./comprobar', 'node -r ./x.js scripts/comprobar.mjs', 'echo hola > comprobar']) assert.equal(t(c), 'bloquea', c);
  });

  test(`${idioma}: Codex, tras la revisión: cabecera de parche con sangría, cwd en una subcarpeta, cambios ya preparados con git add y ficheros borrados`, () => {
    const git = (d, ...a) => spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: d, encoding: 'utf8' });
    const d = proyecto(n, { 'package.json': JSON.stringify({ scripts: { test: 'node -e "console.log(\'fallo visible 88\');process.exit(1)"' } }), '.claude/hooks/x': '' });
    git(d, 'init', '-q'); git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'base');
    // Una línea sangrada es contenido del bloque, no una cabecera.
    assert.equal(edita(d, parche('*** Update File: src/a.js', '@@', '-', '+x', '  *** Update File: cases/COM-001.json', '@@', '-a', '+b')).decision, 'deja');
    // Con el cwd en una subcarpeta y sin la variable de Claude Code, la raíz es la del repositorio: lo protegido sigue protegido.
    const desdeCases = lanza(n, 'H-02', n.proteger, d, codex(path.join(d, 'cases'), 'apply_patch', { command: parche('*** Update File: COM-001.json', '@@', '-a', '+b') }), SIN);
    assert.equal(desdeCases.decision, 'bloquea'); assert.match(desdeCases.stderr, /cases\/COM-001\.json/);
    const ordenDesdeCases = lanza(n, 'H-08', n.terminal, d, codex(path.join(d, 'cases'), 'Bash', { command: 'rm COM-001.json' }), SIN);
    assert.equal(ordenDesdeCases.decision, 'bloquea');
    // Un cambio que ya está preparado con git add sigue contando.
    fs.writeFileSync(path.join(d, 'src/a.js'), 'export const a = 3;\n'); git(d, 'add', 'src/a.js');
    assert.equal(lanza(n, 'H-03', n.editar, d, codex(d, 'Bash', { command: 'sed -i "" s/a/b/ src/a.js && git add src/a.js' }, 'PostToolUse'), SIN).status, 2);
    // Un parche que borra código no intenta dar formato a lo borrado y pasa las pruebas.
    assert.equal(lanza(n, 'H-03', n.editar, d, codex(d, 'apply_patch', { command: parche('*** Delete File: src/borrado.js') }, 'PostToolUse'), SIN).status, 2);
  });
  // Hallazgos de las pruebas de la factoría (HOOKS.md, 41 casos): la orden se compara con las rutas protegidas ya normalizadas.
  test(`${idioma}: H-08 normaliza rutas, sigue los «cd» y entiende comodines con prefijo dentro de lo protegido`, () => {
    const d = proyecto(n, { 'tests/otro.txt': '', 'src/script.sh': '', 'proyecto/placeholder': '' });
    const nombreD = path.basename(d);
    spawnSync('git', ['init', '-q'], { cwd: d });
    const claude = (c, cwd = d) => lanza(n, 'H-08', n.terminal, d, { session_id: 's', cwd, hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command: c } }).decision;
    const peligrosas = [
      ['./tests/./a.test.mjs', 'echo x > ./tests/./a.test.mjs'],
      ['tests//a.test.mjs', 'echo x > tests//a.test.mjs'],
      ['../<proyecto>/tests/a.test.mjs', `echo x > ../${nombreD}/tests/a.test.mjs`, 'src'],
      ['cd tests && echo >', 'cd tests && echo x > a.test.mjs'],
      ['cd ./tests/ ; sed -i', "cd ./tests/ ; sed -i 's/a/b/' a.test.mjs"],
      ['cd tests && rm', 'cd tests && rm a.test.mjs'],
      ['cd tests && mv', 'cd tests && mv ../src/a.js a.test.mjs'],
      ['cd tests && cp', 'cd tests && cp ../src/a.js a.test.mjs'],
      ['cd tests && tee', 'cd tests && echo x | tee a.test.mjs'],
      ['cd tests && truncate', 'cd tests && truncate -s 0 a.test.mjs'],
      ['cd tests && rm * (comodín)', 'cd tests && rm *'],
      ['tests/* con rm', 'rm tests/*'],
      ['tests/a* con rm', 'rm tests/a*'],
      ['./tests/* con rm -rf', 'rm -rf ./tests/*'],
      ['tests/*.mjs con sed -i', "sed -i 's/a/b/' tests/*.mjs"],
      ['mv hacia tests/*', 'mv src/a.js tests/*'],
      ['rm desde src con ..', 'rm ../tests/a.test.mjs', 'src'],
      ['rm hacia cases/*', 'rm cases/*']
    ];
    for (const [nombre, c, sub] of peligrosas) {
      const cwd = sub ? path.join(d, sub) : d;
      assert.equal(claude(c, cwd), 'pregunta', `Claude: ${nombre}`);
      assert.equal(lanza(n, 'H-08', n.terminal, d, codex(cwd, 'Bash', { command: c }), SIN).decision, 'bloquea', `Codex: ${nombre}`);
    }
    // Lo que no se puede saber leyendo la orden sigue pasando (variables, scripts, rutas construidas, comodín en una carpeta intermedia).
    for (const c of ['F=tests/a.test.mjs; echo x > "$F"', 'bash src/script.sh', "node -e \"require('fs').writeFileSync('te'+'sts/a.test.mjs','x')\"", 'echo x > te*/a.test.mjs']) assert.equal(claude(c), 'deja', c);
    // Y no hay falsos positivos nuevos.
    for (const c of ['./comprobar', 'node --test tests/b.test.mjs', "rg -n 'a|b' tests", 'cat tests/b.test.mjs', 'ls tests', 'cd tests && ls', 'cd tests && echo x > otro.txt', 'rm tests/b.test.mjs', 'echo x > tests/nuevo.txt', 'ls tests/*', 'cat ./tests/./a.test.mjs', 'rm src/*', 'cd src && echo x > z.txt', 'rm ../tests/b.test.mjs']) assert.equal(claude(c), 'deja', c);
    assert.equal(claude('ls ../' + nombreD + '/tests', path.join(d, 'src')), 'deja');
  });
  test(`${idioma}: H-04 con las tareas ilegibles deja parar, y lo dice en stderr y como systemMessage`, () => {
    const d = proyecto(n, {});
    fs.mkdirSync(path.join(d, 'changes/tope', n.tareas), { recursive: true });
    const r = lanza(n, 'H-04', n.pend, d, { session_id: 'ilegible-' + path.basename(d) }, { [n.env]: 'tope' });
    assert.equal(r.status, 0);
    assert.ok(!devuelve(r), 'no devuelve el trabajo');
    assert.match(JSON.parse(r.stdout).systemMessage, /H-04/);
    assert.match(r.stderr, /H-04/);
  });

  test(`${idioma}: H-08 borrar o mover una carpeta que contiene algo protegido cuenta; leerla o buscar en ella no`, () => {
    const d = proyecto(n, { 'tests/tmp/x.txt': '', 'src/z.js': '' });
    spawnSync('git', ['init', '-q'], { cwd: d });
    const claude = (c) => lanza(n, 'H-08', n.terminal, d, { session_id: 's', cwd: d, hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command: c } }).decision;
    const codexo = (c) => ordena(d, c).decision;
    for (const c of ['rm -rf tests', 'rm -r ./tests/', 'mv tests viejo', 'find tests -delete', 'git rm -r tests', 'rmdir tests', 'git clean -fd tests', 'rm -rf .', 'cd src && rm -rf ../tests']) {
      assert.equal(claude(c), 'pregunta', `Claude: ${c}`);
      assert.equal(codexo(c), 'bloquea', `Codex: ${c}`);
    }
    for (const c of ['rm -rf tests/tmp', 'rm src/*', 'grep -r x tests > salida', 'ls tests', 'cat tests/b.test.mjs', 'node --test tests/b.test.mjs', 'find tests -name x', 'mv src/z.js src/y.js']) assert.equal(claude(c), 'deja', c);
  });
}

// H-04 y H-10 saltan en el mismo cierre. Se prueban copiados juntos a un proyecto: en ningún estado del mapa retienen los dos al agente.
for (const [idioma, dir, map, pend, env] of [['es', 'catalog/artifacts/hooks', 'es', 'pendientes', 'SDD_CAMBIO'], ['en', 'web/traduccion-en/programas', 'en', 'pending', 'SDD_CHANGE']]) {
  test(`${idioma}: H-04 y H-10 no retienen nunca al agente en el mismo cierre`, () => {
    const de = (h, f) => path.join(RAIZ, dir, idioma === 'es' ? h : '', f);
    const planta = JSON.parse(fs.readFileSync(path.join(RAIZ, `catalog/metodo/value-map/${map}.json`), 'utf8')).values[0].floor;
    const casos = {
      'sin fichero de estado': [undefined, 'H-10'],
      'sin alcance': [{}, 'H-10'],
      'repaso ofrecido': [{ offered: '2026-12-28: lo dejamos para otro día' }, 'H-04'],
      'ninguna planta': [{ scope: { floors: [], said: 'Ahora no', date: '2026-12-28' } }, 'H-04'],
      'una planta': [{ scope: { floors: [planta], said: 'Sí, esa', date: '2026-12-28' } }, 'H-10'],
      'estado ilegible': ['{roto', 'H-10']
    };
    for (const [caso, [estado, manda]] of Object.entries(casos)) for (const activo of [false, true]) {
      const d = proyecto(N[idioma], { '.git/HEAD': '', 'changes/tope/tasks.md': '- [ ] escribir la prueba\n', ...(estado === undefined ? {} : { 'docs/value-map.json': typeof estado === 'string' ? estado : JSON.stringify(estado) }) });
      const h = path.join(d, '.claude/hooks'); fs.mkdirSync(h, { recursive: true });
      fs.copyFileSync(de('H-04', pend + '.mjs'), path.join(h, pend + '.mjs')); fs.copyFileSync(de('H-10', 'value-gate.mjs'), path.join(h, 'value-gate.mjs'));
      fs.copyFileSync(path.join(RAIZ, `catalog/metodo/value-map/${map}.json`), path.join(h, 'value-map.json'));
      const lanzaEn = (f) => spawnSync(process.execPath, [path.join(h, f)], { cwd: os.tmpdir(), input: JSON.stringify({ session_id: path.basename(d) + activo, cwd: d, stop_hook_active: activo }), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: d, [env]: 'tope' } });
      const cuatro = lanzaEn(pend + '.mjs'), diez = lanzaEn('value-gate.mjs');
      const retiene = [devuelve(cuatro) && 'H-04', devuelve(diez) && 'H-10'].filter(Boolean);
      assert.ok(retiene.length <= 1, `${caso}, activo ${activo}: ${retiene.join(' y ')}`);
      if (!activo) assert.deepEqual(retiene, [manda], caso);
      if (!devuelve(cuatro)) assert.match(JSON.parse(cuatro.stdout).systemMessage, /escribir la prueba/, caso);
    }
  });
}

// H-10: el programa y su mapa van juntos, así que se prueban copiados a un proyecto, en los dos idiomas.
for (const [idioma, dir] of [['es', path.join(RAIZ, 'catalog/artifacts/hooks/H-10')], ['en', path.join(RAIZ, 'web/traduccion-en/programas')]]) {
  const mapa = JSON.parse(fs.readFileSync(path.join(RAIZ, `catalog/metodo/value-map/${idioma}.json`), 'utf8'));
  const deLaPlanta = (f) => mapa.values.filter((v) => f === 'all' || v.floor === f).flatMap((v) => [v, ...(v.parts || [])]).map((p) => p.id);
  const alcance = (floors, mas = {}) => ({ floors, said: 'Sí, arréglalo', date: '2026-12-25', ...mas });
  const evidencia = [{ file: 'src/a.js', text: 'export const suma = (a, b) => a + b;' }];
  const review = { verdict: 'yes', saw: 'Ejecuté las pruebas y vi pasar la suma con dos datos' };
  // Cada valor lleva su línea y su revisión, distinguidas con letras: el programa no cuenta un cambio de número como otra prueba.
  const clave = (id) => [...id].map((x) => (/\d/.test(x) ? 'abcdefghij'[x] : x)).join('');
  const linea = (id) => `Comprobado el caso ${clave(id)} con su propio resultado`;
  const casos = deLaPlanta('all').map(linea).join('\n');
  const hecho = (id) => ({ status: 'done', evidence: [{ file: 'src/casos.md', text: linea(id) }], review: { verdict: 'yes', saw: `Ejecuté el caso ${clave(id)} y salió lo esperado` } });
  const todos = (ids, v) => Object.fromEntries(ids.map((id) => [id, typeof v === 'function' ? v(id) : v]));
  const monta = (estado, conMapa = true) => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'valor con espacios '));
    for (const c of ['.git', '.claude/hooks', 'docs', 'src']) fs.mkdirSync(path.join(d, c), { recursive: true });
    fs.copyFileSync(path.join(dir, 'value-gate.mjs'), path.join(d, '.claude/hooks/value-gate.mjs'));
    if (conMapa) fs.writeFileSync(path.join(d, '.claude/hooks/value-map.json'), JSON.stringify(mapa));
    fs.writeFileSync(path.join(d, 'src/a.js'), evidencia[0].text);
    fs.writeFileSync(path.join(d, 'src/casos.md'), casos);
    orden(d, 'exit 0');
    if (estado) pon(d, estado);
    return d;
  };
  const pon = (d, estado) => fs.writeFileSync(path.join(d, 'docs/value-map.json'), typeof estado === 'string' ? estado : JSON.stringify(estado));
  const orden = (d, cuerpo) => fs.writeFileSync(path.join(d, 'check'), `#!/bin/sh\n${cuerpo}\n`, { mode: 0o755 });
  let sesiones = 0;
  const abre = (d) => {
    const session_id = `prueba-${process.pid}-${idioma}-${++sesiones}`;
    return (mas = {}) => {
      const r = spawnSync(process.execPath, [path.join(d, '.claude/hooks/value-gate.mjs')], { cwd: os.tmpdir(), input: JSON.stringify({ session_id, cwd: d, ...mas }), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: d } });
      assert.equal(r.status, 0, r.stderr);
      const s = r.stdout ? JSON.parse(r.stdout) : {};
      return { sigue: s.decision === 'block', texto: s.reason || s.systemMessage || '' };
    };
  };
  const hastaParar = (cierra, tope = 200) => { const v = []; for (let i = 0; i < tope; i++) { const r = cierra(); v.push(r); if (!r.sigue) return v; } assert.fail('no termina nunca'); };

  test(`${idioma}: H-10 no gasta la oferta si la aplicación aún no funciona, y calla cuando consta que se ha ofrecido`, () => {
    const d = monta(null), cierra = abre(d);
    assert.ok(cierra().sigue);
    assert.ok(!cierra({ stop_hook_active: true }).sigue, 'en el mismo turno no insiste');
    const otra = cierra();
    assert.ok(otra.sigue, 'en el turno siguiente lo recuerda'); assert.match(otra.texto, /118/); assert.match(otra.texto, /offered/);
    pon(d, { offered: '2026-12-25' });
    assert.deepEqual(cierra(), { sigue: false, texto: '' });
    pon(d, { offered: '2026-12-25', scope: { floors: [] } });
    assert.deepEqual(cierra(), { sigue: false, texto: '' });
  });

  test(`${idioma}: H-10 no toma por respuesta un alcance mal apuntado`, () => {
    for (const [scope, falta] of [[alcance(['pruebas']), /pruebas/], [{ floors: ['data'], date: '2026-12-25' }, /said/], [{ floors: ['data'], said: 'Sí' }, /date/]]) {
      const cierra = abre(monta({ scope }));
      const r = cierra(); assert.ok(r.sigue); assert.match(r.texto, falta); assert.match(r.texto, /scope/);
      assert.ok(!cierra().sigue);
    }
  });

  test(`${idioma}: H-10 no acepta la lista ni el mapa como prueba, ni ficheros de fuera, ni citas que ya no están`, () => {
    const cita = 'esta frase está en la propia lista';
    for (const file of ['docs/value-map.json', './docs/value-map.json', 'docs/../docs/value-map.json', '.claude/hooks/value-map.json', 'docs/enlace.json', '/etc/hosts', 'src/no-existe.js']) {
      const text = file.includes('hooks') ? mapa.values[0].value : cita;
      const d = monta({ nota: cita, scope: alcance(['data']), values: todos(deLaPlanta('data'), { status: 'done', evidence: [{ file, text }], review }) });
      fs.symlinkSync(path.join(d, 'docs/value-map.json'), path.join(d, 'docs/enlace.json'));
      const r = abre(d)(); assert.ok(r.sigue, file); assert.match(r.texto, /: 0 (de|of) 8/, file);
    }
    const d = monta({ scope: alcance(['data']), values: todos(deLaPlanta('data'), hecho) });
    fs.writeFileSync(path.join(d, 'src/casos.md'), 'otra cosa');
    assert.match(abre(d)().texto, /src\/casos\.md/);
  });

  test(`${idioma}: H-10 no da por cerrado lo que nadie ha confirmado, lo descartado sin motivo ni una pregunta que no está escrita`, () => {
    for (const v of [{ status: 'done', evidence: evidencia }, { status: 'done', evidence: evidencia, review: { verdict: 'yes' } }, { status: 'discarded', reason: 'es caro', review }, { status: 'discarded', reason: 'La aplicación no guarda datos: se ha mirado src y no hay escritura' }, { status: 'ask' }]) {
      const r = abre(monta({ scope: alcance(['data']), values: todos(deLaPlanta('data'), v) }))();
      assert.ok(r.sigue); assert.match(r.texto, /: 0 (de|of) 8/); assert.match(r.texto, /8 (sin cerrar|not closed)/);
    }
  });

  test(`${idioma}: H-10 cuenta 118 valores y no cierra el del OWASP mientras quede una de sus diez partes`, () => {
    const ids = deLaPlanta('all'); assert.equal(ids.length, 128);
    const r = abre(monta({ scope: alcance(['all']), values: todos(ids, (id) => (id === 'OWASP-07' ? undefined : hecho(id))) }))();
    assert.ok(r.sigue); assert.match(r.texto, /117 (de|of) 118/); assert.match(r.texto, /OWASP-07/);
  });

  test(`${idioma}: H-10 hace formular las preguntas pendientes una vez, y no pregunta lo ya resuelto`, () => {
    const ids = deLaPlanta('data');
    const cierra = abre(monta({ scope: alcance(['data']), values: todos(ids, (id) => (id === ids[0] ? { status: 'ask', question: '¿Cuánto tiempo guardamos los gastos? Recomiendo cinco años.' } : hecho(id))) }));
    const r = cierra(); assert.ok(r.sigue); assert.match(r.texto, /cinco años/);
    const resto = hastaParar(cierra);
    assert.ok(resto.every((x) => !/cinco años/.test(x.texto))); assert.match(resto.at(-1).texto, new RegExp(ids[0]));
  });

  test(`${idioma}: H-10 termina aunque nada avance, y exige explicar lo que no se ha podido cerrar`, () => {
    const vueltas = hastaParar(abre(monta({ scope: alcance(['data']) })));
    assert.ok(vueltas.some((x) => x.sigue && /blocked/.test(x.texto) && /V-\d+, V-\d+/.test(x.texto)));
    assert.match(vueltas.at(-1).texto, /0 (de|of) 8/);
    assert.ok(vueltas.length <= 7, `${vueltas.length} vueltas`);
  });

  test(`${idioma}: H-10 no encierra al agente si no llega la sesión: insiste una vez por turno`, () => {
    for (const estado of [lleno8(), { scope: alcance(['data']) }, '{mal', { ...lleno8(), scope: alcance(['data'], { date: '' }) }]) {
      const cierra = abre(monta(estado));
      assert.ok(cierra({ session_id: undefined }).sigue, 'la primera vez del turno sí avisa');
      const r = cierra({ session_id: undefined, stop_hook_active: true });
      assert.ok(!r.sigue, 'la segunda deja terminar'); assert.match(r.texto, /H-10/);
    }
  });

  test(`${idioma}: H-10 pide el repaso final, y otra vez si algo se reabre y se vuelve a cerrar`, () => {
    const ids = deLaPlanta('data'), lleno = { scope: alcance(['data']), values: todos(ids, hecho) };
    const d = monta(lleno), cierra = abre(d);
    assert.ok(cierra().sigue); assert.ok(!cierra().sigue);
    pon(d, { ...lleno, values: { ...lleno.values, [ids[0]]: undefined } }); assert.ok(cierra().sigue);
    pon(d, lleno); assert.ok(cierra().sigue, 'repasa la versión nueva'); assert.match(cierra().texto, /8 (de|of) 8/);
  });

  const lleno8 = () => ({ scope: alcance(['data']), values: todos(deLaPlanta('data'), hecho) });
  test(`${idioma}: H-10 ejecuta las pruebas del proyecto y no da nada por hecho mientras fallen, no terminen o no existan`, () => {
    const rojo = monta(lleno8()); orden(rojo, 'echo "falla el total de gastos"; exit 1');
    const cierra = abre(rojo), r = cierra();
    assert.ok(r.sigue); assert.match(r.texto, /: 0 (de|of) 8/); assert.match(r.texto, /falla el total de gastos/); assert.match(r.texto, /\.\/check/);
    orden(rojo, 'exit 0'); assert.match(cierra().texto, /: 8 (de|of) 8/, 'al pasar, vuelven a contar');

    const sin = monta(lleno8()); fs.unlinkSync(path.join(sin, 'check'));
    let s = abre(sin)(); assert.ok(s.sigue); assert.match(s.texto, /: 0 (de|of) 8/); assert.match(s.texto, /"check"/);
    // Sin "check" valen la orden de project.json y, si tampoco está, la de package.json.
    fs.writeFileSync(path.join(sin, 'package.json'), JSON.stringify({ scripts: { test: 'node -e "process.exit(1)"' } }));
    assert.match(abre(sin)().texto, /npm test/);
    fs.writeFileSync(path.join(sin, '.claude/hooks/project.json'), JSON.stringify({ tests: 'node -e "process.exit(0)"' }));
    assert.match(abre(sin)().texto, /: 8 (de|of) 8/);

    const lento = monta(lleno8()); orden(lento, 'sleep 30 & echo $! > hijo.txt; wait');
    fs.writeFileSync(path.join(lento, '.claude/hooks/project.json'), '{"minutes":0.02}');
    s = abre(lento)(); assert.ok(s.sigue); assert.match(s.texto, /: 0 (de|of) 8/); assert.match(s.texto, /0\.02/);
    assert.throws(() => process.kill(Number(fs.readFileSync(path.join(lento, 'hijo.txt'), 'utf8')), 0), 'no deja nada en marcha');
  });

  test(`${idioma}: H-10 no da nada por hecho si las pruebas pasan sin ejecutar todos los casos aprobados`, () => {
    const lista = ['FR-001-C01', 'FR-001-C02', 'FR-002-C01'].map((c) => `- requirement: ${c.slice(0, 6)}\n  case: ${c}\n`).join('') + '# case: FR-009-C09\n';
    const con = (cuerpo, donde = 'tests/protected-tests.yaml', ajuste) => {
      const d = monta(lleno8()); fs.mkdirSync(path.dirname(path.join(d, donde)), { recursive: true }); fs.writeFileSync(path.join(d, donde), lista); orden(d, cuerpo);
      if (ajuste) fs.writeFileSync(path.join(d, '.claude/hooks/project.json'), JSON.stringify(ajuste));
      return { d, cierra: abre(d) };
    };
    const { d, cierra } = con('echo "✔ FR-001-C01 suma"; echo "✔ FR-002-C01 resta"'), r = cierra();
    assert.ok(r.sigue); assert.match(r.texto, /: 0 (de|of) 8/); assert.match(r.texto, /FR-001-C02/); assert.doesNotMatch(r.texto, /FR-001-C01|FR-009/);
    orden(d, 'echo "ok 1 - FR-001-C01"; echo "ok 2 - FR-001-C02"; echo "ok 3 - FR-002-C01"'); assert.match(cierra().texto, /: 8 (de|of) 8/, 'al ejecutarse todos, cuentan');
    // Una prueba omitida no se ha ejecutado, la escriba como la escriba cada programa de pruebas.
    for (const l of ['ok 2 - FR-001-C02 # SKIP', 'ok 2 - FR-001-C02 # TODO', '﹣ FR-001-C02 suma', 'test_a[FR-001-C02] SKIPPED', '○ FR-001-C02 suma', 'FR-001-C02 suma ... skipped'])
      assert.match(con(`echo "✔ FR-001-C01"; echo "✔ FR-002-C01"; echo "${l}"`).cierra().texto, /: 0 (de|of) 8/, l);
    assert.match(con('echo "✔ FR-001-C01"; echo "✔ FR-002-C01"; echo "✔ FR-001-C02 a skipped day"').cierra().texto, /: 8 (de|of) 8/, 'la palabra dentro del nombre no la da por omitida');
    // La salida completa de Node anuncia la prueba antes de decir que se ha omitido, y el anuncio no vale.
    const tap = (fin) => `cat <<'FIN'\nTAP version 13\n# Subtest: FR-001-C01\nok 1 - FR-001-C01\n  ---\n  duration_ms: 0.4\n  ...\n# Subtest: FR-002-C01\nok 2 - FR-002-C01\n# Subtest: FR-001-C02\nok 3 - FR-001-C02${fin}\n1..3\nFIN`;
    assert.match(con(tap(' # SKIP')).cierra().texto, /: 0 (de|of) 8/, 'TAP con una omitida');
    assert.match(con(tap('')).cierra().texto, /: 8 (de|of) 8/, 'TAP completo');
    assert.match(con('echo "=== RUN   FR-001-C02"; echo "--- SKIP: FR-001-C02 (0.00s)"; echo "--- PASS: FR-001-C01"; echo "--- PASS: FR-002-C01"').cierra().texto, /: 0 (de|of) 8/, 'Go con una omitida');
    assert.match(con('echo "Preparando FR-001-C02"; echo "﹣ FR-001-C02 suma"; echo "✔ FR-001-C01"; echo "✔ FR-002-C01"').cierra().texto, /: 0 (de|of) 8/, 'nombrarla no es ejecutarla');
    assert.match(con('echo "# Subtest: FR-001-C01"; echo "ok 1 - FR-001-C01 # SKIP"').cierra().texto, /: 0 (de|of) 8/, 'todas omitidas');
    // Si no nombra ningún caso o no hay lista, no se puede saber y no estorba.
    assert.match(con('echo "3 passed"').cierra().texto, /: 8 (de|of) 8/);
    assert.match(con('echo "✔ FR-001-C01"', 'otra/lista.yaml').cierra().texto, /: 8 (de|of) 8/);
    assert.match(con('echo "✔ FR-001-C01"', 'otra/lista.yaml', { approved: 'otra/lista.yaml' }).cierra().texto, /: 0 (de|of) 8/);
  });

  test(`${idioma}: H-10 no ejecuta nada sin permiso, ni repite unas pruebas que ya pasaron si nada ha cambiado`, () => {
    const veces = (d) => { try { return fs.readFileSync(path.join(d, 'veces.txt'), 'utf8').length; } catch { return 0; } };
    for (const scope of [undefined, { floors: [] }, { floors: ['data'], date: '2026-12-25' }]) {
      const d = monta({ offered: '2026-12-25', ...lleno8(), scope }); orden(d, 'printf x >> veces.txt'); abre(d)(); assert.equal(veces(d), 0, JSON.stringify(scope));
    }
    const nada = monta({ scope: alcance(['data']) }); orden(nada, 'printf x >> veces.txt'); abre(nada)(); assert.equal(veces(nada), 0, 'sin nada hecho no hay qué confirmar');
    const d = monta(lleno8()); orden(d, 'printf x >> veces.txt');
    const git = (...a) => { const r = spawnSync('git', ['-c', 'user.name=prueba', '-c', 'user.email=prueba@example.com', ...a], { cwd: d, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); };
    git('init', '-q'); git('add', '-A'); git('commit', '-qm', 'inicio');
    const cierra = abre(d); cierra(); cierra(); cierra(); assert.equal(veces(d), 1);
    fs.appendFileSync(path.join(d, 'src/a.js'), '\n// cambio'); cierra(); assert.equal(veces(d), 2);
    // Un commit nuevo puede dejar sin validez una aprobación aunque no cambie ningún fichero.
    git('commit', '-q', '--allow-empty', '-m', 'otro'); cierra(); assert.equal(veces(d), 3); cierra(); assert.equal(veces(d), 3);
    // Si Git no contesta, no se reutiliza el resultado.
    const ajeno = monta(lleno8()); orden(ajeno, 'printf x >> veces.txt'); const otra = abre(ajeno); otra(); otra(); assert.equal(veces(ajeno), 2);
    // Con la autorización mal apuntada, o si solo se pide la página, no se ejecuta la orden del proyecto.
    for (const scope of [alcance(['data'], { date: '' }), alcance(['data', 'sótano']), alcance(['data'], { said: '' })]) {
      const m = monta({ ...lleno8(), scope }); orden(m, 'printf x >> veces.txt'); abre(m)(); assert.equal(veces(m), 0, JSON.stringify(scope));
    }
    const p = monta(lleno8()); orden(p, 'printf x >> veces.txt');
    spawnSync(process.execPath, [path.join(p, '.claude/hooks/value-gate.mjs'), '--page'], { cwd: p, input: '{}', encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: p } });
    assert.equal(veces(p), 0, 'con --page');
    // Si las pruebas ponen en marcha este mismo programa, no se llama a sí mismo sin fin.
    const dentro = monta(lleno8()); orden(dentro, 'printf x >> veces.txt; echo {} | node .claude/hooks/value-gate.mjs'); abre(dentro)(); assert.equal(veces(dentro), 1);
  });

  test(`${idioma}: H-10 no acepta la misma prueba ni la misma revisión para muchos valores`, () => {
    const ids = deLaPlanta('data'), con = (f) => abre(monta({ scope: alcance(['data']), values: todos(ids, (id) => ({ ...hecho(id), ...f(id, ids.indexOf(id)) })) }))().texto;
    assert.match(con(() => ({ evidence: evidencia })), /: 0 (de|of) 8/);
    assert.match(con((id, i) => ({ evidence: [{ file: 'src/a.js', text: evidencia[0].text.slice(i) }] })), /: 0 (de|of) 8/, 'trocear la línea no la hace otra');
    assert.match(con(() => ({ review })), /: 0 (de|of) 8/);
    assert.match(con((id, i) => ({ review: { verdict: 'yes', saw: `He mirado el valor ${i} y está bien.` } })), /: 0 (de|of) 8/, 'cambiar el número tampoco');
    assert.match(con((id, i) => (i < 4 ? { evidence: evidencia } : {})), /: 8 (de|of) 8/, 'cuatro pueden compartirla');
    assert.match(con((id, i) => ({ evidence: [...evidencia, ...hecho(id).evidence] })), /: 8 (de|of) 8/, 'también si cada uno añade la suya');
    assert.match(con((id) => ({ status: 'discarded', reason: 'La aplicación no guarda datos: se ha mirado src y no hay escritura', review })), /0 (descartados|discarded)/);
  });

  test(`${idioma}: H-10 se para pronto con el mapa entero si no hay avance, y sigue mientras lo haya`, () => {
    const ids = deLaPlanta('all');
    for (const v of [undefined, { status: 'done' }, { status: 'done', evidence: evidencia, review }]) {
      const vueltas = hastaParar(abre(monta({ scope: alcance(['all']), values: todos(ids, v) })));
      assert.ok(vueltas.length <= 7, `${vueltas.length} vueltas`); assert.match(vueltas.at(-1).texto, /5 (intentos seguidos|attempts in a row)/);
    }
    const d = monta(null), cierra = abre(d); let n = 0, r;
    do { pon(d, { scope: alcance(['all']), values: todos(ids.slice(0, n), hecho) }); n += 10; r = cierra(); } while (r.sigue && n < 400);
    assert.match(r.texto, /118 (de|of) 118/);
  });

  const PLANTILLA = path.join(RAIZ, 'catalog/metodo/value-map/page.html');
  const conPagina = (estado) => { const d = monta(estado); fs.copyFileSync(PLANTILLA, path.join(d, '.claude/hooks/value-map-page.html')); return d; };
  const pagina = (d) => path.join(d, 'docs/value-map.html');
  const datosDe = (d) => JSON.parse(fs.readFileSync(pagina(d), 'utf8').match(/<script type="application\/json" id="value-map-data">([\s\S]*?)<\/script>/)[1]);
  const pinta = (d) => {
    const r = spawnSync(process.execPath, [path.join(d, '.claude/hooks/value-gate.mjs'), '--page'], { cwd: d, input: '{}', encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: d } });
    assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout).systemMessage;
  };

  test(`${idioma}: H-10 no da por hecho un valor al poner la página al día`, () => {
    const ids = deLaPlanta('data'), d = conPagina(lleno8()), cierra = abre(d), cuantos = (s) => (datosDe(d).now[ids[0]].s === s ? ids.filter((id) => datosDe(d).now[id].s === s).length : 0);
    // Sin que hayan pasado las pruebas, la página no lo enseña como comprobado.
    orden(d, 'exit 0'); pinta(d); assert.equal(cuantos('p'), 8);
    cierra(); assert.equal(cuantos('d'), 8); pinta(d); assert.equal(cuantos('d'), 8);
    // Si fallan, sigue a medias por mucho que se regenere la página, y aunque se cambie el proyecto o se quite la autorización.
    orden(d, 'exit 1'); cierra(); assert.equal(cuantos('p'), 8);
    const motivo = datosDe(d).now[ids[0]].missing;
    pinta(d); pinta(d); assert.equal(cuantos('p'), 8); assert.equal(datosDe(d).now[ids[0]].missing, motivo);
    orden(d, 'exit 0'); pinta(d); assert.equal(cuantos('p'), 8);
    pon(d, { ...lleno8(), scope: undefined }); pinta(d); assert.equal(cuantos('p'), 8); pon(d, lleno8());
    // Vuelve a estar hecho cuando las pruebas pasan de verdad.
    cierra(); assert.equal(cuantos('d'), 8); assert.equal(datosDe(d).tests, undefined);
    // Lo que se vio antes de la respuesta queda en la primera foto, pero no vale como comprobado una vez autorizado.
    const e = conPagina({ ...lleno8(), scope: undefined }), cuantosE = (s) => ids.filter((id) => datosDe(e).now[id].s === s).length, cierraE = abre(e);
    pinta(e); assert.equal(cuantosE('d'), 8);
    pon(e, { ...lleno8(), scope: { ...lleno8().scope, date: undefined } }); pinta(e); assert.equal(cuantosE('p'), 8);
    pon(e, lleno8()); pinta(e); assert.equal(cuantosE('p'), 8); assert.equal(datosDe(e).shots[0].states.d.length, 8);
    orden(e, 'exit 0'); cierraE(); assert.equal(cuantosE('d'), 8);
  });

  test(`${idioma}: H-10 escribe la página con el antes y el ahora, y no pierde nunca el punto de partida`, () => {
    const ids = deLaPlanta('data'), d = conPagina({ app: 'Gastos </script><b>', offered: '2026-12-25', values: { [ids[0]]: { ...hecho(ids[0]), note: 'Nadie pierde un gasto' }, [ids[1]]: { status: 'open', blocked: 'falta una segunda carpeta donde copiar' } } });
    assert.match(pinta(d), /docs\/value-map\.html/);
    const html = fs.readFileSync(pagina(d), 'utf8');
    assert.ok(html.includes(`<html lang="${idioma}"`)); assert.ok(!html.includes('</script><b>')); assert.ok(!html.includes('{{'));
    let v = datosDe(d);
    assert.equal(v.app, 'Gastos </script><b>'); assert.equal(v.values.length, 118); assert.equal(v.floors.length, 8);
    assert.deepEqual([v.now[ids[0]].s, v.now[ids[1]].s, v.now[ids[2]].s], ['d', 'p', 'n']); assert.equal(v.now[ids[0]].note, 'Nadie pierde un gasto');
    assert.deepEqual(v.shots.map((x) => x.states.d), [[ids[0]]]);
    pinta(d); assert.equal(fs.readFileSync(pagina(d), 'utf8'), html, 'sin cambios no se reescribe');
    // Mientras no haya respuesta, el punto de partida se afina; con ella, queda fijo.
    pon(d, { offered: '2026-12-25', values: todos(ids.slice(0, 2), hecho) }); pinta(d);
    assert.deepEqual(datosDe(d).shots.map((x) => x.states.d.length), [2]);
    pon(d, { offered: '2026-12-25', scope: alcance(['data']), values: todos(ids.slice(0, 2), hecho) }); pinta(d);
    pon(d, { offered: '2026-12-25', scope: alcance(['data']), values: todos(ids, hecho) }); abre(d)();
    v = datosDe(d);
    assert.deepEqual(v.shots.map((x) => x.states.d.length), [2, 8]); assert.equal(v.scope.said, 'Sí, arréglalo');
    pon(d, { offered: '2026-12-25', scope: alcance(['data']), values: todos(ids.slice(0, 5), hecho) }); pinta(d);
    assert.deepEqual(datosDe(d).shots.map((x) => x.states.d.length), [2, 5], 'el mismo día sustituye la última, no la primera');
  });

  test(`${idioma}: H-10 no pisa una página ajena, no la admite como prueba y sigue controlando si no puede escribirla`, () => {
    const lleno = { scope: alcance(['data']), values: todos(deLaPlanta('data'), hecho) };
    const ajena = conPagina(lleno); fs.writeFileSync(pagina(ajena), '<p>mía</p>');
    assert.match(pinta(ajena), /docs\/value-map\.html/); assert.equal(fs.readFileSync(pagina(ajena), 'utf8'), '<p>mía</p>');
    const enlace = conPagina(lleno), fuera = path.join(enlace, 'src/otra.html'); fs.writeFileSync(fuera, 'otra'); fs.symlinkSync(fuera, pagina(enlace));
    pinta(enlace); assert.equal(fs.readFileSync(fuera, 'utf8'), 'otra');
    const vacio = conPagina(null); pinta(vacio); assert.ok(!fs.existsSync(pagina(vacio)), 'sin nada apuntado no crea la página');
    // Una página que no se puede leer (aquí, una carpeta con su nombre) no deja terminar sin comprobar lo que falta.
    const ilegible = conPagina({ ...lleno, values: { [deLaPlanta('data')[0]]: { status: 'open' } } }), cierraIlegible = abre(ilegible); fs.mkdirSync(pagina(ilegible), { recursive: true });
    const falta = cierraIlegible(); assert.ok(falta.sigue); assert.ok(falta.texto.includes(deLaPlanta('data')[0])); assert.match(pinta(ilegible), /EISDIR/);
    const sinPlantilla = monta(lleno), cierra = abre(sinPlantilla);
    assert.ok(cierra().sigue); const r = cierra(); assert.ok(!r.sigue); assert.match(r.texto, /8 (de|of) 8/); assert.match(r.texto, /value-map-page\.html/);
    const d = conPagina(lleno); pinta(d);
    pon(d, { ...lleno, values: todos(deLaPlanta('data'), (id) => ({ ...hecho(id), evidence: [{ file: 'docs/value-map.html', text: 'value-map-data' }] })) });
    assert.match(abre(d)().texto, /: 0 (de|of) 8/);
  });

  test(`${idioma}: H-10 deja terminar con aviso si falta el mapa o la lista no se puede leer`, () => {
    const sin = abre(monta(null, false))(); assert.ok(!sin.sigue); assert.match(sin.texto, /value-map\.json/);
    const cierra = abre(monta('{ roto')); assert.ok(cierra().sigue); const r = cierra(); assert.ok(!r.sigue); assert.match(r.texto, /docs\/value-map\.json/);
  });
}

// Todos los hooks declaran qué pasa si el programa falla: block (protegen o vigilan lo aprobado) o allow (informan, o actúan cuando la acción ya ha ocurrido).
test('cada hook declara siFalla en la configuración y en la ficha, con el mismo valor', () => {
  const esperado = { 'H-01': 'allow', 'H-02': 'block', 'H-03': 'allow', 'H-04': 'allow', 'H-06': 'allow', 'H-07': 'allow', 'H-08': 'block', 'H-09': 'allow', 'H-10': 'allow' };
  for (const [id, valor] of Object.entries(esperado)) {
    const dir = path.join(RAIZ, 'catalog/artifacts/hooks', id);
    const config = JSON.parse(fs.readFileSync(path.join(dir, 'configuracion.json'), 'utf8'));
    const ficha = JSON.parse(fs.readFileSync(path.join(dir, 'ficha.json'), 'utf8'));
    assert.ok(['block', 'allow'].includes(config.siFalla), `${id} no declara siFalla`);
    assert.equal(config.siFalla, valor, id);
    assert.equal(ficha.hook.siFalla, config.siFalla, `${id}: ficha y configuración difieren`);
    // El bloque de Codex repite la regla: onFailure «block» donde el hook bloquea, y nada donde deja seguir.
    assert.equal(config.codex.onFailure, valor === 'block' ? 'block' : undefined, `${id}: onFailure en el bloque de Codex`);
  }
  assert.equal(fs.readdirSync(path.join(RAIZ, 'catalog/artifacts/hooks')).filter((x) => /^H-\d+$/.test(x)).length, Object.keys(esperado).length, 'hay un hook nuevo sin su valor esperado');
});
