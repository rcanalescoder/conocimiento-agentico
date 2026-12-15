// Generador del catálogo: lee catalog/ y equipo/, valida, compone las dos capas y escribe dist/general/ y dist/equipo/.
// Uso: node build/construir.mjs
// Si la validación da algún error no se escribe nada. Variable opcional CATALOGO_GENERADO=AAAA-MM-DD fija la fecha de generación.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generar } from './nucleo.mjs';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const r = generar(RAIZ, { generado: process.env.CATALOGO_GENERADO });

for (const a of r.avisos) console.warn('aviso ' + a);
if (r.errores.length) {
  console.error(`\n${r.errores.length} errores; no se ha generado nada:`);
  for (const e of r.errores.slice(0, 60)) console.error('  ' + e);
  if (r.errores.length > 60) console.error(`  … y ${r.errores.length - 60} más`);
  process.exit(1);
}

for (const [capa, { indice, ficheros }] of Object.entries(r.salidas)) {
  const dir = path.join(RAIZ, 'dist', capa);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const [nombre, datos] of Object.entries(ficheros)) fs.writeFileSync(path.join(dir, nombre), datos);
  const c = indice.cifras;
  console.log(`dist/${capa}: ${c.dimensiones} dimensiones · ${c.capacidades} capacidades (con pieza ${c.conPieza}, con propuesta ${c.conPiezaPropuesta}, sin pieza ${c.sinPieza}) · ` +
    `${c.peticiones} peticiones · ${c.skills} skills · ${c.hooks} hooks · ${c.adr} ADR · arranque ${c.enElArranque} · propias ${c.propias} · ${indice.huella.slice(0, 19)}…`);
}
for (const capa of r.sinSellar || []) {
  console.log(`dist/${capa}: edición ${r.salidas[capa].indice.version} sin sellar. Antes de publicarla: node admin/propuestas.mjs sella`);
}
