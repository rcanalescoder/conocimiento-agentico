// Las tres vías (web, ZIP y MCP) entregan lo mismo: para cada hook y en cada idioma, la configuración y el programa que entrega
// el MCP son idénticos, byte a byte, a los que lleva el ZIP de ese idioma.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { construye } from '../../web/traduccion-en/unir.mjs';
import { zipIngles } from '../../web/traduccion-en/zip-en.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Lector mínimo de zip: entradas { ruta -> Buffer } leyendo el directorio central.
function leeZip(buf) {
  let fin = buf.length - 22;
  while (buf.readUInt32LE(fin) !== 0x06054b50) fin--;
  const n = buf.readUInt16LE(fin + 10);
  let p = buf.readUInt32LE(fin + 16);
  const salida = new Map();
  for (let i = 0; i < n; i++) {
    const metodo = buf.readUInt16LE(p + 10), comp = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), el = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42), ruta = buf.subarray(p + 46, p + 46 + nl).toString('utf8');
    const ini = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const datos = buf.subarray(ini, ini + comp);
    salida.set(ruta, metodo === 8 ? zlib.inflateRawSync(datos) : datos);
    p += 46 + nl + el + cl;
  }
  return salida;
}

function pide(args, id) {
  const r = spawnSync(process.execPath, [path.join(RAIZ, 'mcp/conocimiento-agentico-mcp.mjs'), '--acepto-aviso=1', ...args], {
    encoding: 'utf8', input: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'download', arguments: { id } } }) + '\n' });
  const res = JSON.parse(r.stdout.trim().split('\n').pop()).result;
  assert.ok(!res.isError, res.content && res.content[0].text);
  return res.content.map((c) => c.text);
}

for (const catalogo of ['general', 'equipo']) {
  const fichero = path.join(RAIZ, 'dist', catalogo, 'catalogo.json');
  const indice = JSON.parse(fs.readFileSync(fichero, 'utf8'));
  const hooks = indice.piezas.filter((p) => p.tipo === 'hook');
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'hooks-zip-'));
  fs.copyFileSync(fichero, path.join(carpeta, 'catalogo.json'));
  fs.writeFileSync(path.join(carpeta, 'catalogo-en.json'), JSON.stringify(construye(indice)));
  const zipEs = leeZip(fs.readFileSync(path.join(RAIZ, 'dist', catalogo, 'catalogo.zip')));
  const zipEn = leeZip(zipIngles(catalogo));
  const huella = (f) => 'sha256:' + (spawnSync('shasum', ['-a', '256', f], { encoding: 'utf8' }).stdout.split(' ')[0]);

  for (const idioma of ['es', 'en']) {
    test(`catálogo ${catalogo}: los ${hooks.length} hooks del MCP en ${idioma} son idénticos a los del ZIP`, () => {
      assert.ok(hooks.length > 0);
      const zip = idioma === 'es' ? zipEs : zipEn;
      const args = ['--catalogo', path.join(carpeta, 'catalogo.json')];
      if (idioma === 'en') args.push('--idioma', 'en', '--huella-catalogo', huella(path.join(carpeta, 'catalogo.json')), '--huella-traduccion', huella(path.join(carpeta, 'catalogo-en.json')));
      for (const p of hooks) {
        const textos = pide(args, p.id);
        const rutaConfig = idioma === 'es' ? p.fichero : p.fichero.replace(/configuracion\.json$/, 'configuration.json');
        const config = zip.get(rutaConfig);
        assert.ok(config, `${p.id}: el ZIP ${idioma} no lleva ${rutaConfig}`);
        // download devuelve: cabecera, configuración, nota del programa y programa, en ese orden
        assert.ok(Buffer.from(textos[1], 'utf8').equals(config), `${p.id} (${idioma}): la configuración del MCP no es la del ZIP`);
        assert.ok(textos[0].includes('Fichero sugerido: ' + rutaConfig), `${p.id} (${idioma}): la cabecera no sugiere ${rutaConfig}`);
        const prog = zip.get(p.programa.fichero);
        if (idioma === 'en') {
          const nombreEn = [...zip.keys()].find((k) => k.startsWith(path.posix.dirname(rutaConfig) + '/') && k.endsWith('.mjs'));
          assert.ok(nombreEn, `${p.id}: el ZIP en no lleva programa`);
          assert.ok(Buffer.from(textos[3], 'utf8').equals(zip.get(nombreEn)), `${p.id} (en): el programa del MCP no es el del ZIP`);
          assert.ok(textos[2].includes(path.posix.basename(nombreEn)), `${p.id}: la nota del MCP no nombra ${nombreEn}`);
        } else {
          assert.ok(prog && Buffer.from(textos[3], 'utf8').equals(prog) && textos[2].includes(path.posix.basename(p.programa.fichero)), `${p.id} (es): el programa del MCP no es el del ZIP`);
        }
      }
    });
  }
}
