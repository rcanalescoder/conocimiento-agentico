#!/usr/bin/env node
// Copia del mapa de valor lo que necesitan las fichas.  node web/fichas/tomar-valores.mjs <datos-mapa.json>
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { aqui, lee } from './comun.mjs';
const M = lee(process.argv[2]), usados = new Set(), piezas = {};
for (const [id, v] of Object.entries(M.es.L).sort()) { piezas[id] = Object.keys(v).sort(); piezas[id].forEach(x => usados.add(x)); }
const valores = Object.fromEntries([...usados].sort().map(v => [v, { tema: M.es.V[v].grupo, es: M.es.V[v].b, en: M.en.V[v].b }]));
const titulos = Object.fromEntries(Object.keys(M.es.A).filter(id => /^[PSH]-/.test(id)).sort().map(id => [id, { es: M.es.A[id].titulo, en: M.en.A[id].titulo }]));
writeFileSync(join(aqui, 'valores.json'), JSON.stringify({ edicion: M.es.stats.general, temas: M.es.G.map((es, i) => ({ es, en: M.en.G[i] })), valores, piezas, titulos }, null, 1) + '\n');
console.log(usados.size, 'valores,', Object.keys(piezas).length, 'piezas');
