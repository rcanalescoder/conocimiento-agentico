// .claude/hooks/vigilar-terminal.mjs
// Antes de lanzar una orden de terminal, pide permiso si puede cambiar algo ratificado. Si no puede comprobarlo, bloquea.
// Solo lee el texto de la orden: si un script cambia un fichero ratificado sin que la orden lo nombre, no lo ve.
// Por eso hay que comparar además lo ratificado antes de cada commit o en la integración continua.
// Lee de .claude/hooks/proyecto.json: protegido.carpetas, protegido.ficheros, aprobadas, especificaciones.
// .claude/ está siempre protegida, la lista la nombre o no.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json. H-02 lee las mismas claves.
const CARPETAS = ['cases/', 'tests/dientes/', '.claude/'];
const FICHEROS = ['docs/constitucion.md', 'tests/dientes.yaml'];
const INVENTARIO = 'tests/dientes.yaml';
const ESPECIFICACIONES = 'specs/';
const RATIFICADA = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// Si la ficha empieza con una cabecera y el estado está ahí, vale ese.
const estaRatificada = (texto) => {
  const cabecera = /^---\r?\n([\s\S]*?)\r?\n---/.exec(texto);
  const campo = cabecera && /^\s*(estado|status)\s*:.*$/im.exec(cabecera[1]);
  return RATIFICADA.test(campo ? campo[0] : texto);
};

// Órdenes que solo leen. Cualquier otra que nombre algo protegido pide permiso.
const SOLO_LEEN = /^(cat|less|more|head|tail|wc|ls|pwd|cd|pushd|popd|grep|rg|diff|cmp|stat|file|echo|printf|test|\[|true|false|shasum|sha256sum|jq|od|xxd|sort|uniq|cut|tr|nl|du|basename|dirname)$/;
const GIT_SOLO_LEE = /^(status|diff|log|show|blame|ls-files|add|commit)$/;
// Órdenes que cambian mucho de una vez sin nombrar los ficheros.
const GIT_TODO = /^(reset\s.*--hard|clean|stash(?!\s+(list|show))|(checkout|restore)\s(.*\s)?(\.|\*|:\/)(\s|$))/;
const CAMBIAN = /^(rm|mv|chmod|truncate|find|sed|perl)$/;
const TODO = /^(\.|\.\.|\/|\*|\*\*|\.\/\*?)$/;

// Lee .claude/hooks/proyecto.json. Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»'],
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

function bloquear(motivo) {
  console.error('Orden bloqueada: ' + motivo);
  process.exit(2);
}

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = realpathSync(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  for (let d = desde && existsSync(desde) ? realpathSync(desde) : inicio; ; d = dirname(d)) {
    if (d === inicio || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  const orden = (entrada.tool_input || {}).command;
  if (typeof orden !== 'string') bloquear('no se sabe qué orden se quiere lanzar.');
  const raiz = raizDe(entrada.cwd);

  const { valores, fallos } = leerConfiguracion(raiz, { 'protegido.carpetas': ['rutas', CARPETAS], 'protegido.ficheros': ['rutas', FICHEROS], aprobadas: ['ruta', INVENTARIO], especificaciones: ['ruta', ESPECIFICACIONES] });
  if (fallos.length) bloquear(fallos.join(' ') + ' Arréglalo a mano y vuelve a intentarlo.');
  const sinBarra = (r) => posix.normalize(r.replace(/\\/g, '/')).replace(/\/+$/, '');
  const especificaciones = sinBarra(valores.especificaciones);
  const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const inventario = join(raiz, valores.aprobadas);
  const pruebas = existsSync(inventario)
    ? [...readFileSync(inventario, 'utf8').matchAll(/^\s*(?:-\s*)?prueba:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1])
    : [];
  // «cases/» se busca también sin la barra final, para ver órdenes como «rm -r cases». .claude/ cuenta siempre.
  const rutas = [...new Set([...valores['protegido.carpetas'], ...valores['protegido.ficheros'], especificaciones, '.claude/', ...pruebas].map(sinBarra))];

  // Los borradores de especificación se pueden cambiar. Si no se sabe de qué fichero se trata, se pregunta.
  function soloBorradores(texto) {
    const nombradas = texto.match(new RegExp(escapar(especificaciones) + '\\/?[^\\s"\';|&<>()]*', 'gi')) || [];
    return nombradas.length > 0 && nombradas.every((n) => new RegExp('^' + escapar(especificaciones) + '\\/[\\w./-]+\\.\\w+$', 'i').test(n) && !n.includes('..')
      && !(existsSync(join(raiz, n)) && estaRatificada(readFileSync(join(raiz, n), 'utf8'))));
  }
  const nombra = (texto) => rutas.filter((r) => new RegExp('(^|[^\\w.-])' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w-])', 'i').test(texto)
    && !(r === especificaciones && soloBorradores(texto)));

  // Una línea puede llevar varias órdenes. Las redirecciones a /dev/null y entre salidas (2>&1) no cambian nada.
  const limpia = orden.replace(/\d*>&\d|&>\s*\/dev\/null|\d*>>?\s*\/dev\/null/g, ' ');
  const enRiesgo = new Set();
  // Dentro de una carpeta protegida, cualquier orden que escriba cuenta: «cd cases && rm x» no la nombra al borrar.
  const aqui = entrada.cwd && existsSync(entrada.cwd) ? relative(raiz, realpathSync(entrada.cwd)).split(sep).join('/') : '';
  let dentro = nombra(aqui);
  let bucle = [];
  for (const trozo of limpia.split(/&&|\|\||[;|\n&]|\$\(|`/)) {
    // «do», «then» y otras palabras de la shell van delante de la orden de verdad.
    const parte = trozo.trim().replace(/^[({\s]+/, '').replace(/^((do|then|else|elif|if|while|until)\s+)+/, '').replace(/^(\w+=\S*\s+)+/, '');
    if (!parte || parte === 'done' || parte === 'fi') continue;
    const palabras = parte.split(/\s+/);
    const programa = palabras[0].split('/').pop();
    if (programa === 'cd' || programa === 'pushd') { dentro = nombra(palabras.slice(1).join(' ')); continue; }
    // Un bucle que recorre ficheros protegidos: lo que escriba dentro cuenta, aunque los nombre con una variable.
    if (programa === 'for') { bucle = nombra(parte); continue; }
    const lee = !/>|\s(-o|--output)\b/.test(parte)
      && (programa === 'git' ? GIT_SOLO_LEE.test(palabras[1] || '')
        : SOLO_LEEN.test(programa) || (programa === 'sed' && /\s-n\b/.test(parte) && !/\s(-\w*i|--in-place)/.test(parte)));
    if (lee) continue;
    [...nombra(parte), ...dentro, ...bucle].forEach((r) => enRiesgo.add(r));
    const cambia = programa === 'git' ? GIT_TODO.test(palabras.slice(1).join(' '))
      : CAMBIAN.test(programa) && palabras.slice(1).some((p) => TODO.test(p))
        && !(programa === 'find' && !/\s-(delete|exec|execdir|ok)\b/.test(parte))
        && !(/^(sed|perl)$/.test(programa) && !/\s-\w*i/.test(parte));
    if (cambia) enRiesgo.add('todo el proyecto');
  }

  if (enRiesgo.size) {
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `La orden puede cambiar ${[...enRiesgo].join(', ')}, donde hay algo protegido. Léela antes de aceptarla.`
    } }));
  }
} catch (error) {
  bloquear(error.message);
}
