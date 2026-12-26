// Textos de la página «Visor» en castellano y en inglés británico. Los lee build/visor-pagina.mjs, que los junta con las
// cifras de los proyectos de ejemplo, las huellas de los ficheros que se ofrecen y la petición en borrador.
// Marcas en los textos: `código`, **negrita**, {n}… (cifras que pone el generador) y [[destino|texto]] para un enlace
// interno de la página (#ancla) o de la web (../modelo/).

// Marcas sobre cada captura: porcentajes del ancho y del alto de la imagen. n es el número del círculo.
const MARCAS_DE = {
  1: [{ n: 1, x: 1.3, y: 28.5, w: 76.8, h: 59 }, { n: 2, x: 80, y: 67, w: 19.5, h: 17.5 }],
  2: [{ n: 1, x: 16, y: 55.3, w: 11.3, h: 4.3 }, { n: 2, x: 80, y: 41.5, w: 19.5, h: 52.5 }],
  3: [{ n: 1, x: 28.4, y: 74.2, w: 11.6, h: 4.6 }, { n: 2, x: 80, y: 71.5, w: 19.5, h: 16 }],
  4: [{ n: 1, x: 80, y: 53, w: 19.5, h: 27 }, { n: 2, x: 15.8, y: 54.5, w: 37.2, h: 5.8 }]
};
export const MARCAS = Object.fromEntries(['es', 'en'].flatMap((l) => Object.entries(MARCAS_DE).map(([i, m]) => [`${l}-${i}`, m])));

// Dónde abre cada captura en el visor alojado (el mismo estado que se ve en la imagen).
const VISTAS = {
  1: 'vista=mapa&dens=compacto',
  2: 'vista=mapa&sel=specs%2Fconversion%2FFR-001.md&dens=compacto',
  3: 'vista=mapa&sel=tests%2Fprotected-tests.yaml%23FR-001-C02&dens=compacto',
  4: 'vista=mapa&imp=specs%2Fconversion%2FFR-001.md&dens=compacto'
};
export const ENLACES_VISOR = Object.fromEntries(['es', 'en'].flatMap((l) => Object.entries(VISTAS).map(([i, v]) => [`${l}-${i}`, `caso=converter-v3-${l}&${v}`])));

const OBRAS = '/conocimiento-agentico/modelo-3-en-obras.html';

