/* Búsqueda compartida del catálogo (Conocimiento agéntico de hardMent).
 *
 * Script clásico: sin import ni export, sin DOM y sin APIs de Node. Lo usan la web y el
 * servidor MCP, para que la misma consulta devuelva las mismas piezas en los dos sitios.
 * El servidor lleva una copia idéntica de este fichero entre sus marcas de apertura y cierre de «buscar».
 *
 * buscarEnCatalogo(catalogo, consulta, { tipo, dimension, limite })
 *   catalogo : el objeto de catalogo.json (formato catalogo-agentico/1)
 *   consulta : texto libre en castellano
 *   tipo     : 'capacidad' | 'peticion' | 'skill' | 'hook' | 'adr' (opcional)
 *   dimension: id de dimensión (opcional)
 *   limite   : máximo de resultados de cada lista (por defecto 20)
 * Devuelve { capacidades: [{ id, puntos }], piezas: [{ id, puntos }] }, ordenadas por
 * puntos (mayor primero) y después por id. Es determinista.
 */
(function () {
  var VACIAS = ['de', 'la', 'el', 'que', 'y', 'en', 'un', 'una', 'para', 'con', 'por', 'los', 'las', 'del', 'al', 'se', 'lo', 'mi', 'tu', 'su', 'es', 'a', 'o',
    // palabras de pregunta o de relleno que no distinguen un tema de otro
    'como', 'cuando', 'donde', 'cual', 'cuales', 'hago', 'haga', 'hacer', 'puedo', 'pueda', 'puede', 'sea', 'ser', 'si'];

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function texto(x) {
    if (x == null) return '';
    if (typeof x === 'string') return x;
    return x.es != null ? String(x.es) : '';
  }
  // Raíz tosca de una palabra: quita plural, vocal final y terminación de infinitivo.
  function raiz(w) {
    if (w.length > 5 && w.slice(-2) === 'es') w = w.slice(0, -2);
    else if (w.length > 3 && w.slice(-1) === 's') w = w.slice(0, -1);
    if (w.length > 4 && 'aeo'.indexOf(w.slice(-1)) >= 0) w = w.slice(0, -1);
    else if (w.length > 5 && /(ar|er|ir)$/.test(w)) w = w.slice(0, -2);
    return w;
  }
  function palabras(s) {
    var out = [], p = norm(s).split(/[^a-z0-9]+/);
    for (var i = 0; i < p.length; i++) {
      if (p[i].length < 2 || VACIAS.indexOf(p[i]) >= 0) continue;
      out.push(raiz(p[i]));
    }
    return out;
  }
  function conjunto(s) {
    var c = Object.create(null), p = palabras(s);
    for (var i = 0; i < p.length; i++) c[p[i]] = (c[p[i]] || 0) + 1;
    return c;
  }
  // Equivalencias de uso corriente en ingeniería: quien busca «contraseñas» quiere ver «secretos».
  var SINONIMOS = [
    ['contrasena', 'clave', 'credencial', 'secreto', 'token', 'apikey', 'password'],
    ['personal', 'persona', 'privacidad', 'privado', 'sensible', 'confidencial', 'rgpd', 'lopd', 'pii'],
    ['fallo', 'error', 'fallar', 'bug', 'defecto', 'averia', 'regresion'],
    ['prueba', 'test', 'testing'],
    ['cambiar', 'modificar', 'editar', 'tocar', 'alterar', 'borrar'],
    // Quien construye una aplicación con cuentas pregunta por «login» o «autenticación»; el catálogo habla de seguridad y de abuso.
    ['seguridad', 'autenticacion', 'autorizacion', 'login', 'abuso', 'ataque', 'intrusion'],
    ['permiso', 'autorizacion', 'rol', 'roles']
  ].map(function (g) { return g.map(raiz); });
  // La palabra escrita y sus sinónimos casan también con las palabras que empiezan por ellos («prefijo»).
  function formasDe(r) {
    var out = [{ r: r, f: 1, prefijo: true }];
    for (var i = 0; i < SINONIMOS.length; i++) {
      if (SINONIMOS[i].indexOf(r) < 0) continue;
      for (var j = 0; j < SINONIMOS[i].length; j++) if (SINONIMOS[i][j] !== r) out.push({ r: SINONIMOS[i][j], f: 0.7, prefijo: true });
    }
    return out;
  }
  // Expresiones que no significan lo que sus palabras sueltas: «protección de datos» no va de bases de datos, y «acceso»
  // no es «accesibilidad». Una expresión se lee como otras palabras («reescribe») o cuenta como una sola palabra de la
  // consulta con las formas que se indican («como»), que aquí casan solo enteras. Las más largas van primero.
  var EXPRESIONES = [
    { palabras: ['proteccion', 'datos'], reescribe: ['datos', 'personales'] },
    { palabras: ['control', 'acceso'], como: ['acceso', 'permiso', 'autorizacion', 'seguridad', 'abuso'] },
    { palabras: ['control', 'accesos'], como: ['acceso', 'permiso', 'autorizacion', 'seguridad', 'abuso'] },
    { palabras: ['inicio', 'sesion'], como: ['login', 'autenticacion', 'seguridad', 'abuso'] },
    { palabras: ['iniciar', 'sesion'], como: ['login', 'autenticacion', 'seguridad', 'abuso'] },
    { palabras: ['acceso'], como: ['acceso', 'permiso', 'autorizacion', 'seguridad', 'abuso'] },
    { palabras: ['accesos'], como: ['acceso', 'permiso', 'autorizacion', 'seguridad', 'abuso'] }
  ].map(function (e) {
    return { palabras: e.palabras, reescribe: e.reescribe || null,
      formas: (e.como || []).map(function (w, i) { return { r: raiz(w), f: i < 3 ? 1 : 0.8 }; }) };
  });
  function expresionEn(crudas, i) {
    for (var e = 0; e < EXPRESIONES.length; e++) {
      var p = EXPRESIONES[e].palabras, k = 0;
      while (k < p.length && crudas[i + k] === p[k]) k++;
      if (k === p.length) return EXPRESIONES[e];
    }
    return null;
  }

  // Cuántas veces aparece la palabra (o una que empiece por ella) en el conjunto; 0 si no aparece.
  function casa(conj, q) {
    var n = conj[q] || 0;
    if (q.length < 4) return n;
    for (var k in conj) if (k !== q && k.indexOf(q) === 0) n += conj[k];
    return n;
  }

  // campos: [{ peso, conj, texto }]. Cada palabra de la consulta puntúa con el campo de más peso en el
  // que aparece (o aparece un sinónimo, con algo menos), multiplicado por lo rara que es en el catálogo.
  function puntua(campos, q, frase) {
    var total = 0, halladas = 0;
    for (var i = 0; i < q.length; i++) {
      var mejor = 0;
      for (var j = 0; j < campos.length; j++) {
        for (var k = 0; k < q[i].formas.length; k++) {
          var n = q[i].formas[k].prefijo ? casa(campos[j].conj, q[i].formas[k].r) : (campos[j].conj[q[i].formas[k].r] || 0);
          if (!n) continue;
          var v = (campos[j].frecuencia ? campos[j].peso + Math.min(n - 1, 3) : campos[j].peso) * q[i].formas[k].f;
          if (v > mejor) mejor = v;
        }
      }
      if (mejor) { halladas++; total += mejor * q[i].rareza; }
    }
    if (halladas && frase && campos[0].texto && norm(campos[0].texto).indexOf(frase) >= 0) total += 10;
    return { halladas: halladas, puntos: Math.round(total) };
  }

  // Las palabras con las que se busca un ADR además de su título y su texto: lo que es y el ámbito al que pertenece.
  function textoAdr(p) {
    var empresa = p.ambito === 'empresa';
    return 'adr decision decisiones norma normas ' + (empresa ? 'empresa empresariales candado' : 'proyecto') +
      (p.decision && p.decision.estado === 'sustituida' ? ' sustituida' : ' vigente') +
      (p.decision && p.decision.excepcionDe ? ' excepcion' : '');
  }

  function ordena(a, b) {
    return b.puntos - a.puntos || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  }
  function selecciona(lista, n, limite) {
    var estrictos = lista.filter(function (x) { return x.halladas === n; });
    var r = estrictos.length ? estrictos : lista.filter(function (x) { return x.halladas > 0; });
    return r.sort(ordena).slice(0, limite).map(function (x) { return { id: x.id, puntos: x.puntos }; });
  }
  // (Si hay resultados con todas las palabras, todos tienen las mismas halladas y manda el puntaje.)

  globalThis.buscarEnCatalogo = function (catalogo, consulta, opciones) {
    opciones = opciones || {};
    var limite = opciones.limite > 0 ? Math.floor(opciones.limite) : 20;
    var tipo = opciones.tipo || null, dimension = opciones.dimension || null;
    var caps = (catalogo && catalogo.capacidades) || [], piezas = (catalogo && catalogo.piezas) || [];
    var dims = Object.create(null), porId = Object.create(null), capPorId = Object.create(null);
    ((catalogo && catalogo.dimensiones) || []).forEach(function (d) { dims[d.id] = d; });
    piezas.forEach(function (p) { porId[p.id] = p; });
    caps.forEach(function (c) { capPorId[c.id] = c; });

    // Solo los nombres explícitos del acceso. «Inicio de sesión» y «start server» siguen siendo búsquedas.
    var acceso = norm(consulta).trim().replace(/\s+/g, ' ');
    var inicio = porId['P-150'] || piezas.filter(function (p) { return p.id === 'P-142' && p.guia; })[0];
    if (inicio && /^(?:arranque|inicio|peticion (?:de )?(?:inicio|arranque|inicial)|empezar|start|starter|starter prompt|initial prompt|start prompt|getting started|get started)$/.test(acceso)) {
      var coincide = (!tipo || tipo === inicio.tipo) && (!dimension || enDimension((inicio.capacidades || []).concat(inicio.capacidadesPropuestas || [])));
      return { capacidades: [], piezas: coincide ? [{ id: inicio.id, puntos: 10 }] : [] };
    }

    var crudas = norm(consulta).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1 && VACIAS.indexOf(w) < 0; });
    var q = [];
    for (var ci = 0; ci < crudas.length; ci++) {
      var ex = expresionEn(crudas, ci);
      if (!ex) { q.push({ formas: formasDe(raiz(crudas[ci])) }); continue; }
      if (ex.reescribe) ex.reescribe.forEach(function (w) { q.push({ formas: formasDe(raiz(w)) }); });
      else q.push({ formas: ex.formas });
      ci += ex.palabras.length - 1;
    }
    var frase = crudas.length > 1 ? crudas.join(' ') : '';
    var sinPalabras = q.length === 0;

    function enDimension(ids) {
      for (var i = 0; i < ids.length; i++) if (capPorId[ids[i]] && capPorId[ids[i]].dimension === dimension) return true;
      return false;
    }

    // Rareza de cada palabra: las que salen en casi todo (como «agente») pesan menos.
    var textos = caps.map(function (c) { return conjunto(texto(c.nombre) + ' ' + texto(c.que)); })
      .concat(piezas.map(function (p) { return conjunto(texto(p.titulo) + ' ' + texto(p.descripcion)); }));
    var total = textos.length;
    q.forEach(function (u) {
      var df = 0, f = u.formas[0];
      for (var i = 0; i < textos.length; i++) if (f.prefijo ? casa(textos[i], f.r) : textos[i][f.r]) df++;
      u.rareza = Math.max(0.3, Math.log(1 + total / (df + 1)));
    });

    var capsRes = [], pzsRes = [];
    if (!tipo || tipo === 'capacidad') {
      caps.forEach(function (c) {
        if (dimension && c.dimension !== dimension) return;
        if (sinPalabras) { capsRes.push({ id: c.id, halladas: 0, puntos: 0 }); return; }
        var d = dims[c.dimension];
        var titulos = (c.piezas || []).concat(c.piezasPropuestas || []).map(function (id) { return porId[id] ? texto(porId[id].titulo) : ''; }).join(' ');
        var r = puntua([
          { peso: 10, conj: conjunto(texto(c.nombre)), texto: texto(c.nombre) },
          { peso: 8, conj: conjunto(c.id + ' ' + (c.alias || []).join(' ')) },
          { peso: 5, conj: conjunto(texto(c.que)) },
          { peso: 3, conj: conjunto(d ? texto(d.nombre) : '') },
          { peso: 3, conj: conjunto(titulos) }
        ], q, frase);
        capsRes.push({ id: c.id, halladas: r.halladas, puntos: r.puntos });
      });
    }
    if (!tipo || tipo !== 'capacidad') {
      piezas.forEach(function (p) {
        if (tipo && p.tipo !== tipo) return;
        var cubre = (p.capacidades || []).concat(p.capacidadesPropuestas || []);
        if (dimension && !enDimension(cubre)) return;
        if (sinPalabras) { pzsRes.push({ id: p.id, halladas: 0, puntos: 0 }); return; }
        // Una pieza que cubre muchas capacidades (la de arranque) no puntúa por sus nombres: sería ruido.
        var nombresCaps = cubre.length > 5 ? '' : cubre.map(function (id) { return capPorId[id] ? texto(capPorId[id].nombre) : ''; }).join(' ');
        var campos = [
          { peso: 10, conj: conjunto(texto(p.titulo)), texto: texto(p.titulo) },
          { peso: 8, conj: conjunto(p.id + ' ' + (p.alias || []).join(' ')) },
          { peso: 5, conj: conjunto(texto(p.descripcion)) },
          { peso: 3, conj: conjunto((p.grupo || '') + ' ' + nombresCaps) },
          // Las peticiones iniciales, breves y completas, hablan de casi todo: se encuentran por su título y su descripción, no por su texto,
          // para que no se pongan por delante de la pieza de cada tema.
          { peso: 1, frecuencia: true, conj: conjunto(/^inicial/.test(p.papel || '') ? '' : p.contenido || '') }
        ];
        // Un ADR se encuentra también por lo que es: «ADR», «decisión», «norma», y de quién es («empresa» o «proyecto»).
        if (p.tipo === 'adr') campos.push({ peso: 3, conj: conjunto(textoAdr(p)) });
        var r = puntua(campos, q, frase);
        pzsRes.push({ id: p.id, halladas: r.halladas, puntos: r.puntos });
      });
    }
    if (sinPalabras) {
      return {
        capacidades: capsRes.sort(ordena).slice(0, limite).map(function (x) { return { id: x.id, puntos: 0 }; }),
        piezas: pzsRes.sort(ordena).slice(0, limite).map(function (x) { return { id: x.id, puntos: 0 }; })
      };
    }
    return { capacidades: selecciona(capsRes, q.length, limite), piezas: selecciona(pzsRes, q.length, limite) };
  };
})();
