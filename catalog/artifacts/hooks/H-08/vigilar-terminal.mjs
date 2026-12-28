// .claude/hooks/vigilar-terminal.mjs
// Antes de lanzar una orden de terminal, pide permiso si puede cambiar algo ratificado. Si no puede comprobarlo, bloquea.
// Solo lee el texto de la orden: si un script cambia un fichero ratificado sin que la orden lo nombre, no lo ve.
// Por eso hay que comparar además lo ratificado antes de cada commit o en la integración continua.
// Lee de .claude/hooks/project.json: protected.folders, protected.files, approved, specifications.
// .claude/ y .codex/ están siempre protegidas, la lista las nombre o no.
// Funciona en Claude Code y en Codex. Donde la herramienta no puede preguntar desde un hook (Codex), bloquea y la orden la lanza la persona a mano.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, posix, relative, resolve, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json. H-02 lee las mismas claves.
const CARPETAS = ['cases/', 'tests/protected/', '.claude/', '.codex/'];
const FICHEROS = ['docs/constitution.md', 'tests/protected-tests.yaml'];
const INVENTARIO = 'tests/protected-tests.yaml';
const ESPECIFICACIONES = 'specs/';
const RATIFICADA = /^\W*status\W+ratified(?![\w-])/im;
// Si la ficha empieza con una cabecera (entre dos «---», con o sin BOM), el estado se lee solo en ella y solo en la columna 0: una clave sangrada (la de un bloque anidado) o una línea del cuerpo no cuentan. Sin cabecera, vale una línea del texto.
const estaRatificada = (texto) => {
  texto = texto.replace(/^\uFEFF/, '');
  const cabecera = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(texto);
  if (!cabecera) return RATIFICADA.test(texto);
  const campo = /^status[ \t]*:.*$/im.exec(cabecera[1]);
  return Boolean(campo) && RATIFICADA.test(campo[0]);
};

