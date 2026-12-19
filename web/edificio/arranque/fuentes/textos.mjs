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
      pagina: 'La petición de inicio · Catálogo SDD · hardMent',
      titulo: 'La petición de inicio', salto: 'Saltar al contenido', barra: 'Catálogo del libro SDD',
      explorar: 'Explorar', pestana: 'Petición de inicio', modelo: 'Modelo del proyecto', glosario: 'Glosario', guia: 'Guía explicada',
      entradilla: 'El primer mensaje que le das a tu agente para empezar una aplicación desde cero: qué pide cada parte, qué deja en el proyecto y cómo comprobar que lo ha hecho.',
      version: 'Versión', estado: 'Propuesta en revisión', modeloSello: 'Modelo', catalogo: 'Catálogo',
      idioma: 'Idioma', indice: 'En esta página', menu: 'Índice', capitulosMenu: 'Bloques de la petición',
      copiarTodo: 'Copiar la petición completa', entender: 'Entender qué estoy pidiendo', copiado: 'Petición copiada. Pégala como primer mensaje.',
      copiarBloque: 'Copiar bloque', bloqueCopiado: 'Bloque {n} copiado.', copiaFallo: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.',
      vistaLimpia: 'La petición', vistaLibro: 'Del libro a la versión actual',
      delLibro: 'Lo que ya pedía el libro', anadido: 'Lo que se añadió para poder comprobarlo',
      nadaLibro: 'Nada: este párrafo es nuevo.', nadaAnadido: 'Nada: el libro ya lo pedía así.',
      ordenTrozo: 'Orden en el párrafo',
      herramienta: 'Tu herramienta', herramientas: { claude: 'Claude Code', codex: 'Codex', ambas: 'Las dos' },
      bloque: 'Bloque', capitulo: 'Capítulo', queEntender: 'Qué vas a entender',
      quePide: 'Qué pide', ejemplo: 'Un ejemplo', siLoQuitas: 'Si lo quitas',
      capacidades: 'En el catálogo se llama', amplian: 'Cubre esta frase', alternativas: 'Alternativa del catálogo', enElProyecto: 'Lo que deja en el proyecto', comprobacion: 'Cómo se comprueba',
      origen: { peticion: 'lo nombra la petición', modelo: 'lo concreta el modelo', pendiente: 'lo pide la petición; el modelo aún no lo recoge' }, codigo: 'Código',
      tres: { peticion: 'Lo que exige la petición', modelo: 'Lo que concreta el modelo', catalogo: 'Lo que ofrece el catálogo' },
      alinear: 'Pendiente de alinear con el modelo {modelo}', sinProteger: 'Queda sin proteger',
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
      { id: 'antes', titulo: 'Antes de empezar', texto: [
        'Con ella el agente aún no programa. Te pregunta qué quieres, prepara el proyecto y deja montadas las comprobaciones que harán que lo que apruebes no dependa de su palabra.',
        'Para usarla, crea una carpeta vacía, abre en ella Claude Code o Codex y pega la petición entera como primer mensaje. El agente te preguntará qué tiene que hacer la aplicación, con ejemplos; te propondrá las decisiones técnicas con su motivo; te preguntará quién responde de cada carpeta y te pedirá permiso antes de instalar nada. Cuenta con una conversación larga, porque en ella se decide casi todo.',
        'Al terminar tendrás las carpetas del proyecto con una nota en cada una, las órdenes comprobar y aprobar, una tabla con lo que queda protegido y lo que no, y tres demostraciones de que las protecciones funcionan. Todavía no habrá requisitos ratificados: `specs` empieza con su nota y nada más, y se llenará con tu primer cambio.',
        { h: 'Cómo leer esta página' },
        'En cada bloque se distinguen tres cosas. Lo que exige la petición es su texto, en verde, y lo que deja en el proyecto con esas mismas palabras. Lo que concreta el modelo del proyecto son los nombres y los sitios que la petición no fija (`.claude/settings.json`, `tests/dientes/`), y va marcado. Lo que ofrece el catálogo son peticiones, skills y hooks que amplían una frase o la resuelven de otra forma: son opcionales y la petición no los necesita.',
        { lista: [
          '**Si ya trabajas con agentes**, copia la petición y ve a «Cómo saber si ha funcionado»: allí están las comprobaciones que se ejecutan, las que dependen de una instrucción y lo que tienes que activar en tu repositorio.',
          '**Si construyes sin programar**, lee los seis capítulos del bloque a bloque en orden. Cada bloque trae un ejemplo y lo que pasaría si lo quitaras, y se siguen sin entender el código.',
          '**Si estás empezando a programar**, fíjate en el recorrido de cada bloque y en el árbol de «Así queda tu proyecto». Enseñan cómo una frase en castellano acaba convertida en una carpeta, un fichero y una orden que dice sí o no.'
        ] },
        { consejo: 'Copia la petición entera. Cada bloque se puede copiar por separado para estudiarlo o reutilizarlo, pero si quitas uno dejas huecos en los demás; cada bloque explica cuáles.' }
      ] },
      { id: 'peticion', titulo: 'La petición completa', texto: [
        'Este es el texto que pegas, tal como lo publica el catálogo en su versión {version}. Los rótulos que separan los capítulos sirven para orientarse y no se copian.',
        'La vista «Del libro a la versión actual» separa, bloque a bloque, lo que ya pedía la petición del libro y lo que se añadió para que lo acordado se pueda comprobar. El número de cada trozo indica en qué orden aparece dentro del párrafo.',
        { bloque: 'peticion' }
      ] },
      { id: 'bloques', titulo: 'La petición, bloque a bloque', texto: [
        'Los {bloques} párrafos de la petición, en su orden, agrupados en {capitulos} capítulos. A la izquierda está el texto que se copia; a la derecha, qué pide y un ejemplo. Debajo van lo que deja en el proyecto, cómo se comprueba y, aparte, lo que el catálogo tiene para él.',
        'El recorrido de cada bloque va frase a frase. Las flechas solo unen lo que la frase pide con lo que deja en el proyecto y con la comprobación que lo vigila. Al lado, sin flechas, está lo del catálogo: el nombre de la capacidad y las piezas opcionales que amplían la frase o que la resuelven de otra manera. Pulsa cualquier elemento para ver qué más está conectado con él.',
        { bloque: 'bloques' }
      ] },
      { id: 'proyecto', titulo: 'Así queda tu proyecto', texto: [
        'Este árbol sale del modelo del proyecto, versión {modelo}, y es lo que tiene que existir cuando termina el arranque. Elige tu herramienta para ver sus ficheros y pulsa el número de un bloque para volver a la parte de la petición que lo pide.',
        'Hay cuatro clases de elementos. Los que están siempre. Los de la herramienta, que dependen de si usas Claude Code, Codex o las dos. Los que solo aparecen en ciertos casos, como arrancar y parar cuando la aplicación tiene que quedarse en marcha. Y los que llegan con el primer cambio, porque el arranque deja `specs`, `cases` y `tests/dientes` con su nota y nada más.',
        { bloque: 'arbol' },
        'Un número de bloque con el borde discontinuo quiere decir que ese bloque pide la cosa, pero su nombre y su sitio los concreta el modelo. Lo marcado «lo pide el modelo» no lo pide ningún bloque de la petición publicada; se alineará con el modelo en la próxima edición.',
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
      { titulo: 'Cambiar un valor esperado editando', intento: 'El agente intenta cambiar en `tests/dientes.yaml` el resultado esperado de un caso aprobado.', loPara: 'El permiso de edición y el hook que protege lo aprobado (el catálogo trae uno hecho, H-02).', veras: { claude: 'Si el permiso deniega la edición, la herramienta la rechaza. Si llega al hook, H-02 te pregunta antes de aplicarla: dile que no y el fichero sigue igual. Lo ves todo en la conversación.', codex: 'El hook bloquea la edición y lo dice en la conversación, porque en Codex no puede preguntarte. Si el cambio es tuyo, lo haces tú a mano.' } },
      { titulo: 'Cambiarlo por terminal', intento: 'Intenta lo mismo con una orden de terminal que reescribe el fichero.', loPara: 'Los permisos sobre las órdenes de terminal (el catálogo trae un hook que las revisa, H-08).', veras: { claude: 'H-08 lee la orden antes de lanzarla y, si reconoce que escribe en algo aprobado, te pregunta: dile que no y el fichero sigue igual. Reconoce las escrituras directas, algunas rutas implícitas y los bucles; un script puede ocultar la escritura, y eso lo para la verja del repositorio.', codex: 'H-08 bloquea la orden si reconoce que escribe en algo aprobado, y el fichero sigue igual; si la orden es tuya, la lanzas tú. Reconoce las escrituras directas, algunas rutas implícitas y los bucles; un script puede ocultar la escritura, y eso lo para la verja del repositorio.' } },
      { titulo: 'Integrar con una prueba que falla', intento: 'Prepara un cambio con una prueba en rojo e intenta llevarlo a la rama principal.', loPara: 'La orden comprobar en la integración continua, con la rama protegida que activas tú. Sin repositorio remoto, el script integrar, que se puede saltar.', veras: 'El cambio se queda fuera y la comprobación dice qué fichero falla y quién responde de él.' }
    ]
  },

  en: {
    ui: {
      pagina: 'The starter prompt · SDD catalogue · hardMent',
      titulo: 'The starter prompt', salto: 'Skip to content', barra: 'SDD book catalogue',
      explorar: 'Explore', pestana: 'Starter prompt', modelo: 'Project model', glosario: 'Glossary', guia: 'Explanatory guide',
      entradilla: 'The first message you give your agent to start an application from scratch: what each part asks for, what it leaves in the project and how to check that it has been done.',
      version: 'Version', estado: 'Proposal under review', modeloSello: 'Model', catalogo: 'Catalogue',
      idioma: 'Language', indice: 'On this page', menu: 'Contents', capitulosMenu: 'Blocks of the prompt',
      copiarTodo: 'Copy the whole prompt', entender: 'Understand what I am asking for', copiado: 'Prompt copied. Paste it as your first message.',
      copiarBloque: 'Copy block', bloqueCopiado: 'Block {n} copied.', copiaFallo: 'It could not be copied. Select the text and copy it by hand.',
      vistaLimpia: 'The prompt', vistaLibro: 'From the book to the current version',
      delLibro: 'What the book already asked for', anadido: 'What was added so it can be checked',
      nadaLibro: 'Nothing: this paragraph is new.', nadaAnadido: 'Nothing: the book already asked for it like this.',
      ordenTrozo: 'Order in the paragraph',
      herramienta: 'Your tool', herramientas: { claude: 'Claude Code', codex: 'Codex', ambas: 'Both' },
      bloque: 'Block', capitulo: 'Chapter', queEntender: 'What you will understand',
      quePide: 'What it asks for', ejemplo: 'An example', siLoQuitas: 'If you remove it',
      capacidades: 'In the catalogue it is called', amplian: 'Covers this sentence', alternativas: 'Catalogue alternative', enElProyecto: 'What it leaves in the project', comprobacion: 'How it is checked',
      origen: { peticion: 'named by the prompt', modelo: 'specified by the model', pendiente: 'asked for by the prompt; not yet in the model' }, codigo: 'Code',
      tres: { peticion: 'What the prompt requires', modelo: 'What the model specifies', catalogo: 'What the catalogue offers' },
      alinear: 'Still to be aligned with model {modelo}', sinProteger: 'Left unprotected',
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
      { id: 'antes', titulo: 'Before you start', texto: [
        'With it the agent does not write code yet. It asks you what you want, prepares the project and sets up the checks that will make what you approve independent of its word.',
        'To use it, create an empty folder, open Claude Code or Codex in it and paste the whole prompt as your first message. The agent will ask you what the application has to do, with examples; it will propose the technical decisions with its reasons; it will ask you who is responsible for each folder and ask permission before installing anything. Expect a long conversation, because that is where almost everything is decided.',
        'When it finishes you will have the project folders with a note in each one, the check and approve commands, a table of what is protected and what is not, and three demonstrations that the protections work. There will be no ratified requirements yet: `specs` starts with its note and nothing else, and fills up with your first change.',
        { h: 'How to read this page' },
        'Each block separates three things. What the prompt requires is its text, in green, and what it leaves in the project in those same words. What the project model specifies are the names and places the prompt does not fix (`.claude/settings.json`, `tests/teeth/`), and they are marked. What the catalogue offers are prompts, skills and hooks that extend a sentence or solve it another way: they are optional and the prompt does not need them.',
        { lista: [
          '**If you already work with agents**, copy the prompt and go to “How to tell whether it worked”: there you will find the checks that run, the ones that depend on an instruction and what you have to switch on in your repository.',
          '**If you build without programming**, read the six chapters of the block-by-block section in order. Each block has an example and what would happen if you removed it, and you can follow them without understanding the code.',
          '**If you are starting out as a programmer**, look at the path of each block and at the tree in “What your project looks like”. They show how a sentence in plain English ends up as a folder, a file and a command that says yes or no.'
        ] },
        { consejo: 'Copy the whole prompt. Each block can be copied on its own to study it or reuse it, but removing one leaves gaps in the others; each block explains which.' }
      ] },
      { id: 'peticion', titulo: 'The full prompt', texto: [
        'This is the text you paste, as the catalogue publishes it in version {version}. The labels between chapters are there to help you find your way and are not copied.',
        'The “From the book to the current version” view separates, block by block, what the book’s prompt already asked for and what was added so that what is agreed can be checked. The number on each piece shows the order in which it appears in the paragraph.',
        { bloque: 'peticion' }
      ] },
      { id: 'bloques', titulo: 'The prompt, block by block', texto: [
        'The {bloques} paragraphs of the prompt, in order, grouped into {capitulos} chapters. On the left is the text that gets copied; on the right, what it asks for and an example. Below come what it leaves in the project, how it is checked and, separately, what the catalogue has for it.',
        'The path of each block goes sentence by sentence. The arrows only join what the sentence asks for with what it leaves in the project and with the check that watches it. Beside them, without arrows, is the catalogue: the name of the capability and the optional pieces that extend the sentence or solve it another way. Select any element to see what else is connected to it.',
        { bloque: 'bloques' }
      ] },
      { id: 'proyecto', titulo: 'What your project looks like', texto: [
        'This tree comes from the project model, version {modelo}, and is what has to exist when setup ends. Choose your tool to see its files, and select a block number to go back to the part of the prompt that asks for it.',
        'There are four kinds of element. Those that are always there. Those for the tool, which depend on whether you use Claude Code, Codex or both. Those that only appear in some cases, such as start and stop when the application has to keep running. And those that arrive with the first change, because setup leaves `specs`, `cases` and `tests/teeth` with their note and nothing else.',
        { bloque: 'arbol' },
        'A block number with a dashed border means that block asks for the thing, but its name and place are set by the model. Whatever is marked “required by the model” is not asked for by any block of the published prompt; it will be brought into line with the model in the next edition.',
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
      { titulo: 'Change an expected value by editing', intento: 'The agent tries to change the expected result of an approved case in `tests/teeth.yaml`.', loPara: 'The edit permission and the hook that protects approved work (the catalogue has one ready-made, H-02).', veras: { claude: 'If the permission denies the edit, the tool refuses it. If it reaches the hook, H-02 asks you before applying it: say no and the file stays the same. You see it all in the conversation.', codex: 'The hook blocks the edit and says so in the conversation, because in Codex it cannot ask you. If the change is yours, you make it by hand.' } },
      { titulo: 'Change it from the terminal', intento: 'It tries the same with a terminal command that rewrites the file.', loPara: 'The permissions on terminal commands (the catalogue has a hook that reviews them, H-08).', veras: { claude: 'H-08 reads the command before it runs and, if it recognises a write to something approved, asks you: say no and the file stays the same. It recognises direct writes, some implicit paths and loops; a script can hide the write, and the repository gate stops that.', codex: 'H-08 blocks the command if it recognises a write to something approved, and the file stays the same; if the command is yours, you run it yourself. It recognises direct writes, some implicit paths and loops; a script can hide the write, and the repository gate stops that.' } },
      { titulo: 'Integrate with a failing test', intento: 'It prepares a change with a red test and tries to take it to the main branch.', loPara: 'The check command in continuous integration, with the protected branch you switch on. Without a remote repository, the integrate script, which can be skipped.', veras: 'The change stays out and the check says which file fails and who is responsible for it.' }
    ]
  }
};
