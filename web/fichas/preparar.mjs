#!/usr/bin/env node
// Prepara los lotes de redacción y el resumen del modelo.  node web/fichas/preparar.mjs <datos-mapa.json> <carpeta de salida> <piezas por lote> [ID…]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { modelo, piezas } from './comun.mjs';
const aqui = dirname(fileURLToPath(import.meta.url));
const [mapa, salida, tam, ...ids] = process.argv.slice(2);
const M = JSON.parse(readFileSync(mapa, 'utf8'));
mkdirSync(salida, { recursive: true });
const { tipos, relaciones } = modelo();
writeFileSync(join(salida, 'modelo-resumen.json'), JSON.stringify({ tipos, relaciones: relaciones.map(r => ({ nombre: r.nombre, de: r.de, a: r.a })) }, null, 1));
writeFileSync(join(salida, 'ejemplo.json'), readFileSync(join(aqui, 'ejemplo.json')));
const P = piezas().filter(p => !ids.length || ids.includes(p.id));
const lotes = [];
for (let i = 0; i < P.length; i += +tam) lotes.push(P.slice(i, i + +tam));
lotes.forEach((l, n) => writeFileSync(join(salida, `lote-${String(n + 1).padStart(2, '0')}.json`), JSON.stringify(l.map(p => {
  const texto = p.es + '\n' + (p.descripcion?.es || '');
  return { id: p.id, tipo: p.tipo, version: p.version, titulo: { es: M.es.A[p.id].titulo, en: M.en.A[p.id].titulo }, beneficio: M.es.A[p.id].b,
    descripcion: p.descripcion, aplicabilidad: p.aplicabilidad, relacionada: p.relaciones,
    valores: Object.keys(M.es.L[p.id] || {}).map(v => M.es.V[v].b),
    pistas: tipos.filter(t => t.rutas.some(r => { const c = r.split('{')[0]; return c.length > 6 && texto.includes(c); })).map(t => t.id),
    es: p.es, en: p.en };
}), null, 1)));
console.log(lotes.length, 'lotes,', P.length, 'piezas');
