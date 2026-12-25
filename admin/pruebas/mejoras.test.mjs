// El ciclo de mejora de una pieza, de punta a punta, sobre una copia del catálogo de ejemplo:
// un programador propone su adaptación con el MCP (propose) → queda sin consolidar en el buzón → el agente del
// administrador la consolida → una persona la revisa y la aprueba → el otro programador se entera (novedades).
// Uso: node --test admin/pruebas/   ·   El proyecto real no se toca: todo ocurre en carpetas temporales.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { generar, huellaDe } from '../../build/nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.dirname(path.dirname(AQUI));
const CLI = path.join(RAIZ, 'admin', 'propuestas.mjs');
const MCP = path.join(RAIZ, 'mcp', 'conocimiento-agentico-mcp.mjs');
const APROBADORA = 'Persona de prueba';

function proyecto() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'mejoras-'));
  fs.cpSync(path.join(RAIZ, 'build', 'pruebas', 'ejemplo'), raiz, { recursive: true });
  fs.cpSync(path.join(RAIZ, 'catalog', 'schemas'), path.join(raiz, 'catalog', 'schemas'), { recursive: true });
  fs.mkdirSync(path.join(raiz, 'admin', 'propuestas'), { recursive: true });
  const r = generar(raiz);
  assert.deepEqual(r.errores, []);
  fs.writeFileSync(path.join(raiz, 'admin', 'ediciones.json'), JSON.stringify({
    general: { [r.salidas.general.indice.version]: { huella: r.salidas.general.indice.huella, sellada: '2026-01-03' } },
    equipo: { [r.salidas.equipo.indice.version]: { huella: r.salidas.equipo.indice.huella, sellada: '2026-01-03' } }
  }, null, 2));
  const catalogo = path.join(raiz, 'equipo.json');
  fs.writeFileSync(catalogo, JSON.stringify(r.salidas.equipo.indice));
  return { raiz, catalogo, indice: r.salidas.equipo.indice };
}
const cli = (raiz, ...a) => { const r = spawnSync('node', [CLI, ...a, '--raiz', raiz], { encoding: 'utf8' }); return { codigo: r.status, texto: r.stdout + r.stderr }; };
const limpia = (raiz) => fs.rmSync(raiz, { recursive: true, force: true });

/** Habla con el servidor MCP como lo haría un agente: initialize y una llamada. Devuelve el texto y si es error. */
function llama(catalogo, nombre, args, extra = []) {
  const entrada = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'prueba', version: '0' } } },
    { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: nombre, arguments: args } }
  ].map((m) => JSON.stringify(m)).join('\n') + '\n';
  const r = spawnSync('node', [MCP, '--acepto-aviso=1', '--catalogo', catalogo, ...extra], { input: entrada, encoding: 'utf8' });
  const m = r.stdout.trim().split('\n').map((l) => JSON.parse(l)).find((x) => x.id === 2);
  return { texto: m.result.content.map((c) => c.text).join('\n'), error: !!m.result.isError };
}

const MEJORA = (indice) => {
  const base = indice.piezas.find((p) => p.id === 'S-ejemplo');
  return { base: 'S-ejemplo', contenido: base.contenido + '\nEn este proyecto: fija el orden de las listas antes de comparar.\n',
    que: 'Fijar el orden de las listas antes de comparar', motivo: 'El contrato falló una vez por el orden', sesion: 'registro/elena/001', proponente: 'Elena', proyecto: 'tickets' };
};

/** Lo que haría el agente consolidador: la adaptación del equipo, en la carpeta equipo/ de la propuesta, y su nota.
 *  La ficha dice sobre qué versión de la base se hizo (adaptaBase), salvo que se pida lo contrario para probar el rechazo. */
function consolidaComoAgente(dir, contenido, base, { sinAnclar = false } = {}) {
  const d = path.join(dir, 'equipo', 'artifacts', 'skills', 'EQ-S-ejemplo');
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'SKILL.md'), contenido);
  fs.writeFileSync(path.join(d, 'ficha.json'), JSON.stringify({
    id: 'EQ-S-ejemplo', alias: [], tipo: 'skill', papel: null, titulo: { es: 'ejemplo (equipo)' }, descripcion: { es: 'Adaptación del equipo.' },
    version: '1.0', huella: huellaDe(Buffer.from(contenido)), archivo: 'SKILL.md', versionAnterior: null, capacidades: ['CAP-0001'], capacidadesPropuestas: [],
    aplicabilidad: { es: 'Proyectos del equipo' }, relaciones: [], procedencia: { fuente: 'equipo', iteracion: 'Trabajo en tickets' }, estado: 'propuesta', adapta: 'S-ejemplo',
    ...(sinAnclar ? {} : { adaptaBase: { version: base.version, huella: base.huella } })
  }, null, 2) + '\n');
  fs.writeFileSync(path.join(dir, 'CONSOLIDACION.md'), '# Consolidación\n\nSe toma la regla del orden; nada se deja fuera.\n');
}