export const TEXTOS = {
  es: {
    pagina: 'El visor del proyecto · hardMent',
    salto: 'Saltar al contenido',
    titulo: 'El visor del proyecto',
    barra: 'Catálogo de activos agénticos',
    explorar: 'Explorar', fichas: 'Fichas', arranque: 'Petición de inicio', modelo: 'Modelo del proyecto', pestana: 'Visor', glosario: 'Glosario', guia: 'Guía explicada',
    idioma: 'Idioma',
    entradilla: '¿Qué pide este proyecto, con qué ejemplos se comprueba y qué parte del código lo cumple? Ábrelo como un mapa y sigue las relaciones, con un conversor de temperatura como ejemplo.',
    obras: 'Modelo 3.0 · en obras',
    galeria: {
      titulo: 'Un proyecto, de un vistazo',
      etiqueta: 'Galería de capturas del visor',
      cuenta: '{n} de {t}',
      anterior: 'Anterior', siguiente: 'Siguiente',
      ampliar: 'Ampliar captura', cerrar: 'Cerrar', marcas: 'Marcas', marcasAyuda: 'Mostrar u ocultar los números sobre la captura',
      abrirAqui: 'Abrir esta vista en el visor',
      miniaturas: 'Elegir captura',
      zoom: 'Pulsa la imagen para verla a tamaño completo. Con Escape se cierra.',
      captura: 'Captura del visor, no es la aplicación en vivo.',
      nota: 'Estas capturas son de un proyecto de ejemplo, un conversor de temperatura, con {piezas} piezas y {vinculos} relaciones entre ellas. Puedes abrirlo y recorrerlo a tu ritmo.',
      boton: 'Explorar el conversor en el visor',
      botonSec: 'Abrir el ejemplo en inglés'
    },
    escenas: [
      { corto: 'Mapa', titulo: '¿Qué hay en el proyecto?',
        texto: ['El conversor pasa grados Celsius a Fahrenheit. Aunque es muy pequeño, guarda por separado lo que se quiere conseguir, lo que se pide, los ejemplos con los que se comprueba, las pruebas y el código.'],
        marcas: ['Cada franja reúne un tipo de fichero: intenciones, cambios, especificación, pruebas y código.', 'A la derecha, cuántas piezas hay de cada tipo.'],
        alt: 'El mapa del conversor de temperatura, con sus ficheros repartidos en franjas según su tipo.' },
      { corto: 'Requisito', titulo: '¿Qué se pide y quién lo ratificó?',
        texto: ['Al elegir el requisito `FR-001` se dibujan sus relaciones: de qué intención sale, qué decisión lo condiciona, qué casos lo concretan y qué código lo cumple.'],
        marcas: ['El requisito elegido. Los cables llegan hasta las piezas con las que se relaciona.', 'Su texto, quién es responsable, quién lo ratificó y la lista de relaciones. Son datos que declara el proyecto.'],
        alt: 'El requisito FR-001 elegido en el mapa, con sus relaciones y su ficha en el panel derecho.' },
      { corto: 'Pruebas', titulo: '¿Cómo sabemos que se cumple?',
        texto: ['El caso `C02` dice que 100 grados Celsius son 212 grados Fahrenheit. La entrada del inventario de pruebas protegidas une ese ejemplo con el requisito y con la prueba que lo comprueba.'],
        marcas: ['La entrada del inventario para el caso `C02`, con el candado de las piezas protegidas.', 'Qué protege esa entrada y qué fichero de prueba usa.'],
        alt: 'La entrada del inventario del caso C02 elegida, unida al requisito, al caso y a la prueba.' },
      { corto: 'Impacto', titulo: '¿Y si mañana cambiamos el requisito?',
        texto: ['El mapa permite partir de un requisito y seguir sus relaciones para ver qué habría que revisar. Es un buen punto de partida, aunque puede haber dependencias que el proyecto no haya documentado.'],
        marcas: ['La lista de lo que habría que actualizar, calculada con las relaciones que el proyecto declara.', 'El requisito y sus casos, rodeados en el mapa.'],
        alt: 'El mapa marca los casos, las entradas del inventario y el código que habría que actualizar si cambia FR-001.' }
    ],
    origen: {
      titulo: '¿De dónde sale lo que ves?',
      parrafos: [
        'El visor enseña proyectos que siguen el modelo 3.0 de hardMent. Ese modelo está [[' + OBRAS + '|en obras]]: sus nombres y sus reglas todavía pueden cambiar.',
        'Un programa lee la carpeta de tu proyecto y prepara un fichero llamado `vista.json`. El visor no ve nada más que ese fichero: con él dibuja el mapa. Lo que contiene se cuenta [[#contenido|más abajo]].'
      ],
      faltaTitulo: '¿Qué no enseña todavía?',
      falta: [
        'El extractor del modelo 3.0 lee el estado actual de los ficheros. Todavía no reconstruye la historia de Git, así que no verás las peticiones paso a paso ni las líneas que cambiaron.',
        'El visor distingue lo que está documentado de lo que ha podido deducir, y avisa de la información que falta. Saber a quién le correspondía aprobar un cambio, por ejemplo, no demuestra que esa persona lo aprobara.'
      ]
    },
    contenido: {
      titulo: 'Qué contiene vista.json',
      intro: 'Es un único fichero con un formato fijo, el contrato. Lo que el proyecto no cuenta no se inventa: se anota como información que falta.',
      secciones: [
        ['proyecto, origen', 'El nombre del proyecto y qué programa generó la vista.'],
        ['piezas', 'Cada fichero relevante con su tipo (intención, cambio, requisito, caso, prueba, código…), su título y sus responsables.'],
        ['vinculos', 'Las relaciones entre piezas: qué cumple cada una, qué usa, qué la prueba, de qué sale.'],
        ['estados', 'Los momentos del proyecto y los ficheros que había en cada uno. Con el extractor actual hay uno: tu carpeta de trabajo.'],
        ['peticiones', 'Cada petición con sus pasos y diferencias. El formato lo admite, pero el extractor actual lo deja vacío.'],
        ['cobertura, avisos, discrepancias', 'Hasta dónde llega la información, qué se ha quedado sin saber y qué no cuadra entre ficheros enlazados.']
      ],
      cabecera: ['Sección', 'Qué guarda'],
      procedenciaCabecera: ['Valor', 'Significa'],
      procedenciaTitulo: 'De dónde sale cada dato',
      procedenciaTexto: 'Cada pieza, vínculo y valor lleva su procedencia, y el visor la enseña para que no se confunda lo escrito con lo supuesto.',
      procedencia: [
        ['declarado', 'El proyecto lo escribe en un sitio previsto y el fichero lo confirma.'],
        ['inferido', 'El programa lo deduce con una regla, por ejemplo un enlace dentro de un texto.'],
        ['deducido', 'Se calcula a partir de otros datos, por ejemplo quién aprueba a partir del fichero de responsables.'],
        ['guion', 'Lo ha escrito una persona a mano para enseñar un caso.']
      ],
      nivelesTitulo: 'Cuánto enseña según lo que tenga el fichero',
      nivelesTexto: 'El formato tiene cuatro niveles y cada uno necesita el anterior. El extractor actual llega al segundo.',
      niveles: [
        ['1. Estructura', 'Las carpetas del modelo', 'Las piezas, ordenadas por tipo'],
        ['2. Enlaces', 'Las cabeceras de las fichas: el requisito señala a su código; los casos y las pruebas protegidas señalan al requisito, y el visor lee ese enlace también al revés', 'Las relaciones y el impacto de un cambio'],
        ['3. Verja', 'Los programas de comprobación y sus resultados guardados al cerrar cada cambio', 'La comprobación real de cada petición y las pruebas que fallaron'],
        ['4. Valores', 'Los valores vigilados, declarados en el requisito', 'Las discrepancias entre ficheros enlazados antes de ejecutar nada']
      ],
      nivelesCabecera: ['Nivel', 'El fichero trae', 'El visor enseña']
    },
    usa: {
      titulo: 'Úsalo en tu proyecto',
      intro: 'El visor enlaza requisitos, casos y pruebas a partir de `vista.json`. Para comparar lo que tenía tu aplicación antes de la revisión con lo que tiene ahora, abre `docs/value-map.html` en tu proyecto. [[/conocimiento-agentico/mapa-de-activos.html?lang=es#en-un-proyecto|Ver un ejemplo del Mapa de valor]].',
      tengoTitulo: 'Ya tengo un fichero vista.json',
      tengo: [
        'Abre el visor y elige tu `vista.json` con «Abrir vista.json…». El fichero se lee en tu navegador: no se sube ni se envía a hardMent. La página del visor, además, lleva una política de seguridad que prohíbe cualquier conexión de red, así que no podría enviarlo aunque quisiera.'
      ],
      abrir: 'Abrir el visor', abrirEjemplo1: 'Ver el ejemplo en castellano', abrirEjemplo2: 'Ver el ejemplo en inglés',
      noTengoTitulo: 'Todavía no lo tengo',
      noTengo: [
        'Si tu proyecto sigue el modelo 3.0 (tiene un `agent-knowledge.json` que lo dice), descarga el extractor (el primer fichero de la tabla de abajo), descomprímelo fuera del proyecto y ejecuta desde su raíz `node ruta/al/extractor/extraer.mjs . > ../vista.json`. Lee los ficheros actuales, incluidos los cambios locales. Para revisar un commit, usa una copia limpia de ese commit. Solo necesita Node 24 o posterior, no instala nada, no escribe en tu proyecto y no ejecuta su código si no se lo pides. Después abre el fichero con «Abrir vista.json…».',
        'Si tu proyecto guarda sus especificaciones de otra manera, publicamos el contrato de `vista.json`, que dice qué debe contener y cómo se comprueba, y tu agente escribe un programa a la medida. Abre tu proyecto en el entorno donde trabajas con tu agente, copia esta petición y pégala en la conversación. Las direcciones de los ficheros ya van dentro, no tienes que completar nada.'
      ],
      peticionTitulo: 'Petición para tu agente',
      borrador: 'Borrador',
      borradorNota: 'Esta petición está en borrador: todavía no es una pieza del catálogo ni está ratificada. El contrato de `vista.json` tampoco está aprobado.',
      copiar: 'Copiar petición completa', copiado: 'Petición copiada. Pégala en la conversación con tu agente.', copiaFallo: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.',
      enlaceCopiado: 'Enlace copiado.',
      ficherosTitulo: 'Ficheros para consultar o comprobar el resultado',
      ficherosCabecera: ['Fichero', 'Para qué sirve', 'Tamaño', 'Huella', 'Acciones'],
      ficheros: {
        extractor: ['Extractor 3.0 · en obras', 'Genera el `vista.json` de un proyecto 3.0. Sin dependencias; lleva un LEEME en castellano y en inglés.'],
        contrato: ['Contrato', 'Qué contiene `vista.json` y por qué. Está en castellano.'],
        esquema: ['Esquema', 'Reglas formales para comprobar un fichero con cualquier validador de JSON Schema.'],
        'ejemplo-es': ['Ejemplo en castellano', 'El `vista.json` del conversor de temperatura, el de las capturas.'],
        'ejemplo-en': ['Ejemplo en inglés', 'El mismo proyecto, escrito en inglés.']
      },
      abrirEjemplo: 'Abrir', leer: 'Leer', descargar: 'Descargar', copiarEnlace: 'Copiar enlace',
      aviso: 'Un `vista.json` puede contener código, documentación y versiones anteriores de tus ficheros. Revísalo antes de compartirlo y déjalo fuera del control de versiones.',
      limite: 'Los rótulos del visor y lo que dibuja salen en el idioma de cada proyecto.'
    },
    sinJs: 'Esta página necesita JavaScript para enseñar la galería.'
  },
  en: {
    pagina: 'The project viewer · hardMent',
    salto: 'Skip to content',
    titulo: 'The project viewer',
    barra: 'Catalogue of agentic assets',
    explorar: 'Explore', fichas: 'Item sheets', arranque: 'Starter prompt', modelo: 'Project model', pestana: 'Viewer', glosario: 'Glossary', guia: 'Explanatory guide',
    idioma: 'Language',
    entradilla: 'What does this project ask for, which examples check it and which part of the code meets it? Open it as a map and follow the relations, using a temperature converter as the example.',
    obras: 'Model 3.0 · work in progress',
    galeria: {
      titulo: 'A project at a glance',
      etiqueta: 'Gallery of viewer screenshots',
      cuenta: '{n} of {t}',
      anterior: 'Previous', siguiente: 'Next',
      ampliar: 'Enlarge screenshot', cerrar: 'Close', marcas: 'Markers', marcasAyuda: 'Show or hide the numbers on the screenshot',
      abrirAqui: 'Open this view in the viewer',
      miniaturas: 'Choose a screenshot',
      zoom: 'Press the image to see it at full size. Escape closes it.',
      captura: 'A screenshot of the viewer, not the live application.',
      nota: 'These screenshots come from an example project, a temperature converter, with {piezas} pieces and {vinculos} relations between them. You can open it and walk through it at your own pace.',
      boton: 'Explore the converter in the viewer',
      botonSec: 'Open the Spanish example'
    },
    escenas: [
      { corto: 'Map', titulo: 'What is in the project?',
        texto: ['The converter turns degrees Celsius into Fahrenheit. Small as it is, it keeps apart what it wants to achieve, what is asked for, the examples that check it, the tests and the code.'],
        marcas: ['Each band gathers one kind of file: intentions, changes, specification, tests and code.', 'On the right, how many pieces there are of each kind.'],
        alt: 'The map of the temperature converter, with its files laid out in bands by kind.' },
      { corto: 'Requirement', titulo: 'What is asked for, and who ratified it?',
        texto: ['Pick requirement `FR-001` and its relations are drawn: which intention it comes from, which decision constrains it, which cases spell it out and which code meets it.'],
        marcas: ['The chosen requirement. The lines reach the pieces it is related to.', 'Its text, who is responsible, who ratified it and the list of relations. The project declares all of this.'],
        alt: 'Requirement FR-001 chosen on the map, with its relations and its details in the right-hand panel.' },
      { corto: 'Tests', titulo: 'How do we know it is met?',
        texto: ['Case `C02` says that 100 degrees Celsius are 212 degrees Fahrenheit. The entry in the inventory of protected tests joins that example to the requirement and to the test that checks it.'],
        marcas: ['The inventory entry for case `C02`, with the padlock of protected pieces.', 'What that entry protects and which test file it uses.'],
        alt: 'The inventory entry for case C02 chosen, joined to the requirement, the case and the test.' },
      { corto: 'Impact', titulo: 'What if we change the requirement tomorrow?',
        texto: ['From a requirement, the map follows its relations to show what would need checking. It is a good starting point, though there may be dependencies the project has not documented.'],
        marcas: ['The list of what would need updating, worked out from the relations the project declares.', 'The requirement and its cases, outlined on the map.'],
        alt: 'The map marks the cases, inventory entries and code that would need updating if FR-001 changed.' }
    ],
    origen: {
      titulo: 'Where does what you see come from?',
      parrafos: [
        'The viewer shows projects that follow hardMent model 3.0. That model is [[' + OBRAS + '?lang=en|work in progress]]: its names and rules may still change.',
        'A program reads your project folder and prepares a file called `vista.json`. The viewer sees nothing but that file, and draws the map from it. What it contains is described [[#contenido|below]].'
      ],
      faltaTitulo: 'What does it not show yet?',
      falta: [
        'The model 3.0 extractor reads the current state of the files. It does not yet rebuild the Git history, so you will not see requests step by step or the lines that changed.',
        'The viewer tells apart what is documented from what it has had to deduce, and it warns you about what is missing. Knowing who was supposed to approve a change, for example, does not prove that person approved it.'
      ]
    },
    contenido: {
      titulo: 'What vista.json contains',
      intro: 'It is a single file with a fixed format, the contract. What the project does not say is never made up: it is noted as missing information. The field names are in Spanish.',
      secciones: [
        ['proyecto, origen', 'The project name and which program generated the view.'],
        ['piezas', 'Each relevant file with its type (intention, change, requirement, case, test, code…), its title and its owners.'],
        ['vinculos', 'The relations between pieces: what each one meets, what it uses, what tests it, what it comes from.'],
        ['estados', 'The moments of the project and the files that existed in each. With the current extractor there is one: your working folder.'],
        ['peticiones', 'Each request with its steps and differences. The format allows it, but the current extractor leaves it empty.'],
        ['cobertura, avisos, discrepancias', 'How far the information goes, what is still unknown and what does not match between linked files.']
      ],
      cabecera: ['Section', 'What it holds'],
      procedenciaCabecera: ['Value', 'Meaning'],
      procedenciaTitulo: 'Where each piece of data comes from',
      procedenciaTexto: 'Every piece, link and value carries its provenance (`procedencia`), and the viewer shows it so that what was written is never confused with what was assumed.',
      procedencia: [
        ['declarado', 'The project writes it in a designated place and the file confirms it.'],
        ['inferido', 'The program works it out with a rule, for example a link inside a piece of text.'],
        ['deducido', 'It is calculated from other data, for example who approves, from the file of owners.'],
        ['guion', 'A person wrote it by hand to teach a case.']
      ],
      nivelesTitulo: 'How much it shows, depending on what the file has',
      nivelesTexto: 'The format has four levels and each needs the one before. The current extractor reaches the second.',
      niveles: [
        ['1. Structure', 'The model’s folders', 'The pieces, arranged by kind'],
        ['2. Links', 'Record headers: the requirement points to its code; the cases and the protected tests point to the requirement, and the viewer also reads that link backwards', 'The relations and the impact of a change'],
        ['3. Gate', 'The checking programs and their results, saved when each change is closed', 'The real check of each request and the tests that failed'],
        ['4. Values', 'The watched values, declared in the requirement', 'Mismatches between linked files before anything is run']
      ],
      nivelesCabecera: ['Level', 'The file has', 'The viewer shows']
    },
    usa: {
      titulo: 'Use it on your project',
      intro: 'The viewer uses `vista.json` to show how requirements, cases and tests are linked. To compare your application before and after the review, open `docs/value-map.html` in your project. [[/conocimiento-agentico/mapa-de-activos.html?lang=en#in-a-project|See an example of a project value map]].',
      tengoTitulo: 'I already have a vista.json file',
      tengo: [
        'Open the viewer and choose your `vista.json` with “Open vista.json…”. The file is read in your browser: it is not uploaded or sent to hardMent. The viewer page also carries a security policy that forbids any network connection, so it could not send it even if it tried.'
      ],
      abrir: 'Open the viewer', abrirEjemplo1: 'See the English example', abrirEjemplo2: 'See the Spanish example',
      noTengoTitulo: 'I do not have one yet',
      noTengo: [
        'If your project follows model 3.0 (it has an `agent-knowledge.json` that says so), download the extractor (the first file in the table below), unzip it outside the project and run `node path/to/extractor/extraer.mjs . > ../vista.json` from the project root. It reads the current files, including local changes. To review a commit, use a clean copy of it. It only needs Node 24 or later, installs nothing, writes nothing to your project and does not run its code unless you ask. Then open the file with “Open vista.json…”.',
        'If your project keeps its specifications in another way, we publish the `vista.json` contract, which says what the file must contain and how to check it, and your agent writes a program tailored to it. Open your project in the environment where you work with your agent, copy this prompt and paste it into the conversation. The addresses of the files are already inside, so there is nothing to fill in.'
      ],
      peticionTitulo: 'Prompt for your agent',
      borrador: 'Draft',
      borradorNota: 'This prompt is a draft: it is not yet a catalogue piece and has not been ratified. The `vista.json` contract has not been approved either.',
      copiar: 'Copy the full prompt', copiado: 'Prompt copied. Paste it into the conversation with your agent.', copiaFallo: 'Could not copy. Select the text and copy it by hand.',
      enlaceCopiado: 'Link copied.',
      ficherosTitulo: 'Files to consult or to check the result',
      ficherosCabecera: ['File', 'What it is for', 'Size', 'Fingerprint', 'Actions'],
      ficheros: {
        extractor: ['Extractor 3.0 · work in progress', 'Builds the `vista.json` of a 3.0 project. No dependencies; it comes with a README in Spanish and English.'],
        contrato: ['Contract', 'What `vista.json` contains and why. It is written in Spanish.'],
        esquema: ['Schema', 'Formal rules to check a file with any JSON Schema validator.'],
        'ejemplo-es': ['Spanish example', 'The same project, written in Spanish.'],
        'ejemplo-en': ['English example', 'The `vista.json` of the temperature converter, the one in the screenshots.']
      },
      abrirEjemplo: 'Open', leer: 'Read', descargar: 'Download', copiarEnlace: 'Copy link',
      aviso: 'A `vista.json` can contain code, documentation and earlier versions of your files. Check it before you share it, and keep it out of version control.',
      limite: 'The viewer’s labels and what it draws follow the language of each project.'
    },
    sinJs: 'This page needs JavaScript to show the gallery.'
  }
};

