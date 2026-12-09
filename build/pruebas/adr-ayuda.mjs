// Ayuda de las pruebas del candado de los ADR: escribe ADR aprobados en la capa del equipo de un proyecto de ejemplo
// (carpeta temporal) y apunta su aprobación en cambios.json con la huella que corresponde. No es una prueba.
import fs from 'node:fs';
import path from 'node:path';
import { huellaDe, huellaDeElemento } from '../nucleo.mjs';

/** La decisión de un ADR vigente y sin excepción; `cambios` pisa lo que haga falta. */
export const decision = (cambios = {}) => ({ estado: 'vigente', sustituidaPor: null, excepcionDe: null, excepcion: null, ...cambios });
/** Una excepción con motivo y fecha de caducidad. */
export const excepcion = (caduca = '2027-06-30') => ({ motivo: { es: 'Este proyecto no puede cumplirlo todavía' }, caduca });

/** Ficha de un ADR del equipo tal como queda tras aprobarlo (o, con `propuesta: true`, tal como se propone). */
export function fichaAdr(id, ambito, dec = decision(), { aprobadoPor = 'Persona de prueba', propuesta = false } = {}) {
  const contenido = Buffer.from(`# ${id}\n\nDecisión de ámbito ${ambito}, escrita para la prueba.\n`);
  const ficha = {
    id, alias: [], tipo: 'adr', papel: null, titulo: { es: `Decisión ${id}` }, descripcion: { es: 'Decisión de prueba.' }, grupo: null,
    version: '1.0', huella: huellaDe(contenido), archivo: 'adr.md', versionAnterior: null, capacidades: ['CAP-0001'], capacidadesPropuestas: [],
    aplicabilidad: { es: 'Solo en la prueba' }, relaciones: [],
    procedencia: propuesta ? { fuente: 'equipo', iteracion: 'Iteración de prueba' } : { fuente: 'equipo', iteracion: 'Iteración de prueba', aprobadoPor },
    estado: propuesta ? 'propuesta' : 'aprobado-por-el-equipo', ambito, decision: dec
  };
  if (!propuesta) ficha.desde = '2026-01-04';
  return { ficha, contenido };
}

/** Escribe un ADR en <carpetaEquipo>/artifacts/adrs/<id>/ (la carpeta es `equipo/` de un proyecto, o la de una propuesta). */
export function escribeAdr(carpetaEquipo, { ficha, contenido }) {
  const d = path.join(carpetaEquipo, 'artifacts', 'adrs', ficha.id);
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'adr.md'), contenido);
  fs.writeFileSync(path.join(d, 'ficha.json'), JSON.stringify(ficha, null, 2) + '\n');
}

/**
 * Añade a equipo/ de un proyecto los ADR indicados, aprobados por `aprobadoPor`, con una entrada en cambios.json
 * que lleva la huella de cada uno. `fichas` son los resultados de fichaAdr.
 */
export function aprobadosEnElEquipo(raiz, fichas, aprobadoPor = 'Persona de prueba') {
  const eq = path.join(raiz, 'equipo');
  const huellas = {};
  for (const f of fichas) {
    f.ficha.procedencia.aprobadoPor = aprobadoPor;
    escribeAdr(eq, f);
    huellas[f.ficha.id] = huellaDeElemento(f.ficha, f.contenido);
  }
  const ruta = path.join(eq, 'cambios.json');
  const cambios = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  cambios.push({ fecha: '2026-01-04', iteracion: 'Iteración de prueba', que: { es: 'ADR de prueba' }, elementos: fichas.map((f) => f.ficha.id), aprobadoPor, tipo: 'alta', huellas });
  fs.writeFileSync(ruta, JSON.stringify(cambios, null, 2) + '\n');
}
