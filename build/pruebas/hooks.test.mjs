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
  es: { dir: (id) => path.join(RAIZ, 'catalog/artifacts/hooks', id), inicio: 'inicio', proteger: 'proteger-ratificado', afecta: 'que-afecta', editar: 'tras-editar', pend: 'pendientes', estricto: 'pendientes-estricto', relevo: 'anotar-relevo', terminal: 'vigilar-terminal',
    dientes: 'tests/dientes', prueba: 'prueba', estado: 'Estado: ratificada', borrador: 'Estado: borrador', constitucion: 'docs/constitucion.md', docRelevo: 'docs/relevo.md', punto: 'desechables/punto-de-trabajo.md', tareas: 'tareas.md', aplaz: '.claude/aplazamientos.txt', env: 'SDD_CAMBIO', conoce: 'Punto de trabajo' },
  en: { dir: () => path.join(RAIZ, 'web/traduccion-en/programas'), inicio: 'start', proteger: 'protect-ratified', afecta: 'what-applies', editar: 'after-edit', pend: 'pending', estricto: 'pending-strict', relevo: 'write-handover', terminal: 'watch-terminal',
    dientes: 'tests/teeth', prueba: 'test', estado: 'Status: ratified', borrador: 'Status: draft', constitucion: 'docs/constitution.md', docRelevo: 'docs/handover.md', punto: 'throwaway/where-we-left-off.md', tareas: 'tasks.md', aplaz: '.claude/postponed.txt', env: 'SDD_CHANGE', conoce: 'Where we left off' }
};

function proyecto(n, ficheros = {}) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'proyecto con espacios '));
  const base = { [n.constitucion]: 'Regla uno', [n.docRelevo]: 'Vamos por la tarea 2', 'cases/COM-001.json': '{}', 'src/a.js': '', 'specs/COM-001.md': `# COM-001\n\n${n.estado}\n`, 'specs/COM-002.md': `# COM-002\n\n${n.borrador}\n`,
    'tests/a.test.mjs': '', 'tests/b.test.mjs': '', [`${n.dientes}.yaml`]: `- ${n.prueba}: tests/a.test.mjs # comisión\n  regla: COM-001\n`, 'changes/tope/': null };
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

// H-05 devuelve el trabajo al agente con una decisión, no con un error.
const devuelve = (r) => r.status === 0 && r.stdout !== '' && JSON.parse(r.stdout).decision === 'block';