// Órdenes que solo leen. Cualquier otra que nombre algo protegido pide permiso.
const SOLO_LEEN = /^(cat|less|more|head|tail|wc|ls|pwd|cd|pushd|popd|grep|rg|diff|cmp|stat|file|echo|printf|test|\[|true|false|shasum|sha256sum|jq|od|xxd|sort|uniq|cut|tr|nl|du|basename|dirname)$/;
// Las de Git que no cambian el contenido de un fichero: add y commit apuntan lo que ya está escrito.
const GIT_SOLO_LEE = /^(status|diff|log|show|blame|ls-files|add|commit)$/;
// Órdenes que cambian mucho de una vez sin nombrar los ficheros.
const GIT_TODO = /^(reset\s.*--hard|clean|stash(?!\s+(list|show))|(checkout|restore)\s(.*\s)?(\.|\*|:\/)(\s|$))/;
const CAMBIAN = /^(rm|mv|chmod|truncate|find|sed|perl)$/;
const TODO = /^(\.|\.\.|\/|\*|\*\*|\.\/\*?)$/;

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»'],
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

// Opciones con las que Git no ejecuta las comprobaciones del proyecto (sus hooks). El texto del mensaje (-m) no cuenta.
function saltaControles(texto) {
  const p = (texto.match(/(?:[^\s"']|"[^"]*"|'[^']*')+/g) || []).map((x) => x.replace(/["']/g, ''));
  let i = 1;
  for (; i < p.length && p[i].startsWith('-'); i++) {
    if (/^-c$/.test(p[i]) && /^core\.hookspath=/i.test(p[i + 1] || '')) return 'core.hooksPath';
    if (/^(-C|-c|--git-dir|--work-tree|--namespace)$/.test(p[i])) i++;
  }
  if (p[i] === 'config' && p.slice(i + 1).some((x) => /^core\.hookspath$/i.test(x)) && !p.slice(i + 1).some((x) => /^(get|--get)$/.test(x))) return 'core.hooksPath';
  if (!/^(commit|push|merge|rebase|am|pull)$/.test(p[i])) return '';
  const corta = p[i] === 'commit' || p[i] === 'am';
  for (let k = i + 1; k < p.length && p[k] !== '--'; k++) {
    if (/^--no-veri(f|fy)?$/.test(p[k])) return '--no-verify';
    if (corta && /^-[aeiopqsvz]*n/.test(p[k])) return '-n';
    if (/^(-[a-zA-Z]*[mFCct]|--(message|file|author|date|template|trailer))$/.test(p[k])) k++;
  }
  return '';
}

function bloquear(motivo) {
  console.error('Orden bloqueada: ' + motivo);
  process.exit(2);
}

// Solo Claude Code deja que un hook pregunte a la persona: define CLAUDE_PROJECT_DIR y su entrada no trae «turn_id» (que solo manda Codex, aunque herede la variable). En otro caso, lo protegido se bloquea.
let puedePreguntar = Boolean(process.env.CLAUDE_PROJECT_DIR);
// La carpeta que manda la herramienta en la entrada, si no hay variable de Claude Code.
let cwdEntrada = '';

// Parte la línea en órdenes respetando las comillas: dentro de comillas simples nada separa; dentro de comillas dobles solo separan «$(» y la comilla invertida, porque ahí se ejecuta lo que llevan.
function partir(texto) {
  const trozos = [];
  const pila = [];
  let actual = '';
  let comilla = '';
  const corta = () => { trozos.push(actual); actual = ''; };
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (c === '\\' && comilla !== "'") { actual += texto.slice(i, i + 2); i++; continue; }
    if (comilla === "'") { if (c === "'") comilla = ''; actual += c; continue; }
    // «$(» y la comilla invertida ejecutan lo que llevan dentro, también entre comillas dobles; dentro vuelve a valer todo.
    if (c === '$' && texto[i + 1] === '(') { corta(); pila.push({ t: '(', previa: comilla, n: 0 }); comilla = ''; i++; continue; }
    if (c === '`') { corta(); if (pila.length && pila[pila.length - 1].t === '`') comilla = pila.pop().previa; else { pila.push({ t: '`', previa: comilla, n: 0 }); comilla = ''; } continue; }
    if (comilla === '"') { if (c === '"') comilla = ''; actual += c; continue; }
    if (c === "'" || c === '"') { comilla = c; actual += c; continue; }
    const arriba = pila[pila.length - 1];
    if (arriba && arriba.t === '(' && c === '(') arriba.n++;
    if (arriba && arriba.t === '(' && c === ')') { if (arriba.n > 0) arriba.n--; else { comilla = pila.pop().previa; corta(); continue; } }
    const dos = texto.slice(i, i + 2);
    if (dos === '&&' || dos === '||') { corta(); i++; continue; }
    if (';|\n&'.includes(c)) { corta(); continue; }
    actual += c;
  }
  trozos.push(actual);
  return trozos;
}

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = realpathSync(process.env.CLAUDE_PROJECT_DIR || cwdEntrada || process.cwd());
  for (let d = desde && existsSync(desde) ? realpathSync(desde) : inicio; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof entrada.cwd === 'string') cwdEntrada = entrada.cwd;
  if (entrada.turn_id !== undefined) puedePreguntar = false;
  const orden = (entrada.tool_input || {}).command;
  if (typeof orden !== 'string') bloquear('no se sabe qué orden se quiere lanzar.');
  const raiz = raizDe(entrada.cwd);

  const { valores, fallos } = leerConfiguracion(raiz, { 'protected.folders': ['rutas', CARPETAS], 'protected.files': ['rutas', FICHEROS], approved: ['ruta', INVENTARIO], specifications: ['ruta', ESPECIFICACIONES] });
  if (fallos.length) bloquear(fallos.join(' ') + ' Arréglalo a mano y vuelve a intentarlo.');
  const sinBarra = (r) => posix.normalize(r.replace(/\\/g, '/')).replace(/\/+$/, '');
  const especificaciones = sinBarra(valores.specifications);
  const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const inventario = join(raiz, valores.approved);
  const pruebas = existsSync(inventario)
    ? [...readFileSync(inventario, 'utf8').matchAll(/^\s*(?:-\s*)?test:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1])
    : [];
  // «cases/» se busca también sin la barra final, para ver órdenes como «rm -r cases». .claude/ y .codex/ cuentan siempre.
  const rutas = [...new Set([...valores['protected.folders'], ...valores['protected.files'], especificaciones, '.claude/', '.codex/', ...pruebas].map(sinBarra))];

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
  // Carpeta en la que está la orden (sigue los «cd»; null si no se puede saber, por ejemplo con una variable).
  let carpeta = entrada.cwd && existsSync(entrada.cwd) ? realpathSync(entrada.cwd) : raiz;
  const dentroDe = (p, r) => p === r || p.startsWith(r + '/');
  const relativa = (abs) => relative(raiz, abs).split(sep).join('/');
  // Escribe cada ruta con la forma que usa la lista de protegidas: sin «./», sin barras dobles, sin «..», desde la raíz del proyecto, con la carpeta en la que se está. Solo cambia la palabra si cae en algo protegido. Un comodín al final (tests/*, tests/f*) se sustituye por las protegidas que cubre. Con variables, «~», llaves o un comodín en una carpeta intermedia no se puede saber y la palabra queda como está.
  function normalizar(palabra) {
    const m = /^(\d*>{1,2}|[\w-]+=)?(["']?)([^"'`$~{}\s]+)\2$/.exec(palabra);
    if (!m || carpeta === null) return palabra;
    const delante = m[1] || '';
    const ruta = m[3];
    const comodin = m[2] ? -1 : ruta.search(/[*?]/); // entre comillas la shell no lo expande
    if (comodin >= 0) {
      if (ruta.slice(comodin).includes('/')) return palabra;
      const trozo = ruta.slice(0, comodin);
      const dir = trozo.slice(0, trozo.lastIndexOf('/') + 1);
      const inicio = trozo.slice(dir.length);
      const abs = resolve(carpeta, dir || '.');
      const rel = relativa(abs);
      if (rel.startsWith('..') || isAbsolute(rel)) return palabra;
      const cubiertas = rutas.filter((r) => dentroDe(rel, r) || (posix.dirname(r).replace(/^\.$/, '') === rel && posix.basename(r).startsWith(inicio)));
      return cubiertas.length ? delante + cubiertas.join(' ') : palabra;
    }
    let abs = resolve(carpeta, ruta);
    try { abs = join(realpathSync(dirname(abs)), basename(abs)); } catch { /* la carpeta no existe: vale la ruta escrita */ }
    const rel = relativa(abs);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) return palabra;
    return rutas.some((r) => dentroDe(rel, r)) ? delante + rel : palabra;
  }
  let salta = '';
  for (const trozo of partir(limpia)) {
    // «do», «then» y otras palabras de la shell van delante de la orden de verdad.
    const bruta = trozo.trim().replace(/^[({\s]+/, '').replace(/^((do|then|else|elif|if|while|until)\s+)+/, '').replace(/^(\w+=\S*\s+)+/, '');
    if (!bruta || bruta === 'done' || bruta === 'fi') continue;
    const parte = bruta.split(/\s+/).map(normalizar).join(' ');
    const palabras = parte.split(/\s+/);
    const programa = palabras[0].split('/').pop();
    if (programa === 'git' && !salta) salta = saltaControles(bruta);
    if (programa === 'cd' || programa === 'pushd') {
      const destino = (bruta.split(/\s+/).slice(1).find((p) => !p.startsWith('-')) || '').replace(/^(["'])(.*)\1$/, '$2');
      if (!destino || carpeta === null || /[$`~*?[{]/.test(destino) || destino === '-') carpeta = null;
      else {
        carpeta = resolve(carpeta, destino);
        try { carpeta = realpathSync(carpeta); } catch { /* no existe: vale la ruta escrita */ }
      }
      dentro = [...new Set([...nombra(palabras.slice(1).join(' ')), ...(carpeta === null ? [] : nombra(relativa(carpeta)))])];
      continue;
    }
    if (programa === 'popd') carpeta = null;
    // Un bucle que recorre ficheros protegidos: lo que escriba dentro cuenta, aunque los nombre con una variable.
    if (programa === 'for') { bucle = nombra(parte); continue; }
    const sinComillas = parte.replace(/'[^']*'|"[^"]*"/g, '""');
    // Ejecutar una prueba (node --test) no la cambia, salvo con las opciones que ejecutan otro código o reescriben ficheros.
    const pruebaSola = programa === 'node' && palabras.includes('--test') && !palabras.slice(1).some((p) => /^(-[a-zA-Z]*[epr][a-zA-Z]*|--(eval|print|require|import|test-update-snapshots|watch)\b.*)$/.test(p));
    // Ejecutar un fichero protegido (directamente, con node/bash/sh/zsh o con npm) no lo cambia, salvo con opciones que ejecutan otro código y siempre que el resto de palabras no nombren otra ruta protegida.
    const OPCIONES_CODIGO = /^(-[a-zA-Z]*[ecpr][a-zA-Z]*|--(eval|print|require|import|test-update-snapshots|watch)\b.*)$/;
    let ejecuta = false;
    if (!dentro.length && !bucle.length && !/>/.test(sinComillas)) {
      if (/^(node|bash|sh|zsh)$/.test(programa)) {
        const i = palabras.findIndex((p, k) => k > 0 && !p.startsWith('-'));
        ejecuta = i > 0 && !palabras.slice(1, i).some((p) => OPCIONES_CODIGO.test(p)) && nombra(palabras[i]).length > 0 && nombra(palabras.slice(i + 1).join(' ')).length === 0;
      } else if (programa === 'npm' && /^(test|run)$/.test(palabras[1] || '')) {
        ejecuta = nombra(palabras.slice(palabras[1] === 'run' ? 3 : 2).join(' ')).length === 0;
      } else {
        ejecuta = nombra(palabras[0]).length > 0 && nombra(palabras.slice(1).join(' ')).length === 0;
      }
    }
    const lee = ejecuta || (!/>|\s(-o|--output)\b/.test(sinComillas)
      && (programa === 'git' ? GIT_SOLO_LEE.test(palabras[1] || '')
        : SOLO_LEEN.test(programa) || pruebaSola || (programa === 'sed' && /\s-n\b/.test(parte) && !/\s(-\w*i|--in-place)/.test(parte))));
    if (lee) continue;
    [...nombra(parte), ...dentro, ...bucle].forEach((r) => enRiesgo.add(r));
    const cambia = programa === 'git' ? GIT_TODO.test(palabras.slice(1).join(' '))
      : CAMBIAN.test(programa) && palabras.slice(1).some((p) => TODO.test(p))
        && !(programa === 'find' && !/\s-(delete|exec|execdir|ok)\b/.test(parte))
        && !(/^(sed|perl)$/.test(programa) && !/\s-\w*i/.test(parte));
    if (cambia) enRiesgo.add('todo el proyecto');
    // Borrar o mover una carpeta que contiene algo protegido (rm -rf tests) también lo toca. Solo en órdenes que borran o mueven: leer o buscar en esa carpeta sigue pasando.
    const destruye = /^(rm|rmdir|mv)$/.test(programa) || (programa === 'find' && /\s-delete\b/.test(parte)) || (programa === 'git' && /^(rm|clean)(\s|$)/.test(palabras.slice(1).join(' ')));
    if (destruye && carpeta !== null) {
      for (const p of bruta.split(/\s+/).slice(1).filter((x) => !x.startsWith('-')).map((x) => x.replace(/^(["'])(.*)\1$/, '$2')).filter((x) => x && !/[$`~{}*?]/.test(x))) {
        const rel = relativa(resolve(carpeta, p));
        if (rel.startsWith('..') || isAbsolute(rel)) continue;
        if (!rel || rutas.some((r) => r.startsWith(rel + '/'))) enRiesgo.add(rel || 'todo el proyecto');
      }
    }
  }

  if (salta) {
    if (!puedePreguntar) bloquear(`La orden pide a Git que no ejecute las comprobaciones del proyecto (${salta}), y esta herramienta no puede preguntarte desde un hook: la orden la lanza la persona a mano.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `La orden pide a Git que no ejecute las comprobaciones del proyecto (${salta}). Acéptala solo si sabes por qué hay que saltárselas.`
    } }));
  } else if (enRiesgo.size) {
    if (!puedePreguntar) bloquear(`La orden puede cambiar ${[...enRiesgo].join(', ')}, donde hay algo protegido, y esta herramienta no puede preguntarte desde un hook: la orden la lanza la persona a mano.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `La orden puede cambiar ${[...enRiesgo].join(', ')}, donde hay algo protegido. Léela antes de aceptarla.`
    } }));
  }
} catch (error) {
  bloquear(error.message);
}
