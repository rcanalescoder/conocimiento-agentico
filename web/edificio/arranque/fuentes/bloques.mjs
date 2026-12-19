// La petición de inicio (P-142), explicada bloque a bloque: lo que el texto de la petición no dice de sí mismo.
//
// Aquí NO se copia la petición. Su texto se lee de catalog/starter/P-142/peticion.md (castellano) y de
// web/traduccion-en/piezas/P-142.md (inglés). Cada bloque es un párrafo y lleva la huella de ese párrafo en los dos
// idiomas: si la petición cambia, build/arranque-pagina.mjs falla y dice qué bloque hay que revisar. Después de
// revisar su explicación, se pone aquí la huella nueva (la imprime el propio generador).
//
// Cada bloque:
//   id, n             identificador estable (el mismo en los dos idiomas) y número de párrafo
//   huella            primeros 12 caracteres del sha256 del párrafo, en es y en
//   apartados         opcional: [frase desde la que empieza, título es, título en]; rótulos que no se copian
//   hilos             el recorrido: frase (número de frase del párrafo y sus primeras palabras en castellano),
//                     capacidad del catálogo (null, una o una lista), piezas del catálogo que la amplían ('P-043') o que son una
//                     alternativa (['P-045', 'alternativa']), rutas del modelo que crea (en castellano,
//                     como las escribe el apartado `arranque` de modelo.json; `entidad:x` para las que se crean al trabajar)
//                     y la comprobación que la vigila (una clave de COMPROBACIONES). Con `trozo` ({ es, en }, literal) el
//                     hilo trata solo esa parte de la frase. Qué cubre cada pieza y qué añade la petición, en reparto.mjs.
//                     Cada frase tiene al menos un hilo: la que no deja fichero ni tiene pieza la cumple el agente por instrucción.
//                     Antes de relacionar una pieza, se lee su texto en catalog/.
//   es, en            idea (párrafos), ejemplo, siLoQuitas, y opcionalmente alinear (dónde la petición publicada no sigue
//                     todavía el modelo) y sinProteger (lo que queda sin proteger aunque se cumpla el bloque)
//
// Marcas dentro de un texto: `código` y **negrita**.

export const CAPITULOS = [
  { id: 'acordar', color: '#0b8790', bloques: [1, 2, 3],
    es: { titulo: 'Acordar antes de construir', entender: 'Qué decides tú, qué te propone el agente y dónde queda escrito lo que acordáis.' },
    en: { titulo: 'Agree before you build', entender: 'What you decide, what the agent proposes and where your agreements are written down.' } },
  { id: 'organizar', color: '#34407f', bloques: [4, 5],
    es: { titulo: 'Organizar el proyecto', entender: 'Cómo una petición tuya acaba convertida en requisito, casos, pruebas y código, cada cosa en su carpeta.' },
    en: { titulo: 'Organise the project', entender: 'How a request of yours becomes a requirement, cases, tests and code, each in its own folder.' } },
  { id: 'proteger', color: '#b02a63', bloques: [6, 7, 8, 9],
    es: { titulo: 'Proteger lo aprobado', entender: 'Qué impide que el agente cambie las reglas para que una prueba pase y quién puede autorizar una excepción.' },
    en: { titulo: 'Protect what you approve', entender: 'What stops the agent from changing the rules to make a test pass, and who can authorise an exception.' } },
  { id: 'diario', color: '#8a6a10', bloques: [10, 11, 12, 13],
    es: { titulo: 'Trabajar a diario', entender: 'Cómo mantener el proyecto limpio y retomarlo otro día, en otra sesión, sin empezar de cero.' },
    en: { titulo: 'Everyday work', entender: 'How to keep the project tidy and pick it up another day, in another session, without starting from scratch.' } },
  { id: 'control', color: '#17365d', bloques: [14, 15],
    es: { titulo: 'Conservar el control', entender: 'Cuándo tiene que consultarte el agente y qué puede hacer por su cuenta.' },
    en: { titulo: 'Stay in control', entender: 'When the agent has to check with you and what it may do on its own.' } },
  { id: 'demostrar', color: '#753863', bloques: [16, 17],
    es: { titulo: 'Exigir una demostración', entender: 'Qué pedir antes de aceptar el trabajo y cómo saber qué se ha instalado.' },
    en: { titulo: 'Ask for proof', entender: 'What to ask for before accepting the work and how to find out what has been installed.' } }
];

// Cómo se vigila cada cosa. tipo: 'local' (se ejecuta en tu ordenador), 'remota' (se ejecuta en el repositorio y
// solo funciona cuando la activas tú) o 'instruccion' (solo la instrucción escrita). soloAvisa: se ejecuta, pero no
// impide nada. tabla: false la deja fuera de la tabla final.
export const COMPROBACIONES = {
  'orden-comprobar': { tipo: 'local',
    es: { nombre: 'La orden comprobar', quien: 'La lanzas tú o el agente; la integración continua la lanza en cada cambio.', cuando: 'Antes de integrar y siempre que quieras saber si el proyecto cumple lo aprobado.', evidencia: 'Su salida: qué fichero falla, qué requisito o decisión lo protege y quién responde de él.', activar: 'Nada para usarla. Para que impida integrar, márcala como comprobación obligatoria en la rama principal.' },
    en: { nombre: 'The check command', quien: 'You or the agent run it; continuous integration runs it on every change.', cuando: 'Before integrating, and whenever you want to know whether the project meets what was approved.', evidencia: 'Its output: which file fails, which requirement or decision protects it and who is responsible for it.', activar: 'Nothing, to use it. For it to block integration, make it a required check on the main branch.' } },
  'hooks-proteger': { tipo: 'local',
    es: { nombre: 'Permisos y hooks que protegen lo aprobado', quien: 'La herramienta del agente, por su cuenta, antes de cada edición y de cada orden de terminal. El catálogo los trae hechos: H-02 y H-08.', cuando: 'Cada vez que el agente intenta editar un fichero o ejecutar una orden.', evidencia: 'En la conversación: el intento bloqueado o, en Claude Code, la pregunta del hook antes de aplicarlo.', activar: { claude: 'Cerrar y volver a abrir la sesión si tu herramienta solo carga permisos y hooks al empezar.', codex: 'Marcar el proyecto como de confianza y aprobar los hooks con /hooks; hay que volver a aprobarlos cada vez que cambie su declaración. El agente no puede escribir en `.codex/`: te deja preparada una orden que lo coloca todo y la lanzas tú.' }, limite: 'Frena los errores del agente; no frena a quien tenga acceso a tu terminal. Actúan en las llamadas configuradas: el de la terminal reconoce algunas rutas implícitas y bucles, pero un script puede ocultar la escritura.' },
    en: { nombre: 'Permissions and hooks that protect approved work', quien: 'The agent’s tool, on its own, before every edit and every terminal command. The catalogue has them ready-made: H-02 and H-08.', cuando: 'Every time the agent tries to edit a file or run a command.', evidencia: 'In the conversation: the blocked attempt or, in Claude Code, the hook’s question before it is applied.', activar: { claude: 'Close the session and open it again if your tool only loads permissions and hooks at start-up.', codex: 'Mark the project as trusted and approve the hooks with /hooks; they have to be approved again whenever their declaration changes. The agent cannot write to `.codex/`: it leaves you a command that puts everything in place, and you run it.' }, limite: 'It stops the agent’s mistakes; it does not stop anyone with access to your terminal. They act on the configured calls: the terminal one recognises some implicit paths and loops, but a script can hide the write.' } },
  'hook-editar': { tipo: 'local', soloAvisa: true,
    es: { nombre: 'Las pruebas tras cada edición', quien: 'Un hook, después de cada edición de código (en el catálogo, H-03).', cuando: 'En el momento, mientras el agente trabaja.', evidencia: 'Si fallan, hasta 25 líneas del final de su salida en la conversación. Si pasan, el hook intenta actualizar una marca de tiempo y no dice nada; ese silencio también puede significar que no se ejecutó nada.', activar: { claude: 'Volver a abrir la sesión si los hooks se cargan al empezar.', codex: 'Aprobarlo con /hooks, en un proyecto de confianza, y volver a aprobarlo si cambia su declaración.' }, limite: 'Avisa pronto, pero no impide integrar: eso lo hace la orden comprobar.' },
    en: { nombre: 'Tests after every edit', quien: 'A hook, after every code edit (in the catalogue, H-03).', cuando: 'Straight away, while the agent is working.', evidencia: 'On failure, up to 25 trailing lines of their output in the conversation. On success the hook tries to update a timestamp and says nothing; that silence can also mean nothing ran.', activar: { claude: 'Open the session again if hooks are loaded at start-up.', codex: 'Approve it with /hooks, in a trusted project, and approve it again if its declaration changes.' }, limite: 'It warns early but does not block integration: the check command does that.' } },
  'hook-contexto': { tipo: 'local', soloAvisa: true,
    es: { nombre: 'Lo que nombra cada fichero', quien: 'Un hook, al abrir o crear un fichero de código (en el catálogo, H-09).', cuando: 'Antes de que el agente lo edite.', evidencia: 'La lista de requisitos, decisiones y contratos que nombran ese fichero.', activar: { claude: 'Volver a abrir la sesión si los hooks se cargan al empezar.', codex: 'Aprobarlo con /hooks, en un proyecto de confianza, y volver a aprobarlo si cambia su declaración.' }, limite: 'Informa al agente; no bloquea nada.' },
    en: { nombre: 'What names each file', quien: 'A hook, when a code file is opened or created (in the catalogue, H-09).', cuando: 'Before the agent edits it.', evidencia: 'The list of requirements, decisions and contracts that name that file.', activar: { claude: 'Open the session again if hooks are loaded at start-up.', codex: 'Approve it with /hooks, in a trusted project, and approve it again if its declaration changes.' }, limite: 'It informs the agent; it blocks nothing.' } },
  aprobar: { tipo: 'local',
    es: { nombre: 'La orden aprobar', quien: 'Tú, en tu terminal. Resérvatela con permisos propios y prueba que al agente se le deniega: H-08 por sí solo no lo garantiza.', cuando: 'Cada vez que ratificas un requisito, sus casos, una prueba o el cambio de algo aprobado.', evidencia: 'En las fichas, quién aprobó, la fecha y el commit del contenido aprobado. Una prueba protegida se identifica por su caso y su entrada en el inventario, sin campos de firma propios.', limite: 'En tu ordenador, el bloqueo depende de los permisos de la herramienta; la protección completa llega con la revisión obligatoria del repositorio.' },
    en: { nombre: 'The approve command', quien: 'You, in your terminal. Reserve it for yourself with separate permissions and test that the agent is denied: H-08 alone does not guarantee it.', cuando: 'Every time you ratify a requirement, its cases, a test or a change to something approved.', evidencia: 'In the entries, who approved, the date and the commit of the approved content. A protected test is identified by its case and its inventory entry, without signature fields of its own.', limite: 'On your computer the block depends on the tool’s permissions; full protection comes with the repository’s required review.' } },
  ci: { tipo: 'remota',
    es: { nombre: 'La integración continua y la rama protegida', quien: 'El repositorio remoto, en cada cambio.', cuando: 'Al proponer que algo entre en la rama principal.', evidencia: 'La comprobación en rojo o en verde junto al cambio.', activar: 'En la rama principal, exigir que la comprobación pase antes de integrar.' },
    en: { nombre: 'Continuous integration and the protected branch', quien: 'The remote repository, on every change.', cuando: 'When something is proposed for the main branch.', evidencia: 'The check, red or green, next to the change.', activar: 'On the main branch, require the check to pass before anything is integrated.' } },
  codeowners: { tipo: 'remota',
    es: { nombre: 'La revisión de los responsables', quien: 'El repositorio, con el fichero CODEOWNERS.', cuando: 'Cuando un cambio toca una carpeta que tiene responsable.', evidencia: 'La aprobación de la persona responsable, registrada en el cambio.', activar: 'En la rama principal, exigir la revisión de los responsables y que caduque si se suben cambios nuevos. Que el agente trabaje con una cuenta distinta de la tuya.' },
    en: { nombre: 'Review by the owners', quien: 'The repository, using the CODEOWNERS file.', cuando: 'When a change touches a folder that has an owner.', evidencia: 'The owner’s approval, recorded on the change.', activar: 'On the main branch, require review from code owners and dismiss approvals when new changes are pushed. Have the agent work with an account other than yours.' } },
  diente: { tipo: 'local',
    es: { nombre: 'Pruebas con dientes', quien: 'El agente, una vez por requisito; después, la orden comprobar vigila el inventario.', cuando: 'Al aprobar un requisito que tiene prueba, y en cada comprobación.', evidencia: '`tests/dientes.yaml` y la nota de qué se rompió a propósito y cómo falló la prueba.', limite: 'Se demuestra una vez: si cambian mucho el código o la prueba, conviene repetirlo.' },
    en: { nombre: 'Tests with teeth', quien: 'The agent, once per requirement; afterwards the check command watches the inventory.', cuando: 'When a requirement with a test is approved, and on every check.', evidencia: '`tests/teeth.yaml` and the note of what was broken on purpose and how the test failed.', limite: 'It is shown once: if the code or the test changes a lot, it is worth repeating.' } },
  instruccion: { tipo: 'instruccion',
    es: { nombre: 'La instrucción escrita', quien: 'El agente, si la sigue.', cuando: 'Mientras trabaja.', evidencia: 'Lo que encuentres en los ficheros y en la bitácora.', activar: 'Revisarlo tú de vez en cuando.', limite: 'Ningún programa lo comprueba.' },
    en: { nombre: 'The written instruction', quien: 'The agent, if it follows it.', cuando: 'While it works.', evidencia: 'Whatever you find in the files and in the logbook.', activar: 'Check it yourself from time to time.', limite: 'No program checks it.' } },
  repaso: { tipo: 'instruccion',
    es: { nombre: 'El repaso final y la tabla', quien: 'El agente, antes de decir que ha terminado.', cuando: 'Al terminar el arranque y cada vez que apruebas una decisión o dejas un requisito sin prueba.', evidencia: 'La tabla de tres columnas.', activar: 'Leerla y contrastarla con las demostraciones.', limite: 'Es la palabra del agente hasta que ves las demostraciones.' },
    en: { nombre: 'The final review and the table', quien: 'The agent, before saying it has finished.', cuando: 'When setup ends, and every time you approve a decision or leave a requirement without a test.', evidencia: 'The three-column table.', activar: 'Read it and compare it with the demonstrations.', limite: 'It is the agent’s word until you see the demonstrations.' } },
  demostracion: { tipo: 'instruccion', tabla: false,
    es: { nombre: 'Las tres demostraciones', quien: 'El agente, delante de ti.', cuando: 'Al terminar el arranque.', evidencia: 'Tres intentos bloqueados y el recorrido de un requisito, fichero a fichero.', activar: 'Pedirlas si no te las ofrece.' },
    en: { nombre: 'The three demonstrations', quien: 'The agent, in front of you.', cuando: 'When setup ends.', evidencia: 'Three blocked attempts and the path of a requirement, file by file.', activar: 'Ask for them if they are not offered.' } }
};