for (const [idioma, n] of Object.entries(N)) {
  test(`${idioma}: H-01 enseña las reglas, el relevo y el punto de trabajo`, () => {
    const d = proyecto(n, { [n.punto]: 'Rama: main' });
    const r = lanza(n, 'H-01', n.inicio, d, {});
    assert.equal(r.status, 0); assert.match(r.stdout, /Regla uno/); assert.match(r.stdout, /tarea 2/); assert.match(r.stdout, /Rama: main/);
    fs.rmSync(path.join(d, n.docRelevo));
    assert.equal(lanza(n, 'H-01', n.inicio, d, {}).status, 0);
  });

  test(`${idioma}: H-02 pregunta por lo ratificado y deja pasar lo demás`, () => {
    const d = proyecto(n);
    const e = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: f } }).decision;
    for (const f of ['cases/COM-001.json', 'cases/NUEVO.json', 'Cases/COM-001.json', 'src/../cases/COM-001.json', 'specs/COM-001.md', 'tests/a.test.mjs', `${n.dientes}.yaml`, `${n.dientes}/x.mjs`, n.constitucion, '.claude/settings.json']) assert.equal(e(path.join(d, f)), 'pregunta', f);
    for (const f of ['src/a.js', 'src/nuevo/b.js', 'specs/COM-002.md', 'specs/COM-003.md', 'tests/b.test.mjs', 'tests/nueva.test.mjs', n.docRelevo, 'src/cases/x.js']) assert.equal(e(path.join(d, f)), 'deja', f);
    fs.symlinkSync(path.join(d, 'cases'), path.join(d, 'atajo'));
    assert.equal(e(path.join(d, 'atajo/COM-001.json')), 'pregunta');
    assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { notebook_path: path.join(d, 'cases/n.ipynb') } }).decision, 'pregunta');
  });

  test(`${idioma}: H-02 y H-08 reconocen una ficha ratificada en su cabecera, en castellano o en inglés`, () => {
    const ficha = (estado) => `---\nid: FR-018\n${estado}\nversion: 2\n---\n\nTexto del requisito.\n`;
    const d = proyecto(n, { 'specs/juego/FR-018.md': ficha('status: ratified'), 'specs/juego/FR-019.md': ficha('estado: ratificado'), 'specs/juego/FR-020.md': ficha('status: "approved"'),
      'specs/juego/FR-021.md': ficha('status: proposed'), 'specs/juego/FR-022.md': ficha('estado: propuesto'),
      'specs/juego/FR-023.md': ficha('status: ratified-old'), 'specs/juego/FR-024.md': ficha('status: proposed') + '\nEjemplo:\n\nstatus: ratified\n' });
    const edita = (f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    const ordena = (f) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command: `sed -i 's/200/250/' ${f}` } }).decision;
    for (const x of ['018', '019', '020']) { const f = `specs/juego/FR-${x}.md`; assert.equal(edita(f), 'pregunta', f); assert.equal(ordena(f), 'pregunta', f); }
    for (const x of ['021', '022', '023', '024']) { const f = `specs/juego/FR-${x}.md`; assert.equal(edita(f), 'deja', f); assert.equal(ordena(f), 'deja', f); }
  });

  test(`${idioma}: H-02 y H-08 leen el inventario de pruebas aprobadas con «prueba:», con «test:» o mezclado, y una entrada sin ninguna sigue bloqueando`, () => {
    const inv = (t) => proyecto(n, { [`${n.dientes}.yaml`]: t });
    const edita = (d, f) => lanza(n, 'H-02', n.proteger, d, { tool_name: 'Edit', tool_input: { file_path: path.join(d, f) } }).decision;
    const ordena = (d, f) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command: `echo x > ${f}` } }).decision;
    const formas = {
      castellano: '- requisito: FR-018\n  revision: r1\n  prueba: tests/a.test.mjs\n  valor: 200\n- requisito: FR-019\n  prueba: tests/b.test.mjs\n',
      ingles: '- requirement: FR-018\n  revision: r1\n  test: tests/a.test.mjs\n  value: 200\n  owner: reglas\n- requirement: FR-019\n  test: tests/b.test.mjs\n',
      mezclado: '- requisito: FR-018\n  prueba: tests/a.test.mjs\n- requirement: FR-019\n  test: tests/b.test.mjs\n'
    };
    for (const [nombre, texto] of Object.entries(formas)) {
      const d = inv(texto);
      assert.equal(edita(d, 'src/a.js'), 'deja', nombre);
      assert.equal(edita(d, 'tests/a.test.mjs'), 'pregunta', nombre);
      assert.equal(edita(d, 'tests/b.test.mjs'), 'pregunta', nombre);
      assert.equal(ordena(d, 'src/a.js'), 'deja', nombre);
      assert.equal(ordena(d, 'tests/b.test.mjs'), 'pregunta', nombre);
    }
    const roto = inv('- requirement: FR-018\n  test: tests/a.test.mjs\n- requirement: FR-019\n  value: 3\n');
    assert.equal(edita(roto, 'src/a.js'), 'bloquea');
  });

  test(`${idioma}: H-02 bloquea si no puede comprobarlo`, () => {
    for (const malo of [`- ${n.prueba}: tests/a.test.mjs\n- ${n.prueba}: tests/a.test.mjs\n`, `- ${n.prueba}: tests/no-existe.mjs\n`, '- regla: COM-001\n']) {
      const d = proyecto(n, { [`${n.dientes}.yaml`]: malo });
      assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { file_path: path.join(d, 'src/a.js') } }).decision, 'bloquea', malo);
      // El inventario roto se tiene que poder arreglar.
      assert.equal(lanza(n, 'H-02', n.proteger, d, { tool_input: { file_path: path.join(d, `${n.dientes}.yaml`) } }).decision, 'pregunta');
    }
    const d = proyecto(n);
    for (const malo of ['', 'no es json', { tool_input: {} }]) assert.equal(lanza(n, 'H-02', n.proteger, d, malo).decision, 'bloquea');
  });

  test(`${idioma}: H-08 pregunta por las órdenes que pueden cambiar lo ratificado`, () => {
    const d = proyecto(n);
    const o = (command) => lanza(n, 'H-08', n.terminal, d, { tool_input: { command } }).decision;
    for (const c of ["sed -i 's/3/4/' cases/COM-001.json", 'echo {} > cases/COM-001.json', 'cat x >> specs/COM-001.md', 'rm -r cases', 'cd cases && rm COM-001.json', `mv a ${d}/cases/b`, 'git checkout HEAD~1 -- cases/', 'git rm tests/a.test.mjs', 'node -e "fs.writeFileSync(\'cases/a\',1)"', 'npm test; rm cases/COM-001.json', 'cat a | tee cases/COM-001.json', 'find cases -delete', 'FOO=1 rm cases/x', 'rm .claude/settings.json', `rm ${n.dientes}.yaml`,
      'git restore .', 'git checkout -- .', 'git reset --hard', 'git stash', 'git clean -fd', 'rm -rf *', 'rm -rf .', 'find . -name "*.json" -delete', 'git show --output=cases/a.json HEAD:cases/a.json', 'rm specs/COM-001.md', 'rm -r specs', 'for f in cases/*.json; do rm "$f"; done', 'for f in cases/*.json; do sed -i s/3/4/ "$f"; done', 'if [ -f cases/COM-001.json ]; then rm cases/COM-001.json; fi', 'sed -n 1p cases/COM-001.json > cases/COM-001.json', 'sed -n -i 1p cases/COM-001.json', 'sort -o cases/COM-001.json cases/COM-001.json', 'sed -i s/a/b/ specs/*.md', 'sed -i s/a/b/ specs/COM-002.md specs/COM-001.md']) assert.equal(o(c), 'pregunta', c);
    for (const c of ['npm test', 'cat cases/COM-001.json', 'grep -r tope cases specs | head -5', 'git diff cases/', 'git add cases/COM-001.json && git commit -m "x"', 'ls cases 2>/dev/null', 'cat cases/a 2>&1 | wc -l', 'rm src/a.js', 'rm tests/b.test.mjs', 'mkdir showcases', 'node scripts/mover.mjs datos fuentes',
      'cd cases && cat COM-001.json', 'for f in specs/COM-001.md cases/COM-001.json; do echo "== $f"; tail -c 200 "$f" | od -c; done', 'if [ -f cases/COM-001.json ]; then cat cases/COM-001.json; fi', 'sed -n 1,5p cases/COM-001.json', 'sort cases/COM-001.json | uniq | cut -c1-20', 'for f in src/*.js; do rm "$f"; done', 'sed -i s/a/b/ specs/COM-002.md', 'echo x > specs/COM-003.md', 'git checkout otra-rama', 'git stash list', 'find . -name "*.js"', 'rm src/*.tmp', 'npx eslint .', 'git add . && git commit -m "cambia cases/"']) assert.equal(o(c), 'deja', c);
    // Si el agente ya está dentro de una carpeta protegida, la orden no la nombra.
    const en = (cwd, command) => lanza(n, 'H-08', n.terminal, d, { cwd: path.join(d, cwd), tool_input: { command } }).decision;
    assert.equal(en('cases', 'rm COM-001.json'), 'pregunta'); assert.equal(en('cases', 'cat COM-001.json'), 'deja'); assert.equal(en('src', 'rm a.js'), 'deja');
    for (const malo of ['no es json', { tool_input: {} }]) assert.equal(lanza(n, 'H-08', n.terminal, d, malo).decision, 'bloquea');
  });

  test(`${idioma}: H-09 enseña los requisitos, las decisiones y los contratos que nombran el fichero, y no bloquea nunca`, () => {
    const d = proyecto(n, { 'src/juego/bolas.js': '', 'src/pantalla/b.js': '', 'specs/juego/FR-018.md': '---\nid: FR-018\nrelations:\n  decided_by: ADR-003\n  implemented_by: src/juego/bolas.js\n---\nComo mucho, 200 bolas.\n',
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
      'specs/juego/FR-019.md': '---\nid: FR-019\ndecided_by: ADR-003\n---\nCódigo en `partida.js`. La partida termina sin vidas.\n',
      'specs/juego/FR-180.md': '---\nid: FR-180\n---\nOtra cosa, en otro.partida.js y en src/otra/partida.js.\n',
      'adr/003-sin-reloj.md': `# ADR-003\n\n${largo}\n\n## Decisión\n\nEl juego no usa reloj.\n\n## Cómo se comprueba\n\n### En local\n\nCon una regla de ESLint.\n\n## Descartado\n\nNada.\n`,
      'adr/004-sin-vigilante.md': '# ADR-004\n\n## Decision\n\nTodo pasa por src/juego/bolas.js.\n',
      [n.dientes + '.yaml']: '- requisito: FR-018\n  espera: 200\n- requisito: FR-0190 # FR-019 todavía no\n', 'specs/carpeta.md/x.txt': '' });
    const pide = (f) => JSON.parse(lanza(n, 'H-09', n.afecta, d, { tool_input: { file_path: path.join(d, f) } }).stdout).hookSpecificOutput.additionalContext;
    const bolas = pide('src/juego/bolas.js'), partida = pide('src/juego/partida.js');
    assert.match(bolas, /FR-018\.md \((sale en tests\/dientes\.yaml: tiene prueba aprobada|listed in tests\/teeth\.yaml: it has an approved test)\): Como mucho/);
    assert.match(bolas, /004-sin-vigilante\.md: Todo pasa por src\/juego\/bolas\.js\. (No tiene un apartado «Cómo se comprueba»|It has no \"How it is checked\" section)\./);
    assert.match(partida, /FR-019\.md \((no sale en tests\/dientes\.yaml: sin prueba aprobada|not listed in tests\/teeth\.yaml: no approved test)\) \((lo cita solo por el nombre|names it only by its name)/);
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

  test(`${idioma}: H-04 avisa y H-05 no deja terminar`, () => {
    const d = proyecto(n, { [`changes/tope/${n.tareas}`]: '- [x] hecha\n- [ ] escribir la prueba\n- [ ] publicar la nota\n' });
    const a = lanza(n, 'H-04', n.pend, d, {}); assert.equal(a.status, 0); assert.match(JSON.parse(a.stdout).systemMessage, /2/);
    assert.equal(lanza(n, 'H-04', n.pend, proyecto(n), {}).stdout, '');
    const e = (cambio) => lanza(n, 'H-05', n.estricto, d, {}, { [n.env]: cambio });
    assert.equal(e('').stdout, '');
    assert.ok(devuelve(e('no-existe')));
    // Si insiste sin cerrar ninguna tarea, puede parar y se avisa a la persona; si cierra alguna, sigue.
    const otra = (activo) => lanza(n, 'H-05', n.estricto, d, { session_id: path.basename(d), stop_hook_active: activo }, { [n.env]: 'tope' });
    assert.ok(devuelve(otra(false))); const para = otra(true); assert.equal(para.status, 0); assert.match(JSON.parse(para.stdout).systemMessage, /publicar la nota/);
    const lista = path.join(d, `changes/tope/${n.tareas}`), antes = fs.readFileSync(lista, 'utf8');
    fs.writeFileSync(lista, antes.replace('- [ ] publicar', '- [x] publicar')); assert.ok(devuelve(otra(true))); fs.writeFileSync(lista, antes);
    const r = e('tope'); assert.ok(devuelve(r)); assert.match(JSON.parse(r.stdout).reason, /escribir la prueba/);
    fs.mkdirSync(path.join(d, '.claude'), { recursive: true });
    fs.writeFileSync(path.join(d, n.aplaz), 'tope: publicar\n'); assert.ok(devuelve(e('tope')));
    fs.writeFileSync(path.join(d, n.aplaz), 'tope: publicar\ntope: escribir la prueba\n'); assert.equal(e('tope').stdout, '');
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
      assert.equal(e('cases/COM-001.json'), 'pregunta'); assert.equal(e('tests/a.test.mjs'), 'pregunta'); assert.equal(e('src/a.js'), 'deja');
      const o = (command) => lanza(n, 'H-08', n.terminal, d, { cwd: c, tool_input: { command } }).decision;
      assert.equal(o('rm tests/a.test.mjs'), 'pregunta'); assert.equal(o('rm src/a.js'), 'deja');
      assert.equal(lanza(n, 'H-03', n.editar, d, { cwd: c, tool_input: { file_path: path.join(c, 'src/a.js') } }).status, 2);
      assert.match(lanza(n, 'H-04', n.pend, d, { cwd: c }).stdout, /1/);
      assert.ok(devuelve(lanza(n, 'H-05', n.estricto, d, { cwd: c, session_id: path.basename(c) }, { [n.env]: 'tope' })));
      lanza(n, 'H-06', n.relevo, d, { cwd: c }); assert.ok(fs.existsSync(path.join(c, n.punto)));
    }
    assert.ok(!fs.existsSync(path.join(d, n.punto)));
  });
}

// Lo que el proyecto tiene distinto va en .claude/hooks/proyecto.json (project.json en inglés), sin tocar los programas.
Object.assign(N.es, { config: 'proyecto.json', k: { protegido: 'protegido', carpetas: 'carpetas', ficheros: 'ficheros', alEmpezar: 'alEmpezar', codigo: 'codigo', pruebas: 'pruebas', cambios: 'cambios', tareas: 'tareas', nota: 'nota', acuerdos: 'acuerdos', aprobadas: 'aprobadas', noEsCodigo: 'noEsCodigo' } });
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
    assert.equal(edita(d, `${n.dientes}/x.mjs`).decision, 'deja');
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
      if (typeof mala === 'object' && !Array.isArray(mala)) assert.match(e.stderr, /protegido|protected/);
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
    fichaConfig(d, { [k.pruebas]: 'node -e "process.exit(0)"', minutes: 1e100, minutos: 1e100 });
    const largo = edit('src/x.py');
    assert.equal(largo.decision, 'deja'); assert.match(largo.stderr, /minut/);
  });

  test(`${idioma}: H-01 lee la lista de ficheros de la configuración`, () => {
    const d = proyecto(n, { 'notas/extra.md': 'Nota extra' });
    fichaConfig(d, { [k.alEmpezar]: ['notas/extra.md'] });
    const r = lanza(n, 'H-01', n.inicio, d, {});
    assert.equal(r.status, 0); assert.match(r.stdout, /Nota extra/); assert.doesNotMatch(r.stdout, /Regla uno/); assert.equal(r.stderr, '');
  });

  test(`${idioma}: H-04, H-05 y H-06 usan cambios, tareas y nota de la configuración`, () => {
    const d = proyecto(n, { 'trabajo/uno/pendiente.md': '- [ ] algo\n- [x] hecho\n', ['changes/tope/' + n.tareas]: '- [ ] no cuenta\n' });
    fichaConfig(d, { [k.cambios]: 'trabajo', [k.tareas]: 'pendiente.md', [k.nota]: 'otra/nota.md' });
    const a = lanza(n, 'H-04', n.pend, d, {});
    assert.equal(a.status, 0); assert.match(JSON.parse(a.stdout).systemMessage, /trabajo\/: 1/);
    const e = lanza(n, 'H-05', n.estricto, d, { session_id: 'config-' + path.basename(d) }, { [n.env]: 'uno' });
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
    // Una cabecera sangrada también cuenta.
    assert.equal(edita(d, parche('*** Update File: src/a.js', '@@', '-', '+x', '  *** Update File: cases/COM-001.json', '@@', '-a', '+b')).decision, 'bloquea');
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
  test(`${idioma}: H-05 con las tareas ilegibles deja parar, y lo dice en stderr y como systemMessage`, () => {
    const d = proyecto(n, {});
    fs.mkdirSync(path.join(d, 'changes/tope', n.tareas), { recursive: true });
    const r = lanza(n, 'H-05', n.estricto, d, { session_id: 'ilegible-' + path.basename(d) }, { [n.env]: 'tope' });
    assert.equal(r.status, 0);
    assert.ok(!devuelve(r), 'no devuelve el trabajo');
    assert.match(JSON.parse(r.stdout).systemMessage, /H-05/);
    assert.match(r.stderr, /H-05/);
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

// Todos los hooks declaran qué pasa si el programa falla: block (protegen o vigilan lo aprobado) o allow (informan, o actúan cuando la acción ya ha ocurrido).
test('cada hook declara siFalla en la configuración y en la ficha, con el mismo valor', () => {
  const esperado = { 'H-01': 'allow', 'H-02': 'block', 'H-03': 'allow', 'H-04': 'allow', 'H-05': 'allow', 'H-06': 'allow', 'H-07': 'allow', 'H-08': 'block', 'H-09': 'allow' };
  for (const [id, valor] of Object.entries(esperado)) {
    const dir = path.join(RAIZ, 'catalog/artifacts/hooks', id);
    const config = JSON.parse(fs.readFileSync(path.join(dir, 'configuracion.json'), 'utf8'));
    const ficha = JSON.parse(fs.readFileSync(path.join(dir, 'ficha.json'), 'utf8'));
    assert.ok(['block', 'allow'].includes(config.siFalla), `${id} no declara siFalla`);
    assert.equal(config.siFalla, valor, id);
    assert.equal(ficha.hook.siFalla, config.siFalla, `${id}: ficha y configuración difieren`);
  }
  assert.equal(fs.readdirSync(path.join(RAIZ, 'catalog/artifacts/hooks')).filter((x) => /^H-\d+$/.test(x)).length, Object.keys(esperado).length, 'hay un hook nuevo sin su valor esperado');
});
