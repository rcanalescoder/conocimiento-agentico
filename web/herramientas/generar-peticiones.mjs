#!/usr/bin/env node
// Escribe las dos peticiones de arranque como piezas del catálogo (catalog/starter/P-142 y P-143) y su traducción inglesa,
// a partir del texto que enseña la página. Con --comprueba no escribe: dice si algo ha quedado distinto.
//   node web/herramientas/generar-peticiones.mjs [--comprueba]
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { peticiones } from './peticiones-texto.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SOLO_COMPROBAR = process.argv.includes('--comprueba');
const P = peticiones();
const PIEZAS = [
  { id: 'P-142', papel: 'inicial', de: P.inicial, otra: 'P-143',
    titulo: { es: 'Petición inicial', en: 'Starter prompt' },
    descripcion: { es: 'La petición con la que se arranca una aplicación nueva: lo que pedía la primera del libro y, además, las comprobaciones que hacen que lo aprobado no dependa de la palabra del agente.',
      en: 'The prompt a new application starts with: what the first one in the book asked for and, in addition, the checks that stop what has been approved from depending on the agent’s word.' } },
  { id: 'P-143', papel: 'inicial-existente', de: P.existente, otra: 'P-142',
    titulo: { es: 'Petición inicial para una aplicación que ya existe', en: 'Starter prompt for an application that already exists' },
    descripcion: { es: 'La petición con la que se empieza a trabajar con especificaciones en una aplicación que ya está construida: primero se escribe lo que hace hoy y después se prepara el proyecto como en una nueva.',
      en: 'The prompt for starting to work from specifications on an application that is already built: first what it does today is written down, and then the project is prepared as for a new one.' } }
];
const sha = (t) => 'sha256:' + createHash('sha256').update(t).digest('hex');
const fallos = [];
// La pieza tal como salió en la última edición archivada, si salió.
function ultimaPublicada(id) {
  const dir = path.join(RAIZ, 'ediciones/general');
  if (!existsSync(dir)) return null;
  const num = (v) => v.split('.').map(Number);
  const ediciones = readdirSync(dir).filter((d) => /^\d+(\.\d+)*$/.test(d)).sort((a, b) => { const x = num(a), y = num(b); for (let k = 0; k < Math.max(x.length, y.length); k++) if ((x[k] || 0) !== (y[k] || 0)) return (x[k] || 0) - (y[k] || 0); return 0; });
  if (!ediciones.length) return null;
  const indice = JSON.parse(readFileSync(path.join(dir, ediciones[ediciones.length - 1], 'catalogo.json'), 'utf8'));
  return indice.piezas.find((p) => p.id === id) || null;
}
function pon(rel, texto) {
  const ruta = path.join(RAIZ, rel);
  const hay = existsSync(ruta) ? readFileSync(ruta, 'utf8') : null;
  if (hay === texto) return;
  if (SOLO_COMPROBAR) { fallos.push(`${rel} no coincide con lo que enseña la página: pasa web/herramientas/generar-peticiones.mjs`); return; }
  mkdirSync(path.dirname(ruta), { recursive: true });
  writeFileSync(ruta, texto);
  console.log('escrito', rel);
}
for (const z of PIEZAS) {
  const carpeta = `catalog/starter/${z.id}`, rutaFicha = path.join(RAIZ, carpeta, 'ficha.json');
  const antes = existsSync(rutaFicha) ? JSON.parse(readFileSync(rutaFicha, 'utf8')) : null;
  const version = antes ? antes.version : '1.0';
  // La petición dice de sí misma qué versión es, para que el proyecto la apunte: tiene que ser la de su ficha.
  for (const [idioma, t] of [['es', z.de.es], ['en', z.de.en]]) {
    const m = t.match(new RegExp(`${z.id}, (?:versión|version) ([0-9.]+[0-9])\\.`));
    if (!m) fallos.push(`${z.id}/${idioma}: el texto no dice su identificador y su versión`);
    else if (m[1] !== version) fallos.push(`${z.id}/${idioma}: el texto dice versión ${m[1]} y la ficha ${version}`);
  }
  // Si el texto cambia respecto a la última edición publicada, la versión tiene que subir (en la ficha y en el texto).
  const publicada = ultimaPublicada(z.id);
  if (publicada && publicada.version === version && publicada.huella !== sha(z.de.es)) fallos.push(`${z.id}: el texto ha cambiado y la versión sigue siendo la ${version}, ya publicada: súbela en la ficha y en el texto`);
  const ficha = {
    id: z.id, alias: [], tipo: 'peticion', papel: z.papel, titulo: z.titulo, descripcion: z.descripcion, grupo: null,
    version, huella: sha(z.de.es), archivo: 'peticion.md', versionAnterior: antes ? antes.versionAnterior : null,
    capacidades: [], capacidadesPropuestas: [],
    aplicabilidad: { es: 'Sin restricciones conocidas', en: 'No known restrictions' },
    relaciones: [{ tipo: 'amplia', pieza: 'P-000' }],
    pasos: z.de.pasos,
    procedencia: { fuente: 'catalogo' }, estado: 'propuesta'
  };
  pon(`${carpeta}/peticion.md`, z.de.es);
  pon(`${carpeta}/ficha.json`, JSON.stringify(ficha, null, 2) + '\n');
  pon(`web/traduccion-en/piezas/${z.id}.md`, z.de.en);
}
if (fallos.length) { for (const f of fallos) console.error('✗ ' + f); process.exit(1); }
console.log(SOLO_COMPROBAR ? 'Las dos peticiones de arranque coinciden con lo que enseña la página.' : 'Hecho.');
