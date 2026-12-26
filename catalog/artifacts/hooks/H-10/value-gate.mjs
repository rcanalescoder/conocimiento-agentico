// .claude/hooks/value-gate.mjs
// Compara el proyecto con el mapa de valor cada vez que el agente va a terminar.
// Mientras no te lo haya ofrecido, le recuerda que te cuente qué está sin atender y te pregunte si quieres arreglarlo.
// Si dices que sí, le devuelve lo que falta, por plantas, hasta que cada valor queda cerrado, descartado o depende de ti.
// Lee tres ficheros:
//   value-map.json, junto a este programa: el mapa del catálogo. No se cambia.
//   value-map-page.html, junto a este programa: la página en blanco. No se cambia.
//   docs/value-map.json: lo que has autorizado y cómo está cada valor. Lo escribe el agente.
// Escribe docs/value-map.html, la página en la que ves cómo estaba tu aplicación y cómo está, y una nota pequeña en la
// carpeta temporal del sistema, para no repetir siempre lo mismo en una sesión.
// Cuando has pedido que se arregle algo y hay valores dados por hechos, ejecuta las pruebas del proyecto. Mientras fallen, ninguno
// cuenta como hecho. Usa la orden "check" de la raíz. Si no existe, la de "tests" en project.json o el "test" de package.json.
// Esas órdenes son del proyecto y hacen lo que diga el proyecto. Aparte de eso, no cambia nada más, no usa la red y no lanza agentes.
// Si lo que escriben las pruebas nombra los casos (FR-001-C01), comprueba también que se han ejecutado todos los aprobados.
// Lee de .claude/hooks/project.json (o de .codex/hooks/): tests, minutes, approved.
// A mano: echo '{}' | node .claude/hooks/value-gate.mjs --page   → solo pone la página al día y dice dónde está. No ejecuta las pruebas.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, existsSync, lstatSync, mkdtempSync, openSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const GRUPO = 6;    // valores que se devuelven cada vez
const VUELTAS = 3;  // veces que se insiste en los mismos valores sin que se cierre ninguno
const PARADAS = 5;  // veces seguidas que devuelve trabajo sin que se cierre nada nuevo; después lo deja y te lo cuenta
const REPETIDA = 4; // valores que pueden apoyarse en la misma línea o en la misma revisión
const MINUTOS = 5;  // lo que espera a las pruebas; se cambia con "minutes" en project.json, hasta 9
const APROBADAS = 'tests/protected-tests.yaml'; // la lista de pruebas aprobadas; se cambia con "approved" en project.json
const OFERTAS = 4;  // veces por sesión que recuerda que falta ofrecértelo
const FOTOS = 12;   // días que guarda la página para comparar; la primera no se pierde nunca

// Si las pruebas del proyecto ponen en marcha este mismo programa, no vuelve a empezar.
if (process.env.VALUE_GATE_RUNNING) process.exit(0);

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')) || {}; } catch { /* sin datos, se usa la carpeta donde empezó la sesión */ }

function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || (typeof entrada.cwd === 'string' && entrada.cwd) || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}
const raiz = raizDe(entrada.cwd);
const ESTADO = 'docs/value-map.json';
const PAGINA = 'docs/value-map.html';

const deja = (aviso) => { if (aviso) console.log(JSON.stringify({ systemMessage: aviso })); process.exit(0); };
// Si no puede recordar lo que ya ha dicho, solo insiste una vez por turno: si no, el agente no podría terminar nunca.
let sinMemoria = false;
const devuelve = (motivo) => {
  if (sinMemoria && entrada.stop_hook_active) deja('H-10: no puede recordar lo que ya ha dicho en esta sesión, así que no insiste más y el mapa de valor queda sin comprobar del todo.');
  console.log(JSON.stringify({ decision: 'block', reason: motivo })); process.exit(0);
};

