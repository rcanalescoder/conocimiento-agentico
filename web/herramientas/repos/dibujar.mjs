// Dibuja los dos diagramas de la sección «Los dos repositorios» de la portada del sistema, en castellano y en inglés,
// en versión ancha (columna de lectura) y estrecha (móvil, 620 px o menos):
//
//   node web/herramientas/repos/dibujar.mjs            → web/sistema/recursos/repos-<dibujo>-<formato>-<es|en>.webp
//   node web/herramientas/repos/dibujar.mjs --html     → además deja los HTML en web/herramientas/repos/salida/
//
// Cada dibujo es una página HTML con SVG que pinta Chrome sin cabeza al doble de resolución. La misma página se carga
// antes con --dump-dom y se mide: la letra Manrope tiene que estar cargada, ningún texto puede desbordar su caja, salir
// del lienzo ni pisar otro texto o un bloque del dibujo. Si algo falla, no se escribe ninguna imagen.
// Paleta y letra: las del vídeo «Gobierno corporativo…» (docs/videos/esquema-director/animado/src/estilo.ts).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../../..');
const RECURSOS = path.join(RAIZ, 'web/sistema/recursos');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const GUARDA_HTML = process.argv.includes('--html');

const b64 = f => fs.readFileSync(f).toString('base64');
const FUENTES = [[500, 'manrope-1.ttf'], [600, 'manrope-2.ttf'], [700, 'manrope-3.ttf'], [800, 'manrope-4.ttf']]
  .map(([p, f]) => `@font-face{font-family:Manrope;font-weight:${p};src:url(data:font/ttf;base64,${b64(path.join(RAIZ, 'web/edificio/recursos/fonts', f))}) format('truetype')}`).join('');
const EDIFICIO = `data:image/webp;base64,${b64(path.join(RECURSOS, 'portada-edificio-es.webp'))}`;

const C = {
  tinta: '#142b4b', azul: '#245bc1', apagado: '#59697f', linea: '#dce4ef', palido: '#eff4fb',
  cambio: '#C5783E', cambioP: '#F9EDE1', autoridad: '#80619D', autoridadP: '#F0EAF5',
  evidencia: '#4A825B', evidenciaP: '#E5F1E9', azulP: '#E6EEFB', tintaP: '#EEF1F5',
};

