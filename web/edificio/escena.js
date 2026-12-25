// Motor de la escena: proyección 3D ortográfica dibujada en Canvas 2D, sin dependencias.
// Recibe un modelo de plantas con bloques y emite 'select' y 'hover'.
(function () {
  'use strict';
  const W = 26, D = 11, MARGEN = 0.8;
  const TAU = Math.PI * 2;

  function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mezcla(h, con, t) { const a = hexRgb(h), b = hexRgb(con); return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')'; }
  const claro = (h, t) => mezcla(h, '#ffffff', t);
  function translucido(h, t, a) { const c = hexRgb(h).map(v => Math.round(v + (255 - v) * t)); return `rgba(${c.join(',')},${a})`; }
  const oscuro = (h, t) => mezcla(h, '#0b1220', t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));

  function dentro(p, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }

  function Escena(lienzo, opciones) {
    const ctx = lienzo.getContext('2d');
    const oyentes = {};
    const cam = { yaw: -0.62, pitch: 0.46, k: 20, px: 0, py: 0, sep: 2.8 };
    const obj = Object.assign({}, cam);
    let modelo = { plantas: [] };
    // soloTipo ('P' | 'S' | 'H' | null) deja en color solo las piezas de ese tipo; unidades (true | false) dibuja cada
    // capacidad como una losa lisa, todas iguales. Los usa la portada cuando se señala una de las seis cifras.
    let estado = { vista: 'edificio', foco: null, sel: null, resaltados: null, hover: null, soloTipo: null, unidades: false };
    let zonas = [];
    let ancho = 0, alto = 0, sucio = true, animando = false, encuadrado = false;
    const colores = opciones.colores;

    function emite(n, v) { (oyentes[n] || []).forEach(f => f(v)); }

    function dimensiona() {
      const r = lienzo.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = r.width; alto = r.height;
      lienzo.width = Math.round(ancho * dpr); lienzo.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pide();
    }

    function pide() { sucio = true; if (!animando) { animando = true; requestAnimationFrame(cuadro); } }

    function cuadro() {
      if (!encuadrado && ancho && modelo.plantas.length) { encuadrado = true; encuadra(true); }
      let mueve = false;
      for (const k of ['yaw', 'pitch', 'k', 'px', 'py', 'sep']) {
        const d = obj[k] - cam[k];
        if (Math.abs(d) > (k === 'k' ? 0.01 : 0.0008)) { cam[k] += d * 0.2; mueve = true; } else cam[k] = obj[k];
      }
      if (mueve || sucio) { dibuja(); sucio = false; }
      if (mueve) requestAnimationFrame(cuadro); else animando = false;
    }

    // ---------- geometría ----------
    function plantasVisibles() {
      if (estado.vista !== 'edificio' && estado.foco) return modelo.plantas.filter(p => p.id === estado.foco);
      return modelo.plantas;
    }
    function alturaDe(p, lista, sep) {
      if (lista.length === 1) return 0;
      const i = lista.indexOf(p), mitad = (lista.length - 1) / 2;
      return (i - mitad) * sep;
    }
    function proyecta(x, y, z, c) {
      c = c || cam;
      const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
      const xr = x * cy - z * sy, zr = x * sy + z * cy;
      return [ancho / 2 + c.px + xr * c.k, alto / 2 + c.py + (-y * cp + zr * sp) * c.k, zr];
    }

    function maqueta(planta) {
      if (planta._bloques && planta._n === planta.bloques.length) return planta._bloques;
      const n = planta.bloques.length;
      const wa = W - 2 * MARGEN, da = D - 2 * MARGEN;
      const cols = Math.max(1, Math.ceil(Math.sqrt(n * wa / da)));
      const filas = Math.max(1, Math.ceil(n / cols));
      const celda = Math.min(wa / cols, da / filas);
      const x0 = -cols * celda / 2, z0 = -filas * celda / 2;
      planta._bloques = planta.bloques.map((b, i) => {
        const c = i % cols, f = Math.floor(i / cols);
        const lado = celda * 0.7;
        const cx = x0 + (c + 0.5) * celda, cz = z0 + (f + 0.5) * celda;
        return { b, x0: cx - lado / 2, x1: cx + lado / 2, z0: cz - lado / 2, z1: cz + lado / 2, lado };
      });
      planta._n = n;
      return planta._bloques;
    }

    // ---------- dibujo ----------
    function poligono(pts, relleno, trazo, grosor, discontinuo) {
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.closePath();
      if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
      if (trazo) {
        ctx.strokeStyle = trazo; ctx.lineWidth = grosor || 1;
        if (discontinuo) ctx.setLineDash(discontinuo);
        ctx.stroke(); ctx.setLineDash([]);
      }
    }

    function caja(x0, z0, x1, z1, y0, y1, color, o) {
      o = o || {};
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      const caras = [];
      const lados = [
        { n: [0, -1], p: [[x0, z0], [x1, z0]] },
        { n: [1, 0], p: [[x1, z0], [x1, z1]] },
        { n: [0, 1], p: [[x1, z1], [x0, z1]] },
        { n: [-1, 0], p: [[x0, z1], [x0, z0]] }
      ];
      for (const l of lados) {
        const vis = l.n[0] * sy + l.n[1] * cy;
        if (vis <= 0.001) continue;
        const [a, b] = l.p;
        const pts = [proyecta(a[0], y0, a[1]), proyecta(b[0], y0, b[1]), proyecta(b[0], y1, b[1]), proyecta(a[0], y1, a[1])];
        const sombra = l.n[0] !== 0 ? 0.22 : 0.36;
        poligono(pts, o.lateral ? o.lateral(sombra) : oscuro(color, sombra), o.trazoLado || null, 0.6);
        caras.push(pts);
      }
      const arriba = [proyecta(x0, y1, z0), proyecta(x1, y1, z0), proyecta(x1, y1, z1), proyecta(x0, y1, z1)];
      poligono(arriba, o.tapa || color, o.trazo || null, o.grosor || 0.8, o.discontinuo);
      caras.push(arriba);
      return { caras, arriba };
    }

    function prisma(cx, cz, r, y0, y1, color, lados) {
      const pts = [];
      for (let i = 0; i < lados; i++) { const a = i / lados * TAU + Math.PI / lados; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); }
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      const caras = [];
      for (let i = 0; i < lados; i++) {
        const a = pts[i], b = pts[(i + 1) % lados];
        const nx = (a[0] + b[0]) / 2 - cx, nz = (a[1] + b[1]) / 2 - cz;
        if (nx * sy + nz * cy <= 0) continue;
        const q = [proyecta(a[0], y0, a[1]), proyecta(b[0], y0, b[1]), proyecta(b[0], y1, b[1]), proyecta(a[0], y1, a[1])];
        poligono(q, oscuro(color, 0.18 + 0.18 * Math.abs(nx / r)), null);
        caras.push(q);
      }
      const tapa = pts.map(p => proyecta(p[0], y1, p[1]));
      poligono(tapa, color, oscuro(color, 0.3), 0.8);
      caras.push(tapa);
      return { caras, arriba: tapa };
    }

    // en un lienzo grande los rótulos crecen con él y los nombres de planta se escriben enteros
    const aumento = () => ancho > 900 ? Math.min(1.7, Math.max(1, alto / 650)) : 1;
    const hondoRotulo = () => ancho > 900 ? 226 * aumento() : ancho > 560 ? 168 : 104;
    function texto(t, x, y, o) {
      o = o || {};
      ctx.font = `${o.peso || 700} ${o.tam || 12}px Manrope, system-ui, sans-serif`;
      ctx.textAlign = o.alinea || 'center'; ctx.textBaseline = 'middle';
      if (o.halo) { ctx.lineWidth = 3; ctx.strokeStyle = o.halo; ctx.strokeText(t, x, y); }
      ctx.fillStyle = o.color || '#10233f'; ctx.fillText(t, x, y);
    }

    function centro(pts) { let x = 0, y = 0; pts.forEach(p => { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }

    function dibuja() {
      ctx.clearRect(0, 0, ancho, alto);
      zonas = [];
      const lista = plantasVisibles();
      const sep = estado.vista === 'edificio' ? cam.sep : 0;

      // pilares de esquina
      if (estado.vista === 'edificio' && lista.length > 1) {
        const yb = alturaDe(lista[0], lista, sep), yt = alturaDe(lista[lista.length - 1], lista, sep);
        ctx.setLineDash([3, 5]); ctx.strokeStyle = 'rgba(40,60,90,.22)'; ctx.lineWidth = 1;
        for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]]) {
          const a = proyecta(x, yb, z), b = proyecta(x, yt, z);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      const etiquetas = [];
      for (const p of lista) {
        const y = alturaDe(p, lista, sep);
        const atenua = estado.vista === 'edificio' && estado.foco && estado.foco !== p.id;
        ctx.globalAlpha = atenua ? 0.2 : 1;
        const elegido = estado.foco === p.id;
        const grosorPlaca = p.tipo === 'oficio' ? 0.32 : 0.2;
        const placa = caja(-W / 2, -D / 2, W / 2, D / 2, y - grosorPlaca, y, p.color, {
          tapa: p.tipo === 'base' ? 'rgba(205,212,223,.95)' : translucido(p.color, p.tipo === 'oficio' ? 0.78 : 0.86, p.tipo === 'oficio' ? 0.86 : 0.62),
          lateral: s => p.tipo === 'base' ? mezcla('#9aa6b6', '#0b1220', s * 0.6) : claro(p.color, 0.45 - s * 0.6),
          trazo: elegido ? oscuro(p.color, 0.2) : claro(p.color, 0.35), grosor: elegido ? 2.2 : 1
        });
        if (!atenua) zonas.push({ tipo: 'planta', id: p.id, poly: placa.arriba });

        if (p.tipo === 'base') dibujaBase(p, y, atenua);
        else dibujaBloques(p, y, atenua);

        if (estado.vista === 'edificio') {
          const esquinas = placa.arriba;
          let izq = esquinas[0]; esquinas.forEach(c => { if (c[0] < izq[0]) izq = c; });
          etiquetas.push({ p, x: izq[0], y: izq[1], atenua });
        }
        ctx.globalAlpha = 1;
      }

      // etiquetas de planta con línea guía
      if (estado.vista === 'edificio' && ancho >= 300) {
        const xEt = Math.max(8, Math.min(...etiquetas.map(e => e.x)) - hondoRotulo());
        const u = aumento();
        let ultimoY = -Infinity, ultimoDos = false;
        for (const e of etiquetas.slice().reverse()) {
          // en un lienzo estrecho los nombres largos se parten en dos líneas en vez de cortarse con «…»
          const estrecho = ancho < 560;
          const dos = ancho <= 900 && e.p.etiqueta.length > (estrecho ? 15 : 22) && e.p.etiqueta.includes(' ');
          const hueco = (dos || ultimoDos ? (estrecho ? 22 : 25) : (estrecho ? 17 : 19)) * u;
          let ey = e.y; if (ey < ultimoY + hueco) ey = ultimoY + hueco;
          ultimoY = ey; ultimoDos = dos;
          ctx.globalAlpha = e.atenua ? 0.35 : 1;
          ctx.strokeStyle = claro(e.p.color, 0.3); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(xEt + hondoRotulo() - 18, ey); ctx.lineTo(e.x - 4, e.y); ctx.stroke();
          ctx.fillStyle = e.p.color; ctx.fillRect(xEt, ey - (dos ? 12 : 8) * u, 3 * u, (dos ? 24 : 16) * u);
          const estilo = { alinea: 'left', tam: (e.p.tipo === 'base' ? 12.5 : 11.5) * u * (estrecho ? 0.86 : 1), peso: e.p.tipo === 'base' ? 800 : 700, color: e.p.tipo === 'base' ? '#10233f' : oscuro(e.p.color, 0.35), halo: 'rgba(255,255,255,.9)' };
          let lineas = [e.p.etiqueta];
          if (dos) {
            const palabras = e.p.etiqueta.split(' '); let corte = 1, mejor = Infinity;
            for (let n = 1; n < palabras.length; n++) { const d = Math.abs(palabras.slice(0, n).join(' ').length - palabras.slice(n).join(' ').length); if (d < mejor) { mejor = d; corte = n; } }
            lineas = [palabras.slice(0, corte).join(' '), palabras.slice(corte).join(' ')];
            estilo.tam = 10.5 * u * (estrecho ? 0.88 : 1);
          }
          let w = 0;
          lineas.forEach((l, n) => {
            texto(l, xEt + 8 * u, dos ? ey + (n ? 6 : -6) * u : ey, estilo);
            w = Math.max(w, ctx.measureText(l).width);
          });
          const alt = dos ? 17 : 10;
          zonas.push({ tipo: 'planta', id: e.p.id, poly: [[xEt, ey - alt * u], [xEt + 12 * u + w, ey - alt * u], [xEt + 12 * u + w, ey + alt * u], [xEt, ey + alt * u]] });
          ctx.globalAlpha = 1;
        }
      }
    }

    function dibujaBase(p, y, atenua) {
      const gris = '#4a5870';
      const piezas = p.modulos || [];
      const zs = [], etq = [];
      const sitio = [[-8.4, 0], [-2.8, 0], [2.8, 0], [8.4, 0]];
      piezas.forEach((m, i) => {
        const [cx, cz] = sitio[i] || [0, 0];
        let r;
        if (i === 0) {
          r = caja(cx - 1.9, cz - 0.25, cx + 1.9, cz + 0.25, y, y + 2.2, '#34405a', { tapa: '#56637c' });
          caja(cx - 1.6, cz + 0.25, cx + 1.6, cz + 0.27, y + 0.3, y + 2.0, '#bcd3f0', { tapa: '#bcd3f0' });
        } else if (i === 1) r = caja(cx - 1.1, cz - 1.1, cx + 1.1, cz + 1.1, y, y + 1.6, gris, { tapa: '#7d8aa0' });
        else if (i === 2) r = prisma(cx, cz, 1.3, y, y + 1.7, '#5d6b84', 12);
        else {
          r = caja(cx - 1.3, cz - 1.0, cx + 1.3, cz + 1.0, y, y + 0.35, gris, { tapa: '#b3bcc9' });
          caja(cx - 1.2, cz - 0.9, cx + 1.2, cz + 0.9, y + 0.45, y + 0.8, gris, { tapa: '#b3bcc9' });
          r = caja(cx - 1.1, cz - 0.8, cx + 1.1, cz + 0.8, y + 0.9, y + 1.25, gris, { tapa: '#b3bcc9' });
        }
        const c = centro(r.arriba);
        etq.push([m, c]);
        if (!atenua) zs.push(r);
      });
      etq.forEach(([m, c]) => texto(m, c[0], c[1] - 16, { tam: 11.5 * aumento(), color: '#2b3850', halo: 'rgba(255,255,255,.92)' }));
      if (!atenua) zs.forEach(r => r.caras.forEach(poly => zonas.push({ tipo: 'planta', id: p.id, poly })));
    }

    function dibujaBloques(p, y, atenua) {
      const bloques = maqueta(p).slice();
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      bloques.sort((a, b) => (((a.x0 + a.x1) / 2) * sy + ((a.z0 + a.z1) / 2) * cy) - (((b.x0 + b.x1) / 2) * sy + ((b.z0 + b.z1) / 2) * cy));
      const res = estado.resaltados;
      for (const q of bloques) {
        const b = q.b;
        const apagado = res && !res.has(b.id);
        const sel = estado.sel === b.id, hov = estado.hover === b.id;
        ctx.globalAlpha = atenua ? 0.2 : apagado ? 0.16 : 1;
        let caras = [], arriba;
        if (estado.unidades) {
          // todas las capacidades como unidades iguales, con pieza o sin ella
          const hueco = !b.segs.length;
          const r = caja(q.x0, q.z0, q.x1, q.z1, y, y + (hueco ? 0.05 : 0.16), p.color, {
            tapa: hueco ? claro(p.color, 0.78) : claro(p.color, hov ? 0.05 : 0.22), lateral: s => hueco ? claro(p.color, 0.5) : oscuro(p.color, s * 0.5),
            trazo: sel ? '#0b1220' : hueco ? oscuro(p.color, 0.05) : 'rgba(255,255,255,.7)', grosor: sel ? 2.4 : 1, discontinuo: hueco && !sel ? [3, 2] : null
          });
          caras = r.caras; arriba = r.arriba;
        } else if (!b.segs.length) {
          const r = caja(q.x0, q.z0, q.x1, q.z1, y, y + 0.05, p.color, {
            tapa: claro(p.color, sel || hov ? 0.55 : 0.78), lateral: () => claro(p.color, 0.5),
            trazo: sel ? '#0b1220' : oscuro(p.color, 0.05), grosor: sel ? 2.4 : 1, discontinuo: sel ? null : [3, 2]
          });
          caras = r.caras; arriba = r.arriba;
        } else {
          const h = Math.min(0.32, 1.7 / b.segs.length);
          let y0 = y;
          b.segs.forEach((s, i) => {
            const col = estado.soloTipo && s.replace(/p$/, '') !== estado.soloTipo ? '#d3d9e2' : colores[s];   // con soloTipo, las demás piezas en gris
            const ultimo = i === b.segs.length - 1;
            const r = caja(q.x0, q.z0, q.x1, q.z1, y0, y0 + h, col, {
              tapa: ultimo ? (hov ? claro(col, 0.25) : col) : col,
              trazo: ultimo ? (sel ? '#0b1220' : 'rgba(255,255,255,.55)') : null, grosor: sel ? 2.4 : 0.8
            });
            caras.push(...r.caras); arriba = r.arriba; y0 += h;
          });
        }
        if (b.arranque && !estado.unidades) {
          const c = centro(arriba);
          const r = Math.max(3.2, Math.min(7, q.lado * cam.k * 0.2));
          ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU);
          ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = colores.R; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(c[0] - r * 0.45, c[1]); ctx.lineTo(c[0] - r * 0.1, c[1] + r * 0.38); ctx.lineTo(c[0] + r * 0.5, c[1] - r * 0.4);
          ctx.strokeStyle = colores.R; ctx.lineWidth = 1.6; ctx.stroke();
        }
        if (arriba && (sel || (estado.vista !== 'edificio' && !apagado))) {
          const c = centro(arriba);
          const max = Math.max(40, q.lado * cam.k * 1.35);
          ctx.font = `700 ${(sel ? 12 : 10.5) * aumento()}px Manrope, system-ui, sans-serif`;
          let t = b.nombre;
          if (!sel) while (t.length > 4 && ctx.measureText(t).width > max) t = t.slice(0, -2);
          if (t !== b.nombre) t = t.replace(/\s*\S?$/, '') + '…';
          texto(t, c[0], c[1] + (sel ? -18 : q.lado * cam.k * 0.42 + 8), { tam: (sel ? 12 : 10.5) * aumento(), color: '#0b1220', halo: 'rgba(255,255,255,.95)' });
        }
        if (!atenua && !apagado) caras.forEach(poly => zonas.push({ tipo: 'bloque', id: b.id, planta: p.id, poly }));
      }
      ctx.globalAlpha = 1;
    }

    // ---------- encuadre ----------
    function encuadra(inmediato) {
      const lista = plantasVisibles();
      if (!lista.length || !ancho) return;
      const sep = obj.vista === 'edificio' || estado.vista === 'edificio' ? obj.sep : 0;
      const prueba = { yaw: obj.yaw, pitch: obj.pitch, k: 1, px: 0, py: 0 };
      let mnx = Infinity, mxx = -Infinity, mny = Infinity, mxy = -Infinity;
      for (const p of lista) {
        const y = alturaDe(p, lista, estado.vista === 'edificio' ? sep : 0);
        for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]]) for (const yy of [y - 0.3, y + 2]) {
          const [sx, syy] = proyecta(x, yy, z, prueba);
          mnx = Math.min(mnx, sx - ancho / 2); mxx = Math.max(mxx, sx - ancho / 2);
          mny = Math.min(mny, syy - alto / 2); mxy = Math.max(mxy, syy - alto / 2);
        }
      }
      const margenIzq = estado.vista === 'edificio' && ancho >= 300 ? hondoRotulo() + 7 : 16;
      const disponibleX = ancho - margenIzq - 24, disponibleY = alto - 56;
      const k = Math.min(disponibleX / (mxx - mnx), disponibleY / (mxy - mny));
      obj.k = k;
      obj.px = (margenIzq - 24) / 2 - ((mnx + mxx) / 2) * k;
      obj.py = -((mny + mxy) / 2) * k + 8;
      if (inmediato) Object.assign(cam, { k: obj.k, px: obj.px, py: obj.py });
      pide();
    }

    // ---------- interacción ----------
    const punteros = new Map();
    let arrastre = null;
    function punto(e) { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function golpea(p) {
      for (let i = zonas.length - 1; i >= 0; i--) if (dentro(p, zonas[i].poly)) return zonas[i];
      return null;
    }
    lienzo.addEventListener('pointerdown', e => {
      lienzo.setPointerCapture(e.pointerId);
      punteros.set(e.pointerId, punto(e));
      if (punteros.size === 1) arrastre = { ini: punto(e), ult: punto(e), mov: false, mover: e.shiftKey || e.button === 2 };
      else if (punteros.size === 2) { const [a, b] = [...punteros.values()]; arrastre = { pinza: Math.hypot(a[0] - b[0], a[1] - b[1]), k: obj.k, mov: true }; }
    });
    lienzo.addEventListener('pointermove', e => {
      const p = punto(e);
      if (!arrastre) {
        const z = golpea(p);
        const id = z && z.tipo === 'bloque' ? z.id : null;
        lienzo.style.cursor = z ? 'pointer' : 'grab';
        if (id !== estado.hover) { estado.hover = id; pide(); }
        emite('hover', z ? { zona: z, x: p[0], y: p[1] } : null);
        return;
      }
      punteros.set(e.pointerId, p);
      if (arrastre.pinza) {
        const [a, b] = [...punteros.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        obj.k = cam.k = limita(arrastre.k * d / arrastre.pinza, 2, 400); pide(); return;
      }
      const dx = p[0] - arrastre.ult[0], dy = p[1] - arrastre.ult[1];
      if (!arrastre.mov && Math.hypot(p[0] - arrastre.ini[0], p[1] - arrastre.ini[1]) > 4) { arrastre.mov = true; emite('hover', null); }
      if (!arrastre.mov) return;
      arrastre.ult = p;
      if (arrastre.mover) { obj.px = cam.px += dx; obj.py = cam.py += dy; }
      else if (estado.vista !== 'plano') {
        obj.yaw = cam.yaw += dx * 0.008;
        obj.pitch = cam.pitch = limita(cam.pitch + dy * 0.006, 0.12, Math.PI / 2 - 0.02);
      } else { obj.px = cam.px += dx; obj.py = cam.py += dy; }
      lienzo.style.cursor = 'grabbing';
      pide();
    });
    function suelta(e) {
      const a = arrastre;
      punteros.delete(e.pointerId);
      if (punteros.size === 0) arrastre = null;
      if (a && !a.mov && !a.pinza) {
        const z = golpea(punto(e));
        emite('select', z);
      }
    }
    lienzo.addEventListener('pointerup', suelta);
    lienzo.addEventListener('pointercancel', e => { punteros.delete(e.pointerId); arrastre = null; });
    lienzo.addEventListener('pointerleave', () => { if (estado.hover) { estado.hover = null; pide(); } emite('hover', null); });
    lienzo.addEventListener('contextmenu', e => e.preventDefault());
    lienzo.addEventListener('wheel', e => {
      e.preventDefault();
      const p = punto(e);
      const f = Math.exp(-e.deltaY * 0.0015);
      const k = limita(cam.k * f, 2, 400), r = k / cam.k;
      const cx = p[0] - ancho / 2, cy = p[1] - alto / 2;
      obj.px = cam.px = cx - (cx - cam.px) * r; obj.py = cam.py = cy - (cy - cam.py) * r;
      obj.k = cam.k = k; pide();
    }, { passive: false });

    new ResizeObserver(() => { dimensiona(); encuadra(true); }).observe(lienzo);

    return {
      on(n, f) { (oyentes[n] = oyentes[n] || []).push(f); },
      modelo(m) { modelo = m; modelo.plantas.forEach(p => { p._bloques = null; }); encuadrado = false; pide(); },
      estado(e) {
        const vistaAntes = estado.vista, focoAntes = estado.foco;
        Object.assign(estado, e);
        if (e.vista !== undefined && (e.vista !== vistaAntes || estado.foco !== focoAntes)) {
          if (estado.vista === 'plano') { obj.yaw = 0; obj.pitch = Math.PI / 2 - 0.0005; }
          else if (estado.vista === 'planta') { obj.yaw = -0.55; obj.pitch = 0.95; }
          else if (vistaAntes !== 'edificio') { obj.yaw = -0.62; obj.pitch = 0.46; }
          encuadra();
        }
        pide();
      },
      separacion(s) { obj.sep = s; if (estado.vista === 'edificio') encuadra(); pide(); },
      zoom(d) { obj.k = limita(obj.k * (d > 0 ? 1.25 : 0.8), 2, 400); pide(); },
      encuadra() { encuadra(); },
      redibuja: pide
    };
  }

  window.Escena = Escena;
})();
