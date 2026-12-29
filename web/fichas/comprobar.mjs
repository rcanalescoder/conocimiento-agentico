#!/usr/bin/env node
// Comprueba las fichas de las piezas.  node web/fichas/comprobar.mjs [ID…]   Sin argumentos exige las de todo el catálogo.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { aqui, lee, modelo, piezas } from './comun.mjs';
import { fallosDeChoques } from './choques.mjs';
const { tipos, relaciones } = modelo(), T = new Set(tipos.map(t => t.id)), R = new Map(relaciones.map(r => [r.nombre, r]));
const E = lee(join(aqui, 'ejemplo.json')), N = new Set(E.terminos.map(t => t.id)), P = new Map(piezas().map(p => [p.id, p]));
const CAMPOS = ['valor', 'antes', 'despues', 'queda', 'comprobar', 'noUsar', 'modelo', 'negocio'];
const INTERNO = new RegExp(`\\b${['AA', 'EM'].join('')}\\b`, 'i');
const VETADO = /\b(crucial|clave|robust[oa]s?|garantiza\w*|guarantees?|key insight|leverage|seamless\w*|libro|book|hardment)\b|—|–|\bV-\d{3}\b|\bD-\d\d\b/i;
const CLAVE_OK = /(la|una|las|cada|de) claves?|claves? (de|del|privada|secreta|fuera)|contraseñas? y claves?/i;
const AMERICANO = /\b(color|behavior|organize\w*|recognize\w*|center|catalog|analyze\w*|favorite|summarize\w*|prioritize\w*|canceled|labeled)\b/;
const ids = process.argv.slice(2), todas = !ids.length, fallos = [];
const vistos = new Map();
for (const id of todas ? [...P.keys()] : ids) {
  const f = join(aqui, 'datos', id + '.json'), mal = t => fallos.push(id + ': ' + t);
  if (!P.has(id)) { mal('no está en el catálogo'); continue; }
  if (!existsSync(f)) { mal('no tiene ficha'); continue; }
  let d; try { d = lee(f); } catch (e) { mal('JSON inválido: ' + e.message); continue; }
  if (d.id !== id) mal('id distinto');
  if (d.version !== P.get(id).version) mal('la ficha es de la versión ' + d.version + ' y la pieza va por la ' + P.get(id).version);
  const usados = [];
  for (const k of ['crea', 'cambia', 'lee']) for (const t of d.modelo?.[k] ?? (mal('falta modelo.' + k), [])) { if (!T.has(t)) mal('tipo que no existe: ' + t); if (usados.includes(t)) mal('tipo repetido: ' + t); usados.push(t); }
  for (const r of d.relaciones ?? (mal('faltan relaciones'), [])) { const x = R.get(r); if (!x) mal('relación que no existe: ' + r); else if (!usados.includes(x.de) && !usados.includes(x.a)) mal('relación sin ninguno de sus extremos en modelo: ' + r); }
  if (!Array.isArray(d.negocio) || !d.negocio.length || d.negocio.length > 4) mal('negocio: de uno a cuatro términos');
  for (const t of d.negocio || []) if (!N.has(t)) mal('término que no existe: ' + t);
  for (const l of ['es', 'en']) for (const c of CAMPOS) {
    const x = d[l]?.[c]; if (typeof x !== 'string' || !x.trim()) { mal(`falta ${l}.${c}`); continue; }
    const n = x.trim().split(/\s+/).length; if (n < 8 || n > 60) mal(`${l}.${c}: ${n} palabras`);
    const v = x.match(VETADO) || x.match(INTERNO); if (v && !(v[0].toLowerCase() === 'clave' && CLAVE_OK.test(x))) mal(`${l}.${c}: «${v[0]}»`);
    if (l === 'en' && AMERICANO.test(x)) mal(`en.${c}: americano «${x.match(AMERICANO)[0]}»`);
    if (l === 'en' && /\d,\d\d?\s*€|€\s*\d+,\d\d\b|\d €/.test(x)) mal(`en.${c}: importe a la española`);
    if (/[^.!?»”)`]$/.test(x.trim())) mal(`${l}.${c}: no acaba en punto`);
    const k = l + x.trim(); if (vistos.has(k)) mal(`${l}.${c}: texto igual que en ${vistos.get(k)}`); vistos.set(k, id);
  }
}
if (todas) {
  // Cada choque une dos piezas y se escribe una sola vez. En los de orden, «a» va antes que «b». Ninguno puede ser una contradicción.
  const texto = (x, l) => {
    const v = x.match(VETADO) || x.match(INTERNO), pegas = [];
    if (v && !(v[0].toLowerCase() === 'clave' && CLAVE_OK.test(x))) pegas.push(`«${v[0]}»`);
    if (l === 'en' && AMERICANO.test(x)) pegas.push('americano');
    return pegas;
  };
  // Delante de los demás: la salida se corta en sesenta fallos y una contradicción tiene que verse siempre.
  fallos.unshift(...fallosDeChoques(lee(process.env.CHOQUES || join(aqui, 'choques.json')), id => P.has(id), texto));
}
// Lo primero de la ficha es la pieza con su texto: cada una lleva el suyo en los dos idiomas.
if (todas) {
  const edificio = join(aqui, '../edificio/fichas');
  for (const l of ['es', 'en']) {
    const t = lee(join(edificio, `textos-${l}.json`));
    for (const id of P.keys()) if (!(t[id]?.texto || t[id]?.config)) fallos.push(`${id}: la ficha no enseña el texto de la pieza (${l})`);
    for (const id of Object.keys(t)) if (!P.has(id)) fallos.push(`${id}: sobra en textos-${l}.json`);
  }
  const codigo = readFileSync(join(edificio, 'fichas.js'), 'utf8'), pieza = codigo.indexOf('<div data-pieza>'), cambia = codigo.indexOf("T('cambiaP')");
  if (pieza < 0 || cambia < 0 || pieza > cambia) fallos.push('fichas.js: la pieza tiene que ir antes que la explicación');
}
if (todas) for (const f of readdirSync(join(aqui, 'datos'))) if (!P.has(f.replace('.json', ''))) fallos.push(f + ': sobra, la pieza no existe');
if (fallos.length) { console.log(fallos.slice(0, 60).join('\n')); console.log(fallos.length + ' fallos'); process.exit(1); }
console.log('Fichas correctas:', todas ? P.size : ids.length);