// La petición para el agente, en borrador. {extractor}, {contrato}, {esquema}, {ejemplo-es} y {ejemplo-en} son direcciones públicas.
export const PETICION = {
  es: [
    'Quiero ver este proyecto en el visor de hardMent.',
    'Lee el modelo del proyecto, si lo hay, y examina sus ficheros sin modificarlos.',
    'Si el proyecto sigue el modelo 3.0 (en obras), es decir, su `agent-knowledge.json` lo dice, descarga el extractor ({extractor}), descomprímelo fuera del proyecto y pruébalo desde la raíz antes de escribir otro programa con `node ruta/al/extractor/extraer.mjs . > ../vista.json`. Lee los ficheros actuales, incluidos los cambios locales. No añadas `--ejecutar` sin preguntarme: ejecuta código del proyecto.',
    'Lee el contrato de `vista.json` ({contrato}) y su esquema ({esquema}). Como ejemplos de un fichero correcto tienes {ejemplo-es} y {ejemplo-en}.',
    'En otro caso, escribe un programa que pueda ejecutar en este proyecto para generar `vista.json` siguiendo ese contrato. Quiero poder volver a ejecutarlo cuando cambie el proyecto.',
    'Incluye los ficheros y las relaciones entre requisitos, casos, código y pruebas que puedas acreditar. Si hay historial de Git, léelo sin modificarlo y añade las peticiones y los pasos que puedas reconstruir.',
    'Distingue los datos que el proyecto declara de los que hayas inferido o deducido. Si falta información, indícalo en la cobertura y en los avisos. No inventes aprobaciones, relaciones ni resultados de pruebas.',
    'Valida el fichero generado contra el esquema y contra las reglas de coherencia del contrato, y comprueba que el programa da siempre el mismo resultado si el proyecto no cambia.',
    'Antes de terminar, revisa si el fichero contiene información sensible. Déjalo fuera del control de versiones y no lo envíes a ningún servicio externo.',
    'Dime dónde está el fichero, qué orden debo ejecutar para regenerarlo, qué comprobaciones has superado y qué información del proyecto no has podido recuperar.'
  ],
  en: [
    'I want to see this project in the hardMent viewer.',
    'Read the project model, if there is one, and examine its files without modifying them.',
    'If the project follows model 3.0 (work in progress), that is, its `agent-knowledge.json` says so, download the extractor ({extractor}), unzip it outside the project and try it from the project root before writing another program using `node path/to/extractor/extraer.mjs . > ../vista.json`. It reads the current files, including local changes. Do not add `--ejecutar` without asking me: it runs code from the project.',
    'Read the `vista.json` contract ({contrato}) and its schema ({esquema}). For examples of a correct file, see {ejemplo-es} and {ejemplo-en}.',
    'Otherwise, write a program I can run in this project to generate `vista.json` following that contract. I want to be able to run it again whenever the project changes.',
    'Include the files and the relations between requirements, cases, code and tests that you can back up. If there is a Git history, read it without modifying it and add the requests and steps you can reconstruct.',
    'Keep what the project declares apart from what you have inferred or deduced. If information is missing, say so in the coverage and in the warnings. Do not invent approvals, relations or test results.',
    'Validate the generated file against the schema and against the contract’s consistency rules, and check that the program gives the same result every time if the project has not changed.',
    'Before you finish, check whether the file contains sensitive information. Keep it out of version control and do not send it to any external service.',
    'Tell me where the file is, which command I should run to regenerate it, which checks it passed and which project information you could not recover.'
  ]
};
