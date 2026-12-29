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
// Lo que se copia de cada pieza: el texto de una petición o una skill; de un hook, sus dos configuraciones y su programa.
export function textoDe(p, L) {
  if (p.tipo !== 'hook') return { texto: (L === 'en' && p.en) || p.es, original: L === 'en' && !p.en };
  const k = p.hook, c = k.codex, json = (evento, matcher, orden) => JSON.stringify({ hooks: { [evento]: [{ ...(matcher ? { matcher } : {}), hooks: [orden] }] } }, null, 2);
  return {
    config: json(k.evento, k.matcher, { type: 'command', command: k.orden, ...(k.siFalla === 'block' ? { onFailure: 'block' } : {}) }),
    codex: c ? json(c.evento, c.matcher, { type: 'command', command: c.orden, timeout: c.timeout }) : '',
    fichero: p.programa ? p.programa.fichero.split('/').pop() : '', programa: p.programa ? p.programa.contenido : ''
  };
}
export function piezas() {
  return lee(join(raiz, 'dist/general/catalogo.json')).piezas.map(p => {
    const base = join(raiz, 'web/traduccion-en/piezas', p.id);
    return { ...p, es: p.contenido, en: existsSync(base + '.md') ? readFileSync(base + '.md', 'utf8') : '', enFicha: existsSync(base + '.json') ? lee(base + '.json') : null };
  });
}
