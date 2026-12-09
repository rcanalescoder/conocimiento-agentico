// Ayuda de las pruebas: lanza el servidor con un catálogo y recoge sus salidas de siempre (search, get y --prueba).
// No es una prueba. Sirve para comparar la salida de un catálogo sin ADR contra la guardada en salidas-referencia.json.
import { spawn, spawnSync } from 'node:child_process';

export const CONSULTAS_SEARCH = ['contraseñas', 'qué hago cuando falla una prueba', 'seguridad'];
export const IDS_GET = ['catalogo', 'arranque', 'S-seguridad'];

/** Desde la 0.6.0, search, get y download terminan con una línea del aviso legal: se quita para comparar lo de siempre. */
export const sinAviso = (texto) => texto.replace(/\n\nAviso legal: material gratuito[^\n]*$/, '');

/** Habla con el servidor por stdio: manda initialize y las llamadas, y devuelve el texto de cada respuesta. */
export function salidasDe(servidor, catalogo) {
  return new Promise((resolve, reject) => {
    const hijo = spawn(process.execPath, [servidor, '--acepto-aviso=1', '--catalogo', catalogo], { stdio: ['pipe', 'pipe', 'pipe'] });
    const llamadas = [
      ...CONSULTAS_SEARCH.map((consulta) => ({ clave: 'search: ' + consulta, name: 'search', arguments: { consulta } })),
      ...IDS_GET.map((id) => ({ clave: 'get: ' + id, name: 'get', arguments: { id } }))
    ];
    const salida = {};
    let buffer = '';
    const temporizador = setTimeout(() => { hijo.kill(); reject(new Error('Sin respuesta del servidor')); }, 30000);
    hijo.stdout.setEncoding('utf8');
    hijo.stdout.on('data', (d) => {
      buffer += d;
      let i;
      while ((i = buffer.indexOf('\n')) >= 0) {
        const m = JSON.parse(buffer.slice(0, i)); buffer = buffer.slice(i + 1);
        if (m.id >= 1 && m.id <= llamadas.length) salida[llamadas[m.id - 1].clave] = sinAviso(m.result.content.map((c) => c.text).join('\n'));
        if (Object.keys(salida).length === llamadas.length) { clearTimeout(temporizador); hijo.kill(); resolve(salida); }
      }
    });
    llamadas.forEach((l, k) => hijo.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: k + 1, method: 'tools/call', params: { name: l.name, arguments: l.arguments } }) + '\n'));
  });
}

/** La salida de `--prueba`, con la ruta del catálogo sustituida para que no dependa de dónde esté el repositorio. */
export function salidaPrueba(servidor, catalogo) {
  const r = spawnSync(process.execPath, [servidor, '--acepto-aviso=1', '--catalogo', catalogo, '--prueba'], { encoding: 'utf8' });
  // Desde la 0.6.0, --prueba empieza por el resumen del aviso legal: se quita para comparar lo de siempre.
  const marca = 'Aviso legal aceptado con --acepto-aviso=1.\n\n';
  const salida = r.stdout.includes(marca) ? r.stdout.slice(r.stdout.indexOf(marca) + marca.length) : r.stdout;
  return salida.split(catalogo).join('<catalogo>');
}
