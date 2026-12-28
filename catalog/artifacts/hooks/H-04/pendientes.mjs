// .claude/hooks/pendientes.mjs
// Cuando el agente va a terminar, mira si quedan tareas sin marcar.
// Si no le dices nada más, te avisa de cuántas quedan y lo deja terminar.
// Si al abrir la sesión le dices cuál es el cambio en curso, no lo deja terminar mientras ese cambio tenga tareas sin marcar:
//   Mac y Linux:        SDD_CAMBIO=tope-de-recargo claude
//   Windows PowerShell: $env:SDD_CAMBIO="tope-de-recargo"; claude
// Con Codex es igual, cambiando claude por codex.
// Si está instalado H-10 y le toca a él devolver el trabajo, este programa solo avisa: dos hooks no retienen el mismo cierre.
// Lee de .claude/hooks/project.json: changes, tasks.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cambio = (process.env.SDD_CAMBIO || '').trim();

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json.
const CAMBIOS = 'changes';
const TAREAS = 'tasks.md';

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  ruta: [esRuta, 'una ruta relativa, sin «..»']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  // El fichero va en .claude/hooks/ o, si solo se usa Codex, en .codex/hooks/. Si están los dos, no se sabe cuál manda.
  const rutaClaude = join(raiz, '.claude', 'hooks', 'project.json');
  const rutaCodex = join(raiz, '.codex', 'hooks', 'project.json');
  const ambos = existsSync(rutaClaude) && existsSync(rutaCodex);
  const ruta = existsSync(rutaClaude) ? rutaClaude : rutaCodex;
  const nombre = ruta === rutaCodex ? '.codex/hooks/project.json' : '.claude/hooks/project.json';
  if (ambos) fallos.push('Existen .claude/hooks/project.json y .codex/hooks/project.json a la vez: deja solo uno.');
  else if (existsSync(ruta)) {
    try {
      datos = JSON.parse(readFileSync(ruta, 'utf8'));
      if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('tiene que ser un objeto');
    } catch (error) {
      datos = {};
      fallos.push(`${nombre} no es un JSON válido (${error.message}).`);
    }
  }
  for (const [clave, [tipo, defecto]] of Object.entries(esperado)) {
    const [padre, hijo] = clave.split('.');
    let valor = datos[padre];
    valores[clave] = defecto;
    if (hijo && valor !== undefined) {
      if (!valor || typeof valor !== 'object' || Array.isArray(valor)) { fallos.push(`${nombre}: la clave «${padre}» debe ser un objeto.`); continue; }
      valor = valor[hijo];
    }
    if (valor === undefined) continue;
    if (TIPOS[tipo][0](valor)) valores[clave] = valor;
    else fallos.push(`${nombre}: la clave «${clave}» debe ser ${TIPOS[tipo][1]}.`);
  }
  return { valores, fallos: [...new Set(fallos)] };
}

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || (typeof entrada.cwd === 'string' && entrada.cwd) || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sin datos, se usa la carpeta donde empezó la sesión */ }
const raiz = raizDe(entrada.cwd);
const { valores, fallos } = leerConfiguracion(raiz, { changes: ['ruta', CAMBIOS], tasks: ['ruta', TAREAS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);

const avisa = (texto) => { console.log(JSON.stringify({ systemMessage: texto })); process.exit(0); };

// Sin cambio indicado: cuenta las casillas vacías de todos los cambios y avisa.
if (!cambio) {
  const carpeta = join(raiz, valores.changes);
  let abiertas = 0;
  for (const c of existsSync(carpeta) ? readdirSync(carpeta) : []) {
    const ruta = join(carpeta, c, valores.tasks);
    if (existsSync(ruta)) abiertas += (readFileSync(ruta, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
  }
  if (abiertas) avisa(`Tareas sin marcar en ${valores.changes}/: ${abiertas}.`);
  process.exit(0);
}

// ¿Puede devolver H-10 el trabajo en este mismo cierre? Puede si está al lado con su mapa y todavía no te ha ofrecido el repaso, o si has pedido plantas.
function mandaElMapa() {
  const aqui = dirname(fileURLToPath(import.meta.url));
  if (!existsSync(join(aqui, 'value-gate.mjs')) || !existsSync(join(aqui, 'value-map.json'))) return false;
  const ruta = join(raiz, 'docs/value-map.json');
  let estado = {};
  if (existsSync(ruta)) try { estado = JSON.parse(readFileSync(ruta, 'utf8')); } catch { return true; }
  if (!estado || typeof estado !== 'object' || Array.isArray(estado)) return true;
  const plantas = estado.scope && estado.scope.floors;
  if (Array.isArray(plantas)) return plantas.length > 0;
  return !(typeof estado.offered === 'string' && estado.offered.trim().length >= 8) && !entrada.stop_hook_active;
}

// Devuelve el trabajo al agente. Si ya se le devolvió y no ha cerrado ninguna tarea, es que necesita algo de ti: puede parar.
const memoria = join(tmpdir(), `pendientes-${String(entrada.session_id || 'sesion').replace(/[^\w-]/g, '')}.txt`);
function seguir(cuantas, motivo) {
  if (mandaElMapa()) avisa(`${motivo} H-04 no retiene al agente porque de este cierre se ocupa H-10, el control del mapa de valor.`);
  const antes = existsSync(memoria) ? Number(readFileSync(memoria, 'utf8')) : Infinity;
  writeFileSync(memoria, String(cuantas));
  if (entrada.stop_hook_active && cuantas >= antes) avisa(`El agente ha parado sin terminar. ${motivo}`);
  console.log(JSON.stringify({ decision: 'block', reason: `${motivo} Termínalas. Si alguna depende de la persona, dile cuál y por qué; si se aplaza, la apunta ella en .claude/aplazamientos.txt.` }));
  process.exit(0);
}

// Si no se pueden leer las tareas o los aplazamientos, no se sabe qué queda: este hook no retiene al agente por eso (siFalla: allow). Lo deja terminar y lo dice, en stderr y como aviso para ti.
try {
  // Lo que tú dejas para más tarde, una línea por tarea: «tope-de-recargo: principio del texto de la tarea».
  // Está en .claude/, que H-02 y H-08 protegen: el agente no puede aplazarse tareas sin preguntarte.
  const aplazadas = join(raiz, '.claude/aplazamientos.txt');
  const permitidas = (existsSync(aplazadas) ? readFileSync(aplazadas, 'utf8').split(/\r?\n/) : [])
    .filter((l) => l.startsWith(cambio + ':'))
    .map((l) => l.slice(cambio.length + 1).trim())
    .filter(Boolean);

  const abiertas = [...readFileSync(join(raiz, valores.changes, cambio, valores.tasks), 'utf8').matchAll(/^\s*- \[ \][ \t]*(.*?)[ \t]*\r?$/gm)]
    .map((m) => m[1] || '(casilla sin texto)')
    .filter((t) => !permitidas.some((p) => t.startsWith(p)));

  if (abiertas.length) seguir(abiertas.length, `Tareas sin marcar en ${valores.changes}/${cambio}/${valores.tasks}: ${abiertas.length} (${abiertas.slice(0, 5).join('; ')}).`);
} catch (error) {
  const causa = error.code === 'ENOENT' ? `no existe ${valores.changes}/${cambio}/${valores.tasks}` : error.message;
  const aviso = `H-04 no ha podido leer las tareas del cambio «${cambio}» (${causa}). Se deja terminar sin comprobarlas: arréglalo y revisa a mano qué queda.`;
  console.error(aviso);
  avisa(aviso);
}
