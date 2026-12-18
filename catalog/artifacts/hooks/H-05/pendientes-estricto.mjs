// .claude/hooks/pendientes-estricto.mjs
// No deja terminar al agente mientras el cambio en curso tenga tareas sin marcar.
// Di cuál es el cambio al abrir la sesión:
//   Mac y Linux:        SDD_CAMBIO=tope-de-recargo claude
//   Windows PowerShell: $env:SDD_CAMBIO="tope-de-recargo"; claude
// Sin esa variable no hace nada. Úsalo en lugar de pendientes.mjs, no a la vez.
// Lee de .claude/hooks/proyecto.json: cambios, tareas.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const cambio = (process.env.SDD_CAMBIO || '').trim();
if (!cambio) process.exit(0);

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json.
const CAMBIOS = 'changes';
const TAREAS = 'tareas.md';

// Lee proyecto.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  ruta: [esRuta, 'una ruta relativa, sin «..»']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  // El fichero va en .claude/hooks/ o, si solo se usa Codex, en .codex/hooks/. Si están los dos, no se sabe cuál manda.
  const rutaClaude = join(raiz, '.claude', 'hooks', 'proyecto.json');
  const rutaCodex = join(raiz, '.codex', 'hooks', 'proyecto.json');
  const ambos = existsSync(rutaClaude) && existsSync(rutaCodex);
  const ruta = existsSync(rutaClaude) ? rutaClaude : rutaCodex;
  const nombre = ruta === rutaCodex ? '.codex/hooks/proyecto.json' : '.claude/hooks/proyecto.json';
  if (ambos) fallos.push('Existen .claude/hooks/proyecto.json y .codex/hooks/proyecto.json a la vez: deja solo uno.');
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
const { valores, fallos } = leerConfiguracion(raiz, { cambios: ['ruta', CAMBIOS], tareas: ['ruta', TAREAS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);

// Devuelve el trabajo al agente. Si ya se le devolvió y no ha cerrado ninguna tarea, es que necesita algo de ti: puede parar.
const memoria = join(tmpdir(), `pendientes-${String(entrada.session_id || 'sesion').replace(/[^\w-]/g, '')}.txt`);
function seguir(cuantas, motivo) {
  const antes = existsSync(memoria) ? Number(readFileSync(memoria, 'utf8')) : Infinity;
  writeFileSync(memoria, String(cuantas));
  if (entrada.stop_hook_active && cuantas >= antes) {
    console.log(JSON.stringify({ systemMessage: `El agente ha parado sin terminar. ${motivo}` }));
    process.exit(0);
  }
  console.log(JSON.stringify({ decision: 'block', reason: `${motivo} Termínalas. Si alguna depende de la persona, dile cuál y por qué; si se aplaza, la apunta ella en .claude/aplazamientos.txt.` }));
  process.exit(0);
}

// Si no se pueden leer las tareas o los aplazamientos, no se sabe qué queda: este hook no bloquea por eso (siFalla: allow). Deja parar y lo dice, en stderr y como aviso para ti.
try {
  // Lo que tú dejas para más tarde, una línea por tarea: «tope-de-recargo: principio del texto de la tarea».
  // Está en .claude/, que H-02 y H-08 protegen: el agente no puede aplazarse tareas sin preguntarte.
  const aplazadas = join(raiz, '.claude/aplazamientos.txt');
  const permitidas = (existsSync(aplazadas) ? readFileSync(aplazadas, 'utf8').split(/\r?\n/) : [])
    .filter((l) => l.startsWith(cambio + ':'))
    .map((l) => l.slice(cambio.length + 1).trim())
    .filter(Boolean);

  const tareas = join(raiz, valores.cambios, cambio, valores.tareas);
  if (!existsSync(tareas)) seguir(1, `No existe ${valores.cambios}/${cambio}/${valores.tareas}, así que no se sabe qué tareas quedan.`);
  const abiertas = [...readFileSync(tareas, 'utf8').matchAll(/^\s*- \[ \]\s*(.+?)\s*$/gm)]
    .map((m) => m[1])
    .filter((t) => !permitidas.some((p) => t.startsWith(p)));

  if (abiertas.length) seguir(abiertas.length, `Tareas sin marcar en ${valores.cambios}/${cambio}/${valores.tareas}: ${abiertas.length} (${abiertas.slice(0, 5).join('; ')}).`);
} catch (error) {
  const aviso = `H-05 no ha podido leer las tareas del cambio «${cambio}» (${error.message}). Se deja terminar sin comprobarlas: arréglalo y revisa a mano qué queda.`;
  console.error(aviso);
  console.log(JSON.stringify({ systemMessage: aviso }));
  process.exit(0);
}
