// Lo que comparten preparar.mjs, comprobar.mjs y generar.mjs.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '..', '..');
export const lee = p => JSON.parse(readFileSync(p, 'utf8'));
export function modelo() {
  const t = readFileSync(join(raiz, 'web/edificio/modelo/modelo-datos.js'), 'utf8');
  const M = JSON.parse(t.slice(t.indexOf('=') + 1).trim().replace(/;$/, ''));
  const en = Object.fromEntries([...M.en.entidades, ...M.en.documentos].map(e => [e.id, e]));
  const familia = Object.fromEntries(M.familias.flatMap(f => [...(f.entidades || []), ...(f.documentos || [])].map(e => [e, f.id])));
  const tipos = [...M.es.entidades, ...M.es.documentos].map(e => ({ id: e.id, familia: familia[e.id], es: e.nombre, en: en[e.id].nombre, resumen: e.resumen, resumenEn: en[e.id].resumen, rutas: e.rutas || [] }));
  return { version: M.version, familias: M.familias, tipos, relaciones: M.es.relaciones, relacionesEn: M.en.relaciones };
}
export function piezas() {
  return lee(join(raiz, 'dist/general/catalogo.json')).piezas.map(p => {
    const base = join(raiz, 'web/traduccion-en/piezas', p.id);
    return { ...p, es: p.contenido, en: existsSync(base + '.md') ? readFileSync(base + '.md', 'utf8') : '', enFicha: existsSync(base + '.json') ? lee(base + '.json') : null };
  });
}