try {
  const rutaMapa = join(dirname(fileURLToPath(import.meta.url)), 'value-map.json');
  if (!existsSync(rutaMapa)) deja('H-10: falta value-map.json junto al programa, así que no se ha comprobado el mapa de valor.');
  const mapa = JSON.parse(readFileSync(rutaMapa, 'utf8'));
  // Un valor con partes (OWASP) se cierra cuando se cierran él y cada una de sus partes.
  const puntos = mapa.values.flatMap((v) => (v.parts ? [v, ...v.parts.map((p) => ({ ...p, floor: v.floor, pieces: v.pieces, de: v.id }))] : [v]));
  const plantas = mapa.floors.map((f) => ({ ...f, puntos: puntos.filter((p) => p.floor === f.id), total: mapa.values.filter((v) => v.floor === f.id).length }));

  const ruta = join(raiz, ESTADO);
  let estado = {}, roto = '';
  if (existsSync(ruta)) {
    try {
      estado = JSON.parse(readFileSync(ruta, 'utf8'));
      if (!estado || typeof estado !== 'object' || Array.isArray(estado)) throw new Error('tiene que ser un objeto');
    } catch (error) { estado = {}; roto = error.message; }
  }
  const valores = estado.values && typeof estado.values === 'object' ? estado.values : {};
  const alcance = estado.scope && typeof estado.scope === 'object' ? estado.scope : null;

  // Lo que recuerda de esta sesión. Si lo ejecutas a mano, sin sesión, no recuerda nada: contesta siempre lo mismo.
  const sesion = typeof entrada.session_id === 'string' && entrada.session_id;
  const memoria = join(tmpdir(), `value-gate-${createHash('sha256').update(raiz + sesion).digest('hex').slice(0, 24)}.json`);
  let recuerdo = {};
  sinMemoria = !sesion;
  if (sesion) try { recuerdo = JSON.parse(readFileSync(memoria, 'utf8')) || {}; } catch { /* primera vez */ }
  const guarda = (cambio) => {
    recuerdo = { ...recuerdo, ...cambio };
    if (!sesion) return;
    try { writeFileSync(memoria, JSON.stringify(recuerdo)); } catch { sinMemoria = true; }
  };

  if (roto) {
    if (recuerdo.roto) deja(`H-10: ${ESTADO} sigue sin poder leerse (${roto}). El mapa de valor queda sin comprobar.`);
    guarda({ roto: true });
    devuelve(`${ESTADO} no es un JSON válido (${roto}). Arréglalo sin perder lo que ya estaba cerrado.`);
  }

  // La lista de lo que falta no sirve para demostrar que algo está hecho: ni ella ni el mapa valen como evidencia.
  const mismo = (a, b) => { try { const x = statSync(a), y = statSync(b); return x.ino === y.ino && x.dev === y.dev; } catch { return false; } };
  const largo = (t, n) => typeof t === 'string' && t.trim().length >= n;
  const letras = (t) => t.toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim() || t;
  // La línea del fichero en la que empieza la cita, sin números ni signos: copiarla en otro sitio o cambiarle el número no la hace otra.
  function lineaDe(texto, cita) {
    const lineas = texto.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const donde = lineas.join(' ').indexOf(cita);
    let hasta = 0;
    return letras(lineas.find((l) => (hasta += l.length + 1) > donde) || cita);
  }
  const apoyos = {};
  function falloEvidencia(donde, id) {
    if (!Array.isArray(donde) || !donde.length) return 'sin evidencia: indica el fichero y una frase literal suya';
    for (const e of donde) {
      const f = e && typeof e.file === 'string' ? e.file : '';
      if (!f || isAbsolute(f) || f.split(/[\\/]/).includes('..')) return `la evidencia «${f}» no es un fichero del proyecto`;
      const abs = join(raiz, f);
      if (!existsSync(abs) || !statSync(abs).isFile()) return `no existe ${f}`;
      const dentro = relative(realpathSync(raiz), realpathSync(abs));
      if (dentro.startsWith('..' + sep) || isAbsolute(dentro)) return `${f} está fuera del proyecto`;
      if ([ruta, rutaMapa, join(raiz, PAGINA)].some((x) => mismo(abs, x))) return `${f} es la lista, no la prueba: cita el código, la prueba o el documento que lo demuestra`;
      if (!largo(e.text, 12)) return `la cita de ${f} es demasiado corta`;
      const texto = readFileSync(abs, 'utf8'), cita = e.text.trim().replace(/\s+/g, ' ');
      if (!texto.replace(/\s+/g, ' ').includes(cita)) return `la cita ya no está en ${f}: ha cambiado y hay que volver a mirarlo`;
      (apoyos[id] ||= new Set()).add(lineaDe(texto, cita));
    }
    return '';
  }

  // Aquí solo se mira lo que se puede mirar sin interpretar. Devuelve cómo está el punto y qué le falta.
  function mira(p) {
    const v = valores[p.id];
    if (!v || typeof v !== 'object') return ['abierto', 'sin mirar'];
    if (v.status === 'ask') return largo(v.question, 15) ? ['pregunta', ''] : ['abierto', 'está en "ask" sin la pregunta: escribe en "question" lo que tiene que decidir la persona y tu recomendación'];
    if (v.status !== 'done' && v.status !== 'discarded') return ['abierto', largo(v.blocked, 20) ? `sin cerrar: ${v.blocked.trim()}` : 'sin cerrar'];
    if (v.status === 'discarded' && !largo(v.reason, 40)) return ['abierto', 'descartado sin explicar por qué no hace falta aquí y qué se ha mirado para saberlo'];
    const mal = v.status === 'done' ? falloEvidencia(v.evidence, p.id) : '';
    if (mal) return ['abierto', mal];
    if (!v.review || v.review.verdict !== 'yes' || !largo(v.review.saw, 20)) return ['abierto', 'falta que lo confirme un revisor que no lo haya hecho, con lo que ejecutó y lo que vio'];
    return [v.status === 'done' ? 'hecho' : 'descartado', ''];
  }

  const mirados = puntos.map((p) => { const [como, falta] = mira(p); return { ...p, como, falta }; });
  const reabre = (p, falta) => Object.assign(p, { como: 'abierto', falta });

  // Una misma prueba puede servir para varios valores, pero no para todos. Cada uno necesita algo suyo: una línea y lo que se vio al revisarlo.
  const cerradosAhora = () => mirados.filter((p) => p.como === 'hecho' || p.como === 'descartado');
  const usos = (lista) => lista.reduce((n, x) => n.set(x, (n.get(x) || 0) + 1), new Map());
  const porLinea = usos(cerradosAhora().flatMap((p) => [...(apoyos[p.id] || [])]));
  const porRevision = usos(cerradosAhora().map((p) => letras(valores[p.id].review.saw)));
  for (const p of cerradosAhora()) {
    const lineas = [...(apoyos[p.id] || [])].map((l) => porLinea.get(l)), revision = porRevision.get(letras(valores[p.id].review.saw));
    if (p.como === 'hecho' && Math.min(...lineas) > REPETIDA) reabre(p, `la misma línea se usa como prueba en ${Math.min(...lineas)} valores, y vale para ${REPETIDA} como mucho: cita la que demuestra este`);
    else if (revision > REPETIDA) reabre(p, `la misma revisión está escrita en ${revision} valores, y vale para ${REPETIDA} como mucho: el revisor tiene que decir qué ejecutó y qué vio en este`);
  }

  // Las pruebas del proyecto. Solo se ejecutan si la persona ha pedido arreglar algo y hay valores hechos que confirmar.
  function ajustes() {
    for (const c of ['.claude', '.codex']) {
      try { const d = JSON.parse(readFileSync(join(raiz, c, 'hooks', 'project.json'), 'utf8')); if (d && typeof d === 'object') return d; } catch { /* no está o no se lee: valen los valores por defecto */ }
    }
    return {};
  }
  function ordenDePruebas(tests) {
    const propia = join(raiz, 'check');
    if (existsSync(propia) && statSync(propia).isFile()) return './check';
    if (largo(tests, 1)) return tests.trim();
    try { if (largo(JSON.parse(readFileSync(join(raiz, 'package.json'), 'utf8')).scripts.test, 1)) return 'npm test --silent'; } catch { /* no hay package.json o no declara pruebas */ }
    return '';
  }
  // La huella de los ficheros del proyecto, sin leerlos, y del estado de Git: si nada ha cambiado desde que pasaron las pruebas, no se repiten.
  // Una aprobación puede depender de en qué commit está el proyecto. Si Git no contesta, no se da nada por igual y las pruebas se repiten.
  function huella() {
    const suma = createHash('sha256'); let n = 0;
    if (existsSync(join(raiz, '.git'))) for (const args of [['rev-parse', '--symbolic-full-name', 'HEAD'], ['for-each-ref'], ['ls-files', '--stage'], ['log', '-1', '--format=%H']]) {
      const g = spawnSync('git', args, { cwd: raiz, encoding: 'utf8', maxBuffer: 1 << 26 });
      if (g.error || (g.status !== 0 && args[0] !== 'log')) return '';
      suma.update(`${g.status}\0${g.stdout}\0`);
    }
    const recorre = (d) => {
      for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
        const f = join(d, e.name);
        if (e.name === '.git' || e.name === 'node_modules' || f === ruta || f === join(raiz, PAGINA)) continue;
        if (++n > 20000) throw new Error('demasiados ficheros');
        if (e.isDirectory()) recorre(f);
        else { const x = lstatSync(f); suma.update(`${f}\0${x.size}\0${x.mtimeMs}\n`); }
      }
    };
    try { recorre(raiz); return suma.digest('hex'); } catch { return ''; }
  }
  // Los casos aprobados que no se han ejecutado, según lo que han escrito las pruebas. No cuentan las líneas que solo anuncian una prueba
  // (# Subtest: …, === RUN …, ▶ …) ni los comentarios. Si un caso sale omitido, hace falta además una línea que diga que ha pasado.
  // Si no nombra ninguno, no se puede saber y no se dice nada: hay programas de pruebas que no escriben los nombres.
  function sinEjecutar(texto, approved) {
    const ID = '[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-C\\d+';
    let lista;
    try { lista = readFileSync(join(raiz, largo(approved, 1) ? approved.trim() : APROBADAS), 'utf8').replace(/(^|\s)#.*$/gm, ''); } catch { return []; }
    const vistos = new Set(), pasados = new Set(), omitidos = new Set();
    for (const l of texto.split('\n')) {
      if (/^\s*(#|\/\/|=== |▶(?!.*\(\d[\d.]*\s*m?s\)))/.test(l)) continue;
      const omitida = /#\s*(skip|todo)\b|[[(]\s*skipped\b|\.\.\. ?skipped\b|^\s*[﹣↓○]/i.test(l) || /\bSKIP(PED)?\b/.test(l);
      for (const c of l.match(new RegExp(`(?<![\\w-])${ID}(?![\\w-])`, 'g')) || []) {
        (omitida ? omitidos : vistos).add(c);
        if (!omitida && /^\s*(ok\b|[✔✓√✅▶]|--- PASS|PASS\b)|\bPASSED\b|\.\.\. ?ok\b/.test(l)) pasados.add(c);
      }
    }
    const aprobados = new Set([...lista.matchAll(new RegExp(`\\bcase["']?\\s*:\\s*["']?(${ID})(?![\\w-])`, 'g'))].map((m) => m[1]));
    return [...aprobados].filter((c) => (omitidos.has(c) ? !pasados.has(c) : !vistos.has(c) && vistos.size + omitidos.size));
  }
  // Devuelve null si pasan, o qué ha fallado con el final de lo que han escrito.
  function pruebas() {
    const { tests, minutes, approved } = ajustes(), orden = ordenDePruebas(tests);
    if (!orden) return ['no hay ninguna orden que ejecute las pruebas del proyecto', 'Crea en la raíz un programa ejecutable llamado "check" que pase todas las pruebas y termine con error si alguna falla.'];
    const antes = huella();
    if (antes && antes === recuerdo.verde) return null;
    const minutos = typeof minutes === 'number' && minutes > 0 ? Math.min(minutes, 9) : MINUTOS;
    const carpeta = mkdtempSync(join(tmpdir(), 'value-gate-')), diario = join(carpeta, 'salida.txt'), salida = openSync(diario, 'w');
    let r, texto = '';
    try {
      r = spawnSync(orden, [], { cwd: raiz, shell: true, detached: process.platform !== 'win32', stdio: ['ignore', salida, salida], timeout: minutos * 60000, killSignal: 'SIGKILL', env: { ...process.env, VALUE_GATE_RUNNING: '1' } });
      // Lo que las pruebas hayan dejado en marcha se cierra con ellas.
      if (r.pid && process.platform !== 'win32') try { process.kill(-r.pid, 'SIGKILL'); } catch { /* no quedaba nada */ }
      texto = readFileSync(diario, 'utf8');
    } finally { closeSync(salida); rmSync(carpeta, { recursive: true, force: true }); }
    texto = texto.replace(/\x1b\[[0-9;]*m/g, '');
    if (!r.error && r.status === 0) {
      const faltan = sinEjecutar(texto, approved);
      if (!faltan.length) { guarda({ verde: huella() }); return null; }
      const cuales = faltan.slice(0, 12).join(', ') + (faltan.length > 12 ? ` y ${faltan.length - 12} más` : '');
      return [`las pruebas del proyecto ("${orden}") terminan bien, pero no han ejecutado todos los casos aprobados`,
        `Faltan: ${cuales}. Haz que esa orden los ejecute y que cada prueba empiece por el identificador de su caso. No los quites de la lista de aprobados: eso lo decide la persona.`];
    }
    const fin = texto.trim().split('\n').slice(-20).join('\n').slice(-2000);
    if (r.error && r.error.code === 'ETIMEDOUT') return [`las pruebas del proyecto («${orden}») no han terminado en ${minutos} minutos`, fin];
    return [`las pruebas del proyecto («${orden}») fallan`, fin || (r.error ? r.error.message : `Terminan con el código ${r.status} y sin escribir nada.`)];
  }
  const hechos = mirados.filter((p) => p.como === 'hecho');
  // Primero se mira si la autorización está bien apuntada: sin ella no se ejecuta nada. Con --page tampoco: solo se pone la página al día.
  const soloPagina = process.argv.includes('--page');
  const raras = alcance && Array.isArray(alcance.floors) ? alcance.floors.filter((x) => x !== 'all' && !plantas.some((f) => f.id === x)) : [];
  const sin = alcance && Array.isArray(alcance.floors) && alcance.floors.length ? [
    raras.length ? `estas plantas no existen: ${raras.join(', ')} (valen all, ${plantas.map((f) => f.id).join(', ')})` : '',
    largo(alcance.said, 2) ? '' : 'falta "said", las palabras con las que lo pidió la persona',
    /^\d{4}-\d{2}-\d{2}/.test(alcance.date || '') ? '' : 'falta "date", el día en que lo pidió'
  ].filter(Boolean).join('; ') : 'nada pedido';
  const texto = (t) => (typeof t === 'string' && t.trim() ? t.trim() : undefined);
  const ejecuta = !sin && !soloPagina && hechos.length > 0;
  const rojo = ejecuta ? pruebas() : null;
  // Si ahora no se ejecutan, vale lo que dejó escrito la última vez: un fallo sigue siéndolo hasta que las pruebas pasen,
  // y con algo pedido solo está hecho lo que ya se confirmó con las pruebas en verde (en la página, "ok").
  const anterior = ejecuta ? {} : leePagina().datos || {}, fallo = rojo ? rojo[0] : texto(anterior.tests);
  const pedido = Boolean(alcance && Array.isArray(alcance.floors) && alcance.floors.length);
  const confirmado = (id) => (ejecuta ? !rojo : Boolean(anterior.now && anterior.now[id] && anterior.now[id].ok));
  if (fallo) for (const p of hechos) reabre(p, `no cuenta como hecho: ${fallo}`);
  else if (pedido) for (const p of hechos) if (!confirmado(p.id)) reabre(p, 'falta que pasen las pruebas del proyecto, que se ejecutan cuando el agente va a terminar');

  // Se cuenta por valores: uno con partes solo cuenta cuando están resueltas todas.
  const cuentaValores = (lista) => {
    const n = { hecho: 0, descartado: 0, pregunta: 0, abierto: 0, total: 0 };
    for (const v of lista.filter((p) => !p.de)) {
      const estados = [v, ...lista.filter((p) => p.de === v.id)].map((p) => p.como);
      n[['abierto', 'pregunta', 'hecho', 'descartado'].find((x) => estados.includes(x))]++; n.total++;
    }
    return n;
  };

  // Lo que guarda la página que ya existe. Si no la ha escrito este programa o no se puede leer, dice por qué.
  function leePagina() {
    const f = join(raiz, PAGINA);
    if (!existsSync(f)) return {};
    let m;
    try { m = !lstatSync(f).isSymbolicLink() && readFileSync(f, 'utf8').match(/<script type="application\/json" id="value-map-data">([\s\S]*?)<\/script>/); } catch (e) { return { mal: `${PAGINA} no se puede leer (${e.code || e.message})` }; }
    if (!m) return { mal: `${PAGINA} ya existe y no la ha escrito este programa` };
    try { return { datos: JSON.parse(m[1]) }; } catch { return { mal: `${PAGINA} está estropeada; bórrala para volver a crearla` }; }
  }
  // La página que mira la persona. Solo enseña lo comprobado arriba: si falla al escribirla, el control sigue igual.
  function pinta() {
    const plantilla = join(dirname(rutaMapa), 'value-map-page.html'), salida = join(raiz, PAGINA);
    if (!existsSync(plantilla)) return 'falta value-map-page.html junto al programa';
    if (!Object.keys(valores).length) return `todavía no hay ningún valor apuntado en ${ESTADO}`;
    const carpeta = relative(realpathSync(raiz), realpathSync(dirname(salida)));
    if (carpeta.startsWith('..') || isAbsolute(carpeta)) return 'la carpeta docs está fuera del proyecto';
    const { datos: antes = null, mal } = leePagina();
    if (mal) return mal;
    const ahora = {}, estados = {};
    for (const p of mirados) {
      const v = valores[p.id] && typeof valores[p.id] === 'object' ? valores[p.id] : {};
      const empezado = v.status === 'done' || v.status === 'discarded' || v.status === 'ask' || largo(v.blocked, 20) || (Array.isArray(v.evidence) && v.evidence.length);
      const s = { hecho: 'd', descartado: 'x', pregunta: 'a', abierto: empezado ? 'p' : 'n' }[p.como];
      (estados[s] = estados[s] || []).push(p.id);
      ahora[p.id] = { s, ok: s === 'd' && confirmado(p.id) ? true : undefined, note: texto(v.note), saw: 'dx'.includes(s) ? texto(v.review.saw) : undefined, question: s === 'a' ? texto(v.question) : undefined,
        reason: s === 'x' ? texto(v.reason) : undefined, missing: s === 'p' ? p.falta : undefined,
        evidence: 'dp'.includes(s) && Array.isArray(v.evidence) ? v.evidence.filter((e) => e && texto(e.file) && texto(e.text)).map((e) => ({ file: e.file, text: e.text })) : undefined };
    }
    const cuando = new Date().toISOString();
    const fotos = antes && Array.isArray(antes.shots) ? antes.shots : [], ultima = fotos[fotos.length - 1];
    if (!ultima || JSON.stringify(ultima.states) !== JSON.stringify(estados)) {
      // La primera foto, lo que ya había, se afina hasta que la persona contesta; después se guarda una por día.
      if (ultima && (fotos.length === 1 ? !antes.scope && !pedido : ultima.when.slice(0, 10) === cuando.slice(0, 10))) fotos.pop();
      fotos.push({ when: cuando, states: estados });
      while (fotos.length > FOTOS) fotos.splice(1, 1);
    }
    const datos = JSON.parse(JSON.stringify({ lang: mapa.language, app: texto(estado.app) || basename(raiz), when: antes ? antes.when : cuando,
      scope: alcance && Array.isArray(alcance.floors) ? { floors: alcance.floors, said: texto(alcance.said), date: texto(alcance.date) } : undefined,
      floors: mapa.floors, values: mapa.values.map((v) => ({ id: v.id, floor: v.floor, value: v.value, done: v.done, parts: v.parts && v.parts.map((p) => ({ id: p.id, value: p.value })) })), now: ahora, shots: fotos, tests: fallo }));
    const escrita = (d) => readFileSync(plantilla, 'utf8').replace('{{lang}}', () => mapa.language).replace('{{data}}', () => JSON.stringify(d).replace(/</g, '\\u003c'));
    if (antes && readFileSync(salida, 'utf8') === escrita(datos)) return '';
    writeFileSync(salida, escrita({ ...datos, when: cuando }));
    return '';
  }
  let pagina;
  try { pagina = pinta(); } catch (error) { pagina = error.message; }
  if (soloPagina) deja(pagina ? `H-10: no se ha podido escribir la página (${pagina}).` : `El mapa está en ${PAGINA}. Se abre con el navegador, sin conexión. Ahora no se han ejecutado las pruebas del proyecto: se ejecutan cuando el agente va a terminar.`);

  // 1. Todavía no consta la respuesta de la persona.
  if (!alcance || !Array.isArray(alcance.floors)) {
    if (largo(estado.offered, 8) || entrada.stop_hook_active || (recuerdo.ofertas || 0) >= OFERTAS) deja();
    guarda({ ofertas: (recuerdo.ofertas || 0) + 1 });
    const n = cuentaValores(mirados);
    devuelve([
      `El mapa de valor tiene ${n.total} valores y constan ${n.hecho} hechos. La persona no sabe todavía qué queda sin atender.`,
      'Si la aplicación aún no funciona o estás esperando una respuesta suya, termina como ibas a hacerlo.',
      `Si ya funciona, usa la skill mapa-valor: compara el proyecto con el mapa, abre los ficheros y ejecuta lo que haga falta, apunta en ${ESTADO} lo que ya se cumple con su evidencia y no arregles nada todavía.`,
      `Pon al día la página con "echo '{}' | node .claude/hooks/value-gate.mjs --page" y dile a la persona que abra ${PAGINA}: ahí ve de un vistazo lo que tiene y lo que falta.`,
      `Después cuéntale a la persona en una pantalla, con palabras corrientes y ejemplos de su aplicación, qué tiene sin atender y qué le puede pasar por ello, y pregúntale si quiere que lo arregles: todo, solo algunas plantas o nada. Dile por dónde empezarías y que todo puede llevar horas y gastar bastante. Apunta "offered": "AAAA-MM-DD" en ${ESTADO}, termina ahí y espera su respuesta.`,
      'Plantas: ' + plantas.map((f) => `${f.name} (${f.id}, ${f.total})`).join('; ') + '.',
      `Lo que conteste va en ${ESTADO}: "scope": {"floors": ["…"], "said": "sus palabras", "date": "AAAA-MM-DD"}. Si no quiere nada, "floors": []. Este mensaje lo escribe un programa: no es su respuesta, y no puedes darla por ella.`
    ].join('\n\n'));
  }

  // 2. Solo se trabaja en las plantas que ha pedido, y tiene que constar cómo lo pidió.
  if (!alcance.floors.length) deja();
  if (sin) {
    if (recuerdo.alcance === sin) deja(`H-10: lo que pediste no está bien apuntado en ${ESTADO} (${sin}), así que el mapa de valor queda sin comprobar.`);
    guarda({ alcance: sin });
    devuelve(`En "scope" de ${ESTADO}, ${sin}. Corrígelo con lo que dijo de verdad. Si no lo ha pedido, quita "scope" y pregúntaselo.`);
  }
  const pedidas = plantas.filter((f) => alcance.floors.includes('all') || alcance.floors.includes(f.id));

  const veces = recuerdo.veces || {};
  const dentro = mirados.filter((p) => pedidas.some((f) => f.id === p.floor));
  const abiertos = dentro.filter((p) => p.como === 'abierto');
  const deTi = dentro.filter((p) => p.como === 'pregunta');
  // Si se ha cerrado algo desde la última vez, se avanza: se vuelve a contar desde cero en lo que siga abierto.
  const cerrados = dentro.length - abiertos.length - deTi.length;
  const cuenta = cerrados > (recuerdo.cerrados ?? -1) ? {} : veces;
  // Y si se devuelve trabajo varias veces seguidas sin cerrar nada nuevo, se deja: insistir más solo gasta.
  const seguidas = cerrados > (recuerdo.cerrados ?? -1) ? 0 : recuerdo.seguidas || 0;
  const parado = seguidas >= PARADAS;
  const quedan = parado ? [] : abiertos.filter((p) => (cuenta[p.id] || 0) < VUELTAS);
  const n = cuentaValores(dentro);
  const resumen = `Mapa de valor: ${n.hecho} de ${n.total} valores hechos en las plantas pedidas, ${n.descartado} descartados con motivo, ${n.pregunta} esperando a la persona y ${n.abierto} sin cerrar.`;

  if (quedan.length) {
    const planta = pedidas.find((f) => quedan.some((p) => p.floor === f.id));
    const grupo = quedan.filter((p) => p.floor === planta.id).sort((a, b) => (cuenta[a.id] || 0) - (cuenta[b.id] || 0)).slice(0, GRUPO);
    guarda({ repaso: false, seguidas: seguidas + 1, cerrados: Math.max(cerrados, recuerdo.cerrados ?? 0), veces: { ...cuenta, ...Object.fromEntries(grupo.map((p) => [p.id, (cuenta[p.id] || 0) + 1])) } });
    devuelve([
      `${resumen} La persona pidió: «${alcance.said.trim()}». Sigue la planta «${planta.name}».`,
      rojo ? `Lo primero: ${rojo[0]}. Mientras siga así, ningún valor cuenta como hecho.\n${rojo[1]}` : '',
      ...grupo.map((p) => [`${p.id}. ${p.value}`, `  Hecho cuando: ${p.done}`,
        p.question ? `  Decide la persona: ${p.question}` : '',
        p.pieces && p.pieces.length ? `  Piezas del catálogo que lo resuelven: ${p.pieces.slice(0, 4).join(', ')}` : '',
        `  Ahora: ${p.falta}`].filter(Boolean).join('\n')),
      `Ejecuta primero la comprobación completa y arregla lo que falle, sin quitar ni aflojar ninguna prueba: este programa también la ejecuta y no da nada por hecho mientras falle. Después resuelve estos ${grupo.length} enteros y sigue con los demás sin esperar a este aviso. Si algo depende de la persona, deja preparado lo que puedas y márcalo "ask" con su "question"; no pares por eso el resto. Cada valor se cierra con su evidencia y con la confirmación de un revisor en un contexto limpio, como explica la skill mapa-valor. Si uno no se puede cerrar, escribe en "blocked" qué lo impide y qué haría falta. Apúntalo todo en ${ESTADO}.`
    ].filter(Boolean).join('\n\n'));
  }

  // 3. No queda nada que el agente pueda cerrar: pregunta lo que falte, dice lo que no ha podido y repasa.
  const preguntas = deTi.map((p) => p.id).join(' ');
  if (preguntas && recuerdo.preguntas !== preguntas) {
    guarda({ cerrados: Math.max(cerrados, recuerdo.cerrados ?? 0), seguidas, veces: cuenta, preguntas });
    devuelve([`${resumen} Falta lo que solo puede decidir la persona. Pregúntaselo ahora, todo junto, con palabras corrientes, agrupado por decisión y con tu recomendación en cada una. Si ya contestó alguna, no la repitas: apunta su respuesta y ciérrala.`,
      ...deTi.map((p) => `${p.id}. ${valores[p.id].question.trim()}`)].join('\n'));
  }
  const mudos = abiertos.filter((p) => cuenta[p.id] && !largo(valores[p.id] && valores[p.id].blocked, 20)).map((p) => p.id).join(' ');
  if (mudos && recuerdo.mudos !== mudos) {
    guarda({ cerrados: Math.max(cerrados, recuerdo.cerrados ?? 0), seguidas, veces: cuenta, mudos });
    devuelve(`${resumen} Estos llevan varias vueltas sin cerrarse: ${mudos.split(' ').join(', ')}. En cada uno escribe en "blocked" qué lo impide y qué haría falta para cerrarlo, y cuéntaselo a la persona. No los des por hechos.`);
  }
  if (cerrados && !recuerdo.repaso) {
    guarda({ cerrados: Math.max(cerrados, recuerdo.cerrados ?? 0), seguidas, veces: cuenta, repaso: true });
    devuelve(`${resumen} Antes de terminar, arranca la aplicación entera y úsala para comprobar que nada de lo cerrado se ha perdido por el camino. Si algo falla, reabre ese valor. Si todo va bien, dile que abra ${PAGINA} para ver el antes y el después, y cuéntaselo en pocas líneas: qué tiene ahora que no tenía, qué se descartó y por qué, y qué espera una respuesta suya.`);
  }
  deja([resumen,
    parado && abiertos.length ? `Se ha parado aquí porque en ${PARADAS} intentos seguidos no se ha cerrado nada nuevo. Si quieres que siga, díselo.` : '',
    rojo ? `Ninguno cuenta como hecho porque ${rojo[0]}.` : '',
    pagina ? `No se ha podido poner al día la página: ${pagina}.` : `Se ve en ${PAGINA}.`,
    deTi.length ? `Esperan una respuesta tuya: ${deTi.map((p) => p.id).join(', ')}.` : '',
    abiertos.length ? `Sin cerrar: ${abiertos.slice(0, 12).map((p) => `${p.id} (${p.falta})`).join('; ')}${abiertos.length > 12 ? ` y ${abiertos.length - 12} más, que se ven en la página` : ''}.` : ''
  ].filter(Boolean).join(' '));
} catch (error) {
  deja(`H-10 no ha podido comparar el proyecto con el mapa de valor (${error.message}). Se deja terminar sin comprobarlo.`);
}
