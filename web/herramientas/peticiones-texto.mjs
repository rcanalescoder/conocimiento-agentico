// El texto completo de las dos peticiones de arranque, sacado de los mismos ficheros que usa la página
// (web/edificio/peticion-inicial.js y peticion-existente.js). Lo usan el generador de sus piezas del catálogo y los comprobadores,
// para que la web, el paquete y el servidor entreguen la misma petición.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const AQUI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'edificio');

export function peticiones(dir = AQUI) {
  const window = {};
  for (const f of ['peticion-inicial.js', 'peticion-existente.js']) vm.runInNewContext(readFileSync(path.join(dir, f), 'utf8'), { window });
  const V = window.PETICION_INICIAL, E = window.PETICION_EXISTENTE;
  const texto = (p) => p.segs.map((s) => s[1]).join('');
  const plano = (lista) => (lista || []).map((x) => (Array.isArray(x) ? x[0] : x)).join('');
  // La de una aplicación que ya existe: lo propio de cada párrafo y, donde lo indica, el párrafo común de la inicial.
  const existe = (en) => E.map((p) => {
    const base = p.comun === undefined ? null : (en ? V.partesEn : V.partes)[p.comun];
    return {
      titulo: (en ? p.tituloEn : p.titulo) || base.titulo,
      texto: plano(en ? p.antesEn : p.antes) + (base ? texto(base) : '') + plano(en ? p.en : p.es),
      piezas: [...new Set([...(p.piezas || []), ...((base && base.piezas) || [])])]
    };
  });
  const inicial = (en) => (en ? V.partesEn : V.partes).map((p) => ({ titulo: p.titulo, texto: texto(p), piezas: p.piezas || [] }));
  const une = (partes) => partes.map((p) => p.texto).join('\n\n');
  const pasos = (es, en) => es.map((p, i) => ({ titulo: { es: p.titulo, en: en[i].titulo }, piezas: p.piezas })).filter((p) => p.piezas.length);
  const ie = inicial(false), ien = inicial(true), ee = existe(false), een = existe(true);
  return {
    inicial: { es: une(ie), en: une(ien), pasos: pasos(ie, ien) },
    existente: { es: une(ee), en: une(een), pasos: pasos(ee, een) }
  };
}
