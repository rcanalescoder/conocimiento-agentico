#!/usr/bin/env node
// Escribe la guía del método, que va junto a la petición de inicio (catalog/starter/P-142/guia.md y guide.md), y la guía para
// aplicaciones que ya existen (P-143, con su traducción inglesa), a partir del texto que enseña la página, y las fichas de las dos.
// La petición de inicio (P-142/peticion.md y web/traduccion-en/piezas/P-142.md) se escribe a mano: aquí solo se comprueba.
// Con --comprueba no escribe: dice si algo ha quedado distinto.
//   node web/herramientas/generar-peticiones.mjs [--comprueba]
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { peticiones } from './peticiones-texto.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SOLO_COMPROBAR = process.argv.includes('--comprueba');
const P = peticiones();
const leerSiHay = (rel) => (existsSync(path.join(RAIZ, rel)) ? readFileSync(path.join(RAIZ, rel), 'utf8') : '');
const PIEZAS = [
  { id: 'P-142', papel: 'inicial', alias: ['P-150', 'P-151'], pasos: P.inicial.pasos,
    es: leerSiHay('catalog/starter/P-142/peticion.md'), en: leerSiHay('web/traduccion-en/piezas/P-142.md'), propia: true,
    guia: { titulo: { es: 'Guía del método', en: 'Guide to the method' }, es: P.inicial.es, en: P.inicial.en },
    titulo: { es: 'Petición de inicio', en: 'Starter prompt' },
    descripcion: { es: 'La única petición que hace falta para empezar o para continuar. Prepara el proyecto, reparte el trabajo en un tablón de tarjetas y te enseña cada resultado antes de seguir.',
      en: 'The only prompt you need to start or to carry on. It gets the project ready, divides the work into cards on a board and shows you each result before going further.' },
    aplicabilidad: { es: 'Sirve para una carpeta vacía, para un proyecto arrancado con el libro o con otra petición, para una aplicación que ya existe y para seguir donde lo dejaste.',
      en: 'Use it for an empty folder, for a project started with the book or with another prompt, for an application that already exists and to carry on where you left off.' } },
  { id: 'P-143', papel: 'inicial-existente', alias: [], pasos: P.existente.pasos, es: P.existente.es, en: P.existente.en,
    titulo: { es: 'Guía para aplicaciones que ya existen', en: 'Guide for applications that already exist' },
    descripcion: { es: 'Explica paso a paso cómo llevar el método a una aplicación ya construida. Primero se escribe lo que hace hoy y después se organiza el proyecto.',
      en: 'Explains step by step how to bring the method to an application that is already built. What it does today is written down first, and then the project is organised.' },
    aplicabilidad: { es: 'Es una guía de consulta. Para empezar pega P-142, que la sigue cuando encuentra una aplicación ya hecha.',
      en: 'It is a guide for reference. To start, paste P-142, which follows it when it finds an application that is already built.' } }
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
  for (const [idioma, t] of [['es', z.es], ['en', z.en], ...(z.guia ? [['guía es', z.guia.es], ['guía en', z.guia.en]] : [])]) {
    const m = t.match(new RegExp(`${z.id}, (?:versión|version) ([0-9.]+[0-9])[.)]`));
    if (!m) fallos.push(`${z.id}/${idioma}: el texto no dice su identificador y su versión`);
    else if (m[1] !== version) fallos.push(`${z.id}/${idioma}: el texto dice versión ${m[1]} y la ficha ${version}`);
  }
  // Si el texto cambia respecto a la última edición publicada, la versión tiene que subir (en la ficha y en el texto).
  const publicada = ultimaPublicada(z.id);
  if (publicada && publicada.version === version && publicada.huella !== sha(z.es)) fallos.push(`${z.id}: el texto ha cambiado y la versión sigue siendo la ${version}, ya publicada: súbela en la ficha y en el texto`);
  const ficha = {
    id: z.id, alias: z.alias, tipo: 'peticion', papel: z.papel, titulo: z.titulo, descripcion: z.descripcion, grupo: null,
    version, huella: sha(z.es), archivo: 'peticion.md', versionAnterior: antes ? antes.versionAnterior : null,
    capacidades: [], capacidadesPropuestas: [],
    aplicabilidad: z.aplicabilidad,
    relaciones: [{ tipo: 'amplia', pieza: 'P-000' }],
    pasos: z.pasos,
    ...(z.guia ? { guia: { titulo: z.guia.titulo, es: { fichero: 'guia.md', huella: sha(z.guia.es) }, en: { fichero: 'guide.md', huella: sha(z.guia.en) } } } : {}),
    procedencia: { fuente: 'catalogo' }, estado: 'propuesta'
  };
  if (z.guia) { pon(`${carpeta}/guia.md`, z.guia.es); pon(`${carpeta}/guide.md`, z.guia.en); }
  if (!z.propia) pon(`${carpeta}/peticion.md`, z.es);
  pon(`${carpeta}/ficha.json`, JSON.stringify(ficha, null, 2) + '\n');
  if (!z.propia) pon(`web/traduccion-en/piezas/${z.id}.md`, z.en);
}
if (fallos.length) { for (const f of fallos) console.error('✗ ' + f); process.exit(1); }
console.log(SOLO_COMPROBAR ? 'La petición de inicio y las dos guías coinciden con lo que enseña la página.' : 'Hecho.');
