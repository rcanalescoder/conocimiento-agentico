// Dónde va cada carpeta y cada fichero en el mapa de «Ficheros». Cada carpeta del primer nivel es una zona; dentro van
// sus ficheros en rejilla y sus subcarpetas, cada una con lo suyo. Las zonas del recorrido del trabajo (de la intención
// al código) ocupan la franja central y las demás se colocan alrededor. Solo calcula: no dibuja ni toca la página.
(function () {
  'use strict';
  const M = { ficha: 140, fichaMax: 220, alto: 56, hueco: 8, borde: 8, bordeZona: 10, rotulo: 27, titulo: 42, entre: 16, flecha: 44, fila: 18, franja: 36, linea: 18 };
  const RECORRIDO = ['intentions/', 'specs/', 'cases/', 'tests/', 'src/'];
  const ANCHAS = [
    [['changes/', 'adr/', 'contracts/'], RECORRIDO, ['docs/', '', '.github/'], ['.claude/', '.agents/', '.codex/', 'throwaway/']],
    [['changes/', 'adr/', 'contracts/'], RECORRIDO, ['docs/'], ['', '.github/', '.claude/', '.agents/', '.codex/', 'throwaway/']],
    [['changes/', 'contracts/'], RECORRIDO, ['docs/', 'adr/'], ['', '.github/', '.claude/', '.agents/', '.codex/', 'throwaway/']]
  ];

  // lo que ocupa cada letra de Manrope en negrita, en centésimas de su tamaño; una letra que no esté cuenta como ancha
  const LETRAS = { 28: ' ilIíì|!’\'·', 30: 'j.,;', 39: 'f:()[]', 43: 'r-', 45: 't/1{}', 54: 'szFLJ7', 57: 'kvxyacáà3E5', 62: 'eéèê2TY48bdgopqóòô69', 66: 'hnuñúüBPVK0RSXZ_A', 73: 'DHNUGCÁÉ', 80: 'OQw…', 90: 'mM' };
  const CABE = new Map(Object.entries(LETRAS).flatMap(([n, letras]) => [...letras].map(c => [c, n / 100])));
  /** Lo que ocupa un texto en negrita de tamaño `tam`, algo por lo alto. Se calcula sin la página: el mapa sale igual en todas partes. */
  const medir = (texto, tam) => [...String(texto)].reduce((n, c) => n + (CABE.get(c) || 0.98), 0) * tam * 1.02;
  /** Parte un texto en renglones de `ancho` como mucho; un nombre de fichero se parte tras un guion, un punto o una llave. */
  function partir(texto, ancho, tam, maximo) {
    const trozos = String(texto).match(/[^\s\-._]+[\-_]?|[._]+[^\s\-._]*[\-_]?|[\-]|\s+/g) || [String(texto)], filas = [''];
    for (const trozo of trozos) {
      const actual = filas[filas.length - 1];
      if (actual && /[^.\s]/.test(trozo) && medir(actual + trozo, tam) > ancho) filas.push(trozo); else filas[filas.length - 1] = (actual + trozo).replace(/^\s+/, '');
    }
    if (filas.length <= maximo) return filas.map(f => f.trimEnd());
    let ultima = filas.slice(maximo - 1).join('').trimEnd();
    while (ultima && medir(ultima + '…', tam) > ancho) ultima = ultima.slice(0, -1);
    return [...filas.slice(0, maximo - 1).map(f => f.trimEnd()), ultima.trimEnd() + '…'];
  }
  const nombreDe = r => r.replace(/\/$/, '').split('/').pop() + (r.endsWith('/') ? '/' : '');

  /** datos = inventario; ancho y alto son los del lienzo en píxeles. Devuelve el tamaño del mapa y el sitio de cada ruta. */
  function disponer(datos, { ancho = 1300, alto = 800 } = {}) {
    // si no cabe con letra que se lea, la frase que explica cada zona cede su sitio a las fichas (sigue en la nota y en la ficha)
    const plan = colocar(datos, ancho, alto, true);
    return plan.columna || Math.min(ancho / plan.ancho, alto / plan.alto) >= 0.53 ? plan : colocar(datos, ancho, alto, false);
  }
  function colocar(datos, ancho, alto, conFrase) {
    const E = datos.entradas, zonaDe = new Map(datos.zonas.map(z => [z.id, z])), carpetas = new Set(E.filter(e => e.ruta.endsWith('/')).map(e => e.ruta));
    const columna = ancho < 620;
    const padre = e => { let r = e.ruta.replace(/\/$/, ''); while (r.includes('/')) { r = r.slice(0, r.lastIndexOf('/')); if (carpetas.has(r + '/')) return r + '/'; } return e.zona; };
    const hijos = new Map();
    for (const e of E) if (e.ruta !== e.zona) { const p = padre(e); if (!hijos.has(p)) hijos.set(p, []); hijos.get(p).push(e); }
    const cuantas = r => (hijos.get(r) || []).reduce((n, e) => n + 1 + (e.ruta.endsWith('/') ? cuantas(e.ruta) : 0), 0);

    // las piezas que se colocan: el bloque de ficheros sueltos de una carpeta, una subcarpeta o una zona entera
    const carpeta = (ruta, zona) => {
      const de = hijos.get(ruta) || [], sueltos = de.filter(e => !e.ruta.endsWith('/')).sort((a, b) => /README\.md$/.test(b.ruta) - /README\.md$/.test(a.ruta) || (a.ruta < b.ruta ? -1 : 1));
      const dentro = de.filter(e => e.ruta.endsWith('/')).sort((a, b) => cuantas(b.ruta) - cuantas(a.ruta) || (a.ruta < b.ruta ? -1 : 1)).map(e => carpeta(e.ruta, false));
      const p = { ruta, zona, dentro: [...(sueltos.length ? [{ sueltos, memo: new Map() }] : []), ...dentro], memo: new Map(), n: cuantas(ruta) };
      p.minimo = Math.max(zona ? (columna ? 0 : 68 + medir(nombreDe(ruta) || 'Raíz del proyecto', 23) + medir('99 rutas', 16)) : 34 + medir(nombreDe(ruta), 15) + 2 * M.borde, M.ficha + 2 * (zona ? M.bordeZona : M.borde), ...dentro.map(d => d.minimo + 2 * (zona ? M.bordeZona : M.borde)));
      return p;
    };
    const lineasSobre = (z, w) => (!conFrase ? [] : partir(zonaDe.get(z).sobre, w - 2 * M.bordeZona, 16, 4));
    const cabecera = (p, w) => (p.zona ? M.titulo + lineasSobre(p.ruta, w).length * M.linea + 14 : M.rotulo);
    const columnas = (p, w) => Math.max(1, Math.min(p.sueltos.length, Math.floor((w + M.hueco) / (M.ficha + M.hueco))));
    function altura(p, w) {
      const k = Math.floor(w);
      if (p.memo.has(k)) return p.memo.get(k).alto;
      let r;
      if (p.sueltos) { const c = columnas(p, w); r = { alto: Math.ceil(p.sueltos.length / c) * (M.alto + M.hueco) - M.hueco }; }
      else {
        const b = p.zona ? M.bordeZona : M.borde, filas = p.dentro.length ? repartir(p.dentro, w - 2 * b) : { alto: 0, filas: [] };
        r = { alto: cabecera(p, w) + filas.alto + b, filas: filas.filas };
      }
      p.memo.set(k, r);
      return r.alto;
    }
    const minimoDe = p => (p.sueltos ? M.ficha : p.minimo);
    /** Una fila de piezas en `w`: la menor altura en la que caben todas, con lo que sobra repartido entre ellas. */
    function enFila(piezas, w, hueco) {
      const libre = w - hueco * (piezas.length - 1), paso = (M.ficha + M.hueco) / 2;
      if (piezas.reduce((n, p) => n + minimoDe(p), 0) > libre) return null;
      const opciones = piezas.map(p => { const o = []; for (let a = minimoDe(p); a <= libre; a += paso) { const h = altura(p, a); if (!o.length || h < o[o.length - 1].h) o.push({ a, h }); } return o; });
      const alturas = [...new Set(opciones.flat().map(o => o.h))].sort((a, b) => a - b);
      for (const h of alturas) {
        const elegidas = opciones.map(o => o.find(x => x.h <= h));
        if (elegidas.some(x => !x)) continue;
        const suma = elegidas.reduce((n, x) => n + x.a, 0);
        if (suma > libre) continue;
        const anchos = elegidas.map(x => x.a * libre / suma);
        return { piezas, anchos, alto: Math.max(...piezas.map((p, i) => altura(p, anchos[i]))) };
      }
      return null;
    }
    function repartir(piezas, w) {
      const mejor = [{ alto: 0, filas: [] }];
      for (let i = 1; i <= piezas.length; i++) for (let j = 0; j < i; j++) {
        if (!mejor[j]) continue;
        const f = enFila(piezas.slice(j, i), w, M.hueco);
        if (!f) continue;
        const total = mejor[j].alto + (j ? M.hueco : 0) + f.alto;
        if (!mejor[i] || total < mejor[i].alto) mejor[i] = { alto: total, filas: [...mejor[j].filas, f] };
      }
      return mejor[piezas.length] || { alto: 1e6, filas: [] };
    }

    const zonas = new Map(datos.zonas.map(z => [z.id, carpeta(z.id, true)]));
    let plan = null;
    if (columna) {
      const w = 2 * 150 + M.hueco + 2 * (M.bordeZona + M.borde), orden = [...RECORRIDO, 'changes/', 'adr/', 'contracts/', 'docs/', '', '.github/', '.claude/', '.agents/', '.codex/', 'throwaway/'];
      plan = { w, filas: [...orden, ...[...zonas.keys()].filter(k => !orden.includes(k))].filter(k => zonas.has(k)).map(k => ({ ...enFila([zonas.get(k)], w, 0), recorrido: RECORRIDO.includes(k) })) };
    } else {
      for (const variante of ANCHAS) {
        const filas = variante.map(f => f.filter(k => zonas.has(k)));
        const resto = [...zonas.keys()].filter(k => !variante.flat().includes(k));
        if (resto.length) filas.push(resto);
        for (let w = 1300; w <= 3600; w += 50) {
          const f = filas.filter(x => x.length).map(ids => { const recorrido = ids[0] === RECORRIDO[0], r = enFila(ids.map(k => zonas.get(k)), w, recorrido ? M.flecha : M.entre); return r && { ...r, recorrido }; });
          if (f.some(x => !x)) continue;
          const h = f.reduce((n, x) => n + x.alto + M.fila + (x.recorrido ? M.franja : 0), -M.fila), escala = Math.min(ancho / (w + 40), alto / (h + 40));
          if (!plan || escala > plan.escala) plan = { w, filas: f, escala };
        }
      }
    }

    const sitio = new Map(), cajas = [], flechas = [], margen = columna ? 10 : 20;
    let franja = null;
    function poner(p, x, y, w, h, zona) {
      if (p.sueltos) {
        const c = columnas(p, w), a = Math.min(M.fichaMax, (w - (c - 1) * M.hueco) / c);
        p.sueltos.forEach((e, i) => sitio.set(e.ruta, { ruta: e.ruta, x: x + (i % c) * (a + M.hueco), y: y + Math.floor(i / c) * (M.alto + M.hueco), w: a, h: M.alto }));
        return;
      }
      const b = p.zona ? M.bordeZona : M.borde, cab = cabecera(p, w);
      const caja = { ruta: p.ruta, x, y, w, h, cab, carpeta: true, zona: p.zona, n: p.n, nombre: nombreDe(p.ruta), sobre: p.zona ? lineasSobre(p.ruta, w) : [] };
      cajas.push(caja); sitio.set(p.ruta, caja);
      altura(p, w);
      let cy = y + cab;
      for (const f of p.memo.get(Math.floor(w)).filas) {
        let cx = x + b;
        f.piezas.forEach((q, i) => { poner(q, cx, cy, f.anchos[i], q.sueltos ? 0 : f.alto, zona); cx += f.anchos[i] + M.hueco; });
        cy += f.alto + M.hueco;
      }
    }
    let y = margen;
    plan.filas.forEach((f, i) => {
      if (f.recorrido && (!columna || !i)) { franja = { x: margen, y, w: plan.w, h: M.franja }; y += M.franja; }
      const hueco = f.recorrido ? M.flecha : M.entre;
      let x = margen;
      f.piezas.forEach((p, j) => {
        poner(p, x, y, f.anchos[j], f.alto, p.ruta);
        if (f.recorrido && !columna && j) flechas.push({ de: f.piezas[j - 1].ruta, a: p.ruta, x1: x - hueco + 7, y1: y + 70, x2: x - 7, y2: y + 70 });
        x += f.anchos[j] + hueco;
      });
      y += f.alto;
      const sig = plan.filas[i + 1];
      if (columna && f.recorrido && sig && sig.recorrido) flechas.push({ de: f.piezas[0].ruta, a: sig.piezas[0].ruta, x1: margen + plan.w / 2, y1: y + 5, x2: margen + plan.w / 2, y2: y + M.fila - 5 });
      y += M.fila;
    });
    return { ancho: plan.w + 2 * margen, alto: y - M.fila + margen, columna, sitio, cajas, flechas, franja };
  }

  window.mapaFicheros = { medir, partir, disponer, nombreDe };
})();
