#!/usr/bin/env node
// Traducción inglesa de las fichas del glosario. El traductor solo toca textos sueltos; la forma la pone este programa.
//   node web/glosario/traducir.mjs saca <carpeta> <tandas> [CAP-…]   escribe <carpeta>/es-N.txt con lo que falta por traducir
//   node web/glosario/traducir.mjs mete <carpeta> [CAP-…]            monta fichas/en/<ID>.json desde <carpeta>/en/<ID>.json
// Cada <carpeta>/en/<ID>.json lleva las mismas claves que se dieron: { "definicion": "…", "b0.titulo": "…", … }.
// La ficha inglesa guarda la huella de la castellana: si esta cambia después, comprobar.mjs --idioma en avisa.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { huella, textosDe, aplica, fuenteEn, libroEn } from './traduccion.mjs';
const aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '..', '..');
const lee = p => JSON.parse(readFileSync(p, 'utf8')), ES = join(aqui, 'fichas/es'), EN = join(aqui, 'fichas/en');
const [orden, carpeta, ...resto] = process.argv.slice(2);
if (!['saca', 'mete'].includes(orden) || !carpeta) { console.error('Uso: traducir.mjs saca <carpeta> <tandas> [CAP-…] | mete <carpeta> [CAP-…]'); process.exit(1); }
if (orden === 'saca') {
  const C = lee(join(raiz, 'dist/general/catalogo.json')), window = {};
  new Function('window', readFileSync(join(raiz, 'web/traduccion-en/guia-en.js'), 'utf8'))(window);
  const N = +resto.shift() || 1, pedidas = new Set(resto);
  const alDia = id => existsSync(join(EN, id + '.json')) && lee(join(EN, id + '.json')).huella === huella(lee(join(ES, id + '.json')));
  const ids = C.capacidades.map(c => c.id).filter(id => existsSync(join(ES, id + '.json'))).filter(id => pedidas.size ? pedidas.has(id) : !alDia(id));
  const por = Math.ceil(ids.length / N); mkdirSync(join(carpeta, 'en'), { recursive: true });
  for (let n = 0; n * por < ids.length; n++) {
    const tanda = ids.slice(n * por, (n + 1) * por);
    writeFileSync(join(carpeta, `es-${n + 1}.txt`), tanda.map(id => {
      const f = lee(join(ES, id + '.json')), c = window.MAPA_EN.capacidades[id] || {};
      const piezas = [...new Set(f.recomendaciones.map(r => r.pieza).filter(p => p && p !== 'P-000'))];
      return `### ${id} · English name: ${c.nombre || '(none)'}${piezas.length ? ` · prompts: ${piezas.join(', ')}` : ''}\n${JSON.stringify(textosDe(f), null, 1)}\n`;
    }).join('\n'));
    console.log(`tanda ${n + 1}: ${tanda.length} fichas, ${tanda[0]}–${tanda.at(-1)}`);
  }
} else {
  mkdirSync(EN, { recursive: true }); let bien = 0; const mal = [];
  const ids = resto.length ? resto : readdirSync(join(carpeta, 'en')).filter(f => /^CAP-\d{4}\.json$/.test(f)).map(f => f.slice(0, -5)).sort();
  for (const id of ids) {
    let t; try { t = lee(join(carpeta, 'en', id + '.json')); } catch (e) { mal.push(`${id}: ${e.message}`); continue; }
    const f = lee(join(ES, id + '.json')), pide = Object.keys(textosDe(f)), falta = pide.filter(k => typeof t[k] !== 'string' || !t[k].trim()), sobra = Object.keys(t).filter(k => !pide.includes(k));
    if (falta.length || sobra.length) { mal.push(`${id}: faltan [${falta}] sobran [${sobra}]`); continue; }
    const en = aplica(f, t); en.fuentes = f.fuentes.map(fuenteEn); en.libro = libroEn(f.libro); en.huella = huella(f); delete en.revision;
    writeFileSync(join(EN, id + '.json'), JSON.stringify(en, null, 2) + '\n'); bien++;
  }
  for (const m of mal) console.log('ERROR  ' + m);
  console.log(`${bien} fichas inglesas montadas, ${mal.length} con errores`); process.exit(mal.length ? 1 : 0);
}
