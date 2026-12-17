// .claude/hooks/pendientes.mjs
// Cuando el agente termina de responder, te avisa si quedan tareas sin marcar. No le impide parar.
// Lee de .claude/hooks/proyecto.json: cambios, tareas.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json.
// Se miran todos los changes/<cambio>/tareas.md.
const CAMBIOS = 'changes';
const TAREAS = 'tareas.md';

// Lee .claude/hooks/proyecto.json. Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  ruta: [esRuta, 'una ruta relativa, sin «..»']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  const ruta = join(raiz, '.claude', 'hooks', 'proyecto.json');
  if (existsSync(ruta)) {
    try {
      datos = JSON.parse(readFileSync(ruta, 'utf8'));
      if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('tiene que ser un objeto');
    } catch (error) {
      datos = {};
      fallos.push(`.claude/hooks/proyecto.json no es un JSON válido (${error.message}).`);
    }
  }
  for (const [clave, [tipo, defecto]] of Object.entries(esperado)) {
    const [padre, hijo] = clave.split('.');
    let valor = datos[padre];
    valores[clave] = defecto;
    if (hijo && valor !== undefined) {
      if (!valor || typeof valor !== 'object' || Array.isArray(valor)) { fallos.push(`.claude/hooks/proyecto.json: la clave «${padre}» debe ser un objeto.`); continue; }
      valor = valor[hijo];
    }
    if (valor === undefined) continue;
    if (TIPOS[tipo][0](valor)) valores[clave] = valor;
    else fallos.push(`.claude/hooks/proyecto.json: la clave «${clave}» debe ser ${TIPOS[tipo][1]}.`);
  }
  return { valores, fallos: [...new Set(fallos)] };
}

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if (d === inicio || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sin datos, se usa la carpeta donde empezó la sesión */ }
const raiz = raizDe(entrada.cwd);
const { valores, fallos } = leerConfiguracion(raiz, { cambios: ['ruta', CAMBIOS], tareas: ['ruta', TAREAS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
const carpeta = join(raiz, valores.cambios);
let abiertas = 0;
for (const cambio of existsSync(carpeta) ? readdirSync(carpeta) : []) {
  const ruta = join(carpeta, cambio, valores.tareas);
  if (existsSync(ruta)) abiertas += (readFileSync(ruta, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
}
if (abiertas) console.log(JSON.stringify({ systemMessage: `Tareas sin marcar en ${valores.cambios}/: ${abiertas}.` }));
