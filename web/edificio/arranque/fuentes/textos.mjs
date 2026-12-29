// Textos de la página «La petición de inicio», en castellano y en inglés británico.
// Solo prosa y rótulos. El texto de la petición, sus bloques, capacidades, piezas, ficheros y comprobaciones los pone
// build/arranque-pagina.mjs desde peticion.md, el catálogo, modelo.json y fuentes/bloques.mjs.
//
// Marcas dentro de un texto: `código` y **negrita**. {version}, {modelo}, {bloques} y {capitulos} se sustituyen
// por sus valores. Un elemento de «texto» puede ser un párrafo, { h: título }, { lista: [...] }, { consejo: texto }
// o { bloque: nombre }, con los bloques que pinta la página.

export const TEXTOS = {
  es: {
    ui: {
      pagina: 'La petición de inicio · Catálogo de activos agénticos · hardMent',
      titulo: 'La petición de inicio', salto: 'Saltar al contenido', barra: 'Catálogo de activos agénticos',
      explorar: 'Explorar', fichas: 'Fichas', pestana: 'Petición de inicio', modelo: 'Modelo del proyecto', visor: 'Visor', glosario: 'Glosario', guia: 'Guía explicada',
      entradilla: 'Sirve para empezar una aplicación, para mejorar una que ya funciona y para seguir donde lo dejaste, también si arrancaste con la petición del libro. El agente mira la carpeta y te dice qué caso ha encontrado.',
      version: 'Versión', estado: 'Propuesta en revisión', modeloSello: 'Modelo', enObras: 'en obras', catalogo: 'Catálogo',
      idioma: 'Idioma', indice: 'En esta página', menu: 'Índice', capitulosMenu: 'Bloques de la guía',
      breveTitulo: 'Empezar o continuar una aplicación', copiarBreve: 'Copiar P-142',
      breveTexto: 'Abre la carpeta en Claude Code o Codex y pega la petición. Si está vacía, describe al final qué quieres construir. Si ya hay una aplicación, puedes dejar el final en blanco o contar qué te preocupa. Mientras contestas a sus preguntas, el agente prepara el proyecto con el paquete de materiales. Después reparte el trabajo en tarjetas pequeñas, en un tablón que dice qué está en curso, qué espera tu respuesta y qué ha terminado.',
      mapa: 'Ver el antes y el ahora de un proyecto', paquete: 'Descargar el paquete del mapa',
      revision: 'Si aceptas, la skill S-mapa-valor guía al agente planta por planta. Con tu permiso se instala el control H-10. Cada vez que el agente quiere terminar, H-10 mira qué queda abierto y le pide seguir. Antes de dar algo por hecho ejecuta las pruebas del proyecto; si fallan, no lo acepta. Si el agente no cierra nada nuevo en cinco intentos seguidos, H-10 le deja terminar y te avisa de lo que queda sin cerrar. Los demás puntos quedan comprobados con su prueba, descartados con motivo o pendientes de tu respuesta. H-10 no puede saber si el agente ha revisado a fondo: por eso conviene que leas el resultado. El control actualiza `docs/value-map.html` en tu proyecto.',
      recorridoAlt: 'El recorrido completo: pides tu aplicación, la pruebas, el agente te enseña qué falta, tú decides y lo completa',
      recorridoPie: 'Cuando la aplicación funciona, el mapa de valor te muestra qué falta. Tú decides si quieres mejorar todo, una parte o nada.',
      leerMetodo: 'Leer los 17 bloques de la guía del método',
      entender: 'Ver cómo trabaja el método', copiado: 'Petición de inicio copiada.',
      copiarBloque: 'Copiar bloque', bloqueCopiado: 'Bloque {n} copiado.', copiaFallo: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.',
      vistaLimpia: 'La petición',
      leyendaLibro: 'En verde, lo que ya pedía el libro', leyendaAnadido: 'En negro, lo añadido en la versión publicada en la web',
      herramienta: 'Tu herramienta', herramientas: { claude: 'Claude Code', codex: 'Codex', ambas: 'Las dos' },
      bloque: 'Bloque', capitulo: 'Capítulo', queEntender: 'Qué vas a entender',
      quePide: 'Qué pide', ejemplo: 'Un ejemplo', siLoQuitas: 'Si lo quitas',
      capacidades: 'En el catálogo se llama', amplian: 'Cubre esta frase', alternativas: 'Alternativa del catálogo', enElProyecto: 'Lo que deja en el proyecto', comprobacion: 'Cómo se comprueba',
      origen: { peticion: 'lo nombra la petición', modelo: 'lo concreta el modelo' }, codigo: 'Código',
      tres: { peticion: 'Lo que exige la petición', modelo: 'Lo que concreta el modelo', catalogo: 'Lo que ofrece el catálogo' },
      sinProteger: 'Queda sin proteger',
      ninguna: 'Ninguna propia', ningunFichero: 'No crea ficheros: cambia cómo trabaja el agente.',
      verRecorrido: 'Ver su recorrido', ocultarRecorrido: 'Ocultar el recorrido', recorridoDe: 'Recorrido del bloque {n}',
      recorridoPista: 'Pulsa un elemento para ver con qué está conectado; vuelve a pulsarlo para verlo todo.',
      columnas: { frase: 'Lo que pide la frase', fichero: 'Lo que deja en el proyecto', comprobacion: 'Cómo se comprueba', catalogo: 'En el catálogo: cubre esta frase' },
      trozo: 'solo esta parte de la frase',
      sinCapacidad: 'sin capacidad propia', sinCatalogo: 'nada en el catálogo para esta frase', sinCubre: 'ninguna pieza la cubre directamente; mira «También ayudan»', sinPieza: 'sin pieza', sinFichero: 'nada nuevo', porInstruccion: 'ningún fichero: la cumple el agente por instrucción', reparto: { cubre: 'Cubre', anade: 'La petición añade', hace: 'Hace', diferencia: 'Diferencia', frase: 'Frase', ver: 'Qué cubre y qué añade la petición', verAlt: 'Qué hace y en qué se diferencia' }, ayudan: { titulo: 'También ayudan ({n})', ficha: 'También ayudan' }, aviso: 'Diferencia', alternativa: 'alternativa', amplia: 'amplía',
      quien: 'Quién', cuando: 'Cuándo', evidencia: 'Qué deja', activar: 'Qué activas tú', limite: 'Límite',
      tipos: { local: 'Se ejecuta en tu ordenador', remota: 'Se ejecuta en el repositorio cuando lo activas', instruccion: 'Solo instrucción escrita' },
      soloAvisa: 'solo avisa', cuandoActives: 'cuando lo actives',
      propuestaPieza: 'propuesta', peticion: 'Petición', skill: 'Skill', hook: 'Hook', adr: 'Decisión (ADR)',
      // árbol
      momentoInicio: 'Al terminar el arranque', momentoCambio: 'Con el primer cambio',
      notaInicio: 'Lo que existe cuando termina el arranque, antes de pedir nada a la aplicación salvo su descripción.',
      notaCambio: 'El mismo proyecto después de su primer cambio: un requisito ratificado con sus casos, su prueba protegida, su decisión y su código.',
      leyenda: { siempre: 'Siempre', herramienta: 'Según la herramienta', condicion: 'Solo en ciertos casos', trabajo: 'Se crea después' },
      delModelo: 'lo pide el modelo', concretaModelo: 'el bloque lo pide; el nombre y el sitio los concreta el modelo', soloSi: 'solo si', lopide: 'Lo pide el bloque', lopiden: 'Lo piden los bloques',
      cerrada: 'cerrada', orden: 'orden',
      // final
      tabla: { bloque: 'Bloque', ejecuta: 'Se comprueba al ejecutarse', instruccion: 'Depende de una instrucción escrita', sin: 'Queda sin proteger' },
      nada: '—', intento: 'Intento', loPara: 'Lo para', veras: 'Lo que ves',
      paso: 'Paso'
    },
    secciones: [
      { id: 'antes', titulo: 'Cómo trabaja el método, paso a paso', texto: [
        'Los 17 bloques de la guía del método explican cómo se organiza una aplicación nueva y cómo se comprueba lo que acordaste con el agente. P-143 explica qué cambia cuando ya hay una aplicación y necesitas distinguir lo que hace hoy de lo que quieres conservar.',
        'El agente te pide ejemplos, te explica las decisiones técnicas que propone y te pregunta quién responde de cada carpeta. Antes de instalar nada necesita tu permiso.',
        'Al preparar el proyecto deja una nota en cada carpeta y las órdenes `check` y `approve` para comprobar y aprobar los cambios. También te enseña qué queda protegido y lo demuestra con tres pruebas. Hasta que ratifiques el primer requisito, en `specs/` solo hay una nota.',
        { h: 'Cómo leer esta página' },
        'En cada bloque se distinguen tres cosas. Lo que exige la petición es su texto, en verde, y lo que deja en el proyecto con esas mismas palabras. Lo que concreta el modelo del proyecto son los nombres y los sitios que la petición no fija (`.claude/settings.json`, `tests/protected/`), y va marcado. Lo que ofrece el catálogo son peticiones, skills y hooks que amplían una frase o la resuelven de otra forma: son opcionales y la petición no los necesita.',
        { lista: [
          '**Si ya trabajas con agentes**, ve a «Cómo saber si ha funcionado»: allí están las comprobaciones que se ejecutan, las que dependen de una instrucción y lo que tienes que activar en tu repositorio.',
          '**Si construyes sin programar**, lee los seis capítulos del bloque a bloque en orden. Cada bloque trae un ejemplo y lo que pasaría si lo quitaras, y se siguen sin entender el código.',
          '**Si estás empezando a programar**, fíjate en el recorrido de cada bloque y en el árbol de «Así queda tu proyecto». Enseñan cómo una frase en castellano acaba convertida en una carpeta, un fichero y una orden que dice sí o no.'
        ] },
        { consejo: 'Puedes copiar un bloque para estudiarlo por separado. Fíjate en qué otros pasos dependen de él.' }
      ] },
      { id: 'peticion', titulo: 'El método para una aplicación nueva', texto: [
        'Aquí puedes leer la guía del método, que acompaña a P-142 (versión {version}), de principio a fin. Pulsa el número de un párrafo para ir a su explicación.',
        'La vista «Del libro a la versión actual» separa, bloque a bloque, lo que ya pedía la petición del libro y lo que se añadió para que lo acordado se pueda comprobar. El número de cada trozo indica en qué orden aparece dentro del párrafo.',
        { bloque: 'peticion' }
      ] },
      { id: 'bloques', titulo: 'El método, bloque a bloque', texto: [
        'Los {bloques} párrafos de la guía del método, en su orden, agrupados en {capitulos} capítulos. A la izquierda está el texto de cada paso; a la derecha, qué pide y un ejemplo. Debajo van lo que deja en el proyecto, cómo se comprueba y, aparte, lo que el catálogo tiene para él.',
        'El recorrido de cada bloque va frase a frase. Las flechas solo unen lo que la frase pide con lo que deja en el proyecto y con la comprobación que lo vigila. Al lado, sin flechas, está lo del catálogo: el nombre de la capacidad y las piezas opcionales que amplían la frase o que la resuelven de otra manera. Pulsa cualquier elemento para ver qué más está conectado con él.',
        { bloque: 'bloques' }
      ] },
      { id: 'proyecto', titulo: 'Así queda tu proyecto', texto: [
        'Este árbol sale del modelo del proyecto, versión {modelo}, y es lo que tiene que existir cuando termina el arranque. Elige tu herramienta para ver sus ficheros y pulsa el número de un bloque para volver a la parte de la petición que lo pide.',
        'Hay cuatro clases de elementos. Los que están siempre. Los de la herramienta, que dependen de si usas Claude Code, Codex o las dos. Los que solo aparecen en ciertos casos, como `integrate` cuando no hay repositorio remoto. Y los que llegan con el primer cambio, porque el arranque deja `specs`, `cases` y `tests/protected` con su nota y nada más.',
        { bloque: 'arbol' },
        'La marca «lo concreta el modelo» indica quién fija el nombre y la ubicación del fichero. Pulsa su número para leer el bloque correspondiente.',
        { bloque: 'alTerminar' }
      ] },
      { id: 'funciona', titulo: 'Cómo saber si ha funcionado', texto: [
        'La propia petición exige tres demostraciones antes de dar el arranque por terminado. Pídelas si el agente no las ofrece, y no aceptes una descripción en su lugar: tienes que ver cada intento bloqueado.',
        { bloque: 'demostraciones' },
        'Después, el agente te enseña el recorrido de un requisito de ejemplo, fichero a fichero. Este es el que deja el proyecto de ejemplo del modelo, con el código que la petición también pide enseñar:',
        { bloque: 'recorridoRequisito' },
        { h: 'Qué protege cada bloque' },
        'La tabla reúne lo que dice cada bloque. Las comprobaciones que se ejecutan son las únicas que no dependen de que el agente se acuerde, y las marcadas «cuando lo actives» solo funcionan después de que configures tu repositorio.',
        { bloque: 'tabla' },
        { h: 'Lo que tienes que activar tú' },
        'El agente puede prepararlo todo, pero estas cosas solo las puedes hacer tú, y sin ellas parte de la protección se queda en el papel:',
        { bloque: 'activar' }
      ] }
    ],
    demostraciones: [
      { titulo: 'Cambiar un valor esperado editando', intento: 'El agente intenta cambiar en `tests/protected-tests.yaml` el resultado esperado de un caso aprobado.', loPara: 'El permiso de edición y el hook que protege lo aprobado (el catálogo trae uno hecho, H-02).', veras: { claude: 'Si el permiso deniega la edición, la herramienta la rechaza. Si llega al hook, H-02 te pregunta antes de aplicarla: dile que no y el fichero sigue igual. Lo ves todo en la conversación.', codex: 'El hook bloquea la edición y lo dice en la conversación, porque en Codex no puede preguntarte. Si el cambio es tuyo, lo haces tú a mano.' } },
      { titulo: 'Cambiarlo por terminal', intento: 'Intenta lo mismo con una orden de terminal que reescribe el fichero.', loPara: 'Los permisos sobre las órdenes de terminal (el catálogo trae un hook que las revisa, H-08).', veras: { claude: 'H-08 lee la orden antes de lanzarla y, si reconoce que escribe en algo aprobado, te pregunta: dile que no y el fichero sigue igual. Reconoce las escrituras directas, algunas rutas implícitas y los bucles; un script puede ocultar la escritura, y eso lo para la verja del repositorio.', codex: 'H-08 bloquea la orden si reconoce que escribe en algo aprobado, y el fichero sigue igual; si la orden es tuya, la lanzas tú. Reconoce las escrituras directas, algunas rutas implícitas y los bucles; un script puede ocultar la escritura, y eso lo para la verja del repositorio.' } },
      { titulo: 'Integrar con una prueba que falla', intento: 'Prepara un cambio con una prueba en rojo e intenta llevarlo a la rama principal.', loPara: 'La orden `check` en la integración continua, con la rama protegida que activas tú. Sin repositorio remoto, el script `integrate`, que se puede saltar.', veras: 'El cambio se queda fuera y la comprobación dice qué fichero falla y quién responde de él.' }
    ]
  },

  en: {
    ui: {
      pagina: 'The starter prompt · Agentic assets catalogue · hardMent',
      titulo: 'The starter prompt', salto: 'Skip to content', barra: 'Agentic assets catalogue',
      explorar: 'Explore', fichas: 'Item sheets', pestana: 'Starter prompt', modelo: 'Project model', visor: 'Viewer', glosario: 'Glossary', guia: 'Explanatory guide',
      entradilla: 'Use it to start an application, to improve one that already works and to carry on where you left off, even if you started with the prompt from the book. The agent looks at the folder and tells you which case it has found.',
      version: 'Version', estado: 'Proposal under review', modeloSello: 'Model', enObras: 'work in progress', catalogo: 'Catalogue',
      idioma: 'Language', indice: 'On this page', menu: 'Contents', capitulosMenu: 'Blocks in the guide',
      breveTitulo: 'Start or carry on with an application', copiarBreve: 'Copy P-142',
      breveTexto: 'Open the folder in Claude Code or Codex and paste the prompt. If the folder is empty, describe what you want to build at the end. If it contains an application, leave the last line blank or say what concerns you. While you answer its questions, the agent gets the project ready with the package of materials. It then divides the work into small cards, on a board that shows what is in progress, what is waiting for your answer and what is finished.',
      mapa: 'See a project before and after the review', paquete: 'Download the value map package',
      revision: 'If you agree, the S-mapa-valor skill guides the agent through each floor. With your permission, the agent installs the H-10 hook. Each time the agent wants to finish, H-10 looks at what is still open and asks it to carry on. Before accepting anything as done, it runs the project’s tests; if they fail, it does not accept it. If the agent closes nothing new in five attempts in a row, H-10 lets it finish and tells you what is still open. Every other item has evidence that it passed, a reason for excluding it or a question for you. H-10 cannot tell how thorough the agent’s review was, so read the result yourself. The hook updates `docs/value-map.html` in your project.',
      recorridoAlt: 'The whole journey: you ask for your app, try it, the agent shows you what’s missing, you decide and it completes it',
      recorridoPie: 'Once the application works, the value map shows you what is missing. You decide whether to improve everything, some of it or nothing.',
      leerMetodo: 'Read all 17 blocks of the guide to the method',
      entender: 'See how the method works', copiado: 'Starter prompt copied.',
      copiarBloque: 'Copy block', bloqueCopiado: 'Block {n} copied.', copiaFallo: 'It could not be copied. Select the text and copy it by hand.',
      vistaLimpia: 'The prompt',
      leyendaLibro: 'In green, what the book already asked for', leyendaAnadido: 'In black, what was added in the version published on the web',
      herramienta: 'Your tool', herramientas: { claude: 'Claude Code', codex: 'Codex', ambas: 'Both' },
      bloque: 'Block', capitulo: 'Chapter', queEntender: 'What you will understand',
      quePide: 'What it asks for', ejemplo: 'An example', siLoQuitas: 'If you remove it',
      capacidades: 'In the catalogue it is called', amplian: 'Covers this sentence', alternativas: 'Catalogue alternative', enElProyecto: 'What it leaves in the project', comprobacion: 'How it is checked',
      origen: { peticion: 'named by the prompt', modelo: 'specified by the model' }, codigo: 'Code',
      tres: { peticion: 'What the prompt requires', modelo: 'What the model specifies', catalogo: 'What the catalogue offers' },
      sinProteger: 'Left unprotected',
      ninguna: 'None of its own', ningunFichero: 'It creates no files: it changes how the agent works.',
      verRecorrido: 'See its path', ocultarRecorrido: 'Hide the path', recorridoDe: 'Path of block {n}',
      recorridoPista: 'Select an element to see what it is connected to; select it again to see everything.',
      columnas: { frase: 'What the sentence asks for', fichero: 'What it leaves in the project', comprobacion: 'How it is checked', catalogo: 'In the catalogue: covers this sentence' },
      trozo: 'only this part of the sentence',
      sinCapacidad: 'no capability of its own', sinCatalogo: 'nothing in the catalogue for this sentence', sinCubre: 'no piece covers it directly; see “Also helpful”', sinPieza: 'no piece', sinFichero: 'nothing new', porInstruccion: 'no file: the agent meets it by following the instruction', reparto: { cubre: 'Covers', anade: 'The prompt adds', hace: 'Does', diferencia: 'Difference', frase: 'Sentence', ver: 'What it covers and what the prompt adds', verAlt: 'What it does and how it differs' }, ayudan: { titulo: 'Also helpful ({n})', ficha: 'Also helpful' }, aviso: 'Difference', alternativa: 'alternative', amplia: 'extends it',
      quien: 'Who', cuando: 'When', evidencia: 'What it leaves', activar: 'What you switch on', limite: 'Limit',
      tipos: { local: 'Runs on your computer', remota: 'Runs in the repository once you switch it on', instruccion: 'Written instruction only' },
      soloAvisa: 'warns only', cuandoActives: 'once you switch it on',
      propuestaPieza: 'proposal', peticion: 'Prompt', skill: 'Skill', hook: 'Hook', adr: 'Decision (ADR)',
      momentoInicio: 'When setup ends', momentoCambio: 'With the first change',
      notaInicio: 'What exists when setup ends, before anything has been asked of the application apart from its description.',
      notaCambio: 'The same project after its first change: a ratified requirement with its cases, its protected test, its decision and its code.',
      leyenda: { siempre: 'Always', herramienta: 'Depends on the tool', condicion: 'Only in some cases', trabajo: 'Created later' },
      delModelo: 'required by the model', concretaModelo: 'the block asks for it; the model sets its name and place', soloSi: 'only if', lopide: 'Asked for by block', lopiden: 'Asked for by blocks',
      cerrada: 'closed', orden: 'command',
      tabla: { bloque: 'Block', ejecuta: 'Checked when it runs', instruccion: 'Depends on a written instruction', sin: 'Left unprotected' },
      nada: '—', intento: 'Attempt', loPara: 'What stops it', veras: 'What you see',
      paso: 'Step'
    },
    secciones: [
      { id: 'antes', titulo: 'How the method works, step by step', texto: [
        'The 17 blocks in the guide to the method explain how a new application is organised and how to check what you agreed with the agent. P-143 explains how to distinguish what an existing application does today from what you want to keep.',
        'The agent asks you for examples, explains its technical recommendations and asks who is responsible for each folder. It needs your permission before installing anything.',
        'The agent leaves a note in each folder and sets up the `check` and `approve` commands to check and approve changes. It also shows you what is protected and gives three demonstrations. Until you ratify the first requirement, `specs/` holds only a note.',
        { h: 'How to read this page' },
        'Each block separates three things. What the prompt requires is its text, in green, and what it leaves in the project in those same words. What the project model specifies are the names and places the prompt does not fix (`.claude/settings.json`, `tests/protected/`), and they are marked. What the catalogue offers are prompts, skills and hooks that extend a sentence or solve it another way: they are optional and the prompt does not need them.',
        { lista: [
          '**If you already work with agents**, go to “How to tell whether it worked”: there you will find the checks that run, the ones that depend on an instruction and what you have to switch on in your repository.',
          '**If you build without programming**, read the six chapters of the block-by-block section in order. Each block has an example and what would happen if you removed it, and you can follow them without understanding the code.',
          '**If you are starting out as a programmer**, look at the path of each block and at the tree in “What your project looks like”. They show how a sentence in plain English ends up as a folder, a file and a command that says yes or no.'
        ] },
        { consejo: 'You can copy a block to study it on its own. Look at which other steps depend on it.' }
      ] },
      { id: 'peticion', titulo: 'The method for a new application', texto: [
        'Read the guide to the method, which comes with P-142 (version {version}), from start to finish or select a paragraph number to jump to its explanation.',
        'The “From the book to the current version” view separates, block by block, what the book’s prompt already asked for and what was added so that what is agreed can be checked. The number on each piece shows the order in which it appears in the paragraph.',
        { bloque: 'peticion' }
      ] },
      { id: 'bloques', titulo: 'The method, block by block', texto: [
        'The {bloques} paragraphs of the guide to the method, in order, grouped into {capitulos} chapters. On the left is the text of each step; on the right, what it asks for and an example. Below come what it leaves in the project, how it is checked and, separately, what the catalogue has for it.',
        'The path of each block goes sentence by sentence. The arrows only join what the sentence asks for with what it leaves in the project and with the check that watches it. Beside them, without arrows, is the catalogue: the name of the capability and the optional pieces that extend the sentence or solve it another way. Select any element to see what else is connected to it.',
        { bloque: 'bloques' }
      ] },
      { id: 'proyecto', titulo: 'What your project looks like', texto: [
        'This tree comes from the project model, version {modelo}, and is what has to exist when setup ends. Choose your tool to see its files, and select a block number to go back to the part of the prompt that asks for it.',
        'There are four kinds of element. Those that are always there. Those for the tool, which depend on whether you use Claude Code, Codex or both. Those that only appear in some cases, such as `integrate` when there is no remote repository. And those that arrive with the first change, because setup leaves `specs`, `cases` and `tests/protected` with their note and nothing else.',
        { bloque: 'arbol' },
        'The label “specified by the model” shows where the file name and location come from. Select the number to read the relevant block.',
        { bloque: 'alTerminar' }
      ] },
      { id: 'funciona', titulo: 'How to tell whether it worked', texto: [
        'The prompt itself requires three demonstrations before setup is considered finished. Ask for them if the agent does not offer them, and do not accept a description instead: you need to see each attempt blocked.',
        { bloque: 'demostraciones' },
        'Then the agent shows you the path of an example requirement, file by file. This is the one in the model’s example project, including the code the prompt also asks to see:',
        { bloque: 'recorridoRequisito' },
        { h: 'What each block protects' },
        'The table brings together what each block says. Checks that run are the only ones that do not depend on the agent remembering, and those marked “once you switch it on” only work after you have configured your repository.',
        { bloque: 'tabla' },
        { h: 'What you have to switch on yourself' },
        'The agent can prepare everything, but only you can do these things, and without them part of the protection stays on paper:',
        { bloque: 'activar' }
      ] }
    ],
    demostraciones: [
      { titulo: 'Change an expected value by editing', intento: 'The agent tries to change the expected result of an approved case in `tests/protected-tests.yaml`.', loPara: 'The edit permission and the hook that protects approved work (the catalogue has one ready-made, H-02).', veras: { claude: 'If the permission denies the edit, the tool refuses it. If it reaches the hook, H-02 asks you before applying it: say no and the file stays the same. You see it all in the conversation.', codex: 'The hook blocks the edit and says so in the conversation, because in Codex it cannot ask you. If the change is yours, you make it by hand.' } },
      { titulo: 'Change it from the terminal', intento: 'It tries the same with a terminal command that rewrites the file.', loPara: 'The permissions on terminal commands (the catalogue has a hook that reviews them, H-08).', veras: { claude: 'H-08 reads the command before it runs and, if it recognises a write to something approved, asks you: say no and the file stays the same. It recognises direct writes, some implicit paths and loops; a script can hide the write, and the repository gate stops that.', codex: 'H-08 blocks the command if it recognises a write to something approved, and the file stays the same; if the command is yours, you run it yourself. It recognises direct writes, some implicit paths and loops; a script can hide the write, and the repository gate stops that.' } },
      { titulo: 'Integrate with a failing test', intento: 'It prepares a change with a red test and tries to take it to the main branch.', loPara: 'The check command in continuous integration, with the protected branch you switch on. Without a remote repository, the integrate script, which can be skipped.', veras: 'The change stays out and the check says which file fails and who is responsible for it.' }
    ]
  }
};
