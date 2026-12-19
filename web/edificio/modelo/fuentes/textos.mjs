// Textos de la página «El modelo del proyecto», en castellano y en inglés británico.
// Solo prosa y rótulos: la estructura (entidades, campos, carpetas, relaciones, estados, ejemplos) la pone el
// generador desde modelo.json y los proyectos de ejemplo. Las cifras se escriben como {entidades}, {variantes},
// {codigos}, {siempre} y {version}, y la página las sustituye por las del modelo.
//
// Marcas dentro de un texto: `código` y **negrita**. Un elemento de «texto» puede ser un párrafo (cadena),
// { h: título }, { lista: [...] }, { nota: { titulo, texto: [...] } }, { consejo: texto } o { bloque: nombre }.
// Los bloques de «muestra» van en la columna de ejemplos cuando hay anchura para ella.

export const TEXTOS = {
  es: {
    // lo que el generador escribe en el proyecto recién arrancado (el relevo) y que no deja ningún fichero de la base
    inicio: {
      termino: 'el término {id}', y: ' y ',
      comprobacion: 'Una prueba protegida del primer requisito que use esta decisión; se nombra cuando se escriba.',
      porDonde: 'El arranque ha terminado. Falta que la persona ratifique lo propuesto; después se pide la primera funcionalidad.'
    },
    ui: {
      pagina: 'El modelo del proyecto · Catálogo SDD · hardMent',
      titulo: 'El modelo del proyecto', salto: 'Saltar al contenido', barra: 'Catálogo del libro SDD',
      explorar: 'Explorar', arranque: 'Petición de inicio', pestana: 'Modelo del proyecto', glosario: 'Glosario', guia: 'Guía explicada',
      entradilla: 'Qué piezas tiene un proyecto, dónde vive cada una, qué datos lleva, cómo se enlazan y quién puede cambiarlas. Con un proyecto real y pequeño: un conversor de Celsius a Fahrenheit.',
      modelo: 'Modelo', propuesta: 'Propuesta en revisión', fecha: 'Fecha',
      aviso: 'Es una propuesta en revisión. Se publicará con la próxima edición del catálogo y hasta entonces puede cambiar: esta página se genera desde el propio modelo y cambia con él.',
      idioma: 'Idioma', indice: 'En esta página', menu: 'Índice', piezas: 'Piezas del modelo', buscar: 'Busca una pieza', sinResultados: 'Ninguna pieza se llama así.',
      familias: { acuerdo: 'Lo que se quiere', decision: 'Lo que se decide', cambio: 'Cómo se cambia', prueba: 'Cómo se comprueba', memoria: 'Lo que recuerda el proyecto', ontologia: 'Lo que se revisa y se observa', otras: 'Otras' },
      vistas: { ficha: 'Ficha', carpeta: 'Carpeta', relaciones: 'Relaciones', estados: 'Estados' },
      elegida: 'Pieza elegida',
      vive: 'Dónde vive', forma: 'Forma', identificador: 'Identificador', cabecera: 'Cabecera', claves: 'Claves', clavesPieza: 'Claves de cada pieza instalada',
      tituloFicha: 'Título', apartados: 'Apartados', columnas: 'Columnas', reglas: 'Reglas', calculadas: 'Se calcula, no se escribe', parrafos: 'Párrafos fijos', lineaTarea: 'Cada línea', entrada: 'Cada entrada', delta: 'Cada delta', alternativa: 'Alternativa', ficherosCambio: 'Ficheros', extensiones: 'Extensiones de prueba', cita: 'Cómo nombra el caso',
      tipo: 'Tipo', valores: 'Valores', valorFijo: 'Valor fijo', de: 'De', minimo: 'Mínimo', vacio: 'Puede quedar vacía', obligatoria: 'obligatoria', opcional: 'opcional', puedeVacio: 'puede quedar vacío', especial: 'También admite',
      ejemplo: 'En el proyecto de ejemplo', sinEjemplo: 'El proyecto de ejemplo no tiene esta pieza.', contenidoCarpeta: 'Contenido de la carpeta', linea: 'línea', pulsaCampo: 'Pulsa un campo para ver su línea en el fichero y sus reglas.', pulsaRegla: 'Pulsa un campo para consultar su regla.', momentoAria: 'Momento del proyecto de ejemplo', momentoExplorador: 'El ejemplo, tal como está:', noExisteAun: 'Al terminar el arranque todavía no hay ningún fichero de esta pieza: aparece con el primer cambio.', verConCambio: 'Verlo con el primer cambio', formaFichero: 'Cómo se escribe', sinCampos: 'Esta pieza no tiene campos propios; sus reglas están debajo.', otraPieza: 'Elegir otra pieza',
      escribe: 'Escribe', laCitan: 'La citan', seCalcula: 'Se calcula', escrita: 'escrita en un solo sitio', calculada: 'calculada, nunca escrita', sinRelaciones: 'No se enlaza con otras piezas.', fuente: 'En el modelo',
      cuantas: { uno: 'exactamente 1', unoOMas: '1 o más', ceroOMas: '0 o más', ceroOUno: '0 o 1', unaPorFila: 'una por fila', unoPorDelta: 'uno por delta', calculada: 'calculada' },
      donde: { cabecera: 'en la cabecera', inventario: 'en el inventario', tabla: 'en una tabla', carpeta: 'por su carpeta', texto: 'en el texto de la prueba', apartado: 'en el título del apartado', linea: 'al final de la línea' },
      quien: 'Quién', rellena: 'Rellena', noSePuede: 'No se puede', rechaza: 'Lo que el comprobador rechaza en un proyecto nuevo',
      alTerminarEstado: 'El agente deja propuesto todo lo que escribió (el propósito, la intención `INT-0001`, las decisiones técnicas y los términos del glosario), porque ratificar le corresponde a la persona. El comprobador no cuenta cuántas decisiones o términos hay: admite los que el agente haya propuesto, siempre que ninguno esté ratificado. Sí exige que la bitácora tenga al menos una entrada y que la primera pieza instalada del catálogo sea la petición de inicio.',
      alTerminarRechaza: ['Un nombre alternativo de los que aparecen en la lista de alias de más abajo, como `requirements.md` o `tareas.md`. El comprobador tolerante sabe leerlos en un proyecto anterior, pero en uno nuevo cada uno es un error.', 'Una carpeta de cambio cuyo nombre empiece por un número o lleve un punto, como `01-conversion` o `conversion.v2`.', 'Un fichero con la forma de una pieza del modelo (por ejemplo, una ficha de requisito) guardado fuera de la carpeta que le corresponde.', 'Una ficha con la cabecera escrita en JSON en lugar de las líneas `clave: valor` entre dos `---`.'], seDeduce: 'Se deduce', cuando: 'Cuándo', sinEstados: 'No tiene estados propios. Lo que contiene sigue los estados de las piezas que lo forman.', casilla: 'Cada tarea está pendiente o hecha.', resultado: 'El cierre no tiene estados: dice cómo terminó el cambio.', firmaGlosario: 'Los términos no llevan firma propia: firma el glosario entero.', nuevo: 'nueva',
      leyenda: { siempre: 'lo deja siempre el arranque', herramienta: 'según la herramienta', condicion: 'solo si hace falta', propuesta: 'propuesto por el agente al arrancar', trabajo: 'añadido al trabajar' },
      cerrada: 'cerrada', soloSi: 'solo si', orden: 'orden', plantilla: 'plantilla', copiaModelo: 'copia del modelo', libre: 'libre', skill: 'skill', hook: 'hook', peticion: 'petición',
      verEnExplorador: 'Ver en el explorador',
      correcto: 'Correcto', conDefecto: 'Con un defecto', otroDefecto: 'Otros defectos', proyecto: 'Proyecto', cambia: 'Qué cambia', escribeSalida: 'Qué escribe', saleCon: 'Sale con', antes: 'antes', despues: 'después',
      accion: { sustituir: 'cambia', escribir: 'crea', borrar: 'borra', permisos: 'quita el permiso de ejecución a' },
      resumen: 'resultado: {e} errores, {a} avisos', sinCambios: 'El proyecto de ejemplo tal cual.', campos: { nivel: 'nivel', id: 'identificador', ruta: 'ruta:línea', codigo: 'código' },
      caso: 'Caso', debeEscribir: 'Debe escribir', salida: 'Salida', base: 'Base',
      codigos: 'Todos los códigos del comprobador', nivel: 'Nivel', fallaCuando: 'Falla cuando',
      tipos: 'Los tipos de valor', codificaciones: 'Las formas de fichero',
      alias: 'Alias', ruta: 'Ruta del modelo', soloEn: 'Solo', estado: 'Estado', seLeeComo: 'Se lee como',
      escribio: 'Lo que escribió un agente', fija: 'Lo que fija el modelo', yaNo: 'ya no se escribe: se calcula',
      parEs: 'Proyecto en castellano', parEn: 'Proyecto en inglés',
      prefijo: 'Prefijo', patron: 'Patrón', ejemploId: 'Ejemplo', maximo: 'Máximo', ambito: 'Ámbito', siguiente: 'Pide', responde: 'Responde',
      cifras: { entidades: 'piezas', claves: 'claves de cabecera', siempre: 'rutas que deja el arranque', codigos: 'códigos del comprobador', variantes: 'casos de conformidad' },
      herramientas: { claude: 'Con Claude Code', codex: 'Con Codex' },
      paso: 'Paso', enlaceA: 'apunta a', enlaceCita: 'nombra el caso', enlacePor: 'con', enlaceDesde: 'la cita con',
      soloProyecto: { es: 'solo en un proyecto en castellano', en: 'solo en un proyecto en inglés' }, verPares: 'Las {n} rutas que cambian de nombre según el idioma', verAlias: 'Los {n} alias de rutas y los alias de estado',
      nombres: 'Nombres de cambios, capacidades y contextos', seAplica: 'Se aplica a', largo: 'Largo máximo', reservados: 'Reservados', citaFuera: 'Cita desde fuera', reglasCuenta: 'Cómo se lleva la cuenta',
      prohibidaDecision: 'ratified → proposed. Una decisión ratificada no se modifica: se sustituye por otra, y la retirada indica en `replaced_by` cuál la reemplaza.', volverA: 'Volver a', volverFicha: 'Volver a la ficha completa', recienArrancado: 'Recién arrancado', conPrimerCambio: 'Con el primer cambio', notaArrancado: 'Así queda al terminar el arranque, antes de pedir ninguna funcionalidad.', notaPrimerCambio: 'El mismo proyecto con su primer cambio integrado. Lo añadido al trabajar va marcado en frambuesa.', seDetecta: 'Dónde se nota', seCorrige: 'Dónde se arregla', salidaEsperada: 'Salida esperada', verClaves: 'Son algunas de las claves que inventan los agentes sin modelo. La lista completa está en la nota para quien viene de Kiro, OpenSpec o Spec Kit.', aliasDeClaves: 'Claves de cabecera', aliasDeRutas: 'Rutas', descargar: 'Descargar los materiales', descargaDetalle: '{n} ficheros, {kb} KB. Dentro van `modelo.json`, `comprobador.md` y los casos de conformidad con sus dos proyectos de ejemplo.', huella: 'Huella SHA-256',
      relDesde: 'Desde', relEnlace: 'Enlace y destino', relDonde: 'Dónde se escribe o cómo se calcula', relCuantas: 'Cuántas',
      marcasFR: 'Marcadas, las líneas donde el requisito escribe sus enlaces: la capacidad, el término que usa, la intención de la que procede, la decisión que lo condiciona y el código que lo cumple.',
      marcasCasos: 'Marcadas, la clave que dice de qué requisito son los casos y las filas de la tabla, una por caso.',
      marcasFirma: 'La cabecera de `FR-001`. Marcados, el estado, la versión, la responsable y la firma que escribió la orden de aprobar.',
      marcasGlosario: 'El glosario del ejemplo. Marcadas, la firma del glosario entero y la fila del único término.',
      columna: 'Columna', enElEjemplo: 'En el ejemplo', paraQue: 'Para qué sirve', celdaVacia: 'vacía',
      papeles: [
        'El término preferido: la palabra que se escribe en requisitos, casos y conversaciones.',
        'El identificador estable. Es lo que cita un requisito en `uses_terms` y no cambia aunque cambie la palabra.',
        'Qué significa, en una frase que distinga el concepto de otros parecidos.',
        'Cómo se llama en el código cuando no coincide con el identificador. Vacía si coincide.',
        'Otras palabras que se aceptan al leer y que remiten a este término.',
        'Palabras que no se deben usar para este concepto. El agente avisa si aparecen.',
        'El estado del término: `proposed` mientras se discute, `ratified` cuando se acepta y `deprecated` si se retira.',
        'La persona responsable del término.'
      ],
      casosGlosario: 'Los {n} casos de conformidad que rompen el glosario a propósito',
      tiposGrafo: { intencion: 'Intención', termino: 'Término', decision: 'Decisión (ADR)', capacidad: 'Capacidad', requisito: 'Requisito', cambio: 'Cambio', casos: 'Fichero de casos', caso: 'Caso', codigo: 'Código', prueba: 'Prueba', pruebaProtegida: 'Entrada protegida', glosario: 'Glosario', proposito: 'Propósito', propuesta: 'Propuesta', deltas: 'Deltas', plan: 'Plan', tareas: 'Tareas', cierre: 'Cierre', bitacora: 'Bitácora', relevo: 'Relevo', conocimientoAgentico: 'conocimiento-agentico.json' },
      grafoAria: 'Grafo del proyecto de ejemplo: cada caja es una pieza y cada flecha, una relación', pulsaNodo: 'Pulsa una caja y pasará al centro de la vista de arriba, con sus vecinos.',
      deducidaPropia: 'deducida por el lector', salen: 'Esta pieza apunta a', llegan: 'Apuntan a esta pieza', ninguna: 'Ninguna.',
      relVarias: { tarea_requisito: 'tiene {n} tareas para', resultado: 'anota {n} resultados de', protege_caso: 'guarda {n} valores aprobados de' }, relVeces: '{n} relaciones',
      relTarjetas: '{r} relaciones en {t} tarjetas', irPieza: 'Ver {id} en el centro',
      todasT: 'Las {g.filas} relaciones escritas o deducidas, una por fila y en el sentido en que se escriben', todasPie: 'El lector calcula la inversa de {g.inversas} de estas filas, para recorrerlas al revés; las otras {g.sinInversa} no la tienen. Filas e inversas suman las {g.relaciones} relaciones del grafo.',
      desdeCol: 'Desde', haciaCol: 'Hacia', relacionCol: 'Relación', dondeCol: 'Dónde está escrita',
      casosLinea: '{n} casos de conformidad', roturasLinea: '{n} proyectos rotos al azar', sinRoturas: 'sin recuento de proyectos', eligePieza: 'Elige una pieza del ejemplo', fueraDibujo: 'Las {g.omitidas} sin enlaces propios',
      motivos: { parte: 'Forma parte de {con}, y el lector le atribuye a esa pieza los enlaces que se escriben en este fichero.', contiene: 'Contiene {con}, que sí tiene relaciones.', sola: 'El modelo no le da relaciones con otras piezas: se lee entera, sin enlaces.' },
      alReves: 'al revés,', omitidasT: 'Las {g.omitidas} entidades sin enlaces propios, y por qué', pieza: 'Pieza', porQue: 'Por qué no tiene enlaces',
      focoNota: 'Cada relación aparece una vez, en el sentido en que se escribe, con su clave técnica debajo. Si el lector calcula la inversa para recorrerla al revés, va a continuación.',
      marcasRelCab: 'La cabecera real de `FR-001`. Marcadas, las líneas de sus enlaces: `capability` y `uses_terms` van sueltas, y `derives_from`, `decided_by` e `implemented_by` son listas dentro de `relations`, con un elemento por línea.',
      vigiladoVer: 'Qué es un valor vigilado lo explica el campo',
      relFrase: { capability: 'pertenece a la capacidad', uses_terms: 'usa el término', derives_from: 'procede de', decided_by: 'sigue la decisión', implemented_by: 'se cumple en',
        casos_de: 'recoge los casos de', caso_de: 'es un caso de', intention: 'atiende la intención', anade: 'añade', modifica: 'modifica', elimina: 'elimina', renombra: 'renombra',
        tarea_requisito: 'tiene una tarea para', resultado: 'anota el resultado de', cita: 'nombra el caso', protege_caso: 'guarda el valor aprobado de', protege_requisito: 'protege un caso de',
        protege_con: 'se comprueba con', watched_values: 'vigila un valor de', replaced_by: 'se sustituye por' },
      procedencias: { declarada: 'declarada', deducida: 'deducida' }, procedencia: 'Procedencia', inversa: 'Inversa', deA: 'De → a', relacionGrafo: 'Relación',
      entidadesGrafo: 'Las entidades del ejemplo, por tipo', relacionesGrafo: 'Las relaciones, con su inversa',
      sinUsar: 'El lector reconoce además {g.sinUsar} tipos de relación que este ejemplo no llega a usar (entre paréntesis, la inversa que calcula): {lista}.', lineas: 'líneas', sitioFila: 'Es la fila de esta pieza en el fichero de ejemplo. Pulsa una columna para ver qué exige.', sitioLinea: 'Es la línea que cita el enlace, resaltada en el fichero de ejemplo. Los campos de la izquierda son los de toda la pieza.', sitioLineas: 'Son las líneas que cita el enlace, resaltadas en el fichero de ejemplo. Los campos de la izquierda son los de toda la pieza.', sitioBloque: 'Es el bloque de esta pieza en el fichero de ejemplo. Pulsa un campo para verlo dentro del bloque.', sitioOtro: 'Es el fichero que has elegido. Las claves de la izquierda son las de esta pieza; pulsa una para ver qué exige.', sitioCarpeta: 'Es la carpeta que has elegido. Las claves de la izquierda son las del fichero de esta pieza; pulsa una para ver qué exige.', sitioInicio: 'Así está este fichero al terminar el arranque. Las claves de la izquierda son las de esta pieza; pulsa una para ver qué exige.',
      relTexto: {
        capability: 'El requisito pertenece a una capacidad: lo dicen su carpeta y su cabecera.',
        uses_terms: 'El requisito usa un término del glosario.',
        derives_from: 'El requisito procede de una intención.',
        decided_by: 'Una decisión técnica condiciona el requisito.',
        implemented_by: 'Un fichero de código cumple el requisito.',
        casos_de: 'El fichero de casos es de un requisito (clave `requirement`).',
        caso_de: 'Cada fila de casos pertenece al requisito de su fichero.',
        intention: 'El cambio atiende una intención (lo dice su propuesta).',
        anade: 'El cambio añade un requisito (lo dice su fichero de deltas).',
        modifica: 'El cambio modifica un requisito.', elimina: 'El cambio elimina un requisito.', renombra: 'El cambio renombra un requisito.',
        tarea_requisito: 'Una tarea del cambio cumple un requisito.',
        resultado: 'El cierre del cambio anota el resultado de un caso.',
        cita: 'La prueba nombra el caso en su texto.',
        protege_caso: 'La entrada protegida guarda el valor aprobado de un caso.',
        protege_requisito: 'La entrada protegida dice de qué requisito es el caso.',
        protege_con: 'La entrada protegida dice qué prueba la comprueba.',
        watched_values: 'El requisito vigila un valor concreto en un fichero de código.',
        replaced_by: 'Una pieza retirada dice cuál la sustituye.'
      },
      familiasPregunta: { todos: 'Todos · completitud', ninguno: 'Ninguno · ausencia', vigente: 'Vigente · sustituciones', impacto: 'Impacto · qué toca un cambio' },
      seRecorre: 'Cómo se calcula',
      evolucionAria: 'Coincidencia entre los dos comprobadores en cada versión del modelo, en el proyecto en castellano y en el inglés',
      nCasos: '{n} casos', basesNombre: { es: 'castellano', en: 'inglés' }, version: 'Versión', casosConformidad: 'Casos de conformidad', roturas: 'Proyectos rotos al azar',
      evolucionPie: 'Coincidencia exacta (nivel, identificador, ruta, línea y código) entre los dos comprobadores sobre proyectos rotos al azar que ninguno había visto. Donde hay cruces guardados, la cifra se calcula de ellos; la versión 2.7.1 solo dejó su resumen.',
      visorDato: 'El lector reconoce {g.lectorEntidades} tipos de entidad y {g.lectorRelaciones} tipos de relación escrita o deducida, y calcula la inversa de {g.lectorInversas} de ellos. El ejemplo de esta página usa {g.tipos} tipos de entidad y {g.tiposRel} de relación.',
      verArranque: 'Ver la petición de inicio', webDato: 'Versión {v} del modelo, generada el {f}.',
      usuarios: [
        { id: 'agente', titulo: 'El agente que construye el proyecto', texto: 'Al arrancar copia el modelo en `docs/modelo/`, junto con la descripción del comprobador y los casos de conformidad. Con eso escribe su propio `comprobar-modelo` en el lenguaje que tenga a mano y lo da por bueno cuando pasa todos los casos. Desde entonces lo ejecuta cada vez que toca una carpeta del modelo, y los hooks lo lanzan por él.' },
        { id: 'visor', titulo: 'El visor', texto: 'Pinta el proyecto con el lector de referencia, el mismo que da el grafo de esta página, así que no tiene que interpretar cada proyecto a su manera. Además marca los valores vigilados: los números concretos que promete un requisito, como un tope o un precio, para compararlos con sus casos, sus pruebas protegidas y su código.' },
        { id: 'plantillas', titulo: 'Las plantillas', texto: 'Las plantillas de requisito, casos, decisión, delta, cierre y glosario no se escriben a mano: se generan desde el modelo, con la cabecera completa en su orden y los apartados en el idioma del proyecto. Cuando el modelo cambia se regeneran, y una prueba comprueba que coinciden con los ficheros del proyecto de ejemplo.' },
        { id: 'arranque', titulo: 'La petición de inicio', texto: 'Es la primera petición que das al agente, y con ella crea un proyecto conforme al modelo: las {siempre} rutas que deben existir siempre, las de la herramienta que uses y nada que el comprobador vaya a rechazar. Tiene su propia página, con cada parte de la petición explicada y su relación con el resto del catálogo.' },
        { id: 'web', titulo: 'Esta página', texto: 'Se genera desde el propio modelo y desde los proyectos de ejemplo cada vez que cambian. Ninguna carpeta, campo, relación, caso o respuesta del grafo está escrita a mano, de modo que lo que lees aquí es lo que exige el comprobador.' }
      ],
      proximaGrupos: { decidido: 'Decidido para la 2.8.0', pendiente: 'Pendiente de corregir', propuesto: 'Propuesto, todavía sin decidir' },
    },
    preguntas: {
      todos: { rutas: ['Desde el término `{termino}`, por `usado_por` (la inversa de `uses_terms`), hasta los requisitos que lo declaran.'], pregunta: 'Qué requisitos usan el término `{termino}`', cabeza: 'Requisitos que usan {termino}: {n}' },
      ninguno: { rutas: ['Desde todas las decisiones: primero un filtro por `status: ratified` y después una búsqueda de texto de «redonde» en cada fichero. Esta consulta no sigue ninguna relación.',
        'Desde cada término `ratified`: si ningún requisito llega a él por `uses_terms`.', 'Desde cada decisión `ratified`: si ningún requisito llega a ella por `decided_by`.',
        'Desde cada requisito vigente: si alguno de sus `uses_terms` o `decided_by` está `deprecated`.'], pregunta: '¿Hay alguna decisión vigente sobre el redondeo?', patron: 'redonde', vigentes: 'Decisiones ratificadas en las que se ha buscado: {n}', noHay: 'Ninguna de las decisiones ratificadas contiene «redonde».', siHay: 'Contienen «redonde»: {lista}', limite: 'Es una búsqueda de texto, no una relación: una decisión que dijera «conservar dos decimales» se le escaparía.', otras: 'Aparte, lo que nadie usa o se apoya en algo retirado',
        huerfanos: 'Términos ratificados que ningún requisito usa: {n}{lista}', sinCita: 'Decisiones ratificadas que ningún requisito cita: {n}{lista}', apoyados: 'Requisitos vigentes que se apoyan en algo retirado: {n}{lista}' },
      vigente: { rutas: ['Desde `{id}`, por `replaced_by`, de sustituta en sustituta hasta la que ya no tiene ninguna.', 'Desde los requisitos: cuáles llegan a `{id}` por `decided_by`.'], pregunta: 'Qué sustituye a `{id}` y quién sigue apuntando a ella', cadena: 'Cadena de sustituciones: {cadena}', vale: 'Vigente: {id}', ninguna: 'Vigente: ninguna', apuntan: 'Requisitos que apuntan a {id}: {n}' },
      impacto: { rutas: ['Desde `{fichero}`, por `implementa`, hasta sus requisitos.', 'Desde cada requisito, por `tiene_caso`, hasta sus casos.', 'Desde cada caso, por `citado_por`, hasta las pruebas que lo nombran.',
        'Desde cada caso, por `protegido_por`, hasta sus entradas protegidas.', 'Desde cada requisito, por `watched_values`, hasta los valores que vigila en `{fichero}`.'], pregunta: 'Si cambio `{fichero}`, qué requisitos, casos y pruebas toca', cabeza: 'Requisitos que hay que revisar si cambia {fichero}: {n}', caso: 'Caso {caso}, comprobado en {pruebas}', casoSinPrueba: 'Caso {caso}, sin prueba que lo nombre', protegido: '; protegido en {donde}', vigilados: 'Valores vigilados en ese fichero: {lista}', sinVigilados: 'Ningún valor vigilado en ese fichero (`watched_values: []`).' }
    },
    tipos: { texto: 'texto', persona: 'persona', fecha: 'fecha', entero: 'entero', commit: 'commit', ruta: 'ruta', huella: 'huella', id: 'identificador', lista: 'lista', enum: 'uno de', vacio: 'vacío', mapa: 'mapa' },
    codificaciones: { ficha: 'ficha', tabla: 'tabla', listaYaml: 'lista YAML', listaDeTareas: 'lista de tareas', json: 'JSON', documento: 'documento', fichero: 'cualquier fichero', bloques: 'bloques y líneas en blanco' },
    entidades: {
      proposito: { nombre: 'Propósito', resumen: 'Para qué existe la aplicación, para quién y con qué límites. Hay uno por proyecto.' },
      intencion: { nombre: 'Intención', resumen: 'Una petición de la persona, con sus palabras exactas, quién la hizo y cuándo llegó.' },
      capacidad: { nombre: 'Capacidad', resumen: 'Una carpeta de `specs/` que agrupa los requisitos de un mismo tema.' },
      requisito: { nombre: 'Requisito', resumen: 'Una regla con un solo DEBERÁ, con versión, responsable y los enlaces a lo que la origina y la cumple.' },
      casos: { nombre: 'Casos', resumen: 'Los ejemplos de un requisito, uno por fila: entrada y resultado esperado.' },
      glosario: { nombre: 'Glosario', resumen: 'Las palabras del negocio: un término por fila y una tabla por contexto.' },
      decision: { nombre: 'Decisión (ADR)', resumen: 'Una decisión técnica: contexto, opciones, lo decidido y cómo se comprueba.' },
      cambio: { nombre: 'Cambio', resumen: 'La carpeta donde se prepara una modificación, con sus cinco ficheros.' },
      propuesta: { nombre: 'Propuesta de cambio', resumen: 'Por qué se cambia, con qué alcance y qué intenciones atiende.' },
      deltas: { nombre: 'Deltas', resumen: 'Los requisitos que el cambio añade, modifica, elimina o renombra.' },
      plan: { nombre: 'Plan', resumen: 'Cómo se va a hacer el cambio. Es un documento libre con su título.' },
      tareas: { nombre: 'Tareas', resumen: 'Una línea con casilla por tarea y, al final, los requisitos que cumple.' },
      cierre: { nombre: 'Cierre', resumen: 'La evidencia de las pruebas, con el resultado de cada caso, y lo que queda pendiente.' },
      ejecucion: { nombre: 'Ejecución', resumen: 'La evidencia de ejecución que escribe el programa de pruebas, con el plan, el árbol integrado y cada ejecución; sin ella no se puede integrar un cambio.' },
      prueba: { nombre: 'Prueba', resumen: 'Un fichero de `tests/` que nombra en su texto los casos que comprueba.' },
      pruebaProtegida: { nombre: 'Prueba protegida', resumen: 'Una prueba anotada en el inventario con el valor aprobado: lo que ya funciona no puede dejar de funcionar sin que se note.' },
      contrato: { nombre: 'Contrato', resumen: 'Las interfaces de la aplicación, cada una en el formato estándar de su tipo.' },
      relevo: { nombre: 'Relevo', resumen: 'Lo aprobado, lo pendiente y por dónde íbamos, para que otra sesión pueda continuar.' },
      bitacora: { nombre: 'Bitácora', resumen: 'Una entrada por sesión: qué se pidió, qué decidimos y qué supusimos.' },
      revision: { nombre: 'Revisión', resumen: 'Lo que un agente revisor encontró en una pieza: alcance, hallazgos, parejas de términos y preguntas, sobre un commit fijo.' },
      observacion: { nombre: 'Observación', resumen: 'El comportamiento que el código ya tiene antes de especificarlo, con la evidencia de cada fila.' },
      correspondencias: { nombre: 'Correspondencias', resumen: 'Parejas de términos que se comparan sin pasar por una revisión.' },
      resumenDeCambios: { nombre: 'Resumen de cambios', resumen: 'Lo que un agente cuenta en la conversación sobre la copia de trabajo, comprobable contra Git.' },
      contratoDePieza: { nombre: 'Contrato de pieza', resumen: 'Qué tipos de hallazgo emite una pieza, en qué orden, qué no puede tocar y cómo cubre su fuente.' },
      conocimientoAgentico: { nombre: 'conocimiento-agentico.json', resumen: 'El idioma, la versión del modelo, la cuenta de identificadores y las piezas del catálogo instaladas.' },
      notaDeCarpeta: { nombre: 'Nota de carpeta', resumen: 'El fichero que abre cada carpeta del modelo y dice en una línea qué guarda.' },
      codigo: { nombre: 'Código de la aplicación', resumen: 'Lo que el modelo deja libre: `src/` y lo que necesites.' }
    },
    secciones: [
      {
        id: 'para-que', titulo: 'Para qué sirve el modelo', corte: 1, muestra: ['dosAgentes', 'cifras'],
        muestraExtra: [
          { h: 'Por dónde empezar según lo que hagas' },
          { lista: [
            '**Si encargas el trabajo a un agente**, lee el recorrido de la intención a la prueba, la sección sobre quién aprueba y la del grafo. El agente sigue el modelo; tú decides qué se ratifica, compruebas con una orden que todo está en su sitio y preguntas al proyecto qué toca cada cambio.',
            '**Si programas con un agente sin revisar cada línea**, mira qué deja el arranque y cómo se comprueba el proyecto. Te ayudará a reconocer qué falta y a pedirle al agente que lo corrija.',
            '**Si estás empezando a programar**, lee la sección del glosario y abre el explorador de piezas: el glosario te enseña a nombrar las cosas igual que el resto del proyecto, y el explorador enseña cada fichero real del ejemplo, campo a campo, con su tipo, cuándo puede quedar vacío y qué reglas cumple.'
          ] },
        ],
        texto: [
          'Si encargas el mismo conversor de temperaturas a dos agentes, los dos lo programarán, pero cada uno guardará los requisitos, las decisiones y las pruebas a su manera. Uno abrirá cada requisito con una cabecera (unas líneas de datos entre dos `---`, al principio del fichero) y pondrá en ella `estado: ratificado` y `decide: Ana`; otro preferirá un JSON con `aprobadoPor`. Ninguno se equivoca, porque nadie les dijo con qué claves ni en qué sitio. El problema llega después, cuando una persona, otro agente o un programa intenta leer el proyecto y no encuentra lo que busca.',
          'El modelo del proyecto cierra ese hueco. Establece qué piezas existen (requisitos, casos, decisiones, cambios, pruebas y otras, {entidades} en total), dónde se guarda cada una, qué datos lleva, con qué clave y en qué orden se escriben, cómo se relaciona con las demás y quién puede cambiar su estado. Con eso, dos proyectos hechos por agentes distintos se leen igual, y las herramientas que los revisan no tienen que adivinar.',
          'Todo está en un fichero, `modelo.json`, que se copia a cada proyecto en `docs/modelo/` y que leen tanto las personas como los programas. Uno de esos programas es el comprobador, `comprobar-modelo`, que recorre el proyecto y dice qué pieza no está donde debe o qué dato le falta. Para saber si un comprobador hace bien su trabajo existen los casos de conformidad: copias del proyecto de ejemplo, casi todas con un defecto puesto a propósito, y la lista exacta de lo que el comprobador debe señalar en cada una.',
          'Esta página lo explica con un proyecto muy pequeño, un conversor de Celsius a Fahrenheit, para que la atención vaya al método y no a la aplicación. Si se introducen 0 °C, se esperan 32 °F, y con eso basta para seguir todo el ejemplo.',
          { nota: { titulo: 'Lo que el modelo no fija', texto: ['{contenido}', 'Tampoco fija el lenguaje ni la organización del código de la aplicación. La única condición es que las pruebas nombren el caso que comprueban.'] } }
        ],
      },
      {
        id: 'arranque', titulo: 'Qué recibes al arrancar un proyecto',
        texto: [
          'El arranque es la primera conversación con el agente. Le das la [petición de inicio](../arranque/) del catálogo y una descripción de tu aplicación, y él prepara el proyecto. Al terminar todavía no hay ni una línea de la aplicación, pero ya está el andamiaje: el propósito, la primera intención con tus palabras (`INT-0001`), el glosario, la nota que abre cada carpeta, las plantillas, una copia del modelo y las órdenes para comprobar y aprobar. Son {siempre} rutas que existen siempre, más las de la herramienta que uses.',
          'El árbol empieza tal como queda al terminar el arranque: `specs/`, `cases/` y `tests/dientes/` solo contienen su nota, y todavía no hay código. Con el botón «Con el primer cambio» ves el mismo proyecto después de integrar su primer cambio, y aparecen el requisito `FR-001`, sus casos, su prueba y la carpeta archivada del cambio. La decisión técnica no es nueva: el agente ya la propuso al arrancar, y lo que cambia es su estado, que pasa de propuesta a ratificada. Los ficheros que llevan al lado el nombre de su pieza se abren en el explorador de piezas al pulsarlos.',
          { h: 'Carpetas cerradas y carpetas abiertas' },
          'En una carpeta cerrada solo caben los ficheros del modelo y su nota. Si el agente deja unas notas sueltas en `specs/`, el comprobador lo señala, porque ahí cualquier otro fichero confunde a quien busca requisitos. Las demás carpetas son abiertas y admiten lo que necesites.',
          { bloque: 'cerradas' },
          { h: 'Lo que depende de la herramienta' },
          'Las instrucciones del agente, sus skills y la configuración de sus hooks cambian de sitio según trabajes con Claude Code o con Codex. El modelo fija ambas variantes, y el proyecto tiene que llevar al menos una.',
          { bloque: 'herramientas' },
          { h: 'Lo que solo existe si hace falta' },
          { bloque: 'condiciones' },
          { h: 'Las órdenes de la raíz' },
          { bloque: 'ordenes' },
          { h: 'Cómo queda al terminar el arranque' },
          { bloque: 'alTerminar' },
          { consejo: 'Cuando el agente diga que ha terminado el arranque, ejecuta la orden de comprobación antes de pedir nada más. Si sale con 0, el proyecto tiene la forma que esperan los programas que lo leen y puedes empezar a pedir funcionalidad.' },
          { nota: { titulo: 'Los nombres siguen el idioma del proyecto', texto: ['Un proyecto se escribe en un solo idioma, el que declara `conocimiento-agentico.json`. De él dependen los nombres de fichero, los títulos de los apartados y las columnas de las tablas: el glosario es `docs/glosario.md` o `docs/glossary.md`, y el cierre de un cambio, `cierre.md` o `closing.md`. Las claves de las cabeceras y los valores de estado son iguales en los dos idiomas (`status: ratified`), porque son los que leen los programas.', '{idiomas.regla}'], bloque: 'idiomas' } },
          { nota: { titulo: 'Si vienes de Kiro, OpenSpec o Spec Kit', texto: ['Algunas de esas herramientas guardan las piezas con otros nombres, como `requirements.md`, `design.md` o, en un proyecto en castellano, `tasks.md` en lugar de `tareas.md`. Para el comprobador, un alias es uno de esos nombres conocidos que corresponde a una ruta del modelo. La lista está cerrada: en un proyecto nuevo cada alias es un error, y con la opción `--tolerante` el comprobador lo lee como su ruta del modelo y avisa. Sirve para leer un proyecto anterior mientras lo pasas al modelo, no para dar por bueno un arranque nuevo.', 'Lo mismo ocurre con las claves que los agentes inventan cuando no tienen modelo, como `estado` o `decide`: el comprobador tolerante las reconoce y te dice cuál es la clave correcta.'], bloque: 'alias' } }
        ],
        muestra: ['arbol'], restoAncho: true
      },
      {
        id: 'recorrido', titulo: 'De la intención a la prueba',
        texto: [
          'Sigamos la petición de Ana Pérez, que quiere convertir grados Celsius a Fahrenheit, hasta la prueba que comprueba el resultado. Cada paso es un fichero real del proyecto, con la línea exacta, y encima de cada uno está el dato que lo enlaza con otra pieza. No siempre es la del paso anterior: el requisito, por ejemplo, apunta a la intención y no a la propuesta.',
          'Al empezar se confunden con facilidad tres piezas. El requisito `FR-001` dice la regla en general: cuando la persona da una temperatura en grados Celsius, el sistema DEBERÁ devolverla en Fahrenheit. Los casos la concretan en ejemplos con una entrada y un resultado esperado, y `FR-001-C01` dice que 0 °C deben dar 32 °F. La prueba es código que se ejecuta: llama a la función con 0, compara lo que devuelve con 32 y falla si no coinciden.',
          'El propósito dice para qué existe la aplicación. La intención guarda la petición de Ana tal como llegó, quién la hizo (`requested_by`), cuándo llegó (`received_at`) y el `ticket`, si lo hay. La propuesta de cambio cita esa intención en `intention` y explica el alcance. El requisito vive en `specs/conversion/`, porque pertenece a la capacidad `conversion`, y su cabecera dice de qué intención procede (`derives_from`), qué decisión técnica lo condiciona (`decided_by`) y qué fichero de código lo cumple (`implemented_by`). El fichero de casos nombra su requisito en `requirement`, la prueba nombra el caso en su descripción y el inventario de pruebas protegidas guarda el valor aprobado. Por último, el cierre del cambio anota el resultado de cada caso y el commit (la versión guardada en Git) en que se comprobó.',
          'Fíjate en lo que no aparece: la cabecera del requisito no lista sus casos ni sus pruebas. Los casos se encuentran por el nombre del fichero (`cases/FR-001.md` es de `FR-001`) y las pruebas, porque nombran el caso. Así el agente no tiene que mantener el mismo dato en dos sitios y no puede olvidarse de actualizar uno de ellos.',
          { bloque: 'fragmentos' },
          'Para encontrar el código afectado por un requisito, mira `implemented_by` en su cabecera; para saber por qué se programó así, sigue `decided_by` hasta la decisión, que en su apartado «Cómo se comprueba» dice qué prueba la vigila.',
          { consejo: 'Cuando revises el trabajo de un agente, empieza por el cierre del cambio. La tabla «Resultados por caso» te dice qué caso se comprobó con qué prueba y en qué commit, y el apartado «Lo que ninguna prueba comprueba» te dice dónde mirar con más cuidado.' }
        ],
        muestra: ['recorrido']
      },
      {
        id: 'ontologia', titulo: 'Cómo reconoce el proyecto cada cosa',
        texto: [
          'Hasta aquí hemos manejado las piezas. Para que una persona, un agente y un programa hablen de ellas sin confundirse hace falta además un vocabulario común: qué es cada cosa, cómo se llama y cómo se distingue de otra parecida. A eso se le llama ontología, y en el modelo se reduce a cuatro reglas que se comprueban.',
          { h: 'La identidad no es el título' },
          'El requisito `FR-001` se titula «Convertir Celsius a Fahrenheit». Si mañana alguien cambia el título, sigue siendo `FR-001`, y todo lo que lo cita (sus casos, sus pruebas, las tareas de un cambio) sigue apuntando al sitio correcto. Lo mismo vale para decisiones y términos.',
          'Los números no se inventan mirando las carpetas. `conocimiento-agentico.json` guarda en `ultimos` el más alto que se ha dado en cada secuencia, y la orden `comprobar-modelo siguiente FR` responde el siguiente. Si se borra una ficha, su número no vuelve a usarse, y un caso retirado deja un hueco en la numeración en lugar de prestar su número a otro.',
          { bloque: 'secuencias' },
          { bloque: 'cuenta' },
          { consejo: 'Pide siempre el número con la orden y sube la cuenta en el mismo commit que crea la ficha. Si dos ramas calculan el número mirando las carpetas, las dos acabarán usando el mismo.' },
          { h: 'Un término, un significado' },
          'Cada palabra del negocio tiene una fila en el glosario, con un identificador (`gradoCelsius`) que es único en todo el glosario, también frente a los sinónimos de los demás términos. Así una palabra no puede acabar significando dos cosas. La sección siguiente explica el glosario columna a columna, con lo que comprueba el comprobador.',
          'Los nombres que no llevan número siguen su propia regla. Una capacidad (`conversion`), un cambio (`conversion-basica`) o un contexto del glosario (`general`) se escriben en minúsculas, con guiones y sin pasar de un largo fijo, y algunas palabras quedan reservadas porque ya son carpetas del modelo.',
          { bloque: 'nombres' },
          { h: 'Relaciones escritas y relaciones calculadas' },
          'Cada enlace se escribe en un solo sitio: en la pieza que lo conoce cuando nace. Cada requisito indica la intención de la que procede, y la intención no repite qué requisitos han salido de ella; para saberlo basta con consultar las fichas de los requisitos, y eso lo hace el programa que lee el proyecto. En la tabla, las flechas continuas son enlaces escritos y las discontinuas, los que se calculan. Más abajo, en la sección del grafo, podrás recorrer el mismo proyecto pieza a pieza, con sus relaciones escritas y las que calcula el lector.',
          { bloque: 'relaciones' },
          { h: 'Estados con firma' },
          'Requisitos, casos, decisiones, términos, propuestas de cambio, propósito e intenciones son las piezas que alguien tiene que aprobar, y comparten una sola máquina de estados: `proposed`, `ratified` y, si se pueden retirar, `deprecated`. Pasar a `ratified` exige una firma de tres campos (quién, cuándo y en qué commit estaba lo aprobado), y solo la pone la persona. Lo explicamos con detalle más abajo, en la sección sobre quién aprueba.'
        ],
        muestra: []
      },
      {
        id: 'glosario', titulo: 'Las palabras del proyecto: el glosario',
        texto: [
          'Un proyecto habla de su negocio con unas pocas palabras que se repiten en todas partes: en la petición de la persona, en los requisitos, en los casos, en las pruebas y en los nombres del código. En el conversor solo hay una, grado Celsius, y aun así conviene fijarla. Si un agente escribe `celsius` en una función, otro escribe `tempC` en la siguiente y un tercero habla de grados centígrados en un requisito, quien abra el proyecto seis meses después no sabrá si son tres cosas o la misma.',
          'El glosario lo resuelve como un tesauro pequeño. Cada fila es un concepto y dice cuál es su término preferido, su identificador, el nombre que lleva en el código, los sinónimos que se aceptan al leer y las palabras que no se deben usar. Lleva además el estado del término y su responsable, y el glosario entero se firma como cualquier otra pieza aprobada. El identificador es lo que citan los requisitos en `uses_terms`: si mañana se prefiere decir «grado centígrado», cambia la palabra de la columna «Término» y `gradoCelsius` sigue igual, de modo que ningún enlace se rompe.',
          { bloque: 'glosarioFila' },
          { h: 'Por qué evita que dos agentes llamen distinto a lo mismo' },
          'Un agente no recuerda lo que eligió otra sesión: deduce los nombres de lo que tiene delante. Si el glosario está en el proyecto y sus dos párrafos fijos le dicen qué hacer, el resultado cambia. Cuando en una petición aparece un sinónimo, una palabra de «No usar» o un término que no está definido, el agente no elige por su cuenta: lo señala y pregunta. Y como el identificador es único en todo el glosario, también frente a los sinónimos de los demás términos, una palabra no puede significar dos cosas a la vez.',
          { bloque: 'glosario' },
          'Cada apartado `##` del glosario es un contexto, con su propia tabla. Un proyecto pequeño tiene uno solo, `general`, que es el que deja el arranque. Cuando un término o una decisión viene de fuera del proyecto, se cita con el nombre de su contexto delante, como `{cita.ejemplo}`. {cita.regla}',
          { h: 'Qué comprueba el comprobador' },
          'El comprobador no juzga si una definición es buena; eso lo decide la persona que firma. Lo que vigila es la forma, y con ella que el glosario se pueda leer sin adivinar: que los dos párrafos fijos estén tal cual, que la tabla tenga exactamente las columnas del modelo y en su orden, que ninguna celda obligatoria quede vacía, que cada identificador cumpla su patrón, que ningún identificador ni sinónimo se repita y que exista todo término que cite un requisito. Debajo están los códigos que puede dar y los casos de conformidad que rompen el glosario a propósito para comprobarlo.',
          { bloque: 'glosarioComprueba' },
          { h: 'Lo que viene: usar el glosario en el momento de nombrar' },
          'Hoy el glosario se consulta sobre todo al escribir requisitos. Las propuestas que siguen buscan que se use también al escribir código, que es donde más se nota un nombre mal puesto. Ninguna está vigente todavía: son el siguiente paso que se está preparando.',
          { lista: [
            '**Consultar antes de nombrar.** Una skill, [[skill:nombrar]], haría que el agente busque en el glosario antes de poner nombre a una función, una tabla, un campo, un evento o un fichero que hable del negocio. Si el nombre existe, lo usa; si es un sinónimo, escribe el preferido; si es una palabra de «No usar» o un nombre retirado, avisa y propone el bueno; y si no existe, propone una fila nueva en estado `proposed` en lugar de inventarlo en silencio.',
            '**Una verja de nombres.** Una orden barata, sin modelos de lenguaje, que busca en las fichas y en el código las palabras de «No usar» y los nombres retirados. Empezaría avisando y pasaría a error cuando el equipo lo decida.',
            '**Dos columnas más, «Clase» y «Más amplio».** La primera diría qué tipo de cosa es cada término (una entidad, un valor, un estado, un evento…) y la segunda, de qué término más general es un caso particular. Con ellas el agente podría avisar cuando se usa la palabra general donde se quería decir la concreta.',
            '**El vocabulario de la organización.** Cuando varios equipos comparten palabras, un vocabulario común (`vocabulario-sdd/1`) dejaría que cada proyecto cite sus términos como `contexto:id` sin copiar la definición. Está en revisión y su adopción no está decidida.'
          ] },
          { consejo: 'Cuando pidas una funcionalidad, usa las palabras del glosario y no sus sinónimos. Si el agente responde con una palabra que no está, pídele que proponga la fila antes de seguir: es más fácil discutir un nombre en una tabla que cambiarlo después en diez ficheros.' }
        ],
        muestra: ['glosarioFichero']
      },
      {
        id: 'grafo', titulo: 'El proyecto como un grafo que se puede preguntar', ancho: true,
        texto: [
          'Hasta aquí hemos visto ficheros, pero lo que de verdad importa son las relaciones entre ellos. El lector de referencia, el mismo programa que usan el visor y el auditor, recorre el proyecto y lo devuelve como un grafo: cada pieza es un nodo y cada enlace, una arista con su tipo y con el fichero y la línea donde está escrito. Sobre el conversor de ejemplo encuentra {g.entidades} entidades y {g.relaciones} relaciones, contando las inversas, y todo lo que ves en esta sección sale directamente de esa lectura.',
          'Cada relación tiene una procedencia. Las declaradas están escritas en una pieza, como los enlaces que ves marcados en la cabecera de `FR-001`. Las deducidas las calcula el lector, y son de dos clases. Unas salen de la forma del proyecto, como `cita`, que aparece cuando una prueba nombra un caso en su texto. Las otras son inversas: como la lista `derives_from` de `FR-001` contiene `INT-0001`, el lector añade `origen_de` desde la intención hacia el requisito. Por eso nadie tiene que escribir en la intención qué requisitos salieron de ella, y ese dato no puede quedar desfasado. En el ejemplo hay {g.declaradas} declaradas y {g.deducidas} deducidas: {g.propias} salen de la forma del proyecto y {g.inversas} son inversas.',
          { bloque: 'relacionesCabecera' },
          { h: 'Una pieza y sus vecinos' },
          'Debajo, el requisito está en el centro. A un lado están las piezas que apuntan a él y al otro, aquellas a las que apunta, cada relación dicha en castellano y con su clave técnica debajo. Pulsa cualquier vecino, o elige otra pieza en la lista, y pasará al centro.',
          'La lista de arriba tiene las {g.dibujadas} entidades con algún enlace y el fichero de código, que no es una pieza del modelo pero sí el destino de `implemented_by`. Debajo están las otras {g.omitidas}, que no tienen enlaces propios: los ficheros de un cambio dejan sus enlaces al cambio, el glosario los deja a sus términos y algunas piezas, como el propósito o la bitácora, no tienen relaciones en el modelo. Al final de la vista hay una tabla con las {g.filas} relaciones que se escriben o se deducen de la forma del proyecto, una por fila: las {g.declaradas} declaradas y las {g.propias} deducidas. El lector calcula la inversa de {g.inversas} de ellas, y las otras {g.sinInversa} no la tienen; filas e inversas suman las {g.relaciones} relaciones del grafo.'
        ],
        bloques: ['grafo'],
        despues: [
          { h: 'Qué entidades y qué relaciones salen' },
          'El lector considera entidad todo lo que el modelo identifica: cada fichero de pieza y, dentro de algunos ficheros, cada fila con identidad propia, como un caso de la tabla de casos, un término del glosario o una entrada del inventario de pruebas protegidas. Las relaciones que se escriben en la cabecera de una ficha conservan su clave (`derives_from`, `decided_by`, `implemented_by`, `uses_terms`, `capability`); las que se leen de una tabla, de un inventario o del texto, y las que calcula el lector, tienen nombre en castellano. Cada relación escrita que tiene sentido recorrer al revés tiene su inversa: de `implemented_by` sale `implementa`, y de `watched_values`, `vigilado_por`.',
          { bloque: 'grafoVocabulario' },
          { h: 'Preguntas que una búsqueda de texto contesta mal' },
          'Un grafo con tipos permite preguntar cosas que, buscando palabras en los ficheros, salen mal o a medias. Las agrupamos en familias, y cada una tiene debajo su respuesta real sobre el conversor, calculada con el lector al generar esta página. Las respuestas son cortas porque el ejemplo es pequeño; en un proyecto con cien requisitos las consultas son las mismas.',
          { lista: [
            '**Todos.** Qué requisitos usan un término. Buscar «Celsius» en el texto encuentra también títulos, el glosario y comentarios; seguir `uses_terms` da exactamente los requisitos que lo declaran.',
            '**Ninguno.** Si hay alguna decisión vigente sobre un tema, o algo ratificado que nadie usa. La segunda parte la contesta el grafo: sabe qué términos y decisiones están ratificados y quién los cita. La primera, solo a medias. El grafo da las decisiones vigentes, pero de qué tratan no lo declara ninguna clave, así que la respuesta filtra las ratificadas y después busca «redonde» en su texto. Una decisión que dijera «conservar dos decimales» se le escaparía.',
            '**Vigente.** Qué sustituye a una decisión y quién sigue apuntando a la antigua. La cadena se sigue por `replaced_by`, aunque la decisión nueva tenga otro título.',
            '**Impacto.** Qué requisitos, casos y pruebas hay que revisar si cambia un fichero. Se va del código al requisito por `implementa`, del requisito a sus casos por `tiene_caso` y de cada caso a su prueba por `citado_por`.'
          ] },
          { bloque: 'preguntas' },
          { consejo: 'Antes de pedir a un agente que cambie un fichero de código, pídele la lista de requisitos y casos que dependen de él, siguiendo `implemented_by` y los casos de cada requisito. Si la lista sale vacía para un fichero que hace algo de verdad, revísalo: puede faltarle su `implemented_by` a alguna ficha, aunque también puede ser un fichero auxiliar que ningún requisito necesita nombrar.' }
        ]
      },
      {
        id: 'piezas', titulo: 'Qué contiene cada pieza y dónde se guarda', ancho: true,
        texto: [
          'Aquí están las {entidades} piezas del modelo con el fichero real del proyecto de ejemplo. Elige una en la lista o en el índice de la izquierda y las cuatro vistas cambian a la vez: la ficha con sus campos, la carpeta donde vive, sus relaciones con las demás y los estados por los que pasa. Pulsa un campo de la ficha para ver su línea en el fichero, o un fichero del árbol para saltar a su pieza; si saltas de una pieza a otra por sus relaciones, el botón de arriba te devuelve a la anterior.',
          'Compara tres formas distintas. El requisito es una ficha: cabecera con claves fijas, título y un párrafo con la regla. Los casos son una ficha con una tabla, porque son muchos ejemplos con las mismas columnas. Las tareas son una lista de líneas con casilla, porque se marcan una a una. Cada forma responde a cómo se usa la pieza y a cómo la lee un programa.',
          'Al leer una cabecera conviene distinguir tres situaciones. Una lista vacía se escribe `[]`: en el requisito de ejemplo, `watched_values: []` dice que no vigila ningún valor concreto. Una clave vacía se escribe sin nada detrás de los dos puntos, como `test_exemption:`, y solo vale en los campos que lo admiten, que en la ficha llevan la marca ∅. Una clave ausente es otra cosa, y es un error (`ficha/clave-falta`): todas las claves de la cabecera se escriben siempre y en el orden del modelo, aunque no tengan valor.'
        ],
        bloques: ['explorador', 'formas']
      },
      {
        id: 'aprobacion', titulo: 'Quién aprueba y cómo se cambia lo aprobado',
        texto: [
          'El agente propone y la persona ratifica. Las piezas que hay que aprobar (las que tienen la máquina de estados de la sección anterior) nacen `proposed` cuando las escribe el agente; el plan, las tareas, las pruebas o la bitácora no tienen ese estado. Solo la persona, con la orden `aprobar`, pasa una pieza a `ratified`, y esa orden escribe la firma: `ratified_by` (quién), `ratified_at` (cuándo) y `ratified_commit` (el commit en el que estaba el contenido aprobado). El responsable de cada ficha (`owner`) es siempre una persona, y el tipo persona no admite nombres como claude, codex o agente.',
          'Con la firma, cualquiera puede comprobar más tarde que lo aprobado no ha cambiado: `comprobar` compara el fichero en ese commit con el actual. Descuenta los campos que se pueden tocar sin volver a aprobar, que son `status`, los `ratified_*`, los `deprecated_*`, `replaced_by`, `deprecation_reason` e `implemented_by`. Cualquier otra diferencia, aunque sea una errata, es una versión nueva del requisito y se aprueba otra vez. Las decisiones no tienen versión: una decisión ratificada no se modifica, se sustituye por otra.',
          'Así queda la cabecera de `FR-001` después de que Ana Pérez lo aprobara: `status: ratified`, la versión 1, ella como responsable y los tres campos de la firma con el commit en que estaba el texto aprobado.',
          { bloque: 'firmaFR' },
          { bloque: 'firmas' },
          { h: 'Cambiar algo que ya está aprobado' },
          'Supón que Ana quiere ver los resultados con dos decimales. El requisito `FR-001` está ratificado, así que el agente no lo toca: abre una carpeta de cambio, por ejemplo `changes/dos-decimales/`, con una propuesta que cita la intención, un plan, unas tareas y un `deltas.md`. Un delta describe lo que el cambio hace con un requisito (añadirlo, modificarlo, eliminarlo o renombrarlo), y aquí `FR-001` aparece en «Modificados» con su versión nueva y la anterior. Mientras el cambio sigue abierto, la ficha de `specs/` continúa ratificada en su versión 1, y es la que vale. Cuando las pruebas pasan, el cierre deja la evidencia, el cambio se archiva y Ana ratifica la versión nueva.',
          { bloque: 'cambio' },
          'El estado de un delta no se escribe en ningún sitio, se deduce. Mientras el cambio está abierto, el delta tiene el mismo estado que la propuesta, `proposed` o `ratified`; cuando el cambio se archiva, queda `integrated` o `abandoned` según cómo terminó. El cambio, a su vez, está abierto o archivado según dónde esté su carpeta. Como nada de eso se escribe a mano, no puede quedar desfasado.',
          { bloque: 'deducidos' },
          { h: 'Retirar sin borrar' },
          'Lo ratificado no se borra ni vuelve atrás. Un requisito o una decisión que ya no sirve pasa a `deprecated` con quién lo retiró, cuándo, por qué y, si estuvo ratificado, qué lo sustituye (`replaced_by`, o `none`). Una decisión «sustituida» es exactamente eso: una decisión `deprecated` con `replaced_by`.',
          { consejo: 'Si en un diff ves que el agente ha escrito `ratified` o ha rellenado los campos `ratified_*` sin pasar por `aprobar`, recházalo. La firma solo vale si la pone la persona.' }
        ],
        muestra: ['estados']
      },
      {
        id: 'comprobacion', titulo: 'Cómo se comprueba el proyecto', ancho: true,
        texto: [
          '`comprobar-modelo` lee el proyecto y escribe una línea por cada problema que encuentra: el nivel (`error` o `aviso`), el identificador de la pieza, la ruta con la línea y un código estable que dice qué regla se ha incumplido. Sale con 0 si no hay errores y con 1 si hay alguno; los avisos no cambian la salida. La orden `comprobar` lo ejecuta antes de las pruebas, y los hooks lo lanzan cuando se toca una carpeta del modelo.',
          'Prueba con el ejemplo. En el proyecto correcto no escribe nada más que el resumen. En la versión con un defecto se ha quitado el identificador del caso `FR-001-C02` de la descripción de su prueba, en la línea 9 de `tests/dientes/FR-001.test.mjs`. El comprobador no señala esa línea, porque en ella no hay nada mal escrito; señala los dos sitios donde se nota la falta. El caso, en `cases/FR-001.md`, se queda sin ninguna prueba que lo nombre, y su entrada en el inventario, en `tests/dientes.yaml`, apunta a una prueba que ya no lo identifica. El arreglo está en la prueba: en cuanto vuelve a nombrar el caso, desaparecen las dos líneas.'
        ],
        bloques: ['demo'],
        despues: [
          { h: 'Las pruebas protegidas funcionan como un trinquete' },
          'Un trinquete es un mecanismo que deja avanzar y no deja retroceder, como el de una llave de carraca. Las pruebas protegidas hacen eso con la funcionalidad: cada caso protegido queda anotado en el inventario con el valor que se aprobó (32 para 0 grados), la versión del requisito y la prueba que lo comprueba. Puedes añadir casos y funcionalidad nueva, pero si una prueba deja de nombrar su caso o el valor del inventario deja de coincidir con el del caso, el comprobador lo señala. Lo que ya funcionaba no se pierde por el camino sin que nadie lo note.',
          { bloque: 'dientes' },
          { h: 'Lo que el comprobador no sabe' },
          'Que la estructura esté bien no garantiza que la fórmula lo esté. `comprobar-modelo` mira la forma y que las piezas concuerden entre sí; no ejecuta las pruebas ni lee la historia de Git. Para saber si el conversor convierte bien hay que ejecutar las pruebas, y para saber si alguien cambió algo aprobado sin pasar por un cambio está `comprobar`, que sí compara con los commits.',
          { bloque: 'codigos' }
        ]
      },
      {
        id: 'conformidad', titulo: 'Cómo sabemos que el comprobador funciona', ancho: true,
        texto: [
          'El catálogo no reparte el programa comprobador. Incluye las instrucciones para construirlo (el modelo, las plantillas y la descripción de cómo debe comportarse) y {variantes} casos de conformidad para verificarlo. El agente escribe su propio `comprobar-modelo` en el lenguaje que tenga a mano y lo da por bueno cuando, en cada caso, encuentra los mismos problemas en el mismo orden y sale con el código esperado. De cada línea se comparan el nivel, el identificador, la ruta con su línea y el código; el mensaje puede decirlo con otras palabras, y la línea final de resumen no se compara. Además, tiene que salir con 0 sobre su propio proyecto.',
          'Cada caso parte del proyecto de ejemplo, casi siempre con un cambio pequeño, y dice qué debe escribir el comprobador. Así, dos comprobadores escritos por agentes distintos dan las mismas líneas, y el visor y el auditor, que usan un lector que pasa los mismos casos, ven el proyecto igual que el agente que lo escribió.',
          { bloque: 'descarga' },
          { h: 'Dos comprobadores escritos a ciegas, cada vez más de acuerdo' },
          'Para saber si el modelo y su descripción bastan para que dos agentes hagan lo mismo, se pidió a dos agentes distintos, Codex y Claude, que escribieran cada uno su comprobador sin ver el del otro. Después se rompieron al azar cientos de copias del proyecto de ejemplo (una línea borrada, otra duplicada, un valor cambiado) y se pasaron por los dos. Si dan exactamente la misma salida, con el mismo nivel, identificador, ruta, línea y código, los dos han leído igual la descripción en ese proyecto. Coincidir no prueba que acierten, porque podrían compartir un error; por eso cada caso de conformidad lleva además su resultado esperado, decidido y escrito aparte. Cada diferencia señalaba un hueco en la descripción: se decidía qué era lo correcto, se escribía y se convertía en un caso nuevo.',
          { bloque: 'evolucion' },
          'Con la versión {e.primeraversion} coincidían en el {e.primera} % de los proyectos rotos en castellano y en el {e.primeraen} % de los ingleses. Con la {e.ultimaversion} coinciden en el {e.ultima} % y en el {e.ultimaen} %, sobre {e.roturas} proyectos rotos con semillas que no se usaron para escribir ningún caso, de modo que la medida no está hecha a favor. Hoy la conformidad son {c.total} comprobaciones: {c.variantes} casos sobre el proyecto de ejemplo, {c.siguiente} consultas a la orden `siguiente` y {c.invalidas} con un tipo que no existe, que debe rechazar. De los {c.variantes} casos, {c.errores} rompen algo y esperan al menos un error, {c.avisos} solo deben producir avisos y {c.limpias} no tienen nada que señalar: son los proyectos de ejemplo tal cual y variantes válidas que el comprobador debe aceptar sin protestar. Los dos comprobadores y el lector de referencia las pasan todas.',
          { consejo: 'Si heredas un proyecto anterior al modelo, ejecuta primero el comprobador con `--tolerante`. Verás un aviso por cada alias que usa; corrígelos uno a uno y quita la opción cuando ya no quede ninguno.' },
          { h: 'Los {variantes} casos, uno a uno' }
        ],
        bloques: ['conformidad']
      },
      {
        id: 'quien-usa', titulo: 'Quién usa el modelo', ancho: true,
        texto: [
          'Un modelo solo sirve si lo leen todos los que tienen que entenderse sobre el mismo proyecto. Hay {u.usuarios} que lo usan, cada uno para una cosa distinta, y todos parten del mismo `modelo.json` en la misma versión: el agente que construye, el visor que lo enseña, las plantillas que se rellenan, la petición de inicio que crea el proyecto y esta página.'
        ],
        bloques: ['usuarios']
      },
      {
        id: 'proxima', titulo: 'Qué viene en la próxima versión', ancho: true,
        texto: [
          'Esta página enseña la versión {version}. La siguiente, la 2.8.0, ya tiene decidido lo que cambia, y casi todo gira alrededor del glosario y de los vocabularios que comparte una organización. Debajo está lo decidido, lo que queda por corregir y, aparte, lo que se ha propuesto y todavía no se ha decidido.',
          { bloque: 'proxima' },
          { consejo: 'No adelantes en tus proyectos lo que todavía no es vigente. Cada proyecto declara en `conocimiento-agentico.json` la versión del modelo que cumple, que debe coincidir con su copia en `docs/modelo/`, y el comprobador lo juzga con esa copia.' }
        ]
      }
    ]
  },

  en: {
    inicio: {
      termino: 'the term {id}', y: ' and ',
      comprobacion: 'A protected test for the first requirement that uses this decision; it is named when it is written.',
      porDonde: 'Setup has finished. The person still has to ratify what was proposed; after that, the first feature is requested.'
    },
    ui: {
      pagina: 'The project model · SDD catalogue · hardMent',
      titulo: 'The project model', salto: 'Skip to content', barra: 'SDD book catalogue',
      explorar: 'Explore', arranque: 'Starter prompt', pestana: 'Project model', glosario: 'Glossary', guia: 'Explanatory guide',
      entradilla: 'Which pieces a project has, where each one lives, what data it carries, how they link up and who can change them. With a small, real project: a Celsius to Fahrenheit converter.',
      modelo: 'Model', propuesta: 'Proposal under review', fecha: 'Date',
      aviso: 'This is a proposal under review. It will be published with the next catalogue edition and may change until then: this page is generated from the model itself and changes with it.',
      idioma: 'Language', indice: 'On this page', menu: 'Contents', piezas: 'Pieces of the model', buscar: 'Find a piece', sinResultados: 'No piece has that name.',
      familias: { acuerdo: 'What is wanted', decision: 'What is decided', cambio: 'How things change', prueba: 'How it is checked', memoria: 'What the project remembers', ontologia: 'What is reviewed and observed', otras: 'Others' },
      vistas: { ficha: 'Record', carpeta: 'Folder', relaciones: 'Relations', estados: 'States' },
      elegida: 'Selected piece',
      vive: 'Where it lives', forma: 'Form', identificador: 'Identifier', cabecera: 'Header', claves: 'Keys', clavesPieza: 'Keys of each installed piece',
      tituloFicha: 'Title', apartados: 'Sections', columnas: 'Columns', reglas: 'Rules', calculadas: 'Computed, never written', parrafos: 'Fixed paragraphs', lineaTarea: 'Each line', entrada: 'Each entry', delta: 'Each delta', alternativa: 'Alternative', ficherosCambio: 'Files', extensiones: 'Test extensions', cita: 'How it names the case',
      tipo: 'Type', valores: 'Values', valorFijo: 'Fixed value', de: 'Of', minimo: 'Minimum', vacio: 'May be empty', obligatoria: 'required', opcional: 'optional', puedeVacio: 'may be empty', especial: 'Also accepts',
      ejemplo: 'In the example project', sinEjemplo: 'The example project does not have this piece.', contenidoCarpeta: 'Folder contents', linea: 'line', pulsaCampo: 'Select a field to see its line in the file and its rules.', pulsaRegla: 'Select a field to read its rule.', momentoAria: 'Moment of the example project', momentoExplorador: 'The example, as it stands:', noExisteAun: 'When setup finishes there is no file for this piece yet: it appears with the first change.', verConCambio: 'See it with the first change', formaFichero: 'How it is written', sinCampos: 'This piece has no fields of its own; its rules are below.', otraPieza: 'Choose another piece',
      escribe: 'Writes', laCitan: 'Cited by', seCalcula: 'Computed', escrita: 'written in one place only', calculada: 'computed, never written', sinRelaciones: 'It does not link to other pieces.', fuente: 'In the model',
      cuantas: { uno: 'exactly 1', unoOMas: '1 or more', ceroOMas: '0 or more', ceroOUno: '0 or 1', unaPorFila: 'one per row', unoPorDelta: 'one per delta', calculada: 'computed' },
      donde: { cabecera: 'in the header', inventario: 'in the inventory', tabla: 'in a table', carpeta: 'by its folder', texto: 'in the text of the test', apartado: 'in the section title', linea: 'at the end of the line' },
      quien: 'Who', rellena: 'Fills in', noSePuede: 'Not allowed', rechaza: 'What the checker rejects in a new project',
      alTerminarEstado: 'The agent leaves everything it wrote as proposed (the purpose, intention `INT-0001`, the technical decisions and the glossary terms), because ratifying is up to the person. The checker does not count how many decisions or terms there are: it accepts whatever the agent proposed, as long as none of it is ratified. It does require at least one logbook entry, and the first catalogue piece installed must be the initial prompt.',
      alTerminarRechaza: ['An alternative name from the alias list further down, such as `requirements.md` or `tareas.md`. The tolerant checker can read them in an earlier project, but in a new one each of them is an error.', 'A change folder whose name starts with a number or contains a dot, such as `01-conversion` or `conversion.v2`.', 'A file shaped like a piece of the model (a requirement record, for instance) stored outside the folder it belongs in.', 'A record whose header is written in JSON instead of `key: value` lines between two `---`.'], seDeduce: 'Deduced', cuando: 'When', sinEstados: 'It has no states of its own. What it holds follows the states of the pieces inside it.', casilla: 'Each task is either pending or done.', resultado: 'A closing has no states: it records how the change ended.', firmaGlosario: 'Terms carry no signature of their own: the whole glossary is signed.', nuevo: 'new',
      leyenda: { siempre: 'always left by setup', herramienta: 'depends on the tool', condicion: 'only when needed', propuesta: 'proposed by the agent at setup', trabajo: 'added while working' },
      cerrada: 'closed', soloSi: 'only if', orden: 'command', plantilla: 'template', copiaModelo: 'copy of the model', libre: 'free', skill: 'skill', hook: 'hook', peticion: 'prompt',
      verEnExplorador: 'Open in the explorer',
      correcto: 'Correct', conDefecto: 'With a defect', otroDefecto: 'Other defects', proyecto: 'Project', cambia: 'What changes', escribeSalida: 'What it writes', saleCon: 'Exits with', antes: 'before', despues: 'after',
      accion: { sustituir: 'changes', escribir: 'creates', borrar: 'deletes', permisos: 'removes the execute permission from' },
      resumen: 'resultado: {e} errores, {a} avisos', sinCambios: 'The example project as it is.', campos: { nivel: 'level', id: 'identifier', ruta: 'path:line', codigo: 'code' },
      caso: 'Case', debeEscribir: 'Must write', salida: 'Exit', base: 'Base',
      codigos: 'Every checker code', nivel: 'Level', fallaCuando: 'Fails when',
      tipos: 'Value types', codificaciones: 'File forms',
      alias: 'Alias', ruta: 'Model path', soloEn: 'Only', estado: 'Status', seLeeComo: 'Read as',
      escribio: 'What one agent wrote', fija: 'What the model fixes', yaNo: 'no longer written: computed',
      parEs: 'Spanish-language project', parEn: 'English-language project',
      prefijo: 'Prefix', patron: 'Pattern', ejemploId: 'Example', maximo: 'Maximum', ambito: 'Scope', siguiente: 'Ask for', responde: 'Answer',
      cifras: { entidades: 'pieces', claves: 'header keys', siempre: 'paths left by setup', codigos: 'checker codes', variantes: 'conformance cases' },
      herramientas: { claude: 'With Claude Code', codex: 'With Codex' },
      paso: 'Step', enlaceA: 'points to', enlaceCita: 'names the case', enlacePor: 'through', enlaceDesde: 'cites it through',
      soloProyecto: { es: 'only in a Spanish-language project', en: 'only in an English-language project' }, verPares: 'The {n} paths whose name depends on the language', verAlias: 'The {n} path aliases and the status aliases',
      nombres: 'Names of changes, capabilities and contexts', seAplica: 'Applies to', largo: 'Maximum length', reservados: 'Reserved', citaFuera: 'Citation from outside', reglasCuenta: 'How the counter is kept',
      prohibidaDecision: 'ratified → proposed. A ratified decision is not modified: it is replaced by another, and the retired one names its replacement in `replaced_by`.', volverA: 'Back to', volverFicha: 'Back to the full card', recienArrancado: 'Just set up', conPrimerCambio: 'With the first change', notaArrancado: 'This is how it looks when setup finishes, before any feature has been asked for.', notaPrimerCambio: 'The same project with its first change integrated. What was added while working is marked in raspberry.', seDetecta: 'Where it shows', seCorrige: 'Where to fix it', salidaEsperada: 'Expected output', verClaves: 'These are some of the keys agents invent when they have no model. The full list is in the note for people coming from Kiro, OpenSpec or Spec Kit.', aliasDeClaves: 'Header keys', aliasDeRutas: 'Paths', descargar: 'Download the materials', descargaDetalle: '{n} files, {kb} KB. It contains `modelo.json`, `comprobador.md` and the conformance cases with their two example projects.', huella: 'SHA-256 fingerprint',
      relDesde: 'From', relEnlace: 'Link and target', relDonde: 'Where it is written or how it is computed', relCuantas: 'How many',
      marcasFR: 'Highlighted: the lines where the requirement writes its links, namely the capability, the term it uses, the intention it comes from, the decision that shapes it and the code that fulfils it.',
      marcasCasos: 'Highlighted: the key that says which requirement the cases belong to, and the table rows, one per case.',
      marcasFirma: 'The header of `FR-001`. Highlighted: the status, the version, the owner and the signature written by the approve command.',
      marcasGlosario: 'The example glossary. Highlighted: the signature of the whole glossary and the row for its only term.',
      columna: 'Column', enElEjemplo: 'In the example', paraQue: 'What it is for', celdaVacia: 'empty',
      papeles: [
        'The preferred term: the word used in requirements, cases and conversations.',
        'The stable identifier. A requirement cites it in `uses_terms`, and it does not change even if the word does.',
        'What it means, in one sentence that sets the concept apart from similar ones.',
        'Its name in the code when it differs from the identifier. Empty if they match.',
        'Other words accepted when reading, which point to this term.',
        'Words that must not be used for this concept. The agent warns if they appear.',
        'The term’s status: `proposed` while it is discussed, `ratified` once it is accepted and `deprecated` if it is withdrawn.',
        'The person responsible for the term.'
      ],
      casosGlosario: 'The {n} conformance cases that break the glossary on purpose',
      tiposGrafo: { intencion: 'Intention', termino: 'Term', decision: 'Decision (ADR)', capacidad: 'Capability', requisito: 'Requirement', cambio: 'Change', casos: 'Cases file', caso: 'Case', codigo: 'Code', prueba: 'Test', pruebaProtegida: 'Protected entry', glosario: 'Glossary', proposito: 'Purpose', propuesta: 'Proposal', deltas: 'Deltas', plan: 'Plan', tareas: 'Tasks', cierre: 'Closing', bitacora: 'Logbook', relevo: 'Handover', conocimientoAgentico: 'conocimiento-agentico.json' },
      grafoAria: 'Graph of the example project: each box is a piece and each arrow a relation', pulsaNodo: 'Select a box to see all its relations, including the inverse ones.',
      deducidaPropia: 'deduced by the reader', salen: 'This piece points to', llegan: 'Pointing to this piece', ninguna: 'None.',
      relVarias: { tarea_requisito: 'has {n} tasks for', resultado: 'records {n} results of', protege_caso: 'keeps {n} approved values of' }, relVeces: '{n} relations',
      relTarjetas: '{r} relations in {t} cards', irPieza: 'Show {id} in the middle',
      todasT: 'The {g.filas} written or deduced relations, one per row and in the direction they are written', todasPie: 'The reader computes the inverse of {g.inversas} of these rows, so they can be walked backwards; the other {g.sinInversa} have none. Rows and inverses add up to the {g.relaciones} relations in the graph.',
      desdeCol: 'From', haciaCol: 'To', relacionCol: 'Relation', dondeCol: 'Where it is written',
      casosLinea: '{n} conformance cases', roturasLinea: '{n} randomly broken projects', sinRoturas: 'no project count', eligePieza: 'Pick a piece of the example', fueraDibujo: 'The {g.omitidas} without links of their own',
      motivos: { parte: 'It is part of {con}, and the reader credits that piece with the links written in this file.', contiene: 'It contains {con}, which does have relations.', sola: 'The model gives it no relations with other pieces: it is read whole, without links.' },
      alReves: 'backwards,', omitidasT: 'The {g.omitidas} entities without links of their own, and why', pieza: 'Piece', porQue: 'Why it has no links',
      focoNota: 'Each relation appears once, in the direction it is written, with its technical key underneath. If the reader computes the inverse to walk it backwards, it follows.',
      marcasRelCab: 'The real header of `FR-001`. Highlighted, the lines with its links: `capability` and `uses_terms` stand on their own, while `derives_from`, `decided_by` and `implemented_by` are lists inside `relations`, one item per line.',
      vigiladoVer: 'What a watched value is, is explained by the field',
      relFrase: { capability: 'belongs to the capability', uses_terms: 'uses the term', derives_from: 'derives from', decided_by: 'follows the decision', implemented_by: 'is implemented in',
        casos_de: 'holds the cases of', caso_de: 'is a case of', intention: 'serves the intention', anade: 'adds', modifica: 'modifies', elimina: 'removes', renombra: 'renames',
        tarea_requisito: 'has a task for', resultado: 'records the result of', cita: 'names the case', protege_caso: 'keeps the approved value of', protege_requisito: 'protects a case of',
        protege_con: 'is checked by', watched_values: 'watches a value in', replaced_by: 'is replaced by' },
      procedencias: { declarada: 'declared', deducida: 'deduced' }, procedencia: 'Origin', inversa: 'Inverse', deA: 'From → to', relacionGrafo: 'Relation',
      entidadesGrafo: 'The entities in the example, by type', relacionesGrafo: 'The relations, with their inverse',
      sinUsar: 'The reader also recognises {g.sinUsar} relation types this example never gets to use (in brackets, the inverse it computes): {lista}.', lineas: 'lines', sitioFila: 'This is the row for this piece in the example file. Click a column to see what it requires.', sitioLinea: 'This is the line the link cites, highlighted in the example file. The fields on the left are those of the whole piece.', sitioLineas: 'These are the lines the link cites, highlighted in the example file. The fields on the left are those of the whole piece.', sitioBloque: 'This is the block for this piece in the example file. Click a field to see it inside the block.', sitioOtro: 'This is the file you chose. The keys on the left are those of this piece; click one to see what it requires.', sitioCarpeta: 'This is the folder you chose. The keys on the left are those of this piece\'s file; click one to see what it requires.', sitioInicio: 'This is how the file stands when setup finishes. The keys on the left are those of this piece; click one to see what it requires.',
      relTexto: {
        capability: 'The requirement belongs to a capability: its folder and its header both say so.',
        uses_terms: 'The requirement uses a glossary term.',
        derives_from: 'The requirement comes from an intention.',
        decided_by: 'A technical decision shapes the requirement.',
        implemented_by: 'A code file fulfils the requirement.',
        casos_de: 'The cases file belongs to a requirement (key `requirement`).',
        caso_de: 'Each case row belongs to the requirement of its file.',
        intention: 'The change serves an intention (its proposal says so).',
        anade: 'The change adds a requirement (its deltas file says so).',
        modifica: 'The change modifies a requirement.', elimina: 'The change removes a requirement.', renombra: 'The change renames a requirement.',
        tarea_requisito: 'A task in the change fulfils a requirement.',
        resultado: 'The change’s closing records the result of a case.',
        cita: 'The test names the case in its text.',
        protege_caso: 'The protected entry keeps the approved value of a case.',
        protege_requisito: 'The protected entry says which requirement the case belongs to.',
        protege_con: 'The protected entry says which test checks it.',
        watched_values: 'The requirement watches a specific value in a code file.',
        replaced_by: 'A withdrawn piece says which one replaces it.'
      },
      familiasPregunta: { todos: 'All · completeness', ninguno: 'None · absence', vigente: 'Current · replacements', impacto: 'Impact · what a change touches' },
      seRecorre: 'How it is worked out',
      evolucionAria: 'Agreement between the two checkers for each model version, in the Spanish-language and the English-language project',
      nCasos: '{n} cases', basesNombre: { es: 'Spanish', en: 'English' }, version: 'Version', casosConformidad: 'Conformance cases', roturas: 'Randomly broken projects',
      evolucionPie: 'Exact agreement (level, identifier, path, line and code) between the two checkers on randomly broken projects neither had seen. Where the cross-checks were kept, the figure is computed from them; version 2.7.1 only left its summary.',
      visorDato: 'The reader recognises {g.lectorEntidades} entity types and {g.lectorRelaciones} written or deduced relation types, and computes the inverse of {g.lectorInversas} of them. The example on this page uses {g.tipos} entity types and {g.tiposRel} relation types.',
      verArranque: 'See the starter prompt', webDato: 'Model version {v}, generated on {f}.',
      usuarios: [
        { id: 'agente', titulo: 'The agent that builds the project', texto: 'During setup it copies the model into `docs/model/`, along with the description of the checker and the conformance cases. With those it writes its own `check-model` in whatever language it has to hand, and accepts it when it passes every case. From then on it runs it each time it touches a model folder, and the hooks launch it on its behalf.' },
        { id: 'visor', titulo: 'The viewer', texto: 'It draws the project with the reference reader, the same one that produces the graph on this page, so it does not have to interpret each project in its own way. It also marks the watched values: the specific numbers a requirement promises, such as a cap or a price, so they can be compared with its cases, its protected tests and its code.' },
        { id: 'plantillas', titulo: 'The templates', texto: 'The templates for requirement, cases, decision, delta, closing and glossary are not written by hand: they are generated from the model, with the full header in order and the sections in the project’s language. When the model changes they are generated again, and a test checks that they match the files in the example project.' },
        { id: 'arranque', titulo: 'The starter prompt', texto: 'It is the first prompt you give the agent, and with it the agent creates a project that conforms to the model: the {siempre} paths that must always exist, those of the tool you use and nothing the checker would reject. It has a page of its own, with each part of the prompt explained and how it relates to the rest of the catalogue.' },
        { id: 'web', titulo: 'This page', texto: 'It is generated from the model itself and from the example projects whenever they change. No folder, field, relation, case or graph answer is written by hand, so what you read here is what the checker requires.' }
      ],
      proximaGrupos: { decidido: 'Decided for 2.8.0', pendiente: 'Still to be fixed', propuesto: 'Proposed, not yet decided' },
    },
    preguntas: {
      todos: { rutas: ['From the term `{termino}`, through `usado_por` (the inverse of `uses_terms`), to the requirements that declare it.'], pregunta: 'Which requirements use the term `{termino}`', cabeza: 'Requirements that use {termino}: {n}' },
      ninguno: { rutas: ['From all decisions: first a filter on `status: ratified`, then a text search for “round” in each file. This query follows no relation.',
        'From each `ratified` term: whether no requirement reaches it through `uses_terms`.', 'From each `ratified` decision: whether no requirement reaches it through `decided_by`.',
        'From each current requirement: whether any of its `uses_terms` or `decided_by` is `deprecated`.'], pregunta: 'Is there any current decision about rounding?', patron: '\\bround', vigentes: 'Ratified decisions searched: {n}', noHay: 'None of the ratified decisions contains “round”.', siHay: 'They contain “round”: {lista}', limite: 'This is a text search, not a relation: a decision saying “keep two decimal places” would slip through.', otras: 'Separately, what nobody uses or what rests on something withdrawn',
        huerfanos: 'Ratified terms no requirement uses: {n}{lista}', sinCita: 'Ratified decisions no requirement cites: {n}{lista}', apoyados: 'Current requirements resting on something withdrawn: {n}{lista}' },
      vigente: { rutas: ['From `{id}`, through `replaced_by`, from replacement to replacement until one has none.', 'From the requirements: which ones reach `{id}` through `decided_by`.'], pregunta: 'What replaces `{id}`, and who still points to it', cadena: 'Chain of replacements: {cadena}', vale: 'Current: {id}', ninguna: 'Current: none', apuntan: 'Requirements that point to {id}: {n}' },
      impacto: { rutas: ['From `{fichero}`, through `implementa`, to its requirements.', 'From each requirement, through `tiene_caso`, to its cases.', 'From each case, through `citado_por`, to the tests that name it.',
        'From each case, through `protegido_por`, to its protected entries.', 'From each requirement, through `watched_values`, to the values it watches in `{fichero}`.'], pregunta: 'If I change `{fichero}`, which requirements, cases and tests does it touch', cabeza: 'Requirements to review if {fichero} changes: {n}', caso: 'Case {caso}, checked in {pruebas}', casoSinPrueba: 'Case {caso}, with no test naming it', protegido: '; protected in {donde}', vigilados: 'Watched values in that file: {lista}', sinVigilados: 'No watched values in that file (`watched_values: []`).' }
    },
    tipos: { texto: 'text', persona: 'person', fecha: 'date', entero: 'integer', commit: 'commit', ruta: 'path', huella: 'fingerprint', id: 'identifier', lista: 'list', enum: 'one of', vacio: 'empty', mapa: 'map' },
    codificaciones: { ficha: 'record', tabla: 'table', listaYaml: 'YAML list', listaDeTareas: 'task list', json: 'JSON', documento: 'document', fichero: 'any file', bloques: 'blocks and blank lines' },
    entidades: {
      proposito: { nombre: 'Purpose', resumen: 'Why the application exists, who it is for and what its limits are. There is one per project.' },
      intencion: { nombre: 'Intention', resumen: 'A request from the person, in their exact words, with who made it and when it arrived.' },
      capacidad: { nombre: 'Capability', resumen: 'A folder in `specs/` that groups the requirements on one topic.' },
      requisito: { nombre: 'Requirement', resumen: 'A rule with a single SHALL, with a version, an owner and links to what it comes from and what fulfils it.' },
      casos: { nombre: 'Cases', resumen: 'The examples for a requirement, one per row: input and expected result.' },
      glosario: { nombre: 'Glossary', resumen: 'The business words: one term per row and one table per context.' },
      decision: { nombre: 'Decision (ADR)', resumen: 'A technical decision: context, options, what was decided and how it is checked.' },
      cambio: { nombre: 'Change', resumen: 'The folder where a modification is prepared, with its five files.' },
      propuesta: { nombre: 'Change proposal', resumen: 'Why something changes, its scope and which intentions it serves.' },
      deltas: { nombre: 'Deltas', resumen: 'The requirements the change adds, modifies, removes or renames.' },
      plan: { nombre: 'Plan', resumen: 'How the change will be made. A free document with its title.' },
      tareas: { nombre: 'Tasks', resumen: 'One line with a tick box per task and, at the end, the requirements it fulfils.' },
      cierre: { nombre: 'Closing', resumen: 'The evidence from the tests, with the result for each case, and what is still open.' },
      ejecucion: { nombre: 'Execution', resumen: 'The execution evidence written by the test program, with the plan, the integrated tree and every run; a change cannot be integrated without it.' },
      prueba: { nombre: 'Test', resumen: 'A file in `tests/` that names in its text the cases it checks.' },
      pruebaProtegida: { nombre: 'Protected test', resumen: 'A test recorded in the inventory with its approved value: what already works cannot stop working without anyone noticing.' },
      contrato: { nombre: 'Contract', resumen: 'The application’s interfaces, each in the standard format for its kind.' },
      relevo: { nombre: 'Handover', resumen: 'What is approved, what is pending and where we left off, so another session can carry on.' },
      bitacora: { nombre: 'Logbook', resumen: 'One entry per session: what was asked, what we decided and what we assumed.' },
      revision: { nombre: 'Review', resumen: 'What a reviewing agent found in a piece: scope, findings, term pairs and questions, on a fixed commit.' },
      observacion: { nombre: 'Observation', resumen: 'The behaviour the code already has before it is specified, with the evidence of each row.' },
      correspondencias: { nombre: 'Correspondences', resumen: 'Term pairs compared without going through a review.' },
      resumenDeCambios: { nombre: 'Change summary', resumen: 'What an agent says in the conversation about the working copy, checkable against Git.' },
      contratoDePieza: { nombre: 'Piece contract', resumen: 'Which finding types a piece emits, in what order, what it must not touch and how it covers its source.' },
      conocimientoAgentico: { nombre: 'conocimiento-agentico.json', resumen: 'The language, the model version, the identifier counter and the catalogue pieces installed.' },
      notaDeCarpeta: { nombre: 'Folder note', resumen: 'The file that opens each model folder and says in one line what it holds.' },
      codigo: { nombre: 'Application code', resumen: 'What the model leaves free: `src/` and whatever you need.' }
    },
    secciones: [
      {
        id: 'para-que', titulo: 'What the model is for', corte: 1, muestra: ['dosAgentes', 'cifras'],
        muestraExtra: [
          { h: 'Where to start, depending on how you work' },
          { lista: [
            '**If you hand the work to an agent**, read the walk from intention to test, the section on who approves and the one on the graph. The agent follows the model; you decide what gets ratified, check with one command that everything is in its place and ask the project what each change touches.',
            '**If you build with an agent without reviewing every line**, look at what setup leaves behind and how the project is checked. This will help you spot what’s missing and ask the agent to fix it.',
            '**If you are new to programming**, read the glossary section and open the piece explorer: the glossary shows you how to name things the same way as the rest of the project, and the explorer shows every real file in the example, field by field, with its type, when it may be empty and which rules it follows.'
          ] },
        ],
        texto: [
          'Ask two agents for the same temperature converter and both will build it, but each will store the requirements, decisions and tests in its own way. One will open every requirement with a header (a few lines of data between two `---` at the top of the file) and put `estado: ratificado` and `decide: Ann` in it; the other will prefer a JSON object with `aprobadoPor`. Neither is wrong, because nobody told them which keys to use or where to put them. The trouble comes later, when a person, another agent or a program tries to read the project and cannot find what it is looking for.',
          'The project model closes that gap. It specifies which pieces exist (requirements, cases, decisions, changes, tests and others: {entidades} in all), where each one is stored, what data it carries, with which key and in which order, how it relates to the others and who can change its state. With that, two projects built by different agents read the same way, and the tools that review them do not have to guess.',
          'Everything is in one file, `modelo.json`, which every project keeps a copy of (as `docs/model/model.json` in an English-language project) and which people and programs both read. One of those programs is the checker, `check-model`, which goes through the project and reports any piece that is not where it should be or is missing some data. To know whether a checker does its job properly there are conformance cases: copies of the example project, nearly all with a defect added on purpose, each with the exact list of what the checker must report.',
          'This page explains it with a very small project, a Celsius-to-Fahrenheit converter, so that your attention goes to the method rather than the application. If we enter 0 °C, we expect 32 °F, and that is all you need to follow the whole example.',
          { nota: { titulo: 'What the model does not fix', texto: ['{contenido}', 'Nor does it fix the language or the structure of the application’s code. The only condition is that tests name the case they check.'] } }
        ],
      },
      {
        id: 'arranque', titulo: 'What you get when a project is set up',
        texto: [
          'Setup is the first conversation with the agent. You give it the catalogue’s [starter prompt](../arranque/) and a description of your application, and it prepares the project. When it finishes there is not yet a single line of the application, but the scaffolding is in place: the purpose, the first intention in your own words (`INT-0001`), the glossary, the note that opens each folder, the templates, a copy of the model and the commands to check and approve. That is {siempre} paths that always exist, plus those of the tool you use.',
          'The tree starts as it is when setup finishes: `specs/`, `cases/` and `tests/teeth/` hold only their note, and there is no code yet. The “With the first change” button shows the same project after its first change has been integrated, with requirement `FR-001`, its cases, its test and the archived change folder. The technical decision is not new: the agent already proposed it at setup, and what changes is its status, which goes from proposed to ratified. Files with the name of their piece beside them open in the piece explorer when you select them.',
          { h: 'Closed folders and open folders' },
          'A closed folder only holds the model’s files and its note. If the agent leaves some loose notes in `specs/`, the checker flags them, because any other file there confuses whoever is looking for requirements. All other folders are open and take whatever you need.',
          { bloque: 'cerradas' },
          { h: 'What depends on the tool' },
          'The agent’s instructions, its skills and its hook configuration live in different places depending on whether you work with Claude Code or Codex. The model fixes both variants, and the project must have at least one.',
          { bloque: 'herramientas' },
          { h: 'What only exists when needed' },
          { bloque: 'condiciones' },
          { h: 'The commands at the root' },
          { bloque: 'ordenes' },
          { h: 'How things stand when setup finishes' },
          { bloque: 'alTerminar' },
          { consejo: 'When the agent says setup is finished, run the check command before asking for anything else. If it exits with 0, the project has the shape the programs that read it expect, and you can start asking for features.' },
          { nota: { titulo: 'Names follow the project’s language', texto: ['A project is written in a single language, the one declared in `conocimiento-agentico.json`. File names, section titles and table columns depend on it: the glossary is `docs/glossary.md` or `docs/glosario.md`, and a change’s closing is `closing.md` or `cierre.md`. Header keys and status values are the same in both languages (`status: ratified`), because those are what programs read.', '{idiomas.regla}'], bloque: 'idiomas' } },
          { nota: { titulo: 'If you come from Kiro, OpenSpec or Spec Kit', texto: ['Some of those tools store the pieces under other names, such as `requirements.md` or `design.md`. For the checker, an alias is one of those known names that corresponds to a model path. The list is closed: in a new project every alias is an error, and with the `--tolerante` option the checker reads it as its model path and warns about it. It is meant for reading an older project while you move it to the model, not for accepting a fresh setup. In an English-language project `tasks.md` is the model’s own name, so it is only an alias in a Spanish-language one.', 'The same goes for the keys agents invent when they have no model, such as `estado` or `decide`: the tolerant checker recognises them and tells you which key is the right one.'], bloque: 'alias' } }
        ],
        muestra: ['arbol'], restoAncho: true
      },
      {
        id: 'recorrido', titulo: 'From intention to test',
        texto: [
          'Let’s follow the request from Ann Parker, who wants to convert degrees Celsius to Fahrenheit, through to the test that checks the result. Each step is a real file in the project, with the exact line, and above each one is the piece of data that links it to another piece. It is not always the previous step: the requirement, for instance, points to the intention, not to the proposal.',
          'Three pieces are easy to mix up at first. Requirement `FR-001` states the general rule: when the person gives a temperature in degrees Celsius, the system SHALL return it in Fahrenheit. The cases make it concrete with examples that have an input and an expected result, and `FR-001-C01` says that 0 °C must give 32 °F. The test is code that runs: it calls the function with 0, compares what comes back with 32 and fails if they differ.',
          'The purpose says why the application exists. The intention keeps Ann’s request as it arrived, who made it (`requested_by`), when it arrived (`received_at`) and the `ticket`, if there is one. The change proposal cites that intention in `intention` and sets out the scope. The requirement lives in `specs/conversion/`, because it belongs to the `conversion` capability, and its header says which intention it comes from (`derives_from`), which technical decision shapes it (`decided_by`) and which code file fulfils it (`implemented_by`). The cases file names its requirement in `requirement`, the test names the case in its description, and the protected tests inventory keeps the approved value. Finally, the change’s closing records the result for each case and the commit (the version saved in Git) at which it was checked.',
          'Notice what is missing: the requirement’s header does not list its cases or its tests. Cases are found by file name (`cases/FR-001.md` belongs to `FR-001`) and tests because they name the case. That way the agent never has to keep the same fact in two places, and cannot forget to update one of them.',
          { bloque: 'fragmentos' },
          'To find the code affected by a requirement, look at `implemented_by` in its header; to find out why it was built that way, follow `decided_by` to the decision, whose “How it is checked” section says which test guards it.',
          { consejo: 'When you review an agent’s work, start with the change’s closing. The “Results by case” table tells you which case was checked by which test and at which commit, and the “What no test checks” section tells you where to look more carefully.' }
        ],
        muestra: ['recorrido']
      },
      {
        id: 'ontologia', titulo: 'How the project recognises each thing',
        texto: [
          'So far we have handled the pieces. For a person, an agent and a program to talk about them without mixing them up, they also need a shared vocabulary: what each thing is, what it is called and how it differs from something similar. That is called an ontology, and in the model it comes down to four rules that are checked.',
          { h: 'Identity is not the title' },
          'Requirement `FR-001` is titled “Convert Celsius to Fahrenheit”. If someone changes the title tomorrow, it is still `FR-001`, and everything that cites it (its cases, its tests, the tasks of a change) still points to the right place. The same goes for decisions and terms.',
          'Numbers are not made up by looking at folders. `conocimiento-agentico.json` stores in `ultimos` the highest number issued in each sequence, and the command `check-model siguiente FR` answers with the next one. If a record is deleted, its number is never used again, and a retired case leaves a gap in the numbering rather than lending its number to another.',
          { bloque: 'secuencias' },
          { bloque: 'cuenta' },
          { consejo: 'Always ask for the number with the command, and raise the counter in the same commit that creates the record. If two branches work out the number by looking at the folders, both will end up using the same one.' },
          { h: 'One term, one meaning' },
          'Every business word has a row in the glossary, with an identifier (`degreeCelsius`) that is unique across the whole glossary, also against the other terms’ synonyms. That way a word cannot end up meaning two things. The next section explains the glossary column by column, along with what the checker checks.',
          'Names without a number follow a rule of their own. A capability (`conversion`), a change (`conversion-basica`) or a glossary context (`general`) is written in lower case, with hyphens and within a fixed length, and some words are reserved because they are already model folders.',
          { bloque: 'nombres' },
          { h: 'Written relations and computed relations' },
          'Each link is written in one place only: in the piece that knows about it when it is born. Each requirement identifies the intention it came from, and the intention does not repeat which requirements arose from it; to find them we can look them up in the requirement records, which is what the program reading the project does. In the table, solid arrows are written links and dashed ones are computed. Further down, in the graph section, you can walk through the same project piece by piece, with its written relations and the ones the reader computes.',
          { bloque: 'relaciones' },
          { h: 'States with a signature' },
          'Requirements, cases, decisions, terms, change proposals, the purpose and intentions are the pieces someone has to approve, and they share a single state machine: `proposed`, `ratified` and, where they can be retired, `deprecated`. Moving to `ratified` takes a three-field signature (who, when and the commit holding what was approved), and only the person adds it. The section on who approves explains it in detail below.'
        ],
        muestra: []
      },
      {
        id: 'glosario', titulo: 'The project’s words: the glossary',
        texto: [
          'A project talks about its business with a few words that turn up everywhere: in the person’s request, in requirements, in cases, in tests and in names in the code. The converter has only one, degree Celsius, and it is still worth pinning down. If one agent writes `celsius` in a function, another writes `tempC` in the next one and a third talks about degrees centigrade in a requirement, whoever opens the project six months later will not know whether those are three things or one.',
          'The glossary solves this the way a small thesaurus does. Each row is a concept and gives its preferred term, its identifier, its name in the code, the synonyms accepted when reading and the words that must not be used. It also carries the term’s status and its owner, and the whole glossary is signed like any other approved piece. The identifier is what requirements cite in `uses_terms`: if people later prefer to say “degree centigrade”, the word in the “Term” column changes and `degreeCelsius` stays the same, so no link breaks.',
          { bloque: 'glosarioFila' },
          { h: 'Why it stops two agents calling the same thing by different names' },
          'An agent does not remember what another session chose: it works out names from whatever it has in front of it. If the glossary is in the project and its two fixed paragraphs tell the agent what to do, the outcome changes. When a request contains a synonym, a word from “Avoid” or an undefined term, the agent does not pick one on its own: it points it out and asks. And because the identifier is unique across the whole glossary, also against the other terms’ synonyms, a word cannot mean two things at once.',
          { bloque: 'glosario' },
          'Each `##` section of the glossary is a context, with its own table. A small project has just one, `general`, which is the one setup leaves. When a term or a decision comes from outside the project, it is cited with its context name in front, as in `{cita.ejemplo}`. {cita.regla}',
          { h: 'What the checker checks' },
          'The checker does not judge whether a definition is good; the person who signs decides that. What it watches is the form, and with it that the glossary can be read without guessing: that the two fixed paragraphs are there word for word, that the table has exactly the model’s columns in their order, that no required cell is empty, that every identifier matches its pattern, that no identifier or synonym is repeated and that every term a requirement cites exists. Below are the codes it can give and the conformance cases that break the glossary on purpose to test it.',
          { bloque: 'glosarioComprueba' },
          { h: 'What comes next: using the glossary at the moment of naming' },
          'Today the glossary is consulted mainly when writing requirements. The proposals below aim to have it used when writing code as well, which is where a badly chosen name shows most. None of them is in force yet: they are the next step being prepared.',
          { lista: [
            '**Check before naming.** A skill, [[skill:nombrar]] (naming), would have the agent look in the glossary before naming a function, a table, a field, an event or a file that refers to the business. If the name exists, it uses it; if it is a synonym, it writes the preferred term; if it is an “Avoid” word or a withdrawn name, it warns and suggests the right one; and if it does not exist, it proposes a new row with status `proposed` instead of quietly inventing one.',
            '**A naming gate.** A cheap command, with no language models, that looks for “Avoid” words and withdrawn names in records and code. It would start as a warning and become an error when the team decides.',
            '**Two more columns, “Class” and “Broader”.** The first would say what kind of thing each term is (an entity, a value, a state, an event…) and the second, which more general term it is a particular case of. With them the agent could warn when the general word is used where the specific one was meant.',
            '**The organisation’s vocabulary.** When several teams share words, a common vocabulary (`vocabulario-sdd/1`) would let each project cite its terms as `context:id` without copying the definition. It is under review and its adoption has not been decided.'
          ] },
          { consejo: 'When you ask for a feature, use the glossary’s words rather than their synonyms. If the agent answers with a word that is not there, ask it to propose the row before going on: it is easier to discuss a name in a table than to change it later in ten files.' }
        ],
        muestra: ['glosarioFichero']
      },
      {
        id: 'grafo', titulo: 'The project as a graph you can query', ancho: true,
        texto: [
          'So far we have looked at files, but what really matters is how they relate. The reference reader, the same program the viewer and the auditor use, goes through the project and returns it as a graph: each piece is a node and each link an edge, with its type and the file and line where it is written. In the example converter it finds {g.entidades} entities and {g.relaciones} relations, inverses included, and everything you see in this section comes straight from that reading.',
          'Each relation has an origin. Declared relations are written in a piece, like the links highlighted in the header of `FR-001`. Deduced relations are computed by the reader, and there are two kinds. Some come from the shape of the project, like `cita`, which appears when a test names a case in its text. The others are inverses: since the `derives_from` list of `FR-001` contains `INT-0001`, the reader adds `origen_de` from the intention to the requirement. That is why nobody has to write in the intention which requirements came from it, and that fact cannot go out of date. The example has {g.declaradas} declared and {g.deducidas} deduced: {g.propias} come from the shape of the project and {g.inversas} are inverses.',
          { bloque: 'relacionesCabecera' },
          { h: 'One piece and its neighbours' },
          'Below, the requirement sits in the middle. On one side are the pieces that point to it and on the other, the ones it points to, each relation put in plain English with its technical key underneath. Select any neighbour, or pick another piece from the list, and it moves to the middle.',
          'The list above has the {g.dibujadas} entities with at least one link plus the code file, which is not a piece of the model but is where `implemented_by` points. Below it are the other {g.omitidas}, which have no links of their own: the files of a change leave their links to the change, the glossary leaves them to its terms, and some pieces, such as the purpose or the logbook, have no relations in the model. At the end of the view is a table of the {g.filas} relations that are written or deduced from the shape of the project, one per row: the {g.declaradas} declared ones and the {g.propias} deduced ones. The reader computes the inverse of {g.inversas} of them, and the other {g.sinInversa} have none; rows and inverses add up to the {g.relaciones} relations in the graph.'
        ],
        bloques: ['grafo'],
        despues: [
          { h: 'Which entities and relations come out' },
          'The reader treats as an entity everything the model identifies: each piece file and, inside some files, each row with an identity of its own, such as a case in the cases table, a glossary term or an entry in the protected tests inventory. Relations written in a record’s header keep their key (`derives_from`, `decided_by`, `implemented_by`, `uses_terms`, `capability`); those read from a table, an inventory or the text, and those the reader computes, have Spanish names. Every written relation that makes sense to walk backwards has its inverse: `implemented_by` gives `implementa`, and `watched_values` gives `vigilado_por`.',
          { bloque: 'grafoVocabulario' },
          { h: 'Questions a text search answers badly' },
          'A typed graph lets you ask things that come out wrong or half-answered when you search the files for words. We group them into families, and each one has below its real answer about the converter, computed with the reader when this page was generated. The answers are short because the example is small; in a project with a hundred requirements the queries are the same.',
          { lista: [
            '**All.** Which requirements use a term. Searching the text for “Celsius” also finds titles, the glossary and comments; following `uses_terms` gives exactly the requirements that declare it.',
            '**None.** Whether there is any current decision on a topic, or anything ratified that nobody uses. The graph answers the second part: it knows which terms and decisions are ratified and who cites them. The first part it answers only halfway. The graph gives the current decisions, but no key says what each one is about, so the answer filters the ratified ones and then searches their text for “round”. A decision that said “keep two decimal places” would slip through.',
            '**Current.** What replaces a decision and who still points to the old one. The chain is followed through `replaced_by`, even if the new decision has a different title.',
            '**Impact.** Which requirements, cases and tests need reviewing if a file changes. You go from the code to the requirement through `implementa`, from the requirement to its cases through `tiene_caso` and from each case to its test through `citado_por`.'
          ] },
          { bloque: 'preguntas' },
          { consejo: 'Before asking an agent to change a code file, ask it for the list of requirements and cases that depend on it, following `implemented_by` and each requirement’s cases. If the list comes out empty for a file that really does something, look into it: some record may be missing its `implemented_by`, though it may also be a helper file that no requirement needs to name.' }
        ]
      },
      {
        id: 'piezas', titulo: 'What each piece holds and where it is kept', ancho: true,
        texto: [
          'Here are the model’s {entidades} pieces with the real file from the example project. Choose one from the list or from the contents on the left and the four views change together: the record with its fields, the folder where it lives, its relations with the others and the states it goes through. Select a field in the record to see its line in the file, or a file in the tree to jump to its piece; if you move from piece to piece through their relations, the button at the top takes you back to the previous one.',
          'Compare three different forms. A requirement is a record: a header with fixed keys, a title and a paragraph with the rule. Cases are a record with a table, because they are many examples with the same columns. Tasks are a list of lines with tick boxes, because they are ticked off one by one. Each form follows from how the piece is used and how a program reads it.',
          'When reading a header, tell three situations apart. An empty list is written `[]`: in the example requirement, `watched_values: []` says it watches no particular value. An empty key is written with nothing after the colon, as in `test_exemption:`, and is only allowed in fields that accept it, which carry the ∅ mark in the record. A missing key is something else, and it is an error (`ficha/clave-falta`): every header key is always written, in the model’s order, even when it has no value.'
        ],
        bloques: ['explorador', 'formas']
      },
      {
        id: 'aprobacion', titulo: 'Who approves, and how approved things change',
        texto: [
          'The agent proposes and the person ratifies. The pieces that need approval (those with the state machine from the previous section) start as `proposed` when the agent writes them; the plan, the tasks, the tests or the logbook have no such state. Only the person, with the `approve` command, moves a piece to `ratified`, and that command writes the signature: `ratified_by` (who), `ratified_at` (when) and `ratified_commit` (the commit holding the approved content). Each record’s owner (`owner`) is always a person, and the person type does not accept names such as claude, codex or agent.',
          'With the signature, anyone can later check that what was approved has not changed: `check` compares the file at that commit with the current one. It leaves out the fields that may be touched without approving again, which are `status`, the `ratified_*` fields, the `deprecated_*` fields, `replaced_by`, `deprecation_reason` and `implemented_by`. Any other difference, even a typo, is a new version of the requirement and is approved again. Decisions have no version: a ratified decision is not modified, it is replaced by another.',
          'This is how the header of `FR-001` looks after Ann Parker approved it: `status: ratified`, version 1, her as owner and the three signature fields with the commit holding the approved text.',
          { bloque: 'firmaFR' },
          { bloque: 'firmas' },
          { h: 'Changing something already approved' },
          'Suppose Ann wants to see results with two decimal places. Requirement `FR-001` is ratified, so the agent leaves it alone: it opens a change folder, say `changes/two-decimals/`, with a proposal that cites the intention, a plan, some tasks and a `deltas.md`. A delta describes what the change does to a requirement (adds, modifies, removes or renames it), and here `FR-001` appears under “Modified” with its new and previous versions. While the change is open, the record in `specs/` stays ratified at version 1, and that is the one that counts. When the tests pass, the closing records the evidence, the change is archived and Ann ratifies the new version.',
          { bloque: 'cambio' },
          'A delta’s status is not written anywhere; it is deduced. While the change is open, the delta has the same status as the proposal, `proposed` or `ratified`; once the change is archived, it becomes `integrated` or `abandoned` depending on how it ended. The change, in turn, is open or archived depending on where its folder is. As none of this is written by hand, it cannot go out of date.',
          { bloque: 'deducidos' },
          { h: 'Retiring without deleting' },
          'What is ratified is neither deleted nor rolled back. A requirement or a decision that is no longer useful becomes `deprecated`, with who retired it, when, why and, if it had been ratified, what replaces it (`replaced_by`, or `none`). A “superseded” decision is exactly that: a `deprecated` decision with `replaced_by`.',
          { consejo: 'If a diff shows the agent writing `ratified` or filling in the `ratified_*` fields without going through `approve`, reject it. The signature only counts if the person adds it.' }
        ],
        muestra: ['estados']
      },
      {
        id: 'comprobacion', titulo: 'How the project is checked', ancho: true,
        texto: [
          '`check-model` (in a Spanish-language project, `comprobar-modelo`) reads the project and writes one line for each problem it finds: the level (`error` or `aviso`), the piece’s identifier, the path with the line, and a stable code that names the rule that was broken. It exits with 0 if there are no errors and with 1 if there are any; warnings do not change the exit code. The `check` command runs it before the tests, and the hooks launch it whenever a model folder is touched.',
          'Try it with the example, which is the Spanish-language project used by the conformance cases. In the correct project it writes nothing but the summary. In the version with a defect, the identifier of case `FR-001-C02` has been removed from its test’s description, on line 9 of `tests/dientes/FR-001.test.mjs`. The checker does not point at that line, because nothing on it is badly written; it points at the two places where the gap shows. The case, in `cases/FR-001.md`, is left with no test that names it, and its entry in the inventory, in `tests/dientes.yaml`, points to a test that no longer identifies it. The fix belongs in the test: as soon as it names the case again, both lines disappear.'
        ],
        bloques: ['demo'],
        despues: [
          { h: 'Protected tests work like a ratchet' },
          'A ratchet is a mechanism that lets you move forward and stops you slipping back, like the one in a ratchet spanner. Protected tests do that for functionality: each protected case is recorded in the inventory with the value that was approved (32 for 0 degrees), the requirement’s version and the test that checks it. You can add cases and new features, but if a test stops naming its case or the inventory value stops matching the case, the checker flags it. What already worked is not lost along the way without anyone noticing.',
          { bloque: 'dientes' },
          { h: 'What the checker does not know' },
          'A correct structure does not guarantee a correct formula. `check-model` looks at form and at whether the pieces agree with each other; it does not run the tests or read the Git history. To know whether the converter converts correctly you have to run the tests, and to know whether someone changed something approved without going through a change there is `check`, which does compare against the commits.',
          { bloque: 'codigos' }
        ]
      },
      {
        id: 'conformidad', titulo: 'How we know the checker works', ancho: true,
        texto: [
          'The catalogue does not hand out the checker program. It includes instructions for building it (the model, the templates and a description of how it must behave) and {variantes} conformance cases for verifying it. The agent writes its own `check-model` in whatever language it has to hand and accepts it when, for every case, it finds the same problems in the same order and exits with the expected code. For each line, the level, the identifier, the path with its line and the code are compared; the message may use other words, and the final summary line is not compared. It must also exit with 0 on its own project.',
          'Each case starts from the example project, nearly always with a small change, and states what the checker must write. That way two checkers written by different agents give the same lines, and the viewer and the auditor, which use a reader that passes the same cases, see the project just as the agent that wrote it does.',
          { bloque: 'descarga' },
          { h: 'Two checkers written blind, agreeing more each time' },
          'To find out whether the model and its description are enough for two agents to do the same thing, two different agents, Codex and Claude, were each asked to write their own checker without seeing the other’s. Then hundreds of copies of the example project were broken at random (a line deleted, another duplicated, a value changed) and run through both. If they give exactly the same output, with the same level, identifier, path, line and code, both have read the description the same way on that project. Agreeing does not prove they are right, because they could share a mistake; that is why each conformance case also carries its expected result, decided and written down separately. Each difference pointed to a gap in the description: what was right was decided, written down and turned into a new case.',
          { bloque: 'evolucion' },
          'With version {e.primeraversion} they agreed on {e.primera} % of the broken Spanish-language projects and {e.primeraen} % of the English-language ones. With {e.ultimaversion} they agree on {e.ultima} % and {e.ultimaen} %, over {e.roturas} broken projects generated from seeds that were never used to write a case, so the measure is not rigged in their favour. Conformance now comes to {c.total} checks: {c.variantes} cases on the example project, {c.siguiente} queries to the `siguiente` command and {c.invalidas} with a type that does not exist, which it must reject. Of the {c.variantes} cases, {c.errores} break something and expect at least one error, {c.avisos} must only produce warnings and {c.limpias} have nothing to report: they are the example projects as they are and valid variants the checker must accept without complaint. Both checkers and the reference reader pass them all.',
          { consejo: 'If you inherit a project from before the model, run the checker with `--tolerante` first. You will get a warning for each alias it uses; fix them one by one and drop the option once none are left.' },
          { h: 'The {variantes} cases, one by one' }
        ],
        bloques: ['conformidad']
      },
      {
        id: 'quien-usa', titulo: 'Who uses the model', ancho: true,
        texto: [
          'A model is only useful if everyone who has to agree on the same project reads it. It has {u.usuarios} users, each for something different, and all of them start from the same `modelo.json` at the same version: the agent that builds, the viewer that shows it, the templates that get filled in, the starter prompt that creates the project, and this page.'
        ],
        bloques: ['usuarios']
      },
      {
        id: 'proxima', titulo: 'What comes in the next version', ancho: true,
        texto: [
          'This page shows version {version}. The next one, 2.8.0, already has its changes decided, and almost all of them revolve around the glossary and the vocabularies an organisation shares. Below is what has been decided, what is still to be fixed and, separately, what has been proposed but not yet decided.',
          { bloque: 'proxima' },
          { consejo: 'Do not bring into your projects anything that is not yet in force. Each project declares in `conocimiento-agentico.json` the model version it follows, which must match its copy in `docs/model/`, and the checker judges it against that copy.' }
        ]
      }
    ]
  }
};
