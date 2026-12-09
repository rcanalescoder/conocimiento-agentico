// Pone en inglés los nombres propios del método (skills, carpetas, ficheros, scripts, marcas de commit, identificadores
// de los ejemplos) en la traducción inglesa del catálogo, con la tabla nombres.json. La traducción se hizo dejando esos
// nombres en castellano; esta tabla los cambia a la vez en todas las piezas, para que sigan citándose bien entre sí.
//
//   node web/traduccion-en/aplicar-nombres.mjs            aplica la tabla (se puede repetir: no cambia nada la segunda vez)
//   node web/traduccion-en/aplicar-nombres.mjs --comprueba  solo dice qué quedaría por cambiar (sale con 1 si hay algo)
//
// Qué toca: piezas/<ID>.md, los textos de piezas/<ID>.json y extras.json. Además:
//   - la orden de cada hook (hook.orden del catálogo) traducida, en piezas/<ID>.json → «orden»;
//   - el título inglés de cada skill que se titula con su nombre, traducido con la tabla, en piezas/<ID>.json → «titulo».
// No toca los ID del catálogo (S-aclarar, EQ-P-001…) ni las direcciones web.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { traductorDeNombres } from './nombres.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../..');
const PIEZAS = path.join(AQUI, 'piezas');
const soloComprueba = process.argv.includes('--comprueba');

const { tabla, claves, usos, traduce, traduceTodo } = traductorDeNombres();

const cambios = [];
function guarda(f, nuevo) {
  const viejo = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
  if (viejo === nuevo) return;
  // un JSON que dice lo mismo con otro formato no se reescribe
  if (viejo !== null && f.endsWith('.json') && JSON.stringify(JSON.parse(viejo)) === JSON.stringify(JSON.parse(nuevo))) return;
  cambios.push(path.relative(RAIZ, f));
  if (!soloComprueba) fs.writeFileSync(f, nuevo);
}
const json = o => JSON.stringify(o, null, 2) + '\n';

// 1. Textos traducidos
for (const f of fs.readdirSync(PIEZAS).sort()) {
  const ruta = path.join(PIEZAS, f);
  if (f.endsWith('.md')) guarda(ruta, traduce(fs.readFileSync(ruta, 'utf8')));
  else if (f.endsWith('.json')) {
    const o = JSON.parse(fs.readFileSync(ruta, 'utf8'));
    guarda(ruta, json(Object.assign(traduceTodo(o), { id: o.id })));
  }
}
const fExtras = path.join(AQUI, 'extras.json');
const extras = JSON.parse(fs.readFileSync(fExtras, 'utf8'));
// En los grupos solo se traduce el valor (la clave es el nombre castellano, que es por donde se busca)
guarda(fExtras, json(traduceTodo(extras)));

// 2. Hooks y títulos de skill, a partir de los catálogos sellados
const huellas = JSON.parse(fs.readFileSync(path.join(AQUI, 'huellas.json'), 'utf8'));
const vistos = new Set();
for (const id of ['general', 'equipo']) {
  const cat = JSON.parse(fs.readFileSync(path.join(RAIZ, 'dist', id, 'catalogo.json'), 'utf8'));
  for (const p of cat.piezas) {
    if (vistos.has(p.id)) continue;
    vistos.add(p.id);
    const ruta = path.join(PIEZAS, p.id + '.json');
    const leeCampos = () => fs.existsSync(ruta) ? JSON.parse(fs.readFileSync(ruta, 'utf8')) : { id: p.id };
    if (p.tipo === 'hook' && p.hook && p.hook.orden) {
      const orden = traduce(p.hook.orden);
      if (orden !== p.hook.orden) {
        guarda(ruta, json(Object.assign(leeCampos(), { orden })));
        huellas[p.id] = p.huella;
      }
    }
    // El título de una skill es su nombre (el `name:` o, si no lo lleva, el de su carpeta): se traduce con la tabla
    const es = p.titulo && p.titulo.es;
    if (p.tipo === 'skill' && es && !p.titulo.en && tabla[es]) guarda(ruta, json(Object.assign(leeCampos(), { titulo: tabla[es] })));
  }
}
if (!soloComprueba) fs.writeFileSync(path.join(AQUI, 'huellas.json'), JSON.stringify(Object.fromEntries(Object.entries(huellas).sort()), null, 1) + '\n');

const sinUso = claves.filter(k => !usos.has(k));
console.log(`${soloComprueba ? 'cambiarían' : 'cambiados'} ${cambios.length} ficheros; ${[...usos.values()].reduce((a, b) => a + b, 0)} sustituciones de ${usos.size} nombres`);
if (sinUso.length) console.log(`nombres de la tabla que no salen en ninguna parte (${sinUso.length}): ${sinUso.join(', ')}`);
if (soloComprueba && cambios.length) { cambios.forEach(f => console.log('  ' + f)); process.exit(1); }