// ---------- textos ----------
const TX = {
  es: {
    repoA: 'rcanalescoder / conocimiento-agentico', chipA: 'El sistema',
    subA: 'Lo que necesitas para montar y mantener un catálogo',
    filas: {
      'admin/propuestas/': 'el buzón: lo que espera aprobación',
      'ediciones/': 'las versiones selladas, que ya no cambian',
      'catalog/': 'el catálogo del libro',
      'equipo/': 'el catálogo de tu equipo',
      'build/': 'el generador, que lo comprueba todo',
      'dist/': 'lo generado, listo para publicar',
      'mcp/': 'el servidor MCP para tu agente',
      'web/': 'estas páginas y el edificio 3D',
    },
    agente: 'Tu agente', agenteTxt: 'Consulta el catálogo por MCP. Si le das un buzón, también propone mejoras.',
    web: 'La web', webTxt: 'El edificio 3D, las descargas y estas páginas', webPie: 'Se monta con',
    rail: 'Al buzón llegan las mejoras que propone tu agente. Las que hay ahora salieron de las etapas del ejemplo.',
    railMovil: 'Al buzón llegan las mejoras que propone tu agente. Las que hay ahora salieron de las etapas del ejemplo.',
    repoB: 'rcanalescoder / tickets-por-etapas', chipB: 'El ejemplo',
    subB: 'Una aplicación de tickets de gastos que crece por etapas, con todos sus registros',
    etapas: [['0 · 1', 'Una persona'], ['2', 'Sus compañeros'], ['3', 'La empresa'], ['4', 'Por hacer'], ['5', 'Dos programadores']],
    registros: 'En cada etapa: lo que se pidió, lo que respondió el agente, cómo se midió y la aplicación tal como quedó',
    kicker: 'Paso a paso', titular: 'De clonar a tener el catálogo de tu empresa',
    pasos: [
      ['Clónalo', 'Copia el repositorio entero en tu ordenador', ['git clone']],
      ['Pruébalo con el ejemplo', 'Pasa las pruebas con el catálogo de ejemplo', ['node --test']],
      ['Conecta tu agente', 'Que lea tu copia del catálogo por MCP', ['claude mcp add']],
      ['Propón y aprueba', 'Una mejora llega al buzón y una persona decide', ['propose', 'propuestas.mjs']],
      ['Hazlo tuyo', 'Quita lo del ejemplo y di quién aprueba', ['equipo/base.json']],
    ],
    meta: 'El catálogo de tu empresa', metaTxt: 'Cada versión, sellada y con su huella', metaChip: 'ediciones/',
    nota: 'Solo necesitas git y Node 20 o posterior. Sin npm install, sin cuentas y sin base de datos.',
  },
  en: {
    repoA: 'rcanalescoder / conocimiento-agentico', chipA: 'The system',
    subA: 'Everything you need to set up and run a catalogue',
    filas: {
      'admin/propuestas/': 'the mailbox: what awaits approval',
      'ediciones/': 'sealed editions, which never change',
      'catalog/': 'the book catalogue',
      'equipo/': 'your team’s catalogue',
      'build/': 'the generator, which checks everything',
      'dist/': 'the output, ready to publish',
      'mcp/': 'the MCP server for your agent',
      'web/': 'these pages and the 3D building',
    },
    agente: 'Your agent', agenteTxt: 'Reads the catalogue over MCP. Give it a mailbox and it can also propose improvements.',
    web: 'The website', webTxt: 'The 3D building, the downloads and these pages', webPie: 'Built with',
    rail: 'Improvements your agent proposes arrive in the mailbox. The ones there now came out of the example’s stages.',
    railMovil: 'Improvements your agent proposes arrive in the mailbox. The ones there now came out of the example’s stages.',
    repoB: 'rcanalescoder / tickets-por-etapas', chipB: 'The example',
    subB: 'An expense-receipts app that grows stage by stage, with all its records',
    etapas: [['0 · 1', 'One person'], ['2', 'Their colleagues'], ['3', 'The company'], ['4', 'Still to do'], ['5', 'Two developers']],
    registros: 'In each stage: what was asked, what the agent replied, how it was measured and the app as it ended up',
    kicker: 'Step by step', titular: 'From cloning to your company’s own catalogue',
    pasos: [
      ['Clone it', 'Copy the whole repository to your computer', ['git clone']],
      ['Try it with the example', 'Run the tests on the example catalogue', ['node --test']],
      ['Connect your agent', 'Let it read your copy of the catalogue over MCP', ['claude mcp add']],
      ['Propose and approve', 'An improvement reaches the mailbox and a person decides', ['propose', 'propuestas.mjs']],
      ['Make it yours', 'Remove the example content and name your approvers', ['equipo/base.json']],
    ],
    meta: 'Your company’s catalogue', metaTxt: 'Every version sealed, with its checksum', metaChip: 'ediciones/',
    nota: 'All you need is git and Node 20 or later. No npm install, no accounts, no database.',
  },
};
// El orden de las filas va por función: lo que se aprueba, el contenido, el motor y lo que se usa.
const FILAS = [
  ['admin/propuestas/', C.cambio, C.cambioP, 'buzon'],
  ['ediciones/', C.autoridad, C.autoridadP, 'sello'],
  ['catalog/', C.azul, C.azulP, 'libro'],
  ['equipo/', C.evidencia, C.evidenciaP, 'carpeta'],
  ['build/', C.tinta, C.tintaP, 'engranaje'],
  ['dist/', C.tinta, C.tintaP, 'caja'],
  ['mcp/', C.azul, C.azulP, 'enchufe'],
  ['web/', C.azul, C.azulP, 'navegador'],
];

// ---------- iconos (trazo, caja 24) ----------
const ICONO = {
  repo: 'M5 4.5A2.5 2.5 0 0 1 7.5 2H20v15H7.5A2.5 2.5 0 0 0 5 19.5zM5 19.5A2.5 2.5 0 0 0 7.5 22H20v-5M9 6h7',
  carpeta: 'M3 7.5A1.5 1.5 0 0 1 4.5 6h4.2l2 2h8.8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z',
  buzon: 'M3 13.5h5l1.6 2.5h4.8l1.6-2.5h5M5.5 5h13l2.5 8.5V19H3v-5.5z',
  sello: 'M7 10V7.5a5 5 0 0 1 10 0V10M5 10h14v11H5zM12 14v3',
  libro: 'M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13',
  engranaje: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
  caja: 'M12 2.8l8.5 4.6v9.2L12 21.2l-8.5-4.6V7.4zM3.5 7.4L12 12l8.5-4.6M12 12v9.2',
  enchufe: 'M9 2.5v5M15 2.5v5M6 7.5h12v3a6 6 0 0 1-12 0zM12 16.5v5',
  navegador: 'M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01',
  terminal: 'M3 4.5h18v15H3zM7 9.5l3 2.5-3 2.5M12.5 15h4.5',
};
const ico = (n, color, tam, ancho = 1.9) => `<svg class="ico" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONO[n]}"/></svg>`;

