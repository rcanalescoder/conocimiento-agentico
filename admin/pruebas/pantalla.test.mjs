// La pantalla del administrador: arranca sobre una carpeta temporal con una mejora y comprueba la API de solo lectura.
// Uso: node --test admin/pruebas/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const PANTALLA = path.join(path.dirname(AQUI), 'pantalla.mjs');
const BASE = 'Línea uno\nLínea dos\n';
const DERIVADO = 'Línea uno\nLínea dos cambiada\nLínea tres\n';

/** Una carpeta con una sola mejora sin consolidar, y un fichero fuera de admin/ que nadie debe poder leer. */
function carpeta() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'pantalla-'));
  const dir = path.join(raiz, 'admin', 'propuestas', 'PR-0001');
  fs.mkdirSync(path.join(dir, 'base'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'derivado'));
  fs.writeFileSync(path.join(dir, 'base', 'SKILL.md'), BASE);
  fs.writeFileSync(path.join(dir, 'derivado', 'SKILL.md'), DERIVADO);
  fs.writeFileSync(path.join(dir, 'propuesta.json'), JSON.stringify({
    id: 'PR-0001', fecha: '2026-12-07', estado: 'sin-consolidar', tipo: 'mejora', proponente: 'Elena', proyecto: 'tickets', sesion: 'registro/elena/001',
    que: { es: 'Cambiar la línea dos' }, motivo: { es: 'Porque sí' }, evidencia: [],
    base: { id: 'S-ejemplo', version: '1.0', huella: 'sha256:aa', fichero: 'SKILL.md', catalogo: 'equipo', catalogoVersion: '0.1.0' },
    derivado: { fichero: 'SKILL.md', huella: 'sha256:bb', bytes: DERIVADO.length }, consolidacion: null, decision: null
  }));
  fs.writeFileSync(path.join(raiz, 'secreto.txt'), 'no debe salir');
  return raiz;
}

async function arranca(raiz) {
  const puerto = 20000 + Math.floor(Math.random() * 30000);
  const proceso = spawn(process.execPath, [PANTALLA, '--raiz', raiz, '--puerto', String(puerto)], { stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((ok, mal) => {
    proceso.stdout.on('data', (d) => { if (String(d).includes('http://127.0.0.1')) ok(); });
    proceso.on('exit', (c) => mal(new Error('el servidor se ha parado: ' + c)));
    setTimeout(() => mal(new Error('el servidor no arranca')), 8000);
  });
  return { puerto, para: () => proceso.kill() };
}

/** Una petición con la ruta tal cual, sin que el cliente la normalice (para probar «../»). */
const pide = (puerto, ruta, metodo = 'GET') => new Promise((ok, mal) => {
  const r = http.request({ host: '127.0.0.1', port: puerto, path: ruta, method: metodo }, (res) => {
    let t = ''; res.setEncoding('utf8'); res.on('data', (d) => { t += d; }); res.on('end', () => ok({ codigo: res.statusCode, texto: t }));
  });
  r.on('error', mal); r.end();
});

test('la API enseña la lista y el detalle de una mejora', async () => {
  const raiz = carpeta();
  const s = await arranca(raiz);
  try {
    const lista = await pide(s.puerto, '/api/propuestas');
    assert.equal(lista.codigo, 200);
    const l = JSON.parse(lista.texto).propuestas;
    assert.equal(l.length, 1);
    assert.equal(l[0].id, 'PR-0001');
    assert.equal(l[0].tipo, 'mejora');
    assert.equal(l[0].base.id, 'S-ejemplo');

    const det = await pide(s.puerto, '/api/propuestas/PR-0001');
    assert.equal(det.codigo, 200);
    const d = JSON.parse(det.texto);
    assert.equal(d.textos.base, BASE);
    assert.equal(d.textos.derivado, DERIVADO);
    assert.equal(d.consolidada, null);
    assert.equal(d.siguiente.fase, 'consolidar');
    assert.match(d.siguiente.pasos.at(-1).orden, /^node admin\/propuestas\.mjs consolida PR-0001 /);

    // la página se sirve y es de solo lectura
    assert.equal((await pide(s.puerto, '/')).codigo, 200);
    assert.equal((await pide(s.puerto, '/api/propuestas', 'POST')).codigo, 405);
  } finally { s.para(); fs.rmSync(raiz, { recursive: true, force: true }); }
});

test('un id malo da 404 y «../» no sale de las carpetas permitidas', async () => {
  const raiz = carpeta();
  const s = await arranca(raiz);
  try {
    for (const ruta of ['/api/propuestas/PR-1', '/api/propuestas/PR-0002', '/api/propuestas/..', '/api/propuestas/PR-0001%2F..%2F..']) {
      assert.equal((await pide(s.puerto, ruta)).codigo, 404, ruta);
    }
    for (const ruta of ['/../pantalla.mjs', '/%2e%2e/pantalla.mjs', '/../../../secreto.txt', '/..%2f..%2fsecreto.txt', '/fuentes/../../propuestas.mjs']) {
      const r = await pide(s.puerto, ruta);
      assert.equal(r.codigo, 404, ruta);
      assert.ok(!r.texto.includes('no debe salir'));
    }
  } finally { s.para(); fs.rmSync(raiz, { recursive: true, force: true }); }
});
