#!/usr/bin/env node
// Monta los datos de la página de fichas.  node web/fichas/generar.mjs [--parcial]
// Une lo escrito en datos/ y choques.json con el catálogo, el modelo y el mapa de valor.
import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { aqui, raiz, lee, modelo, piezas, textoDe } from './comun.mjs';
const parcial = process.argv.includes('--parcial');
const M = modelo(), E = lee(join(aqui, 'ejemplo.json')), V = lee(join(aqui, 'valores.json'));
const choques = existsSync(join(aqui, 'choques.json')) ? lee(join(aqui, 'choques.json')) : [];
// Las piezas sin valores en el mapa no tienen tema: se les da el de su asunto.
const TEMA = { 'P-005': 0, 'P-058': 8, 'P-091': 9, 'P-115': 0, 'P-125': 2, 'P-136': 5, 'P-149': 1 };
const FAMILIAS = {
  acuerdo: ['Acuerdos', 'Agreements', '#0b7079'], decision: ['Decisiones', 'Decisions', '#2f6fb5'], cambio: ['Cambios', 'Changes', '#b02a63'],
  prueba: ['Pruebas', 'Tests', '#4a5562'], ontologia: ['Revisión y vocabulario', 'Review and vocabulary', '#80619d'], memoria: ['Memoria', 'Memory', '#17365d']
};
const RELACION = {
  'derives-from': 'deriva de', 'gives-rise-to': 'da lugar a', 'is-governed-by': 'se rige por', governs: 'rige', 'is-implemented-by': 'se implementa en', implements: 'implementa',
  'uses-terms': 'usa términos de', 'is-used-by': 'se usa en', 'is-case-of': 'son casos de', 'has-case': 'tiene casos en', 'cites-case': 'cita casos de', 'is-cited-by-test': 'se citan en',
  'protects-requirement': 'protege', 'is-protected-by': 'está protegido por', 'protects-case': 'protege', 'is-protected-by-entry': 'están protegidos por', 'uses-test': 'usa', 'is-used-by-entry': 'se usa en',
  'is-calculated-from': 'se calcula a partir de', 'contributes-to': 'contribuye a', 'is-narrower-than': 'es más concreto que', 'is-broader-than': 'es más amplio que', 'is-related-to': 'se relaciona con',
  'is-motivated-by': 'está motivada por', motivates: 'motiva', 'is-review-of': 'revisa', 'has-review': 'tiene revisión', 'is-observation-of': 'observa', 'has-observation': 'tiene observación',
  'originates-from': 'nace de', 'is-origin-of': 'da origen a', 'excepts-decision': 'es excepción de', 'has-exception': 'tiene excepción', 'delivers-change': 'entrega', 'is-delivered-by': 'se entrega en'
};
const TIPO = { 'code-file': { es: 'Código', en: 'Code' } };
for (const r of M.relaciones) if (!RELACION[r.nombre]) throw new Error('Relación sin nombre en castellano: ' + r.nombre);
for (const f of M.familias) if (!FAMILIAS[f.id]) throw new Error('Familia sin nombre: ' + f.id);
const P = piezas(), hay = new Map();
for (const p of P) { const f = join(aqui, 'datos', p.id + '.json'); if (existsSync(f)) hay.set(p.id, lee(f)); else if (!parcial) throw new Error('Falta la ficha ' + p.id); }
const tema = id => {
  const n = {}; for (const v of V.piezas[id] || []) { const t = V.valores[v].tema; n[t] = (n[t] || 0) + 1; }
  const o = Object.entries(n).sort((a, b) => b[1] - a[1] || a[0] - b[0]); if (o.length) return +o[0][0];
  if (TEMA[id] === undefined) throw new Error('Pieza sin valores ni tema: ' + id); return TEMA[id];
};
const relRe = new Map(M.relaciones.map(r => [r.nombre, r]));
const usadas = id => { const r = P.find(p => p.id === id).relaciones || []; return r.map(x => ({ tipo: x.tipo, con: x.pieza })); };
const inversas = {}; for (const p of P) for (const r of p.relaciones || []) (inversas[r.pieza] ??= []).push({ tipo: r.tipo, con: p.id });
const destino = join(raiz, 'web/edificio/fichas'); mkdirSync(destino, { recursive: true });
for (const L of ['es', 'en']) {
  const fichas = P.filter(p => hay.has(p.id)).map(p => {
    const d = hay.get(p.id);
    return {
      id: p.id, tipo: p.tipo, titulo: V.titulos[p.id][L].replace(/\s*\([^)]*\)/g, ''), version: p.version, tema: tema(p.id), modelo: d.modelo, relaciones: d.relaciones, negocio: d.negocio, t: d[L], ...(p.alias?.length ? { alias: p.alias } : {}),
      valores: V.piezas[p.id] || [], usa: usadas(p.id), usadaPor: inversas[p.id] || []
    };
  });
  const datos = {
    idioma: L, edicion: lee(join(raiz, 'dist/general/catalogo.json')).version, modelo: M.version,
    temas: V.temas.map(t => t[L]), valores: Object.fromEntries(Object.entries(V.valores).map(([k, v]) => [k, v[L]])),
    familias: M.familias.map(f => ({ id: f.id, nombre: FAMILIAS[f.id][L === 'es' ? 0 : 1], color: FAMILIAS[f.id][2] })),
    tipos: M.tipos.map(t => ({ id: t.id, familia: t.familia, nombre: t[L], resumen: L === 'es' ? t.resumen : t.resumenEn, ruta: t.rutas[0] || '' })),
    relaciones: Object.fromEntries([...relRe].map(([k, r]) => [k, { de: TIPO[r.de]?.[L] || r.de, a: TIPO[r.a]?.[L] || r.a, nombre: L === 'es' ? RELACION[k] : k.replaceAll('-', ' ') }])),
    ejemplo: { app: E.app[L], personas: E.personas[L], hace: E.hace[L], cifras: E.cifras[L], terminos: E.terminos.map(t => ({ id: t.id, nombre: t[L], es: t[L + 'Es'] || t[L === 'es' ? 'esEs' : 'enEs'] })), relaciones: E.relaciones },
    choques: choques.filter(c => hay.has(c.a) && hay.has(c.b)).map(c => ({ a: c.a, b: c.b, tipo: c.tipo, ...c[L] })), fichas
  };
  // Los textos van aparte: la página los pide al abrir una ficha, y el índice no carga con ellos.
  writeFileSync(join(destino, `textos-${L}.json`), JSON.stringify(Object.fromEntries(P.filter(p => hay.has(p.id)).map(p => [p.id, textoDe(p, L)]))) + '\n');
  const s = JSON.stringify(datos); writeFileSync(join(destino, `datos-${L}.json`), s + '\n'); console.log(L, fichas.length, 'fichas', Math.round(s.length / 1024) + ' KB');
}
