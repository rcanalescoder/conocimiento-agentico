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
      inventario: '# Todavía no hay ninguna prueba protegida.\n',
      comprobacion: 'Una prueba protegida del primer requisito que use esta decisión; se nombra cuando se escriba.',
      porDonde: 'El arranque ha terminado. Falta que la persona ratifique lo propuesto; después se pide la primera funcionalidad.'
    },
    ui: {
      completo: 'En el ejemplo completo', ampliaciones: 'El borde discontinuo identifica las piezas opcionales del ejemplo completo.',
      siempreOrdenes: 'Si el proyecto usa órdenes en la raíz', sinRemoto: 'Solo sin remoto', carpetasEspeciales: 'Carpetas que conservan su nombre en la raíz',
      responsables: 'Quién lo escribe', autores: { agent: 'el agente', person: 'una persona' }, relacionados: 'Piezas relacionadas', verEnsayo: 'Ver el ensayo del ejemplo completo',
      pagina: 'El modelo del proyecto · Catálogo de activos agénticos · hardMent',
      titulo: 'El modelo del proyecto', salto: 'Saltar al contenido', barra: 'Catálogo de activos agénticos', planoAria: 'Plano del modelo',
      explorar: 'Explorar', fichas: 'Fichas', arranque: 'Petición de inicio', pestana: 'Modelo del proyecto', visor: 'Visor', glosario: 'Glosario', guia: 'Guía explicada',
      entradilla: 'Qué piezas tiene un proyecto, dónde vive cada una, qué datos lleva, cómo se enlazan y quién puede cambiarlas. Con un proyecto real y pequeño: un conversor de Celsius a Fahrenheit.',
      modelo: 'Modelo', propuesta: '3.0 · en obras', fecha: 'Fecha',
      aviso: 'El 3.0 está en obras: se puede usar y descargar, pero la revisión independiente todavía no lo da por conforme y algún nombre puede cambiar.',
      enObras: '3.0 · en obras', verEstado: 'Ver qué falta para darlo por conforme',
      verMigracion: 'Ver la petición para migrar de 2.10 a 3.0',
      migrar: 'Para migrar un proyecto de la versión 2.10.0 o 2.10.1, usa `node tools/migrate.mjs <origen-2.10> <salida> <informe.json>`. Elige una salida vacía y un informe nuevo fuera de ella. Comprueba la copia con `node tools/check-names.mjs <salida> --lang es` y revisa qué documentos debes volver a ratificar.',
      idioma: 'Idioma', indice: 'En esta página', menu: 'Índice', piezas: 'Piezas del modelo', buscar: 'Busca una pieza', sinResultados: 'Ninguna pieza se llama así.',
      familias: { acuerdo: 'Lo que se quiere', decision: 'Lo que se decide', cambio: 'Cómo se cambia', prueba: 'Cómo se comprueba', memoria: 'Lo que recuerda el proyecto', ontologia: 'Lo que se revisa y se observa', otras: 'Otras' },
      vistas: { ficha: 'Ficha', carpeta: 'Carpeta', relaciones: 'Relaciones', estados: 'Estados' },
      elegida: 'Pieza elegida',
      vive: 'Dónde vive', forma: 'Forma', identificador: 'Identificador', cabecera: 'Cabecera', claves: 'Claves', clavesPieza: 'Claves de cada pieza instalada',
      tituloFicha: 'Título', apartados: 'Apartados', columnas: 'Columnas', reglas: 'Reglas', calculadas: 'Se calcula, no se escribe', parrafos: 'Introducción de la plantilla', lineaTarea: 'Cada línea', entrada: 'Cada entrada', delta: 'Cada delta', alternativa: 'Alternativa', ficherosCambio: 'Ficheros', extensiones: 'Extensiones de prueba', cita: 'Cómo nombra el caso',
      tipo: 'Tipo', valores: 'Valores', valorFijo: 'Valor fijo', de: 'De', minimo: 'Mínimo', vacio: 'Puede quedar vacía', obligatoria: 'obligatoria', opcional: 'opcional', puedeVacio: 'puede quedar vacío', especial: 'También admite',
      ejemplo: 'En el proyecto de ejemplo', sinEjemplo: 'El proyecto de ejemplo no tiene esta pieza.', contenidoCarpeta: 'Contenido de la carpeta', linea: 'línea', pulsaCampo: 'Pulsa un campo para ver su línea en el fichero y sus reglas.', pulsaRegla: 'Pulsa un campo para consultar su regla.', momentoAria: 'Momento del proyecto de ejemplo', momentoExplorador: 'El ejemplo, tal como está:', noExisteAun: 'Al terminar el arranque todavía no hay ningún fichero de esta pieza: aparece con el primer cambio.', verConCambio: 'Verlo con el primer cambio', formaFichero: 'Cómo se escribe', sinCampos: 'Esta pieza no tiene campos propios; sus reglas están debajo.', otraPieza: 'Elegir otra pieza',
      escribe: 'Escribe', laCitan: 'La citan', seCalcula: 'Se calcula', escrita: 'escrita en un solo sitio', calculada: 'calculada, nunca escrita', sinRelaciones: 'No se enlaza con otras piezas.', fuente: 'En el modelo',
      cuantas: { uno: 'exactamente 1', unoOMas: '1 o más', ceroOMas: '0 o más', ceroOUno: '0 o 1', unaPorFila: 'una por fila', unoPorDelta: 'uno por delta', calculada: 'calculada' },
      donde: { cabecera: 'en la cabecera', inventario: 'en el inventario', tabla: 'en una tabla', carpeta: 'por su carpeta', texto: 'en el texto de la prueba', apartado: 'en el título del apartado', linea: 'al final de la línea', clave: 'en una clave del JSON' },
      quien: 'Quién', rellena: 'Rellena', noSePuede: 'No se puede', rechaza: 'Lo que el comprobador rechaza en un proyecto nuevo',
      alTerminarEstado: 'El agente deja propuesto todo lo que escribió (el propósito, la intención `INT-0001`, las decisiones técnicas y los términos del glosario), porque ratificar le corresponde a la persona. El comprobador no cuenta cuántas decisiones o términos hay: admite los que el agente haya propuesto. Lo que un proyecto recién arrancado no debe traer es ninguna ratificación que la persona no haya hecho.',
      alTerminarRechaza: ['Un nombre de la versión anterior, como la carpeta `casos/`. El migrador los traduce; un proyecto nuevo tiene que nacer con los nombres en inglés.', 'Una carpeta de cambio cuyo nombre lleve un punto o espacios, como `conversion.v2`.', 'Un fichero con la forma de una pieza del modelo (por ejemplo, una ficha de requisito) guardado fuera de la carpeta que le corresponde.', 'Una ficha con la cabecera escrita en JSON en lugar de las líneas `clave: valor` entre dos `---`.'], seDeduce: 'Se deduce', cuando: 'Cuándo', sinEstados: 'No tiene estados propios. Lo que contiene sigue los estados de las piezas que lo forman.', casilla: 'Cada tarea está pendiente o hecha.', resultado: 'El cierre no tiene estados: dice cómo terminó el cambio.', firmaGlosario: 'Los términos no llevan firma propia: firma el glosario entero.', nuevo: 'nueva',
      leyenda: { siempre: 'ruta de partida en este ejemplo', herramienta: 'según la herramienta', condicion: 'solo si hace falta', propuesta: 'propuesto por el agente al arrancar', trabajo: 'añadido al trabajar' },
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
      cifras: { entidades: 'piezas', claves: 'claves de cabecera', siempre: 'rutas de partida del ejemplo', codigos: 'códigos del comprobador', variantes: 'ejemplos de comprobación' },
      herramientas: { claude: 'Con Claude Code', codex: 'Con Codex' },
      paso: 'Paso', enlaceA: 'apunta a', enlaceCita: 'nombra el caso', enlacePor: 'con', enlaceDesde: 'la cita con',
      soloProyecto: { es: 'solo en un proyecto en castellano', en: 'solo en un proyecto en inglés' }, verPares: 'Las {n} rutas que cambian de nombre según el idioma', verAlias: 'Los {n} alias de rutas y los alias de estado',
      nombres: 'Nombres de cambios, capacidades y contextos', seAplica: 'Se aplica a', largo: 'Largo máximo', reservados: 'Reservados', citaFuera: 'Citas de decisiones', reglasCuenta: 'Cómo se lleva la cuenta',
      prohibidaDecision: 'ratified → proposed. Una decisión ratificada no se modifica: se sustituye por otra, y la retirada indica en `replaced-by` cuál la reemplaza.', volverA: 'Volver a', volverFicha: 'Volver a la ficha completa', recienArrancado: 'Recién arrancado', conPrimerCambio: 'Con el primer cambio', notaArrancado: 'Así queda al terminar el arranque, antes de pedir ninguna funcionalidad.', notaPrimerCambio: 'El mismo proyecto con su primer cambio integrado. Lo añadido al trabajar va marcado en frambuesa.', seDetecta: 'Dónde se nota', seCorrige: 'Dónde se arregla', salidaEsperada: 'Salida esperada', verClaves: 'Son algunas de las claves que inventan los agentes sin modelo. El comprobador 3.0 no los acepta como sinónimos.', aliasDeClaves: 'Claves de cabecera', aliasDeRutas: 'Rutas', descargar: 'Descargar los materiales', descargaDetalle: '{n} ficheros, {kb} KB. Dentro van el modelo 3.0 (`method/model.json`), los rótulos en los dos idiomas, las plantillas, los proyectos de ejemplo, el comprobador `check-names`, el migrador y la petición de migración.', huella: 'Huella SHA-256', descargarDescrito: 'Descargar la descripción completa del modelo', descritoDetalle: 'Para qué sirve cada pieza y cada campo, con su identificador y si es obligatorio. Un fichero Markdown de {kb} KB que genera el propio modelo.', descritoOtro: 'También en inglés:',
      relDesde: 'Desde', relEnlace: 'Enlace y destino', relDentro: 'dentro de', relDonde: 'Dónde se escribe o cómo se calcula', relCuantas: 'Cuántas',
      marcasFR: 'Marcadas, las líneas donde el requisito escribe sus enlaces: la capacidad, el término que usa, la intención de la que procede, la decisión que lo condiciona y el código que lo cumple.',
      marcasCasos: 'Marcadas, la clave que dice de qué requisito son los casos y las filas de la tabla, una por caso.',
      marcasFirma: 'La cabecera de `FR-001`. Marcados, el estado, la versión, la responsable y los cuatro campos que completó la herramienta al autorizar la ratificación la persona responsable.',
      marcasGlosario: 'El glosario del ejemplo. Marcadas, la firma del glosario entero y la fila de un término.',
      columna: 'Columna', enElEjemplo: 'En el ejemplo', paraQue: 'Para qué sirve', celdaVacia: 'vacía',
      papeles: [
        'El término preferido: la palabra que se escribe en requisitos, casos y conversaciones.',
        'El identificador estable. Es lo que cita un requisito en `uses-terms` y no cambia aunque cambie la palabra.',
        'Qué significa, en una frase que distinga el concepto de otros parecidos.',
        'Nombre exacto que utiliza el código, aunque coincida con el identificador. Escribe `-` si el término no aparece en el código.',
        'Otras palabras que se aceptan al leer y que remiten a este término.',
        'Palabras que no se deben usar para este concepto. El agente avisa si aparecen.',
        'El estado del término: `proposed` mientras se discute, `ratified` cuando se acepta y `deprecated` si se retira.',
        'La persona responsable del término.',
        'Términos más generales que incluyen a este. Si no hay ninguno, deja la celda vacía.',
        'Otros términos con los que tiene que ver.',
        'Cómo se obtiene a partir de otros términos, citados entre corchetes.',
        'La unidad en que se mide, si la tiene.'
      ],
      casosGlosario: '{n} copias del ejemplo con un requisito que cita un término que no existe',
      tiposGrafo: { decision: 'Decisión', 'decision-exception': 'Excepción', 'agent-knowledge': 'agent-knowledge.json', 'case-set': 'Fichero de casos', case: 'Caso', change: 'Cambio', closing: 'Cierre', deltas: 'Deltas', execution: 'Ejecución', observation: 'Observación', proposal: 'Propuesta', intention: 'Intención', delivery: 'Entrega', piece: 'Pieza', term: 'Término', 'code-file': 'Código', requirement: 'Requisito', capability: 'Capacidad', test: 'Prueba', 'protected-test-entry': 'Entrada protegida', glossary: 'Glosario', purpose: 'Propósito', plan: 'Plan', tasks: 'Tareas', logbook: 'Bitácora', handover: 'Relevo', finding: 'Hallazgo', pair: 'Pareja' },
      grafoAria: 'Grafo del proyecto de ejemplo: cada caja es una pieza y cada flecha, una relación', pulsaNodo: 'Pulsa una caja y pasará al centro de la vista de arriba, con sus vecinos.',
      deducidaPropia: 'deducida por el lector', salen: 'Esta pieza apunta a', llegan: 'Apuntan a esta pieza', ninguna: 'Ninguna.',
      relVarias: { result: 'anota {n} resultados de', 'protects-case': 'guarda {n} valores aprobados de' }, relVeces: '{n} relaciones',
      relTarjetas: '{r} relaciones en {t} tarjetas', irPieza: 'Ver {id} en el centro',
      todasT: 'Las {g.filas} relaciones escritas o deducidas, una por fila y en el sentido en que se escriben', todasPie: 'Cada fila es una relación leída en el sentido en que se escribe. Para ir al revés basta con leerla desde el otro extremo.',
      desdeCol: 'Desde', haciaCol: 'Hacia', relacionCol: 'Relación', dondeCol: 'Dónde está escrita',
      casosLinea: '{n} casos de conformidad', roturasLinea: '{n} proyectos rotos al azar', sinRoturas: 'sin recuento de proyectos', eligePieza: 'Elige una pieza del ejemplo', fueraDibujo: 'Las {g.omitidas} sin enlaces propios',
      motivos: { parte: 'Forma parte de {con}, y el lector le atribuye a esa pieza los enlaces que se escriben en este fichero.', contiene: 'Contiene {con}, que sí tiene relaciones.', sola: 'El modelo no le da relaciones con otras piezas: se lee entera, sin enlaces.' },
      alReves: 'al revés,', omitidasT: 'Las {g.omitidas} entidades sin enlaces propios, y por qué', pieza: 'Pieza', porQue: 'Por qué no tiene enlaces',
      focoNota: 'Cada relación aparece una vez, en el sentido en que se escribe, con su clave técnica debajo.',
      marcasRelCab: 'La cabecera real de `FR-001`. Marcadas, las líneas de sus enlaces: `capability` y `uses-terms` van sueltas, y `derives-from`, `is-governed-by` e `is-implemented-by` son listas dentro de `relations`, con un elemento por línea.',
      vigiladoVer: 'Qué es un valor vigilado lo explica el campo',
      relFrase: { 'is-case-of': 'es un caso de', requirement: 'recoge los casos de', 'excepts-decision': 'exime de la decisión', result: 'anota el resultado de', 'is-observation-of': 'observa', 'is-motivated-by': 'atiende la intención', 'delivers-change': 'entrega el cambio', piece: 'aplica el contrato de', capability: 'pertenece a la capacidad', 'uses-terms': 'usa el término', 'derives-from': 'procede de', 'is-governed-by': 'sigue la decisión', 'is-implemented-by': 'se cumple en', 'is-calculated-from': 'se calcula a partir de', 'cites-case': 'nombra el caso', 'protects-case': 'guarda el valor aprobado de', 'protects-requirement': 'protege un caso de', 'uses-test': 'se comprueba con', 'is-narrower-than': 'es más concreto que', 'is-review-of': 'revisa', 'originates-from': 'nace de', 'replaced-by': 'se sustituye por', 'watched-values': 'vigila un valor de' },
      procedencias: { auxiliar: 'auxiliar', extraida: 'extraída de la prueba', declarada: 'declarada', deducida: 'calculada' }, procedencia: 'Procedencia', inversa: 'Inversa', deA: 'De → a', relacionGrafo: 'Relación',
      entidadesGrafo: 'Las entidades del ejemplo, por tipo', relacionesGrafo: 'Las relaciones del ejemplo',
      sinUsar: 'El modelo admite además {g.sinUsar} tipos de relación que este ejemplo no llega a usar: {lista}.', lineas: 'líneas', sitioFila: 'Es la fila de esta pieza en el fichero de ejemplo. Pulsa una columna para ver qué exige.', sitioLinea: 'Es la línea que cita el enlace, resaltada en el fichero de ejemplo. Los campos de la izquierda son los de toda la pieza.', sitioLineas: 'Son las líneas que cita el enlace, resaltadas en el fichero de ejemplo. Los campos de la izquierda son los de toda la pieza.', sitioBloque: 'Es el bloque de esta pieza en el fichero de ejemplo. Pulsa un campo para verlo dentro del bloque.', sitioOtro: 'Es el fichero que has elegido. Las claves de la izquierda son las de esta pieza; pulsa una para ver qué exige.', sitioCarpeta: 'Es la carpeta que has elegido. Las claves de la izquierda son las del fichero de esta pieza; pulsa una para ver qué exige.', sitioInicio: 'Así está este fichero al terminar el arranque. Las claves de la izquierda son las de esta pieza; pulsa una para ver qué exige.',
      relTexto: {
        'is-case-of': 'Cada fila de casos pertenece al requisito de su fichero.',
        requirement: 'El fichero de casos es de un requisito (clave `requirement`).',
        'excepts-decision': 'Una excepción permite apartarse de una decisión durante un plazo.',
        result: 'El cierre del cambio anota el resultado de un caso.',
        'is-observation-of': 'La observación pertenece a un cambio y anota lo que se ha observado.',
        'is-motivated-by': 'La propuesta de cambio atiende una intención.',
        'delivers-change': 'La entrega lleva un cambio a otro repositorio.',
        piece: 'La revisión aplica el contrato de una pieza (clave `piece`). Es una conexión auxiliar, no una relación del modelo.',
        capability: 'El requisito pertenece a una capacidad: lo dicen su carpeta y su cabecera.',
        'uses-terms': 'El requisito usa un término del glosario.',
        'derives-from': 'El requisito procede de una intención.',
        'is-governed-by': 'Una decisión técnica condiciona el requisito.',
        'is-implemented-by': 'Un fichero de código cumple el requisito.',
        'is-calculated-from': 'Un término se calcula a partir de otros.',
        'cites-case': 'El título de una llamada activa a `test(...)` empieza por el identificador del caso.',
        'protects-case': 'La entrada protegida guarda el valor aprobado de un caso.',
        'protects-requirement': 'La entrada protegida dice de qué requisito es el caso.',
        'uses-test': 'La entrada protegida dice qué prueba la comprueba.',
        'is-narrower-than': 'Un término es un caso particular de otro más general.',
        'is-review-of': 'La revisión se refiere a un cambio.',
        'originates-from': 'Una pieza dice de dónde sale.',
        'replaced-by': 'Una pieza retirada dice cuál la sustituye.',
        'watched-values': 'El requisito vigila un valor concreto en un fichero de código.'
      },
      familiasPregunta: { todos: 'Todos · completitud', ninguno: 'Ninguno · ausencia', vigente: 'Vigente · sustituciones', impacto: 'Impacto · qué toca un cambio' },
      seRecorre: 'Cómo se calcula',
      evolucionAria: 'Coincidencia entre los dos comprobadores en cada versión del modelo, en el proyecto en castellano y en el inglés',
      nCasos: '{n} casos', basesNombre: { es: 'castellano', en: 'inglés' }, version: 'Versión', casosConformidad: 'Casos de conformidad', roturas: 'Proyectos rotos al azar',
      evolucionPie: 'Coincidencia exacta (nivel, identificador, ruta, línea y código) entre los dos comprobadores sobre proyectos rotos al azar que ninguno había visto. Donde hay cruces guardados, la cifra se calcula de ellos; la versión 2.7.1 solo dejó su resumen.',
      visorDato: 'El visor lee el proyecto 3.0 y lo enseña. El ejemplo de esta página usa {g.tipos} tipos de entidad y {g.tiposRel} tipos de relación.',
      verArranque: 'Ver la petición de inicio', webDato: 'Versión {v} del modelo, generada el {f}.',
      usuarios: [
        { id: 'check-names', titulo: 'El comprobador', texto: 'Comprueba que cada documento respeta el modelo y que los enlaces, las firmas y las pruebas protegidas concuerdan con lo declarado. El agente puede ejecutarlo después de cada cambio.' },
        { id: 'viewer', titulo: 'El visor', texto: 'Lee el proyecto 3.0 y lo dibuja, así que no tiene que interpretar cada proyecto a su manera. Su formato admite además los valores vigilados: los números concretos que promete un requisito, como un tope o un precio. El programa que se descarga hoy para leer el proyecto todavía no los obtiene.' },
        { id: 'templates', titulo: 'Las plantillas', texto: 'La descarga trae {u.plantillas} por idioma: las de las fichas que se escriben a menudo, como la intención, el requisito, los casos o la decisión, y las de los documentos comunes del proyecto, como la constitución, la arquitectura, la recuperación o la política de integración. Debajo tienes la lista completa. Las fichas que no aparecen en ella todavía no tienen plantilla.' },
        { id: 'migrator', titulo: 'El migrador', texto: 'Convierte una copia del proyecto a los nombres de la versión 3.0. El informe indica qué textos conviene revisar y qué documentos hay que volver a ratificar.' },
        { id: 'diagram', titulo: 'El generador de diagramas', texto: 'Lee los tipos de ficha y las relaciones del modelo para dibujar cómo se conectan. Así puedes seguir un enlace sin buscarlo en cada fichero.' },
      ],
      proximaGrupos: { decidido: 'Decidido para la siguiente versión', pendiente: 'Pendiente de corregir', propuesto: 'Propuesto, todavía sin decidir' },
    },
    preguntas: {
      todos: { rutas: ['Desde el término `{termino}`, siguiendo `uses-terms` al revés, hasta los requisitos que lo declaran.'], pregunta: 'Qué requisitos usan el término `{termino}`', cabeza: 'Requisitos que usan {termino}: {n}' },
      ninguno: { rutas: ['Desde todas las decisiones: primero un filtro por `status: ratified` y después una búsqueda de texto de «redonde» en cada fichero. Esta consulta no sigue ninguna relación.',
        'Desde cada término `ratified`: si ningún requisito llega a él por `uses-terms`.', 'Desde cada decisión `ratified`: si ningún requisito llega a ella por `is-governed-by`.',
        'Desde cada requisito vigente: si alguno de sus `uses-terms` o `is-governed-by` está `deprecated`.'], pregunta: '¿Hay alguna decisión vigente sobre el redondeo?', patron: 'redonde', vigentes: 'Decisiones ratificadas en las que se ha buscado: {n}', noHay: 'Ninguna de las decisiones ratificadas contiene «redonde».', siHay: 'Contienen «redonde»: {lista}', limite: 'Es una búsqueda de texto, no una relación: una decisión que dijera «conservar dos decimales» se le escaparía.', otras: 'Aparte, lo que nadie usa o se apoya en algo retirado',
        huerfanos: 'Términos ratificados que ningún requisito usa: {n}{lista}', sinCita: 'Decisiones ratificadas que ningún requisito cita: {n}{lista}', apoyados: 'Requisitos vigentes que se apoyan en algo retirado: {n}{lista}' },
      vigente: { rutas: ['Desde `{id}`, por `replaced-by`, de sustituta en sustituta hasta la que ya no tiene ninguna.', 'Desde los requisitos: cuáles llegan a `{id}` por `is-governed-by`.'], pregunta: 'Qué sustituye a `{id}` y quién sigue apuntando a ella', cadena: 'Cadena de sustituciones: {cadena}', vale: 'Vigente: {id}', ninguna: 'Vigente: ninguna', apuntan: 'Requisitos que apuntan a {id}: {n}' },
      impacto: { rutas: ['Desde `{fichero}`, siguiendo `implements`, hasta sus requisitos.', 'Desde cada requisito, siguiendo `has-case`, hasta sus casos.', 'Desde cada caso, siguiendo `is-cited-by-test`, hasta las pruebas que lo nombran.',
        'Desde cada caso, siguiendo `protects-case` al revés, hasta sus entradas protegidas.', 'Desde cada requisito, por `watched-values`, hasta los valores que vigila en `{fichero}`.'], pregunta: 'Si cambio `{fichero}`, qué requisitos, casos y pruebas toca', cabeza: 'Requisitos que hay que revisar si cambia {fichero}: {n}', caso: 'Caso {caso}, comprobado en {pruebas}', casoSinPrueba: 'Caso {caso}, sin prueba que lo nombre', protegido: '; protegido en {donde}', vigilados: 'Valores vigilados en ese fichero: {lista}', sinVigilados: 'Ningún valor vigilado en ese fichero (`watched-values: []`).' }
    },
    tipos: { text: 'texto', person: 'persona', date: 'fecha', integer: 'entero', hash: 'hash de commit', 'content-hash': 'huella de contenido', fingerprint: 'huella', 'sha256-hex': 'sha256 hexadecimal', path: 'ruta', id: 'identificador', list: 'lista', enum: 'uno de', empty: 'vacío', object: 'objeto', location: 'ubicación', references: 'referencias', entries: 'entradas', values: 'valores', expression: 'cálculo', decimal: 'decimal', section: 'apartado', table: 'tabla', any: 'sin tipo fijado', boolean: 'sí o no' },
    codificaciones: { respuesta: 'respuesta en la conversación', ficha: 'ficha', tabla: 'tabla', listaYaml: 'lista YAML', listaDeTareas: 'lista de tareas', json: 'JSON', documento: 'documento', fichero: 'cualquier fichero', bloques: 'bloques y líneas en blanco' },
    entidades: {
      case: { nombre: 'Caso', resumen: 'Un ejemplo de un requisito, con su identificador propio: la entrada y el resultado esperado.' },
      term: { nombre: 'Término', resumen: 'Una palabra del negocio con un solo significado dentro de su contexto. Vive como fila del glosario.' },
      'code-file': { nombre: 'Fichero de código', resumen: 'Un fichero de `src/` al que un requisito declara que lo implementa.' },
      purpose: { nombre: 'Propósito', resumen: 'Para qué existe la aplicación, para quién y con qué límites. Hay uno por proyecto.' },
      intention: { nombre: 'Intención', resumen: 'Una petición de la persona, con sus palabras exactas, quién la hizo y cuándo llegó.' },
      capability: { nombre: 'Capacidad', resumen: 'Una carpeta de `specs/` que agrupa los requisitos de un mismo tema.' },
      requirement: { nombre: 'Requisito', resumen: 'Una regla con un solo DEBERÁ, con versión, responsable y los enlaces a lo que la origina y la cumple.' },
      'case-set': { nombre: 'Casos', resumen: 'Los ejemplos de un requisito, uno por fila: entrada y resultado esperado.' },
      glossary: { nombre: 'Glosario', resumen: 'Las palabras del negocio: un término por fila y una tabla por contexto.' },
      decision: { nombre: 'Decisión (ADR)', resumen: 'Una decisión técnica: contexto, opciones, lo decidido y cómo se comprueba.' },
      change: { nombre: 'Cambio', resumen: 'La carpeta donde se prepara una modificación, con sus documentos: propuesta, deltas, plan, tareas, cierre, ejecución y observado.' },
      proposal: { nombre: 'Propuesta de cambio', resumen: 'Por qué se cambia, con qué alcance y qué intenciones atiende.' },
      deltas: { nombre: 'Deltas', resumen: 'Los requisitos que el cambio añade, modifica, elimina o renombra.' },
      plan: { nombre: 'Plan', resumen: 'Cómo se va a hacer el cambio. Es un documento libre con su título.' },
      tasks: { nombre: 'Tareas', resumen: 'Una línea con casilla por tarea y, al final, los requisitos que cumple.' },
      closing: { nombre: 'Cierre', resumen: 'La evidencia de las pruebas, con el resultado de cada caso, y lo que queda pendiente.' },
      execution: { nombre: 'Ejecución', resumen: 'La evidencia de ejecución que escribe el programa de pruebas, con el plan, el árbol integrado y cada ejecución; sin ella no se puede integrar un cambio.' },
      test: { nombre: 'Prueba', resumen: 'Un fichero de `tests/` que nombra en su texto los casos que comprueba.' },
      'protected-test-entry': { nombre: 'Prueba protegida', resumen: 'Una prueba anotada en el inventario con el valor aprobado: lo que ya funciona no puede dejar de funcionar sin que se note.' },
      contract: { nombre: 'Contrato', resumen: 'Las interfaces de la aplicación, cada una en el formato estándar de su tipo.' },
      handover: { nombre: 'Relevo', resumen: 'Lo aprobado, lo pendiente y por dónde íbamos, para que otra sesión pueda continuar.' },
      logbook: { nombre: 'Bitácora', resumen: 'Una entrada por sesión: qué se pidió, qué decidimos y qué supusimos.' },
      review: { nombre: 'Revisión', resumen: 'Lo que un agente revisor encontró en una pieza: alcance, hallazgos, parejas de términos y preguntas, sobre un commit fijo.' },
      observation: { nombre: 'Observación', resumen: 'El comportamiento que el código ya tiene antes de especificarlo, con la evidencia de cada fila.' },
      'term-mappings': { nombre: 'Correspondencias', resumen: 'Parejas de términos que se comparan sin pasar por una revisión.' },
      'change-summary': { nombre: 'Resumen de cambios', resumen: 'Lo que un agente cuenta en la conversación sobre la copia de trabajo, comprobable contra Git.' },
      'piece-contract': { nombre: 'Contrato de pieza', resumen: 'Qué tipos de hallazgo emite una pieza, en qué orden, qué no puede tocar y cómo cubre su fuente.' },
      experiment: { nombre: 'Experimento', resumen: 'Una prueba con hipótesis, variantes, banco y condiciones, con el material fijado por su huella para poder repetirla.' },
      'decision-exception': { nombre: 'Excepción', resumen: 'El permiso, con fecha de caducidad y persona que lo ratifica, para apartarse de una decisión sin cambiarla.' },
      delivery: { nombre: 'Entrega', resumen: 'Lo que se entrega a otro repositorio: los ficheros con su dueño, los controles que se pasaron y la aprobación de cada dueño.' },
      'agent-knowledge': { nombre: 'agent-knowledge.json', resumen: 'El idioma, la versión del modelo, la cuenta de identificadores y las piezas del catálogo instaladas.' },
      'folder-note': { nombre: 'Nota de carpeta', resumen: 'El fichero que abre cada carpeta del modelo y dice en una línea qué guarda.' },
      'code-file': { nombre: 'Código de la aplicación', resumen: 'Lo que el modelo deja libre: `src/` y lo que necesites.' }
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
          'El modelo del proyecto cierra ese hueco. Establece qué piezas existen (requisitos, casos, decisiones, cambios, pruebas y otras, {modelo} entidades en total), dónde se guarda cada una, qué datos lleva, con qué clave y en qué orden se escriben, cómo se relaciona con las demás y quién puede cambiar su estado. Con eso, dos proyectos hechos por agentes distintos se leen igual, y las herramientas que los revisan no tienen que adivinar.',
          'Todo está en un fichero, `model.json`, que viene con los materiales y que leen tanto las personas como los programas. Uno de esos programas es el comprobador, `check-names`, que recorre el proyecto y dice qué pieza no está donde debe o qué dato le falta. Viene con los materiales, de modo que no hay que escribirlo. Los casos de conformidad, que servirían para verificar que otro comprobador hace lo mismo, están previstos para el 3.0 y todavía no se han publicado.',
          'Esta página lo explica con un proyecto muy pequeño, un conversor de Celsius a Fahrenheit, para que la atención vaya al método y no a la aplicación. Si se introducen 0 °C, se esperan 32 °F, y con eso basta para seguir todo el ejemplo.',
          { nota: { titulo: 'Lo que el modelo no fija', texto: ['{contenido}', 'Puedes elegir el lenguaje y la organización de tu aplicación. El comprobador busca una llamada activa a `test(...)` cuyo nombre empiece por el identificador completo del caso. Compara los valores que puede leer y te avisa si queda alguno por comprobar.'] } }
        ],
      },
      {
        id: 'arranque', titulo: 'Cómo se organiza un proyecto al empezar',
        texto: [
          'Abre la carpeta en tu agente y pega la [Petición de inicio](../arranque/) (P-142). Si está vacía, describe qué quieres construir. Si ya hay una aplicación, el agente sigue desde lo que tengas. En ambos casos reparte el trabajo en tarjetas, te enseña qué falta y tú decides qué mejorar. La guía del método y la guía para aplicaciones que ya existen (P-143) dan el detalle de cada paso y vienen en el paquete de materiales.',
          'El árbol ilustra la estructura del modelo 3.0 con las plantillas del conversor. Tu primera versión puede tener otros ficheros. Aquí se ven {siempre} rutas de partida, entre ellas el propósito, la primera intención (`INT-0001`) y el glosario. La decisión propuesta añade otro fichero, hasta sumar {inicio} en el plano. El modelo y las plantillas vienen en la descarga. Sin Git, para pasar la comprobación de estructura bastan `intentions/purpose.md`, `docs/glossary.md` y `tests/protected-tests.yaml`. Aún tendrás que revisar con el agente si el proyecto recoge lo que pediste.',
          'El árbol empieza tal como queda al terminar el arranque: `specs/`, `cases/` y `tests/protected/` solo contienen su nota, y todavía no hay código. Con el botón «Con el primer cambio» ves el mismo proyecto después de integrar su primer cambio, y aparecen el requisito `FR-001`, sus casos, su prueba y la carpeta archivada del cambio. La decisión técnica no es nueva: el agente ya la propuso al arrancar, y lo que cambia es su estado, que pasa de propuesta a ratificada. Los ficheros que llevan al lado el nombre de su pieza se abren en el explorador de piezas al pulsarlos.',
          { h: 'Carpetas cerradas y carpetas abiertas' },
          'En una carpeta cerrada solo caben los ficheros del modelo y su nota. Si el agente deja unas notas sueltas en `specs/`, el comprobador lo señala, porque ahí cualquier otro fichero confunde a quien busca requisitos. Un fichero de `docs/` sin una función reconocida puede dar `name-040`. Las notas de publicación van en `docs/releases/{version}.md` y los escenarios en `tests/*.feature`. El comprobador deja fuera `docs/model/` y `throwaway/`.',
          { bloque: 'cerradas' },
          { h: 'Lo que depende de la herramienta' },
          'Las instrucciones del agente, sus skills y sus hooks cambian de sitio según trabajes con Claude Code o con Codex. Si tienes `AGENTS.md` y `CLAUDE.md`, registra cada skill una sola vez con la ruta de `.agents/skills/` (`name-053`). Cada hook se registra en su ruta de instalación.',
          { bloque: 'excepciones' },
          { h: 'El comprobador y las órdenes de la raíz' },
          { bloque: 'ordenes' },
          { h: 'Documentos opcionales' },
          'Un conversor ya en uso puede necesitar pruebas que registren cómo redondea hoy. Si el equipo acuerda otra regla, la especificará con sus casos y decidirá qué pruebas proteger. Abre cada pieza para ver cómo se documenta en el ejemplo completo.',
          { bloque: 'documentos' },
          { h: 'Cómo queda al terminar el arranque' },
          { bloque: 'alTerminar' },
          { consejo: 'Cuando el agente diga que ha terminado el arranque, ejecuta la orden de comprobación antes de pedir nada más. Si sale con 0, el comprobador no ha encontrado errores de forma; repasa también que estén el propósito, la intención y el glosario que esperabas antes de pedir funcionalidad.' },
          { nota: { titulo: 'Los nombres van en inglés', texto: ['En el 3.0 hay un solo juego de nombres, en inglés y con guiones: el glosario es `docs/glossary.md`, el cierre de un cambio es `closing.md` y las claves de las cabeceras se escriben igual en cualquier proyecto (`status: ratified`), porque son las que leen los programas.', 'El idioma que declara `agent-knowledge.json` cambia solo lo que lee la persona: el texto de las fichas, los títulos de los apartados y las columnas de las tablas.'] } },
          { nota: { titulo: 'Si vienes de Kiro, OpenSpec, Spec Kit o una versión anterior del modelo', texto: ['El comprobador del 3.0 exige las rutas y claves del modelo. Solo puedes migrar con esta herramienta proyectos de las versiones 2.10.0 y 2.10.1. Ejecuta `node tools/migrate.mjs <origen-2.10> <salida> <informe.json>` con una carpeta de salida vacía y un informe nuevo fuera de ella. Revisa el informe y comprueba la copia con `node tools/check-names.mjs <salida> --lang es`. Si vienes de otra herramienta, pide al agente que escriba cada ficha con la ruta y las claves del 3.0 y comprueba el resultado.'] } },
          { bloque: 'migracion' }
        ],
        muestra: ['arbol'], restoAncho: true
      },
      {
        id: 'recorrido', titulo: 'De la intención a la prueba',
        texto: [
          'Sigamos la petición de Ana Pérez, que quiere convertir grados Celsius a Fahrenheit, hasta la prueba que comprueba el resultado. Cada paso es un fichero real del proyecto, con la línea exacta, y encima de cada uno está el dato que lo enlaza con otra pieza. No siempre es la del paso anterior: el requisito, por ejemplo, apunta a la intención y no a la propuesta.',
          'Al empezar se confunden con facilidad tres piezas. El requisito `FR-001` dice la regla en general: cuando la persona da una temperatura en grados Celsius, el sistema DEBERÁ devolverla en Fahrenheit. Los casos la concretan en ejemplos con una entrada y un resultado esperado, y `FR-001-C01` dice que 0 °C deben dar 32 °F. La prueba es código que se ejecuta: llama a la función con 0, compara lo que devuelve con 32 y falla si no coinciden.',
          'El propósito dice para qué existe la aplicación. La intención guarda la petición de Ana tal como llegó, quién la hizo (`requested-by`), cuándo llegó (`received-at`) y el `ticket`, si lo hay. La propuesta de cambio cita esa intención y explica el alcance. El requisito vive en `specs/conversion/`, porque pertenece a la capacidad `conversion`, y su cabecera dice de qué intención procede (`derives-from`), qué decisión técnica lo condiciona (`is-governed-by`) y qué fichero de código lo cumple (`is-implemented-by`). El fichero de casos nombra su requisito en `requirement`, la prueba de `tests/protected/` nombra el caso en su descripción y el inventario de pruebas protegidas guarda el valor aprobado. Por último, el cierre del cambio tiene una tabla con cada caso, su prueba y el resultado, y anota en su cabecera el commit (la versión guardada en Git) en que se comprobó.',
          'Fíjate en lo que no aparece: la cabecera del requisito no lista sus casos ni sus pruebas. Los casos se encuentran por el nombre del fichero (`cases/FR-001.md` es de `FR-001`) y las pruebas, por el identificador que abre el título de una llamada activa a `test(...)`. Así el agente no tiene que mantener el mismo dato en dos sitios y no puede olvidarse de actualizar uno de ellos.',
          { bloque: 'fragmentos' },
          'Para encontrar el código afectado por un requisito, mira `is-implemented-by` en su cabecera; para saber por qué se programó así, sigue `is-governed-by` hasta la decisión, que en su apartado «Cómo se comprueba» dice qué prueba la vigila.',
          { consejo: 'Cuando revises el trabajo de un agente, empieza por el cierre del cambio. La tabla «Resultados por caso» te dice qué caso se comprobó, con qué prueba y con qué resultado; la clave `commit` de la cabecera, sobre qué versión, y el apartado «Lo que ninguna prueba comprueba» te dice dónde mirar con más cuidado.' }
        ],
        muestra: ['recorrido']
      },
      {
        id: 'ontologia', titulo: 'Cómo reconoce el proyecto cada cosa',
        texto: [
          'Hasta aquí hemos manejado las piezas. Para que una persona, un agente y un programa hablen de ellas sin confundirse hace falta además un vocabulario común: qué es cada cosa, cómo se llama y cómo se distingue de otra parecida. A eso se le llama ontología, y en el modelo se reduce a cuatro reglas que se comprueban.',
          { h: 'La identidad no es el título' },
          'El requisito `FR-001` se titula «Convertir Celsius a Fahrenheit». Si mañana alguien cambia el título, sigue siendo `FR-001`, y todo lo que lo cita (sus casos, sus pruebas, las tareas de un cambio) sigue apuntando al sitio correcto. Lo mismo vale para decisiones y términos.',
          'Los números no se inventan mirando las carpetas. `agent-knowledge.json` guarda en `sequences` el más alto que se ha dado en cada secuencia, y el siguiente es ese más uno. Si se borra una ficha, su número no vuelve a usarse, y un caso retirado deja un hueco en la numeración en lugar de prestar su número a otro.',
          { bloque: 'secuencias' },
          { bloque: 'cuenta' },
          { consejo: 'Toma siempre el número de `sequences` y sube la cuenta en el mismo commit que crea la ficha. Si dos ramas calculan el número mirando las carpetas, las dos acabarán usando el mismo.' },
          { h: 'Un término, un significado' },
          'Cada palabra del negocio tiene una fila en el glosario, con un identificador (`celsius-degree`) que es único en todo el glosario. El comprobador vigila que no se repitan identificadores ni términos; que una palabra no aparezca como sinónimo de dos cosas es algo que tiene que cuidar quien escribe la tabla. La sección siguiente explica el glosario columna a columna.',
          'Los nombres que no llevan número siguen su propia regla. Una capacidad (`conversion`), un cambio (`conversion-basica`) o un contexto del glosario (`general`) se escriben en minúsculas, con guiones y sin pasar de un largo fijo, y algunas palabras quedan reservadas porque ya son carpetas del modelo.',
          { bloque: 'nombres' },
          { h: 'Relaciones escritas y relaciones calculadas' },
          'Cada enlace se escribe en un solo sitio: en la pieza que lo conoce cuando nace. Cada requisito indica la intención de la que procede, y la intención no repite qué requisitos han salido de ella; para saberlo basta con consultar las fichas de los requisitos, y eso lo hace el programa que lee el proyecto. En la tabla, las flechas continuas son enlaces escritos y las discontinuas, los que se calculan. Más abajo, en la sección del grafo, podrás recorrer el mismo proyecto pieza a pieza, con sus relaciones escritas y las que calcula el lector.',
          { bloque: 'relaciones' },
          { h: 'Estados con firma' },
          'Requisitos, casos, decisiones, términos, propuestas de cambio, propósito e intenciones son piezas que alguien tiene que aprobar. Comparten `proposed` y `ratified`, pero no todas admiten lo mismo: requisitos, casos, decisiones y términos pueden pasar a `deprecated`, mientras que el propósito, las intenciones y las propuestas no tienen retirada. Otras piezas tienen estados propios: una excepción puede quedar `expired`, una observación se queda en `proposed` y un experimento pasa por `planned`, `done` o `abandoned`. La firma de una ratificación son cuatro campos `ratified-*`; la persona decide y la herramienta los escribe. Lo explicamos más abajo, en la sección sobre quién aprueba.'
        ],
        muestra: []
      },
      {
        id: 'glosario', titulo: 'Las palabras del proyecto: el glosario',
        texto: [
          'Un proyecto habla de su negocio con unas pocas palabras que se repiten en todas partes: en la petición de la persona, en los requisitos, en los casos, en las pruebas y en los nombres del código. En el conversor hay tres (grado Celsius, temperatura en Celsius y temperatura en Fahrenheit) y aun así conviene fijarlas. Si un agente escribe `celsius` en una función, otro escribe `tempC` en la siguiente y un tercero habla de grados centígrados en un requisito, quien abra el proyecto seis meses después no sabrá si son tres cosas o la misma.',
          'El glosario lo resuelve como un tesauro pequeño. Cada fila es un concepto y dice cuál es su término preferido, su identificador, el nombre que lleva en el código, los sinónimos que se aceptan al leer y las palabras que no se deben usar. Lleva además el estado del término y su responsable, y el glosario entero se firma como cualquier otra pieza aprobada. El identificador es lo que citan los requisitos en `uses-terms`: si mañana se prefiere decir «grado centígrado», cambia la palabra de la columna «Término» y `celsius-degree` sigue igual, de modo que ningún enlace se rompe.',
          { bloque: 'glosarioFila' },
          { h: 'Por qué evita que dos agentes llamen distinto a lo mismo' },
          'Un agente no recuerda lo que eligió otra sesión: deduce los nombres de lo que tiene delante. Si el glosario está en el proyecto y su párrafo de introducción le dice qué hacer, el resultado cambia. Lo que conviene pedirle es que, cuando en una petición aparezca un sinónimo, una palabra de «No usar» o un término sin definir, no elija por su cuenta: que lo señale y pregunte. Es una pauta de trabajo para el agente, que ningún programa comprueba.',
          { bloque: 'glosario' },
          'Cada apartado `##` del glosario es un contexto con su propia tabla. El conversor solo tiene uno, `general`. Escribe el identificador sin contexto tanto en la tabla como en `uses-terms`. El prefijo se reserva para citar desde otro contexto, algo que el comprobador aún no admite en esas posiciones. La cita `{cita.ejemplo}` corresponde a una decisión. {cita.regla}',
          { h: 'Qué comprueba el comprobador' },
          'El comprobador no juzga si una definición es buena; eso lo decide la persona que firma. Lo que vigila es la forma, y con ella que el glosario se pueda leer sin adivinar: que la tabla tenga las columnas del modelo, que ninguna celda obligatoria quede vacía, que cada identificador cumpla su patrón y que exista todo término que cite un requisito. Debajo están los códigos que puede dar y unas copias del ejemplo en las que un requisito cita un término que no existe (y, al cambiar, deja de coincidir con su firma), para ver qué responde.',
          { bloque: 'glosarioComprueba' },
          { h: 'Lo que viene: usar el glosario en el momento de nombrar' },
          'Hoy el glosario se consulta sobre todo al escribir requisitos. Las propuestas que siguen buscan que se use también al escribir código, que es donde más se nota un nombre mal puesto. Ninguna está vigente todavía: son el siguiente paso que se está preparando.',
          { lista: [
            '**Consultar antes de nombrar.** Una skill, [[skill:nombrar]], haría que el agente busque en el glosario antes de poner nombre a una función, una tabla, un campo, un evento o un fichero que hable del negocio. Si el nombre existe, lo usa; si es un sinónimo, escribe el preferido; si es una palabra de «No usar» o un nombre retirado, avisa y propone el bueno; y si no existe, propone una fila nueva en estado `proposed` en lugar de inventarlo en silencio.',
            '**Una verja de nombres.** Una orden barata, sin modelos de lenguaje, que busca en las fichas y en el código las palabras de «No usar» y los nombres retirados. Empezaría avisando y pasaría a error cuando el equipo lo decida.',
            '**Una columna más, «Clase».** Diría qué tipo de cosa es cada término (una entidad, un valor, un estado, un evento…). Junto con «Más amplio», que el 3.0 ya tiene, ayudaría al agente a avisar cuando se usa la palabra general donde se quería decir la concreta.',
            '**El vocabulario de la organización.** Cuando varios equipos comparten palabras, un vocabulario común (`vocabulario-sdd/1`) dejaría que cada proyecto cite sus términos como `contexto:id` sin copiar la definición. Está en revisión y su adopción no está decidida.'
          ] },
          { consejo: 'Cuando pidas una funcionalidad, usa las palabras del glosario y no sus sinónimos. Si el agente responde con una palabra que no está, pídele que proponga la fila antes de seguir: es más fácil discutir un nombre en una tabla que cambiarlo después en diez ficheros.' }
        ],
        muestra: ['glosarioFichero']
      },
      {
        id: 'grafo', titulo: 'El proyecto como un grafo que se puede preguntar', ancho: true,
        texto: [
          'Hasta aquí hemos visto ficheros, pero lo que de verdad importa son las relaciones entre ellos. El generador de esta página recorre el proyecto de ejemplo y lo devuelve como un grafo: cada pieza es un nodo y cada enlace, una arista con su tipo y con el fichero donde está escrito. Sobre el conversor encuentra {g.entidades} entidades y {g.relaciones} relaciones, y todo lo que ves en esta sección sale de esa lectura.',
          'El ejemplo tiene {g.declaradas} relaciones declaradas, como las que ves en la cabecera de `FR-001`, y {g.deducidas} extraídas de las pruebas. El lector obtiene `cites-case` del identificador que abre el título de una llamada activa a `test(...)`. También calcula {g.inversas} inversas. Por ejemplo, al leer `derives-from` al revés sabemos qué requisitos nacen de cada intención. El dibujo añade {g.auxiliares} conexiones auxiliares a partir de `requirement`, `capability`, `piece` y `result`. Cada fila muestra el enlace en su sentido original.',
          { bloque: 'relacionesCabecera' },
          { h: 'Una pieza y sus vecinos' },
          'Debajo, el requisito está en el centro. A un lado están las piezas que apuntan a él y al otro, aquellas a las que apunta, cada relación dicha en castellano y con su clave técnica debajo. Pulsa cualquier vecino, o elige otra pieza en la lista, y pasará al centro.',
          'La lista de arriba tiene las {g.dibujadas} entidades con algún enlace y el fichero de código, que el modelo declara como entidad (`code-file`) pero no tiene ficha propia: es el destino de `is-implemented-by`. Debajo están las otras {g.omitidas}, que no tienen enlaces propios. Al final de la vista hay una tabla con las {g.filas} relaciones, una por fila.'
        ],
        bloques: ['grafo'],
        despues: [
          { h: 'Qué entidades y qué relaciones salen' },
          'Se considera entidad todo lo que el modelo identifica: cada fichero de pieza y, dentro de algunos ficheros, cada fila con identidad propia, como un caso de la tabla de casos, un término del glosario o una entrada del inventario de pruebas protegidas. Las relaciones tienen el nombre que les da el modelo: unas se escriben en la cabecera de una ficha (`derives-from`, `is-governed-by`, `is-implemented-by`, `uses-terms`) y otras se leen de una tabla, del inventario o del texto de una prueba.',
          { bloque: 'grafoVocabulario' },
          { h: 'Preguntas que una búsqueda de texto contesta mal' },
          'Un grafo con tipos permite preguntar cosas que, buscando palabras en los ficheros, salen mal o a medias. Las agrupamos en familias, y cada una tiene debajo su respuesta real sobre el conversor, calculada con el lector al generar esta página. Las respuestas son cortas porque el ejemplo es pequeño; en un proyecto con cien requisitos las consultas son las mismas.',
          { lista: [
            '**Todos.** Qué requisitos usan un término. Buscar «Celsius» en el texto encuentra también títulos, el glosario y comentarios; seguir `uses-terms` da exactamente los requisitos que lo declaran.',
            '**Ninguno.** Si hay alguna decisión vigente sobre un tema, o algo ratificado que nadie usa. La segunda parte la contesta el grafo: sabe qué términos y decisiones están ratificados y quién los cita. La primera, solo a medias. El grafo da las decisiones vigentes, pero de qué tratan no lo declara ninguna clave, así que la respuesta filtra las ratificadas y después busca «redonde» en su texto. Una decisión que dijera «conservar dos decimales» se le escaparía.',
            '**Vigente.** Qué sustituye a una decisión y quién sigue apuntando a la antigua. La cadena se sigue por `replaced-by`, aunque la decisión nueva tenga otro título.',
            '**Impacto.** Si cambia un fichero de código, sigue `implements` hasta los requisitos que cumple, `has-case` hasta sus casos e `is-cited-by-test` hasta las pruebas que los comprueban.'
          ] },
          { bloque: 'preguntas' },
          { consejo: 'Antes de pedir a un agente que cambie un fichero de código, pídele la lista de requisitos y casos que dependen de él, siguiendo `is-implemented-by` y los casos de cada requisito. Si la lista sale vacía para un fichero que hace algo de verdad, revísalo: puede faltarle su `is-implemented-by` a alguna ficha, aunque también puede ser un fichero auxiliar que ningún requisito necesita nombrar.' }
        ]
      },
      {
        id: 'piezas', titulo: 'Qué contiene cada pieza y dónde se guarda', ancho: true,
        texto: [
          'Aquí están las {entidades} fichas del explorador con el fichero real del proyecto de ejemplo. El modelo declara alguna entidad más: los casos y los términos se ven dentro de la ficha que los contiene, y el fichero de código solo aparece en los diagramas. Elige una en la lista o en el índice de la izquierda y las cuatro vistas cambian a la vez: la ficha con sus campos, la carpeta donde vive, sus relaciones con las demás y los estados por los que pasa. Pulsa un campo de la ficha para ver su línea en el fichero, o un fichero del árbol para saltar a su pieza; si saltas de una pieza a otra por sus relaciones, el botón de arriba te devuelve a la anterior.',
          'Compara tres formas distintas. El requisito es una ficha: cabecera con claves fijas, título y un párrafo con la regla. Los casos son una ficha con una tabla, porque son muchos ejemplos con las mismas columnas. Las tareas son una lista de líneas con casilla, porque se marcan una a una. Cada forma responde a cómo se usa la pieza y a cómo la lee un programa.',
          'Al leer una cabecera conviene distinguir tres situaciones. Una lista vacía se escribe `[]`: en el requisito de ejemplo, `watched-values: []` dice que no vigila ningún valor concreto. Una clave vacía se escribe sin nada detrás de los dos puntos, como `test-exemption:`, y solo vale en los campos que lo admiten, que en la ficha llevan la marca ∅. Una clave ausente es otra cosa, y en general es un error (`name-026`): las claves de la cabecera se escriben en el orden del modelo aunque no tengan valor. Solo unas pocas se pueden omitir, como `origin` en una propuesta o las claves de alcance de una decisión.'
        ],
        bloques: ['explorador', 'formas']
      },
      {
        id: 'aprobacion', titulo: 'Quién aprueba y cómo se cambia lo aprobado',
        texto: [
          'El agente propone y la persona ratifica. Las piezas que hay que aprobar (las que tienen la máquina de estados de la sección anterior) nacen `proposed` cuando las escribe el agente; el plan, las tareas, las pruebas o la bitácora no tienen ese estado. Solo la persona decide que una pieza pasa a `ratified`; una herramienta de ratificación escribe entonces la firma (la del piloto todavía no va en la descarga): `ratified-by` (quién), `ratified-at` (cuándo), `ratified-commit` (el commit en el que estaba el contenido aprobado) y `ratified-content` (la huella de ese contenido, un resumen que cambia si cambia cualquier letra). El responsable de cada ficha (`owner`) es siempre una persona.',
          'Con la firma, cualquiera puede comprobar más tarde que lo aprobado no ha cambiado: `check-names` calcula otra vez la huella y la compara, y además mira en la historia de Git que el commit firmado contenga ese texto. La huella se calcula sobre el fichero entero, dejando vacíos los valores de los campos `ratified-*` y normalizando el `status`, de modo que cualquier otra diferencia, aunque sea una errata, obliga a ratificar de nuevo. La comprobación contra la historia necesita Git: sin él, el comprobador avisa de que no ha podido hacerla (`name-047`, `name-094`). En el conversor, `.sin-comprobar-git` indica que los commits del ejemplo son ficticios y exime de esa comprobación. Las decisiones no tienen versión: una decisión ratificada no se modifica, se sustituye por otra.',
          'Así queda la cabecera de `FR-001` después de que Ana Pérez lo aprobara: `status: ratified`, la versión 1, ella como responsable y los campos de la firma con el commit en que estaba el texto aprobado.',
          { bloque: 'firmaFR' },
          { bloque: 'firmas' },
          { h: 'Cambiar algo que ya está aprobado' },
          'Supón que Ana quiere ver los resultados con dos decimales. El requisito `FR-001` está ratificado, así que el agente no lo toca: abre una carpeta de cambio, por ejemplo `changes/dos-decimales/`, con una propuesta que cita la intención, un plan, unas tareas y un `deltas.md`. Un delta describe lo que el cambio hace con un requisito (añadirlo, modificarlo, eliminarlo o renombrarlo), y aquí `FR-001` aparece en «Modificados» con su versión nueva y la anterior. Mientras el cambio sigue abierto, la ficha de `specs/` continúa ratificada en su versión 1, y es la que vale. Cuando las pruebas pasan, el cierre deja la evidencia, el cambio se archiva y Ana ratifica la versión nueva.',
          { bloque: 'cambio' },
          'El estado de un delta no se escribe en ningún sitio, se deduce. Mientras el cambio está abierto, el delta tiene el mismo estado que la propuesta, `proposed` o `ratified`; cuando el cambio se archiva, queda `integrated` o `abandoned` según cómo terminó. El cambio, a su vez, está abierto o archivado según dónde esté su carpeta. Como nada de eso se escribe a mano, no puede quedar desfasado.',
          { bloque: 'deducidos' },
          { h: 'Retirar sin borrar' },
          'Lo ratificado no se borra ni vuelve atrás por decisión de un agente. La única excepción prevista es la migración, que puede retirar una firma y lo deja anotado en `migration/firmas-retiradas.json`; esa firma no se puede reutilizar. Un requisito o una decisión que ya no sirve pasa a `deprecated` con quién lo retiró, cuándo, por qué y, si estuvo ratificado, qué lo sustituye (`replaced-by`, o `none`). Una decisión «sustituida» es exactamente eso: una decisión `deprecated` con `replaced-by`.',
          { consejo: 'Si en un diff ves que el agente ha escrito `ratified` o ha rellenado los campos `ratified-*` por su cuenta, recházalo. Ratificar es una decisión de la persona, y los campos los escribe la herramienta cuando ella lo pide.' }
        ],
        muestra: ['estados']
      },
      {
        id: 'comprobacion', titulo: 'Cómo se comprueba el proyecto', ancho: true,
        texto: [
          '`check-names` lee el proyecto y escribe una línea por cada problema que encuentra: el nivel (`error` o `warning`), un código estable que dice qué regla se ha incumplido, la ruta y una explicación. Sale con 0 si no hay errores y con 1 si hay alguno; los avisos no cambian la salida, y sale con 2 si no ha podido terminar.',
          'El conversor pasa la comprobación en ambos idiomas. En castellano quedan dos avisos. Falta el material de un experimento (`name-062`) y el glosario menciona una ruta antigua (`name-042`). En inglés solo aparece `name-062`. En la variante con un defecto quitamos `FR-001-C02` del título de la prueba en la línea 9 de `tests/protected/FR-001.mjs`. El comprobador señala `tests/protected-tests.yaml` porque su entrada apunta a una prueba que ya no identifica el caso (`name-027`). Para corregirlo, devuelve el identificador al principio del título de la prueba.'
        ],
        bloques: ['demo'],
        despues: [
          { h: 'Las pruebas protegidas funcionan como un trinquete' },
          'Un trinquete es un mecanismo que deja avanzar y no deja retroceder, como el de una llave de carraca. Las pruebas protegidas hacen eso con la funcionalidad: cada caso protegido queda anotado en el inventario con el valor que se aprobó (32 para 0 grados), la versión del requisito y la prueba que lo comprueba. Puedes añadir casos y funcionalidad nueva, pero el comprobador señala tres cosas: un caso ratificado sin entrada en el inventario y sin exención, una prueba que deja de nombrar su caso y un valor del inventario distinto del que dice el caso. Las exenciones tienen fecha, y si no se le da la fecha de referencia (`--date`) avisa de que no ha comprobado si siguen vigentes (`name-052`). Lo que ya funcionaba no se pierde por el camino sin que nadie lo note.',
          { bloque: 'dientes' },
          { h: 'Lo que el comprobador no sabe' },
          'Que la estructura esté bien no garantiza que la fórmula lo esté. `check-names` mira la forma, que las piezas concuerden entre sí y que las firmas coincidan con la historia de Git cuando la hay; no ejecuta las pruebas. Para saber si el conversor convierte bien hay que ejecutarlas.',
          { bloque: 'codigos' }
        ]
      },
      {
        id: 'conformidad', titulo: 'Cómo sabemos que el comprobador funciona', ancho: true,
        texto: [
          'El 3.0 reparte el comprobador ya escrito, `check-names`, junto con el modelo, las plantillas y los proyectos de ejemplo. Hay pruebas preparadas, copias del ejemplo con un defecto puesto a propósito, pero todavía no está publicada la batería de conformidad que permitiría verificar que un segundo comprobador, escrito por otro agente, lee el modelo igual, ni se ha hecho una validación independiente.',
          'Las rondas en las que dos agentes escriben su comprobador sin verse y comparan sus respuestas también están previstas y sin publicar para el 3.0. Hasta entonces, que el 3.0 esté en obras significa precisamente esto: se puede usar, pero todavía no lo hemos dado por conforme.',
          { bloque: 'descarga' },
          { consejo: 'Si heredas un proyecto de la versión 2.10, pásalo por el migrador antes de comprobarlo y revisa a mano lo que te señale.' }
        ],
        bloques: []
      },
      {
        id: 'quien-usa', titulo: 'Quién usa el modelo', ancho: true,
        texto: [
          'El modelo declara {u.usuarios} programas que lo leen. Al trabajar con la misma versión de `method/model.json`, pueden interpretar los mismos ficheros que escribe el agente.',
          { h: 'Dónde queda el mapa de tu aplicación' },
          'Cuando el agente compara la aplicación con el Mapa de valor, guarda en `docs/value-map.json` el punto de partida, las pruebas y tus decisiones. El control H-10 usa ese registro y las definiciones de los valores para actualizar `docs/value-map.html`. Abre la página en tu navegador para comparar el antes y el ahora y consultar qué se comprobó, qué se descartó y por qué, y qué espera una respuesta tuya.',
          'Estos dos ficheros acompañan a la revisión y quedan fuera del árbol de ejemplo. [Ver el mapa de un proyecto](/conocimiento-agentico/mapa-de-activos.html?lang=es#en-un-proyecto).'
        ],
        bloques: ['usuarios']
      },
      {
        id: 'proxima', titulo: 'Qué falta para darlo por conforme', ancho: true,
        texto: [
          'Esta página enseña la versión {version}, que está en obras. Debajo está lo que queda por resolver antes de darla por conforme; la lista completa y al día está en la [página de estado](../../conocimiento-agentico/modelo-3-en-obras.html).',
          { bloque: 'proxima' },
          { consejo: 'No adelantes en tus proyectos lo que todavía no es vigente. Cada proyecto declara en `agent-knowledge.json` la versión del modelo que cumple, y el comprobador lo juzga, si no se le indica otro con `--model`, con el `method/model.json` que lo acompaña. El idioma se elige con `--lang` o, si no se da, por el sufijo `-en` de la carpeta.' }
        ]
      }
    ]
  },

  en: {
    inicio: {
      termino: 'the term {id}', y: ' and ',
      inventario: '# No protected tests yet.\n',
      comprobacion: 'A protected test for the first requirement that uses this decision; it is named when it is written.',
      porDonde: 'Setup has finished. The person still has to ratify what was proposed; after that, the first feature is requested.'
    },
    ui: {
      completo: 'In the complete example', ampliaciones: 'A dashed border marks the optional items in the complete example.',
      siempreOrdenes: 'If the project uses root commands', sinRemoto: 'Only without a remote', carpetasEspeciales: 'Folders that retain their names at the project root',
      responsables: 'Written by', autores: { agent: 'the agent', person: 'a person' }, relacionados: 'Related items', verEnsayo: 'View the trial in the complete example',
      pagina: 'The project model · Agentic assets catalogue · hardMent',
      titulo: 'The project model', salto: 'Skip to content', barra: 'Agentic assets catalogue', planoAria: 'Plan of the model',
      explorar: 'Explore', fichas: 'Item sheets', arranque: 'Starter prompt', pestana: 'Project model', visor: 'Viewer', glosario: 'Glossary', guia: 'Explanatory guide',
      entradilla: 'Which pieces a project has, where each one lives, what data it carries, how they link up and who can change them. With a small, real project: a Celsius to Fahrenheit converter.',
      modelo: 'Model', propuesta: '3.0 · under construction', fecha: 'Date',
      aviso: '3.0 is under construction: you can use it and download it, but the independent review has not accepted it yet and some names may change.',
      enObras: '3.0 · under construction', verEstado: 'See what is left before it is accepted',
      verMigracion: 'View the prompt for migrating from 2.10 to 3.0',
      migrar: 'You can migrate projects from versions 2.10.0 and 2.10.1. Run `node tools/migrate.mjs <source-2.10> <output> <report.json>`. Choose an empty output folder and a new report file outside it. Run `node tools/check-names.mjs <output> --lang en` on the copy and review the documents that need ratifying again.',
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
      donde: { cabecera: 'in the header', inventario: 'in the inventory', tabla: 'in a table', carpeta: 'by its folder', texto: 'in the text of the test', apartado: 'in the section title', linea: 'at the end of the line', clave: 'in a JSON key' },
      quien: 'Who', rellena: 'Fills in', noSePuede: 'Not allowed', rechaza: 'What the checker rejects in a new project',
      alTerminarEstado: 'The agent leaves everything it wrote as proposed (the purpose, intention `INT-0001`, the technical decisions and the glossary terms), because ratifying is up to the person. The checker does not count how many decisions or terms there are: it accepts whatever the agent proposed. What a newly set-up project must not carry is any ratification the person has not made.',
      alTerminarRechaza: ['A name from the previous version, such as the folder `casos/`. The migrator translates them; a new project must start with the English names.', 'A change folder whose name contains a dot or spaces, such as `conversion.v2`.', 'A file shaped like a piece of the model (a requirement record, for instance) stored outside the folder it belongs in.', 'A record whose header is written in JSON instead of `key: value` lines between two `---`.'], seDeduce: 'Deduced', cuando: 'When', sinEstados: 'It has no states of its own. What it holds follows the states of the pieces inside it.', casilla: 'Each task is either pending or done.', resultado: 'A closing has no states: it records how the change ended.', firmaGlosario: 'Terms carry no signature of their own: the whole glossary is signed.', nuevo: 'new',
      leyenda: { siempre: 'initial path in this example', herramienta: 'depends on the tool', condicion: 'only when needed', propuesta: 'proposed by the agent at setup', trabajo: 'added while working' },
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
      cifras: { entidades: 'pieces', claves: 'header keys', siempre: 'paths left by setup', codigos: 'checker codes', variantes: 'checker examples' },
      herramientas: { claude: 'With Claude Code', codex: 'With Codex' },
      paso: 'Step', enlaceA: 'points to', enlaceCita: 'names the case', enlacePor: 'through', enlaceDesde: 'cites it through',
      soloProyecto: { es: 'only in a Spanish-language project', en: 'only in an English-language project' }, verPares: 'The {n} paths whose name depends on the language', verAlias: 'The {n} path aliases and the status aliases',
      nombres: 'Names of changes, capabilities and contexts', seAplica: 'Applies to', largo: 'Maximum length', reservados: 'Reserved', citaFuera: 'Decision references', reglasCuenta: 'How the counter is kept',
      prohibidaDecision: 'ratified → proposed. A ratified decision is not modified: it is replaced by another, and the retired one names its replacement in `replaced-by`.', volverA: 'Back to', volverFicha: 'Back to the full card', recienArrancado: 'Just set up', conPrimerCambio: 'With the first change', notaArrancado: 'This is how it looks when setup finishes, before any feature has been asked for.', notaPrimerCambio: 'The same project with its first change integrated. What was added while working is marked in raspberry.', seDetecta: 'Where it shows', seCorrige: 'Where to fix it', salidaEsperada: 'Expected output', verClaves: 'These are some of the keys agents invent when they have no model. The 3.0 checker does not accept them as synonyms.', aliasDeClaves: 'Header keys', aliasDeRutas: 'Paths', descargar: 'Download the materials', descargaDetalle: '{n} files, {kb} KB. It contains the 3.0 model (`method/model.json`), the labels in both languages, the templates, the example projects, the `check-names` checker, the migrator and the migration prompt.', huella: 'SHA-256 fingerprint', descargarDescrito: 'Download the full description of the model', descritoDetalle: 'What each piece and each field is for, with its identifier and whether it is required. A {kb} KB Markdown file generated from the model itself.', descritoOtro: 'Also in Spanish:',
      relDesde: 'From', relEnlace: 'Link and target', relDentro: 'inside', relDonde: 'Where it is written or how it is computed', relCuantas: 'How many',
      marcasFR: 'Highlighted: the lines where the requirement writes its links, namely the capability, the term it uses, the intention it comes from, the decision that shapes it and the code that fulfils it.',
      marcasCasos: 'Highlighted: the key that says which requirement the cases belong to, and the table rows, one per case.',
      marcasFirma: 'The header of `FR-001`. Highlighted: the status, the version, the owner and the four fields the tool filled in after the owner authorised ratification.',
      marcasGlosario: 'The example glossary. Highlighted: the signature of the whole glossary and the row for one term.',
      columna: 'Column', enElEjemplo: 'In the example', paraQue: 'What it is for', celdaVacia: 'empty',
      papeles: [
        'The preferred term: the word used in requirements, cases and conversations.',
        'The stable identifier. A requirement cites it in `uses-terms`, and it does not change even if the word does.',
        'What it means, in one sentence that sets the concept apart from similar ones.',
        'The exact name used in the code, even when it matches the identifier. Enter `-` if the term does not appear in the code.',
        'Other words accepted when reading, which point to this term.',
        'Words that must not be used for this concept. The agent warns if they appear.',
        'The term’s status: `proposed` while it is discussed, `ratified` once it is accepted and `deprecated` if it is withdrawn.',
        'The person responsible for the term.',
        'Broader terms that include this one. Leave the cell empty if there are none.',
        'Other terms it has to do with.',
        'How it is obtained from other terms, cited in square brackets.',
        'The unit it is measured in, if it has one.'
      ],
      casosGlosario: '{n} copies of the example with a requirement that cites a term that does not exist',
      tiposGrafo: { decision: 'Decision', 'decision-exception': 'Exception', 'agent-knowledge': 'agent-knowledge.json', 'case-set': 'Cases file', case: 'Case', change: 'Change', closing: 'Closing', deltas: 'Deltas', execution: 'Execution', observation: 'Observation', proposal: 'Proposal', intention: 'Intention', delivery: 'Delivery', piece: 'Piece', term: 'Term', 'code-file': 'Code', requirement: 'Requirement', capability: 'Capability', test: 'Test', 'protected-test-entry': 'Protected entry', glossary: 'Glossary', purpose: 'Purpose', plan: 'Plan', tasks: 'Tasks', logbook: 'Logbook', handover: 'Handover', finding: 'Finding', pair: 'Pair' },
      grafoAria: 'Graph of the example project: each box is a piece and each arrow a relation', pulsaNodo: 'Select a box to see all its relations, including the inverse ones.',
      deducidaPropia: 'deduced by the reader', salen: 'This piece points to', llegan: 'Pointing to this piece', ninguna: 'None.',
      relVarias: { result: 'records {n} results of', 'protects-case': 'keeps {n} approved values of' }, relVeces: '{n} relations',
      relTarjetas: '{r} relations in {t} cards', irPieza: 'Show {id} in the middle',
      todasT: 'The {g.filas} written or deduced relations, one per row and in the direction they are written', todasPie: 'Each row is one relation, read in the direction it is written. To go backwards, read it from the other end.',
      desdeCol: 'From', haciaCol: 'To', relacionCol: 'Relation', dondeCol: 'Where it is written',
      casosLinea: '{n} conformance cases', roturasLinea: '{n} randomly broken projects', sinRoturas: 'no project count', eligePieza: 'Pick a piece of the example', fueraDibujo: 'The {g.omitidas} without links of their own',
      motivos: { parte: 'It is part of {con}, and the reader credits that piece with the links written in this file.', contiene: 'It contains {con}, which does have relations.', sola: 'The model gives it no relations with other pieces: it is read whole, without links.' },
      alReves: 'backwards,', omitidasT: 'The {g.omitidas} entities without links of their own, and why', pieza: 'Piece', porQue: 'Why it has no links',
      focoNota: 'Each relation appears once, in the direction it is written, with its technical key underneath.',
      marcasRelCab: 'The real header of `FR-001`. Highlighted, the lines with its links: `capability` and `uses-terms` stand on their own, while `derives-from`, `is-governed-by` and `is-implemented-by` are lists inside `relations`, one item per line.',
      vigiladoVer: 'What a watched value is, is explained by the field',
      relFrase: { 'is-case-of': 'is a case of', requirement: 'holds the cases of', 'excepts-decision': 'is an exception to', result: 'records the result of', 'is-observation-of': 'observes', 'is-motivated-by': 'serves the intention', 'delivers-change': 'delivers the change', piece: 'applies the contract for', capability: 'belongs to the capability', 'uses-terms': 'uses the term', 'derives-from': 'derives from', 'is-governed-by': 'follows the decision', 'is-implemented-by': 'is implemented in', 'is-calculated-from': 'is calculated from', 'cites-case': 'names the case', 'protects-case': 'keeps the approved value of', 'protects-requirement': 'protects a case of', 'uses-test': 'is checked by', 'is-narrower-than': 'is narrower than', 'is-review-of': 'reviews', 'originates-from': 'originates from', 'replaced-by': 'is replaced by', 'watched-values': 'watches a value in' },
      procedencias: { auxiliar: 'auxiliary', extraida: 'extracted from the test', declarada: 'declared', deducida: 'computed' }, procedencia: 'Origin', inversa: 'Inverse', deA: 'From → to', relacionGrafo: 'Relation',
      entidadesGrafo: 'The entities in the example, by type', relacionesGrafo: 'The relations in the example',
      sinUsar: 'The model also allows {g.sinUsar} relation types this example never gets to use: {lista}.', lineas: 'lines', sitioFila: 'This is the row for this piece in the example file. Click a column to see what it requires.', sitioLinea: 'This is the line the link cites, highlighted in the example file. The fields on the left are those of the whole piece.', sitioLineas: 'These are the lines the link cites, highlighted in the example file. The fields on the left are those of the whole piece.', sitioBloque: 'This is the block for this piece in the example file. Click a field to see it inside the block.', sitioOtro: 'This is the file you chose. The keys on the left are those of this piece; click one to see what it requires.', sitioCarpeta: 'This is the folder you chose. The keys on the left are those of this piece\'s file; click one to see what it requires.', sitioInicio: 'This is how the file stands when setup finishes. The keys on the left are those of this piece; click one to see what it requires.',
      relTexto: {
        'is-case-of': 'Each case row belongs to the requirement of its file.',
        requirement: 'The cases file belongs to a requirement (key `requirement`).',
        'excepts-decision': 'An exception allows departing from a decision for a limited time.',
        result: 'The change’s closing records the result of a case.',
        'is-observation-of': 'The observation belongs to a change and records what was observed.',
        'is-motivated-by': 'The change proposal serves an intention.',
        'delivers-change': 'The delivery takes a change to another repository.',
        piece: 'The review applies a piece contract (key `piece`). It is an auxiliary link, not a relation of the model.',
        capability: 'The requirement belongs to a capability: its folder and its header both say so.',
        'uses-terms': 'The requirement uses a glossary term.',
        'derives-from': 'The requirement comes from an intention.',
        'is-governed-by': 'A technical decision shapes the requirement.',
        'is-implemented-by': 'A code file fulfils the requirement.',
        'is-calculated-from': 'A term is calculated from others.',
        'cites-case': 'The title of an active `test(...)` call starts with the case identifier.',
        'protects-case': 'The protected entry keeps the approved value of a case.',
        'protects-requirement': 'The protected entry says which requirement the case belongs to.',
        'uses-test': 'The protected entry says which test checks it.',
        'is-narrower-than': 'A term is a particular case of a more general one.',
        'is-review-of': 'The review is about a change.',
        'originates-from': 'A piece says where it comes from.',
        'replaced-by': 'A withdrawn piece says which one replaces it.',
        'watched-values': 'The requirement watches a specific value in a code file.'
      },
      familiasPregunta: { todos: 'All · completeness', ninguno: 'None · absence', vigente: 'Current · replacements', impacto: 'Impact · what a change touches' },
      seRecorre: 'How it is worked out',
      evolucionAria: 'Agreement between the two checkers for each model version, in the Spanish-language and the English-language project',
      nCasos: '{n} cases', basesNombre: { es: 'Spanish', en: 'English' }, version: 'Version', casosConformidad: 'Conformance cases', roturas: 'Randomly broken projects',
      evolucionPie: 'Exact agreement (level, identifier, path, line and code) between the two checkers on randomly broken projects neither had seen. Where the cross-checks were kept, the figure is computed from them; version 2.7.1 only left its summary.',
      visorDato: 'The viewer reads the 3.0 project and shows it. The example on this page uses {g.tipos} entity types and {g.tiposRel} relation types.',
      verArranque: 'See the starter prompt', webDato: 'Model version {v}, generated on {f}.',
      usuarios: [
        { id: 'check-names', titulo: 'The checker', texto: 'It checks each document against the model and verifies links, signatures and protected test records. The agent can run it after each change.' },
        { id: 'viewer', titulo: 'The viewer', texto: 'It reads the 3.0 project and draws it, so it does not have to interpret each project in its own way. Its format also has room for watched values: the specific numbers a requirement promises, such as a cap or a price. The program you download today to read the project does not collect them yet.' },
        { id: 'templates', titulo: 'The templates', texto: 'The download includes {u.plantillas} for each language: those for the records you write most often, such as the intention, the requirement, the cases or the decision, and those for the project’s shared documents, such as the constitution, the architecture, recovery or the integration policy. The full list is below. Records that are not on it do not have a template yet.' },
        { id: 'migrator', titulo: 'The migrator', texto: 'It converts a copy of the project to the 3.0 naming scheme. Its report identifies text to review and documents that need fresh ratification.' },
        { id: 'diagram', titulo: 'The diagram generator', texto: 'It reads record types and relationships from the model and draws the connections. You can follow a link without looking through each file.' }
      ],
      proximaGrupos: { decidido: 'Decided for the next version', pendiente: 'Still to be fixed', propuesto: 'Proposed, not yet decided' },
    },
    preguntas: {
      todos: { rutas: ['From the term `{termino}`, following `uses-terms` backwards, to the requirements that declare it.'], pregunta: 'Which requirements use the term `{termino}`', cabeza: 'Requirements that use {termino}: {n}' },
      ninguno: { rutas: ['From all decisions: first a filter on `status: ratified`, then a text search for “round” in each file. This query follows no relation.',
        'From each `ratified` term: whether no requirement reaches it through `uses-terms`.', 'From each `ratified` decision: whether no requirement reaches it through `is-governed-by`.',
        'From each current requirement: whether any of its `uses-terms` or `is-governed-by` is `deprecated`.'], pregunta: 'Is there any current decision about rounding?', patron: '\\bround', vigentes: 'Ratified decisions searched: {n}', noHay: 'None of the ratified decisions contains “round”.', siHay: 'They contain “round”: {lista}', limite: 'This is a text search, not a relation: a decision saying “keep two decimal places” would slip through.', otras: 'Separately, what nobody uses or what rests on something withdrawn',
        huerfanos: 'Ratified terms no requirement uses: {n}{lista}', sinCita: 'Ratified decisions no requirement cites: {n}{lista}', apoyados: 'Current requirements resting on something withdrawn: {n}{lista}' },
      vigente: { rutas: ['From `{id}`, through `replaced-by`, from replacement to replacement until one has none.', 'From the requirements: which ones reach `{id}` through `is-governed-by`.'], pregunta: 'What replaces `{id}`, and who still points to it', cadena: 'Chain of replacements: {cadena}', vale: 'Current: {id}', ninguna: 'Current: none', apuntan: 'Requirements that point to {id}: {n}' },
      impacto: { rutas: ['From `{fichero}`, following `implements`, to its requirements.', 'From each requirement, following `has-case`, to its cases.', 'From each case, following `is-cited-by-test`, to the tests that name it.',
        'From each case, following `protects-case` backwards, to its protected entries.', 'From each requirement, through `watched-values`, to the values it watches in `{fichero}`.'], pregunta: 'If I change `{fichero}`, which requirements, cases and tests does it touch', cabeza: 'Requirements to review if {fichero} changes: {n}', caso: 'Case {caso}, checked in {pruebas}', casoSinPrueba: 'Case {caso}, with no test naming it', protegido: '; protected in {donde}', vigilados: 'Watched values in that file: {lista}', sinVigilados: 'No watched values in that file (`watched-values: []`).' }
    },
    tipos: { text: 'text', person: 'person', date: 'date', integer: 'whole number', hash: 'commit hash', 'content-hash': 'content fingerprint', fingerprint: 'fingerprint', 'sha256-hex': 'hexadecimal sha256', path: 'path', id: 'identifier', list: 'list', enum: 'one of', empty: 'empty', object: 'object', location: 'location', references: 'references', entries: 'entries', values: 'values', expression: 'calculation', decimal: 'decimal', section: 'section', table: 'table', any: 'no type set', boolean: 'yes or no' },
    codificaciones: { respuesta: 'response in the conversation', ficha: 'record', tabla: 'table', listaYaml: 'YAML list', listaDeTareas: 'task list', json: 'JSON', documento: 'document', fichero: 'any file', bloques: 'blocks and blank lines' },
    entidades: {
      case: { nombre: 'Case', resumen: 'One example of a requirement, with its own identifier: the input and the expected result.' },
      term: { nombre: 'Term', resumen: 'A business word with a single meaning within its context. It lives as a row in the glossary.' },
      'code-file': { nombre: 'Code file', resumen: 'A file under `src/` that a requirement declares as its implementation.' },
      purpose: { nombre: 'Purpose', resumen: 'Why the application exists, who it is for and what its limits are. There is one per project.' },
      intention: { nombre: 'Intention', resumen: 'A request from the person, in their exact words, with who made it and when it arrived.' },
      capability: { nombre: 'Capability', resumen: 'A folder in `specs/` that groups the requirements on one topic.' },
      requirement: { nombre: 'Requirement', resumen: 'A rule with a single SHALL, with a version, an owner and links to what it comes from and what fulfils it.' },
      'case-set': { nombre: 'Cases', resumen: 'The examples for a requirement, one per row: input and expected result.' },
      glossary: { nombre: 'Glossary', resumen: 'The business words: one term per row and one table per context.' },
      decision: { nombre: 'Decision (ADR)', resumen: 'A technical decision: context, options, what was decided and how it is checked.' },
      change: { nombre: 'Change', resumen: 'The folder where a modification is prepared, with its documents: proposal, deltas, plan, tasks, closing, execution and observed behaviour.' },
      proposal: { nombre: 'Change proposal', resumen: 'Why something changes, its scope and which intentions it serves.' },
      deltas: { nombre: 'Deltas', resumen: 'The requirements the change adds, modifies, removes or renames.' },
      plan: { nombre: 'Plan', resumen: 'How the change will be made. A free-form document with its title.' },
      tasks: { nombre: 'Tasks', resumen: 'One line with a tick box per task and, at the end, the requirements it fulfils.' },
      closing: { nombre: 'Closing', resumen: 'The evidence from the tests, with the result for each case, and what is still open.' },
      execution: { nombre: 'Execution', resumen: 'The execution evidence written by the test program, with the plan, the integrated tree and every run; a change cannot be integrated without it.' },
      test: { nombre: 'Test', resumen: 'A file in `tests/` that names in its text the cases it checks.' },
      'protected-test-entry': { nombre: 'Protected test', resumen: 'A test recorded in the inventory with its approved value: what already works cannot stop working without anyone noticing.' },
      contract: { nombre: 'Contract', resumen: 'The application’s interfaces, each in the standard format for its kind.' },
      handover: { nombre: 'Handover', resumen: 'What is approved, what is pending and where we left off, so another session can carry on.' },
      logbook: { nombre: 'Logbook', resumen: 'One entry per session: what was asked, what we decided and what we assumed.' },
      review: { nombre: 'Review', resumen: 'What a reviewing agent found in a piece: scope, findings, term pairs and questions, on a fixed commit.' },
      observation: { nombre: 'Observation', resumen: 'The behaviour the code already has before it is specified, with the evidence of each row.' },
      'term-mappings': { nombre: 'Correspondences', resumen: 'Term pairs compared without going through a review.' },
      'change-summary': { nombre: 'Change summary', resumen: 'What an agent says in the conversation about the working copy, checkable against Git.' },
      'piece-contract': { nombre: 'Piece contract', resumen: 'Which finding types a piece emits, in what order, what it must not touch and how it covers its source.' },
      experiment: { nombre: 'Experiment', resumen: 'A test with a hypothesis, variants, bench and conditions, with its material pinned by a fingerprint so it can be repeated.' },
      'decision-exception': { nombre: 'Exception', resumen: 'The permission, with an expiry date and a person who ratifies it, to depart from a decision without changing it.' },
      delivery: { nombre: 'Delivery', resumen: 'What is handed to another repository: the files with their owner, the checks that were run and each owner\'s approval.' },
      'agent-knowledge': { nombre: 'agent-knowledge.json', resumen: 'The language, the model version, the identifier counter and the catalogue pieces installed.' },
      'folder-note': { nombre: 'Folder note', resumen: 'The file that opens each model folder and says in one line what it holds.' },
      'code-file': { nombre: 'Application code', resumen: 'What the model leaves free: `src/` and whatever you need.' }
    },
    secciones: [
      {
        id: 'para-que', titulo: 'What the model is for', corte: 1, muestra: ['dosAgentes', 'cifras'],
        muestraExtra: [
          { h: 'Where to start, depending on how you work' },
          { lista: [
            '**If you hand the work to an agent**, follow the example from intention to test, the section on who approves and the one on the graph. The agent follows the model; you decide what gets ratified, check with one command that everything is in its place and ask the project what each change touches.',
            '**If you build with an agent without reviewing every line**, look at what setup leaves behind and how the project is checked. This will help you spot what’s missing and ask the agent to fix it.',
            '**If you are new to programming**, read the glossary section and open the piece explorer: the glossary shows you how to name things the same way as the rest of the project, and the explorer shows every real file in the example, field by field, with its type, when it may be empty and which rules it follows.'
          ] },
        ],
        texto: [
          'Ask two agents for the same temperature converter and both will build it, but each will store the requirements, decisions and tests in its own way. One will open every requirement with a header (a few lines of data between two `---` at the top of the file) and put `estado: ratificado` and `decide: Ann` in it; the other will prefer a JSON object with `aprobadoPor`. Neither is wrong, because nobody told them which keys to use or where to put them. The trouble comes later, when a person, another agent or a program tries to read the project and cannot find what it is looking for.',
          'The project model closes that gap. It specifies which pieces exist (requirements, cases, decisions, changes, tests and others: {modelo} entities in all), where each one is stored, what data it carries, with which key and in which order, how it relates to the others and who can change its state. With that, two projects built by different agents read the same way, and the tools that review them do not have to guess.',
          'Everything is in one file, `model.json`, which comes with the materials and which people and programs both read. One of those programs is the checker, `check-names`, which goes through the project and reports any piece that is not where it should be or is missing some data. It comes with the materials, so nobody has to write it. The conformance cases, which would verify that another checker does the same, are planned for 3.0 and have not been published yet.',
          'This page explains it with a very small project, a Celsius-to-Fahrenheit converter, so that your attention goes to the method rather than the application. If we enter 0 °C, we expect 32 °F, and that is all you need to follow the whole example.',
          { nota: { titulo: 'What the model does not fix', texto: ['{contenido}', 'You choose the language and structure of your application. The checker looks for an active `test(...)` call whose name starts with the full case identifier. It compares the values it can read and tells you if any still need checking.'] } }
        ],
      },
      {
        id: 'arranque', titulo: 'How a project is organised at the start',
        texto: [
          'Open the folder in your agent and paste the [starter prompt](../arranque/) (P-142). If the folder is empty, describe what you want to build. If it contains an application, the agent carries on from what you have. Either way, it divides the work into cards, shows you what is missing and you decide what to improve. The guide to the method and the guide for applications that already exist (P-143) give the detail of each step and come in the package of materials.',
          'The tree illustrates the structure of model 3.0 using the converter templates. Your first version may contain different files. The example shows {siempre} initial paths, including the purpose, the first intention (`INT-0001`) and the glossary. The proposed decision brings the total in the diagram to {inicio} files. The download includes the model and the templates. Without Git, the checker accepts a project containing just `intentions/purpose.md`, `docs/glossary.md` and `tests/protected-tests.yaml`. You still need to check with the agent that the project reflects your request.',
          'The tree starts as it is when setup finishes: `specs/`, `cases/` and `tests/protected/` hold only their note, and there is no code yet. The “With the first change” button shows the same project after its first change has been integrated, with requirement `FR-001`, its cases, its test and the archived change folder. The technical decision is not new: the agent already proposed it at setup, and what changes is its status, which goes from proposed to ratified. Files with the name of their piece beside them open in the piece explorer when you select them.',
          { h: 'Closed folders and open folders' },
          'A closed folder only holds the model’s files and its note. If the agent leaves some loose notes in `specs/`, the checker flags them, because any other file there confuses whoever is looking for requirements. A file in `docs/` with no recognised role may raise `name-040`. Put release notes in `docs/releases/{version}.md` and scenarios in `tests/*.feature`. The checker skips `docs/model/` and `throwaway/`.',
          { bloque: 'cerradas' },
          { h: 'What depends on the tool' },
          'The agent’s instructions, its skills and its hooks live in different places depending on whether you work with Claude Code or Codex. If you have both `AGENTS.md` and `CLAUDE.md`, record each skill once under `.agents/skills/` (`name-053`). Record each hook at its installation path.',
          { bloque: 'excepciones' },
          { h: 'The checker and root commands' },
          { bloque: 'ordenes' },
          { h: 'Optional documents' },
          'A converter already in use may need tests to record how it rounds values today. If the team agrees a different rule, it will specify the cases and decide which tests to protect. Select an item to see how the complete example documents it.',
          { bloque: 'documentos' },
          { h: 'How things stand when setup finishes' },
          { bloque: 'alTerminar' },
          { consejo: 'When the agent says setup is finished, run the check command before asking for anything else. If it exits with 0, the checker has found no errors of form; check too that the purpose, the intention and the glossary you expected are there before asking for features.' },
          { nota: { titulo: 'Names are in English', texto: ['3.0 has a single set of names, in English and hyphenated: the glossary is `docs/glossary.md`, a change’s closing is `closing.md` and header keys are written the same in every project (`status: ratified`), because those are what programs read.', 'The language declared in `agent-knowledge.json` changes only what people read: the text of the records, the section titles and the table columns.'] } },
          { nota: { titulo: 'If you come from Kiro, OpenSpec, Spec Kit or an earlier version of the model', texto: ['The 3.0 checker expects the paths and keys defined in the model. You can only migrate projects from versions 2.10.0 and 2.10.1. Run `node tools/migrate.mjs <source-2.10> <output> <report.json>` with an empty output folder and a new report file outside it. Read the report and check the copy with `node tools/check-names.mjs <output> --lang en`. If you are switching from another tool, ask the agent to use the 3.0 paths and keys for each record, then check the result.'] } },
          { bloque: 'migracion' }
        ],
        muestra: ['arbol'], restoAncho: true
      },
      {
        id: 'recorrido', titulo: 'From intention to test',
        texto: [
          'Let’s follow the request from Ann Parker, who wants to convert degrees Celsius to Fahrenheit, through to the test that checks the result. Each step is a real file in the project, with the exact line, and above each one is the piece of data that links it to another piece. It is not always the previous step: the requirement, for instance, points to the intention, not to the proposal.',
          'Three pieces are easy to mix up at first. Requirement `FR-001` states the general rule: when the person gives a temperature in degrees Celsius, the system SHALL return it in Fahrenheit. The cases make it concrete with examples that have an input and an expected result, and `FR-001-C01` says that 0 °C must give 32 °F. The test is code that runs: it calls the function with 0, compares what comes back with 32 and fails if they differ.',
          'The purpose says why the application exists. The intention keeps Ann’s request as it arrived, who made it (`requested-by`), when it arrived (`received-at`) and the `ticket`, if there is one. The change proposal cites that intention and sets out the scope. The requirement lives in `specs/conversion/`, because it belongs to the `conversion` capability, and its header says which intention it comes from (`derives-from`), which technical decision shapes it (`is-governed-by`) and which code file fulfils it (`is-implemented-by`). The cases file names its requirement in `requirement`, the test in `tests/protected/` names the case in its description, and the protected tests inventory keeps the approved value. Finally, the change’s closing has a table with each case, its test and the result, and records in its header the commit (the version saved in Git) at which it was checked.',
          'Notice what is missing: the requirement’s header does not list its cases or its tests. Cases are found by file name (`cases/FR-001.md` belongs to `FR-001`) and tests by the identifier at the start of the title of an active `test(...)` call. That way the agent never has to keep the same fact in two places, and cannot forget to update one of them.',
          { bloque: 'fragmentos' },
          'To find the code affected by a requirement, look at `is-implemented-by` in its header; to find out why it was built that way, follow `is-governed-by` to the decision, whose “How it is checked” section says which test guards it.',
          { consejo: 'When you review an agent’s work, start with the change’s closing. The “Results by case” table tells you which case was checked by which test and and with what result; the header’s `commit` key, on which version, and the “What no test checks” section tells you where to look more carefully.' }
        ],
        muestra: ['recorrido']
      },
      {
        id: 'ontologia', titulo: 'How the project identifies each item',
        texto: [
          'So far we have handled the pieces. For a person, an agent and a program to talk about them without mixing them up, they also need a shared vocabulary: what each thing is, what it is called and how it differs from something similar. That is called an ontology, and in the model it comes down to four rules that are checked.',
          { h: 'Identity is not the title' },
          'Requirement `FR-001` is titled “Convert Celsius to Fahrenheit”. If someone changes the title tomorrow, it is still `FR-001`, and everything that cites it (its cases, its tests, the tasks of a change) still points to the right place. The same goes for decisions and terms.',
          'Numbers are not made up by looking at folders. `agent-knowledge.json` stores in `sequences` the highest number issued in each sequence, and the next one is that plus one. If a record is deleted, its number is never used again, and a retired case leaves a gap in the numbering rather than lending its number to another.',
          { bloque: 'secuencias' },
          { bloque: 'cuenta' },
          { consejo: 'Always take the number from `sequences`, and raise the counter in the same commit that creates the record. If two branches work out the number by looking at the folders, both will end up using the same one.' },
          { h: 'One term, one meaning' },
          'Every business word has a row in the glossary, with an identifier (`celsius-degree`) that is unique across the whole glossary. The checker watches that identifiers and terms are not repeated; making sure a word does not appear as a synonym for two things is up to whoever writes the table. The next section explains the glossary column by column.',
          'Names without a number follow a rule of their own. A capability (`conversion`), a change (`basic-conversion`) or a glossary context (`general`) is written in lower case, with hyphens and within a fixed length, and some words are reserved because they are already model folders.',
          { bloque: 'nombres' },
          { h: 'Written relations and computed relations' },
          'Each link is written in one place only: in the record where the relationship is first established. Each requirement identifies the intention it came from, and the intention does not repeat which requirements arose from it; to find them we can look them up in the requirement records, which is what the program reading the project does. In the table, solid arrows are written links and dashed ones are computed. Further down, in the graph section, you can walk through the same project piece by piece, with its written relations and the ones the reader computes.',
          { bloque: 'relaciones' },
          { h: 'States with a signature' },
          'Requirements, cases, decisions, terms, change proposals, the purpose and intentions are pieces someone has to approve. They share `proposed` and `ratified`, but not all of them allow the same: requirements, cases, decisions and terms can become `deprecated`, while the purpose, intentions and proposals cannot be retired. Other pieces have states of their own: an exception can become `expired`, an observation stays `proposed` and an experiment goes through `planned`, `done` or `abandoned`. The signature of a ratification is four `ratified-*` fields; the person decides and the tool writes them. The section on who approves explains it below.'
        ],
        muestra: []
      },
      {
        id: 'glosario', titulo: 'The project’s words: the glossary',
        texto: [
          'A project talks about its business with a few words that turn up everywhere: in the person’s request, in requirements, in cases, in tests and in names in the code. The converter has three (degree Celsius, temperature in Celsius and temperature in Fahrenheit), and they are still worth pinning down. If one agent writes `celsius` in a function, another writes `tempC` in the next one and a third talks about degrees centigrade in a requirement, whoever opens the project six months later will not know whether those are three things or one.',
          'The glossary solves this the way a small thesaurus does. Each row is a concept and gives its preferred term, its identifier, its name in the code, the synonyms accepted when reading and the words that must not be used. It also carries the term’s status and its owner, and the whole glossary is signed like any other approved piece. The identifier is what requirements cite in `uses-terms`: if people later prefer to say “degree centigrade”, the word in the “Term” column changes and `celsius-degree` stays the same, so no link breaks.',
          { bloque: 'glosarioFila' },
          { h: 'Why it stops two agents calling the same thing by different names' },
          'An agent does not remember what another session chose: it works out names from whatever it has in front of it. If the glossary is in the project and its introductory paragraph tells the agent what to do, the outcome changes. What is worth asking for is that, when a request contains a synonym, a word from “Avoid” or an undefined term, the agent does not pick one on its own: it points it out and asks. This is a working habit for the agent, which no program checks.',
          { bloque: 'glosario' },
          'Each `##` section of the glossary represents a context and has its own table. The converter has just one, `general`. Use the identifier on its own in the table and in `uses-terms`. The context prefix is reserved for references from another context. The checker does not yet accept it in either place. The reference `{cita.ejemplo}` is for a decision. {cita.regla}',
          { h: 'What the checker checks' },
          'The checker does not judge whether a definition is good; the person who signs decides that. It checks the structure of the glossary, so that it can be read without guessing: that the table has the model’s columns, that no required cell is empty, that every identifier matches its pattern and that every term a requirement cites exists. Below are the codes it can give and some copies of the example in which a requirement cites a term that does not exist (and, being changed, no longer matches its signature), to see what the checker reports.',
          { bloque: 'glosarioComprueba' },
          { h: 'What comes next: using the glossary at the moment of naming' },
          'Today the glossary is consulted mainly when writing requirements. The proposals below aim to have it used when writing code as well, which is where a badly chosen name shows most. None of them is in force yet: they are the next step being prepared.',
          { lista: [
            '**Check before naming.** A skill, [[skill:nombrar]] (naming), would have the agent look in the glossary before naming a function, a table, a field, an event or a file that refers to the business. If the name exists, it uses it; if it is a synonym, it writes the preferred term; if it is an “Avoid” word or a withdrawn name, it warns and suggests the right one; and if it does not exist, it proposes a new row with status `proposed` instead of quietly inventing one.',
            '**A naming gate.** A cheap command, with no language models, that looks for “Avoid” words and withdrawn names in records and code. It would start as a warning and become an error when the team decides.',
            '**One more column, “Class”.** It would say what kind of thing each term is (an entity, a value, a state, an event…). Together with “Broader”, which 3.0 already has, it would help the agent warn when the general word is used where the specific one was meant.',
            '**The organisation’s vocabulary.** When several teams share words, a common vocabulary (`vocabulario-sdd/1`) would let each project cite its terms as `context:id` without copying the definition. It is under review and its adoption has not been decided.'
          ] },
          { consejo: 'When you ask for a feature, use the glossary’s words rather than their synonyms. If the agent answers with a word that is not there, ask it to propose the row before going on: it is easier to discuss a name in a table than to change it later in ten files.' }
        ],
        muestra: ['glosarioFichero']
      },
      {
        id: 'grafo', titulo: 'The project as a graph you can query', ancho: true,
        texto: [
          'So far we have looked at files, but what really matters is how they relate. The generator of this page goes through the example project and returns it as a graph: each piece is a node and each link an edge, with its type and the file where it is written. In the converter it finds {g.entidades} entities and {g.relaciones} relations, and everything you see in this section comes from that reading.',
          'The example contains {g.declaradas} declared relationships, such as those in the header of `FR-001`, and {g.deducidas} extracted from tests. The reader extracts `cites-case` from the identifier at the start of the title of an active `test(...)` call. It also calculates {g.inversas} inverse relationships. For example, following `derives-from` backwards tells us which requirements came from each intention. The diagram adds {g.auxiliares} supporting links based on `requirement`, `capability`, `piece` and `result`. Each row shows the link in its original direction.',
          { bloque: 'relacionesCabecera' },
          { h: 'One piece and its neighbours' },
          'Below, the requirement sits in the middle. On one side are the pieces that point to it and on the other, the ones it points to, each relation put in plain English with its technical key underneath. Select any neighbour, or pick another piece from the list, and it moves to the middle.',
          'The list above has the {g.dibujadas} entities with at least one link plus the code file, which the model declares as an entity (`code-file`) but has no card of its own: it is where `is-implemented-by` points. Below it are the other {g.omitidas}, which have no links of their own. At the end of the view is a table of the {g.filas} relations, one per row.'
        ],
        bloques: ['grafo'],
        despues: [
          { h: 'Which entities and relations come out' },
          'Everything the model identifies counts as an entity: each piece file and, inside some files, each row with an identity of its own, such as a case in the cases table, a glossary term or an entry in the protected tests inventory. Relations carry the name the model gives them: some are written in a record’s header (`derives-from`, `is-governed-by`, `is-implemented-by`, `uses-terms`) and others are read from a table, the inventory or the text of a test.',
          { bloque: 'grafoVocabulario' },
          { h: 'Questions a text search answers badly' },
          'A typed graph lets you ask things that come out wrong or half-answered when you search the files for words. We group them into families, and each one has below its real answer about the converter, computed with the reader when this page was generated. The answers are short because the example is small; in a project with a hundred requirements the queries are the same.',
          { lista: [
            '**All.** Which requirements use a term. Searching the text for “Celsius” also finds titles, the glossary and comments; following `uses-terms` gives exactly the requirements that declare it.',
            '**None.** Whether there is any current decision on a topic, or anything ratified that nobody uses. The graph answers the second part: it knows which terms and decisions are ratified and who cites them. The first part it answers only halfway. The graph gives the current decisions, but no key says what each one is about, so the answer filters the ratified ones and then searches their text for “round”. A decision that said “keep two decimal places” would slip through.',
            '**Current.** What replaces a decision and who still points to the old one. The chain is followed through `replaced-by`, even if the new decision has a different title.',
            '**Impact.** If a code file changes, follow `implements` to the requirements it meets, `has-case` to their cases and `is-cited-by-test` to the tests that check them.'
          ] },
          { bloque: 'preguntas' },
          { consejo: 'Before asking an agent to change a code file, ask it for the list of requirements and cases that depend on it, following `is-implemented-by` and each requirement’s cases. If the list comes out empty for a file that really does something, look into it: some record may be missing its `is-implemented-by`, though it may also be a helper file that no requirement needs to name.' }
        ]
      },
      {
        id: 'piezas', titulo: 'What each piece holds and where it is kept', ancho: true,
        texto: [
          'Here are the explorer’s {entidades} cards with the real file from the example project. The model declares a few more entities: cases and terms are shown inside the card that contains them, and the code file only appears in the diagrams. Choose one from the list or from the contents on the left and the four views change together: the record with its fields, the folder where it lives, its relations with the others and the states it goes through. Select a field in the record to see its line in the file, or a file in the tree to jump to its piece; if you move from piece to piece through their relations, the button at the top takes you back to the previous one.',
          'Compare three different forms. A requirement is a record: a header with fixed keys, a title and a paragraph with the rule. Cases are a record with a table, because they are many examples with the same columns. Tasks are a list of lines with tick boxes, because they are ticked off one by one. Each form follows from how the piece is used and how a program reads it.',
          'When reading a header, tell three situations apart. An empty list is written `[]`: in the example requirement, `watched-values: []` says it watches no particular value. An empty key is written with nothing after the colon, as in `test-exemption:`, and is only allowed in fields that accept it, which carry the ∅ mark in the record. A missing key is something else, and as a rule it is an error (`name-026`): header keys are written in the model’s order even when they have no value. Only a few may be left out, such as `origin` in a proposal or the scope keys of a decision.'
        ],
        bloques: ['explorador', 'formas']
      },
      {
        id: 'aprobacion', titulo: 'Who approves, and how approved things change',
        texto: [
          'The agent proposes and the person ratifies. The pieces that need approval (those with the state machine from the previous section) start as `proposed` when the agent writes them; the plan, the tasks, the tests or the logbook have no such state. Only the person decides that a piece moves to `ratified`; a ratification tool then writes the signature (the pilot’s is not in the download yet): `ratified-by` (who), `ratified-at` (when), `ratified-commit` (the commit holding the approved content) and `ratified-content` (the fingerprint of that content, a digest that changes if any letter changes). Each record’s owner (`owner`) is always a person.',
          'With the signature, anyone can later check that what was approved has not changed: `check-names` computes the fingerprint again and compares it, and also looks in the Git history to see that the signed commit holds that text. The fingerprint is computed over the whole file, with the values of the `ratified-*` fields left empty and `status` normalised, so any other difference, even a typo, means ratifying again. Checking against history needs Git: without it, the checker warns that it could not do so (`name-047`, `name-094`). The converter uses fictitious commits, so its `.sin-comprobar-git` file exempts the example from this check. Decisions have no version: a ratified decision is not modified, it is replaced by another.',
          'This is how the header of `FR-001` looks after Ann Parker approved it: `status: ratified`, version 1, her as owner and the signature fields with the commit holding the approved text.',
          { bloque: 'firmaFR' },
          { bloque: 'firmas' },
          { h: 'Changing something already approved' },
          'Suppose Ann wants to see results with two decimal places. Requirement `FR-001` is ratified, so the agent leaves it alone: it opens a change folder, say `changes/two-decimals/`, with a proposal that cites the intention, a plan, some tasks and a `deltas.md`. A delta describes what the change does to a requirement (adds, modifies, removes or renames it), and here `FR-001` appears under “Modified” with its new and previous versions. While the change is open, the record in `specs/` stays ratified at version 1, and that is the one that counts. When the tests pass, the closing records the evidence, the change is archived and Ann ratifies the new version.',
          { bloque: 'cambio' },
          'A delta’s status is not written anywhere; it is deduced. While the change is open, the delta has the same status as the proposal, `proposed` or `ratified`; once the change is archived, it becomes `integrated` or `abandoned` depending on how it ended. The change, in turn, is open or archived depending on where its folder is. As none of this is written by hand, it cannot go out of date.',
          { bloque: 'deducidos' },
          { h: 'Retiring without deleting' },
          'What is ratified is neither deleted nor rolled back at an agent’s say-so. The one exception provided for is migration, which may withdraw a signature and records it in `migration/firmas-retiradas.json`; that signature cannot be reused. A requirement or a decision that is no longer useful becomes `deprecated`, recording who retired it, when, why and, if it had been ratified, what replaces it (`replaced-by`, or `none`). A “superseded” decision is exactly that: a `deprecated` decision with `replaced-by`.',
          { consejo: 'If a diff shows the agent writing `ratified` or filling in the `ratified-*` fields on its own, reject it. Ratifying is the person’s decision, and the tool writes the fields when they ask for it.' }
        ],
        muestra: ['estados']
      },
      {
        id: 'comprobacion', titulo: 'How the project is checked', ancho: true,
        texto: [
          '`check-names` reads the project and writes one line for each problem it finds: the level (`error` or `warning`), a stable code that names the rule that was broken, the path and an explanation. It exits with 0 if there are no errors and with 1 if there are any; warnings do not change the exit code, and it exits with 2 if it could not finish.',
          'The converter passes the check in both languages. In English there is one warning because the experiment material is missing (`name-062`). In Spanish there is a second warning because the glossary mentions an old path (`name-042`). In the faulty version we removed `FR-001-C02` from the test title on line 9 of `tests/protected/FR-001.mjs`. The checker flags `tests/protected-tests.yaml` because its entry points to a test that no longer identifies the case (`name-027`). To fix it, put the identifier back at the start of the test title.'
        ],
        bloques: ['demo'],
        despues: [
          { h: 'Protected tests work like a ratchet' },
          'A ratchet is a mechanism that lets you move forward and stops you slipping back, like the one in a ratchet spanner. Protected tests do that for functionality: each protected case is recorded in the inventory with the value that was approved (32 for 0 degrees), the requirement’s version and the test that checks it. You can add cases and new features, but the checker flags three things: a ratified case with no inventory entry and no exemption, a test that stops naming its case and an inventory value that differs from what the case says. Exemptions are dated, and unless it is given the reference date (`--date`) it warns that it has not checked whether they are still in force (`name-052`). What already worked is not lost along the way without anyone noticing.',
          { bloque: 'dientes' },
          { h: 'What the checker does not know' },
          'A correct structure does not guarantee a correct formula. `check-names` looks at form, at whether the pieces agree with each other and at whether signatures match the Git history where there is one; it does not run the tests. To know whether the converter converts correctly you have to run them.',
          { bloque: 'codigos' }
        ]
      },
      {
        id: 'conformidad', titulo: 'How we know the checker works', ancho: true,
        texto: [
          '3.0 ships the checker already written, `check-names`, together with the model, the templates and the example projects. There are tests prepared, copies of the example with a defect added on purpose, but the conformance suite that would verify that a second checker, written by another agent, reads the model the same way has not been published yet, and no independent validation has been carried out.',
          'The rounds in which two agents write their checkers without seeing each other’s and compare their answers are also planned and not yet published for 3.0. Until then, that is exactly what under construction means: you can use it, but we have not accepted it yet.',
          { bloque: 'descarga' },
          { consejo: 'If you inherit a version 2.10 project, run it through the migrator before checking it and review by hand whatever it points out.' }
        ],
        bloques: []
      },
      {
        id: 'quien-usa', titulo: 'Who uses the model', ancho: true,
        texto: [
          'The model lists {u.usuarios} programs that read it. By using the same version of `method/model.json`, they can interpret the files the agent writes consistently.',
          { h: 'Where to find your application’s value map' },
          'When the agent compares the application with the value map, it records the starting point, evidence and your decisions in `docs/value-map.json`. The H-10 hook uses this record and the value definitions to update `docs/value-map.html`. Open the page in your browser to compare the two stages and see what was checked, what was ruled out and why, and what still needs your answer.',
          'These two files belong to the review and sit outside the example tree. [See a project value map](/conocimiento-agentico/mapa-de-activos.html?lang=en#in-a-project).'
        ],
        bloques: ['usuarios']
      },
      {
        id: 'proxima', titulo: 'What remains before conformity can be confirmed', ancho: true,
        texto: [
          'This page shows version {version}, which is under construction. Below is what is left to settle before it is accepted; the full, up-to-date list is on the [status page](../../conocimiento-agentico/modelo-3-en-obras.html).',
          { bloque: 'proxima' },
          { consejo: 'Do not bring into your projects anything that is not yet in force. Each project declares in `agent-knowledge.json` the model version it follows, and the checker judges it, unless given another with `--model`, against the `method/model.json` that comes with it. The language is chosen with `--lang` or, failing that, by the `-en` suffix of the folder.' }
        ]
      }
    ]
  }
};
