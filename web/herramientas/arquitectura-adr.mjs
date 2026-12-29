// Lee los ADR de organización de docs/arquitectura/adr/ (castellano) y docs/arquitectura/adr/en/ (inglés), comprueba su cabecera
// contra el modelo vigente (3.0, en obras) y los pasa a HTML. Lo usan el generador de la página «Arquitectura de hardMent» y su comprobación
// (web/sistema/comprobar.mjs): la página sale de estos ficheros y nunca se escribe a mano.
import fs from 'node:fs';
import { VIGENTE, ruta } from '../../build/modelo-vigente.mjs';
const { huellaContenido } = await import(ruta(`${VIGENTE.carpeta}/tools/lib.mjs`));

const RAIZ = new URL('../../docs/arquitectura/adr/', import.meta.url).pathname;

export const ANCLAS = ['contexto', 'opciones', 'decision', 'consecuencias', 'comprobacion'];
export const TITULOS = {
  es: { contexto: 'Contexto', opciones: 'Opciones consideradas', decision: 'Decisión', consecuencias: 'Consecuencias', comprobacion: 'Cómo se comprueba' },
  en: { contexto: 'Context', opciones: 'Options considered', decision: 'Decision', consecuencias: 'Consequences', comprobacion: 'How it is checked' },
};
const ORIGEN = { es: 'Origen: ', en: 'Origin: ' };

// Claves de la cabecera de una decisión en el modelo vigente, en su orden (salen del propio modelo).
const MODELO = JSON.parse(fs.readFileSync(ruta(VIGENTE.modelo), 'utf8'));
const CLAVES = MODELO.entities.decision.header;
const LISTAS = new Set(['applies-when', 'authority', 'refines', 'depends-on', 'deviates-from']);
const FIRMA = ['ratified-by', 'ratified-at', 'ratified-commit', 'ratified-content'];
const PROHIBIDAS = /\b(claude|codex|gpt|chatgpt|gemini|copilot|agente|agent|modelo|model|assistant|asistente|llm|bot)\b/i;
const CITA = /^(corporate|profile\/[a-z][a-z0-9-]*|project):ADR-(?!000)\d{3}$/;

const fechaValida = (f) => /^\d{4}-\d{2}-\d{2}$/.test(f) && new Date(f + 'T00:00:00Z').toISOString().slice(0, 10) === f;

// Cabecera: texto entre las dos líneas «---». Devuelve { cab, errores }.
export function leerCabecera(texto) {
  const errores = [];
  const m = texto.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { cab: {}, errores: ['no empieza con una cabecera entre «---»'], resto: texto };
  const lineas = m[1].split('\n');
  const cab = {}, orden = [];
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    const k = l.match(/^([a-z-]+):(?: (.*))?$/);
    if (!k) { errores.push(`línea de cabecera no válida: «${l}»`); continue; }
    const [, clave, valor] = k;
    orden.push(clave);
    if (LISTAS.has(clave)) {
      if (valor === '[]') cab[clave] = [];
      else if (valor === undefined) {
        const items = [];
        while (i + 1 < lineas.length && /^  - /.test(lineas[i + 1])) items.push(lineas[++i].slice(4));
        if (!items.length) errores.push(`${clave}: lista sin elementos (escribe [])`);
        cab[clave] = items;
      } else errores.push(`${clave}: tiene que ser [] o una lista con «  - »`);
    } else cab[clave] = valor === undefined ? '' : valor;
  }
  if (orden.join() !== CLAVES.join()) errores.push(`las claves de la cabecera no son las del modelo vigente, en su orden (hay: ${orden.join(', ')})`);
  return { cab, errores, resto: texto.slice(m[0].length) };
}

