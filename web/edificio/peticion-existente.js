// La petición completa para una aplicación que ya existe: lo de la petición inicial más la reingeniería.
// Cada párrafo es propio (es / en) o reutiliza uno de peticion-inicial.js (comun: su número), con texto propio delante o detrás.
// En es y en, un trozo suelto es texto propio y [texto] es texto que ya está en la petición inicial.
// piezas: las del catálogo que hacen ese paso por separado.
window.PETICION_EXISTENTE = [
  {
    titulo: 'El acuerdo de partida', tituloEn: 'The starting agreement',
    es: ['Tengo una aplicación que ya existe, está en esta carpeta y quiero seguir desarrollándola a partir de especificaciones. Vamos a escribir lo que hace hoy, a decidir juntos qué queremos conservar y a cambiarla por partes, sin romper lo que funciona. Que algo esté en el código no significa que lo quisiéramos así: puede ser un defecto. ',
      ['La idea es que la especificación tenga unas pruebas con sus valores esperados que tú no puedas manipular, para comprobar en esos casos el comportamiento que acordemos y detectar los problemas de regresión. Lo que acordemos se tiene que poder comprobar sin fiarnos de tu palabra ni de la mía. Dime también qué queda sin comprobar.']],
    en: ['I have an application that already exists. It is in this folder, and I want to keep developing it from specifications. We are going to write down what it does today, decide together what we want to keep, and change it part by part without breaking what works. The fact that something is in the code does not mean we wanted it that way: it may be a defect. ',
      ['The idea is that the specification has tests with their expected values that you cannot tamper with, so that in those cases we can check the behaviour we agree on and detect regression problems. It must be possible to check what we agree without taking your word for it, or mine. Also tell me what is left unchecked.']],
    nota: 'En una aplicación nueva se decide primero y se construye después. Aquí el programa ya está hecho, y leyendo el código no siempre se distingue lo que alguien decidió de lo que salió así. El agente describe lo que ve y tú decides qué se queda.',
    notaEn: 'In a new application you decide first and build afterwards. Here the program already exists, and reading the code does not always tell you what somebody decided and what just came out that way. The agent describes what it sees and you decide what stays.'
  },
  {
    titulo: 'Mirar antes de tocar', tituloEn: 'Look before touching',
    es: ['Empieza leyendo, sin cambiar nada: ni código, ni configuración, ni datos. Hazme un inventario de lo que hay: qué hace la aplicación, con qué tecnologías y versiones, cómo se arranca, de qué partes se compone, dónde guarda los datos, con qué servicios se conecta, qué pruebas tiene y qué reglas o documentos hay ya escritos. Antes de arrancarla o de pasar sus pruebas, dime qué base de datos y qué servicios van a usar; si son los que usa la gente de verdad, o no puedes asegurarte, para y propónme un entorno aparte con datos inventados y servicios simulados. Mira también si todo está guardado en Git. Si el proyecto no usa Git, hay cambios sin confirmar o falta por seguir algún fichero importante, dímelo y espera a que acordemos cómo guardar el punto de partida. No metas en tus commits cambios que ya estuvieran a medias. Si encuentras claves, contraseñas u otros secretos, dime dónde están sin enseñármelos, y no los copies en la documentación, en las pruebas, en las respuestas grabadas ni en los commits.'],
    en: ['Start by reading, without changing anything: no code, no configuration, no data. Make me an inventory of what is there: what the application does, with which technologies and versions, how it is started, what parts it is made of, where it keeps its data, which services it connects to, what tests it has and which rules or documents are already written. Before starting it or running its tests, tell me which database and which services they will use; if they are the ones real people use, or you cannot be sure, stop and suggest a separate environment with made-up data and simulated services. Check as well whether everything is saved in Git. If the project does not use Git, there are uncommitted changes or some important file is not being tracked, tell me and wait until we agree how to save the starting point. Do not put changes that were already half done into your commits. If you find keys, passwords or other secrets, tell me where they are without showing them to me, and do not copy them into the documentation, the tests, the recorded responses or the commits.'],
    nota: 'Pasar las pruebas parece inofensivo, pero algunas escriben en la base de datos o envían correos. Por eso el agente mira antes a qué está conectada la aplicación. Con Git puedes recuperar el código; los datos necesitan su propia copia.',
    notaEn: 'Running the tests looks harmless, but some of them write to the database or send emails. That is why the agent first looks at what the application is connected to. Git lets you recover the code; the data needs its own copy.'
  },
  {
    titulo: 'Lo que no está en el código', tituloEn: 'What is not in the code',
    es: ['Con el inventario delante, pregúntame lo que tú no puedas saber: qué quiero cambiar primero, qué usa más la gente, qué no se puede romper, qué fallos conocemos y quién sabe por qué se hizo así cada cosa. Hazme todas las preguntas juntas. ',
      ['Pregúntame por lo que tiene que hacer la aplicación, con ejemplos; las decisiones técnicas propónmelas tú, dime por qué y apúntalas.'],
      ' Cuando te conteste, deja el proyecto preparado como te cuento aquí y sigue con la primera parte. No cambies lo que hace la aplicación hasta que yo haya aprobado los requisitos de esa parte. ',
      'Si tienes el catálogo de hardMent, conectado o descargado, pídele la petición para una aplicación que ya existe: te dice qué pieza corresponde a cada paso. Usa esas piezas antes de escribir las tuyas y copia sus programas sin cambiarles nada: lo que haya que adaptar a este proyecto (carpetas, tipos de fichero, la orden de las pruebas) va en el fichero proyecto.json, que se coloca junto a ellos. Las skills se instalan como skills, en la carpeta donde tu herramienta las carga, no como texto suelto; si tu herramienta no tiene skills, dímelo y deja los procedimientos como ficheros enlazados desde las instrucciones del proyecto. Si tu herramienta no te deja escribir en su propia carpeta de configuración, prepara una orden que lo coloque todo y dime cuál es para que la lance yo. No uses como mi identidad ninguna cuenta que encuentres en el equipo, como la de GitHub, sin preguntarme antes. Si alguna no encaja en este proyecto o el catálogo la da como propuesta sin revisar, dímelo antes de usarla. Al terminar, dime cuáles has usado y cuáles has adaptado.'],
    en: ['With the inventory in front of us, ask me what you cannot know yourself: what I want to change first, what people use most, what must not break, which failures we know about and who knows why each thing was done that way. Ask me all the questions at once. ',
      ['Ask me what the application has to do, using examples; suggest the technical decisions yourself, tell me why and write them down.'],
      ' Once I have answered, leave the project prepared as I describe here and go on to the first part. Do not change what the application does until I have approved the rules for that part. ',
      'If you have the hardMent catalogue, connected or downloaded, ask it for the prompt for an application that already exists: it tells you which piece goes with each step. Use those pieces before writing your own, and copy their programs without changing anything in them: whatever has to be adapted to this project (folders, file types, the test command) goes in the project.json file, which sits next to them. Skills are installed as skills, in the folder where your tool loads them, not as loose text; if your tool has no skills, tell me so and leave the procedures as files linked from the project instructions. If your tool does not let you write in its own configuration folder, prepare a command that puts everything in place and tell me which one it is so that I can run it. Do not use as my identity any account you find on the computer, such as the GitHub one, without asking me first. If one does not fit this project, or the catalogue lists it as a proposal that has not been reviewed, tell me before using it. When you finish, tell me which ones you have used and which you have adapted.'],
    nota: 'Hay cosas que solo sabe quien usa la aplicación, quien atiende las incidencias o quien la programó. Si no sabes contestar a alguna pregunta, dile al agente a quién hay que preguntar y que la deje apuntada.',
    notaEn: 'Some things are only known by the people who use the application, those who deal with its incidents or those who programmed it. If you cannot answer a question, tell the agent who should be asked and have it keep the question on record.'
  },
  {
    titulo: 'Preparar el proyecto sin desordenarlo', tituloEn: 'Prepare the project without upsetting it',
    es: ['Añade lo que te voy a pedir sin desmontar lo que hay. No muevas ni renombres carpetas, no cambies el formato de los ficheros, no actualices bibliotecas y no borres nada aunque parezca que sobra: hazme una lista con lo que moverías o quitarías y por qué. Si el proyecto ya tiene un sitio para las pruebas, la documentación o las decisiones, usa ese. Si ya hay un fichero de instrucciones (CLAUDE.md o AGENTS.md), permisos, hooks, skills o integración continua, enséñame qué añadirías y no los sustituyas. Guarda esta preparación en commits aparte, sin mezclarla con cambios en lo que hace la aplicación.'],
    en: ['Add what I am going to ask for without taking apart what is there. Do not move or rename folders, do not reformat files, do not update libraries and do not delete anything even if it looks unnecessary: make me a list of what you would move or remove, and why. If the project already has a place for tests, documentation or decisions, use that one. If there is already an instructions file (CLAUDE.md or AGENTS.md), permissions, hooks, skills or continuous integration, show me what you would add and do not replace them. Save this preparation in separate commits, without mixing it with changes to what the application does.'],
    nota: 'Si el agente ordena carpetas, cambia el formato y toca el comportamiento a la vez, es muy difícil ver qué ha cambiado de verdad. Aquí solo añade; lo demás se queda donde estaba hasta que tú digas otra cosa.',
    notaEn: 'If the agent tidies folders, reformats files and alters behaviour all at once, it is very hard to see what has really changed. Here it only adds; everything else stays where it was until you say otherwise.'
  },
  {
    comun: 2,
    es: [' Saca el vocabulario de las palabras que ya usan las pantallas, el código y los documentos. Si a la misma cosa se la llama de varias maneras, pregúntame con cuál nos quedamos, pero no renombres nada en el código todavía. Apunta también las decisiones técnicas que ya están tomadas. Si el motivo de alguna no está escrito en ningún sitio, pon que no se conoce; no te lo inventes.'],
    en: [' Take the vocabulary from the words already used on the screens, in the code and in the documents. If the same thing is called by several names, ask me which one we keep, but do not rename anything in the code yet. Also note down the technical decisions that have already been made. If the reason for one of them is not written anywhere, say that it is not known; do not make it up.'],
    nota: 'En una aplicación con años, «cliente», «usuario» y «titular» pueden ser lo mismo o tres cosas distintas, y hay que saberlo antes de escribir el primer requisito. Un motivo inventado también hace daño: quien lo lea después lo dará por cierto.',
    notaEn: 'In an application that has been around for years, “customer”, “user” and “account holder” may be the same thing or three different ones, and you need to know before writing the first requirement. A made-up reason does harm too: whoever reads it later will take it as true.'
  },
  {
    comun: 3,
    es: [' Si el proyecto ya tiene una carpeta que hace uno de esos papeles, sigue con ella y apunta en docs/metodo.md a cuál de estos nombres corresponde.'],
    en: [' If the project already has a folder that plays one of those roles, carry on using it and note in docs/method.md which of these names it corresponds to.']
  },
  {
    titulo: 'Una parte cada vez', tituloEn: 'One part at a time',
    es: ['No intentes describir la aplicación entera de una vez. Propónme por qué parte empezar, la que vamos a cambiar antes o la que más daño haría si fallara, y dime de qué otras depende. Si está tan mezclada con el resto que no se puede separar, empieza por sus bordes: lo que recibe y lo que devuelve. Guarda en la raíz un mapa con todas las partes de la aplicación y el estado de cada una: sin mirar, descrita, con su comportamiento guardado o con requisitos aprobados.'],
    en: ['Do not try to describe the whole application in one go. Suggest which part to start with, either the one we are going to change first or the one that would do most harm if it failed, and tell me which other parts it depends on. If it is so tangled up with the rest that it cannot be separated, start at its edges: what it receives and what it returns. Keep at the root a map of all the parts of the application and the status of each one: not looked at, described, with its behaviour recorded or with approved rules.'],
    nota: 'Describirlo todo antes de cambiar nada puede llevar meses, y mientras tanto la aplicación sigue cambiando. En el mapa ves por dónde vas y qué partes están todavía sin mirar.',
    notaEn: 'Describing everything before changing anything can take months, and meanwhile the application keeps changing. The map shows you how far you have got and which parts have not been looked at yet.'
  },
  {
    titulo: 'Escribir lo que hace hoy', tituloEn: 'Write down what it does today', piezas: ['P-001', 'S-extraer-especificacion'],
    es: ['De la parte elegida, escribe en changes una propuesta de especificación con lo que hace hoy, vista desde fuera. Separa los hechos, que has comprobado con una prueba o ejecutándola, de las deducciones, que salen de leer el código y están sin comprobar. Marca como anomalía lo que parezca un defecto, esté comprobado o no. Y apunta como pregunta lo que el código no permite saber, empezando por el motivo de cada comportamiento. Indica de dónde sale cada punto: el fichero y las líneas, la prueba o la ejecución. No cambies el código ni me presentes esa propuesta como lo que queremos que haga.'],
    en: ['For the chosen part, write in changes a proposed specification of what it does today, seen from the outside. Separate facts, which you have checked with a test or by running it, from inferences, which come from reading the code and are unchecked. Mark as an anomaly anything that looks like a defect, whether checked or not. And note down as a question whatever the code does not let you know, starting with the reason for each behaviour. Say where each point comes from: the file and lines, the test or the run. Do not change the code or present that proposal to me as what we want it to do.'],
    nota: 'Supón que el agente ejecuta el programa con una comisión de 1,231 euros y sale 1,24. Ese resultado es un hecho. Que siempre redondee hacia arriba es una deducción, hasta que pruebe más casos. Y si alguien lo decidió así o fue un descuido, el código no lo dice: eso es una pregunta para ti.',
    notaEn: 'Suppose the agent runs the program with a fee of 1.231 euros and gets 1.24. That result is a fact. That it always rounds up is an inference, until it tries more cases. And whether somebody decided it that way or it was an oversight, the code does not say: that is a question for you.'
  },
  {
    titulo: 'Guardar cómo se comporta', tituloEn: 'Record how it behaves', piezas: ['P-002', 'S-caracterizar'],
    es: ['Antes de cambiar esa parte, escribe sus pruebas de caracterización, que guardan lo que responde hoy a unas entradas fijas y nos avisan si un cambio lo altera. Deja fijos la fecha, los datos y todo lo que dependa del azar, y usa respuestas grabadas de los servicios externos. Guárdalas en una carpeta caracterizacion, dentro de la de pruebas, junto con la versión del código y el entorno en que las sacaste. Ejecútalas varias veces y, si la misma entrada da dos resultados distintos, apúntalo en lugar de elegir uno. Usa datos inventados, nunca los de personas reales. Si para poder probar esa parte hay que tocar el código, propónme el cambio más pequeño, dime cómo comprobarías que sigue haciendo lo mismo y espera a que te dé permiso. Si una salida te parece un defecto, apúntala como pregunta y no la corrijas.'],
    en: ['Before changing that part, write its characterisation tests, which record what it returns today for some fixed inputs and warn us if a change alters it. Keep the date, the data and anything that depends on chance fixed, and use recorded responses from external services. Save them in a characterisation folder, inside the tests folder, together with the version of the code and the environment you obtained them in. Run them several times and, if the same input gives two different results, note it down instead of choosing one. Use made-up data, never that of real people. If the code has to be touched to be able to test that part, suggest the smallest change, tell me how you would check that it still does the same and wait for my permission. If an output looks like a defect to you, note it down as a question and do not fix it.'],
    nota: 'Estas pruebas cuentan lo que hay, aunque esté mal. Si una guarda el total de una factura antigua y luego, al cambiar un descuento, ese total cambia sin querer, la prueba falla y te enteras. De lo que ninguna prueba recoge no avisan.',
    notaEn: 'These tests describe what is there, even if it is wrong. If one of them records the total of an old invoice and later, when you change a discount, that total changes unintentionally, the test fails and you find out. They give no warning about anything that no test covers.'
  },
  {
    titulo: 'Tú decides qué se queda', tituloEn: 'You decide what stays',
    es: ['Enséñame juntas la propuesta y las salidas guardadas, explicadas con ejemplos y palabras sencillas, y pregúntame qué hacemos con cada punto: conservarlo, y entonces pasa a ser un requisito; corregirlo, porque es un defecto; o dejarlo pendiente. Solo lo que yo apruebe pasa a specs, con sus casos y sus pruebas. Lo pendiente sigue funcionando como hoy y queda en una lista, para que nadie crea que ya está decidido.'],
    en: ['Show me the proposal and the recorded outputs together, explained with examples and simple words, and ask me what to do with each point: keep it, in which case it becomes a requirement; correct it, because it is a defect; or leave it pending. Only what I approve goes into specs, with its cases and its tests. Whatever is pending keeps working as it does today and stays on a list, so that nobody thinks it has already been decided.'],
    nota: 'Si nadie hace este repaso, un fallo antiguo puede acabar protegido como si fuera un requisito. No hace falta decidirlo todo el mismo día: lo pendiente queda a la vista.',
    notaEn: 'If nobody goes through this, an old fault can end up protected as if it were a requirement. You do not have to decide everything on the same day: whatever is pending stays in view.'
  },
  {
    comun: 4, piezas: ['P-003'],
    antes: ['Antes de cada cambio, dime con qué requisitos y con qué comportamientos de hoy se cruza, qué haría el código si no decidimos nada y qué alternativas ves; no elijas por mí. '],
    antesEn: ['Before each change, tell me which of today’s requirements and behaviours it interacts with, what the code would do if we decided nothing and which alternatives you see; do not choose for me. '],
    es: [' Si al cambiar el código falla una prueba de caracterización, no vuelvas a grabarla por tu cuenta: dime qué ha cambiado y si lo habíamos decidido. Si lo habíamos decidido, actualízala en ese mismo commit cuando yo lo apruebe; si no, corrige el código. Cambia lo mínimo, no arregles otras cosas de paso y separa en commits distintos ordenar el código y cambiar lo que hace.'],
    en: [' If a characterisation test fails when you change the code, do not record it again on your own: tell me what has changed and whether we had decided it. If we had, update it in that same commit once I approve it; if not, fix the code. Change as little as possible, do not fix other things along the way, and use separate commits for tidying the code and for changing what it does.'],
    nota: 'Cuando falla una prueba de caracterización puede haber un error o puede ser el cambio que pediste. El agente te lo pregunta, porque desde el código no se distingue. Y si ordenar y cambiar van por separado, cada commit se revisa mucho mejor.',
    notaEn: 'When a characterisation test fails, there may be an error or it may be the change you asked for. The agent asks you, because the code alone does not tell them apart. And if tidying and changing go separately, each commit is much easier to review.'
  },
  {
    comun: 5,
    es: [' Protege igual las pruebas de caracterización que yo haya dado por buenas.'],
    en: [' Protect in the same way the characterisation tests I have accepted.']
  },
  {
    comun: 6,
    es: [' Al principio casi toda la aplicación estará sin requisitos escritos, y la orden no puede fallar por eso: que enseñe la lista de partes sin especificar y que falle si un cambio afecta a algo que no tiene requisitos ni pruebas que guarden cómo se comporta hoy. Cuando no pueda saberlo, que lo señale para que lo revise yo y no lo dé por comprobado. Si hay pruebas que ya fallaban antes de empezar, no las borres ni las desactives: enséñame la lista, con el motivo de cada fallo. Cuando yo la apruebe, la orden avisará de esos fallos conocidos y fallará si aparece otro o si cambia el motivo. Si una de esas pruebas vuelve a pasar, sácala de la lista.'],
    en: [' At first almost the whole application will have no written requirements, and the command must not fail because of that: have it show the list of parts without a specification and fail if a change affects something that has neither requirements nor tests recording how it behaves today. When it cannot tell, have it flag the change for me to review rather than treat it as checked. If there are tests that were already failing before we started, do not delete or disable them: show me the list, with the reason for each failure. Once I approve it, the command will warn about those known failures and will fail if another one appears or if the reason changes. If one of those tests passes again, take it off the list.'],
    nota: 'En una aplicación con años es normal que falten requisitos y que alguna prueba lleve tiempo fallando. La orden parte de esa situación y frena lo que la empeore. Como en una aplicación nueva, la misma comprobación se ejecuta en tu ordenador y en el repositorio, y el bloqueo del repositorio lo activas tú.',
    notaEn: 'In an application that has been around for years it is normal for requirements to be missing and for some test to have been failing for a while. The command starts from that situation and stops anything that makes it worse. As in a new application, the same check runs on your computer and in the repository, and you are the one who turns on the block in the repository.'
  },
  { comun: 7 },
  { comun: 8 },
  { comun: 9 },
  {
    comun: 10,
    es: [' Si la aplicación ya tiene su forma de arrancar, que los scripts la usen por debajo, y que trabajen siempre con datos de prueba.'],
    en: [' If the application already has its own way of starting, have the scripts use it underneath, and have them always work with test data.']
  },
  {
    comun: 11, piezas: ['S-extraer-especificacion', 'S-caracterizar'],
    es: [' Añade otras dos para repetir el trabajo con cada parte de la aplicación: extraer-especificacion, que escribe la propuesta con lo que hace hoy, y caracterizar, que prepara las pruebas que guardan su comportamiento. Si encuentras bibliotecas sin soporte, enséñamelas; actualizarlas es un cambio más y sigue el mismo orden que los demás.'],
    en: [' Add another two to repeat the work with each part of the application: extract-specification, which writes the proposal with what it does today, and characterise, which prepares the tests that record its behaviour. If you find unsupported libraries, show them to me; updating them is one more change and follows the same order as the rest.'],
    titulo: 'Cinco tareas que se repiten', tituloEn: 'Five tasks that come up again',
    nota: 'Quedan escritas como skills, que son instrucciones guardadas para usarlas cuando hagan falta. Tres sirven para cualquier proyecto; las otras dos son las que repetirás cada vez que abras una parte nueva de la aplicación.',
    notaEn: 'They are written as skills, which are instructions saved to be used when they are needed. Three are useful in any project; the other two are the ones you will repeat each time you open up a new part of the application.'
  },
  {
    comun: 12,
    es: [' Pon también en el relevo en qué parte de la aplicación estamos y enlaza el mapa.'],
    en: [' Also put in the handover which part of the application we are on, and link the map.']
  },
  { comun: 13 },
  {
    comun: 14,
    es: [' Pregúntame también antes de ejecutar una migración, de modificar datos que no sean de prueba o de desplegar.'],
    en: [' Ask me as well before running a migration, modifying any data that is not test data, or deploying.']
  },
  {
    comun: 15,
    es: [' Enséñame también el mapa de partes y compara lo que la aplicación hacía antes de la preparación con lo que hace ahora, en todo lo que hayas podido comprobar. Dime qué has comparado, qué ha salido y qué queda sin comparar.'],
    en: [' Show me the map of parts too, and compare what the application did before the preparation with what it does now, in everything you have been able to check. Tell me what you have compared, what the results were and what remains uncompared.']
  },
  {
    titulo: 'Qué piezas usa el proyecto', tituloEn: 'Which pieces the project uses',
    es: ['Apunta en conocimiento-agentico.json, en la raíz del proyecto, una lista, piezas, con las piezas del catálogo de hardMent que uses. De cada una, su identificador (id), su versión, su huella si el catálogo te la da, la ruta donde la has dejado y si la has adaptado. La primera es esta petición, que no tiene ruta: P-143, versión 1.3.'],
    en: ['Note in conocimiento-agentico.json, in the project root, a list, piezas, with the hardMent catalogue pieces you use. For each one, its identifier (id), its version, its fingerprint if the catalogue gives it to you, the path where you have left it and whether you have adapted it. The first is this prompt, which has no path: P-143, version 1.3.'],
    nota: 'El proyecto deja escrito con qué petición arrancó y qué piezas del catálogo usa, con su versión. Así, cuando el catálogo cambie, se sabe qué te afecta, y cualquiera puede comprobar si un programa es el del catálogo o uno escrito aquí.',
    notaEn: 'The project keeps a written note of which prompt it started with and which catalogue pieces it uses, with their versions. That way, when the catalogue changes, you know what affects you, and anyone can check whether a program is the one from the catalogue or one written here.'
  }
];
