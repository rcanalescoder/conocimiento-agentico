// .claude/hooks/inicio.mjs
// Al abrir la sesión, enseña al agente las reglas del proyecto y cómo quedó el trabajo.
// Lo que un hook de SessionStart escribe por pantalla entra en el contexto del agente.
// Lee de .claude/hooks/project.json: onStart.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json.
const FICHEROS = ['docs/constitution.md', 'docs/handover.md', 'throwaway/workpoint.md'];

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»']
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

// Al empezar, el proyecto es la carpeta en la que se abre la sesión: la variable de Claude Code o, si no existe, la carpeta que manda la herramienta.
let entrada = {};
try { if (!process.stdin.isTTY) entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sin datos, se usa la carpeta de la sesión */ }
// Si la sesión se abre en una carpeta de dentro del repositorio, sube hasta la que tiene .git; si no hay Git, se queda en la de la sesión.
function raizDe(inicio) {
  for (let d = inicio; ; d = dirname(d)) {
    if (existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}
const raiz = process.env.CLAUDE_PROJECT_DIR || raizDe((typeof entrada.cwd === 'string' && entrada.cwd) || process.cwd());
const { valores, fallos } = leerConfiguracion(raiz, { onStart: ['rutas', FICHEROS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
for (const fichero of valores.onStart) {
  const ruta = join(raiz, fichero);
  if (existsSync(ruta)) console.log(`\n## ${fichero}\n\n${readFileSync(ruta, 'utf8').trim()}`);
}