// Reglas de la cabecera de una decisión de ámbito corporate (modelo vigente). `texto` es el fichero entero, para la huella de la firma.
export function validarCabecera(cab, numeroFichero, todosLosIds, texto = '') {
  const e = [];
  if (cab['schema-version'] !== '3') e.push('schema-version tiene que ser 3');
  if (cab['artifact-type'] !== 'decision') e.push('artifact-type tiene que ser decision');
  if (!/^ADR-(?!000)\d{3}$/.test(cab.id || '')) e.push(`id «${cab.id}» no cumple ADR-NNN`);
  else if (cab.id !== 'ADR-' + numeroFichero) e.push(`id ${cab.id} no coincide con el número del fichero (${numeroFichero})`);
  if (!['proposed', 'ratified'].includes(cab.status)) e.push(`status «${cab.status}» no es proposed ni ratified`);
  if (!cab.owner) e.push('owner vacío');
  else if (PROHIBIDAS.test(cab.owner)) e.push(`owner «${cab.owner}» no es el nombre de una persona`);
  for (const p of ['deprecated-by', 'deprecated-at', 'replaced-by', 'deprecation-reason']) if (cab[p]) e.push(`${p} tiene que ir vacío`);
  if (cab.status === 'ratified') {
    if (!cab['ratified-by']) e.push('ratified-by vacío');
    else if (PROHIBIDAS.test(cab['ratified-by'])) e.push(`ratified-by «${cab['ratified-by']}» no es el nombre de una persona`);
    if (!fechaValida(cab['ratified-at'] || '')) e.push('ratified-at no es una fecha AAAA-MM-DD válida');
    if (!/^[0-9a-f]{40}$/.test(cab['ratified-commit'] || '')) e.push('ratified-commit no es un hash de 40 caracteres hexadecimales en minúscula');
    if (texto && cab['ratified-content'] !== huellaContenido(texto)) e.push('ratified-content no es la huella del contenido: el texto cambió después de ratificarlo');
  } else for (const p of FIRMA) if (cab[p]) e.push(`${p} tiene que ir vacío mientras la decisión está propuesta`);
  if (cab.scope !== 'corporate') e.push('scope tiene que ser corporate');
  if (cab['scope-id']) e.push('scope-id tiene que ir vacío con scope corporate');
  if (!['mandatory', 'recommended'].includes(cab.obligation)) e.push(`obligation «${cab.obligation}» no es mandatory ni recommended`);
  for (const k of ['refines', 'depends-on', 'deviates-from']) {
    const v = cab[k] || [];
    if (new Set(v).size !== v.length) e.push(`${k} tiene elementos repetidos`);
    for (const c of v) {
      if (!CITA.test(c)) e.push(`${k}: «${c}» no es una cita válida (ámbito:ADR-NNN)`);
      else if (c.startsWith('corporate:') && !todosLosIds.has(c.slice(10))) e.push(`${k}: «${c}» no existe`);
      else if (c === 'corporate:' + cab.id) e.push(`${k}: la decisión se cita a sí misma`);
    }
  }
  if ((cab['deviates-from'] || []).length) e.push('deviates-from tiene que ir vacío: una decisión de organización no se aparta de otra');
  return e;
}

