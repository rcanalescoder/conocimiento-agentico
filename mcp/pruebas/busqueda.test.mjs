// Batería de consultas de referencia sobre el catálogo real del libro (se genera en memoria desde catalog/, sin pasar por dist/).
// Cada consulta sale de un uso real y dice qué tiene que salir; si un cambio del buscador las rompe, esta prueba lo avisa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerCapa, cargarEsquemas, validar, componer } from '../../build/nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.dirname(path.dirname(AQUI));
const ctx = {}; ctx.globalThis = ctx;
new Function('globalThis', readFileSync(path.join(RAIZ, 'mcp', 'buscar.js'), 'utf8'))(ctx);
// Se contrasta el buscador con el libro, con independencia de las adaptaciones pendientes del equipo.
const libro = leerCapa(path.join(RAIZ, 'catalog'), 'libro');
const esquemas = cargarEsquemas(path.join(RAIZ, 'catalog/schemas'));
assert.deepEqual(validar(libro, null, esquemas).errores, []);
const catalogo = componer(libro, null, { id: 'general' });
const { consultas } = JSON.parse(readFileSync(path.join(AQUI, 'consultas-referencia.json'), 'utf8'));
const TOP = 5;

function comprueba(lista, esperado, donde) {
  const ids = lista.map((x) => x.id);
  if (esperado.vacio) assert.deepEqual(ids, [], `${donde}: tenía que salir vacío`);
  if (esperado.primero) assert.equal(ids[0], esperado.primero, `${donde}: el primero tenía que ser ${esperado.primero} y salen ${ids.join(', ') || 'ninguno'}`);
  for (const id of esperado.entre || []) assert.ok(ids.includes(id), `${donde}: falta ${id} entre los ${TOP} primeros (${ids.join(', ') || 'ninguno'})`);
  for (const id of esperado.sin || []) assert.ok(!ids.includes(id), `${donde}: no debería salir ${id} (${ids.join(', ')})`);
}

for (const c of consultas) {
  test(`búsqueda «${c.consulta}»`, () => {
    const res = ctx.buscarEnCatalogo(catalogo, c.consulta, { limite: TOP });
    comprueba(res.capacidades, c.capacidades || {}, 'capacidades');
    comprueba(res.piezas, c.piezas || {}, 'piezas');
  });
}

test('la batería cubre al menos quince consultas y todas llevan origen', () => {
  assert.ok(consultas.length >= 15);
  for (const c of consultas) assert.ok(c.consulta && c.origen, `consulta sin origen: ${JSON.stringify(c)}`);
});

test('las consultas explícitas de inicio llevan a P-150 en ambos idiomas sin confundirlas con el texto del libro', () => {
  for (const q of ['arranque', 'petición de inicio', 'Peticion de arranque', 'inicio', 'starter prompt', 'start']) {
    const resultado = ctx.buscarEnCatalogo(catalogo, q, { limite: 1 });
    assert.equal(resultado.piezas[0]?.id, 'P-150', q);
    assert.deepEqual(ctx.buscarEnCatalogo(catalogo, q, { tipo: 'skill' }).piezas, []);
  }
  assert.equal(ctx.buscarEnCatalogo(catalogo, 'P-000').piezas[0]?.id, 'P-000');
});
