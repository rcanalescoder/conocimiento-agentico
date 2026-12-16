// El despiece: el edificio del catálogo, desmontado y puesto en el suelo para poder contarlo.
// Misma proyección ortográfica sobre Canvas 2D que el edificio (escena.js), sin dependencias.
//
// Qué dibuja, con una unidad por cada cosa contada:
//   - Una bandeja por dimensión: las plantas del edificio, una al lado de otra (al fondo, los cimientos del
//     oficio; delante, las del proyecto). Cada una mide lo que mide su lista de capacidades y lleva su nombre.
//   - Una losa por capacidad, todas del mismo tamaño. Maciza si tiene pieza; un simple contorno si es un hueco.
//   - Una hoja verde por petición, un cuaderno violeta por skill y un gancho naranja por hook: cada pieza se
//     dibuja UNA vez, apoyada sobre la capacidad que cubre; si cubre otra más, deja allí una marca.
//   - La petición de arranque: una hoja grande con un hilo a cada una de las capacidades que pide.
//
// Todo cuelga de un único reloj, que va de «montado» (las plantas apiladas, como en el edificio) a
// «desmontado» (en el suelo, con las piezas apoyadas). El reloj corre hacia delante o hacia atrás.
//
// Uso: const d = window.Despiece(canvas, { colores, reducido }); d.datos(modelo); d.desmonta({ contar: true });
//   d.foco('P')            deja en color solo lo que cuenta una cifra: cap | dim | P | S | H | ADR | R | null
//   d.resaltados(Set|null) deja en color solo esas capacidades y sus piezas (búsqueda, ficha de una pieza)
//   d.bandeja(id), d.elegido(id)   marcan la planta y la capacidad elegidas
//   d.on('select' | 'hover' | 'cuenta' | 'montado' | 'desmontado', f)
//   d.on('nombres', ({ modo, orden }) => …)   modo 'suelo': cada bandeja lleva su nombre escrito delante;
//                          'numeros': no caben y lleva un número, el de su puesto en `orden` (ids de dimensión)
// window.Despiece.muestra(canvas, clave, colores) dibuja un ejemplar suelto de lo que cuenta cada cifra.
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const MARGEN = 0.36, SEPARA = 0.8, CALLE = 3.5, HUNDIDO = 0.9, LADO = 0.74, PISO = 2.3;
  const GRIS = { losa: '#c5cfdf', hueco: '#c3ccda', apagado: '#e4e8ef', borde: '#bfc9d8', suelo: '#ffffff', sueloOficio: '#eef1f6' };
  // tiempos del desmontaje, en milisegundos del reloj
  const T = { paso: 80, vuelo: 700, P: 1800, pasoP: 4, S: 2600, pasoS: 12, H: 3200, pasoH: 45, sube: 440, hoja: 3750, hilos: 3950, pasoHilo: 24, hilo: 380, estela: 520, pasoHilo2: 70, valla: 520 };

  function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mezcla(h, con, t) {
    const a = hexRgb(h), b = hexRgb(con);
    return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
  }
  const claro = (h, t) => mezcla(h, '#ffffff', t);
  const oscuro = (h, t) => mezcla(h, '#0b1220', t);
  function alfa(h, a) { const c = hexRgb(h); return `rgba(${c.join(',')},${a})`; }
  const lerp = (a, b, t) => a + (b - a) * t;
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const suave = t => 1 - Math.pow(1 - limita(t, 0, 1), 3);
  const vaiven = t => { t = limita(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  function dentro(p, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }

  // ---------- pintor: lo que comparten el despiece y las muestras que acompañan a cada cifra ----------
  function pintor(ctx, cam, tam) {
    function proyecta(x, y, z) {
      const [ancho, alto] = tam();
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      const xr = x * cy - z * sy, zr = x * sy + z * cy;
      return [ancho / 2 + cam.px + xr * cam.k, alto / 2 + cam.py + (-y * cp + zr * sp) * cam.k, zr];
    }
    function poligono(pts, relleno, trazo, grosor, discontinuo) {
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.closePath();
      if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
      if (trazo) {
        ctx.strokeStyle = trazo; ctx.lineWidth = grosor || 1; ctx.lineJoin = 'round';
        if (discontinuo) ctx.setLineDash(discontinuo);
        ctx.stroke(); ctx.setLineDash([]);
      }
    }
    function caja(x0, z0, x1, z1, y0, y1, color, o) {
      o = o || {};
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      const caras = [];
      const lados = [
        { n: [0, -1], p: [[x0, z0], [x1, z0]] }, { n: [1, 0], p: [[x1, z0], [x1, z1]] },
        { n: [0, 1], p: [[x1, z1], [x0, z1]] }, { n: [-1, 0], p: [[x0, z1], [x0, z0]] }
      ];
      for (const l of lados) {
        if (l.n[0] * sy + l.n[1] * cy <= 0.001) continue;
        const [a, b] = l.p;
        const pts = [proyecta(a[0], y0, a[1]), proyecta(b[0], y0, b[1]), proyecta(b[0], y1, b[1]), proyecta(a[0], y1, a[1])];
        const sombra = l.n[0] !== 0 ? 0.2 : 0.38;
        poligono(pts, o.lateral ? o.lateral(sombra) : oscuro(color, sombra), o.trazoLado || null, o.grosor || 0.8);
        caras.push(pts);
      }
      const arriba = [proyecta(x0, y1, z0), proyecta(x1, y1, z0), proyecta(x1, y1, z1), proyecta(x0, y1, z1)];
      poligono(arriba, o.tapa || color, o.trazo || null, o.grosor || 0.8, o.discontinuo);
      caras.push(arriba);
      return { caras, arriba };
    }
    function linea(a, b, color, grosor, discontinuo) {
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      ctx.strokeStyle = color; ctx.lineWidth = grosor || 1; ctx.lineCap = 'round';
      if (discontinuo) ctx.setLineDash(discontinuo);
      ctx.stroke(); ctx.setLineDash([]);
    }
    function rombo(cx, cz, y, s, relleno, trazo, grosor, discontinuo) {
      const pts = [proyecta(cx - s, y, cz - s), proyecta(cx + s, y, cz - s), proyecta(cx + s, y, cz + s), proyecta(cx - s, y, cz + s)];
      poligono(pts, relleno, trazo, grosor, discontinuo);
      return pts;
    }
    // Las tres piezas. o: { color (el del tipo), prop (propuesta sin revisar), apagado (0..1), resalta }
    function tonos(o) {
      const d = o.apagado || 0;
      const lleno = o.prop ? claro(o.color, 0.66) : o.color;
      return {
        tapa: mezcla(o.resalta ? (o.prop ? mezcla(lleno, o.color, 0.3) : claro(lleno, 0.22)) : lleno, GRIS.apagado, d),
        lado: s => mezcla(o.prop ? claro(o.color, 0.55 - s * 0.5) : oscuro(o.color, s), mezcla(GRIS.apagado, '#0b1220', s * 0.25), d),
        borde: mezcla(o.prop ? o.color : oscuro(o.color, 0.25), mezcla(GRIS.apagado, '#0b1220', 0.12), d),
        tinta: d > 0.5 ? null : o.prop ? alfa(o.color, 0.8) : 'rgba(255,255,255,.82)'
      };
    }
    function hoja(cx, cz, y, s, o) {
      const t = tonos(o);
      const r = caja(cx - s, cz - s, cx + s, cz + s, y, y + 0.09, o.color, { tapa: t.tapa, lateral: t.lado, trazo: t.borde, grosor: o.prop ? 1.1 : 0.8 });
      if (t.tinta && cam.k >= 13) {
        const yy = y + 0.092, g = Math.max(1, cam.k * 0.055);
        for (const [dz, largo] of [[-0.46, 0.68], [-0.02, 0.68], [0.42, 0.38]]) linea(proyecta(cx - s * 0.68, yy, cz + s * dz), proyecta(cx - s * 0.68 + s * 2 * largo, yy, cz + s * dz), t.tinta, g);
      }
      return r.caras;
    }
    function cuaderno(cx, cz, y, s, o) {
      const t = tonos(o), d = o.apagado || 0;
      const papel = mezcla('#f6f2fc', GRIS.apagado, d * 0.6);
      const caras = [];
      caras.push(...caja(cx - s, cz - s, cx + s, cz + s, y, y + 0.07, o.color, { tapa: t.tapa, lateral: t.lado, trazoLado: o.prop ? t.borde : null }).caras);
      caja(cx - s + 0.05, cz - s + 0.04, cx + s - 0.05, cz + s - 0.06, y + 0.07, y + 0.33, papel, { tapa: papel, lateral: sm => mezcla(papel, '#3d2a66', sm * 0.5 * (1 - d)) });
      caras.push(...caja(cx - s, cz - s, cx - s + 0.1, cz + s, y + 0.07, y + 0.33, o.color, { tapa: t.tapa, lateral: t.lado, trazoLado: o.prop ? t.borde : null }).caras);
      caras.push(...caja(cx - s, cz - s, cx + s, cz + s, y + 0.33, y + 0.4, o.color, { tapa: t.tapa, lateral: t.lado, trazo: t.borde, trazoLado: o.prop ? t.borde : null, grosor: o.prop ? 1.1 : 0.8 }).caras);
      return caras;
    }
    function gancho(cx, cz, y, s, o) {
      // un gancho de colgar: ojal arriba, caña, curva redonda y punta. Se traza como un tubo con su canto.
      const t = tonos(o), e = s / 0.32, R = 0.21 * e, alto = 1.08 * e;
      const eje = [[-R, alto - 0.3 * e], [-R, R]];
      for (let a = 1; a <= 8; a++) { const ang = Math.PI + a * Math.PI / 8; eje.push([Math.cos(ang) * R, R + Math.sin(ang) * R]); }
      eje.push([R, R + 0.26 * e]);
      const pts = eje.map(([dx, dy]) => proyecta(cx + dx, y + dy, cz));
      const ojo = proyecta(cx - R, y + alto - 0.15 * e, cz), rOjo = 0.15 * e * cam.k;
      const g = Math.max(2.2, 0.17 * e * cam.k);
      const traza = (color, grosor, dx, dy) => {
        ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0] + dx, p[1] + dy) : ctx.moveTo(p[0] + dx, p[1] + dy)); ctx.stroke();
        ctx.beginPath(); ctx.arc(ojo[0] + dx, ojo[1] + dy, rOjo, 0, TAU); ctx.stroke();
      };
      traza(t.lado(0.45), g + 1.6, g * 0.42, g * 0.3);     // el canto, hacia el fondo
      traza(t.borde, g + 1.8, 0, 0);
      traza(t.tapa, g - 0.4, 0, 0);
      const xs = pts.map(p => p[0]).concat(ojo[0] - rOjo, ojo[0] + rOjo), ys = pts.map(p => p[1]).concat(ojo[1] - rOjo);
      const x0 = Math.min(...xs) - g, x1 = Math.max(...xs) + g, y0 = Math.min(...ys) - g, y1 = Math.max(...ys) + g;
      return [[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]];
    }
    function placa(cx, cz, y, s, o) {
      // un ADR: una placa maciza con su marco. Es una decisión: va debajo, y lo demás se apoya en ella.
      const t = tonos(o), a = s * 1.1;
      const r = caja(cx - a, cz - a, cx + a, cz + a, y, y + 0.2, o.color, { tapa: t.tapa, lateral: t.lado, trazo: t.borde, grosor: o.prop ? 1.1 : 0.9 });
      if (t.tinta && cam.k >= 11) {
        const yy = y + 0.202, m = a * 0.74;
        poligono([proyecta(cx - m, yy, cz - m), proyecta(cx + m, yy, cz - m), proyecta(cx + m, yy, cz + m), proyecta(cx - m, yy, cz + m)], null, t.tinta, Math.max(1, cam.k * 0.05));
      }
      return r.caras;
    }
    function pieza(tipo, cx, cz, y, s, o) { return tipo === 'P' ? hoja(cx, cz, y, s, o) : tipo === 'S' ? cuaderno(cx, cz, y, s, o) : tipo === 'ADR' ? placa(cx, cz, y, s, o) : gancho(cx, cz, y, s, o); }
    function marca(c, r, color, a) {
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU);
      ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = Math.max(1.2, r * 0.3); ctx.strokeStyle = color; ctx.stroke();
      if (r >= 3.4) {
        ctx.beginPath(); ctx.moveTo(c[0] - r * 0.45, c[1]); ctx.lineTo(c[0] - r * 0.1, c[1] + r * 0.38); ctx.lineTo(c[0] + r * 0.5, c[1] - r * 0.4);
        ctx.lineWidth = Math.max(1.1, r * 0.26); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    function pliego(cx, cz, y, hw, hd, color, o) {
      // la petición de arranque: una hoja grande, clara, con su borde verde y sus renglones
      o = o || {};
      const r = caja(cx - hw, cz - hd, cx + hw, cz + hd, y, y + 0.14, color, { tapa: o.resalta ? (o.tapaResalta || '#dff1e5') : (o.tapa || '#f2faf4'), lateral: s => oscuro(color, s * 0.7), trazo: color, grosor: 1.5 });
      const filas = o.filas || 6;
      for (let i = 0; i < filas; i++) {
        const z = cz - hd * 0.66 + (hd * 1.32) * i / (filas - 1);
        const largo = i === filas - 1 ? 0.48 : i % 3 === 1 ? 0.9 : 1;
        linea(proyecta(cx - hw * 0.82, y + 0.145, z), proyecta(cx - hw * 0.82 + hw * 1.64 * largo, y + 0.145, z), alfa(o.tintaDos > 0.3 && i % 2 ? o.colorReja : color, 0.65), Math.max(1, cam.k * 0.07));
      }
      if (o.barrotes > 0.01) {
        // la reja que rodea la hoja. Los paños, de atrás adelante.
        const cr = o.colorReja || color, sube = 0.7 * o.barrotes, yy = y + 0.14, g = Math.max(1, cam.k * 0.055);
        const esq = [[cx - hw, cz - hd], [cx + hw, cz - hd], [cx + hw, cz + hd], [cx - hw, cz + hd]];
        const panos = esq.map((a, i) => { const b = esq[(i + 1) % 4]; return { a, b, z: proyecta((a[0] + b[0]) / 2, yy, (a[1] + b[1]) / 2)[2] }; }).sort((p, q) => p.z - q.z);
        for (const l of panos) {
          const n = Math.max(2, Math.round(Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]) / 0.6));
          for (let i = 0; i <= n; i++) {
            const x = lerp(l.a[0], l.b[0], i / n), z = lerp(l.a[1], l.b[1], i / n);
            linea(proyecta(x, yy, z), proyecta(x, yy + sube, z), cr, i === 0 || i === n ? g * 1.7 : g);
          }
          linea(proyecta(l.a[0], yy + sube, l.a[1]), proyecta(l.b[0], yy + sube, l.b[1]), cr, g * 1.6);
        }
      }
      return r;
    }
    function valla(cx, cz, y, r, sube, color, a, o) {
      // una valla alrededor de una losa: cuatro postes, un pasamanos y sus barrotes. «Abierta» (a trazos) cuando
      // quien la cierra es el repositorio de la persona y no el proyecto.
      if (sube <= 0.01 || a <= 0.01) return;
      o = o || {};
      const esq = [[cx - r, cz - r], [cx + r, cz - r], [cx + r, cz + r], [cx - r, cz + r]];
      const g = Math.max(1.1, cam.k * 0.07), trazos = o.abierta ? [g * 1.6, g * 1.8] : null;
      const abajo = esq.map(([x, z]) => proyecta(x, y, z)), alto = esq.map(([x, z]) => proyecta(x, y + sube, z));
      const en = (p, q, f) => [lerp(p[0], q[0], f), lerp(p[1], q[1], f)];
      const panos = [0, 1, 2, 3].sort((i, j) => (abajo[i][2] + abajo[(i + 1) % 4][2]) - (abajo[j][2] + abajo[(j + 1) % 4][2]));
      // o.parte: 'atras' dibuja los dos paños del fondo (antes que las piezas de la losa) y 'delante' los otros dos
      const lejos = [0, 1, 2, 3].reduce((m, i) => abajo[i][2] < abajo[m][2] ? i : m, 0);
      const toca = n => !o.parte || (o.parte === 'atras') === (n < 2);
      ctx.globalAlpha = a;
      panos.forEach((i, n) => {
        if (!toca(n)) return;
        const j = (i + 1) % 4;
        if (n >= 2) poligono([abajo[i], abajo[j], alto[j], alto[i]], alfa(color, o.abierta ? 0.05 : 0.1), null);
        if (cam.k >= 20 && !o.abierta) for (const f of [1 / 3, 2 / 3]) linea(en(abajo[i], abajo[j], f), en(alto[i], alto[j], f), color, g * 0.55);
        linea(alto[i], alto[j], color, g * 1.2, trazos);
      });
      for (let i = 0; i < 4; i++) if (!o.parte || (o.parte === 'atras') === (i === lejos)) linea(abajo[i], alto[i], color, g * 1.5);
      ctx.globalAlpha = 1;
    }
    return { proyecta, poligono, caja, linea, rombo, pieza, marca, pliego, valla };
  }

  function ajusta(lienzo, ctx) {
    const r = lienzo.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = Math.round(r.width * dpr); lienzo.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [r.width, r.height];
  }

  // ---------- el despiece ----------
  function Despiece(lienzo, opciones) {
    const ctx = lienzo.getContext('2d');
    const col = opciones.colores;
    const quieto = !!opciones.reducido;
    const oyentes = {};
    const CAM_MONTADO = { yaw: -0.62, pitch: 0.46 };
    const cam = { yaw: CAM_MONTADO.yaw, pitch: CAM_MONTADO.pitch, k: 12, px: 0, py: 0 };
    const mano = { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 };       // lo que mueve la persona
    const mez = { cap: 0, dim: 0, P: 0, S: 0, H: 0, ADR: 0, R: 0, V: 0 };
    let ancho = 0, alto = 0;
    const P = pintor(ctx, cam, () => [ancho, alto]);
    const { proyecta, poligono, caja, linea, rombo } = P;
    let datos = null, geo = null, animando = false, zonas = [];
    let foco = null, encima = null, elegido = null, bandejaSel = null, mezSel = 0;
    let resaltados = null, mezRes = 0;      // capacidades que se dejan en color (y cuánto ha entrado ya el efecto)
    let textos = { arranque: 'Petición inicial' };
    const GRUESO = { P: 0.2, S: 0.47, H: 1.2, ADR: 0.3 };
    const TIPOS = ['ADR', 'P', 'S', 'H'];
    // cuánto se ve cada tipo de pieza (se calcula en cada cuadro): al contar capacidades o dimensiones se retiran
    // todas, y al contar un tipo se retiran los otros dos y las pilas se asientan, para que se vea solo lo que se cuenta
    const ve = { P: 1, S: 1, H: 1, ADR: 1 };
    function calculaVe() {
      const suelo = 1 - Math.max(mez.cap, mez.dim);
      for (const t of TIPOS) ve[t] = suelo * (1 - Math.max(...TIPOS.filter(x => x !== t).map(x => mez[x])));
    }
    const baseDe = q => q.debajo.reduce((a, x) => a + GRUESO[x.p.tipo] * ve[x.p.tipo], 0);
    const nivelDe = q => q.debajo.reduce((a, x) => a + ve[x.p.tipo], 0);
    const altoPilaDe = u => u.pila ? u.pila.reduce((a, x) => a + GRUESO[x.p.tipo] * ve[x.p.tipo], 0) : 0;
    let modoNombres = '', modoAvisado = '';   // 'suelo' (nombres escritos delante de cada bandeja) o 'numeros' (no caben: un número por bandeja)
    let reloj = 0, destino = 0, ritmo = 1, ultimo = null, contando = false, ultimaCuenta = '', pendiente = null;

    function emite(n, v) { (oyentes[n] || []).forEach(f => f(v)); }
    function pide() { if (!animando) { animando = true; ultimo = null; requestAnimationFrame(cuadro); } }

    // ---------- disposición ----------
    // Según la forma del lienzo: 0 apaisado (una fila de proyecto), 1 casi cuadrado (dos filas), 2 vertical (dos filas más hondas).
    const formaDe = () => { const p = ancho / Math.max(1, alto); return p >= 1.35 ? 0 : p >= 0.9 || ancho >= 600 && p >= 0.7 ? 1 : 2; };   // el vertical estrecha las plantas: con 600 px de ancho no hace falta
    function dispone() {
      if (!datos || !ancho) return;
      const forma = formaDe();
      const fondoProyecto = forma === 2 ? 11 : 8, fondoOficio = forma === 2 ? 11 : forma === 1 ? 10 : 8;
      const proyecto = datos.bandejas.filter(b => b.grupo === 'proyecto');
      const oficio = datos.bandejas.filter(b => b.grupo !== 'proyecto');
      // Al fondo y algo hundidos, los cimientos (casi todo huecos); delante, las plantas del proyecto.
      const filas = [{ lista: oficio, y: -HUNDIDO, fondo: fondoOficio }];
      if (forma > 0) { const m = Math.ceil(proyecto.length / 2); filas.push({ lista: proyecto.slice(0, m), y: 0, fondo: fondoProyecto }, { lista: proyecto.slice(m), y: 0, fondo: fondoProyecto }); }
      else filas.push({ lista: proyecto, y: 0, fondo: fondoProyecto });
      const bandejas = [], losas = new Map();
      let z = 0;
      for (const fila of filas) {
        let anchoFila = 0, fondoFila = 0;
        const medidas = fila.lista.map(b => {
          const n = b.losas.length;
          const cols = Math.max(1, Math.ceil(n / fila.fondo)), fs = Math.ceil(n / cols);
          anchoFila += cols + 2 * MARGEN; fondoFila = Math.max(fondoFila, fs + 2 * MARGEN);
          return { b, cols, fs };
        });
        anchoFila += SEPARA * (medidas.length - 1);
        let x = -anchoFila / 2;
        for (const m of medidas) {
          const w = m.cols + 2 * MARGEN, d = m.fs + 2 * MARGEN;
          const bj = { b: m.b, x0: x, x1: x + w, z0: z, z1: z + d, y: fila.y, grosor: m.b.grupo === 'proyecto' ? 0.2 : 0.3, losas: [], piezas: [], dx: 0, dy: 0, dz: 0, a: 1 };
          m.b.losas.forEach((l, i) => {
            const c = i % m.cols, f = Math.floor(i / m.cols);
            const u = { l, bj, cx: x + MARGEN + c + 0.5, cz: z + MARGEN + f + 0.5, y: fila.y };
            bj.losas.push(u); losas.set(l.id, u);
          });
          bandejas.push(bj);
          x += w + SEPARA;
        }
        // hasta dónde puede extenderse el nombre de cada bandeja, escrito en el suelo delante de ella
        const deFila = bandejas.slice(-medidas.length);
        deFila.forEach((bj, i) => { bj.limite = i < deFila.length - 1 ? deFila[i + 1].x0 - 0.75 : bj.x1 + 2.2; });
        z += fondoFila + CALLE + (fila.y < 0 ? 1.4 : 0);   // la fila hundida necesita algo más de calle para su rótulo
      }
      const fondo = z - CALLE;
      for (const bj of bandejas) { bj.z0 -= fondo / 2; bj.z1 -= fondo / 2; bj.losas.forEach(u => { u.cz -= fondo / 2; }); }

      // Posición de cada bandeja cuando el edificio está montado: apiladas en el orden del edificio
      // (cimientos abajo, un piso libre para «tu aplicación» y las diez del proyecto encima).
      const pila = oficio.concat([null], proyecto);
      for (const bj of bandejas) {
        const nivel = pila.indexOf(bj.b);
        bj.nivel = nivel;
        bj.monta = { dx: -(bj.x0 + bj.x1) / 2, dz: -(bj.z0 + bj.z1) / 2, dy: nivel * PISO - bj.y };
        bj.sale = (pila.length - 1 - nivel) * T.paso;      // las de arriba salen primero
      }

      // piezas: cada una se apoya en la losa de su primera capacidad; si hay varias, hacen una pila escalonada
      // (debajo la placa de la decisión, si la hay; luego las hojas, los cuadernos y arriba los ganchos)
      const piezas = [], pilas = new Map();
      for (const p of datos.piezas) {
        const casa = losas.get(p.casa);
        if (!casa) continue;
        const q = { p, casa, nivel: 0, base: 0, otras: p.otras.map(id => losas.get(id)).filter(Boolean) };
        piezas.push(q); casa.bj.piezas.push(q);
        if (!pilas.has(casa)) pilas.set(casa, []);
        pilas.get(casa).push(q);
      }
      const rango = { ADR: -1, P: 0, S: 1, H: 2 };
      for (const pila of pilas.values()) {
        pila.sort((a, b) => rango[a.p.tipo] - rango[b.p.tipo]);
        let base = 0;
        pila.forEach((q, i) => { q.nivel = i; q.base = base; q.debajo = pila.slice(0, i); base += GRUESO[q.p.tipo]; });
        pila[0].casa.pila = pila;
      }
      // hasta dónde sube lo levantado sobre cada bandeja (para encuadrar sin dejar aire de más)
      for (const bj of bandejas) bj.altoPiezas = 0.15 + (bj.piezas.length ? Math.max(...bj.piezas.map(q => q.base)) + 1.0 : 0.3);
      const orden = t => piezas.filter(q => q.p.tipo === t).sort((a, b) => datos.bandejas.indexOf(a.casa.bj.b) - datos.bandejas.indexOf(b.casa.bj.b));
      orden('P').forEach((q, i) => { q.nace = T.P + i * T.pasoP; });
      orden('S').forEach((q, i) => { q.nace = T.S + i * T.pasoS; });
      orden('H').forEach((q, i) => { q.nace = T.H + i * T.pasoH; });
      orden('ADR').forEach((q, i) => { q.nace = T.P + i * T.pasoH; });   // la placa va debajo: sale con las primeras hojas

      // la hoja de arranque: en alto, sobre los cimientos
      const anilladas = datos.arranque.caps.map(id => losas.get(id)).filter(Boolean);
      const mx = anilladas.reduce((a, u) => a + u.cx, 0) / Math.max(1, anilladas.length);
      const atras = bandejas.filter(bj => bj.b.grupo !== 'proyecto');
      const z0 = Math.min(...atras.map(bj => bj.z0)), z1 = Math.max(...atras.map(bj => bj.z1));
      const hoja = { cx: mx, cz: z0 - 2.1 - 1.1, y: 1.5 - HUNDIDO, hw: 3.3, hd: 2.1 };
      anilladas.sort((a, b) => a.cx - b.cx || a.cz - b.cz);
      anilladas.forEach((u, i) => { u.naceHilo = T.hilos + i * T.pasoHilo; });
      const fin1 = T.hilos + anilladas.length * T.pasoHilo + T.hilo + T.estela + 60;
      // las verjas van en la misma hoja: cuando han bajado los rayos verdes, le crece la reja y salen los negros.
      let hoja2 = null, cercadas = [];
      for (const u of losas.values()) u.l.verja = null;
      if (datos.verjas) {
        hoja2 = { cx: hoja.cx, cz: hoja.cz, y: hoja.y, hw: hoja.hw, hd: hoja.hd, nace: fin1 + 220 };
        const ya = new Set(datos.arranque.caps), vallas = datos.verjas.valla || {};
        cercadas = [...new Set([...(datos.verjas.pide || []), ...Object.keys(vallas)])].map(id => losas.get(id)).filter(Boolean);
        cercadas.sort((a, b) => a.cx - b.cx || a.cz - b.cz);
        cercadas.forEach((u, i) => { u.valla = vallas[u.l.id] || null; u.nueva = !ya.has(u.l.id); u.l.verja = u.valla ? 'valla' : 'pide'; u.naceHilo2 = hoja2.nace + 560 + i * T.pasoHilo2; });
      }
      const fin2 = hoja2 ? hoja2.nace + 560 + cercadas.length * T.pasoHilo2 + T.hilo + Math.max(T.valla, T.estela) + 80 : fin1;
      // lo que hay de cada cosa en cada bandeja: es lo que se escribe junto a su nombre al contar una cifra
      bandejas.forEach((bj, i) => {
        const de = t => bj.piezas.filter(q => q.p.tipo === t).length;
        bj.ordinal = i + 1;
        bj.cuenta = { cap: bj.losas.length, P: de('P'), S: de('S'), H: de('H'), ADR: de('ADR'), R: anilladas.filter(u => u.bj === bj).length, V: cercadas.filter(u => u.bj === bj && u.valla).length };
        bj.cuenta.R2 = bj.cuenta.R + cercadas.filter(u => u.bj === bj && u.nueva).length;
      });
      geo = { bandejas, losas, piezas, hoja, hoja2, anilladas, cercadas, despegue: (pila.length - 1) * T.paso + T.vuelo, fin1, fin2, forma };
      if (destino > 0) { destino = finDe(); if (reloj > 0) reloj = finDe(); }
      if (pendiente) { const o = pendiente; pendiente = null; api.desmonta(o); }
    }
    const camSuelo = () => !geo || geo.forma === 0 ? { yaw: -0.36, pitch: 0.52 } : geo.forma === 1 ? { yaw: -0.2, pitch: 0.66 } : { yaw: -0.12, pitch: 0.74 };

    // ---------- el reloj: de montado (0) a desmontado (finDe()) ----------
    const desmontado = () => geo ? vaiven(reloj / geo.despegue) : 0;          // 0 apilado, 1 en el suelo
    const bajaHoja = () => suave((reloj - T.hoja) / 420);
    const finDe = () => geo.fin2;
    const bajaHoja2 = () => geo.hoja2 ? suave((reloj - geo.hoja2.nace) / 420) : 0;
    const reja = () => geo.hoja2 ? suave((reloj - geo.hoja2.nace) / 520) : 0;
    // el hilo se ve mientras baja y un momento después: luego queda solo su marca
    const estela = nace => { const d = reloj - nace; return d <= 0 ? 0 : d < T.hilo ? 0.9 : limita(1 - (d - T.hilo) / T.estela, 0, 1) * 0.9; };
    const sobreHoja = id => encima && encima.tipo === 'hoja' && encima.id === id ? 1 : 0;
    const eArranque = () => Math.max(mez.R, sobreHoja('arranque'));
    const eVerjas = () => Math.max(mez.V, mez.R, sobreHoja('arranque'));
    // un hilo por capacidad: la cifra de vallas enciende solo las que la tienen; la de la petición, en negro, solo lo que añaden
    const eHilo2 = u => Math.max(u.valla ? mez.V : 0, u.nueva ? eArranque() : 0);
    function posa() {
      for (const bj of geo.bandejas) {
        const a = vaiven((reloj - bj.sale) / T.vuelo);
        bj.a = a; bj.dx = bj.monta.dx * (1 - a); bj.dz = bj.monta.dz * (1 - a);
        // sube un poco al salir y se posa: no cruza a las demás
        bj.dy = bj.monta.dy * (1 - a) + Math.sin(a * Math.PI) * 0.8;
      }
    }

    const aumento = () => ancho > 900 ? Math.min(1.7, Math.max(1, alto / 650)) : 1;      // igual que en el edificio
    const hondo = (x, z) => x * Math.sin(cam.yaw) + z * Math.cos(cam.yaw);
    function encuadra() {
      const g = desmontado(), base = camSuelo();
      cam.yaw = lerp(CAM_MONTADO.yaw, base.yaw + mano.yaw, g); cam.pitch = lerp(CAM_MONTADO.pitch, base.pitch + mano.pitch, g);
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      // dos encuadres: el de las plantas donde estén ahora y el del suelo ya desmontado; se pasa de uno a otro
      const caja0 = [Infinity, -Infinity, Infinity, -Infinity], caja1 = [Infinity, -Infinity, Infinity, -Infinity];
      const mete = (c, x, y, z) => {
        const sx = x * cy - z * sy, syy = -y * cp + (x * sy + z * cy) * sp;
        c[0] = Math.min(c[0], sx); c[1] = Math.max(c[1], sx); c[2] = Math.min(c[2], syy); c[3] = Math.max(c[3], syy);
      };
      for (const bj of geo.bandejas) for (const x of [bj.x0, bj.x1]) for (const z of [bj.z0, bj.z1]) {
        mete(caja0, x + bj.dx, bj.y + bj.dy - bj.grosor, z + bj.dz); mete(caja0, x + bj.dx, bj.y + bj.dy + 1.2, z + bj.dz);
        mete(caja1, x, bj.y - bj.grosor, z); mete(caja1, x, bj.y + bj.altoPiezas, z);
      }
      const h = geo.hoja;
      for (const x of [h.cx - h.hw, h.cx + h.hw]) for (const z of [h.cz - h.hd, h.cz + h.hd]) mete(caja1, x, h.y + (geo.hoja2 ? 0.9 : 0.2), z);
      const c = caja0.map((v, i) => lerp(v, caja1[i], g));
      const mIzq = 14, mDer = 14, mArr = lerp(18, 34, g), mAba = lerp(30, 58, g);
      const k = Math.min((ancho - mIzq - mDer) / (c[1] - c[0]), (alto - mArr - mAba) / (c[3] - c[2]));
      cam.k = k * mano.zoom;
      cam.px = ((mIzq - mDer) / 2 - ((c[0] + c[1]) / 2) * k) * mano.zoom + mano.px;
      cam.py = ((mArr - mAba) / 2 - ((c[2] + c[3]) / 2) * k) * mano.zoom + mano.py;
    }

    function texto(t, x, y, o) {
      o = o || {};
      ctx.font = `${o.peso || 700} ${o.tam || 12}px Manrope, system-ui, sans-serif`;
      ctx.textAlign = o.alinea || 'center'; ctx.textBaseline = 'middle';
      if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = o.halo; ctx.strokeText(t, x, y); }
      ctx.fillStyle = o.color || '#10233f'; ctx.fillText(t, x, y);
    }

    // ---------- énfasis ----------
    const fuerza = () => Math.max(mez.cap, mez.dim, mez.P, mez.S, mez.H, mez.ADR, mez.R, mez.V, mezRes);
    const enRes = id => resaltados && resaltados.has(id) ? mezRes : 0;
    const enfasisLosa = l => Math.max(mez.cap, mez.dim, l.arranque || l.verja ? mez.R : 0, l.verja === 'valla' ? mez.V : 0, l.tipos.P ? mez.P : 0, l.tipos.S ? mez.S : 0, l.tipos.H ? mez.H : 0, l.tipos.ADR ? mez.ADR : 0, enRes(l.id));
    // cuánto color de planta enseña una bandeja: todo mientras vuela, nada en reposo, todo al señalar «dimensiones» o elegirla
    const colorBandeja = bj => Math.max(1 - bj.a, mez.dim, bandejaSel === bj.b.id ? mezSel : 0, encima && encima.tipo === 'bandeja' && encima.id === bj.b.id ? 0.55 : 0);

    // ---------- dibujo ----------
    function dibujaBandeja(bj) {
      const c = bj.b.color, e = colorBandeja(bj), oficio = bj.b.grupo !== 'proyecto';
      const y = bj.y + bj.dy, x0 = bj.x0 + bj.dx, x1 = bj.x1 + bj.dx, z0 = bj.z0 + bj.dz, z1 = bj.z1 + bj.dz;
      const enSuelo = suave((bj.a - 0.7) / 0.3);
      if (enSuelo > 0) {
        ctx.save();
        ctx.shadowColor = `rgba(16,35,63,${0.22 * enSuelo})`; ctx.shadowBlur = 20; ctx.shadowOffsetY = 9;
        poligono([proyecta(x0, y - bj.grosor, z0), proyecta(x1, y - bj.grosor, z0), proyecta(x1, y - bj.grosor, z1), proyecta(x0, y - bj.grosor, z1)], '#ffffff');
        ctx.restore();
      }
      const suelo = oficio ? GRIS.sueloOficio : GRIS.suelo;
      const r = caja(x0, z0, x1, z1, y - bj.grosor, y, c, {
        tapa: mezcla(mezcla(suelo, claro(c, 0.9), 0.75), claro(c, 0.8), e),
        lateral: s => mezcla(claro(c, 0.42 - s * 0.5), claro(c, 0.3 - s * 0.6), e),
        trazo: mezcla(claro(c, 0.35), oscuro(c, 0.05), e), grosor: lerp(1.1, 1.7, e)
      });
      bj.arriba = r.arriba;
      if (bj.a >= 1) zonas.push({ tipo: 'bandeja', id: bj.b.id, poly: r.arriba });
    }

    function dibujaLosa(u) {
      const l = u.l, bj = u.bj, c = bj.b.color, F = fuerza();
      const cx = u.cx + bj.dx, cz = u.cz + bj.dz, y = u.y + bj.dy;
      const ec = colorBandeja(bj);                      // tinte de planta
      const d = F * (1 - enfasisLosa(l)) * 0.85;        // apagada porque se señala otra cosa
      const h = LADO / 2;
      const esHover = encima && encima.tipo === 'losa' && encima.id === l.id, esSel = elegido === l.id;
      let pts;
      if (l.estado === 'hueco') {
        // un hueco es una marca en el suelo, no una pieza: contorno fino, sin volumen
        const fuerte = Math.max(mez.cap, esHover ? 1 : 0);
        pts = rombo(cx, cz, y + 0.012, h, esHover ? alfa(c, 0.14) : mezcla('#ffffff', claro(c, 0.86), Math.max(ec, fuerte)) ,
          esSel ? '#0b1220' : mezcla(mezcla(mezcla('#a9b4c6', c, 0.3), c, Math.max(ec * 0.7, fuerte * 0.75)), GRIS.apagado, d * 0.5),
          esSel ? 2 : lerp(1, 1.2, fuerte));
      } else {
        const prop = l.estado === 'prop';
        const base = mezcla(prop ? claro(GRIS.losa, 0.45) : GRIS.losa, claro(c, prop ? 0.6 : 0.32), Math.max(ec, mez.cap * 0.85));
        const r = caja(cx - h, cz - h, cx + h, cz + h, y, y + 0.15, c, {
          tapa: mezcla(esHover ? oscuro(base, 0.12) : base, GRIS.apagado, d),
          lateral: s => mezcla(mezcla(oscuro(base, 0.18 + s * 0.5), GRIS.apagado, d), '#0b1220', d * s * 0.2),
          trazo: esSel ? '#0b1220' : prop ? mezcla(oscuro(base, 0.35), GRIS.apagado, d) : 'rgba(255,255,255,.85)', grosor: esSel ? 2 : 0.9,
          discontinuo: prop && !esSel ? [2.5, 2] : null
        });
        pts = r.arriba;
        // anclas: piezas que cubren esta capacidad pero están levantadas sobre otra
        if (l.anclas.length) l.anclas.forEach((an, i) => {
          const ox = (i - (l.anclas.length - 1) / 2) * 0.3, da = F * (1 - Math.max(mez[an.tipo], enRes(l.id))) * 0.9;
          rombo(cx + ox, cz, y + 0.152, 0.16, mezcla(an.prop ? claro(col[an.tipo], 0.7) : col[an.tipo], GRIS.apagado, da), mezcla(an.prop ? col[an.tipo] : '#ffffff', GRIS.apagado, da), 0.8);
        });
      }
      u.arriba = pts;
      if (bj.a >= 1) zonas.push({ tipo: 'losa', id: l.id, bandeja: bj.b.id, poly: pts });
    }

    // Al llegarle el turno, cada pieza da un salto sobre su losa: es el momento en que se cuenta.
    const salto = q => Math.sin(Math.PI * limita((reloj - q.nace) / T.sube, 0, 1));
    function alturaPieza(q) { return q.casa.y + q.casa.bj.dy + 0.15 + baseDe(q) + salto(q) * 0.8; }
    function dibujaPieza(q) {
      const p = q.p, t = p.tipo, F = fuerza(), bj = q.casa.bj;
      const e = Math.max(mez[t], enRes(q.casa.l.id), ...q.otras.map(o => enRes(o.l.id)));
      const vis = ve[t];
      if (vis < 0.02) return;
      const nv = nivelDe(q);
      const cx = q.casa.cx + bj.dx + nv * 0.07, cz = q.casa.cz + bj.dz - nv * 0.07, y = alturaPieza(q);
      const d = F * (1 - e) * 0.92;
      const esHover = encima && encima.tipo === 'pieza' && encima.id === p.id;
      // a las otras capacidades que cubre: el hilo sale solo al pasar por la pieza (en la losa queda siempre su marca)
      if (esHover && q.otras.length) {
        const pie = proyecta(cx, y + 0.1, cz);
        for (const o of q.otras) {
          const ox = o.cx + o.bj.dx, oz = o.cz + o.bj.dz, oy = o.y + o.bj.dy + 0.16;
          const b = proyecta(ox, oy, oz), m = proyecta((cx + ox) / 2, Math.max(y, oy) + 1.6, (cz + oz) / 2);
          ctx.beginPath(); ctx.moveTo(pie[0], pie[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]);
          ctx.strokeStyle = col[t]; ctx.lineWidth = 1.8; ctx.stroke();
        }
      }
      ctx.globalAlpha = vis;
      const caras = P.pieza(t, cx, cz, y, LADO * 0.43, { color: col[t], prop: p.prop, apagado: d, resalta: esHover });
      ctx.globalAlpha = 1;
      if (d < 0.5 && vis > 0.5 && bj.a >= 1) caras.forEach(poly => zonas.push({ tipo: 'pieza', id: p.id, poly }));
    }

    function hilosArranque(fuertes) {
      const h = geo.hoja, n = geo.anilladas.length, F = fuerza(), e = eArranque(), hx = h.cx;
      if (bajaHoja() <= 0) return;
      geo.anilladas.forEach((u, i) => {
        const t = limita((reloj - u.naceHilo) / T.hilo, 0, 1);
        if (t <= 0) return;
        const a = [hx - h.hw * 0.86 + (h.hw * 1.72) * (n > 1 ? i / (n - 1) : 0.5), h.y, h.cz + h.hd], b = [u.cx, u.y + 0.16 + altoPilaDe(u), u.cz];
        const A = proyecta(...a), M = proyecta(lerp(a[0], b[0], 0.5), Math.max(a[1], b[1]) + 1.6, lerp(a[2], b[2], 0.5)), B = proyecta(...b);
        const q1 = [lerp(A[0], M[0], t), lerp(A[1], M[1], t)], q2 = [lerp(M[0], B[0], t), lerp(M[1], B[1], t)];
        const fin = [lerp(q1[0], q2[0], t), lerp(q1[1], q2[1], t)];
        const vivo = fuertes ? Math.max(e, estela(u.naceHilo) * (1 - F)) : 0;
        if (vivo > 0.01) {
          ctx.globalAlpha = vivo;
          ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(q1[0], q1[1], fin[0], fin[1]);
          ctx.strokeStyle = col.R; ctx.lineWidth = 1.7; ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (t >= 1) {
          const visible = fuertes ? e : 1 - F;     // con otra cosa señalada, las marcas se retiran del todo
          if (visible > 0.03) P.marca(B, limita(LADO * cam.k * 0.27, 2.8, 8) * (1 + 0.15 * (fuertes ? e : 0)), col.R, visible);
        }
      });
    }
    function dibujaHoja() {
      const h = geo.hoja, a = bajaHoja(), F = fuerza(), e = eArranque();
      if (a <= 0) return;
      ctx.globalAlpha = a * (1 - (F - Math.max(mez.R, mez.V)));
      if (ctx.globalAlpha < 0.02) { ctx.globalAlpha = 1; return; }
      const y = h.y + (1 - a) * 2.5, b = reja();
      const r = P.pliego(h.cx, h.cz, y, h.hw, h.hd, col.R, { resalta: e > 0.5, barrotes: b, colorReja: col.V, tintaDos: b });
      if (a > 0.9) r.caras.forEach(poly => zonas.push({ tipo: 'hoja', id: 'arranque', poly }));
      const izq = r.arriba.reduce((m, p) => p[0] < m[0] ? p : m, r.arriba[0]), alta = r.arriba.reduce((m, p) => p[1] < m[1] ? p : m, r.arriba[0]);
      texto(textos.arranque, izq[0] + 2, alta[1] - 11 - 0.7 * cam.k * Math.cos(cam.pitch) * b, { alinea: 'left', tam: (ancho < 520 ? 11.5 : 13) * aumento(), peso: 800, color: oscuro(col.R, 0.15), halo: 'rgba(255,255,255,.92)' });
      ctx.globalAlpha = 1;
    }
    // ---------- las verjas: rayos negros y vallas ----------
    function hilosVerjas() {
      const h = geo.hoja2;
      if (!h || bajaHoja2() <= 0) return;
      const n = geo.cercadas.length, F = fuerza();
      geo.cercadas.forEach((u, i) => {
        const e = eHilo2(u);
        const t = limita((reloj - u.naceHilo2) / T.hilo, 0, 1);
        if (t <= 0) return;
        const a = [h.cx - h.hw * 0.86 + (h.hw * 1.72) * (n > 1 ? i / (n - 1) : 0.5), h.y, h.cz + h.hd], b = [u.cx, u.y + (u.valla ? 0.62 : 0.16 + altoPilaDe(u)), u.cz];
        const A = proyecta(...a), M = proyecta(lerp(a[0], b[0], 0.5), Math.max(a[1], b[1]) + 1.6, lerp(a[2], b[2], 0.5)), B = proyecta(...b);
        const q1 = [lerp(A[0], M[0], t), lerp(A[1], M[1], t)], q2 = [lerp(M[0], B[0], t), lerp(M[1], B[1], t)];
        const fin = [lerp(q1[0], q2[0], t), lerp(q1[1], q2[1], t)];
        const vivo = Math.max(e, estela(u.naceHilo2) * (1 - F));
        if (vivo > 0.01) {
          ctx.globalAlpha = vivo;
          ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(q1[0], q1[1], fin[0], fin[1]);
          ctx.strokeStyle = col.V; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (t >= 1 && !u.valla) {
          const visible = Math.max(e, 1 - F);
          if (visible > 0.03) P.marca(B, limita(LADO * cam.k * 0.27, 2.8, 8) * (1 + 0.15 * e), col.V, visible);
        }
      });
    }
    function dibujaVallas(parte) {
      if (!geo.hoja2) return;
      const F = fuerza(), e = eVerjas(), visible = Math.max(e, 1 - F);
      for (const u of geo.cercadas.slice().sort((a, b) => hondo(a.cx, a.cz) - hondo(b.cx, b.cz))) {
        if (!u.valla) continue;
        const t = (reloj - u.naceHilo2 - T.hilo) / T.valla;
        if (t <= 0) continue;
        // se levanta, se pasa un poco y se asienta
        const sube = t >= 1 ? 1 : 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.16;
        P.valla(u.cx, u.cz, u.y + 0.15, LADO / 2 + 0.1, 0.46 * sube * (1 + 0.1 * e), col.V, visible, { abierta: u.valla === 'remota', parte });
      }
    }

    // rótulos de dimensión: al señalar «dimensiones», al elegir una bandeja o al pasar por encima.
    // Cada uno es una etiqueta prendida al canto delantero de su bandeja.
    function dibujaRotulos() {
      if (cam.k >= 17) return;
      const ocupados = [];
      const lista = geo.bandejas.filter(bj => bj.arriba && bj.a >= 1).map(bj => {
        // en un lienzo estrecho las catorce etiquetas a la vez lo taparían todo: allí sale solo la de la bandeja elegida o tocada
        const v = Math.max(bandejaSel === bj.b.id ? mezSel : 0, encima && encima.tipo === 'bandeja' && encima.id === bj.b.id ? 1 : 0);
        return { bj, v, p: proyecta((bj.x0 + bj.x1) / 2, bj.y - bj.grosor, bj.z1) };
      }).filter(x => x.v > 0.02).sort((a, b) => a.p[1] - b.p[1] || a.p[0] - b.p[0]);
      const tam = (ancho < 520 ? 10.5 : 12) * aumento(), altoEt = tam + 9;
      ctx.font = `800 ${tam}px Manrope, system-ui, sans-serif`;
      for (const { bj, v, p } of lista) {
        const tope = ancho < 520 ? 20 : 40;
        const nombre = bj.b.nombre.length > tope ? bj.b.nombre.slice(0, tope - 1).trimEnd() + '…' : bj.b.nombre;
        const w = ctx.measureText(nombre).width + 19;
        let x = limita(p[0] - w / 2, 4, ancho - w - 4), y = Math.min(p[1] + 3, alto - altoEt - 4);
        // si pisa a otra etiqueta, baja un renglón
        for (let n = 0; n < 6 && ocupados.some(o => x < o[0] + o[2] + 4 && o[0] < x + w + 4 && Math.abs(o[1] - y) < altoEt + 3); n++) y += altoEt + 4;
        ocupados.push([x, y, w]);
        ctx.globalAlpha = v;
        ctx.save();
        ctx.shadowColor = 'rgba(16,35,63,.22)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
        ctx.beginPath(); ctx.roundRect(x, y, w, altoEt, 5); ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.restore();
        ctx.beginPath(); ctx.roundRect(x, y, w, altoEt, 5); ctx.strokeStyle = mezcla(bj.b.color, '#ffffff', 0.45); ctx.lineWidth = 1; ctx.stroke();
        ctx.beginPath(); ctx.roundRect(x + 4, y + 4, 4, altoEt - 8, 2); ctx.fillStyle = bj.b.color; ctx.fill();
        texto(nombre, x + 13, y + altoEt / 2 + 0.5, { alinea: 'left', tam, peso: 800, color: oscuro(bj.b.color, 0.4) });
        ctx.globalAlpha = 1;
      }
    }

    // El nombre de cada planta, escrito en el suelo delante de su bandeja y siguiendo su canto: siempre a la vista
    // y sin tapar nada. Solo cuando el dibujo es lo bastante grande para leerlo.
    function dibujaNombres(arriba) {
      if (cam.k < 17) return;
      const aparece = suave((reloj - geo.despegue) / 400);
      if (aparece <= 0) return;
      // segunda pasada, ya con los hilos de la petición de arranque dibujados: el nombre se repite encima, con halo
      const eR = Math.max(eArranque(), eVerjas());
      if (arriba && eR < 0.02) return;
      // al contar una cifra, cada bandeja dice delante de su nombre cuánto hay en ella: las catorce suman la cifra
      const clave = ['cap', 'P', 'S', 'H', 'ADR', 'R', 'V'].reduce((a, k) => mez[k] > mez[a] ? k : a, 'cap'), mc = mez[clave];
      const tinta = clave === 'cap' ? '#3d5a80' : col[clave];
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), sp = Math.sin(cam.pitch);
      const nx = Math.hypot(cy, sy * sp), nz = Math.hypot(sy, cy * sp);
      const ux = [cy / nx, sy * sp / nx], uz = [-sy / nz, cy * sp / nz];
      const tam = limita(cam.k * 0.46, 10.5, 15 * aumento()), renglon = tam * 1.1;
      ctx.font = `800 ${tam}px Manrope, system-ui, sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      for (const bj of geo.bandejas) {
        const e = Math.max(mez.dim, bandejaSel === bj.b.id ? mezSel : 0, encima && encima.tipo === 'bandeja' && encima.id === bj.b.id ? 1 : 0);
        const o = proyecta(bj.x0 + 0.06, bj.y - bj.grosor, bj.z1 + 0.32);
        const tope = Math.min((bj.limite - bj.x0) * cam.k * nx, (ancho - 6 - o[0]) / Math.max(0.3, ux[0]));
        const cuantas = clave === 'R' ? bj.cuenta.R2 : bj.cuenta[clave];
        const cifra = mc > 0.02 && cuantas ? String(cuantas) : '';
        const sangria = cifra ? ctx.measureText(cifra).width + tam * 0.5 : 0;
        const renglones = []; let r = '';
        for (const w of bj.b.nombre.split(' ')) {
          const prueba = r ? r + ' ' + w : w;
          if (r && ctx.measureText(prueba).width > tope - (renglones.length ? 0 : sangria)) { renglones.push(r); r = w; } else r = prueba;
        }
        renglones.push(r);
        const a = aparece * lerp(0.82, 1, e) * (arriba ? eR : 1);
        ctx.save();
        ctx.transform(ux[0], ux[1], uz[0], uz[1], o[0], o[1]);
        if (arriba) {
          ctx.globalAlpha = a; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(246,248,251,.95)';
          if (cifra) ctx.strokeText(cifra, 0, 0);
          renglones.slice(0, 3).forEach((t, i) => ctx.strokeText(t, i ? 0 : sangria, i * renglon));
        }
        if (cifra) { ctx.globalAlpha = a * mc; ctx.fillStyle = oscuro(tinta, 0.08); ctx.fillText(cifra, 0, 0); }
        ctx.globalAlpha = a;
        ctx.fillStyle = oscuro(bj.b.color, lerp(0.22, 0.42, e));
        renglones.slice(0, 3).forEach((t, i) => ctx.fillText(t, i ? 0 : sangria, i * renglon));
        ctx.restore();
      }
    }

    function dibujaNumeros() {
      if (cam.k >= 17) return;
      const aparece = suave((reloj - geo.despegue) / 400);
      if (aparece <= 0) return;
      const r = limita(cam.k * 0.95, 7.5, 10);
      for (const bj of geo.bandejas) {
        const p = proyecta((bj.x0 + bj.x1) / 2, bj.y - bj.grosor, bj.z1);
        ctx.globalAlpha = aparece;
        ctx.beginPath(); ctx.arc(p[0], p[1] + r + 3, r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = bj.b.color; ctx.stroke();
        texto(String(bj.ordinal), p[0], p[1] + r + 3.5, { tam: r * 1.15, peso: 800, color: oscuro(bj.b.color, 0.35) });
        ctx.globalAlpha = 1;
      }
    }

    function dibuja() {
      ctx.clearRect(0, 0, ancho, alto);
      zonas = [];
      if (!geo) return;
      posa(); encuadra(); calculaVe();
      modoNombres = reloj >= geo.despegue ? (cam.k < 17 ? 'numeros' : 'suelo') : modoNombres;
      const centroHondo = bj => hondo((bj.x0 + bj.x1) / 2 + bj.dx, (bj.z0 + bj.z1) / 2 + bj.dz);
      const porPieza = (a, b) => (hondo(a.casa.cx + a.casa.bj.dx, a.casa.cz + a.casa.bj.dz) - hondo(b.casa.cx + b.casa.bj.dx, b.casa.cz + b.casa.bj.dz)) || (a.nivel - b.nivel);
      const porLosa = (a, b) => hondo(a.cx, a.cz) - hondo(b.cx, b.cz);
      if (reloj < geo.despegue) {
        // montado o en vuelo: de abajo arriba, cada planta con lo suyo, como en el edificio
        const bandejas = geo.bandejas.slice().sort((a, b) => (a.y + a.dy) - (b.y + b.dy) || centroHondo(a) - centroHondo(b));
        for (const bj of bandejas) {
          dibujaBandeja(bj);
          bj.losas.slice().sort(porLosa).forEach(dibujaLosa);
          bj.piezas.slice().sort(porPieza).forEach(dibujaPieza);
        }
        return;
      }
      const bandejas = geo.bandejas.slice().sort((a, b) => centroHondo(a) - centroHondo(b));
      bandejas.forEach(dibujaBandeja);
      dibujaNombres();
      for (const bj of bandejas) bj.losas.slice().sort(porLosa).forEach(dibujaLosa);
      hilosArranque(false);
      dibujaVallas('atras');
      geo.piezas.slice().sort(porPieza).forEach(dibujaPieza);
      dibujaVallas('delante');
      dibujaHoja();
      hilosArranque(true);
      hilosVerjas();
      dibujaNombres(true);
      dibujaNumeros();
      dibujaRotulos();
    }

    function cuenta() {
      if (!geo) return;
      const fin = destino >= reloj && reloj >= finDe();
      const c = { dim: 0, cap: 0, P: 0, S: 0, H: 0, ADR: 0,
        R: geo.anilladas.filter(u => reloj >= u.naceHilo + T.hilo).length + geo.cercadas.filter(u => u.nueva && reloj >= u.naceHilo2 + T.hilo).length,
        V: geo.cercadas.filter(u => u.valla && reloj >= u.naceHilo2 + T.hilo + T.valla * 0.6).length };
      for (const bj of geo.bandejas) { if (reloj >= bj.sale + T.vuelo * 0.5) c.dim++; c.cap += Math.round(bj.losas.length * limita((reloj - bj.sale - T.vuelo * 0.5) / (T.vuelo * 0.5), 0, 1)); }
      for (const q of geo.piezas) if (reloj >= q.nace + T.sube * 0.5) c[q.p.tipo]++;
      const firma = JSON.stringify(c) + fin;
      if (firma !== ultimaCuenta) { ultimaCuenta = firma; if (contando) emite('cuenta', Object.assign({ fin }, c)); }
      if (fin) contando = false;
    }

    function cuadro(ahora) {
      let sigue = false;
      const dt = ultimo === null ? 16 : Math.min(48, ahora - ultimo); ultimo = ahora;
      if (geo && reloj !== destino) {
        if (quieto) reloj = destino;
        else { const paso = dt * ritmo; reloj = destino > reloj ? Math.min(destino, reloj + paso) : Math.max(destino, reloj - paso); }
        if (reloj !== destino) sigue = true;
      }
      const acerca = (v, a) => (quieto || Math.abs(a - v) < 0.004) ? a : (sigue = true, v + (a - v) * 0.2);
      for (const k of Object.keys(mez)) mez[k] = acerca(mez[k], foco === k ? 1 : 0);
      mezSel = acerca(mezSel, bandejaSel ? 1 : 0);
      mezRes = acerca(mezRes, resaltados && pideRes ? 1 : 0);
      if (!pideRes && mezRes === 0) resaltados = null;
      dibuja(); cuenta();
      // se avisa al final, con el bucle ya cerrado: quien escucha suele pedir otro dibujo (un foco, por ejemplo)
      const llegada = geo && avisa && reloj === destino ? avisa : null;
      if (llegada) avisa = null;
      if (sigue) requestAnimationFrame(cuadro); else animando = false;
      if (llegada) emite(llegada);
      if (geo && modoNombres !== modoAvisado) { modoAvisado = modoNombres; emite('nombres', { modo: modoNombres, orden: geo.bandejas.map(bj => bj.b.id) }); }
    }
    let avisa = null;   // 'montado' o 'desmontado': se avisa una vez, al llegar
    let pideRes = false; // hay capacidades resaltadas (al quitarlas, el conjunto se conserva mientras se apaga el efecto)

    function dimensiona() {
      [ancho, alto] = ajusta(lienzo, ctx);
      if (!ancho || !alto) return;
      if (!geo || formaDe() !== geo.forma) dispone();
      pide();
    }

    // ---------- interacción ----------
    let arrastre = null;
    const punto = e => { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    function golpea(p) { for (let i = zonas.length - 1; i >= 0; i--) if (dentro(p, zonas[i].poly)) return zonas[i]; return null; }
    function ponEncima(z, p) {
      const antes = encima ? encima.tipo + encima.id : '', ahora = z ? z.tipo + z.id : '';
      encima = z;
      if (antes !== ahora) pide();
      emite('hover', z ? { zona: z, x: p[0], y: p[1] } : null);
    }
    const enSuelo = () => geo && reloj >= geo.despegue && destino > 0;
    lienzo.addEventListener('pointerdown', e => {
      arrastre = { ini: punto(e), ult: punto(e), mov: false, tactil: e.pointerType === 'touch', mover: e.shiftKey || e.button === 2 };
      if (!arrastre.tactil) lienzo.setPointerCapture(e.pointerId);
    });
    lienzo.addEventListener('pointermove', e => {
      const p = punto(e);
      if (!arrastre) { const z = enSuelo() ? golpea(p) : null; lienzo.style.cursor = z ? 'pointer' : 'grab'; ponEncima(z, p); return; }
      const dx = p[0] - arrastre.ult[0], dy = p[1] - arrastre.ult[1];
      if (!arrastre.mov && Math.hypot(p[0] - arrastre.ini[0], p[1] - arrastre.ini[1]) > 5) { arrastre.mov = true; ponEncima(null, p); }
      if (!arrastre.mov || !enSuelo()) return;
      arrastre.ult = p;
      if (arrastre.mover) { mano.px += dx; mano.py += dy; }
      else {
        const base = camSuelo();
        mano.yaw = limita(base.yaw + mano.yaw + dx * 0.006, -1.25, -0.04) - base.yaw;
        if (!arrastre.tactil) mano.pitch = limita(base.pitch + mano.pitch + dy * 0.005, 0.28, 1.2) - base.pitch;
      }
      lienzo.style.cursor = 'grabbing';
      pide();
    });
    lienzo.addEventListener('pointerup', e => {
      const a = arrastre; arrastre = null;
      if (a && !a.mov && enSuelo()) emite('select', golpea(punto(e)));
    });
    lienzo.addEventListener('pointercancel', () => { arrastre = null; });
    lienzo.addEventListener('pointerleave', () => { if (!arrastre) ponEncima(null, [0, 0]); });
    lienzo.addEventListener('contextmenu', e => e.preventDefault());
    lienzo.addEventListener('wheel', e => {
      if (!enSuelo()) return;
      e.preventDefault();
      const p = punto(e), f = Math.exp(-e.deltaY * 0.0015), z = limita(mano.zoom * f, 1, 6), r = z / mano.zoom;
      const cx = p[0] - ancho / 2, cy = p[1] - alto / 2;
      mano.px = cx - (cx - mano.px) * r; mano.py = cy - (cy - mano.py) * r; mano.zoom = z;
      if (z === 1) { mano.px = 0; mano.py = 0; }
      pide();
    }, { passive: false });
    lienzo.addEventListener('dblclick', () => { Object.assign(mano, { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 }); pide(); });

    new ResizeObserver(dimensiona).observe(lienzo);

    const api = {
      on(n, f) { (oyentes[n] = oyentes[n] || []).push(f); },
      datos(d) { datos = d; geo = null; dispone(); pide(); },
      foco(k) { if (foco !== (k || null)) { foco = k || null; pide(); } },
      resaltados(r) { if (r && r.size) { resaltados = r; pideRes = true; } else pideRes = false; pide(); },
      elegido(id) { elegido = id || null; pide(); },
      bandeja(id) { bandejaSel = id || null; pide(); },
      textos(t) { textos = Object.assign({}, textos, t); pide(); },
      // desmonta({ contar, desdeCero, yaHecho }): las plantas bajan al suelo y las piezas se levantan
      desmonta(o) {
        o = o || {};
        if (!geo) { pendiente = o; return; }
        if (o.instante !== undefined) { reloj = destino = Math.min(o.instante, finDe()); contando = true; ultimaCuenta = ''; avisa = null; pide(); return; }
        if (o.desdeCero) reloj = 0;
        if (o.yaHecho) reloj = finDe();
        contando = !!o.contar && !quieto && !o.yaHecho; ultimaCuenta = '';
        destino = finDe(); ritmo = 1; avisa = 'desmontado';
        pide();
      },
      monta() {
        pendiente = null; contando = false; destino = 0; ritmo = 3; avisa = 'montado';
        Object.assign(mano, { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 });
        encima = null; pide();
      },
      zoom(d) { mano.zoom = limita(mano.zoom * (d > 0 ? 1.3 : 1 / 1.3), 1, 6); if (mano.zoom === 1) { mano.px = 0; mano.py = 0; } pide(); },
      encuadra() { Object.assign(mano, { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0 }); pide(); },
      desmontado: () => !!geo && reloj >= finDe(),
      redibuja: pide
    };
    return api;
  }

  // ---------- muestras: un ejemplar de lo que cuenta cada cifra, dibujado con el mismo pintor ----------
  Despiece.muestra = function (lienzo, clave, col) {
    const ctx = lienzo.getContext('2d');
    const [ancho, alto] = ajusta(lienzo, ctx);
    if (!ancho) return;
    const cam = { yaw: -0.55, pitch: 0.5, k: alto * 0.58, px: 0, py: alto * 0.1 };
    const P = pintor(ctx, cam, () => [ancho, alto]);
    const marino = '#3d5a80';
    ctx.clearRect(0, 0, ancho, alto);
    if (clave === 'cap') {
      // una losa maciza y, al lado, un hueco
      P.rombo(0.62, -0.1, 0.01, 0.37, '#ffffff', '#8f9bb0', 1.4);
      ctx.save(); ctx.shadowColor = 'rgba(16,35,63,.2)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      P.caja(-0.82, -0.47, -0.08, 0.27, 0, 0.18, marino, { tapa: '#b4c0d4', lateral: s => oscuro('#b4c0d4', 0.22 + s * 0.5), trazo: '#ffffff' });
      ctx.restore();
    } else if (clave === 'dim') {
      // una planta: su bandeja con unas cuantas losas
      cam.k = alto * 0.36; cam.py = alto * 0.04;
      ctx.save(); ctx.shadowColor = 'rgba(16,35,63,.2)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      P.caja(-1.45, -0.95, 1.45, 0.95, -0.2, 0, marino, { tapa: claro(marino, 0.82), lateral: s => claro(marino, 0.3 - s * 0.6), trazo: oscuro(marino, 0.05), grosor: 1.2 });
      ctx.restore();
      [[-0.92, -0.42, 1], [-0.0, -0.42, 1], [0.92, -0.42, 1], [-0.92, 0.42, 1], [0, 0.42, 0], [0.92, 0.42, 0]].forEach(([x, z, llena]) => {
        if (llena) P.caja(x - 0.34, z - 0.34, x + 0.34, z + 0.34, 0, 0.13, marino, { tapa: claro(marino, 0.45), lateral: s => claro(marino, 0.25 - s * 0.5), trazo: '#ffffff' });
        else P.rombo(x, z, 0.01, 0.34, '#ffffff', claro(marino, 0.3), 1);
      });
    } else if (clave === 'V') {
      // una capacidad con su valla
      cam.k = alto * 0.5; cam.py = alto * 0.2;
      ctx.save(); ctx.shadowColor = 'rgba(16,35,63,.2)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      P.caja(-0.4, -0.4, 0.4, 0.4, 0, 0.16, marino, { tapa: '#b4c0d4', lateral: s => oscuro('#b4c0d4', 0.22 + s * 0.5), trazo: '#ffffff' });
      ctx.restore();
      P.valla(0, 0, 0.16, 0.52, 0.5, col.V, 1);
    } else if (clave === 'R') {
      // la petición de arranque y una capacidad ya marcada
      cam.k = alto * 0.3; cam.py = alto * 0.06;
      ctx.save(); ctx.shadowColor = 'rgba(16,35,63,.2)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      P.pliego(-0.25, -0.2, 0.55, 1.35, 0.95, col.R, { filas: 5 });
      ctx.restore();
      const a = P.proyecta(0.6, 0.55, 0.75), b = P.proyecta(1.25, 0, 1.45);
      P.linea(a, b, col.R, 1.4);
      P.marca(b, alto * 0.13, col.R, 1);
    } else {
      cam.k = alto * (clave === 'H' ? 0.66 : 0.74); cam.py = alto * (clave === 'H' ? 0.36 : clave === 'S' ? 0.12 : 0.04);
      ctx.save(); ctx.shadowColor = 'rgba(16,35,63,.22)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
      P.pieza(clave, 0, 0, 0, clave === 'H' ? 0.36 : 0.44, { color: col[clave] });
      ctx.restore();
    }
  };

  window.Despiece = Despiece;
})();