test('sin buzón, propose no escribe nada y explica cómo configurarlo', () => {
  const { raiz, catalogo, indice } = proyecto();
  try {
    const r = llama(catalogo, 'propose', MEJORA(indice));
    assert.equal(r.error, true);
    assert.match(r.texto, /no tiene buzón/);
    assert.deepEqual(fs.readdirSync(path.join(raiz, 'admin', 'propuestas')), []);
  } finally { limpia(raiz); }
});

test('propose rechaza una base que no existe y un contenido igual a la base', () => {
  const { raiz, catalogo, indice } = proyecto();
  const buzon = path.join(raiz, 'admin', 'propuestas');
  try {
    assert.match(llama(catalogo, 'propose', { ...MEJORA(indice), base: 'S-no-existe' }, ['--buzon', buzon]).texto, /no es una pieza del catálogo/);
    const igual = indice.piezas.find((p) => p.id === 'S-ejemplo').contenido;
    assert.match(llama(catalogo, 'propose', { ...MEJORA(indice), contenido: igual }, ['--buzon', buzon]).texto, /no hay mejora que proponer/);
    assert.deepEqual(fs.readdirSync(buzon), []);
  } finally { limpia(raiz); }
});

test('el ciclo entero: proponer, consolidar, aprobar y enterarse', () => {
  const { raiz, catalogo, indice } = proyecto();
  const buzon = path.join(raiz, 'admin', 'propuestas');
  try {
    // 1. Elena propone desde su proyecto.
    const mejora = MEJORA(indice);
    const r = llama(catalogo, 'propose', mejora, ['--buzon', buzon]);
    assert.equal(r.error, false, r.texto);
    assert.match(r.texto, /PR-0001 guardada/);
    const dir = path.join(buzon, 'PR-0001');
    const p = JSON.parse(fs.readFileSync(path.join(dir, 'propuesta.json'), 'utf8'));
    assert.equal(p.estado, 'sin-consolidar');
    assert.equal(p.base.id, 'S-ejemplo');
    assert.equal(fs.readFileSync(path.join(dir, 'derivado', 'SKILL.md'), 'utf8'), mejora.contenido);
    // Proponer no cambia el catálogo.
    assert.equal(generar(raiz).salidas.equipo.indice.huella, indice.huella);

    // 2. Sin consolidar no se puede revisar ni aprobar.
    assert.match(cli(raiz, 'lista').texto, /PR-0001 · sin-consolidar · .*mejora de S-ejemplo v1\.0 · de Elena · falta consolidarla/);
    assert.notEqual(cli(raiz, 'revisa', 'PR-0001').codigo, 0);
    assert.notEqual(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', '000000000000', '--version', '0.2.0').codigo, 0);
    // Si el derivado cambia después de proponerlo, se nota.
    fs.appendFileSync(path.join(dir, 'derivado', 'SKILL.md'), 'añadido a mano\n');
    assert.match(cli(raiz, 'consolida', 'PR-0001', '--por', 'Agente').texto, /no tiene la huella apuntada/);
    fs.writeFileSync(path.join(dir, 'derivado', 'SKILL.md'), mejora.contenido);

    // 3. El agente del administrador consolida. Sin nota, no.
    const base = indice.piezas.find((x) => x.id === 'S-ejemplo');
    // Sin decir sobre qué versión de la base se hizo, no se consolida.
    consolidaComoAgente(dir, mejora.contenido, base, { sinAnclar: true });
    const sinAnclar = cli(raiz, 'consolida', 'PR-0001', '--por', 'Agente');
    assert.notEqual(sinAnclar.codigo, 0);
    assert.match(sinAnclar.texto, /EQ-S-ejemplo: adapta S-ejemplo y no dice sobre qué versión/);
    consolidaComoAgente(dir, mejora.contenido, base);
    fs.rmSync(path.join(dir, 'CONSOLIDACION.md'));
    assert.match(cli(raiz, 'consolida', 'PR-0001', '--por', 'Agente').texto, /Falta .*CONSOLIDACION\.md/);
    fs.writeFileSync(path.join(dir, 'CONSOLIDACION.md'), '# Consolidación\n');
    const c = cli(raiz, 'consolida', 'PR-0001', '--por', 'Agente del administrador');
    assert.equal(c.codigo, 0, c.texto);
    assert.match(c.texto, /EQ-S-ejemplo v1\.0 \(adapta S-ejemplo\)/);
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'propuesta.json'), 'utf8')).estado, 'pendiente');

    // 4. Una persona la revisa y la aprueba.
    const rev = cli(raiz, 'revisa', 'PR-0001');
    assert.equal(rev.codigo, 0, rev.texto);
    const revision = /--revision ([0-9a-f]{12})/.exec(rev.texto)[1];
    const a = cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revision, '--version', '0.2.0');
    assert.equal(a.codigo, 0, a.texto);
    const g = generar(raiz);
    assert.deepEqual(g.errores, []);
    const nuevo = g.salidas.equipo.indice;
    assert.equal(nuevo.version, '0.2.0');
    assert.equal(nuevo.piezas.find((x) => x.id === 'EQ-S-ejemplo').adapta, 'S-ejemplo');
    const entrada = nuevo.cambios.at(-1);
    assert.equal(entrada.version, '0.2.0');
    assert.deepEqual(entrada.deriva, [{ propuesta: 'PR-0001', base: 'S-ejemplo', proponente: 'Elena' }]);

    // 5. Jorge se entera: tiene la 0.1.0 y la skill del libro.
    fs.writeFileSync(catalogo, JSON.stringify(nuevo));
    const n = llama(catalogo, 'novedades', { desde: '0.1.0', piezas: [{ id: 'S-ejemplo', version: '1.0' }] });
    assert.equal(n.error, false, n.texto);
    assert.match(n.texto, /hay versión nueva/);
    assert.match(n.texto, /v0\.2\.0 .*EQ-S-ejemplo.*Sale de: PR-0001, mejora de S-ejemplo que propuso Elena/);
    assert.match(n.texto, /El equipo la ha adaptado: EQ-S-ejemplo v1\.0/);
    // Al día: novedades lo dice y el aviso de inicio de sesión se calla.
    assert.match(llama(catalogo, 'novedades', { desde: '0.2.0' }).texto, /está al día/);
    const proyectoJorge = fs.mkdtempSync(path.join(os.tmpdir(), 'jorge-'));
    try {
      fs.writeFileSync(path.join(proyectoJorge, 'agent-knowledge.json'), JSON.stringify({ version: '0.2.0', pieces: [] }));
      const calla = spawnSync('node', [MCP, '--acepto-aviso=1', '--catalogo', catalogo, '--novedades'], { cwd: proyectoJorge, encoding: 'utf8' });
      assert.equal(calla.status, 0);
      assert.equal(calla.stdout, '');
      fs.writeFileSync(path.join(proyectoJorge, 'agent-knowledge.json'), JSON.stringify({ version: '0.1.0', pieces: [{ id: 'S-ejemplo', version: '1.0' }] }));
      const avisa = spawnSync('node', [MCP, '--acepto-aviso=1', '--catalogo', catalogo, '--novedades'], { cwd: proyectoJorge, encoding: 'utf8' });
      assert.equal(avisa.status, 0);
      assert.match(avisa.stdout, /hay novedades/);
      assert.match(avisa.stdout, /EQ-S-ejemplo/);
    } finally { limpia(proyectoJorge); }
  } finally { limpia(raiz); }
});

