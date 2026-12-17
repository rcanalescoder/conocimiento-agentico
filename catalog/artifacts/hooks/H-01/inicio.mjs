// .claude/hooks/inicio.mjs
// Al abrir la sesión, enseña al agente las reglas del proyecto y cómo quedó el trabajo.
// Lo que un hook de SessionStart escribe por pantalla entra en el contexto del agente.
// Lee de .claude/hooks/proyecto.json: alEmpezar.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json.
const FICHEROS = ['docs/constitucion.md', 'docs/relevo.md', 'desechables/punto-de-trabajo.md'];

// Lee .claude/hooks/proyecto.json. Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»']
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

// Al empezar, el proyecto es la carpeta en la que se abre la sesión.
const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const { valores, fallos } = leerConfiguracion(raiz, { alEmpezar: ['rutas', FICHEROS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
for (const fichero of valores.alEmpezar) {
  const ruta = join(raiz, fichero);
  if (existsSync(ruta)) console.log(`\n## ${fichero}\n\n${readFileSync(ruta, 'utf8').trim()}`);
}
