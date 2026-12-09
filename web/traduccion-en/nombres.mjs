// La tabla de nombres castellano → inglés (nombres.json) y la función que la aplica a un texto. La usan
// aplicar-nombres.mjs (traducción del catálogo) y la herramienta que traduce la guía (no está en este repositorio).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));

export function traductorDeNombres() {
  const tabla = JSON.parse(fs.readFileSync(path.join(AQUI, 'nombres.json'), 'utf8')).cambian;
  const claves = Object.keys(tabla).sort((a, b) => b.length - a.length || a.localeCompare(b));
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Un nombre solo cuenta entero: ni pegado a letras, cifras, «_» o «-» (así S-aclarar no cambia por «aclarar»).
  const BORDE_I = '(?<![\\p{L}\\p{N}_-])', BORDE_D = '(?![\\p{L}\\p{N}_-])';
  const RE = new RegExp(BORDE_I + '(' + claves.map(esc).join('|') + ')' + BORDE_D, 'gu');
  // Lo que no se toca: direcciones web y los ID del catálogo.
  const PROTEGIDO = /https?:\/\/[^\s)>»"'`]+|(?<![\p{L}\p{N}_-])(?:EQ-)?(?:P|S|ADR|H)-[\p{L}\p{N}-]*[\p{L}\p{N}]/gu;

  // Ningún nombre inglés puede contener uno castellano de la tabla: si no, aplicar dos veces cambiaría cosas.
  const malos = Object.entries(tabla).filter(([, en]) => { RE.lastIndex = 0; return RE.test(en); });
  if (malos.length) throw new Error('nombres.json: estos nombres ingleses contienen uno castellano de la tabla: ' + JSON.stringify(malos));

  const usos = new Map();
  function traduce(texto) {
    if (typeof texto !== 'string') return texto;
    const trozos = [];
    let ultimo = 0;
    for (const m of texto.matchAll(PROTEGIDO)) {
      trozos.push([texto.slice(ultimo, m.index), true], [m[0], false]);
      ultimo = m.index + m[0].length;
    }
    trozos.push([texto.slice(ultimo), true]);
    return trozos.map(([t, cambia]) => !cambia ? t : t.replace(RE, k => { usos.set(k, (usos.get(k) || 0) + 1); return tabla[k]; })).join('');
  }
  const traduceTodo = v => typeof v === 'string' ? traduce(v)
    : Array.isArray(v) ? v.map(traduceTodo)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, traduceTodo(x)])) : v;
  return { tabla, claves, usos, traduce, traduceTodo };
}