test('dos mejoras de la misma pieza se juntan en una', () => {
  const { raiz, catalogo, indice } = proyecto();
  const buzon = path.join(raiz, 'admin', 'propuestas');
  try {
    const m = MEJORA(indice);
    assert.equal(llama(catalogo, 'propose', m, ['--buzon', buzon]).error, false);
    assert.equal(llama(catalogo, 'propose', { ...m, contenido: m.contenido + 'Y repite las pruebas dos veces.\n', proponente: 'Jorge' }, ['--buzon', buzon]).error, false);
    consolidaComoAgente(path.join(buzon, 'PR-0001'), m.contenido + 'Y repite las pruebas dos veces.\n', indice.piezas.find((x) => x.id === 'S-ejemplo'));
    const c = cli(raiz, 'consolida', 'PR-0001', '--por', 'Agente', '--junta', 'PR-0002');
    assert.equal(c.codigo, 0, c.texto);
    const otra = JSON.parse(fs.readFileSync(path.join(buzon, 'PR-0002', 'propuesta.json'), 'utf8'));
    assert.equal(otra.estado, 'consolidada-en');
    assert.equal(otra.consolidadaEn, 'PR-0001');
    assert.match(cli(raiz, 'lista').texto, /PR-0002 · consolidada-en .*juntada en PR-0001/);
    const revision = /--revision ([0-9a-f]{12})/.exec(cli(raiz, 'revisa', 'PR-0001').texto)[1];
    assert.equal(cli(raiz, 'aprueba', 'PR-0001', '--por', APROBADORA, '--revision', revision, '--version', '0.2.0').codigo, 0);
    const entrada = generar(raiz).salidas.equipo.indice.cambios.at(-1);
    assert.deepEqual(entrada.deriva.map((d) => d.proponente), ['Elena', 'Jorge']);
  } finally { limpia(raiz); }
});