// Cuerpo: título y cinco apartados en su orden.
export function leerCuerpo(resto, lang, id) {
  const e = [];
  const lineas = resto.replace(/^\n+/, '').split('\n');
  const t = (lineas.shift() || '').match(/^# (ADR-\d{3}) — (.+)$/);
  if (!t) e.push('el título no es «# ADR-NNN — Título»');
  else if (t[1] !== id) e.push(`el título lleva ${t[1]} y la cabecera ${id}`);
  const secciones = {};
  let actual = null;
  const esperados = ANCLAS.map(a => TITULOS[lang][a]);
  const vistos = [];
  for (const l of lineas) {
    const h = l.match(/^## (.+)$/);
    if (h) { actual = ANCLAS[esperados.indexOf(h[1])]; vistos.push(h[1]); if (!actual) e.push(`apartado «${h[1]}» no previsto`); else secciones[actual] = []; continue; }
    if (actual) secciones[actual].push(l);
  }
  if (vistos.join('|') !== esperados.join('|')) e.push(`los apartados tienen que ser, en este orden: ${esperados.join(', ')}`);
  for (const a of ANCLAS) {
    secciones[a] = (secciones[a] || []).join('\n').trim();
    if (!secciones[a]) e.push(`el apartado «${TITULOS[lang][a]}» está vacío`);
  }
  // Las fichas se publican: no llevan la historia interna (números del registro de decisiones ni la línea «Origen:»).
  if ((secciones.contexto || '').startsWith(ORIGEN[lang])) e.push(`el contexto empieza con «${ORIGEN[lang]}»: es historia interna y no se publica`);
  for (const a of ANCLAS) if (/\bD-\d{2}\b/.test(secciones[a] || '')) e.push(`el apartado «${TITULOS[lang][a]}» cita un número del registro interno (D-NN)`);
  return { titulo: t ? t[2].trim() : '', secciones, errores: e };
}

// Lee los ficheros de una carpeta: devuelve las decisiones ordenadas y los errores.
export function leerTodos() {
  const errores = [];
  const lista = {};
  for (const [lang, dir] of [['es', RAIZ], ['en', RAIZ + 'en/']]) {
    const nombres = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort() : [];
    lista[lang] = nombres.map(f => {
      const m = f.match(/^ADR-(\d{3})\.md$/);
      if (!m) errores.push(`${lang}/${f}: el nombre no es ADR-NNN.md`);
      return { f, numero: m ? m[1] : '', texto: fs.readFileSync(dir + f, 'utf8') };
    });
  }
  const ids = new Set(lista.es.map(x => 'ADR-' + x.numero));
  const salida = [];
  for (const base of lista.es) {
    const par = lista.en.find(x => x.f === base.f);
    const a = { id: 'ADR-' + base.numero, numero: base.numero, fichero: base.f };
    for (const [lang, x] of [['es', base], ['en', par]]) {
      if (!x) { errores.push(`${base.f}: falta la versión en inglés`); continue; }
      const { cab, errores: ec, resto } = leerCabecera(x.texto);
      const eh = [...ec, ...validarCabecera(cab, x.numero, ids, x.texto)];
      const cu = leerCuerpo(resto, lang, cab.id);
      for (const m of [...eh, ...cu.errores]) errores.push(`${lang}/${x.f}: ${m}`);
      a[lang] = { cab, titulo: cu.titulo, secciones: cu.secciones, cabeceraTexto: x.texto.split('\n---\n')[0] };
    }
    if (a.es && a.en && a.es.cabeceraTexto !== a.en.cabeceraTexto) errores.push(`${base.f}: la cabecera en inglés no es idéntica a la castellana`);
    salida.push(a);
  }
  for (const x of lista.en) if (!lista.es.some(b => b.f === x.f)) errores.push(`en/${x.f}: no tiene versión en castellano`);
  // Un número no se reutiliza: si una decisión pasa a formar parte de otra, su hueco solo vale si pagina.json dice cuál la recoge.
  const integradas = JSON.parse(fs.readFileSync(new URL('./arquitectura/pagina.json', import.meta.url), 'utf8')).integradas ?? {};
  for (const [vieja, nueva] of Object.entries(integradas)) {
    if (ids.has(vieja)) errores.push(`${vieja} figura como integrada en ${nueva} y su fichero sigue ahí`);
    if (!ids.has(nueva)) errores.push(`${vieja} se integra en ${nueva}, que no existe`);
  }
  const numeros = [...ids, ...Object.keys(integradas)].map(x => +x.slice(4)).sort((a, b) => a - b);
  if (numeros.some((n, i) => n !== i + 1)) errores.push('los números de los ADR no son consecutivos desde 001 (si una decisión se integró en otra, apúntalo en «integradas» de pagina.json)');
  return { adrs: salida, errores };
}

// ---------- Markdown mínimo → HTML ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const enLinea = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
// Filas de una tabla «| a | b |»: la primera es la cabecera y la segunda, la línea de guiones, no se devuelve.
export const filasDe = ls => ls.filter((_, i) => i !== 1).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
const esTabla = ls => ls.length > 2 && ls.every(l => /^\|.*\|$/.test(l.trim())) && /^[|\s:-]+$/.test(ls[1]);
// La tabla «Obligación | Quién lo nota | Qué ocurre» de «Cómo se comprueba», si la decisión la trae: [{ numero, obligacion, quien, pasa }].
export function obligacionesDe(md) {
  const bloque = md.split(/\n{2,}/).map(b => b.split('\n').filter(Boolean)).find(esTabla);
  if (!bloque) return [];
  return filasDe(bloque).slice(1).map(([o, quien, pasa]) => { const m = o.match(/^(\d+\.\d+) (.+)$/); return { numero: m ? m[1] : '', obligacion: m ? m[2] : o, quien, pasa }; });
}
// Párrafos, listas con «- », listas numeradas con «1. » y tablas.
export function htmlBloques(md) {
  const salida = [];
  for (const bloque of md.split(/\n{2,}/)) {
    const ls = bloque.split('\n').filter(Boolean);
    if (!ls.length) continue;
    if (ls.every(l => /^- /.test(l))) salida.push('<ul>' + ls.map(l => `<li>${enLinea(l.slice(2))}</li>`).join('') + '</ul>');
    else if (ls.every(l => /^\d+\. /.test(l))) salida.push('<ol>' + ls.map(l => `<li>${enLinea(l.replace(/^\d+\. /, ''))}</li>`).join('') + '</ol>');
    else if (esTabla(ls)) {
      const [cab, ...filas] = filasDe(ls);
      salida.push(`<div class="tabla-marco"><table><thead><tr>${cab.map(c => `<th scope="col">${enLinea(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(([c, ...cs]) => `<tr><th scope="row">${enLinea(c)}</th>${cs.map(x => `<td>${enLinea(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    }
    else salida.push(`<p>${enLinea(ls.join(' '))}</p>`);
  }
  return salida.join('\n');
}
// Primera frase de la decisión, para el resumen de la lista (en la lista de viñetas, la del primer elemento).
export function resumenDe(decision) {
  const t = decision.split('\n').filter(Boolean)[0].replace(/^- /, '');
  const m = t.match(/^(.+?\.)(?:\s|$)/);
  return m ? m[1] : t;
}