export const BLOQUES = [
  { id: 'acuerdo', n: 1, huella: { es: '904463128036', en: '55580e9ed6a2' },
    hilos: [
      { f: 2, a: 'La idea es', cap: 'CAP-0030', pz: ['P-035', 'P-037', 'P-140'], crea: ['cases/', 'tests/dientes.yaml'], com: 'orden-comprobar' },
      { f: 4, a: 'Dime también', cap: 'CAP-0032', pz: ['P-081', 'P-041', 'P-069'], crea: [], com: 'repaso' },
      { f: 1, a: 'Quiero arrancar', cap: null, pz: [['P-000', 'alternativa']], crea: [], com: 'instruccion' },
      { f: 3, a: 'Lo que acordemos', cap: null, pz: ['P-094', 'P-062'], crea: ['comprobar'], com: 'orden-comprobar' }
    ],
    es: {
      idea: ['Es el párrafo que da sentido a todo lo demás. Le dices al agente que la aplicación se va a juzgar con unas pruebas cuyos resultados se deciden antes de programar, y que esas pruebas no las puede tocar él. Cuando un cambio posterior estropee algo que ya funcionaba (lo que se llama una regresión), la prueba de ese caso te avisará al ejecutarse; lo que ningún caso recoge sigue sin vigilancia.',
        'La última frase es la más fácil de pasar por alto. Ninguna especificación lo cubre todo, y pedir que te diga qué queda sin comprobar te enseña los huecos desde el principio, antes de que provoquen un fallo.'],
      ejemplo: 'Encargas una calculadora de propinas. Acordáis que, con una cuenta de 40 euros y un 10 %, la propina es de 4 euros. Ese 4 queda escrito como resultado esperado. Si dentro de un mes el agente cambia el redondeo y en ese caso sale 4,50, lo sabrás cuando se ejecute la prueba protegida; un fallo que ningún caso recoge puede pasar inadvertido. Lo que nadie escribió (por ejemplo, qué pasa con una cuenta negativa) no aparece solo en ninguna lista: si al revisar el cambio detectáis que falta ese caso, lo anotáis como pendiente.',
      siLoQuitas: 'El agente sigue construyendo, pero el criterio para dar algo por bueno vuelve a ser su palabra. Las pruebas que escriba pueden amoldarse al código en lugar de vigilarlo, y nadie te avisa de lo que se quedó sin cubrir.'
    },
    en: {
      idea: ['This is the paragraph that gives meaning to everything else. You tell the agent that the application will be judged by tests whose results are decided before any code is written, and that the agent cannot touch those tests. When a later change breaks something that used to work (a regression), the test for that case will warn you when it runs; whatever no case covers is still unwatched.',
        'The last sentence is the easiest to overlook. No specification covers everything, and asking the agent to tell you what is left unchecked shows you the gaps from the start, before they cause a failure.'],
      ejemplo: 'You ask for a tip calculator. You agree that a 40-euro bill with a 10% tip gives a 4-euro tip. That 4 is written down as the expected result. If a month later the agent changes the rounding and that case returns 4.50, you will find out when the protected test runs; a fault that no case covers may go unnoticed. Whatever nobody wrote down (what happens with a negative bill, say) does not appear on any list by itself: if the review reveals that the case is missing, you record it as an open question.',
      siLoQuitas: 'The agent keeps building, but the standard for accepting work goes back to being its word. The tests it writes may bend to fit the code instead of watching it, and nobody tells you what was left uncovered.'
    } },

  { id: 'conversacion', n: 2, huella: { es: '691f0a56eaed', en: 'e2e1b4e468c4' },
    apartados: [[1, 'La conversación', 'The conversation'], [5, 'Las piezas del catálogo', 'The catalogue pieces']],
    hilos: [
      { f: 1, a: 'Pídeme lo que quiero', cap: 'CAP-0094', pz: ['S-registrar-intencion'], crea: ['intentions/proposito.md', 'intentions/INT-0001.md'], com: 'instruccion' },
      { f: 2, a: 'Si tienes dudas', cap: 'CAP-0002', pz: ['S-aclarar', 'P-003'], crea: [], com: 'instruccion' },
      { f: 3, a: 'Pregúntame por lo que', cap: 'CAP-0016', pz: ['S-aclarar', 'S-decisiones'], crea: ['adr/'], com: 'instruccion' },
      { f: 6, a: 'Usa esas piezas', cap: null, pz: ['P-138'], crea: ['.claude/hooks/proyecto.json', '.codex/hooks/proyecto.json'], com: 'instruccion' },
      { f: 7, a: 'Las skills se instalan', cap: 'CAP-0138', pz: ['P-138'], crea: ['.claude/skills/', '.agents/skills/'], com: 'instruccion' },
      { f: 9, a: 'Al terminar', cap: null, pz: ['S-mantener-skills'], crea: ['conocimiento-agentico.json'], com: 'instruccion' },
      { f: 4, a: 'Antes de escribir código', cap: null, pz: ['P-017'], crea: [], com: 'instruccion' },
      { f: 5, a: 'Si tienes el catálogo', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 8, a: 'Si alguna no encaja', cap: null, pz: ['P-126', 'P-059'], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Antes de que exista una sola línea de código, el agente te pregunta qué quieres y te propone cómo podría funcionar. Junta sus dudas para no interrumpirte a cada rato. El reparto queda claro: lo que hace la aplicación lo decides tú, con ejemplos; las decisiones técnicas te las propone él, con su motivo, y las deja apuntadas.',
        'La segunda mitad le pide que use las piezas del catálogo antes de escribir las suyas. Copiar sus programas sin cambiarlos permite comprobar después, con la huella de cada programa, que son los del catálogo. Lo propio de tu proyecto (carpetas, tipos de fichero, la orden de las pruebas) va aparte, en `proyecto.json`, para que el programa copiado no se toque.',
        'Con las dos herramientas, los hooks se declaran en las dos y comparten los programas y su configuración. El modelo enumera las rutas de cada herramienta por separado, y entre las de Codex está `.codex/hooks/proyecto.json`; los programas, en cambio, piden que exista una sola copia. Por eso esta página reserva esa ruta para cuando solo se usa Codex.'],
      ejemplo: 'Pides una aplicación para repartir los gastos de un viaje. El agente te pregunta de una vez si un gasto se reparte siempre a partes iguales, qué pasa si alguien se va antes y en qué moneda se paga. Te propone guardar los datos en un fichero local en vez de en una base de datos, porque sois cuatro personas, y deja escrito el motivo. No necesitas saber qué es una base de datos para aprobarlo o para pedir otra cosa.',
      siLoQuitas: 'El agente empieza a programar con lo que ha entendido. Las dudas aparecen tarde, mezcladas con el código, y las decisiones técnicas se quedan sin motivo escrito, así que nadie puede revisarlas después. Sin la parte del catálogo, escribirá sus propias versiones de piezas que ya existen.'
    },
    en: {
      idea: ['Before a single line of code exists, the agent asks you what you want and suggests how it could work. It gathers its questions so it does not interrupt you every few minutes. The division of labour is clear: you decide what the application does, with examples; the agent proposes the technical decisions, with its reasons, and writes them down.',
        'The second half asks it to use the catalogue’s pieces before writing its own. Copying their programs unchanged means you can later check, using each program’s fingerprint, that they are the catalogue’s. Whatever is specific to your project (folders, file types, the test command) goes separately in `project.json`, so the copied program is left untouched.',
        'With both tools, the hooks are declared in each and share the programs and their configuration. The model lists each tool’s paths separately, and Codex’s include `.codex/hooks/project.json`; the programs, however, ask for a single copy. That is why this page reserves that path for when Codex is used alone.'],
      ejemplo: 'You ask for an app to split the costs of a trip. The agent asks you, all at once, whether a cost is always split equally, what happens if someone leaves early and which currency is used. It suggests keeping the data in a local file rather than a database, because there are only four of you, and writes down the reason. You do not need to know what a database is to approve that or ask for something else.',
      siLoQuitas: 'The agent starts programming with whatever it has understood. Questions come up late, mixed in with the code, and technical decisions are left without a written reason, so nobody can review them later. Without the catalogue part, it will write its own versions of pieces that already exist.'
    } },

  { id: 'vocabulario', n: 3, huella: { es: '96bb6b0776f1', en: '02eb7be688a3' },
    apartados: [[1, 'El vocabulario y la bitácora', 'Vocabulary and logbook'], [6, 'Las palabras del método', 'The words of the method']],
    hilos: [
      { f: 1, a: 'Puedes ir fijando', cap: 'CAP-0007', pz: ['P-021', 'P-010'], crea: ['docs/glosario.md'], com: 'instruccion' },
      { f: 2, a: 'Quiero una estructura', cap: 'CAP-0018', pz: ['P-017', 'P-018'], crea: ['README.md'], com: 'instruccion',
        trozo: { es: 'que tenga en la raíz un documento con lo que hace el proyecto', en: 'at the root, a document describing what the project does' } },
      { f: 2, a: 'Quiero una estructura', cap: 'CAP-0092', pz: ['P-027'], crea: ['BITACORA.md'], com: 'instruccion',
        trozo: { es: 'un cuaderno de bitácora donde vayas apuntando los cambios que te pido, con la fecha, mis palabras y lo que decidimos', en: 'a logbook where you note down the changes I ask you for, with the date, my words and what we decided' } },
      { f: 3, a: 'Apunta ahí también', cap: 'CAP-0006', pz: ['P-032', 'P-042'], crea: ['BITACORA.md'], com: 'instruccion' },
      { f: 6, a: 'Las de nuestra forma', cap: null, pz: ['P-017'], crea: ['docs/metodo.md'], com: 'instruccion' },
      { f: 4, a: 'Las palabras de la aplicación', cap: null, pz: ['P-021', 'P-017'], crea: ['docs/glosario.md'], com: 'instruccion' },
      { f: 5, a: 'Escribe cada término', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 7, a: 'El propósito es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 8, a: 'Una intención es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 9, a: 'Un cambio es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 10, a: 'Un requisito es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 11, a: 'Un caso es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 12, a: 'Una prueba es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 13, a: 'Una decisión es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 14, a: 'Un contrato es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 15, a: 'La evidencia es', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 16, a: 'Cuando apruebo', cap: null, pz: ['P-114'], crea: ['aprobar'], com: 'aprobar' },
      { f: 17, a: 'La especificación es', cap: null, pz: [], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Este párrafo crea la memoria escrita del proyecto. El vocabulario evita llamar a una misma cosa de tres maneras, que es una fuente silenciosa de errores: si en un sitio pone «cliente» y en otro «usuario», el agente puede pensar que son dos cosas distintas.',
        'Hay dos vocabularios. El de tu aplicación (`docs/glosario.md`) lo construís juntos, y su columna «No usar» recoge los sinónimos que confunden. Cada término se escribe con la ficha de la plantilla `glosario.md` del catálogo, tal como viene: solo se rellena su contenido, para que todos los glosarios tengan la misma forma y los programas puedan leerlos. El de la forma de trabajar (`docs/metodo.md`) ya viene escrito en la petición y es igual en todos los proyectos: propósito, intención, cambio, requisito, caso, prueba, decisión, contrato, evidencia, ratificado y especificación.',
        'Tus palabras se guardan en la intención; la bitácora recoge la fecha, la referencia a esa intención, lo que decidisteis y los supuestos, y en el arranque puede citar la petición inicial. Lo que el agente decide por su cuenta va allí marcado como supuesto, porque suele ser lo que sorprende semanas después.'],
      ejemplo: 'En una aplicación de reservas acordáis que la palabra buena es «reserva» y que «cita» y «turno» van en «No usar». Un día el agente decide, sin que se lo pidas, que una reserva sin pagar caduca a los 15 minutos. En la bitácora aparece como supuesto. Lo lees, ves que no lo querías y lo corriges antes de que le pase a un cliente.',
      siLoQuitas: 'En cada sesión el agente usa las palabras que le parecen, y los supuestos que toma se quedan escondidos en el código. Cuando algo sorprende, no hay dónde mirar quién lo decidió ni por qué.',
      alinear: ['La petición pide «un cuaderno de bitácora» sin decir cómo se llama. El modelo 2.7.2 fija el nombre `BITACORA.md` y la forma de cada entrada: la fecha y un título, y debajo las líneas «Petición», «Decidimos» y «Supuestos». También fija las ocho columnas del glosario y su cabecera, de las que la petición solo nombra «No usar». El documento de la raíz se llama `README.md`. Se alineará con el modelo en la próxima edición.']
    },
    en: {
      idea: ['This paragraph creates the project’s written memory. The vocabulary stops the same thing from being called three different names, which is a quiet source of errors: if one place says “customer” and another says “user”, the agent may think they are two different things.',
        'There are two vocabularies. The one for your application (`docs/glossary.md`) you build together, and its «Avoid» column collects the synonyms that cause confusion. Each term is written with the entry from the catalogue’s `glossary.md` template, as it comes: only its content is filled in, so that every glossary has the same shape and programs can read it. The one for the way of working (`docs/method.md`) is already written in the prompt and is the same in every project: purpose, intention, change, requirement, case, test, decision, contract, evidence, ratified and specification.',
        'Your words are kept in the intention; the logbook records the date, the reference to that intention, what you decided and the assumptions, and at setup it can cite the starter prompt. Whatever the agent decides on its own goes there marked as an assumption, because that is usually what surprises you weeks later.'],
      ejemplo: 'In a booking app you agree that the right word is “booking” and that “appointment” and “slot” go under «Avoid». One day the agent decides, without being asked, that an unpaid booking expires after 15 minutes. It appears in the logbook as an assumption. You read it, see that it is not what you wanted and correct it before it happens to a customer.',
      siLoQuitas: 'In every session the agent uses whatever words it likes, and the assumptions it makes stay hidden in the code. When something surprises you, there is nowhere to look up who decided it or why.',
      alinear: ['The prompt asks for “a logbook” without naming it. Model 2.7.2 fixes the name `LOGBOOK.md` and the form of each entry: the date and a title, followed by the lines “Request”, “We decided” and “Assumptions”. It also fixes the glossary’s eight columns and its header, of which the prompt only names «Avoid». The document at the root is `README.md`. It will be brought into line with the model in the next edition.']
    } },

  { id: 'carpetas', n: 4, huella: { es: '01b39dbbc950', en: '021781c58802' },
    apartados: [[1, 'Las carpetas y su nota', 'The folders and their note'], [3, 'La ficha de cada requisito', 'The entry for each requirement'], [6, 'Casos, contratos y decisiones', 'Cases, contracts and decisions'], [10, 'Pruebas y cambios', 'Tests and changes'], [12, 'Documentación y un solo sitio para cada dato', 'Documentation and one place for each fact']],
    hilos: [
      { f: 1, a: 'Crea también estas carpetas', cap: 'CAP-0018', pz: ['P-017'], crea: ['entidad:notaDeCarpeta'], com: 'instruccion' },
      { f: 2, a: 'En intentions', cap: 'CAP-0094', pz: ['S-registrar-intencion', 'P-017'], crea: ['intentions/', 'intentions/proposito.md', 'intentions/INT-0001.md'], com: 'instruccion' },
      { f: 3, a: 'En specs', cap: 'CAP-0003', pz: ['P-017'], crea: ['specs/', 'entidad:requisito'], com: 'instruccion' },
      { f: 4, a: 'La ficha sigue', cap: 'CAP-0013', pz: ['P-017'], crea: ['entidad:requisito'], com: 'orden-comprobar' },
      { f: 6, a: 'En cases', cap: null, pz: ['P-017', 'S-casos-limite'], crea: ['cases/', 'entidad:casos'], com: 'instruccion' },
      { f: 7, a: 'En contracts', cap: 'CAP-0043', pz: ['P-017', 'P-141'], crea: ['contracts/'], com: 'instruccion' },
      { f: 8, a: 'En adr', cap: 'CAP-0016', pz: ['S-decisiones', 'P-106'], crea: ['adr/', 'entidad:decision'], com: 'instruccion' },
      { f: 10, a: 'En tests', cap: null, pz: ['P-069', 'P-017', 'S-diente'], crea: ['tests/', 'tests/dientes.yaml', 'tests/dientes/'], com: 'diente' },
      { f: 11, a: 'En changes', cap: 'CAP-0090', pz: ['S-proponer-cambio', 'S-incorporar-cambio', 'S-cierre'], crea: ['changes/', 'changes/archivo/', 'entidad:cambio'], com: 'instruccion' },
      { f: 12, a: 'En docs', cap: 'CAP-0020', pz: ['P-010', 'P-017', 'P-130'], crea: ['docs/', 'docs/modelo-dominio.md'], com: 'instruccion' },
      { f: 5, a: 'Debajo, una frase', cap: null, pz: ['P-017', 'S-requisitos'], crea: ['entidad:requisito'], com: 'instruccion' },
      { f: 9, a: 'Si una decisión prohíbe', cap: null, pz: ['H-09', 'S-decisiones'], crea: ['entidad:decision'], com: 'instruccion' },
      { f: 13, a: 'Lo que vale hoy', cap: null, pz: ['P-104', 'S-incorporar-cambio'], crea: [], com: 'instruccion' },
      { f: 14, a: 'Escribe cada dato', cap: null, pz: [], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Aquí se decide dónde vive cada cosa. Las carpetas que señala el modelo llevan una nota (un título con la ruta, una línea en blanco y una línea que dice qué guarda), para que tú o cualquier agente sepáis dónde buscar sin preguntar. Las carpetas siguen el camino de una idea: tu petición llega a `intentions`, se convierte en requisito en `specs`, sus ejemplos van a `cases`, las pruebas a `tests` y las decisiones técnicas a `adr`. Un cambio abierto en `changes` puede estar pendiente o ratificado, pero solo está vigente lo integrado en la rama principal; `changes/archivo` conserva tanto los cambios integrados como los abandonados.',
        'La ficha de cada requisito sigue la plantilla `requisito.md` y empieza con una cabecera que pueden leer los programas: dice qué está aprobado y quién lo aprobó, y enlaza la intención, las decisiones y el código. Los casos se buscan por el requisito, en Markdown o en JSON, y una prueba cuenta cuando cita el caso completo (por ejemplo, FR-018-C01) en un fichero admitido de `tests/`. Si una decisión prohíbe o exige algo, su apartado «Cómo se comprueba» da la ruta de la comprobación o dice que no la hay, y eso se avisa al proponerla; que exista el apartado no demuestra que haya un control activo. Lo que viene del catálogo no se rehace: `dientes.yaml` y las plantillas de `docs/plantillas/` (`adr.md`, `casos.md`, `cierre.md`, `delta.md` y `requisito.md`) se copian sin cambiarles la forma y no se inventan otras, para que los programas encuentren siempre la misma estructura. La última frase evita una trampa frecuente: si un dato está escrito en dos sitios, tarde o temprano los dos dirán cosas distintas.'],
      ejemplo: 'Pides que el juego dé una vida extra al llegar a 10.000 puntos. Tu frase queda en `intentions/INT-0004.md`. La vida extra se propone en `changes/`. Cuando ratificas el cambio, se prepara `specs/juego/FR-018.md` con sus casos (9.999 puntos, ninguna vida; 10.000, una vida) en `cases/FR-018.md`, y la versión vigente cambia al integrarlo. La prueba que los comprueba se apunta en `tests/dientes.yaml`.',
      siLoQuitas: 'El agente coloca los ficheros donde le parece y en cada sesión inventa un sitio nuevo. Sin cabeceras legibles, ninguna orden puede saber qué está aprobado, y las protecciones de los bloques siguientes no tienen nada que proteger.',
      sinProteger: ['El modelo deja que dos entradas del inventario compartan fichero de prueba, pero H-02 bloquea cualquier edición si `tests/dientes.yaml` repite una prueba, incluso las ajenas al inventario. Mientras dure esa incompatibilidad, usa un fichero de prueba por entrada.'],
      alinear: ['La petición pide que la cabecera nombre también los casos y las pruebas de cada requisito. En el modelo 2.7.2 los casos se encuentran por el nombre de su fichero (`cases/FR-018.md` o, si una prueba lee los casos como datos, `cases/FR-018.json` en su lugar) y las pruebas, por la cita del identificador completo del caso dentro de `tests/`. La cabecera usa claves fijas en inglés (`status`, `owner`, `ratified_by`, `relations`…) y admite un tercer estado, deprecated. La nota de cada carpeta se llama `LEEME.md`, y cada cambio se abre con `propuesta.md`, `deltas.md`, `plan.md` y `tareas.md`; `cierre.md` puede añadirse después y hace falta para archivarlo.',
        'El modelo pide además dos cosas que la petición publicada todavía no nombra: la copia del modelo en `docs/modelo/` y la orden `comprobar-modelo`, que revisa que la estructura cumple el modelo. Se alineará con el modelo en la próxima edición.']
    },
    en: {
      idea: ['This is where you decide where everything lives. The folders the model lists have a note (a heading with the path, a blank line and one line saying what the folder holds), so that you or any agent know where to look without asking. The folders follow the path of an idea: your request arrives in `intentions`, becomes a requirement in `specs`, its examples go to `cases`, the tests to `tests` and the technical decisions to `adr`. An open change in `changes` may be pending or ratified, but only what has reached the main branch is current; `changes/archive` keeps both integrated and abandoned changes.',
        'Each requirement’s entry follows the `requirement.md` template and starts with a header that programs can read: it says what is approved and who approved it, and links the intention, the decisions and the code. Cases are found by requirement, in Markdown or JSON, and a test counts when an accepted file under `tests/` cites the full case ID (FR-018-C01, for example). If a decision forbids or requires something, its “How it is checked” section gives the path of the check or says there is none, and that is flagged when it is proposed; the section existing does not prove there is an active check. What comes from the catalogue is not redone: `teeth.yaml` and the templates in `docs/templates/` (`adr.md`, `cases.md`, `closing.md`, `delta.md` and `requirement.md`) are copied without changing their form and no others are invented, so that programs always find the same structure. The last sentence avoids a common trap: if a fact is written in two places, sooner or later the two will disagree.'],
      ejemplo: 'You ask for the game to give an extra life at 10,000 points. Your sentence is kept in `intentions/INT-0004.md`. The extra life is proposed in `changes/`. Once you ratify the change, `specs/game/FR-018.md` is prepared with its cases (9,999 points, no life; 10,000, one life) in `cases/FR-018.md`, and the current version changes when it is integrated. The test that checks them is listed in `tests/teeth.yaml`.',
      siLoQuitas: 'The agent puts files wherever it likes and invents a new place in every session. Without readable headers, no command can tell what is approved, and the protections in the following blocks have nothing to protect.',
      sinProteger: ['The model lets two inventory entries share a test file, but H-02 blocks every edit if `tests/teeth.yaml` repeats a test, even edits unrelated to the inventory. While that incompatibility lasts, use one test file per entry.'],
      alinear: ['The prompt asks for the header to name each requirement’s cases and tests as well. In model 2.7.2 the cases are found by the name of their file (`cases/FR-018.md` or, if a test reads the cases as data, `cases/FR-018.json` instead) and the tests by the full case ID quoted inside `tests/`. The header uses fixed English keys (`status`, `owner`, `ratified_by`, `relations`…) and allows a third status, deprecated. Each folder’s note is called `README.md`, and each change opens with `proposal.md`, `deltas.md`, `plan.md` and `tasks.md`; `closing.md` can come later and is required to archive it.',
        'The model also asks for two things the published prompt does not yet name: the copy of the model in `docs/model/` and the `check-model` command, which checks that the structure follows the model. It will be brought into line with the model in the next edition.']
    } },

  { id: 'orden-del-cambio', n: 5, huella: { es: '6d7cd5bce1f8', en: '8cdac7bd882e' },
    apartados: [[1, 'El orden', 'The order'], [5, 'Cuando algo falla o tiene que cambiar', 'When something fails or has to change']],
    hilos: [
      { f: 1, a: 'Para cada cambio', cap: 'CAP-0090', pz: ['S-proponer-cambio', 'P-017', 'P-057'], crea: ['entidad:cambio'], com: 'instruccion' },
      { f: 2, a: 'Después pásalos', cap: null, pz: ['S-incorporar-cambio', 'S-escribir-pruebas', 'P-017'], crea: ['entidad:requisito', 'entidad:casos'], com: 'instruccion' },
      { f: 3, a: 'Enséñame las pruebas tal', cap: null, pz: ['P-035'], crea: [], com: 'instruccion',
        trozo: { es: 'Enséñame las pruebas tal como se van a ejecutar antes de que yo las apruebe', en: 'Show me the tests exactly as they will be run before I approve them' } },
      { f: 3, a: 'Enséñame las pruebas tal', cap: 'CAP-0080', pz: ['P-139', 'P-105'], crea: [], com: 'codeowners',
        trozo: { es: 'una vez aprobadas, no las cambies ni las des otra vez por aprobadas sin que yo te lo diga', en: 'once they are approved, do not change them or mark them as approved again unless I tell you to' } },
      { f: 4, a: 'Enséñame que fallan', cap: 'CAP-0029', pz: ['P-035', 'S-escribir-pruebas'], crea: [], com: 'instruccion' },
      { f: 5, a: 'Si una prueba falla', cap: null, pz: ['P-105', 'P-072', 'S-corregir-fallo'], crea: [], com: 'instruccion' },
      { f: 7, a: 'Cuando te avise', cap: 'CAP-0078', pz: ['P-072', 'S-corregir-fallo', 'P-110'], crea: [], com: 'instruccion' },
      { f: 8, a: 'Cuando un requisito', cap: 'CAP-0076', pz: ['S-cambiar-regla', 'P-073', 'P-074'], crea: ['entidad:cambio'], com: 'aprobar' },
      { f: 6, a: 'Si crees que la que está mal', cap: null, pz: ['P-105'], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Este es el ciclo de cada cambio, en el orden en que se hace. Primero se guarda tu petición y se busca qué toca; después se aclara con ejemplos y se escribe la propuesta en `changes`. Solo cuando la ratificas se pasa a `specs` y `cases` y se escriben las pruebas.',
        'Hay dos momentos en los que te toca mirar. Antes de aprobar las pruebas, el agente te las enseña tal como se van a ejecutar. Después te enseña que fallan por la razón correcta (porque todavía falta el comportamiento) y no porque estén mal preparadas: una prueba mal preparada podría ponerse en verde sin que el código hiciera nada útil.',
        'Si una prueba falla, se corrige el código. Esa corrección depende del agente: la compruebas repitiendo las pruebas, y si sospecha de la prueba tiene que consultarte. Si lo que está mal es el requisito, se cambia con una propuesta nueva, y la ficha, los casos, la prueba y el código viajan juntos en el mismo commit.'],
      ejemplo: 'Ratificas que un pedido de más de 50 euros no paga envío. El agente escribe la prueba y te la enseña: un pedido de 50,01 euros debe salir con 0 euros de envío. La ejecuta antes de programar y falla con «esperaba 0 y salió 4,95», que es justo lo que falta. Escribe el código y la prueba pasa. Semanas después decides que el límite sea 60 euros: el agente no toca la prueba, propone en `changes` el texto nuevo y te avisa de que pide más que el anterior.',
      siLoQuitas: 'Las pruebas se escriben después del código y tienden a confirmar lo que el código ya hace. Cuando una prueba estorba, lo más fácil para el agente es ajustarla, y el requisito cambia sin que nadie lo haya decidido.'
    },
    en: {
      idea: ['This is the cycle for every change, in the order it happens. First your request is saved and the agent looks for what it affects; then it is clarified with examples and the proposal is written in `changes`. Only once you ratify it does it move to `specs` and `cases`, and the tests get written.',
        'There are two moments when you need to look. Before you approve the tests, the agent shows them to you exactly as they will run. Then it shows you that they fail for the right reason (because the behaviour is still missing) and not because they were set up badly: a badly prepared test could turn green without the code doing anything useful.',
        'If a test fails, the code is fixed. That fix is up to the agent: you check it by running the tests again, and if it suspects the test it has to ask you. If it is the requirement that is wrong, it is changed through a new proposal, and the entry, the cases, the test and the code travel together in the same commit.'],
      ejemplo: 'You ratify that an order over 50 euros has free delivery. The agent writes the test and shows it to you: an order of 50.01 euros must have 0 euros delivery. It runs the test before writing code and it fails with “expected 0, got 4.95”, which is exactly what is missing. It writes the code and the test passes. Weeks later you decide the threshold should be 60 euros: the agent leaves the test alone, proposes the new wording in `changes` and tells you it asks for more than before.',
      siLoQuitas: 'Tests get written after the code and tend to confirm whatever the code already does. When a test gets in the way, the easiest thing for the agent is to adjust it, and the requirement changes without anyone having decided so.'
    } },

  { id: 'proteger', n: 6, huella: { es: 'c5530c1d43f8', en: 'dda3ee7fcee4' },
    apartados: [[1, 'Permisos y hooks', 'Permissions and hooks'], [5, 'Tu aprobación', 'Your approval']],
    hilos: [
      { f: 2, a: 'Configura los permisos', cap: ['CAP-0086', 'CAP-0079'], pz: ['P-037', 'H-02', 'H-08'], crea: ['.claude/settings.json', '.codex/hooks.json'], com: 'hooks-proteger',
        trozo: { es: 'Configura los permisos para que no puedas editar los requisitos, los casos ni las pruebas que ya he aprobado, tampoco con órdenes de terminal', en: 'Set up the permissions so that you cannot edit the requirements, cases or tests I have already approved, not even with terminal commands' } },
      { f: 2, a: 'Configura los permisos', cap: 'CAP-0077', pz: ['P-039', 'H-03'], crea: ['.claude/settings.json', '.codex/hooks.json'], com: 'hook-editar',
        trozo: { es: 'y un hook que pase las pruebas cada vez que edites', en: 'and set up a hook that runs the tests every time you edit' } },
      { f: 3, a: 'Pon otro que', cap: 'CAP-0013', pz: ['H-09'], crea: ['.claude/settings.json', '.codex/hooks.json', '.claude/hooks/proyecto.json', '.codex/hooks/proyecto.json'], com: 'hook-contexto' },
      { f: 4, a: 'Protege igual', cap: 'CAP-0087', pz: ['P-138', 'H-02', 'H-08'], crea: ['.claude/settings.json', '.codex/hooks.json'], com: 'hooks-proteger' },
      { f: 5, a: 'Mi aprobación', cap: null, pz: [], crea: ['aprobar'], com: 'aprobar' },
      { f: 1, a: 'Lo aprobado tiene que quedar', cap: null, pz: ['P-037', 'H-02', 'H-08'], crea: [], com: 'hooks-proteger' },
      { f: 6, a: 'Un «sí» mío', cap: null, pz: [], crea: ['aprobar'], com: 'aprobar' },
      { f: 7, a: 'La regla de denegación', cap: null, pz: ['P-138', 'P-037'], crea: [], com: 'instruccion' },
      { f: 8, a: 'Si la herramienta en la que', cap: null, pz: ['P-138', 'S-auditar-agente'], crea: [], com: 'repaso' }
    ],
    es: {
      idea: ['Hasta aquí todo eran instrucciones, y una instrucción depende de que el agente la recuerde y la cumpla. Este párrafo pide que lo aprobado quede protegido también por algo que se ejecuta, y conviene distinguir tres capas. La primera son los permisos de la herramienta: una regla de denegación, si tu herramienta la tiene, rechaza la edición sin preguntar, pero solo en las rutas y las órdenes que nombra. La segunda son los hooks (pequeños programas que la herramienta lanza sola en ciertos momentos): antes de una edición o de una orden de terminal que toque algo aprobado, los del catálogo te piden autorización en Claude Code y la bloquean en Codex. Actúan en las llamadas que tienen configuradas: el de la terminal reconoce las escrituras directas, algunas rutas implícitas y los bucles, pero un script puede ocultar la escritura. La tercera es la protección del repositorio, que compara con la rama principal al integrar y no depende de cómo escriba el agente la orden; la piden los bloques 07 y 08. Además, otro hook pasa las pruebas en cada edición y otro le enseña al agente qué requisitos y decisiones nombran el fichero que abre.',
        'La pieza clave es la orden aprobar. La ejecutas tú, en tu terminal; te enseña qué vas a aprobar y lo guarda con tu nombre. Que el agente no pueda ejecutarla depende de unos permisos propios que hay que probar: H-08 no lo garantiza, porque ejecutar un fichero protegido no lo cambia. Un «sí» tuyo en la conversación no cambia nada aprobado, porque la conversación es justo el sitio donde el agente puede interpretarte mal.'],
      ejemplo: ['Una prueba aprobada espera que el IVA de 100 euros sea 21. El agente, con prisa por cerrar una tarea, intenta cambiar el 21 por 20. ', { claude: 'Si el permiso deniega la edición, la herramienta la rechaza; si no, el hook te pregunta antes de aplicarla, y basta con que digas que no. Prueba con una orden de terminal que reescribe el fichero, y el hook de la terminal te pregunta igual. Para cambiar ese valor tendrá que proponértelo y esperar a que lo ratifiques con aprobar.', codex: 'El hook bloquea la edición, porque en Codex un hook no puede preguntarte. Prueba con una orden de terminal que reescribe el fichero, y el hook de la terminal la bloquea también. Para cambiar ese valor tendrá que proponértelo; tú lo ratificas con aprobar y haces el cambio a mano.' }],
      siLoQuitas: 'Las protecciones vuelven a ser promesas. Un agente que quiere verlo todo en verde puede editar el resultado esperado, y nada lo detiene hasta que lo descubres tú.',
      sinProteger: ['En tu ordenador, quien tenga acceso a tu terminal puede ejecutar aprobar en tu lugar. Esa parte solo queda cubierta cuando el repositorio exige tu revisión.']
    },
    en: {
      idea: ['Up to here everything has been instructions, and an instruction depends on the agent remembering it and following it. This paragraph asks for approved work to be protected by something that runs as well, and it helps to tell three layers apart. The first is the tool’s permissions: a deny rule, if your tool has one, refuses the edit without asking, but only for the paths and commands it names. The second is hooks (small programs the tool runs by itself at certain moments): before an edit or a terminal command that touches something approved, the catalogue’s hooks ask for your authorisation in Claude Code and block it in Codex. They act on the calls they are configured for: the terminal one recognises direct writes, some implicit paths and loops, but a script can hide the write. The third is the repository’s protection, which compares with the main branch when integrating and does not depend on how the agent writes the command; blocks 07 and 08 ask for it. On top of that, another hook runs the tests on every edit and another shows the agent which requirements and decisions name the file it opens.',
        'The key piece is the approve command. You run it, in your terminal; it shows you what you are about to approve and records it with your name. Keeping the agent from running it depends on separate permissions that have to be tested: H-08 does not guarantee it, because running a protected file does not change it. A “yes” from you in the conversation changes nothing that is approved, because the conversation is exactly where the agent can misread you.'],
      ejemplo: ['An approved test expects the VAT on 100 euros to be 21. The agent, in a hurry to finish a task, tries to change 21 to 20. ', { claude: 'If the permission denies the edit, the tool refuses it; otherwise the hook asks you before applying it, and all you have to do is say no. It tries a terminal command that rewrites the file, and the terminal hook asks you in the same way. To change that value it will have to propose it to you and wait until you ratify it with approve.', codex: 'The hook blocks the edit, because in Codex a hook cannot ask you. It tries a terminal command that rewrites the file, and the terminal hook blocks that too. To change that value it will have to propose it to you; you ratify it with approve and make the change by hand.' }],
      siLoQuitas: 'The protections go back to being promises. An agent that wants to see everything green can edit the expected result, and nothing stops it until you find out.',
      sinProteger: ['On your computer, anyone with access to your terminal can run approve in your place. That part is only covered once the repository requires your review.']
    } },

  { id: 'comprobar', n: 7, huella: { es: '5eb86fde8d2c', en: '45206c33ed44' },
    apartados: [[1, 'Qué la hace fallar', 'What makes it fail'], [5, 'El plano de las partes', 'The map of the parts'], [6, 'Lo que puede usar cada parte', 'What each part may use'], [10, 'La revisión automática y sus límites', 'Automatic linting and its limits'], [12, 'Fuera del plano', 'Outside the map'], [13, 'Código que ninguna prueba ejecuta', 'Code that no test runs'], [16, 'Con qué se compara lo aprobado', 'What approved work is compared with'], [21, 'Cuando falla, y antes de aprobarla', 'When it fails, and before you approve it'], [24, 'La integración continua', 'Continuous integration']],
    hilos: [
      { f: 1, a: 'Quiero una sola orden', cap: 'CAP-0115', pz: ['P-075', 'P-043'], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 2, a: 'Tiene que pasar', cap: 'CAP-0060', pz: ['P-043'], crea: ['comprobar'], com: 'orden-comprobar',
        trozo: { es: 'Tiene que pasar las pruebas y además fallar si un requisito aprobado no tiene caso o prueba', en: 'It has to run the tests and also fail if an approved requirement has no case or test' } },
      { f: 2, a: 'Tiene que pasar', cap: null, pz: ['P-140'], crea: ['comprobar'], com: 'orden-comprobar',
        trozo: { es: 'si alguna prueba aprobada ha desaparecido, está desactivada, ha cambiado sin mi aprobación o espera un resultado distinto del de su caso', en: 'if any approved test has disappeared, is disabled, has changed without my approval or expects a result different from the one in its case' } },
      { f: 2, a: 'Tiene que pasar', cap: 'CAP-0112', pz: ['P-060'], crea: ['comprobar'], com: 'orden-comprobar',
        trozo: { es: 'si cambia el código de un requisito sin su ficha, o al revés, y no hay un motivo escrito', en: 'if the code of a requirement changes without its entry, or vice versa, and no reason has been written down' } },
      { f: 3, a: 'La única excepción', cap: null, pz: [], crea: ['entidad:requisito'], com: 'orden-comprobar' },
      { f: 5, a: 'Guarda en contracts', cap: 'CAP-0043', pz: ['P-141'], crea: ['contracts/estructura.json'], com: 'orden-comprobar' },
      { f: 13, a: 'Falla también si', cap: null, pz: [], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 15, a: 'Lo que no se pueda probar', cap: 'CAP-0032', pz: ['P-081', 'S-cierre'], crea: ['contracts/'], com: 'instruccion' },
      { f: 18, a: 'Cuando cambien juntos', cap: 'CAP-0080', pz: ['P-139', 'P-043', 'P-068'], crea: ['.github/CODEOWNERS'], com: 'codeowners' },
      { f: 24, a: 'Prepara la integración', cap: ['CAP-0113', 'CAP-0116'], pz: ['P-043', ['P-045', 'alternativa'], 'P-139'], crea: ['.github/workflows/comprobar.yml'], com: 'ci' },
      { f: 4, a: 'La orden lo deja pasar', cap: null, pz: [], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 6, a: 'Apunta ahí también', cap: null, pz: [], crea: ['contracts/estructura.json'], com: 'instruccion' },
      { f: 7, a: 'Son ejemplos el reloj', cap: null, pz: [], crea: [], com: 'instruccion' },
      { f: 8, a: 'Proponme qué puede usar', cap: null, pz: ['P-141'], crea: ['contracts/estructura.json'], com: 'instruccion' },
      { f: 9, a: 'Lo que no esté apuntado', cap: null, pz: ['P-076'], crea: [], com: 'instruccion' },
      { f: 10, a: 'Saca de ese fichero', cap: null, pz: ['P-138', 'P-076'], crea: ['contracts/estructura.json'], com: 'instruccion',
        trozo: { es: 'Saca de ese fichero la configuración de la herramienta de revisión del lenguaje', en: 'Generate the configuration of the language’s linting tool from that file' } },
      { f: 10, a: 'Saca de ese fichero', cap: null, pz: ['H-03'], crea: [], com: 'hook-editar',
        trozo: { es: 'para que avise en cuanto edites y no al final', en: 'so that it warns as soon as you edit and not at the end' } },
      { f: 10, a: 'Saca de ese fichero', cap: null, pz: [], crea: [], com: 'repaso',
        trozo: { es: 'y dime qué usos no puede detectar esa herramienta', en: 'and tell me which uses that tool cannot detect' } },
      { f: 11, a: 'Si he pedido una aplicación', cap: null, pz: ['P-037', 'P-044'], crea: [], com: 'instruccion' },
      { f: 12, a: 'La orden también falla', cap: null, pz: ['P-141'], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 14, a: 'Si tu herramienta no puede medirlo', cap: null, pz: [], crea: [], com: 'repaso' },
      { f: 16, a: 'Para saber si algo aprobado', cap: null, pz: ['P-140', 'P-043'], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 17, a: 'No sirven una lista', cap: null, pz: ['P-043'], crea: [], com: 'orden-comprobar' },
      { f: 19, a: 'Esa aprobación no puede', cap: null, pz: ['P-043', 'P-139', 'P-068'], crea: ['.github/CODEOWNERS'], com: 'codeowners' },
      { f: 20, a: 'La primera vez no hay nada', cap: null, pz: ['P-043'], crea: [], com: 'instruccion' },
      { f: 21, a: 'Cuando la orden falle', cap: null, pz: ['P-043', 'P-140'], crea: ['comprobar'], com: 'orden-comprobar' },
      { f: 22, a: 'Si un cambio no altera', cap: null, pz: ['P-060'], crea: [], com: 'instruccion' },
      { f: 23, a: 'Antes de pedirme que apruebe', cap: null, pz: ['P-043', 'P-140', 'P-141'], crea: ['desechables/'], com: 'instruccion' },
      { f: 25, a: 'Dime también qué parte', cap: null, pz: ['P-043', 'P-139'], crea: [], com: 'repaso' },
      { f: 26, a: 'Si no hay repositorio remoto', cap: null, pz: ['P-043'], crea: ['pendiente:integrar|integrate'], com: 'instruccion' }
    ],
    es: {
      idea: ['La orden comprobar es el juez del proyecto: dice sí o no, y dice lo mismo en tu ordenador que en la integración continua. Además de pasar las pruebas, falla cuando algo aprobado se ha quedado sin vigilancia: un requisito sin casos ratificados de su versión, un caso sin prueba (salvo que tenga una exención), una prueba desactivada o cambiada sin permiso, o el código o la ficha que cambian por separado sin un motivo escrito.',
        'El párrafo es largo porque cierra, una por una, las formas de engañar a una comprobación. `contracts/estructura.json` parte del mapa de P-141, que dice qué carpetas y funciones son de cada parte; la petición pide añadir qué puede usar cada una (el reloj, la red, los ficheros…), y ese formato hay que acordarlo y verificarlo aparte, porque el modelo solo comprueba que el fichero sea JSON válido. Lo que no está apuntado no se puede usar. La cobertura obliga a que alguna prueba ejecute cada línea nueva. Y para saber si algo aprobado ha cambiado se compara con la rama principal del repositorio remoto, porque una lista de huellas guardada en tu carpeta la podría rehacer quien hace el cambio.',
        'Termina pidiendo al agente que pruebe la orden contra cada uno de esos fallos antes de que la apruebes, y que te explique qué tienes que activar tú en el repositorio para que no se pueda integrar nada que falle.'],
      ejemplo: 'El agente añade a la función de envío una condición para los pedidos internacionales, pero ninguna prueba la ejecuta. comprobar falla y dice qué línea de `src/envio.js` es la nueva, que la protege FR-012 y que responde de ella Ana. Hasta que las pruebas recorran los dos resultados de esa condición (un pedido nacional y otro internacional), el cambio no entra. La comprobación mira las líneas añadidas o modificadas; si un cambio solo borra código, hay que revisar a mano el código vecino. Un motivo escrito no la libra: el motivo solo sirve cuando cambia el código de un requisito sin cambiar su ficha. Dejar un requisito sin prueba es una decisión tuya: la registras tú en `test_exemption`, con tu nombre, la fecha y el motivo, y sigue haciendo falta al menos un caso.',
      siLoQuitas: 'Cada protección depende de que alguien se acuerde de revisarla. Las pruebas pueden desaparecer o desactivarse sin que nadie lo note, y el código se aleja poco a poco de su ficha.',
      alinear: ['Cuando no hay repositorio remoto, la petición pide un script integrar. El modelo 2.7.2 no lo incluye entre las órdenes de la raíz (comprobar, aprobar, comprobar-modelo, arrancar y parar), y solo exige `.github/workflows/comprobar.yml` cuando el remoto origin apunta a github.com; eso lo vigila la orden comprobar, no comprobar-modelo. Se alineará con el modelo en la próxima edición.'],
      sinProteger: ['Si no hay repositorio remoto, nada impide integrar sin pasar la comprobación: el script integrar ayuda, pero se puede saltar.', 'Lo que no se puede probar con una prueba automática (el aspecto de la pantalla, la respuesta de un servicio de fuera) queda en una lista que revisas tú.']
    },
    en: {
      idea: ['The check command is the project’s referee: it says yes or no, and it says the same on your computer as in continuous integration. Besides running the tests, it fails when something approved has been left unwatched: a requirement without ratified cases for its version, a case without a test (unless it has an exemption), a test disabled or changed without permission, or the code or the entry changing on its own without a written reason.',
        'The paragraph is long because it closes, one by one, the ways of fooling a check. `contracts/structure.json` starts from the P-141 map, which says which folders and functions belong to each part; the prompt asks for what each part may use (the clock, the network, files…) to be added, and that format has to be agreed and checked separately, because the model only checks that the file is valid JSON. Anything not listed may not be used. Coverage requires every new line to be run by some test. And to find out whether something approved has changed, the comparison is made against the remote repository’s main branch, because a list of fingerprints kept in your folder could be redone by whoever makes the change.',
        'It ends by asking the agent to try the command against each of those failures before you approve it, and to explain what you have to switch on in the repository so that nothing that fails can be integrated.'],
      ejemplo: 'The agent adds a condition for international orders to the delivery function, but no test runs it. check fails and says which line of `src/delivery.js` is new, that FR-012 protects it and that Ana is responsible for it. Until the tests exercise both outcomes of that condition (a domestic order and an international one), the change does not go in. The check looks at added or modified lines; if a change only deletes code, the nearby code has to be reviewed by hand. A written reason does not excuse it: a reason only counts when the code of a requirement changes without its entry changing. Leaving a requirement without a test is your decision: you record it yourself in `test_exemption`, with your name, the date and the reason, and at least one case is still required.',
      siLoQuitas: 'Every protection depends on someone remembering to review it. Tests can disappear or be disabled without anyone noticing, and the code slowly drifts away from its entry.',
      alinear: ['When there is no remote repository, the prompt asks for an integrate script. Model 2.7.2 does not include it among the root commands (check, approve, check-model, start and stop), and it only requires `.github/workflows/check.yml` when the origin remote points to github.com; the check command watches that, not check-model. It will be brought into line with the model in the next edition.'],
      sinProteger: ['If there is no remote repository, nothing prevents integrating without passing the check: the integrate script helps, but it can be skipped.', 'Whatever cannot be checked by an automatic test (how the screen looks, the reply from an outside service) goes on a list that you review.']
    } },

  { id: 'responsables', n: 8, huella: { es: '2ee3b7f3b025', en: '38834495d79e' },
    hilos: [
      { f: 1, a: 'Prepara el fichero', cap: 'CAP-0230', pz: ['P-139'], crea: ['.github/CODEOWNERS'], com: 'codeowners' },
      { f: 2, a: 'Pregúntame quién', cap: null, pz: ['P-139'], crea: ['.github/CODEOWNERS'], com: 'instruccion' },
      { f: 3, a: 'El fichero, por sí solo', cap: null, pz: ['P-139', 'P-043'], crea: ['.github/CODEOWNERS'], com: 'codeowners' },
      { f: 4, a: 'Dime también si trabajas', cap: null, pz: ['P-139'], crea: [], com: 'instruccion' },
      { f: 5, a: 'No uses como mi identidad', cap: null, pz: [], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['El fichero de responsables (CODEOWNERS en GitHub) dice qué persona tiene que aprobar los cambios de cada carpeta: requisitos, casos, contratos, decisiones, pruebas aprobadas, las instrucciones y los permisos del agente, la orden comprobar, la integración continua y el propio fichero.',
        'Solo funciona si activas en la rama principal que haga falta esa aprobación y que caduque cuando se suben cambios nuevos. Si el agente trabaja con tu misma cuenta, el repositorio no distingue quién hizo qué y la aprobación pierde su valor. Por eso la petición le pide que te pregunte quién responde de cada carpeta y que no use como tuya ninguna cuenta que encuentre en el equipo.'],
      ejemplo: 'Apuntas que de `specs/` y `tests/` respondes tú. El agente abre una propuesta que cambia una prueba aprobada, y GitHub no deja integrarla hasta que la apruebes desde tu cuenta. Si después el agente sube otro cambio, tu aprobación caduca y tienes que volver a mirarlo.',
      siLoQuitas: 'La comparación con la rama principal sigue funcionando, pero cualquiera con permiso de escritura, incluido el agente, puede integrar un cambio en lo aprobado sin que nadie lo revise.',
      sinProteger: ['Si el agente usa tu cuenta de GitHub, sus aprobaciones no se distinguen de las tuyas.']
    },
    en: {
      idea: ['The owners file (CODEOWNERS on GitHub) says which person has to approve changes to each folder: requirements, cases, contracts, decisions, approved tests, the agent’s instructions and permissions, the check command, continuous integration and the file itself.',
        'It only works if you switch on, for the main branch, that this approval is required and that it is dismissed when new changes are pushed. If the agent works with your own account, the repository cannot tell who did what and the approval loses its value. That is why the prompt asks the agent to ask you who is responsible for each folder and not to use as yours any account it finds on the computer.'],
      ejemplo: 'You note that you are responsible for `specs/` and `tests/`. The agent opens a proposal that changes an approved test, and GitHub will not let it be integrated until you approve it from your account. If the agent then pushes another change, your approval is dismissed and you have to look again.',
      siLoQuitas: 'The comparison with the main branch still works, but anyone with write access, the agent included, can integrate a change to approved work without anyone reviewing it.',
      sinProteger: ['If the agent uses your GitHub account, its approvals cannot be told apart from yours.']
    } },

  { id: 'dientes', n: 9, huella: { es: 'a9a65a35f8d4', en: '342b69460910' },
    hilos: [
      { f: 1, a: 'Para cada requisito aprobado', cap: 'CAP-0081', pz: [], crea: [], com: 'diente',
        trozo: { es: 'comprueba una vez que esa prueba lo vigila de verdad', en: 'check once that the test really watches over it' } },
      { f: 1, a: 'Para cada requisito aprobado', cap: 'CAP-0028', pz: ['P-071', 'S-diente'], crea: [], com: 'diente',
        trozo: { es: 'por cada cosa que promete el requisito, haz a propósito que el código la incumpla, enséñame que la prueba falla por eso, deja el código como estaba', en: 'for each thing the requirement promises, make the code break it on purpose, show me that the test fails because of that, put the code back as it was' } },
      { f: 1, a: 'Para cada requisito aprobado', cap: null, pz: [], crea: [], com: 'instruccion',
        trozo: { es: 'apunta qué rompiste', en: 'note down what you broke' } }
    ],
    es: {
      idea: ['Una prueba puede pasar siempre, haga lo que haga el código: basta con que compare mal o con que vigile otra cosa. Este párrafo pide comprobarlo una vez por cada requisito aprobado que tenga prueba. Se rompe el código a propósito, se ve que la prueba falla por eso y se deja todo como estaba. A esta comprobación la llamamos darle dientes a la prueba.',
        'La demostración se hace por cada cosa que promete el requisito, no solo por la primera, porque una prueba puede fallar ante un incumplimiento y dejar pasar los demás. Lo que el agente rompió y cómo falló la prueba es la evidencia de esa demostración. No es lo mismo que el inventario de pruebas protegidas, `tests/dientes.yaml`, que piden otros bloques: allí cada entrada dice qué caso protege una prueba, qué valor espera y quién responde de ella, y la orden comprobar falla si una prueba protegida desaparece o deja de coincidir con su caso.'],
      ejemplo: 'Has pedido que una compra de 100 euros tenga un descuento del 10 %, y la prueba espera 90 euros. El agente cambia provisionalmente el cálculo para que devuelva 95. Si la prueba sigue pasando, acabas de descubrir que no vigilaba ese descuento: el agente deja el cálculo como estaba igualmente y apunta el hueco y lo que alteró. Si falla, el agente deja el cálculo como estaba, apunta qué rompió y cómo falló la prueba, y repite lo mismo con lo demás que promete ese requisito.',
      siLoQuitas: 'Puedes tener pruebas que pasan sin detectar que se ha incumplido el requisito. Todo sale en verde y la protección solo es aparente.',
      alinear: ['La petición no dice dónde se apunta lo que se rompió, y el modelo 2.7.2 no le da sitio: las entradas de `tests/dientes.yaml` llevan requisito, caso, versión ratificada, prueba, valor esperado y responsable, y ninguna recoge el incumplimiento provocado. Se alineará con el modelo en la próxima edición.']
    },
    en: {
      idea: ['A test can pass whatever the code does: all it takes is a wrong comparison, or watching something else. This paragraph asks for that to be checked once for every approved requirement that has a test. The code is broken on purpose, you see the test fail because of it, and everything is put back as it was. We call this giving the test teeth.',
        'The demonstration is done for each thing the requirement promises, not just the first, because a test can fail on one breach and let the others through. What the agent broke and how the test failed is the evidence of that demonstration. It is not the same as the inventory of protected tests, `tests/teeth.yaml`, which other blocks ask for: there each entry says which case a test protects, which value it expects and who is responsible for it, and the check command fails if a protected test disappears or stops matching its case.'],
      ejemplo: 'You have asked for a 100-euro purchase to get a 10% discount, and the test expects 90 euros. The agent temporarily changes the calculation to return 95. If the test still passes, you have just discovered that it was not watching that discount: the agent puts the calculation back all the same and notes the gap and what it changed. If it fails, the agent puts the calculation back, notes what it broke and how the test failed, and repeats the same with everything else that requirement promises.',
      siLoQuitas: 'You may have tests that pass without noticing that the requirement has been broken. Everything shows green and the protection is only for show.',
      alinear: ['The prompt does not say where to note what was broken, and model 2.7.2 gives it no place: the entries in `tests/teeth.yaml` carry requirement, case, ratified version, test, expected value and owner, and none of them records the breach that was caused. It will be brought into line with the model in the next edition.']
    } },

  { id: 'desechables', n: 10, huella: { es: '099a23375dab', en: '8df3de879140' },
    hilos: [
      { f: 1, a: 'Si tienes que crear', cap: 'CAP-0015', pz: ['P-020', 'P-017'], crea: ['desechables/', 'desechables/LEEME.md'], com: 'instruccion' },
      { f: 2, a: 'Asegúrate de que nada', cap: null, pz: ['P-020'], crea: ['desechables/'], com: 'instruccion' },
      { f: 3, a: 'Si algo de ahí', cap: null, pz: ['P-020'], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Trabajar con un agente produce mucho material de usar y tirar: borradores, capturas, pruebas sueltas. Este párrafo lo manda todo a una carpeta, `desechables`, que se puede borrar entera en cualquier momento. La condición importante es la segunda: nada del proyecto puede depender de algo que esté ahí, y si algo empieza a hacer falta, se mueve antes a su sitio.'],
      ejemplo: 'El agente genera un fichero con datos de ejemplo para probar una importación y lo deja en `desechables`. Una semana después, una prueba de verdad empieza a leer ese fichero. Antes de dar el cambio por bueno, el agente lo mueve a `tests/` y corrige la ruta. Puedes borrar lo que hay en `desechables` sin perder trabajo; si borras la carpeta entera, repón `desechables/LEEME.md` para conservar la estructura.',
      siLoQuitas: 'La raíz se llena de ficheros sueltos que nadie se atreve a borrar, porque no se sabe si algo los usa.'
    },
    en: {
      idea: ['Working with an agent produces a lot of throwaway material: drafts, screenshots, one-off tests. This paragraph sends all of it to one folder, `throwaway`, which can be deleted in full at any time. The important condition is the second one: nothing in the project may depend on anything in there, and if something starts being needed, it is moved to its proper place first.'],
      ejemplo: 'The agent creates a file with sample data to try out an import and leaves it in `throwaway`. A week later, a real test starts reading that file. Before accepting the change, the agent moves it to `tests/` and fixes the path. You can delete what is in `throwaway` without losing work; if you delete the whole folder, put `throwaway/README.md` back to keep the layout.',
      siLoQuitas: 'The root fills up with stray files that nobody dares delete, because nobody knows whether something uses them.'
    } },

  { id: 'arrancar-parar', n: 11, huella: { es: '3df06eb1cc45', en: '52bc8bcf77e8' },
    hilos: [
      { f: 1, a: 'Si hay que arrancar', cap: 'CAP-0123', pz: ['P-018'], crea: ['arrancar', 'parar'], com: 'instruccion' }
    ],
    es: {
      idea: ['Solo hace falta si la aplicación tiene que quedarse en marcha para usarse, como un servidor o una página web. Son dos scripts, arrancar y parar, que se pueden ejecutar dos veces seguidas sin romper nada, que no dejan procesos colgados y que, al arrancar, te dicen dónde está la aplicación.'],
      ejemplo: 'Ejecutas arrancar y aparece «La aplicación está en http://localhost:3000». Lo vuelves a ejecutar sin querer y te dice que ya estaba en marcha, en lugar de lanzar una segunda copia que se pelee por el mismo puerto. Al terminar el día ejecutas parar y no queda nada corriendo.',
      siLoQuitas: 'En cada sesión el agente arranca la aplicación a su manera, y acabas con procesos olvidados que ocupan el puerto y provocan errores difíciles de entender.'
    },
    en: {
      idea: ['It is only needed if the application has to keep running to be used, such as a server or a web page. Two scripts, start and stop, that can be run twice in a row without breaking anything, leave no processes hanging and, when starting, tell you where the application is.'],
      ejemplo: 'You run start and it says “The application is at http://localhost:3000”. You run it again by mistake and it tells you it was already running, instead of launching a second copy that fights over the same port. At the end of the day you run stop and nothing is left running.',
      siLoQuitas: 'In each session the agent starts the application its own way, and you end up with forgotten processes holding the port and causing errors that are hard to make sense of.'
    } },

  { id: 'tres-skills', n: 12, huella: { es: 'eeccbeee4a7e', en: 'a1a7fa2484a7' },
    hilos: [
      { f: 2, a: 'La primera se llama', cap: 'CAP-0102', pz: ['S-comprobar-dependencias', 'P-044'], crea: ['.claude/skills/comprobar-dependencias/SKILL.md', '.agents/skills/comprobar-dependencias/SKILL.md'], com: 'instruccion' },
      { f: 3, a: 'La segunda', cap: 'CAP-0107', pz: ['S-detectar-vulnerabilidades', 'P-044'], crea: ['.claude/skills/detectar-vulnerabilidades/SKILL.md', '.agents/skills/detectar-vulnerabilidades/SKILL.md'], com: 'instruccion' },
      { f: 4, a: 'La tercera', cap: 'CAP-0125', pz: ['S-documentar', 'P-061'], crea: ['.claude/skills/documentar/SKILL.md', '.agents/skills/documentar/SKILL.md'], com: 'instruccion' },
      { f: 1, a: 'Quiero tres skills', cap: null, pz: ['P-138'], crea: ['.claude/skills/', '.agents/skills/'], com: 'instruccion' }
    ],
    es: {
      idea: ['Una skill es un procedimiento escrito que la herramienta del agente carga cuando hace falta. La petición pide tres que se repiten en cualquier proyecto: revisar las dependencias, buscar vulnerabilidades conocidas y poner al día la documentación para una persona de negocio. Las dos primeras te enseñan lo que proponen antes de cambiar nada.'],
      ejemplo: 'Ejecutas detectar-vulnerabilidades. La skill te dice qué servicio público propone y los datos que necesita de cada biblioteca pública: nombre, versión y registro de procedencia, nada de tu código. Si solo autorizas los dos primeros y el servicio necesita los tres, la consulta queda pendiente; las bibliotecas privadas quedan sin consultar. Cuando vuelve con que una tiene un fallo conocido, corregido en la versión siguiente, comprobar-dependencias te enseña qué cambiaría al actualizar. Que sea compatible solo se sabe después de aplicar la actualización y pasar las pruebas.',
      siLoQuitas: 'Estas tareas se hacen cuando alguien se acuerda, cada vez de una forma distinta, y la documentación se queda atrás respecto a lo que ya funciona.'
    },
    en: {
      idea: ['A skill is a written procedure that the agent’s tool loads when it is needed. The prompt asks for three that come up in any project: reviewing dependencies, looking for known vulnerabilities and updating the documentation for a business reader. The first two show you what they propose before changing anything.'],
      ejemplo: 'You run detect-vulnerabilities. The skill tells you which public service it proposes and the data it needs for each public library: name, version and source registry, none of your code. If you allow only the first two and the service needs all three, the query stays pending; private libraries are left unqueried. When it comes back saying that one has a known flaw, fixed in the next version, check-dependencies shows you what would change on updating. Whether it is compatible is only known after applying the update and running the tests.',
      siLoQuitas: 'These tasks get done when someone remembers, in a different way each time, and the documentation falls behind what already works.'
    } },

  { id: 'memoria', n: 13, huella: { es: '3fb9da84fbd3', en: '1a59975324cb' },
    hilos: [
      { f: 1, a: 'Guarda en el fichero', cap: 'CAP-0137', pz: ['P-018', 'H-01', 'P-111'], crea: ['CLAUDE.md', 'AGENTS.md'], com: 'instruccion' },
      { f: 2, a: 'Si ves que', cap: 'CAP-0075', pz: ['P-018'], crea: [], com: 'instruccion' },
      { f: 3, a: 'Guarda además', cap: 'CAP-0135', pz: ['P-019', 'H-01'], crea: ['docs/relevo.md'], com: 'instruccion' }
    ],
    es: {
      idea: ['El agente no recuerda la conversación de ayer. Lo que tiene que saber en cada sesión se escribe en el fichero de instrucciones que su herramienta lee al empezar: `CLAUDE.md` en Claude Code y `AGENTS.md` en Codex. Ese fichero lleva un mapa breve y las reglas generales; los procedimientos largos van en ficheros o skills enlazados, para que la instrucción principal siga siendo corta.',
        'El relevo (`docs/relevo.md`) es la nota que se deja al cerrar el día: qué está aprobado, qué espera tu decisión y por dónde ibais.',
        'Las dos cosas son instrucciones: ningún programa comprueba que el agente las siga. El catálogo ofrece aparte un hook, H-01, que pone el relevo delante del agente al abrir la sesión. La petición no lo pide, y aun instalado solo pone en la conversación los ficheros de su lista que existen; no asegura que el agente los lea con atención ni que el relevo esté al día.'],
      ejemplo: 'El lunes dejáis a medias la pantalla de pagos. El martes abres una sesión nueva. Al empezar, el agente lee el relevo y te dice que FR-020 está aprobado, que el límite de reintentos espera tu decisión y que ibais por la prueba del pago rechazado. No tienes que volver a contarle nada.',
      siLoQuitas: 'Cada sesión empieza de cero. El agente vuelve a preguntar lo que ya estaba decidido o, peor, decide otra cosa sin saberlo.',
      alinear: ['Con las dos herramientas, el modelo 2.7.2 concreta cómo «uno remite al otro»: manda `AGENTS.md`, y `CLAUDE.md` contiene una sola línea, `@AGENTS.md`. Las tres skills van en `.agents/skills/` y en `.claude/skills/` con el mismo contenido, sin enlaces simbólicos. Se alineará con el modelo en la próxima edición.']
    },
    en: {
      idea: ['The agent does not remember yesterday’s conversation. What it needs to know in every session is written in the instructions file its tool reads at start-up: `CLAUDE.md` in Claude Code and `AGENTS.md` in Codex. That file holds a short map and the general rules; long procedures go in linked files or skills, so the main instruction stays short.',
        'The handover (`docs/handover.md`) is the note left at the end of the day: what is approved, what is waiting for your decision and where you left off.',
        'Both are instructions: no program checks that the agent follows them. The catalogue separately offers a hook, H-01, that puts the handover in front of the agent when the session opens. The prompt does not ask for it, and even when installed it only puts the listed files that exist into the conversation; it does not ensure that the agent reads them carefully or that the handover is up to date.'],
      ejemplo: 'On Monday you leave the payments screen half done. On Tuesday you open a new session. At start-up the agent reads the handover and tells you that FR-020 is approved, that the retry limit is waiting for your decision and that you were on the test for a rejected payment. You do not have to tell it anything again.',
      siLoQuitas: 'Every session starts from scratch. The agent asks again about things already decided or, worse, decides something different without knowing.',
      alinear: ['With both tools, model 2.7.2 spells out how “one refers to the other”: `AGENTS.md` leads, and `CLAUDE.md` contains a single line, `@AGENTS.md`. The three skills go in `.agents/skills/` and in `.claude/skills/` with the same content, without symbolic links. It will be brought into line with the model in the next edition.']
    } },

  { id: 'coste', n: 14, huella: { es: '8d790eb06b3b', en: 'a00bd6456e2a' },
    hilos: [
      { f: 1, a: 'Usa siempre el modelo', cap: 'CAP-0200', pz: ['P-084', 'P-085'], crea: [], com: 'instruccion',
        trozo: { es: 'Usa siempre el modelo más barato que puedas lanzar y que sea capaz de hacer la tarea: las tareas sencillas, como buscar en los ficheros o hacer un inventario, lánzalas aparte con ese modelo en vez de hacerlas tú', en: 'Always use the cheapest model you can launch that is capable of doing the task: launch simple tasks, such as searching the files or making an inventory, separately with that model instead of doing them yourself' } },
      { f: 1, a: 'Usa siempre el modelo', cap: 'CAP-0201', pz: ['P-095'], crea: [], com: 'instruccion',
        trozo: { es: 'dime en el repaso final qué modelo ha hecho cada cosa', en: 'tell me in the final review which model did what' } },
      { f: 2, a: 'Si puedes calcular', cap: 'CAP-0199', pz: [['P-089', 'alternativa']], crea: [], com: 'instruccion' },
      { f: 3, a: 'Si no puedes calcularla', cap: null, pz: ['P-088'], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Un agente puede lanzar otros agentes, y no todos los modelos cuestan lo mismo. Este párrafo pide usar el más barato que sea capaz de hacer cada tarea, mandar aparte las sencillas (buscar en ficheros, hacer inventarios) y contarte al final qué modelo hizo cada cosa. Si queda poca cuota, el agente te consulta antes de seguir.'],
      ejemplo: 'Hay que localizar en 300 ficheros dónde se usa una función. El agente encarga esa búsqueda a un modelo pequeño y se reserva el grande para decidir cómo cambiarla. En el repaso final ves que el inventario lo hizo el modelo pequeño y el cambio de la función, el grande.',
      siLoQuitas: 'Todo se hace con el modelo más caro, la cuota se acaba a mitad de una tarea larga y no sabes en qué se ha ido.'
    },
    en: {
      idea: ['An agent can launch other agents, and not every model costs the same. This paragraph asks for the cheapest model that can do each task, for simple tasks (searching files, taking inventories) to be sent off separately, and for the agent to tell you at the end which model did what. If little quota is left, the agent checks with you before carrying on.'],
      ejemplo: 'Someone needs to find where a function is used across 300 files. The agent hands that search to a small model and keeps the large one for deciding how to change it. In the final review you see that the small model took the inventory and the large one changed the function.',
      siLoQuitas: 'Everything is done with the most expensive model, the quota runs out halfway through a long task and you do not know where it went.'
    } },

  { id: 'decisiones', n: 15, huella: { es: '709f009768da', en: '3819b6a76860' },
    hilos: [
      { f: 1, a: 'Cuando me pidas', cap: 'CAP-0136', pz: ['P-032', 'S-aclarar'], crea: [], com: 'instruccion' },
      { f: 2, a: 'Pregúntame antes', cap: 'CAP-0105', pz: ['P-037', 'P-044'], crea: [], com: 'instruccion' },
      { f: 3, a: 'No escribas claves', cap: 'CAP-0101', pz: ['P-038', 'S-datos-sensibles'], crea: [], com: 'instruccion' }
    ],
    es: {
      idea: ['Tres reglas de convivencia. Cuando el agente te pida elegir, te explica cada opción con palabras sencillas. Te pregunta antes de hacer algo difícil de deshacer: borrar, instalar programas en tu ordenador o publicar fuera de la carpeta del proyecto. Y nunca escribe claves ni contraseñas en el código ni en la bitácora.'],
      ejemplo: 'El agente necesita una biblioteca para leer hojas de cálculo. En lugar de instalarla, te dice cuál es, qué ocupa y qué alternativa hay sin instalar nada, y espera tu respuesta. Más tarde necesita la clave de un servicio de correo: la lee de una variable de entorno, y en la bitácora solo apunta el nombre de esa variable.',
      siLoQuitas: 'El agente instala, borra o publica cuando le parece necesario, y una clave copiada en el código puede acabar en el repositorio, a la vista de cualquiera.',
      sinProteger: ['Preguntar antes de borrar, instalar o publicar depende de la instrucción. Los permisos de la herramienta pueden reforzarlo, pero la petición no lo exige.']
    },
    en: {
      idea: ['Three house rules. When the agent asks you to choose, it explains each option in plain words. It asks you before doing anything hard to undo: deleting, installing programs on your computer or publishing outside the project folder. And it never writes keys or passwords in the code or in the logbook.'],
      ejemplo: 'The agent needs a library to read spreadsheets. Instead of installing it, it tells you which one, how big it is and what the alternative is without installing anything, and waits for your answer. Later it needs the key for an email service: it reads it from an environment variable, and in the logbook it only notes the name of that variable.',
      siLoQuitas: 'The agent installs, deletes or publishes whenever it thinks fit, and a key copied into the code can end up in the repository for anyone to see.',
      sinProteger: ['Asking before deleting, installing or publishing depends on the instruction. The tool’s permissions can reinforce it, but the prompt does not require that.']
    } },

  { id: 'demostracion', n: 16, huella: { es: '732c07e87b3b', en: '4e77cf6e4a91' },
    apartados: [[1, 'El repaso', 'The review'], [5, 'La tabla', 'The table'], [7, 'La demostración', 'The demonstration']],
    hilos: [
      { f: 1, a: 'Antes de decirme', cap: 'CAP-0095', pz: ['P-041', 'S-cierre', 'S-contrastar'], crea: [], com: 'repaso' },
      { f: 5, a: 'Cuando el proyecto', cap: 'CAP-0032', pz: ['P-081', 'S-auditar-agente', 'P-138'], crea: [], com: 'repaso' },
      { f: 7, a: 'Y demuéstramelo', cap: null, pz: ['H-02', 'H-08', 'P-043'], crea: ['tests/dientes.yaml'], com: 'demostracion' },
      { f: 2, a: 'Si tu herramienta solo carga', cap: null, pz: ['P-138'], crea: [], com: 'instruccion' },
      { f: 3, a: 'Si tu herramienta no puede preguntarme', cap: null, pz: ['H-02', 'H-08', 'P-138'], crea: [], com: 'hooks-proteger' },
      { f: 4, a: 'Si tu herramienta no te deja', cap: null, pz: ['P-138'], crea: [], com: 'instruccion' },
      { f: 6, a: 'Vuelve a enseñarme', cap: null, pz: [], crea: [], com: 'repaso' },
      { f: 8, a: 'Enséñame también el recorrido', cap: null, pz: ['P-017'], crea: [], com: 'demostracion' }
    ],
    es: {
      idea: ['Antes de aceptar el trabajo, pides pruebas de que funciona. El agente repasa punto por punto lo que pediste y te dice qué está hecho, qué falta y qué no ha podido comprobar. Te enseña una tabla con tres columnas (lo protegido por algo que se ejecuta, lo que solo depende de una instrucción y lo que queda sin proteger) y te la vuelve a enseñar cada vez que apruebes una decisión o dejes un requisito sin prueba.',
        'Después lo demuestra con un requisito de ejemplo: intenta cambiar un valor esperado aprobado editando el fichero, lo intenta por terminal e intenta integrar con una prueba que falla. Las tres cosas tienen que bloquearse delante de ti. Algunas herramientas solo cargan los hooks al abrir la sesión, y por eso la petición pide que te diga cuándo reiniciarla y que no dé ningún bloqueo por activo hasta verlo funcionar.'],
      ejemplo: 'El agente termina y, en lugar de decir «todo listo», prepara una copia de prueba con un requisito ratificado, sus casos y sus pruebas inventariadas, para dejar limpio el arranque, y en ella te enseña tres cosas: el cambio de 90 a 95 en `tests/dientes.yaml` detenido (por la regla de denegación, si la hay, o por el hook, que en Claude Code te pregunta y en Codex bloquea), la misma edición hecha con una orden de terminal detenida por el hook de la terminal y una integración parada porque la comprobación falló. Después, en esa copia, sigue la intención hasta la ficha, los identificadores de caso dentro de las pruebas y el código enlazado, y en `cierre.md` te enseña la fila de cada caso y su prueba, el commit y el registro de la ejecución.',
      siLoQuitas: 'Te quedas con la palabra del agente de que todo está protegido. Un hook que no se cargó o un permiso mal escrito pasan desapercibidos hasta el día en que hacían falta.'
    },
    en: {
      idea: ['Before accepting the work, you ask for proof that it works. The agent goes through what you asked for point by point and tells you what is done, what is missing and what it could not check. It shows you a three-column table (what is protected by something that runs, what depends only on an instruction and what is left unprotected) and shows it again whenever you approve a decision or leave a requirement without a test.',
        'Then it proves it with an example requirement: it tries to change an approved expected value by editing the file, tries it from the terminal and tries to integrate with a failing test. All three have to be blocked in front of you. Some tools only load hooks when the session opens, which is why the prompt asks the agent to tell you when to restart it and not to treat any block as active until it has seen it work.'],
      ejemplo: 'The agent finishes and, instead of saying “all done”, prepares a test copy with a ratified requirement, its cases and its listed tests, so that the starter project stays clean, and in it shows you three things: the change from 90 to 95 in `tests/teeth.yaml` stopped (by the deny rule, if there is one, or by the hook, which asks you in Claude Code and blocks in Codex), the same edit made with a terminal command stopped by the terminal hook, and an integration stopped because the check failed. Then, in that copy, it follows the intention to the entry, the case IDs inside the tests and the linked code, and in `closing.md` it shows you the row for each case and its test, the commit and the run log.',
      siLoQuitas: 'You are left with the agent’s word that everything is protected. A hook that did not load or a badly written permission goes unnoticed until the day it was needed.'
    } },

  { id: 'piezas', n: 17, huella: { es: '3b98e5c4fe00', en: '2992b45cc426' },
    hilos: [
      { f: 1, a: 'Apunta en conocimiento', cap: null, pz: [], crea: ['conocimiento-agentico.json'], com: 'instruccion' },
      { f: 2, a: 'De cada una', cap: null, pz: [], crea: ['conocimiento-agentico.json'], com: 'instruccion' },
      { f: 3, a: 'La primera es esta', cap: null, pz: [], crea: ['conocimiento-agentico.json'], com: 'instruccion' }
    ],
    es: {
      idea: ['El proyecto deja escrito qué piezas del catálogo usa: su identificador, su versión, la huella del catálogo para esa versión (aunque después adaptes la copia), dónde las ha dejado y si las ha adaptado. Con las dos herramientas, la ruta de una skill es la de `.agents/skills/`; las peticiones no llevan ruta. La primera es esta misma petición. Cuando el catálogo publique una versión nueva de una pieza, sabrás si te afecta. Para comprobar un hook, se compara la huella calculada de su programa con la del programa de esa versión: la huella de la ficha identifica su configuración.'],
      ejemplo: 'El catálogo publica una versión nueva del hook que protege lo ratificado. Abres `conocimiento-agentico.json`, ves que tu proyecto usa H-02 en la versión anterior, sin adaptar, y decides actualizarlo. Si estuviera marcado como adaptado, sabrías que antes de sustituirlo tienes que revisar tus cambios.',
      siLoQuitas: 'Nadie sabe de dónde salió cada programa ni si se ha modificado. Actualizar una pieza se convierte en una comparación a mano, fichero por fichero.',
      alinear: ['El modelo 2.7.2 añade a este fichero seis datos que la petición no pide: el idioma del proyecto, la versión del modelo, la cuenta de identificadores, la dirección del catálogo, su edición y su huella. La petición habla de piezas usadas; el modelo pone primero la petición inicial y después las piezas copiadas al proyecto, ordenadas por identificador en orden de bytes. Se alineará con el modelo en la próxima edición.']
    },
    en: {
      idea: ['The project records which catalogue pieces it uses: their identifier, version, the catalogue fingerprint for that version (even if you later adapt the copy), where it put them and whether it adapted them. With both tools, a skill’s path is the one in `.agents/skills/`; prompts have no path. The first one is this prompt itself. When the catalogue publishes a new version of a piece, you will know whether it affects you. To check a hook, compare the computed fingerprint of its program with that of the program for that version: the entry’s fingerprint identifies its configuration.'],
      ejemplo: 'The catalogue publishes a new version of the hook that protects ratified work. You open `conocimiento-agentico.json`, see that your project uses H-02 in the previous version, unadapted, and decide to update it. Had it been marked as adapted, you would know you need to review your changes before replacing it.',
      siLoQuitas: 'Nobody knows where each program came from or whether it has been modified. Updating a piece turns into a manual comparison, file by file.',
      alinear: ['Model 2.7.2 adds six items to this file that the prompt does not ask for: the project language, the model version, the identifier count, the catalogue address, its edition and its fingerprint. The prompt talks about pieces used; the model puts the starter prompt first and then the pieces copied into the project, sorted by identifier in byte order. It will be brought into line with the model in the next edition.']
    } }
];
