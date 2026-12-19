// El glosario: índice de términos a la izquierda y, a la derecha, la ficha elegida. Los datos salen de datos-es.json o datos-en.json.
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const TEXTOS = {
    es: {
      salto: 'Saltar al contenido', titulo: 'Glosario', barra: 'Catálogo del libro SDD', explorar: 'Explorar', arranque: 'Petición de inicio', modelo: 'Modelo del proyecto', guia: 'Guía explicada', terminos: 'Términos', buscar: 'Buscar un término', cargando: 'Cargando las fichas…',
      entradilla: 'Cada ficha explica un término con un ejemplo y propone formas de aplicarlo en tu proyecto. Las peticiones en verde se pueden copiar y dar a tu agente.',
      pagina: 'Glosario del catálogo SDD · hardMent', recos: 'Recomendaciones', relacionado: 'Relacionado', mas: 'Para saber más', libro: 'En el libro', enCatalogo: 'Verlo en el catálogo',
      peticion: 'Petición', skill: 'Skill', hook: 'Hook', copiar: 'Copiar', copiada: 'Copiada', completa: 'Ver la petición completa', ejemplo: 'Ejemplo', nada: 'Ningún término coincide con «{q}».', abreCatalogo: 'Este término se explica con sus piezas en el catálogo',
      fallo: 'No se han podido cargar las fichas. Recarga la página; si sigue igual, inténtalo más tarde.', anterior: 'Anterior', siguiente: 'Siguiente', eligeSeccion: 'Elige una sección o busca un término', cuantos: '{n} términos', soloEs: '', otro: '¿Buscas solo la definición?', otroEnlace: 'Están todas en el mapa de términos del libro.'
    },
    en: {
      salto: 'Skip to content', titulo: 'Glossary', barra: 'SDD book catalogue', explorar: 'Explore', arranque: 'Starter prompt', modelo: 'Project model', guia: 'Explanatory guide', terminos: 'Terms', buscar: 'Search for a term', cargando: 'Loading the entries…',
      entradilla: 'Each entry explains a term with an example and suggests ways to apply it in your project. You can copy the prompts in green and give them to your agent.',
      pagina: 'SDD catalogue glossary · hardMent', recos: 'Recommendations', relacionado: 'Related', mas: 'Further reading', libro: 'In the book', enCatalogo: 'See it in the catalogue',
      peticion: 'Prompt', skill: 'Skill', hook: 'Hook', copiar: 'Copy', copiada: 'Copied', completa: 'See the full prompt', ejemplo: 'Example', nada: 'No term matches “{q}”.', abreCatalogo: 'This term is explained with its pieces in the catalogue',
      fallo: 'The entries could not be loaded. Reload the page; if it still does not work, try again later.', anterior: 'Previous', siguiente: 'Next', eligeSeccion: 'Choose a section or search for a term', cuantos: '{n} terms', soloEs: 'This entry is only available in Spanish for now.', otro: 'Only need the definition?', otroEnlace: 'They are all in the map of the book’s terms.'
    }
  };
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const T = (k, v) => TEXTOS[L][k].replace(/\{(\w+)\}/g, (_, n) => v[n]);
  document.documentElement.lang = L;
  document.title = T('pagina');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.getAttribute('data-t')); });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T(e.getAttribute('data-t-label'))));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));
  $('[data-filtro]').placeholder = T('buscar');

  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const catalogo = frag => `../?lang=${L}#/${frag}`;
  // marcas mínimas dentro del texto: *cursiva*, `código` y [texto](https://…) o [texto](#arranque)
  const txt = t => esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|#arranque)\)/g, (_, a, u) => `<a href="${u === '#arranque' ? catalogo('arranque') : u}">${a}</a>`)
    .replace(/(^|[\s(«“])\*([^*]+)\*/g, '$1<em>$2</em>');
  const codigo = t => esc(t).replace(/(^|[^!=])==(?!=)([\s\S]*?[^!=])==(?!=)/g, '$1<mark>$2</mark>');
  const ps = l => (l || []).map(p => `<p>${txt(p)}</p>`).join('');
  const llano = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  let D, donde = new Map(), orden = [];
  function pieza(id) {
    const p = D.piezas[id]; if (!p) return '';
    if (id === 'P-000') return `<div class="peticion peticion--enlace"><div class="peticion__cab"><span class="clase">${T('peticion')}</span><b>${esc(p.titulo)}</b><a href="${catalogo('arranque')}">${T('completa')}</a></div></div>`;
    if (p.tipo === 'peticion') return `<div class="peticion"><div class="peticion__cab"><span class="clase">${T('peticion')}</span><a class="peticion__id" href="${catalogo('p/' + id)}">${id}</a><b>${esc(p.titulo)}</b><button type="button" data-copiar="${id}">${T('copiar')}</button></div><p class="peticion__texto">${esc(p.texto.trim())}</p></div>`;
    const k = p.tipo === 'skill' ? 'skill' : 'hook';
    return `<div class="${k}"><span class="clase">${T(k)}</span><span><a href="${catalogo('p/' + id)}"><b>${esc(p.titulo)}</b></a> ${esc(p.descripcion || '')}</span></div>`;
  }
  function bloque(b) {
    const h = b.titulo ? `<h3>${txt(b.titulo)}</h3>` : '';
    if (b.tipo === 'nota') return h + (b.parrafos || []).map(p => `<p class="nota">${txt(p)}</p>`).join('');
    if (b.tipo === 'tabla') return `${h}<div class="tabla"><table><thead><tr>${b.columnas.map(c => `<th scope="col">${txt(c)}</th>`).join('')}</tr></thead><tbody>${b.filas.map(r => `<tr>${r.map(c => `<td>${txt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (b.tipo === 'ejemplo') return `<div class="ejemplo"><h3><span class="ejemplo__clase">${T('ejemplo')}</span>${b.titulo ? txt(b.titulo) : ''}</h3>${ps(b.parrafos)}${b.codigo ? `<pre><code>${codigo(b.codigo)}</code></pre>` : ''}${ps(b.despues)}</div>`;
    return h + ps(b.parrafos);
  }
  function chip(id) {
    const t = donde.get(id); if (!t) return '';
    return `<a href="${t.ficha ? '#' + id : catalogo('c/' + id)}">${esc(t.nombre)}</a>`;
  }
  function ficha(id) {
    const f = D.fichas[id], t = donde.get(id), s = t.sec, i = orden.indexOf(id);
    const vecino = (j, k) => orden[j] ? `<a class="vecinos__${k}" href="#${orden[j]}"><small>${T(k)}</small>${esc(donde.get(orden[j]).nombre)}</a>` : '<span></span>';
    const fuentes = (f.fuentes || []).map(x => `<li>${txt(x.texto)}${x.url && /^https?:/.test(x.url) ? ` <a href="${esc(x.url)}">${esc(x.etiqueta || x.url)}</a>` : ''}</li>`).join('');
    const rel = (f.relacionadas || []).map(chip).join('');
    // Las piezas conservan el número de la recomendación, incluso si hay recomendaciones sin pieza.
    const piezas = f.recomendaciones.map((r, j) => {
      const contenido = r.pieza && pieza(r.pieza);
      return contenido ? `<li value="${j + 1}" aria-labelledby="reco-${j}">${contenido}</li>` : '';
    }).join('');
    const es = f.soloEs ? ' lang="es"' : '';
    return `<article class="ficha"${es}>
  <header class="ficha__cab"><div class="cab__texto"><p class="migas"><a href="#${s.id}">${esc(s.de ? s.de + ' › ' + s.nombre : s.nombre)}</a></p><h2 tabindex="-1">${esc(t.nombre)}${f.subtitulo ? ` <small>${esc(f.subtitulo)}</small>` : ''}</h2><p class="frase">${txt(f.definicion)}</p></div>${f.dibujo || s.dibujo || ''}</header>
  ${f.soloEs && T('soloEs') ? `<p class="solo-es" lang="en">${T('soloEs')}</p>` : ''}
  <div class="cuerpo"><div class="principal"><div class="explica">${f.bloques.map(bloque).join('')}</div>
  <div class="aplica"><h3>${T('recos')}</h3><ol class="recos">${f.recomendaciones.map((r, j) => `<li><h4 id="reco-${j}">${txt(r.titulo)}</h4><p>${txt(r.texto)}</p>${r.aparte ? `<p class="aparte">${txt(r.aparte)}</p>` : ''}</li>`).join('')}</ol></div>
  ${piezas ? `<ol class="piezas">${piezas}</ol>` : ''}</div>
  <aside class="lateral">${fuentes ? `<div><h3>${T('mas')}</h3><ul class="fuentes">${fuentes}</ul></div>` : ''}${f.libro ? `<div><h3>${T('libro')}</h3><p>${esc(f.libro)}</p></div>` : ''}${rel ? `<div><h3>${T('relacionado')}</h3><div class="chips">${rel}</div></div>` : ''}<div><a class="al-catalogo" href="${catalogo('c/' + id)}">${T('enCatalogo')}</a></div></aside></div>
  <nav class="vecinos">${vecino(i - 1, 'anterior')}${vecino(i + 1, 'siguiente')}</nav>
</article>`;
  }
  const enlaceTermino = t => `<a href="${t[2] ? '#' + t[0] : catalogo('c/' + t[0])}"${t[2] ? ` data-ficha="${t[0]}"` : ` class="fuera" title="${T('abreCatalogo')}"`} data-busca="${esc(llano(t[1] + ' ' + t[3].replace(/-/g, ' ')))}">${esc(t[1])}</a>`;
  function portada() {
    return `<section class="portada"><h2>${T('eligeSeccion')}</h2><div class="tarjetas">${D.secciones.map(s => `<a class="tarjeta" href="#${s.id}"><span class="tarjeta__dibujo">${s.dibujo || ''}</span><span class="tarjeta__texto"><b>${esc(s.nombre)}</b><span>${esc(s.que)}</span><small>${T('cuantos', { n: s.terminos.length })}</small></span></a>`).join('')}</div><p class="otro">${T('otro')} <a href="/lecturas/sdd-a82e2bcce8e5/${L === 'en' ? 'en/' : ''}glosario.html">${T('otroEnlace')}</a></p></section>`;
  }
  function seccion(s) {
    return `<section class="seccion"><header class="ficha__cab"><div class="cab__texto">${s.de ? `<p class="migas">${esc(s.de)}</p>` : ''}<h2 tabindex="-1">${esc(s.nombre)}</h2><p class="frase">${esc(s.que)}</p></div>${s.dibujo || ''}</header><ul class="definiciones">${s.terminos.map(t => `<li>${enlaceTermino(t)}${t[2] ? `<p>${txt(D.fichas[t[0]].definicion)}</p>` : `<p class="tenue">${(t[4] || []).map(([k, n]) => `<span class="marca marca--${k === 'peticion' || k === 'skill' ? k : 'hook'}">${T(k === 'peticion' || k === 'skill' ? k : 'hook')}</span> ${esc(n)}`).join('<br>')}</p>`}</li>`).join('')}</ul></section>`;
  }
  function muestra(enfoca) {
    const id = decodeURIComponent(location.hash.slice(1)), p = $('[data-panel]'), sec = D.secciones.find(s => s.id === id);
    const t = donde.get(id);
    if (t && !t.ficha) { location.replace(catalogo('c/' + id)); return; }
    $('[aria-controls="familias"]').setAttribute('aria-expanded', 'false');
    p.innerHTML = t ? ficha(id) : sec ? seccion(sec) : portada();
    const abierta = t ? t.sec.id : sec ? sec.id : null;
    document.querySelectorAll('.familia').forEach(f => { if (f.getAttribute('data-seccion') === abierta) f.open = true; else if (!$('[data-filtro]').value) f.open = false; });
    document.querySelectorAll('[data-lista] a').forEach(a => { if (a.getAttribute('data-ficha') === id) { a.setAttribute('aria-current', 'true'); const l = $('[data-lista]'); if (a.offsetTop < l.scrollTop || a.offsetTop > l.scrollTop + l.clientHeight - 40) l.scrollTop = a.offsetTop - l.clientHeight / 3; } else a.removeAttribute('aria-current'); });
    document.title = (t ? t.nombre + ' · ' : sec ? sec.nombre + ' · ' : '') + T('pagina');
    if (enfoca) {
      const arriba = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hm-envoltura-alto')) || 0, y = p.getBoundingClientRect().top;
      if (y < arriba || y > window.innerHeight * 0.5) window.scrollTo(0, window.scrollY + y - arriba - 12);
      const h = p.querySelector('h2[tabindex]'); if (h) h.focus({ preventScroll: true });
    }
  }
  function filtra() {
    const q = llano($('[data-filtro]').value.trim()); let n = 0;
    document.querySelectorAll('.familia').forEach(f => {
      let hay = 0;
      f.querySelectorAll('li').forEach(li => { const si = !q || li.firstElementChild.getAttribute('data-busca').includes(q); li.hidden = !si; if (si) hay++; });
      f.hidden = !hay; n += hay; if (q) f.open = true;
    });
    const x = $('[data-nada]'); x.hidden = n > 0; x.textContent = n ? '' : T('nada', { q: $('[data-filtro]').value.trim() });
    if (!q) { const a = $('[data-lista] a[aria-current]'); document.querySelectorAll('.familia').forEach(f => { f.open = !!a && f.contains(a); }); }
  }
  fetch(`datos-${L}.json`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(d => {
    D = d;
    for (const s of D.secciones) for (const t of s.terminos) { donde.set(t[0], { nombre: t[1], ficha: !!t[2], sec: s }); if (t[2]) orden.push(t[0]); }
    $('[data-lista]').innerHTML = D.secciones.map(s => `<details class="familia" data-seccion="${s.id}"><summary>${esc(s.nombre)}<span>${s.terminos.length}</span></summary><ul>${s.terminos.map(t => `<li>${enlaceTermino(t)}</li>`).join('')}</ul></details>`).join('');
    const abrir = $('[aria-controls="familias"]');
    abrir.addEventListener('click', () => abrir.setAttribute('aria-expanded', String(abrir.getAttribute('aria-expanded') !== 'true')));
    $('[data-filtro]').addEventListener('input', () => {
      abrir.setAttribute('aria-expanded', 'true');
      filtra();
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-copiar]');
      if (b) { navigator.clipboard.writeText(D.piezas[b.getAttribute('data-copiar')].texto.trim()).then(() => { b.textContent = T('copiada'); setTimeout(() => { b.textContent = T('copiar'); }, 1400); }); return; }
      if (e.target.closest('[data-portada]')) { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); muestra(true); }
    });
    window.addEventListener('hashchange', () => muestra(true));
    window.addEventListener('popstate', () => { if (!location.hash) muestra(false); });
    muestra(false);
  }).catch(() => { $('[data-panel]').innerHTML = `<p class="cargando">${T('fallo')}</p>`; });
})();
