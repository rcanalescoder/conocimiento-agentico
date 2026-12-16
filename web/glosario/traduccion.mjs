// Piezas comunes de la traducción de las fichas: qué textos se traducen, cómo se devuelven a su sitio y la huella.
import { createHash } from 'node:crypto';
const LISTAS = ['parrafos', 'despues', 'columnas'];
export const textosDe = f => {
  const o = { definicion: f.definicion };
  if (f.subtitulo) o.subtitulo = f.subtitulo;
  f.bloques.forEach((b, i) => {
    if (b.titulo) o[`b${i}.titulo`] = b.titulo;
    if (b.codigo) o[`b${i}.codigo`] = b.codigo;
    for (const k of LISTAS) (b[k] || []).forEach((t, j) => { if (t) o[`b${i}.${k}.${j}`] = t; });
    (b.filas || []).forEach((r, j) => r.forEach((t, c) => { if (t) o[`b${i}.filas.${j}.${c}`] = t; }));
  });
  f.recomendaciones.forEach((r, i) => { for (const k of ['titulo', 'texto', 'aparte']) if (r[k]) o[`r${i}.${k}`] = r[k]; });
  return o;
};
export const aplica = (f, t) => {
  const en = structuredClone(f);
  for (const [clave, texto] of Object.entries(t)) {
    const camino = clave.replace(/^b(\d+)\./, 'bloques.$1.').replace(/^r(\d+)\./, 'recomendaciones.$1.').split('.');
    const ultimo = camino.pop(); camino.reduce((x, k) => x[k], en)[ultimo] = texto;
  }
  return en;
};
export const huella = f => createHash('sha256').update(JSON.stringify([textosDe(f), f.fuentes, f.libro, f.relacionadas, f.recomendaciones.map(r => r.pieza || '')])).digest('hex').slice(0, 16);
const MES = { enero: 'January', febrero: 'February', marzo: 'March', abril: 'April', mayo: 'May', junio: 'June', julio: 'July', agosto: 'August', septiembre: 'September', octubre: 'October', noviembre: 'November', diciembre: 'December' };
const FRASES = [
  [/Parlamento Europeo y Consejo de la Unión Europea/g, 'European Parliament and Council of the European Union'],
  [/Reglamento \(UE\) 2024\/1689, de 13 de junio de 2024 \(Reglamento de Inteligencia Artificial\)/g, 'Regulation (EU) 2024/1689 of 13 June 2024 (Artificial Intelligence Act)'],
  [/Diario Oficial de la Unión Europea/g, 'Official Journal of the European Union'],
  [/Trabajo de posición/g, 'Position paper'], [/Publicación en X/g, 'Post on X'], [/\[Publicación\]/g, '[Post]'], [/Discusión/g, 'Discussion'], [/Versión publicada/g, 'Release'],
  [/Repositorio de código/g, 'Code repository'], [/\[Vídeo\]/g, '[Video]'], [/documentación evolutiva; versión 1\.2 indicada en la consulta/g, 'living documentation; version 1.2 when consulted'],
  [/(\d)\.ª ed\./g, (m, n) => `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] || 'th'} ed.`], [/\[Taller,/g, '[Workshop,'], [/«([^»]*)»/g, '“$1”'],
  [/[Dd]ocumentación de /g, 'Documentation for '], [/versión/g, 'version'], [/s\. f\./g, 'n.d.'], [/ y otros\b/g, ' et al.'],
  [/(?:Consultado|Consulta|consultado|Recuperado) (?:el )?/g, 'Accessed '],
];
export const fuenteEn = x => {
  // El título de la obra (en cursiva) se deja como está, salvo el Reglamento, que tiene título oficial en inglés
  let t = x.texto; for (const [a, b] of FRASES) t = t.replace(a, b);
  t = t.replace(/(^|[.)\]*] )En (?=[*\p{Lu}\d])/gu, '$1In ');
  t = t.replace(/(\d{1,2}) de (\p{L}+)(?: de (\d{4}))?/gu, (m, d, mes, a) => MES[mes] ? `${d} ${MES[mes]}${a ? ' ' + a : ''}` : m);
  const corte = t.search(/\(\d{4}|\(n\.d\./); if (corte > 0) t = t.slice(0, corte).replace(/ y /g, ' and ').replace(/ et al\. $/, ' et al. ') + t.slice(corte);
  const e = { ...x, texto: t }; if (e.etiqueta) for (const [a, b] of FRASES) e.etiqueta = e.etiqueta.replace(a, b); return e;
};
export const libroEn = s => {
  let t = s.replace(/\(los elementos se describen en el capítulo (\d+)\)/g, '(the elements are described in chapter $1)').replace(/\(términos iniciales\)/g, '(opening terms)');
  for (const [a, b] of [['Apéndice de requisitos', 'Requirements appendix'], ['Capítulos', 'Chapters'], ['capítulos', 'chapters'], ['Capítulo', 'Chapter'], ['capítulo', 'chapter'], ['Apéndices', 'Appendices'], ['apéndices', 'appendices'], ['Apéndice', 'Appendix'], ['apéndice', 'appendix'], ['Páginas', 'Pages'], ['páginas', 'pages'], ['Página', 'Page'], ['página', 'page'], ['glosario', 'glossary'], [' y ', ' and ']]) t = t.replaceAll(a, b);
  return t.replace(/ a (?=\d)/g, ' to ').replace(/\.$/, '') + ' (Spanish edition).';
};
