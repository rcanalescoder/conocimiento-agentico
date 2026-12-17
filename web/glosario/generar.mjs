#!/usr/bin/env node
// Genera los datos de la página del glosario: web/edificio/glosario/datos-es.json y datos-en.json, los resúmenes que enseña el catálogo (resumen-es.json y resumen-en.json) y el índice de términos con ficha
// que usa el catálogo (web/edificio/glosario-indice.js). Uso, desde la raíz:  node web/glosario/generar.mjs [--confirmadas]
// Con --confirmadas solo entran las fichas que ya están en Git: sirve para publicar mientras otras se escriben o se revisan.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { DIBUJOS, dibujo, dibujoSeccion } from './dibujos.mjs';
import { construye } from '../traduccion-en/unir.mjs';
const aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '..', '..'), salida = join(raiz, 'web/edificio/glosario');
const lee = p => JSON.parse(readFileSync(p, 'utf8'));
const enGit = process.argv.includes('--confirmadas') ? new Set(execFileSync('git', ['ls-files', 'web/glosario/fichas'], { cwd: raiz, encoding: 'utf8' }).split('\n')) : null;
const comprobar = join(aqui, 'comprobar.mjs');       // la copia pública no lo trae
if (!enGit && existsSync(comprobar)) execFileSync(process.execPath, [comprobar], { stdio: 'inherit' });       // corta si hay errores
const C = lee(join(raiz, 'dist/general/catalogo.json')), EN = construye(C, { avisa: () => {} });
const SEC = lee(join(aqui, 'secciones.json')), FAMILIAS = lee(join(aqui, 'familias.json'));
const CAPS = new Map(C.capacidades.map(c => [c.id, c])), PZ = new Map(C.piezas.map(p => [p.id, p]));
const fichasDe = l => { const d = join(aqui, 'fichas', l), m = new Map(); if (existsSync(d)) for (const n of readdirSync(d).sort()) if (n.endsWith('.json') && (!enGit || enGit.has(`web/glosario/fichas/${l}/${n}`))) m.set(n.slice(0, -5), lee(join(d, n))); return m; };
const ES = fichasDe('es'), ING = fichasDe('en');
// ==resaltado== en un ejemplo de código, en una línea o en varias; !== y === son del propio código. La misma regla que glosario.js.
const sinMarcas = t => t.replace(/(^|[^!=])==(?!=)([\s\S]*?[^!=])==(?!=)/g, '$1$2');
// secciones: una por dimensión, salvo las que se reparten en familias
const secciones = [];
for (const d of C.dimensiones) {
  const s = SEC[d.id]; if (!s) throw new Error('secciones.json: falta ' + d.id);
  const caps = C.capacidades.filter(c => c.dimension === d.id).map(c => c.id);
  if (FAMILIAS[d.id]) {
    const puestas = FAMILIAS[d.id].flatMap(f => f.caps);
    const mal = caps.filter(c => puestas.filter(x => x === c).length !== 1); if (mal.length) throw new Error('familias.json: ' + mal.join(', '));
    for (const f of FAMILIAS[d.id]) secciones.push({ id: f.id, dim: d.id, color: f.color, es: { nombre: f.nombre, que: f.que }, en: { nombre: f.en, que: f.queEn }, dibujo: f.dibujo, padre: s, caps: f.caps });
  } else secciones.push({ id: d.id, dim: d.id, color: s.color, es: s.es, en: s.en, caps });
}
const luz = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
for (const s of secciones) { const k = 1.05 / (luz(s.color) + .05); if (k < 4.5) throw new Error(`${s.id}: el blanco sobre ${s.color} tiene contraste ${k.toFixed(2)}`); }
const orden = SEC._orden; secciones.sort((a, b) => orden.indexOf(a.dim) - orden.indexOf(b.dim));
// un término sin ficha se presenta con los títulos de sus piezas
const conPiezas = (c, l) => (c.piezas || []).map(x => PZ.get(x.id || x)).filter(Boolean).slice(0, 3).map(p => [p.tipo, (l === 'en' && EN.piezas[p.id]?.titulo) || p.titulo?.es || p.titulo]);
const texto = p => p.contenido?.es ?? p.contenido ?? '';
for (const l of ['es', 'en']) {
  const nombre = c => l === 'en' ? (EN.capacidades[c.id]?.nombre || c.nombre.es) : c.nombre.es;
  const fichas = {}, usadas = new Set();
  for (const [id, f] of ES) {
    const propia = l === 'es' ? f : ING.get(id);
    const x = { ...(propia || f) }; delete x.revision; delete x.huella; if (!propia) x.soloEs = 1;
    if (DIBUJOS[id]) { x.dibujo = dibujo(id); if (l === 'en') x.dibujo = x.dibujo.replace(/ aria-label="[^"]*"/, ' aria-hidden="true"').replace(' role="img"', ''); }
    f.recomendaciones.forEach(r => r.pieza && usadas.add(r.pieza)); fichas[id] = x;
  }
  const piezas = {};
  for (const id of [...usadas].sort()) {
    const p = PZ.get(id) || {}, e = l === 'en' ? EN.piezas[id] || {} : {};
    piezas[id] = { tipo: p.tipo || 'peticion', titulo: e.titulo || p.titulo?.es || p.titulo, ...(id === 'P-000' ? {} : (p.tipo || 'peticion') === 'peticion' ? { texto: e.contenido || texto(p) } : { descripcion: e.descripcion || p.descripcion?.es || p.descripcion || '' }) };
    if (!piezas[id].titulo) throw new Error(`${id}: sin título`);
  }
  const datos = {
    formato: 'glosario/1', idioma: l,
    secciones: secciones.map(s => ({ id: s.id, color: s.color, nombre: s[l].nombre, que: s[l].que, ...(s.padre ? { de: s.padre[l].nombre } : {}), dibujo: (s.dibujo ? dibujo(s.dibujo) : dibujoSeccion(s.dim)) || undefined,
      terminos: s.caps.map(id => { const c = CAPS.get(id); return [id, nombre(c), ES.has(id) ? 1 : 0, (c.alias || []).join(' '), ...(ES.has(id) ? [] : [conPiezas(c, l)])]; }).sort((a, b) => a[1].localeCompare(b[1], l)) })),
    fichas, piezas
  };
  if (l === 'en') for (const s of datos.secciones) if (s.dibujo) s.dibujo = s.dibujo.replace(/ aria-label="[^"]*"/, ' aria-hidden="true"').replace(' role="img"', '');
  writeFileSync(join(salida, `datos-${l}.json`), JSON.stringify(datos));
  // Lo que el catálogo enseña de cada término en su panel: la definición, un ejemplo, una recomendación y los títulos de lo demás.
  const resumen = {};
  for (const [id, f] of Object.entries(fichas)) {
    const ej = f.bloques.find(b => b.tipo === 'ejemplo'), [rec, ...otras] = f.recomendaciones;
    const parrafos = ej.parrafos[0].length < 140 ? ej.parrafos.slice(0, 2) : ej.parrafos.slice(0, 1);
    resumen[id] = {
      definicion: f.definicion, ejemplo: { titulo: ej.titulo, parrafos, ...(/:$/.test(parrafos.at(-1)) && ej.codigo ? { codigo: sinMarcas(ej.codigo) } : {}) }, recomendacion: rec,
      mas: [...f.bloques.filter(b => b.tipo !== 'ejemplo' && b.titulo).map(b => b.titulo), ...otras.map(x => x.titulo)], relacionadas: f.relacionadas
    };
  }
  writeFileSync(join(salida, `resumen-${l}.json`), JSON.stringify(resumen));
}
writeFileSync(join(raiz, 'web/edificio/glosario-indice.js'), `// Generado por web/glosario/generar.mjs: los términos que tienen ficha en el glosario.\nwindow.GLOSARIO = ${JSON.stringify([...ES.keys()])};\n`);
console.log(`Glosario: ${ES.size} fichas en castellano, ${ING.size} en inglés, ${secciones.length} secciones`);
