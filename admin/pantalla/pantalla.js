// La pantalla del administrador. Solo lee: pide la lista y el detalle a la API local y los pinta.
// Sin librerías. Nada de lo que viene de las propuestas se inserta como HTML: todo entra como texto.
(() => {
  'use strict';

  // ---------- utilidades ----------
  const NS = 'http://www.w3.org/2000/svg';
  function h(etiqueta, atributos, ...hijos) {
    const e = document.createElement(etiqueta);
    for (const [k, v] of Object.entries(atributos || {})) {
      if (v === false || v == null) continue;
      if (k === 'clase') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    anade(e, hijos);
    return e;
  }
  function anade(e, hijos) {
    for (const x of hijos.flat(Infinity)) {
      if (x == null || x === false) continue;
      e.append(x.nodeType ? x : document.createTextNode(String(x)));
    }
    return e;
  }
  const $ = (s, r = document) => r.querySelector(s);
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  function fecha(f) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || '');
    return m ? `${Number(m[3])} ${MESES[Number(m[2]) - 1]} ${m[1]}` : (f || '');
  }
  const corto = (t, n) => (t && t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t || '');
  const quien = (p) => String(p || 'alguien').split(/,| a partir/)[0].trim();
  const nombre = (p) => quien(p).replace(/\s*\(.*?\)\s*/g, ' ').trim() || quien(p);
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const huellaCorta = (x) => (x ? x.replace('sha256:', '').slice(0, 12) : '—');

  const ESTADOS = {
    'sin-consolidar': { texto: 'Sin consolidar', clase: 'sc' },
    'consolidada-en': { texto: 'Juntada en otra', clase: 'ju' },
    'pendiente': { texto: 'Para revisar', clase: 'pe' },
    'aprobada': { texto: 'Aprobada', clase: 'ap' },
    'rechazada': { texto: 'Rechazada', clase: 're' }
  };
  const chipEstado = (estado) => { const e = ESTADOS[estado] || { texto: estado, clase: 'ju' }; return h('span', { clase: `chip chip--${e.clase}` }, e.texto); };

  // ---------- el dibujo de las capas: libro abajo, equipo en medio, proyecto encima ----------
  const LOSAS = [{ capa: 'libro', y: 27 }, { capa: 'equipo', y: 18 }, { capa: 'proyecto', y: 9 }];
  function glifo(activas, clase = 'glifo') {
    const sv = document.createElementNS(NS, 'svg');
    sv.setAttribute('viewBox', '0 0 44 40');
    sv.setAttribute('class', clase);
    sv.setAttribute('aria-hidden', 'true');
    const lista = Array.isArray(activas) ? activas : [activas];
    for (const { capa, y } of LOSAS) {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', `losa losa--${capa}${lista.includes(capa) ? ' es-activa' : ''}`);
      const cara = (c, puntos) => { const p = document.createElementNS(NS, 'polygon'); p.setAttribute('class', c); p.setAttribute('points', puntos); g.append(p); };
      cara('losa__izq', `4,${y} 22,${y + 7} 22,${y + 12} 4,${y + 5}`);
      cara('losa__der', `22,${y + 7} 40,${y} 40,${y + 5} 22,${y + 12}`);
      cara('losa__cima', `22,${y - 7} 40,${y} 22,${y + 7} 4,${y}`);
      sv.append(g);
    }
    return sv;
  }

  // ---------- diff por líneas (LCS) y por palabras ----------
  /** Pares [i, j] de elementos iguales y en el mismo orden (subsucesión común más larga). */
  function lcsPares(a, b) {
    let ini = 0;
    while (ini < a.length && ini < b.length && a[ini] === b[ini]) ini++;
    let fa = a.length, fb = b.length;
    while (fa > ini && fb > ini && a[fa - 1] === b[fb - 1]) { fa--; fb--; }
    const pares = [];
    for (let i = 0; i < ini; i++) pares.push([i, i]);
    const n = fa - ini, m = fb - ini;
    if (n > 0 && m > 0 && n * m <= 6_000_000) {
      const w = m + 1;
      const L = new Uint32Array((n + 1) * w);
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
        L[i * w + j] = a[ini + i] === b[ini + j] ? L[(i + 1) * w + j + 1] + 1 : Math.max(L[(i + 1) * w + j], L[i * w + j + 1]);
      }
      let i = 0, j = 0;
      while (i < n && j < m) {
        if (a[ini + i] === b[ini + j]) { pares.push([ini + i, ini + j]); i++; j++; }
        else if (L[(i + 1) * w + j] >= L[i * w + j + 1]) i++;
        else j++;
      }
    }
    for (let k = 0; fa + k < a.length; k++) pares.push([fa + k, fb + k]);
    return pares;
  }

  const trozos = (s) => s.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) || [];
  const esPalabra = (t) => /[\p{L}\p{N}]/u.test(t);
  /** Qué trozos de dos líneas parecidas cambian. Devuelve los tramos [desde, hasta) de cada una, o null si no se parecen. */
  function palabrasDe(x, y) {
    const tx = trozos(x), ty = trozos(y);
    const pares = lcsPares(tx, ty);
    const comunes = pares.filter(([i]) => esPalabra(tx[i])).length;
    const mayor = Math.max(tx.filter(esPalabra).length, ty.filter(esPalabra).length);
    if (!mayor || comunes / mayor < 0.5) return null;
    const puntos = comunes / mayor;
    const tramos = (t, iguales) => {
      const igual = new Set(iguales);
      const salida = [];
      let pos = 0, abierto = null;
      t.forEach((tk, k) => {
        const fin = pos + tk.length;
        const cambia = !igual.has(k) && !/^\s+$/.test(tk);
        if (cambia) { if (abierto) abierto[1] = fin; else { abierto = [pos, fin]; salida.push(abierto); } }
        else if (!/^\s+$/.test(tk)) abierto = null;
        pos = fin;
      });
      return salida;
    };
    return { puntos, x: tramos(tx, pares.map((p) => p[0])), y: tramos(ty, pares.map((p) => p[1])) };
  }

  /** Diff completo de dos textos: qué líneas de cada lado no tienen pareja y, en las que se parecen, qué palabras cambian. */
  const cacheDiff = new Map();
  function diffTextos(clave, A, B) {
    if (cacheDiff.has(clave)) return cacheDiff.get(clave);
    const a = A.split('\n'), b = B.split('\n');
    // Una línea en blanco solo se empareja con otra que siga a la misma línea con texto: así LCS no las cruza entre párrafos distintos.
    const clavesDe = (ls) => { let previa = ''; return ls.map((l) => { if (l.trim()) { previa = l; return l; } return '\u0001' + previa; }); };
    const pares = lcsPares(clavesDe(a), clavesDe(b));
    const parA = new Map(pares.map(([i, j]) => [i, j]));
    const parB = new Map(pares.map(([i, j]) => [j, i]));
    const palA = new Map(), palB = new Map(), semA = new Map(), semB = new Map();
    // Entre dos líneas iguales, lo que queda a cada lado forma un tramo cambiado; dentro de él se emparejan las parecidas.
    let pi = -1, pj = -1;
    for (const [i, j] of [...pares, [a.length, b.length]]) {
      const ga = [], gb = [];
      for (let x = pi + 1; x < i; x++) ga.push(x);
      for (let y = pj + 1; y < j; y++) gb.push(y);
      let desde = 0;
      for (const x of ga) {
        let mejor = -1, mejorR = null;
        for (let k = desde; k < gb.length; k++) {
          const r = a[x].trim() && b[gb[k]].trim() ? palabrasDe(a[x], b[gb[k]]) : null;
          if (r && (!mejorR || r.puntos > mejorR.puntos)) { mejor = k; mejorR = r; }
        }
        if (mejorR) { palA.set(x, mejorR.x); palB.set(gb[mejor], mejorR.y); semA.set(x, gb[mejor]); semB.set(gb[mejor], x); }
        if (mejor >= 0) desde = mejor + 1;
      }
      pi = i; pj = j;
    }
    const r = { a, b, parA, parB, semA, semB, palA, palB, quitadas: a.length - parA.size, anadidas: b.length - parB.size };
    cacheDiff.set(clave, r);
    return r;
  }

  /**
   * Las filas de la comparación. Se alinean con las líneas de la base que siguen iguales en todas las columnas;
   * entre dos de esas líneas, cada columna pone lo suyo, fila a fila, y lo que no tiene queda en blanco.
   */
  function filasDe(cols, marca, clave) {
    const base = cols[0];
    const lineas = cols.map((c) => c.texto.split('\n'));
    const contraBase = cols.map((c, k) => (k === 0 ? null : diffTextos(`${clave}:0:${k}`, base.texto, c.texto)));
    let par = null;   // el par elegido, si lo hay: [a, b]
    if (marca && marca !== 'todo') par = marca.split('-').map(Number);
    const dpar = par ? (par[0] === 0 ? contraBase[par[1]] : diffTextos(`${clave}:${par[0]}:${par[1]}`, cols[par[0]].texto, cols[par[1]].texto)) : null;

    // anclas
    const anclas = [];
    for (let i = 0; i < lineas[0].length; i++) {
      if (!lineas[0][i].trim()) continue;   // una línea en blanco no ancla: LCS puede emparejarla con cualquier otra en blanco
      const js = contraBase.map((d, k) => (k === 0 ? i : (d.parA.has(i) ? d.parA.get(i) : d.semA.get(i))));
      if (js.every((j) => j !== undefined)) anclas.push(js);
    }
    anclas.push(lineas.map((l) => l.length));   // final
    const filas = [];
    let previo = lineas.map(() => -1);
    const marcaDe = (k, n) => {
      // Qué marca lleva la línea n (desde 0) de la columna k, según lo elegido.
      if (par) {
        if (k === par[0]) return dpar.parA.has(n) ? null : { tipo: 'quitada', pal: dpar.palA.get(n) };
        if (k === par[1]) return dpar.parB.has(n) ? null : { tipo: 'anadida', pal: dpar.palB.get(n) };
        return null;
      }
      if (k === 0) {
        for (let c = 1; c < cols.length; c++) if (!contraBase[c].parA.has(n)) {
          const pal = contraBase.map((d) => d && d.palA.get(n)).find(Boolean);
          return { tipo: 'quitada', pal };
        }
        return null;
      }
      return contraBase[k].parB.has(n) ? null : { tipo: 'anadida', pal: contraBase[k].palB.get(n) };
    };
    const celda = (k, n) => {
      if (n == null || n >= lineas[k].length) return null;
      const m = lineas[k][n].trim() ? marcaDe(k, n) : null;   // un cambio solo en líneas en blanco no se pinta
      return { n: n + 1, texto: lineas[k][n], marca: m ? m.tipo : null, pal: m ? m.pal : null };
    };
    for (const ancla of anclas) {
      const tramo = lineas.map((_, k) => Math.max(0, ancla[k] - previo[k] - 1));
      const alto = Math.max(...tramo);
      for (let r = 0; r < alto; r++) {
        const celdas = lineas.map((_, k) => (r < tramo[k] ? celda(k, previo[k] + 1 + r) : null));
        filas.push({ celdas, cambia: celdas.some((c) => c && c.marca) });
      }
      if (ancla[0] < lineas[0].length) {
        const celdas = lineas.map((_, k) => celda(k, ancla[k]));
        filas.push({ celdas, cambia: celdas.some((c) => c && c.marca) });
      }
      previo = ancla;
    }
    return { filas, contraBase };
  }

  // ---------- markdown mínimo, para leer CONSOLIDACION.md y REVISION.md ----------
  function enLinea(texto) {
    const salida = [];
    const re = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*/g;
    let pos = 0, m;
    while ((m = re.exec(texto))) {
      if (m.index > pos) salida.push(texto.slice(pos, m.index));
      if (m[1] != null) salida.push(h('code', null, m[1]));
      else if (m[2] != null) salida.push(h('strong', null, m[2]));
      else salida.push(h('em', null, m[3]));
      pos = m.index + m[0].length;
    }
    if (pos < texto.length) salida.push(texto.slice(pos));
    return salida;
  }
  function markdown(texto) {
    const raiz = h('div', { clase: 'md' });
    const ls = String(texto || '').replace(/\r/g, '').split('\n');
    let i = 0;
    while (i < ls.length) {
      const l = ls[i];
      if (/^\s*$/.test(l)) { i++; continue; }
      let m;
      if (/^```/.test(l)) {
        const cuerpo = []; i++;
        while (i < ls.length && !/^```/.test(ls[i])) cuerpo.push(ls[i++]);
        i++;
        raiz.append(h('pre', { clase: 'md__codigo' }, cuerpo.join('\n')));
      } else if ((m = /^(#{1,4})\s+(.*)$/.exec(l))) {
        raiz.append(h('h' + Math.min(6, m[1].length + 2), { clase: 'md__t' }, enLinea(m[2]))); i++;
      } else if (/^\s*\|/.test(l) && /^\s*\|[\s:|-]+\|\s*$/.test(ls[i + 1] || '')) {
        const celdas = (s) => s.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
        const cab = celdas(l); i += 2;
        const cuerpo = [];
        while (i < ls.length && /^\s*\|/.test(ls[i])) cuerpo.push(celdas(ls[i++]));
        raiz.append(h('div', { clase: 'md__tabla' }, h('table', null, h('thead', null, h('tr', null, cab.map((c) => h('th', null, enLinea(c))))), h('tbody', null, cuerpo.map((f) => h('tr', null, f.map((c) => h('td', null, enLinea(c)))))))));
      } else if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        const ordenada = /^\s*\d+\./.test(l);
        const li = [];
        while (i < ls.length && /^\s*([-*]|\d+\.)\s+/.test(ls[i])) {
          let t = ls[i++].replace(/^\s*([-*]|\d+\.)\s+/, '');
          while (i < ls.length && /^\s{2,}\S/.test(ls[i]) && !/^\s*([-*]|\d+\.)\s+/.test(ls[i])) t += ' ' + ls[i++].trim();
          li.push(h('li', null, enLinea(t)));
        }
        raiz.append(h(ordenada ? 'ol' : 'ul', null, li));
      } else if (/^>\s?/.test(l)) {
        const q = [];
        while (i < ls.length && /^>\s?/.test(ls[i])) q.push(ls[i++].replace(/^>\s?/, ''));
        raiz.append(h('blockquote', null, enLinea(q.join(' '))));
      } else if (/^---+\s*$/.test(l)) { raiz.append(h('hr')); i++; }
      else {
        const p = [];
        while (i < ls.length && !/^\s*$/.test(ls[i]) && !/^(```|#{1,4}\s|>\s?|\s*([-*]|\d+\.)\s+|\s*\|)/.test(ls[i])) p.push(ls[i++].trim());
        if (!p.length) { p.push(ls[i++]); }
        raiz.append(h('p', null, enLinea(p.join(' '))));
      }
    }
    return raiz;
  }

  // ---------- copiar ----------
  async function copiar(texto, boton) {
    let bien = false;
    try { await navigator.clipboard.writeText(texto); bien = true; }
    catch {
      const t = h('textarea', { clase: 'oculto', 'aria-hidden': 'true' }, texto);
      document.body.append(t); t.select();
      try { bien = document.execCommand('copy'); } catch { bien = false; }
      t.remove();
    }
    const antes = boton.dataset.texto || boton.textContent;
    boton.dataset.texto = antes;
    boton.textContent = bien ? 'Copiado' : 'No se ha podido';
    boton.classList.toggle('es-copiado', bien);
    clearTimeout(boton._t);
    boton._t = setTimeout(() => { boton.textContent = antes; boton.classList.remove('es-copiado'); }, 1800);
  }
  const botonCopiar = (texto, etiqueta = 'Copiar') => h('button', { type: 'button', clase: 'copiar', onclick: (e) => copiar(texto, e.currentTarget) }, etiqueta);

  // ---------- estado ----------
  const estado = { lista: [], id: null, detalle: null, juntas: false, marca: 'todo', solo: false };
  const dom = { buzon: $('[data-buzon]'), cifras: $('[data-cifras]'), detalle: $('[data-detalle]'), error: $('[data-error]') };

  async function pide(url) {
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `Error ${r.status}`);
    return r.json();
  }
  function fallo(e) { dom.error.hidden = !e; dom.error.textContent = e ? `No se ha podido leer: ${e.message}` : ''; }

  // ---------- el buzón ----------
  function filaBuzon(r) {
    const esMejora = r.tipo === 'mejora';
    return h('a', { href: `#${r.id}`, clase: `fila fila--${esMejora ? 'proyecto' : 'equipo'}${r.id === estado.id ? ' es-activa' : ''}`, 'aria-current': r.id === estado.id ? 'true' : false, 'data-id': r.id },
      h('span', { clase: 'fila__arriba' }, h('span', { clase: 'fila__id' }, r.id), chipEstado(r.estado)),
      h('span', { clase: 'fila__que' }, corto(r.que, 150)),
      h('span', { clase: 'fila__datos' },
        esMejora ? `de ${quien(r.proponente)}${r.base ? ` · parte de ${r.base.id}` : ''}` : quien(r.proponente),
        h('span', { clase: 'fila__fecha' }, fecha(r.fecha))));
  }
  function pintaBuzon() {
    const L = estado.lista;
    const grupos = [
      { titulo: 'Sin consolidar', nota: 'Las manda un programador; falta que el agente las junte en una pieza.', ok: (r) => r.estado === 'sin-consolidar' },
      { titulo: 'Para revisar', nota: 'Consolidadas: una persona las revisa y decide.', ok: (r) => r.estado === 'pendiente' },
      { titulo: 'Decididas', nota: null, ok: (r) => !['sin-consolidar', 'pendiente'].includes(r.estado) }
    ];
    const cuenta = (est) => L.filter((r) => r.estado === est).length;
    dom.cifras.textContent = `${plural(cuenta('sin-consolidar'), 'sin consolidar', 'sin consolidar')} · ${cuenta('pendiente')} para revisar · ${L.length} en total`;
    dom.buzon.replaceChildren();
    for (const g of grupos) {
      const rs = L.filter(g.ok).sort((a, b) => (a.id < b.id ? 1 : -1));
      if (!rs.length) continue;
      const sec = h('section', { clase: 'grupo' }, h('h3', { clase: 'grupo__titulo' }, g.titulo, h('span', { clase: 'grupo__n' }, rs.length)));
      if (g.nota) sec.append(h('p', { clase: 'grupo__nota' }, g.nota));
      const lista = h('div', { clase: 'grupo__lista' });
      const hechas = new Set();
      for (const r of rs) {
        if (hechas.has(r.id)) continue;
        if (r.estado === 'sin-consolidar' && r.mismaBase && r.mismaBase.length > 1) {
          const hermanas = rs.filter((x) => r.mismaBase.includes(x.id));
          hermanas.forEach((x) => hechas.add(x.id));
          lista.append(h('div', { clase: 'cumulo' },
            h('p', { clase: 'cumulo__titulo' }, glifo('proyecto', 'glifo glifo--mini'), `${hermanas.length} mejoras de ${r.base.id}`),
            hermanas.map(filaBuzon)));
        } else { hechas.add(r.id); lista.append(filaBuzon(r)); }
      }
      sec.append(lista);
      dom.buzon.append(sec);
    }
    if (!L.length) dom.buzon.append(h('p', { clase: 'vacio' }, 'No hay propuestas en admin/propuestas/.'));
  }

  // ---------- piezas del detalle ----------
  const bloque = (titulo, ...contenido) => h('section', { clase: 'bloque' }, h('h3', { clase: 'bloque__titulo' }, titulo), contenido);

  function pasos(d) {
    const mejora = d.tipo === 'mejora';
    const fase = d.siguiente.fase;
    const nombres = mejora ? ['Enviada', 'Consolidada', 'Revisada', 'Decidida'] : ['Propuesta', 'Revisada', 'Decidida'];
    let hechos;
    if (mejora) hechos = { consolidar: 1, juntada: 2, revisar: 2, decidir: 3, hecho: 4 }[fase] ?? 1;
    else hechos = { revisar: 1, decidir: 2, hecho: 3 }[fase] ?? 1;
    if (d.estado === 'pendiente' && !mejora && fase === 'revisar') hechos = 1;
    return h('ol', { clase: 'pasos', 'aria-label': 'Dónde está' }, nombres.map((n, k) =>
      h('li', { clase: `paso${k < hechos ? ' es-hecho' : ''}${k === hechos && d.estado !== 'rechazada' ? ' es-ahora' : ''}${d.estado === 'rechazada' && k === nombres.length - 1 ? ' es-rechazo' : ''}`, 'aria-current': k === hechos ? 'step' : false },
        h('span', { clase: 'paso__n' }, k < hechos ? '✓' : String(k + 1)), h('span', { clase: 'paso__t' }, d.estado === 'rechazada' && k === nombres.length - 1 ? 'Rechazada' : n))));
  }

  function cabeza(d) {
    const p = d.propuesta;
    const mejora = d.tipo === 'mejora';
    const capas = mejora ? ['proyecto'] : ['equipo'];
    return h('header', { clase: 'cabeza' },
      glifo(capas, 'glifo glifo--grande'),
      h('div', { clase: 'cabeza__texto' },
        h('p', { clase: 'cabeza__kicker' }, mejora ? 'Mejora de una pieza' : 'Propuesta nueva', ' · ', h('span', { clase: 'mono' }, d.id), chipEstado(d.estado)),
        h('h2', { clase: 'cabeza__titulo' }, mejora && p.base ? `Mejora de ${p.base.id}` : `${plural(d.piezas.filter((x) => x.tipo !== 'capacidad').length, 'pieza nueva', 'piezas nuevas')} para el equipo`),
        h('p', { clase: 'cabeza__meta' },
          h('span', null, quien(p.proponente)),
          p.proyecto && h('span', null, `proyecto ${p.proyecto}`),
          h('span', null, fecha(p.fecha)),
          p.iteracion && h('span', null, p.iteracion),
          p.enviadaCon && h('span', null, `enviada con ${p.enviadaCon}`)),
        mejora && p.base && h('p', { clase: 'cabeza__base' },
          'Parte de ', h('strong', null, p.base.id), ` v${p.base.version}`,
          p.base.catalogo ? `, del catálogo ${p.base.catalogo === 'equipo' ? 'del equipo' : 'del libro'}${p.base.catalogoVersion ? ` ${p.base.catalogoVersion}` : ''}` : '')),
      pasos(d));
  }

  function huellas(d) {
    const p = d.propuesta;
    const filas = [];
    const fila = (capa, nombre, valor, detalle) => filas.push(h('li', { clase: 'huella' },
      h('span', { clase: `punto punto--${capa}` }), h('span', { clase: 'huella__n' }, nombre),
      h('code', { clase: 'huella__v', title: valor || '' }, valor ? `sha256:${huellaCorta(valor)}…` : '—'),
      valor && botonCopiar(valor, 'Copiar'), detalle && h('span', { clase: 'huella__d' }, detalle)));
    if (p.base) fila(p.base.catalogo === 'equipo' ? 'equipo' : 'libro', 'Base', p.base.huella, p.base.fichero);
    if (p.derivado) fila('proyecto', 'Derivado', p.derivado.huella, p.derivado.bytes != null ? `${p.derivado.bytes} bytes` : null);
    if (d.consolidada) fila('equipo', 'Consolidada', d.consolidada.huella, d.consolidada.id);
    return h('ul', { clase: 'huellas' }, filas);
  }

  function infoMejora(d) {
    const p = d.propuesta;
    return h('div', { clase: 'info' },
      bloque('Qué cambia', h('p', { clase: 'texto-grande' }, p.que && p.que.es)),
      bloque('Por qué', h('p', null, p.motivo && p.motivo.es)),
      bloque('De qué sesión sale', h('p', { clase: 'mono sesion' }, p.sesion),
        Array.isArray(p.evidencia) && p.evidencia.length ? h('ul', { clase: 'evidencia' }, p.evidencia.map((x) => h('li', null, x))) : h('p', { clase: 'apagado' }, 'Sin evidencia anotada.')),
      bloque('Huellas', huellas(d)));
  }

  // ---------- la comparación ----------
  function columnas(d) {
    const p = d.propuesta, b = p.base;
    const cols = [{ clave: 'base', capa: b.catalogo === 'equipo' ? 'equipo' : 'libro', rotulo: `Base (catálogo ${b.catalogoVersion ? 'v' + b.catalogoVersion : b.catalogo || ''})`.replace(' )', ')'),
      sub: `${b.id} v${b.version}`, texto: d.textos.base }];
    cols.push({ clave: 'derivado', etq: `derivado de ${nombre(p.proponente)}`, capa: 'proyecto', rotulo: `Derivado (proyecto de ${nombre(p.proponente)})`, sub: `${d.id}${p.proyecto ? ` · ${p.proyecto}` : ''}`, texto: d.textos.derivado });
    if (estado.juntas) for (const hm of d.hermanas) cols.push({ clave: hm.id, etq: `derivado de ${nombre(hm.proponente)}`, capa: 'proyecto', rotulo: `Derivado (proyecto de ${nombre(hm.proponente)})`, sub: `${hm.id}${hm.proyecto ? ` · ${hm.proyecto}` : ''}`, texto: hm.derivado });
    if (d.consolidada && d.consolidada.texto != null) cols.push({ clave: 'consolidada', etq: 'consolidada', capa: 'equipo', nueva: true, rotulo: `Consolidada (equipo v${d.consolidada.version})`, sub: `${d.consolidada.id}${p.consolidacion ? ` · por ${quien(p.consolidacion.por)}` : ''}`, texto: d.consolidada.texto });
    return cols.filter((c) => c.texto != null);
  }

  function cuerpoPalabras(texto, pal) {
    if (!pal || !pal.length) return texto || ' ';
    const salida = [];
    let pos = 0;
    for (const [a, z] of pal) { if (a > pos) salida.push(texto.slice(pos, a)); salida.push(h('mark', { clase: 'pal' }, texto.slice(a, z))); pos = z; }
    if (pos < texto.length) salida.push(texto.slice(pos));
    return salida;
  }

  function comparacion(d) {
    const cols = columnas(d);
    const sec = h('section', { clase: 'comparacion', 'aria-labelledby': 'comp-titulo' });
    if (cols.length < 2 || cols[0].clave !== 'base') {
      sec.append(h('h3', { id: 'comp-titulo', clase: 'comparacion__titulo' }, 'Base y derivado'), h('p', { clase: 'vacio' }, 'No hay texto de la base o del derivado para comparar.'));
      return sec;
    }
    const clave = `${d.id}:${cols.map((c) => c.clave).join(',')}`;
    if (!estado.marca.split('-').every((n) => n === 'todo' || Number(n) < cols.length)) estado.marca = 'todo';
    const { filas, contraBase } = filasDe(cols, estado.marca, clave);

    // opciones de «qué marcar»
    const opciones = [{ v: 'todo', t: cols.length > 2 ? 'Todo contra la base' : 'Contra la base' }];
    if (cols.length > 2) {
      for (let k = 1; k < cols.length; k++) opciones.push({ v: `0-${k}`, t: `Base → ${cols[k].etq}` });
      const ci = cols.findIndex((c) => c.clave === 'consolidada');
      if (ci > 0) for (let k = 1; k < ci; k++) opciones.push({ v: `${k}-${ci}`, t: `${cols[k].etq[0].toUpperCase() + cols[k].etq.slice(1)} → consolidada` });
    }
    const controles = h('div', { clase: 'comparacion__controles' },
      opciones.length > 1 && h('div', { clase: 'segmento', role: 'group', 'aria-label': 'Qué diferencias se marcan' }, opciones.map((o) =>
        h('button', { type: 'button', 'aria-pressed': String(estado.marca === o.v), onclick: () => { estado.marca = o.v; pintaDetalle(); } }, o.t))),
      h('label', { clase: 'filtro' }, h('input', { type: 'checkbox', checked: estado.solo, onchange: (e) => { estado.solo = e.target.checked; pintaDetalle(); } }), h('span', null, 'Solo lo que cambia')),
      d.hermanas.length > 0 && h('button', { type: 'button', clase: 'boton-fino boton-juntas', 'aria-pressed': String(estado.juntas), onclick: () => { estado.juntas = !estado.juntas; estado.marca = 'todo'; pintaDetalle(); } },
        estado.juntas ? 'Ver solo esta' : (d.estado === 'sin-consolidar' ? `Verlas juntas (${d.hermanas.length + 1})` : `Ver también ${plural(d.hermanas.length, 'juntada', 'juntadas')}`)));

    // la rejilla: una fila de cabecera y las filas del diff
    const rejilla = h('div', { clase: 'diff', role: 'table', 'aria-label': 'Comparación línea a línea' });
    rejilla.style.setProperty('--n', cols.length);
    const cab = h('div', { clase: 'diff__fila diff__fila--cabeza', role: 'row' });
    cols.forEach((c, k) => {
      const dif = k > 0 ? contraBase[k] : null;
      cab.append(h('div', { clase: `diff__cabeza capa--${c.capa}`, role: 'columnheader' },
        glifo(c.capa, 'glifo glifo--chico'),
        h('div', { clase: 'diff__rotulo' }, h('strong', null, c.rotulo), c.nueva && h('span', { clase: 'nueva' }, 'nueva'), h('span', { clase: 'diff__sub' }, c.sub)),
        dif && h('span', { clase: 'diff__cuenta', title: 'Líneas añadidas y quitadas respecto a la base' }, h('span', { clase: 'mas' }, `+${dif.anadidas}`), ' ', h('span', { clase: 'menos' }, `−${dif.quitadas}`))));
    });
    rejilla.append(cab);

    const MARGEN = 2, MIN = 6;
    const visibles = filas.map(() => true);
    if (estado.solo) {
      let i = 0;
      while (i < filas.length) {
        if (filas[i].cambia) { i++; continue; }
        let j = i; while (j < filas.length && !filas[j].cambia) j++;
        if (j - i >= MIN) for (let k = i + (i === 0 ? 0 : MARGEN); k < j - (j === filas.length ? 0 : MARGEN); k++) visibles[k] = false;
        i = j;
      }
    }
    let ocultas = 0;
    const cierraSalto = () => { if (ocultas) { rejilla.append(h('div', { clase: 'diff__salto', role: 'row' }, h('span', null, `${plural(ocultas, 'línea igual', 'líneas iguales')} sin mostrar`))); ocultas = 0; } };
    filas.forEach((f, i) => {
      if (!visibles[i]) { ocultas++; return; }
      cierraSalto();
      const fila = h('div', { clase: `diff__fila${f.cambia ? ' hay-cambio' : ''}`, role: 'row' });
      f.celdas.forEach((c, k) => {
        if (!c) { fila.append(h('div', { clase: `celda celda--vacia capa--${cols[k].capa}`, role: 'cell', 'aria-label': 'sin línea' })); return; }
        const marca = c.marca ? ` celda--${c.marca}` : '';
        const titulo = /^#{1,4}\s/.test(c.texto) ? ' celda--titulo' : '';
        fila.append(h('div', { clase: `celda capa--${cols[k].capa}${marca}${titulo}`, role: 'cell' },
          h('span', { clase: 'celda__n', 'aria-hidden': 'true' }, String(c.n)),
          h('span', { clase: 'celda__signo', 'aria-hidden': 'true' }, c.marca === 'anadida' ? '+' : c.marca === 'quitada' ? '−' : ''),
          h('span', { clase: 'celda__t' }, cuerpoPalabras(c.texto, c.pal)),
          c.marca && h('span', { clase: 'oculto' }, c.marca === 'anadida' ? ' (línea añadida)' : ' (línea quitada)')));
      });
      rejilla.append(fila);
    });
    cierraSalto();

    sec.append(
      h('div', { clase: 'comparacion__cabeza' },
        h('h3', { id: 'comp-titulo', clase: 'comparacion__titulo' }, cols.length > 2 ? 'La pieza, capa por capa' : 'La pieza, capa por capa: base y derivado'),
        h('p', { clase: 'leyenda' }, h('span', { clase: 'leyenda__m leyenda__m--mas' }, 'añadida'), h('span', { clase: 'leyenda__m leyenda__m--menos' }, 'quitada'), h('span', { clase: 'leyenda__m leyenda__m--pal' }, 'palabras que cambian'))),
      controles, h('div', { clase: 'diff__marco' }, rejilla));
    if (!filas.some((f) => f.cambia)) sec.append(h('p', { clase: 'apagado' }, 'Con esta comparación no hay diferencias.'));
    return sec;
  }

  // ---------- la orden siguiente ----------
  function cajaOrden(d) {
    const s = d.siguiente;
    const caja = h('section', { clase: `orden orden--${s.clase}`, 'aria-labelledby': 'orden-titulo' },
      h('div', { clase: 'orden__cabeza' },
        h('h3', { id: 'orden-titulo', clase: 'orden__titulo' }, 'Lo que toca ahora: ', h('span', null, s.titulo)),
        h('p', { clase: 'orden__solo' }, h('span', { clase: 'candado', 'aria-hidden': 'true' }), 'Esta pantalla no ejecuta nada')),
      s.texto && h('p', { clase: 'orden__texto' }, s.texto));
    for (const paso of s.pasos) {
      caja.append(h('div', { clase: 'orden__paso' },
        h('p', { clase: 'orden__etiqueta' }, paso.tipo === 'agente' ? 'A tu agente' : 'En la terminal', ' · ', paso.etiqueta),
        h('div', { clase: `orden__linea orden__linea--${paso.tipo}` }, h('code', null, paso.orden), botonCopiar(paso.orden))));
    }
    return caja;
  }

  function decision(d) {
    const x = d.propuesta.decision;
    if (!x) return null;
    return h('section', { clase: `decision decision--${x.tipo}` },
      h('h3', { clase: 'bloque__titulo' }, x.tipo === 'aprobada' ? 'Aprobada' : 'Rechazada'),
      h('p', null, `${x.tipo === 'aprobada' ? 'Aprobó' : 'Rechazó'} ${x.por} el ${fecha(x.fecha)}`, x.version ? `, para la versión ${x.version} del catálogo del equipo` : '', '.'),
      x.motivo && h('p', null, h('strong', null, 'Motivo: '), x.motivo),
      x.revision && h('p', { clase: 'apagado' }, 'Revisión citada: ', h('code', null, huellaCorta(x.revision))));
  }

  // ---------- el detalle ----------
  function cuerpoMejora(d) {
    const out = [cabeza(d)];
    if (d.estado === 'consolidada-en') out.push(h('p', { clase: 'aviso' }, `Esta mejora se juntó en ${d.consolidadaEn}: se decide allí. `, h('a', { href: `#${d.consolidadaEn}` }, `Ir a ${d.consolidadaEn}`)));
    const sc = d.estado === 'sin-consolidar' && d.hermanas.length;
    if (sc) out.push(h('div', { clase: 'aviso aviso--cumulo' }, glifo('proyecto', 'glifo glifo--mini'),
      h('p', null, h('strong', null, `${d.hermanas.length + 1} mejoras de ${d.propuesta.base.id}`), `: ${d.id} y ${d.hermanas.map((x) => x.id).join(', ')}. Se consolidan juntas en una sola pieza.`),
      h('button', { type: 'button', clase: 'boton-fino', onclick: () => { estado.juntas = true; estado.marca = 'todo'; pintaDetalle(); $('.comparacion').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 'Verlas juntas')));
    out.push(infoMejora(d), comparacion(d));
    if (estado.juntas && d.hermanas.length) out.push(h('div', { clase: 'info info--hermanas' }, d.hermanas.map((x) => bloque(`${x.id} · ${quien(x.proponente)}`, h('p', { clase: 'texto-grande' }, x.que), h('p', null, x.motivo)))));
    if (d.consolidacion) out.push(h('section', { clase: 'nota' }, h('h3', { clase: 'bloque__titulo' }, 'Cómo se consolidó', d.propuesta.consolidacion && h('span', { clase: 'nota__quien' }, ` · ${quien(d.propuesta.consolidacion.por)}, ${fecha(d.propuesta.consolidacion.fecha)}${d.propuesta.consolidacion.junta && d.propuesta.consolidacion.junta.length ? `, con ${d.propuesta.consolidacion.junta.join(', ')}` : ''}`)), markdown(d.consolidacion)));
    out.push(decision(d), cajaOrden(d));
    return out;
  }

  function cuerpoPropuesta(d) {
    const p = d.propuesta;
    const out = [cabeza(d)];
    out.push(h('div', { clase: 'info' },
      bloque('Qué propone', h('p', { clase: 'texto-grande' }, p.que && p.que.es)),
      bloque('Por qué', h('p', null, p.motivo && p.motivo.es)),
      bloque('De qué sesión sale', h('p', { clase: 'mono sesion' }, p.sesion), Array.isArray(p.evidencia) && p.evidencia.length > 0 && h('details', { clase: 'plegable' }, h('summary', null, `Evidencia (${p.evidencia.length})`), h('ul', { clase: 'evidencia' }, p.evidencia.map((x) => h('li', null, x))))),
      (p.comparacion || p.limites) && bloque('Con qué se compara y sus límites', p.comparacion && h('p', null, p.comparacion.es), p.limites && h('p', { clase: 'apagado' }, p.limites.es))));
    const trae = d.piezas;
    out.push(h('section', { clase: 'trae' }, h('h3', { clase: 'bloque__titulo' }, `Qué trae (${trae.length})`),
      h('div', { clase: 'trae__lista' }, trae.map((x) => h('article', { clase: 'pieza' },
        h('div', { clase: 'pieza__cabeza' }, glifo('equipo', 'glifo glifo--chico'), h('div', null, h('p', { clase: 'pieza__id' }, h('span', { clase: 'mono' }, x.id), h('span', { clase: 'etq' }, x.tipo), x.version && h('span', { clase: 'etq etq--v' }, `v${x.version}`), x.versionAnterior && h('span', { clase: 'etq etq--v' }, `sustituye a v${x.versionAnterior}`), x.ambito === 'empresa' && h('span', { clase: 'etq etq--empresa', title: 'Norma de empresa: solo la aprueba quien aprueba lo de empresa y solo la sustituye otra de empresa' }, '🔒 empresa'), x.ambito === 'proyecto' && h('span', { clase: 'etq etq--proyecto' }, 'proyecto'), x.decision && x.decision.excepcionDe && h('span', { clase: 'etq etq--excepcion' }, `excepción de ${x.decision.excepcionDe}`)), h('p', { clase: 'pieza__titulo' }, x.titulo && (x.titulo.es || x.titulo)))),
        x.decision && x.decision.excepcion && h('p', { clase: 'pieza__excepcion' }, h('strong', null, `Caduca el ${fecha(x.decision.excepcion.caduca)}. `), x.decision.excepcion.motivo && x.decision.excepcion.motivo.es),
        x.texto && h('details', { clase: 'plegable' }, h('summary', null, x.archivo || 'Contenido'), h('pre', { clase: 'pieza__texto' }, x.texto)))))));
    if (d.revision) out.push(h('section', { clase: 'nota' }, h('details', { clase: 'plegable plegable--grande' }, h('summary', null, 'REVISION.md · lo que acabaría publicado'), markdown(d.revision))));
    out.push(decision(d));
    if (d.siguiente.pasos.length || d.estado === 'pendiente') out.push(cajaOrden(d));
    return out;
  }

  function pintaDetalle() {
    const d = estado.detalle;
    if (!d) return;
    dom.detalle.replaceChildren(...(d.tipo === 'mejora' ? cuerpoMejora(d) : cuerpoPropuesta(d)).filter(Boolean));
    document.title = `${d.id} · Pantalla del administrador`;
  }

  async function abre(id, { desplaza = false } = {}) {
    estado.id = id;
    estado.juntas = false; estado.marca = 'todo'; estado.solo = false;
    pintaBuzon();
    dom.detalle.setAttribute('aria-busy', 'true');
    try {
      estado.detalle = await pide(`/api/propuestas/${id}`);
      fallo(null);
      pintaDetalle();
      if (desplaza && window.matchMedia('(max-width: 1000px)').matches) dom.detalle.scrollIntoView({ block: 'start' });
    } catch (e) { fallo(e); dom.detalle.replaceChildren(h('p', { clase: 'vacio' }, `No se puede enseñar ${id}.`)); }
    dom.detalle.removeAttribute('aria-busy');
  }

  async function carga({ conservar = false } = {}) {
    try {
      const r = await pide('/api/propuestas');
      estado.lista = r.propuestas;
      fallo(null);
    } catch (e) { fallo(e); return; }
    const del = (location.hash || '').slice(1);
    const elegido = estado.lista.find((x) => x.id === del) || (conservar && estado.lista.find((x) => x.id === estado.id))
      || estado.lista.find((x) => x.estado === 'sin-consolidar') || estado.lista.find((x) => x.estado === 'pendiente') || estado.lista[0];
    if (!elegido) { pintaBuzon(); dom.detalle.replaceChildren(h('p', { clase: 'vacio' }, 'Todavía no hay ninguna propuesta. Cuando un programador mande una mejora con el MCP, aparecerá aquí.')); return; }
    if (conservar && estado.id === elegido.id && estado.detalle) {
      // se refresca sin perder lo que se estaba mirando
      const { juntas, marca, solo } = estado;
      await abre(elegido.id);
      Object.assign(estado, { juntas, marca, solo });
      pintaDetalle();
    } else await abre(elegido.id);
  }

  // ---------- arranque ----------
  $('[data-glifo-marca]').replaceWith(glifo(['libro', 'equipo', 'proyecto'], 'cabecera__capas'));
  $('[data-recargar]').addEventListener('click', () => carga({ conservar: true }));
  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (/^PR-\d{4}$/.test(id) && id !== estado.id) abre(id, { desplaza: true }); });
  window.addEventListener('focus', () => { if (estado.lista.length) carga({ conservar: true }); });
  carga();
})();
