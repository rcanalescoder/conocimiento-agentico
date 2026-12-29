// Tres entradas a las mismas fichas bilingües. Los identificadores y enlaces del catálogo se conservan.
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const TEXTOS = {
    es: {
      salto: 'Saltar al contenido', titulo: 'Glosario', barra: 'Catálogo de activos agénticos', explorar: 'Explorar', fichas: 'Fichas', arranque: 'Petición de inicio', modelo: 'Modelo del proyecto', visor: 'Visor', guia: 'Guía explicada', terminos: 'Términos', cargando: 'Cargando las fichas…',
      pagina: 'Glosario del catálogo de activos agénticos · hardMent', recos: 'Recomendaciones', relacionado: 'Relacionado', mas: 'Para saber más', libro: 'En el libro', enCatalogo: 'Verlo en el catálogo',
      peticion: 'Petición', skill: 'Skill', hook: 'Hook', copiar: 'Copiar', copiada: 'Copiada', libroInicio: 'Texto del libro (P-000)', inicio: 'Para empezar, abre P-142', ejemplo: 'Ejemplo', nada: 'Ningún término coincide con «{q}».', abreCatalogo: 'Este término se explica con sus piezas en el catálogo',
      fallo: 'No se han podido cargar las fichas. Recarga la página; si sigue igual, inténtalo más tarde.', anterior: 'Anterior', siguiente: 'Siguiente', eligeSeccion: 'Elige una sección o busca un término', cuantos: '{n} términos', soloEs: '', otro: '¿Buscas solo la definición?', otroEnlace: 'Están todas en el mapa de términos del libro.'
    },
    en: {
      salto: 'Skip to content', titulo: 'Glossary', barra: 'Agentic assets catalogue', explorar: 'Explore', fichas: 'Item sheets', arranque: 'Starter prompt', modelo: 'Project model', visor: 'Viewer', guia: 'Explanatory guide', terminos: 'Terms', cargando: 'Loading the entries…',
      pagina: 'Agentic assets catalogue glossary · hardMent', recos: 'Recommendations', relacionado: 'Related', mas: 'Further reading', libro: 'In the book', enCatalogo: 'See it in the catalogue',
      peticion: 'Prompt', skill: 'Skill', hook: 'Hook', copiar: 'Copy', copiada: 'Copied', libroInicio: 'Book text (P-000)', inicio: 'To get started, open P-142', ejemplo: 'Example', nada: 'No term matches “{q}”.', abreCatalogo: 'This term is explained with its pieces in the catalogue',
      fallo: 'The entries could not be loaded. Reload the page; if it still does not work, try again later.', anterior: 'Previous', siguiente: 'Next', eligeSeccion: 'Choose a section or search for a term', cuantos: '{n} terms', soloEs: 'This entry is only available in Spanish for now.', otro: 'Only need the definition?', otroEnlace: 'They are all in the map of the book’s terms.'
    }
  };
  Object.assign(TEXTOS.es, {
    consultar: 'Consultar el glosario', uso: 'Por uso', categorias: 'Categorías', alfabeto: 'A–Z',
    limpiar: 'Borrar búsqueda', buscar: 'Buscar un término', indice: 'Índice alfabético',
    recuento: '{n} términos en {c} categorías', verTodos: 'Todos los términos de este paso', avance: 'Paso {n} de {total}',
    ruta: 'Elige un paso', anteriorPaso: 'Paso anterior', siguientePaso: 'Paso siguiente', relacion: 'Tres preguntas para este paso',
    porCategoria: 'Explora por categorías', volver: 'Volver', inicio: 'Volver al glosario', ejemploReserva: 'Ejemplo de uso',
    resultados: 'Resultados para «{q}»', uno: '1 término', falta: 'Prueba con otra palabra o consulta el índice alfabético.',
    sobre: 'En la definición', ir: 'Ir a la letra', simbolos: 'Símbolos', alIndice: 'Volver al índice', de: 'de', cap: 'Consultar',
    deUso: 'Ir al paso', todos: 'Ver todos', porNombre: 'Por nombre', ejemploCaso: 'Reservas de pádel', porOrden: 'Elige una letra'
  });
  Object.assign(TEXTOS.en, {
    consultar: 'Browse the glossary', uso: 'By task', categorias: 'Categories', alfabeto: 'A–Z',
    limpiar: 'Clear search', buscar: 'Search for a term', indice: 'Alphabetical index',
    recuento: '{n} terms in {c} categories', verTodos: 'All terms in this step', avance: 'Step {n} of {total}',
    ruta: 'Choose a step', anteriorPaso: 'Previous step', siguientePaso: 'Next step', relacion: 'Three questions for this step',
    porCategoria: 'Browse by category', volver: 'Back', inicio: 'Back to the glossary', ejemploReserva: 'Example',
    resultados: 'Results for “{q}”', uno: '1 term', falta: 'Try another word or browse the alphabetical index.',
    sobre: 'In the definition', ir: 'Go to letter', simbolos: 'Symbols', alIndice: 'Back to the index', de: 'of', cap: 'View',
    deUso: 'Go to step', todos: 'Show all', porNombre: 'By name', ejemploCaso: 'Padel court bookings', porOrden: 'Choose a letter'
  });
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

  let D, orden = [];
  const donde = new Map();
  function pieza(id) {
    const p = D.piezas[id]; if (!p) return '';
    if (id === 'P-000') return `<div class="peticion peticion--enlace"><div class="peticion__cab"><span class="clase">${T('peticion')}</span><b>${T('libroInicio')}</b><a href="${catalogo('arranque')}">${T('inicio')}</a></div></div>`;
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
    const vecino = (j, k) => i >= 0 && orden[j] ? `<a class="vecinos__${k}" href="#${orden[j]}"><small>${T(k)}</small>${esc(donde.get(orden[j]).nombre)}</a>` : '<span></span>';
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
  // Cada categoría pertenece a un solo paso. Las preguntas enlazan conceptos reales del glosario.
  const bi = (es, en) => L === 'es' ? es : en;
  const pasos = [
    {
      titulo: bi('Explicar la idea', 'Explain the idea'),
      categorias: ['que-se-pide', 'especificar'],
      titular: bi('«Quiero que los socios puedan reservar una pista de pádel»', '“I want members to be able to book a padel court”'),
      ejemplo: bi('Antes de pedirle código al agente, aclara quién puede reservar, con cuánta antelación y qué verá cuando la reserva esté confirmada.', 'Before asking the agent for code, clarify who can book, how far ahead and what they will see when the booking is confirmed.'),
      preguntas: [
        [8, bi('¿Solo reservan los socios o también recepción?', 'Can reception staff book a court too?')],
        [2, bi('¿Con cuántos días de antelación se puede reservar?', 'How many days ahead can someone book?')],
        [3, bi('¿Cómo sé que la pista ha quedado reservada?', 'How do I know the court has been booked?')]
      ]
    }, {
      titulo: bi('Diseñar la solución', 'Design the solution'),
      categorias: ['como-se-organiza', 'dominio'],
      titular: bi('Una pista, una hora y una reserva', 'One court, one time slot and one booking'),
      ejemplo: bi('Un socio puede cambiar de hora sin perder su reserva. Decide qué datos la identifican y cómo se ponen de acuerdo el calendario y la aplicación.', 'A member can change the time without losing a booking. Decide which details identify it and how the calendar and app will work together.'),
      preguntas: [
        [20, bi('¿Cómo se relacionan los socios, las pistas y las reservas?', 'How do members, courts and bookings relate?')],
        [16, bi('¿Por qué guardar la reserva en un único lugar?', 'Why keep the booking in a single place?')],
        [23, bi('¿Qué información debe recibir el calendario?', 'What information does the calendar need?')]
      ]
    }, {
      titulo: bi('Trabajar con el agente', 'Work with the agent'),
      categorias: ['agente', 'como-trabaja-el-agente', 'herramientas-del-oficio'],
      titular: bi('Primero, consultar las pistas libres', 'Start by checking which courts are free'),
      ejemplo: bi('Pide al agente que muestre los huecos disponibles antes de encargarle los cobros y las cancelaciones. Así puedes probar el primer recorrido con el club.', 'Ask the agent to show available slots before asking it to handle payments and cancellations. The club can try the first part of the journey.'),
      preguntas: [
        [284, bi('¿Qué puede hacer el agente además de responder?', 'What can the agent do besides replying?')],
        [286, bi('¿Qué ficheros y herramientas necesita para hacerlo?', 'Which files and tools does it need?')],
        [296, bi('¿Por qué conviene separar las reservas de los cobros?', 'Why handle bookings and payments separately?')]
      ]
    }, {
      titulo: bi('Comprobar el resultado', 'Check the result'),
      categorias: ['comprobar', 'como-se-comprueba'],
      titular: bi('Dos socios piden la última pista a la vez', 'Two members want the last court at the same time'),
      ejemplo: bi('El club solo puede confirmar una reserva. Repite el caso y comprueba tanto lo que ve cada socio como lo que queda guardado en el calendario.', 'The club can confirm only one booking. Repeat the case and check both what each member sees and what the calendar records.'),
      preguntas: [
        [298, bi('¿Qué resultado aceptamos y qué prueba lo demuestra?', 'What result will we accept and what proves it?')],
        [26, bi('¿Qué pasa justo cuando termina el plazo?', 'What happens exactly at the deadline?')],
        [67, bi('¿Cómo descubriremos si vuelve la doble reserva?', 'How will we catch double bookings if they return?')]
      ]
    }, {
      titulo: bi('Proteger datos y reglas', 'Protect data and rules'),
      categorias: ['seguridad', 'como-se-protege'],
      titular: bi('¿Puede Ana cancelar la reserva de Luis?', 'Can Ana cancel Luis’s booking?'),
      ejemplo: bi('Cada socio puede cancelar sus propias reservas. Recepción puede hacerlo por otra persona. Escribe esa diferencia y comprueba que la aplicación la respeta.', 'Members can cancel their own bookings. Reception can do it for someone else. Record that distinction and check that the application respects it.'),
      preguntas: [
        [108, bi('¿Qué sucede cuando alguien intenta cancelar una reserva ajena?', 'What happens if someone tries to cancel another member’s booking?')],
        [106, bi('¿Qué puede hacer una cuenta recién creada?', 'What can a newly created account do?')],
        [84, bi('¿Quién puede cambiar la regla del club?', 'Who can change the club rule?')]
      ]
    }, {
      titulo: bi('Entregar y mantener', 'Release and maintain'),
      categorias: ['integrar-y-entregar', 'usarla-y-mantenerla'],
      titular: bi('Mañana el club abre con la nueva versión', 'The club opens with the new version tomorrow'),
      ejemplo: bi('Quedan reservas de la semana pasada. Antes de publicar, comprueba que sigan ahí y ensaya cómo volver a trabajar si falla la actualización.', 'Bookings made last week are still open. Before releasing, check that they remain available and rehearse how to resume work if the update fails.'),
      preguntas: [
        [120, bi('¿Qué pasa con las reservas que ya existían?', 'What happens to existing bookings?')],
        [114, bi('¿Qué versión recibirá el club?', 'Which version will the club receive?')],
        [349, bi('Si restauramos una copia, ¿podremos seguir reservando?', 'Can we still take bookings after restoring a backup?')]
      ]
    }, {
      titulo: bi('Cambiar una regla', 'Change a rule'),
      categorias: ['como-se-cambia', 'ciclo'],
      titular: bi('Ahora se puede reservar con dos semanas de antelación', 'Members can now book two weeks ahead'),
      ejemplo: bi('El club amplía el plazo de siete a catorce días. Localiza la regla anterior y deja claro que los precios y las condiciones de cancelación siguen igual.', 'The club extends the booking window from seven days to fourteen. Find the old rule and make clear that prices and cancellation terms stay the same.'),
      preguntas: [
        [94, bi('¿Quién solicitó la ampliación y para qué?', 'Who requested the extension and why?')],
        [90, bi('¿Qué parte del acuerdo cambia exactamente?', 'Which part of the agreement changes?')],
        [91, bi('¿Se ha modificado algo más que el plazo?', 'Has anything besides the booking window changed?')]
      ]
    }, {
      titulo: bi('Aprovechar lo aprendido', 'Reuse what you learnt'),
      categorias: ['conocimiento-entre-proyectos', 'coste-y-aprendizaje', 'espectro-y-variantes-del-metodo'],
      titular: bi('Otro club quiere reservar pistas de tenis', 'Another club wants to book tennis courts'),
      ejemplo: bi('Las pruebas de reservas simultáneas pueden servirte de nuevo. Los plazos del segundo club quizá sean distintos. Separa lo que puedes reutilizar de lo que hay que preguntar.', 'The tests for simultaneous bookings may work again. The new club may have different deadlines. Decide what to reuse and what to ask about.'),
      preguntas: [
        [197, bi('¿Qué aprendimos al evitar las reservas duplicadas?', 'What did we learn from preventing double bookings?')],
        [330, bi('¿Cómo encuentro el caso que probamos en el primer club?', 'How do I find the case we tested at the first club?')],
        [207, bi('¿Cuánto costó entregar el cambio que se aceptó?', 'How much did it cost to deliver the accepted change?')]
      ]
    }
  ];
  const porId = new Map(), pasoDe = new Map();
  const panel = $('[data-panel]'), campo = $('[data-filtro]');
  const comparar = new Intl.Collator(L, { sensitivity: 'base', numeric: true });
  const alfabetico = (a, b) => comparar.compare(a[1], b[1]) || comparar.compare(a[0], b[0]);
  const cuantos = n => n === 1 ? T('uno') : T('cuantos', { n });
  const codigoCap = n => 'CAP-' + String(n).padStart(4, '0');
  const letra = nombre => {
    const inicial = nombre[0].toLocaleUpperCase(L);
    const l = inicial === 'Ñ' && L === 'es' ? inicial : llano(inicial).toUpperCase();
    return /^[A-ZÑ]$/.test(l) ? l : '0';
  };
  let alfabeto, categorias, terminos, modo = 'uso', origen = 'uso', ultimaVista = 'uso';
  const tieneFicha = t => t[2] ? '#' + t[0] : catalogo('c/' + t[0]);
  const enlaceTermino = t => `<a href="${tieneFicha(t)}" data-ficha="${t[0]}">${esc(t[1])}</a>`;
  const volver = (url, texto) => `<a class="gl-volver" href="#${esc(url)}"><span aria-hidden="true">←</span> ${esc(texto)}</a>`;
  const tema = (sec, grande = true) => `<a class="gl-tema" href="#${sec.id}">
    ${grande ? `<span class="gl-dibujo" aria-hidden="true">${sec.dibujo}</span>` : ''}
    <span><b>${esc(sec.nombre)}</b>${grande ? `<span>${esc(sec.que)}</span>` : ''}<small>${cuantos(sec.terminos.length)} <span aria-hidden="true">→</span></small></span></a>`;
  function recorrido(n) {
    const paso = pasos[n], secciones = paso.categorias.map(id => porId.get(id));
    const preguntas = paso.preguntas.map(([num, texto]) => {
      const t = donde.get(codigoCap(num));
      return `<a href="#${codigoCap(num)}"><span>${esc(texto)}</span><strong>${esc(t.nombre)} <span aria-hidden="true">↗</span></strong></a>`;
    }).join('');
    const indice = pasos.map((p, i) => `<li><a href="#uso/${i+1}" ${n === i ? 'aria-current="step"' : ''}>
      <span class="gl-numero">${i + 1}</span><span>${esc(p.titulo)}</span></a></li>`).join('');
    const siguiente = n < pasos.length - 1 ? `<a class="gl-siguiente" href="#uso/${n+2}">${esc(pasos[n+1].titulo)} <span aria-hidden="true">→</span></a>` : `<a class="gl-siguiente" href="#categorias">${T('porCategoria')} →</a>`;
    return `<div class="gl-recorrido">
      <nav class="gl-ruta" aria-label="${T('ruta')}">
        <h2>${T('ruta')}</h2><ol>${indice}</ol>
        <label><span class="oculto">${T('ruta')}</span><select data-paso>${pasos.map((p,i) => `<option value="${i+1}"${i===n?' selected':''}>${i+1}. ${esc(p.titulo)}</option>`).join('')}</select></label>
      </nav>
      <section class="gl-paso">
        <div class="gl-historia">
          <div class="gl-escena">${secciones[0].dibujo}</div>
          <div class="gl-relato">
            <p class="gl-antetitulo"><span>${T('avance', { n:n+1, total:pasos.length })}</span> ${T('ejemploCaso')}</p>
            <h2 tabindex="-1">${esc(paso.titular)}</h2>
            <p>${esc(paso.ejemplo)}</p>
          </div>
        </div>
        <h3>${T('relacion')}</h3>
        <div class="gl-preguntas">${preguntas}</div>
        <div class="gl-resto"><h3>${T('verTodos')}</h3><div class="gl-temas-paso">${secciones.map(s=>tema(s,false)).join('')}</div></div>
        <div class="gl-avance">${n ? volver('uso/'+n, T('anteriorPaso')) : '<span></span>'}${siguiente}</div>
      </section>
    </div>`;
  }

  function porCategorias() {
    return `<section><div class="gl-fila"><h2 tabindex="-1">${T('porCategoria')}</h2><small>${T('recuento',{n:terminos.length,c:categorias.length})}</small></div>
      <div class="gl-categorias">${categorias.map(s=>tema(s)).join('')}</div></section>`;
  }
  function seccion(s) {
    return `<section class="seccion"><header class="ficha__cab"><div class="cab__texto">
      <p class="migas">${cuantos(s.terminos.length)}</p><h2 tabindex="-1">${esc(s.nombre)}</h2>
      <p class="frase">${esc(s.que)}</p></div>${s.dibujo}</header>
      <ul class="definiciones">${s.terminos.map(t=>`<li>${enlaceTermino(t)}<p>${txt(D.fichas[t[0]]?.definicion || T('abreCatalogo'))}</p></li>`).join('')}</ul></section>`;
  }
  function listaDeTerminos(grupo, explica=false) {
    return `<ul class="gl-lista${explica?' gl-resultados':''}">${grupo.map(t=>{
      const id=t[0], dato=donde.get(id);
      return `<li><a href="${tieneFicha(t)}" data-ficha="${id}">
        <span class="gl-item"><strong>${esc(t[1])}</strong><small>${esc(dato.sec.nombre)}</small></span>
        ${explica?`<span class="gl-def">${esc(dato.extracto)}</span>`:''}</a></li>`;
    }).join('')}</ul>`;
  }
  function indice(inicial) {
    const grupo = alfabeto.get(inicial);
    const filtros = [[null,T('todos')],...[...alfabeto.keys()].map(k=>[k,k==='0'?'#':k])];
    const barra=filtros.map(([k,n])=>`<a href="#az${k?'/'+k:''}" ${(k||'')===(grupo?inicial:'')?'aria-current="true"':''} aria-label="${k==='0'?T('simbolos'):n}">${n}</a>`).join('');
    return `<section><div class="gl-fila"><h2 tabindex="-1">${T('indice')}</h2><small>${cuantos(grupo?grupo.length:terminos.length)}</small></div>
      <nav class="gl-alfabeto" aria-label="${T('porOrden')}">${barra}</nav>
      ${[...alfabeto].filter(([k])=>!grupo||k===inicial).map(([k,filas])=>
        `<div class="gl-letra"><h3>${k==='0'?`<span aria-label="${T('simbolos')}">#</span>`:k}</h3>${listaDeTerminos(filas)}</div>`).join('')}</section>`;
  }
  function resultados(q) {
    const partes=llano(q).split(/\s+/).filter(Boolean);
    const nombres=[], definiciones=[];
    for (const t of terminos) {
      const dato=donde.get(t[0]);
      if(partes.every(p=>dato.claves.includes(p)))nombres.push(t);
      else if(partes.every(p=>dato.indice.includes(p)))definiciones.push(t);
    }
    const lista=nombres.concat(definiciones);
    orden=lista.map(t=>t[0]);
    const mensaje=lista.length?cuantos(lista.length):T('nada',{q});
    $('[data-estado]').textContent=mensaje;
    return `<section><div class="gl-fila"><h2 tabindex="-1">${esc(lista.length?T('resultados',{q}):mensaje)}</h2><small>${lista.length?mensaje:''}</small></div>
      ${nombres.length?listaDeTerminos(nombres,true):''}
      ${definiciones.length?`<h3 class="gl-sub">${T('sobre')} · ${definiciones.length}</h3>${listaDeTerminos(definiciones,true)}`:''}
      ${lista.length?'':`<p>${T('falta')}</p><a href="#az">${T('indice')} →</a>`}</section>`;
  }
  function volverAlOrigen(destino) {
    let texto=T('volver');
    if(destino.startsWith('buscar/')) texto=bi('Volver a los resultados','Back to results');
    else if(destino.startsWith('az')) texto=T('alIndice');
    else if(destino==='categorias') texto=T('categorias');
    else if(destino.startsWith('uso')) texto=pasos[pasoNumero(destino)].titulo;
    else if(porId.has(destino)) texto=porId.get(destino).nombre;
    return volver(destino,texto);
  }
  const pasoNumero = ruta => {
    const i=Number(ruta.split('/')[1])-1;
    return Number.isInteger(i) && pasos[i] ? i : 0;
  };
  function muestra(enfoca, escribiendo=false) {
    let ruta=location.hash.slice(1);
    let id;
    try { id=decodeURIComponent(ruta); } catch { id='uso'; }
    if (id === 'reservas') id = 'uso/4';
    const t=donde.get(id), sec=porId.get(id);
    if(t&&!t.ficha){location.replace(catalogo('c/'+id));return;}
    const busqueda=id.startsWith('buscar/') ? id.slice(7).trim() : '';
    if(!escribiendo)campo.value=busqueda;
    $('[data-limpiar]').hidden=!campo.value;
    $('[data-estado]').textContent='';
    let contenido='', titulo='';
    if(!t) {
      if(sec){
        if(!ultimaVista.startsWith('uso')||!pasos[pasoNumero(ultimaVista)].categorias.includes(id))ultimaVista='categorias';
        modo=ultimaVista==='categorias'?'categorias':'uso';
        orden=sec.terminos.map(t=>t[0]);
        contenido=volverAlOrigen(ultimaVista)+seccion(sec);
        titulo=sec.nombre;
      } else if(busqueda){
        modo='buscar';
        contenido=resultados(busqueda);
        titulo=busqueda;
      } else if(id==='categorias'){
        modo='categorias'; ultimaVista=modo;
        contenido=porCategorias(); titulo=T('categorias');
      } else if(id==='az'||id.startsWith('az/')){
        modo='az'; ultimaVista=ruta;
        const inicial=id.split('/')[1];
        orden=(alfabeto.get(inicial)||terminos).map(t=>t[0]);
        contenido=indice(inicial); titulo=T('indice');
      } else {
        const n=pasoNumero(id);
        modo='uso'; ruta='uso/'+(n+1); ultimaVista=ruta;
        orden=pasos[n].categorias.flatMap(k=>porId.get(k).terminos.map(t=>t[0]));
        contenido=recorrido(n); titulo=pasos[n].titulo;
      }
      origen=ruta;
    } else {
      if(!orden.includes(id)){
        orden=t.sec.terminos.map(t=>t[0]); origen=t.sec.id; modo='categorias';
      }
      contenido=volverAlOrigen(origen)+ficha(id);
      titulo=t.nombre;
    }
    document.querySelectorAll('[data-modo]').forEach(a=>{
      if(a.getAttribute('data-modo')===modo)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    panel.innerHTML=contenido;
    document.title=titulo+' · '+T('pagina');
    if(enfoca && !escribiendo){
      const h=panel.querySelector('h2[tabindex]');
      if(h)h.focus({preventScroll:true});
      const top=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hm-envoltura-alto'))||0;
      const y=$('.gl-herramientas').getBoundingClientRect().top;
      if(y<top||y>innerHeight*.6)window.scrollTo(0,Math.max(0,scrollY+y-top-8));
    }
  }
  function buscar(){
    const q=campo.value.trim();
    const ruta=q?'buscar/'+encodeURIComponent(q):ultimaVista;
    const accion=location.hash.startsWith('#buscar/')||!q?'replaceState':'pushState';
    history[accion](null,'','#'+ruta);
    muestra(false,true);
  }
  function preparar(d) {
    D=d;
    categorias=[...D.secciones].sort((a,b)=>comparar.compare(a.nombre,b.nombre));
    for (const sec of categorias) {
      porId.set(sec.id,sec);
      sec.terminos.sort(alfabetico);
      for(const [id,nombre,existe,alias] of sec.terminos) {
        const claves=llano([nombre,alias,alias.replace(/-/g,' '),id].join(' '));
        const extracto=(D.fichas[id]?.definicion||'').replace(/[*`]/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
        donde.set(id,{nombre,sec,ficha:!!existe,claves,extracto,indice:claves+' '+llano(extracto)});
      }
    }
    pasos.forEach((paso,n)=>paso.categorias.forEach(id=>pasoDe.set(id,n)));
    // Los temas nuevos siguen disponibles aunque el recorrido aún no tenga un paso específico.
    for(const sec of categorias) if(!pasoDe.has(sec.id))pasos[pasos.length-1].categorias.push(sec.id);
    terminos=categorias.flatMap(s=>s.terminos).sort(alfabetico);
    alfabeto=new Map();
    for(const t of terminos){
      const k=letra(t[1]);
      if(!alfabeto.has(k))alfabeto.set(k,[]);
      alfabeto.get(k).push(t);
    }
    $('[data-total]').textContent=T('recuento',{n:terminos.length,c:categorias.length});
    campo.addEventListener('input',buscar);
    $('[data-limpiar]').addEventListener('click',()=>{campo.value='';buscar();campo.focus()});
    $('[data-form]').addEventListener('submit',e=>{
      e.preventDefault();
      if(campo.value.trim()&&orden.length)location.hash=orden[0];
    });
    panel.addEventListener('change',e=>{if(e.target.matches('[data-paso]'))location.hash='uso/'+e.target.value});
    document.addEventListener('click',async e=>{
      const b=e.target.closest('[data-copiar]');
      if(b){
        try {
          await navigator.clipboard.writeText(D.piezas[b.getAttribute('data-copiar')].texto.trim());
          b.textContent=T('copiada');
        } catch { b.textContent=bi('Selecciona el texto para copiarlo','Select the text to copy it'); }
        setTimeout(()=>{b.textContent=T('copiar')},2200);
      }
    });
    window.addEventListener('hashchange',()=>muestra(true));
    muestra(false);
    const pie=document.createElement('p');
    pie.className='gl-libro';
    pie.innerHTML=`${T('otro')} <a href="/lecturas/sdd-a82e2bcce8e5/${L==='en'?'en/':''}glosario.html">${T('otroEnlace')}</a>`;
    $('.glosario').append(pie);
  }
  fetch(`datos-${L}.json`,{cache:'no-cache'}).then(r=>{
    if(!r.ok)throw new Error('HTTP '+r.status);
    return r.json();
  }).then(preparar).catch(err=>{
    panel.innerHTML=`<p class="cargando">${T('fallo')}</p>`;
    console.error(err);
  });
})();
