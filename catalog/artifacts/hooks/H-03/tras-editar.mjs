// .claude/hooks/tras-editar.mjs
// Después de editar código, le da formato, lo revisa y pasa las pruebas. Si algo falla, el agente lo ve en el momento.
// Lee de .claude/hooks/proyecto.json: codigo, pruebas, minutos.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json.
// Qué ficheros son código y con qué orden se pasan las pruebas.
const CODIGO = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const PRUEBAS = 'npm test --silent';
const MINUTOS = 5;

// Lee .claude/hooks/proyecto.json. Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const TIPOS = {
  texto: [(v) => typeof v === 'string' && v.trim() !== '', 'un texto que no esté vacío'],
  expresion: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'una expresión regular válida'],
  numero: [(v) => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 10000, 'un número mayor que cero y no mayor que 10000']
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
let raiz = raizDe();
let minutos = MINUTOS;

// Lo que se escribe aquí con la salida 2 le llega al agente. Solo el final, para no llenarle el contexto.
function avisar(que, salida = '') {
  console.error(`${que}\n${salida.trim().split('\n').slice(-25).join('\n')}`);
  process.exit(2);
}

function ejecutar(que, orden, argumentos, opciones = {}) {
  const r = spawnSync(orden, argumentos, { cwd: raiz, encoding: 'utf8', timeout: minutos * 60000, ...opciones });
  if (r.error || r.status !== 0) avisar(que, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

let fichero;
try { fichero = JSON.parse(readFileSync(0, 'utf8')).tool_input.file_path; } catch { /* se avisa abajo */ }
if (typeof fichero !== 'string') avisar('No se sabe qué fichero se ha editado, así que no se ha comprobado nada.');
raiz = raizDe(dirname(fichero));
const { valores, fallos } = leerConfiguracion(raiz, { codigo: ['expresion', CODIGO.source], pruebas: ['texto', PRUEBAS], minutos: ['numero', MINUTOS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
if (!new RegExp(valores.codigo).test(fichero)) process.exit(0);
minutos = valores.minutos;

// Prettier y ESLint solo se usan si el proyecto ya los tiene instalados.
const prettier = join(raiz, 'node_modules/prettier/bin/prettier.cjs');
const eslint = join(raiz, 'node_modules/eslint/bin/eslint.js');
if (existsSync(prettier)) ejecutar(`No se ha podido dar formato a ${fichero}:`, process.execPath, [prettier, '--write', fichero]);
if (existsSync(eslint)) ejecutar(`ESLint encuentra fallos en ${fichero}:`, process.execPath, [eslint, fichero]);
ejecutar(`Después de editar ${fichero}, falla «${valores.pruebas}»:`, valores.pruebas, [], { shell: true });