// ---------- piezas comunes ----------
const CSS = `${FUENTES}
*{box-sizing:border-box;margin:0}
html,body{background:#fff}
body{font-family:Manrope,sans-serif;color:${C.tinta};-webkit-font-smoothing:antialiased}
.lienzo{position:relative;overflow:hidden;background:#fff radial-gradient(circle,#e3e9f1 1.2px,transparent 1.3px) 0 0/26px 26px}
.abs{position:absolute}
.caja{position:absolute;background:#fff;border:2px solid ${C.tinta};border-radius:16px;box-shadow:0 18px 40px -22px rgba(20,43,75,.45)}
.mono{font-family:'SF Mono',Menlo,Monaco,monospace}
.t{display:block}
.chip{display:inline-block;border-radius:999px;font-weight:800;padding:3px 13px;line-height:1.3}
.cmd{display:inline-block;font-family:'SF Mono',Menlo,monospace;font-weight:700;background:${C.tinta};color:#fff;border-radius:8px;padding:4px 10px;line-height:1.3;white-space:nowrap}
.toca{display:inline-block;font-family:'SF Mono',Menlo,monospace;font-weight:700;background:#fff;color:${C.tinta};border:1.5px solid ${C.tinta};border-radius:8px;padding:3px 9px;line-height:1.3;white-space:nowrap}
.ico{display:block;flex:none}
svg.capa{position:absolute;left:0;top:0;overflow:visible}
#medida{position:absolute;left:-9999px;top:0}
`;
// Medición: se ejecuta en la propia página y deja el resultado en #medida (lo lee --dump-dom).
const MIDE = `<script>
addEventListener('load', async () => {
  await document.fonts.ready;
  const e = [];
  for (const p of [500, 700, 800]) if (!document.fonts.check(p + ' 20px Manrope')) e.push('Manrope ' + p + ' sin cargar');
  const L = document.querySelector('.lienzo').getBoundingClientRect();
  const fuera = (r, c) => r.left < c.left - .5 || r.right > c.right + .5 || r.top < c.top - .5 || r.bottom > c.bottom + .5;
  const cajasTexto = [];
  for (const el of document.querySelectorAll('.t')) {
    const n = (el.textContent || '').trim().slice(0, 50);
    if (el.scrollWidth > el.clientWidth + 1) e.push('desborda a lo ancho: ' + n);
    const rg = document.createRange(); rg.selectNodeContents(el);
    const rs = [...rg.getClientRects()].filter(r => r.width > 0 && r.height > 0);
    for (const r of rs) {
      if (fuera(r, L)) e.push('fuera del lienzo: ' + n);
      const caja = el.closest('.caja, [data-dentro]');
      if (caja && fuera(r, caja.getBoundingClientRect())) e.push('se sale de su caja: ' + n);
      cajasTexto.push({ el, n, r });
    }
  }
  const cruza = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  for (let i = 0; i < cajasTexto.length; i++) for (let j = i + 1; j < cajasTexto.length; j++) {
    const A = cajasTexto[i], B = cajasTexto[j];
    if (A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
    if (cruza(A.r, B.r)) e.push('se pisan: «' + A.n + '» y «' + B.n + '»');
  }
  for (const o of document.querySelectorAll('.obst')) {
    const R = o.getBoundingClientRect();
    for (const T of cajasTexto) if (!o.contains(T.el) && cruza(R, T.r)) e.push('texto sobre el dibujo: ' + T.n);
  }
  document.getElementById('medida').textContent = JSON.stringify([...new Set(e)]);
});
</script>`;
const pagina = (W, H, cuerpo, lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${CSS}</style></head>
<body><div class="lienzo" style="width:${W}px;height:${H}px">${cuerpo}</div><pre id="medida">pendiente</pre>${MIDE}</body></html>`;

const flecha = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;
const DEFS = `<defs>${flecha('pA', C.azul)}${flecha('pN', C.cambio)}${flecha('pT', C.tinta)}</defs>`;

// Cabecera de un repositorio, como en GitHub: icono, dueño / nombre y la etiqueta de qué es.
function cabeceraRepo(nombre, chip, color, colorP, sub, tam) {
  const [duenio, repo] = nombre.split(' / ');
  return `<div style="display:flex;align-items:center;gap:${tam * .45}px">
${ico('repo', C.tinta, tam * 1.25)}
<span class="t" style="font-size:${tam}px;font-weight:600;color:${C.apagado};white-space:nowrap">${duenio} / <b style="color:${C.tinta};font-weight:800">${repo}</b></span>
</div>
<div style="display:flex;align-items:baseline;gap:${tam * .5}px;margin-top:${tam * .45}px">
<span class="t chip" style="flex:none;font-size:${tam * .74}px;background:${colorP};color:${color};border:1.5px solid ${color}">${chip}</span>
<span class="t" style="font-size:${tam * .88}px;color:${C.apagado};font-weight:600;line-height:1.3">${sub}</span>
</div>`;
}
// Una fila del árbol de carpetas.
function fila([nombre, color, colorP, icono], txt, { y, x, w, h, tam, apilada }) {
  const nom = `<span class="t mono" style="font-size:${tam}px;font-weight:700;color:${color};white-space:nowrap${apilada ? '' : ';width:' + tam * 11.2 + 'px;flex:none'}">${nombre}</span>`;
  const lab = `<span class="t" style="font-size:${tam * (apilada ? .95 : 1)}px;font-weight:600;color:${C.tinta};line-height:1.25">${txt}</span>`;
  return `<div class="abs" data-dentro style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;gap:${tam * .6}px;padding:0 ${tam * .6}px;border-radius:10px;background:${colorP}">
<span style="width:${tam * 1.7}px;height:${tam * 1.7}px;border-radius:9px;background:#fff;display:grid;place-items:center;flex:none;border:1.5px solid ${color}">${ico(icono, color, tam * 1.1)}</span>
${apilada ? `<span style="display:flex;flex-direction:column;gap:1px;min-width:0">${nom}${lab}</span>` : nom + lab}
</div>`;
}
function tarjetaAgente(t, { x, y, w, h, tam }) {
  return `<div class="caja" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:${tam * .8}px;display:flex;flex-direction:column;gap:${tam * .55}px">
<div style="display:flex;align-items:center;gap:${tam * .5}px;flex-wrap:wrap">${ico('terminal', C.azul, tam * 1.5)}<span class="t" style="font-size:${tam * 1.2}px;font-weight:800">${t.agente}</span><span class="t" style="font-size:${tam * .85}px;color:${C.apagado};font-weight:600;white-space:nowrap">Claude Code, Codex…</span></div>
<div style="background:#13243f;border-radius:10px;padding:${tam * .55}px ${tam * .7}px;display:flex;flex-direction:column;gap:${tam * .25}px">
<span class="t mono" style="font-size:${tam * .85}px;color:#9fc0f5;white-space:nowrap">search · get · download</span>
<span class="t mono" style="font-size:${tam * .85}px;color:#9fc0f5;white-space:nowrap">novedades · <b style="color:#f3c497">propose</b></span>
</div>
<p class="t" style="font-size:${tam * .95}px;font-weight:600;color:${C.tinta};line-height:1.3">${t.agenteTxt}</p>
</div>`;
}
function tarjetaWeb(t, { x, y, w, h, tam, foto }) {
  return `<div class="caja" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;display:flex;flex-direction:column">
<div style="display:flex;align-items:center;gap:7px;padding:${tam * .5}px ${tam * .7}px;border-bottom:1.5px solid ${C.linea};background:${C.palido}">
<span style="width:10px;height:10px;border-radius:50%;background:#c9d3e0"></span><span style="width:10px;height:10px;border-radius:50%;background:#c9d3e0"></span><span style="width:10px;height:10px;border-radius:50%;background:#c9d3e0"></span>
<span class="t mono" style="font-size:${tam * .78}px;color:${C.apagado};margin-left:8px;white-space:nowrap">hardment.com</span>
</div>
<div style="flex:1;display:flex;gap:${tam * .7}px;padding:${tam * .7}px ${tam * .7}px 0;min-height:0">
<div style="width:${foto}px;flex:none;border-radius:8px;background:#f3f6fa url(${EDIFICIO}) center 4%/118% auto no-repeat;border:1px solid ${C.linea}"></div>
<div style="display:flex;flex-direction:column;gap:${tam * .4}px;min-width:0">
<span class="t" style="font-size:${tam * 1.2}px;font-weight:800">${t.web}</span>
<span class="t" style="font-size:${tam * .95}px;font-weight:600;line-height:1.3">${t.webTxt}</span>
</div></div>
<div style="padding:${tam * .6}px ${tam * .7}px ${tam * .7}px;display:flex;flex-direction:column;gap:${tam * .3}px">
<span class="t" style="font-size:${Math.max(tam * .8, 17)}px;font-weight:600;color:${C.apagado}">${t.webPie}</span>
<span class="t"><span class="cmd" style="font-size:${Math.max(tam * .74, 15)}px">node web/publicar.mjs</span></span>
</div></div>`;
}
// Etapa del ejemplo: número arriba y nombre debajo (columna) o al lado (fila).
function etapa([num, txt], { x, y, w, h, tam, fantasma, columna }) {
  const col = fantasma ? '#8794a6' : C.tinta;
  return `<div class="abs" data-dentro style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:12px;display:flex;${columna ? `flex-direction:column;justify-content:flex-start;text-align:center;padding-top:${tam * .8}px` : ''};align-items:center;gap:${tam * .45}px;padding-left:${tam * .55}px;padding-right:${tam * .55}px;${fantasma ? `border:2px dashed #b9c4d3;background:#fff` : `background:${C.palido};border:1.5px solid ${C.linea}`}">
<span class="t" style="flex:none;min-width:${tam * 1.9}px;height:${tam * 1.9}px;padding:0 ${tam * .4}px;border-radius:999px;display:grid;place-items:center;font-size:${tam * .85}px;font-weight:800;white-space:nowrap;${fantasma ? `border:2px dashed #b9c4d3;color:${col}` : `background:${C.tinta};color:#fff`}">${num}</span>
<span class="t" style="font-size:${tam}px;font-weight:800;color:${col};line-height:1.2">${txt}</span>
</div>`;
}
const pildora = (x, y, txt, col, tam, mono) => `<span class="t abs${mono ? ' mono' : ''}" style="left:${x}px;top:${y}px;font-size:${tam}px;font-weight:800;color:${col};background:#fff;border:1.5px solid ${col};border-radius:999px;padding:1px ${tam * .55}px;white-space:nowrap">${txt}</span>`;

// ================= Dibujo 1: qué hay en cada repositorio =================
// Ancho: 960 de lienzo, que en la columna de lectura (46rem, 736 px) se ve a 0,77: 18 de letra son 14 px.
function mapaAncho(t) {
  const W = 960;
  const A = { x: 24, y: 24, w: 500 }, RH = 60, F0 = A.y + 128;
  const filas = FILAS.map((f, i) => fila(f, t.filas[f[0]], { x: A.x + 14, y: F0 + i * RH, w: A.w - 28, h: RH - 8, tam: 17.5 })).join('');
  const yF = i => F0 + i * RH + (RH - 8) / 2;
  A.h = F0 + FILAS.length * RH + 6 - A.y;
  const AG = { x: 624, y: 88, w: 312, h: 250 }, WE = { x: 624, y: 384, w: 312, h: 300 };
  const B = { x: 24, y: A.y + A.h + 96, w: 912, h: 276 };
  const H = B.y + B.h + 24;
  const xM = 576;
  const lineas = `<svg class="capa" width="${W}" height="${H}">${DEFS}
<path d="M${AG.x} ${yF(0)}H${A.x + A.w + 2}" stroke="${C.cambio}" stroke-width="3" stroke-dasharray="9 6" fill="none" marker-end="url(#pN)"/>
<path d="M${A.x + A.w} ${yF(6)}H${xM}V${AG.y + AG.h - 36}H${AG.x - 2}" stroke="${C.azul}" stroke-width="3" fill="none" marker-end="url(#pA)"/>
<path d="M${A.x + A.w} ${yF(7)}H${WE.x - 2}" stroke="${C.azul}" stroke-width="3" fill="none" marker-end="url(#pA)"/>
<path d="M${B.x} ${B.y + 46}H11V${yF(0)}H${A.x - 2}" stroke="${C.cambio}" stroke-width="3" stroke-dasharray="9 6" fill="none" marker-end="url(#pN)"/>
</svg>`;
  const cuerpo = `${lineas}
<div class="caja" style="left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;padding:20px 20px">${cabeceraRepo(t.repoA, t.chipA, C.azul, C.azulP, t.subA, 20)}</div>
${filas}
${pildora(A.x + A.w + 7, yF(0) - 36, 'propose', C.cambio, 16, true)}
${pildora(xM - 27, (yF(6) + AG.y + AG.h - 36) / 2 - 14, 'MCP', C.azul, 15)}
${tarjetaAgente(t, { ...AG, tam: 19 })}
${tarjetaWeb(t, { ...WE, tam: 19, foto: 104 })}
<p class="t abs" style="left:28px;top:${A.y + A.h + 20}px;width:560px;font-size:18px;font-weight:700;color:${C.cambio};line-height:1.3">${t.rail}</p>
<div class="caja" style="left:${B.x}px;top:${B.y}px;width:${B.w}px;height:${B.h}px;padding:18px 20px">
${cabeceraRepo(t.repoB, t.chipB, C.evidencia, C.evidenciaP, t.subB, 20)}
</div>
${t.etapas.map((e, i) => etapa(e, { x: B.x + 20 + i * 176, y: B.y + 100, w: 168, h: 114, tam: 17.5, fantasma: i === 3, columna: true })).join('')}
<p class="t abs" style="left:${B.x + 22}px;top:${B.y + 226}px;width:${B.w - 44}px;font-size:17px;font-weight:600;color:${C.apagado};line-height:1.35">${t.registros}</p>`;
  return { W, H, cuerpo };
}
// Estrecho: 600 de lienzo, que en un móvil de 390 px (350 de columna) se ve a 0,58: 22 de letra son casi 13 px.
function mapaEstrecho(t) {
  const W = 600;
  const A = { x: 26, y: 22, w: 556 }, RH = 82, F0 = A.y + 132;
  const filas = FILAS.map((f, i) => fila(f, t.filas[f[0]], { x: A.x + 12, y: F0 + i * RH, w: A.w - 24, h: RH - 8, tam: 22, apilada: true })).join('');
  const yF = i => F0 + i * RH + (RH - 8) / 2;
  A.h = F0 + FILAS.length * RH + 4 - A.y;
  const yT = A.y + A.h + 66;
  // Las tarjetas dejan sitio a la derecha para el carril de web/, que va directo de su fila a la web: así no
  // parece que la web salga del agente.
  const xR = 588, AG = { x: 26, y: yT, w: 532, h: 250 }, WE = { x: 26, y: yT + 250 + 70, w: 532, h: 330 };
  const yR = WE.y + WE.h + 30;
  const B = { x: 26, y: yR + 120, w: 556 };
  B.h = 144 + 3 * 86 + 128;
  const H = B.y + B.h + 24;
  const lineas = `<svg class="capa" width="${W}" height="${H}">${DEFS}
<path d="M${AG.x + AG.w / 2} ${A.y + A.h}V${AG.y - 3}" stroke="${C.azul}" stroke-width="3.5" fill="none" marker-end="url(#pA)"/>
<path d="M${A.x + A.w - 12} ${yF(7)}H${xR}V${WE.y + 46}H${WE.x + WE.w + 3}" stroke="${C.azul}" stroke-width="3.5" fill="none" marker-end="url(#pA)"/>
<path d="M${B.x} ${B.y + 56}H10V${yF(0)}H${A.x - 2}" stroke="${C.cambio}" stroke-width="3.5" stroke-dasharray="10 7" fill="none" marker-end="url(#pN)"/>
<path d="M${AG.x} ${AG.y + 44}H10" stroke="${C.cambio}" stroke-width="3.5" stroke-dasharray="10 7" fill="none"/>
</svg>`;
  const mitad = (B.w - 50) / 2;
  const cuerpo = `${lineas}
<div class="caja" style="left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;padding:20px 20px">${cabeceraRepo(t.repoA, t.chipA, C.azul, C.azulP, t.subA, 22)}</div>
${filas}
${pildora(AG.x + AG.w / 2 + 14, A.y + A.h + 16, 'mcp/ → MCP', C.azul, 20, true)}
${pildora(22, A.y + A.h + 16, 'propose', C.cambio, 20, true)}
${tarjetaAgente(t, { ...AG, tam: 23 })}
${pildora(xR - 290, AG.y + AG.h + 18, 'web/ → hardment.com', C.azul, 20, true)}
${tarjetaWeb(t, { ...WE, tam: 23, foto: 150 })}
<p class="t abs" style="left:30px;top:${yR}px;width:552px;font-size:22px;font-weight:700;color:${C.cambio};line-height:1.3">${t.railMovil}</p>
<div class="caja" style="left:${B.x}px;top:${B.y}px;width:${B.w}px;height:${B.h}px;padding:20px 20px">
${cabeceraRepo(t.repoB, t.chipB, C.evidencia, C.evidenciaP, t.subB, 22)}
</div>
${t.etapas.map((e, i) => etapa(e, { x: B.x + 18 + (i % 2) * (mitad + 14), y: B.y + 144 + Math.floor(i / 2) * 86, w: mitad, h: 76, tam: 21, fantasma: i === 3 })).join('')}
<p class="t abs" style="left:${B.x + 22}px;top:${B.y + 144 + 3 * 86 + 4}px;width:${B.w - 44}px;font-size:21px;font-weight:600;color:${C.apagado};line-height:1.35">${t.registros}</p>`;
  return { W, H, cuerpo };
}

// ================= Dibujo 2: de clonar a tener el catálogo de tu empresa =================
const COL_PASO = [[C.azul, '#5d87d6', '#1a468f'], [C.azul, '#5d87d6', '#1a468f'], [C.evidencia, '#79a587', '#376747'], [C.cambio, '#dba378', '#a05e2c'], [C.autoridad, '#a48cbb', '#634a7c']];
// Bloque isométrico: rombo arriba (vértices izquierdo y derecho a la altura y) y dos caras de alto h. El número va
// pintado derecho en la cara izquierda.
function bloque(cx, y, w, h, [base, claro, oscuro], num, cls = '') {
  const q = w / 4, m = w / 2;
  return `<g class="${cls}">
<polygon points="${cx - m},${y} ${cx},${y + q} ${cx},${y + q + h} ${cx - m},${y + h}" fill="${base}"/>
<polygon points="${cx},${y + q} ${cx + m},${y} ${cx + m},${y + h} ${cx},${y + q + h}" fill="${oscuro}"/>
<polygon points="${cx - m},${y} ${cx},${y - q} ${cx + m},${y} ${cx},${y + q}" fill="${claro}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
<text x="${cx - m / 2}" y="${y + q / 2 + h / 2}" text-anchor="middle" dominant-baseline="central" font-family="Manrope" font-weight="800" font-size="${Math.min(w * .36, h * .78)}" fill="#fff">${num}</text>
</g>`;
}
function etiquetaPaso([titulo, txt, cmds], { x, y, w, tam, abajo, chip, chipLargo }) {
  return `<div class="abs" style="left:${x}px;${abajo ? 'top' : 'bottom'}:${y}px;width:${w}px;display:flex;flex-direction:column;gap:${tam * .32}px">
<span class="t" style="font-size:${tam * 1.2}px;font-weight:800;line-height:1.12">${titulo}</span>
<span class="t" style="font-size:${tam}px;font-weight:600;color:${C.apagado};line-height:1.3">${txt}</span>
<span class="t" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:${tam * .15}px">${cmds.map(c => `<span class="toca" style="font-size:${c.length > 14 && chipLargo ? chipLargo : chip}px${c.length > 14 && chipLargo ? ';padding:3px 6px' : ''}">${c}</span>`).join('')}</span>
</div>`;
}
const EDIF_PROP = 1210 / 758;
function caminoAncho(t) {
  const W = 960, H = 820, Y0 = H - 26, w = 128, dx = 152, x0 = 100;
  const alto = i => 46 + 30 * i;
  const yTop = i => Y0 - (dx / 2) * i - w / 4 - alto(i);
  let s = `<polygon points="${x0 - w / 2},${Y0 - w / 4} ${x0 + 4 * dx + w / 2},${Y0 - 4 * dx / 2 - w / 4} ${x0 + 4 * dx + w / 2 + 70},${Y0 - 4 * dx / 2 + 12} ${x0 + 20},${Y0 + 12}" fill="#e6ecf4" opacity=".8"/>`;
  for (let i = 0; i < 5; i++) s += bloque(x0 + dx * i, yTop(i), w, alto(i), COL_PASO[i], i + 1, 'obst');
  const etiquetas = t.pasos.map((p, i) => etiquetaPaso(p, { x: x0 + dx * i - 74, y: H - (yTop(i) - w / 4 - 14), w: 148, tam: 17.5, chip: 15, chipLargo: 13.5 })).join('');
  // El edificio de verdad (la captura del catálogo) al final de la escalera, con su ficha debajo.
  const EW = 156, EH = EW * EDIF_PROP, ex = W - EW - 18, ey = Y0 - 5 * dx / 2 - EH + 6;
  const cuerpo = `<svg class="capa" width="${W}" height="${H}">${DEFS}${s}</svg>
<div class="abs obst" style="left:${ex}px;top:${ey}px;width:${EW}px;height:${EH}px;border-radius:14px;border:1.5px solid ${C.linea};background:#f3f6fa url(${EDIFICIO}) center/cover no-repeat;box-shadow:0 18px 34px -18px rgba(20,43,75,.45)"></div>
<div class="abs" style="left:30px;top:30px;width:440px">
<span class="t" style="font-size:15px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:${C.evidencia}">${t.kicker}</span>
<span class="t" style="font-size:34px;font-weight:800;line-height:1.12;margin-top:8px;letter-spacing:-.01em">${t.titular}</span>
</div>
${etiquetas}
<div class="abs" style="left:${ex}px;top:${ey + EH + 12}px;width:${W - ex - 10}px;display:flex;flex-direction:column;gap:6px">
<span class="t" style="font-size:21px;font-weight:800;color:${C.autoridad};line-height:1.15">${t.meta}</span>
<span class="t" style="font-size:17.5px;font-weight:600;color:${C.apagado};line-height:1.3">${t.metaTxt}</span>
<span class="t"><span class="toca" style="font-size:15px;color:${C.autoridad};border-color:${C.autoridad}">${t.metaChip}</span></span>
</div>
<p class="t abs" style="left:30px;top:158px;width:420px;font-size:17.5px;font-weight:700;color:${C.tinta};line-height:1.35;border-left:4px solid ${C.evidencia};padding:4px 0 4px 14px">${t.nota}</p>`;
  return { W, H, cuerpo };
}
function caminoEstrecho(t) {
  const W = 600, w = 116, cx = 84, RH = 228, Y1 = 214;
  const alto = i => 30 + 26 * i;
  let s = '', etiquetas = '';
  const yB = i => Y1 + i * RH + 70 - alto(i) / 2;
  for (let i = 0; i < 5; i++) {
    s += bloque(cx, yB(i), w, alto(i), COL_PASO[i], i + 1, 'obst');
    etiquetas += etiquetaPaso(t.pasos[i], { x: 168, y: Y1 + i * RH - 6, w: 412, tam: 22, abajo: true, chip: 20 });
    if (i < 4) s += `<path d="M${cx} ${yB(i) + w / 4 + alto(i) + 10}V${yB(i + 1) - w / 4 - 12}" stroke="${C.tinta}" stroke-width="3" stroke-dasharray="6 6" fill="none" marker-end="url(#pT)"/>`;
  }
  const EW = 250, EH = EW * EDIF_PROP, yE = Y1 + 4 * RH + 160, xE = W - EW - 40;
  s += `<path d="M${cx} ${yB(4) + w / 4 + alto(4) + 10}V${yE + EH / 2}H${xE - 6}" stroke="${C.autoridad}" stroke-width="3" stroke-dasharray="8 6" fill="none" marker-end="url(#pT)"/>`;
  const H = Math.round(yE + EH + 290);
  const cuerpo = `<svg class="capa" width="${W}" height="${H}">${DEFS}${s}</svg>
<div class="abs" style="left:26px;top:28px;width:548px">
<span class="t" style="font-size:18px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:${C.evidencia}">${t.kicker}</span>
<span class="t" style="font-size:36px;font-weight:800;line-height:1.12;margin-top:8px;letter-spacing:-.01em">${t.titular}</span>
</div>
${etiquetas}
<div class="abs obst" style="left:${xE}px;top:${yE}px;width:${EW}px;height:${EH}px;border-radius:16px;border:1.5px solid ${C.linea};background:#f3f6fa url(${EDIFICIO}) center/cover no-repeat;box-shadow:0 18px 34px -18px rgba(20,43,75,.45)"></div>
<div class="abs" style="left:26px;top:${yE + EH + 20}px;width:548px;display:flex;flex-direction:column;gap:8px">
<span class="t" style="font-size:27px;font-weight:800;color:${C.autoridad};line-height:1.15">${t.meta}</span>
<span class="t" style="font-size:22px;font-weight:600;color:${C.apagado}">${t.metaTxt}</span>
<span class="t"><span class="toca" style="font-size:20px;color:${C.autoridad};border-color:${C.autoridad}">${t.metaChip}</span></span>
</div>
<p class="t abs" style="left:26px;top:${H - 118}px;width:548px;font-size:22px;font-weight:700;line-height:1.35;border-left:4px solid ${C.evidencia};padding:4px 0 4px 14px">${t.nota}</p>`;
  return { W, H, cuerpo };
}

// ---------- pintar y medir ----------
const DIBUJOS = { mapa: { ancho: mapaAncho, estrecho: mapaEstrecho }, camino: { ancho: caminoAncho, estrecho: caminoEstrecho } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'repos-'));
const salidaHtml = path.join(AQUI, 'salida');
if (GUARDA_HTML) fs.mkdirSync(salidaHtml, { recursive: true });
const chrome = args => execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(tmp, 'perfil')}`, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
const hechos = [], fallos = [];
for (const [dibujo, formatos] of Object.entries(DIBUJOS)) for (const [formato, fn] of Object.entries(formatos)) for (const l of ['es', 'en']) {
  const { W, H, cuerpo } = fn(TX[l]);
  const nombre = `repos-${dibujo}-${formato}-${l}`;
  const html = path.join(tmp, nombre + '.html');
  fs.writeFileSync(html, pagina(W, H, cuerpo, l));
  if (GUARDA_HTML) fs.copyFileSync(html, path.join(salidaHtml, nombre + '.html'));
  const dom = chrome(['--virtual-time-budget=6000', `--window-size=${W},${H}`, '--dump-dom', 'file://' + html]);
  const m = dom.match(/<pre id="medida">([\s\S]*?)<\/pre>/);
  const errores = m && m[1] !== 'pendiente' ? JSON.parse(m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"')) : ['la medición no ha terminado'];
  if (errores.length) { fallos.push(`${nombre}:\n  ` + errores.join('\n  ')); continue; }
  const png = path.join(tmp, nombre + '.png');
  chrome(['--virtual-time-budget=6000', '--force-device-scale-factor=2', `--window-size=${W},${H}`, `--screenshot=${png}`, 'file://' + html]);
  hechos.push([nombre, png, W, H]);
}
if (fallos.length) { console.error('Hay textos que no caben o se pisan; no se escribe nada.\n' + fallos.join('\n')); process.exit(1); }
for (const [nombre, png, W, H] of hechos) {
  const destino = path.join(RECURSOS, nombre + '.webp');
  execFileSync('cwebp', ['-quiet', '-q', '90', '-m', '6', png, '-o', destino]);
  if (GUARDA_HTML) fs.copyFileSync(png, path.join(salidaHtml, nombre + '.png'));
  console.log(`${nombre}.webp  ${W}×${H} (pintado a ${W * 2}×${H * 2})  ${(fs.statSync(destino).size / 1024).toFixed(0)} KB`);
}
// Las medidas de cada dibujo (ancho y alto del lienzo) las lee generar-sistema.mjs para el width y height de las imágenes.
fs.writeFileSync(path.join(AQUI, 'medidas.json'), JSON.stringify(Object.fromEntries(hechos.map(([n, , W, H]) => [n.replace(/-(es|en)$/, ''), [W, H]])), null, 1) + '\n');
fs.rmSync(tmp, { recursive: true, force: true });
