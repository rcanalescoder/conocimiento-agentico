// La petición inicial, con las verjas dentro.
// partes: cada párrafo, con su explicación; en segs, 0 es lo que ya pedía el libro (verde) y 1 lo añadido para poder comprobar (negro).
// valla: capacidades con una comprobación que se ejecuta ('local': en el proyecto; 'remota': la cierra la persona en su repositorio).
// partesEn y frasesEn: la misma petición en inglés, con los mismos segmentos.
// frases: qué frase pide cada capacidad añadida.
// colores: el color de las plantas que cambian respecto al índice del catálogo.
window.PETICION_INICIAL = {
 "colores": {
  "que-se-pide": "#34407f",
  "como-se-organiza": "#753863",
  "integrar-y-entregar": "#8f791e",
  "conocimiento-entre-proyectos": "#7d7064"
 },
 "pide": [],
 "valla": {
  "CAP-0030": "local",
  "CAP-0079": "local",
  "CAP-0081": "local",
  "CAP-0077": "local",
  "CAP-0115": "local",
  "CAP-0112": "local",
  "CAP-0080": "remota",
  "CAP-0113": "remota",
  "CAP-0116": "remota"
 },
 "frases": {
  "CAP-0003": "cada regla en su propio fichero, con un identificador, su versión, su estado, quién la decide, quién la aprobó, los casos y las pruebas que la comprueban y los ficheros de código que la cumplen.",
  "CAP-0094": "En intentions se guarda cada petición mía tal como llegó.",
  "CAP-0090": "En changes, los cambios que me propones y todavía no he aprobado.",
  "CAP-0029": "Enséñame que fallan porque falta ese comportamiento, y no por un error al prepararlas, y escribe el código después.",
  "CAP-0076": "Cuando una regla tenga que cambiar, no toques su prueba: propón en changes la regla nueva y sus valores esperados, espera a que lo apruebe, dime cómo te abro el paso para ese cambio y lleva la regla, la prueba y el código en el mismo commit.",
  "CAP-0077": "un hook que pase las pruebas cada vez que edites.",
  "CAP-0115": "Quiero una sola orden, comprobar, que sea la misma en mi ordenador y en la integración continua, con las mismas versiones de todo.",
  "CAP-0112": "si cambia el código de una regla sin su especificación, o al revés.",
  "CAP-0113": "Prepara la integración continua para que la ejecute en cada cambio",
  "CAP-0116": "qué tengo que configurar yo en el repositorio para que no se pueda integrar nada que falle; eso no lo hagas tú.",
  "CAP-0081": "Para cada regla aprobada, comprueba una vez que su prueba la vigila de verdad",
  "CAP-0135": "Guarda además en un fichero de relevo qué está aprobado, qué está pendiente de mi decisión y por dónde íbamos, y léelo al empezar cada sesión."
 },
 "partes": [
  {
   "titulo": "El acuerdo de partida",
   "nota": "Dices qué tipo de proyecto quieres: lo que acordéis se escribe y se comprueba con unos resultados decididos de antemano. Si más adelante un cambio estropea alguno de esos casos, las pruebas te avisan. Lo que ningún caso cubre sigue sin comprobar, y por eso pide que te lo diga. Las verjas evitan que todo dependa de que el agente diga que ha cumplido.",
   "segs": [
    [
     0,
     "Quiero arrancar una aplicación nueva y construirla a partir de especificaciones. La idea es que la especificación tenga unas pruebas con sus valores esperados que tú no puedas manipular, para comprobar en esos casos el comportamiento que acordemos y detectar los problemas de regresión. "
    ],
    [
     1,
     "Lo que acordemos se tiene que poder comprobar sin fiarnos de tu palabra ni de la mía."
    ],
    [
     0,
     " Dime también qué queda sin comprobar."
    ]
   ]
  },
  {
   "titulo": "Primero se habla, después se construye",
   "nota": "El agente te pregunta y te propone antes de escribir nada, y reúne sus dudas para no interrumpirte una a una. Si no programas, no tienes que elegir bibliotecas: te las propone él y te explica el motivo. Con las verjas, además, el proyecto queda preparado antes de que haya código que proteger.",
   "segs": [
    [
     0,
     "Pídeme lo que quiero que haga la aplicación y hazme alguna propuesta de funcionamiento. Si tienes dudas, pregúntamelas todas juntas antes de construir nada. "
    ],
    [
     1,
     "Pregúntame por lo que tiene que hacer la aplicación, con ejemplos; las decisiones técnicas propónmelas tú, dime por qué y apúntalas. Antes de escribir código de la aplicación, deja el proyecto preparado como te cuento aquí. Si tienes conectado el catálogo de hardMent, busca en él la pieza de cada paso antes de escribir una tuya y dime cuál has usado."
    ]
   ]
  },
  {
   "titulo": "Un sitio para las palabras y las decisiones",
   "nota": "El vocabulario evita llamar a lo mismo de tres maneras. En la bitácora queda lo que pediste y también lo que el agente decidió por su cuenta, que suele ser lo que sorprende semanas después.",
   "segs": [
    [
     0,
     "Puedes ir fijando ya un vocabulario: guárdalo en un fichero y usa siempre la misma palabra para la misma cosa. Quiero una estructura de carpetas que tenga en la raíz un documento con lo que hace el proyecto y un cuaderno de bitácora donde vayas apuntando los cambios que te pido, con la fecha, mis palabras y lo que decidimos. Apunta ahí también, como supuesto, lo que decidas tú sin que yo lo haya pedido, para que pueda revisarlo."
    ]
   ]
  },
  {
   "titulo": "Una carpeta para cada cosa",
   "nota": "Con cada regla en su fichero se puede seguir el hilo: quién la pidió, qué casos la explican, qué prueba la vigila y qué código la cumple. La orden de comprobar, más abajo, usa esos datos.",
   "segs": [
    [
     1,
     "Crea también estas carpetas. En intentions se guarda cada petición mía tal como llegó. En specs, cada regla en su propio fichero, con un identificador, su versión, su estado, quién la decide, quién la aprobó, los casos y las pruebas que la comprueban y los ficheros de código que la cumplen. En cases, los casos con su resultado esperado. En adr, las decisiones técnicas con su motivo. En tests, las pruebas. En changes, los cambios que me propones y todavía no he aprobado."
    ]
   ]
  },
  {
   "titulo": "El orden de cada cambio",
   "nota": "Tú apruebas las pruebas y el agente corrige el código, no al revés. Verla fallar antes de programar, y por el motivo esperado, enseña que detecta lo que falta. Si cambia una regla, la especificación, la prueba y el código cambian juntos.",
   "segs": [
    [
     1,
     "Para cada cambio sigue este orden: guarda la petición, acláramela con ejemplos, escribe la regla, acuerda conmigo sus casos y escribe las pruebas."
    ],
    [
     0,
     " Enséñame las pruebas tal como se van a ejecutar antes de que yo las apruebe y, una vez aprobadas, no las cambies ni las des otra vez por aprobadas sin que yo te lo diga. "
    ],
    [
     1,
     "Enséñame que fallan porque falta ese comportamiento, y no por un error al prepararlas, y escribe el código después."
    ],
    [
     0,
     " Si una prueba falla, corrige el código. Si crees que la que está mal es la prueba, dímelo y espera a que yo decida. Cuando te avise de un fallo, escribe primero una prueba que lo reproduzca y arréglalo después. "
    ],
    [
     1,
     "Cuando una regla tenga que cambiar, no toques su prueba: propón en changes la regla nueva y sus valores esperados, espera a que lo apruebe, dime cómo te abro el paso para ese cambio y lleva la regla, la prueba y el código en el mismo commit."
    ]
   ]
  },
  {
   "titulo": "Lo aprobado no se toca",
   "nota": "Una instrucción se puede olvidar en una conversación larga. Un permiso denegado frena la edición aunque el agente lo intente, y el hook pasa las pruebas después de cada cambio. Aprobar es cosa tuya: lo haces en tu terminal y el agente tiene bloqueada esa orden, porque si pudiera ejecutarla se aprobaría sus propios cambios. Los permisos no cubren todos los caminos, porque un script puede escribir el fichero por otro lado. La orden de comprobar busca esos cambios, y la protección más firme es la revisión que exige el repositorio.",
   "segs": [
    [
     1,
     "Lo aprobado tiene que quedar protegido por algo que se ejecute, además de por esta instrucción. Configura los permisos para que no puedas editar las reglas, los casos ni las pruebas que ya he aprobado, tampoco con órdenes de terminal, y un hook que pase las pruebas cada vez que edites. Protege igual los propios permisos, el hook y la orden de comprobar, para que no puedas desactivarlos sin mi aprobación. Mi aprobación la registro yo en mi terminal, con una sola orden, aprobar, que me enseñe qué estoy aprobando antes de guardarlo; bloquéate también esa orden, para que nunca la ejecutes tú. Si la herramienta en la que trabajas no permite algo de esto, dímelo y explícame qué queda sin proteger."
    ]
   ]
  },
  {
   "titulo": "Una orden que dice sí o no",
   "nota": "La misma comprobación se ejecuta en tu ordenador y en el repositorio. Para que de verdad impida integrar un cambio con fallos, tienes que activarlo tú en el repositorio. El agente te da los pasos; si lo configurara él, también podría quitarlo. Y una orden que comprueba también puede tener errores, así que el agente la prueba antes con fallos puestos a propósito.",
   "segs": [
    [
     1,
     "Quiero una sola orden, comprobar, que sea la misma en mi ordenador y en la integración continua, con las mismas versiones de todo. Tiene que pasar las pruebas y además fallar si una regla aprobada no tiene caso o prueba, si alguna prueba aprobada ha desaparecido, está desactivada o ha cambiado sin mi aprobación, o si cambia el código de una regla sin su especificación, o al revés. Si un cambio no altera lo acordado, deja escrito el motivo y enséñamelo, sin inventar ediciones para que la comprobación pase. Antes de pedirme que apruebe la orden, pruébala en una copia desechable con un proyecto correcto y con cada uno de esos fallos, y enséñame el resultado. Prepara la integración continua para que la ejecute en cada cambio y dime, paso a paso, qué tengo que configurar yo en el repositorio para que no se pueda integrar nada que falle; eso no lo hagas tú. Dime también qué parte de mi aprobación podrías falsificar tú en mi ordenador y solo queda protegida cuando el repositorio exige mi revisión. Si no hay repositorio remoto, deja un script de integrar que exija lo mismo y recuérdame que en ese caso nada impide saltárselo."
    ]
   ]
  },
  {
   "titulo": "Pruebas que vigilan de verdad",
   "nota": "Una prueba puede salir bien sin estar comprobando nada. Estropear la regla a propósito una vez enseña si la prueba se entera.",
   "segs": [
    [
     1,
     "Para cada regla aprobada, comprueba una vez que su prueba la vigila de verdad: rompe la regla a propósito en el código, enséñame que la prueba falla por eso, deja el código como estaba y apunta qué rompiste."
    ]
   ]
  },
  {
   "titulo": "Lo provisional, aparte",
   "nota": "Los ficheros de usar y tirar se mezclan enseguida con los buenos. Con una carpeta que se puede borrar entera, sabes siempre qué sobra.",
   "segs": [
    [
     0,
     "Si tienes que crear ficheros auxiliares o hacer pruebas de usar y tirar, no me contamines la raíz y mételo todo en una carpeta llamada desechables, que se tiene que poder borrar entera en cualquier momento sin perder nada. Asegúrate de que nada de las carpetas de trabajo enlaza o usa algo que esté en desechables. Si algo de ahí pasa a hacer falta, muévelo antes a su sitio."
    ]
   ]
  },
  {
   "titulo": "Encender y apagar sin sorpresas",
   "nota": "Dos órdenes que puedes ejecutar aunque no sepas qué hay detrás. Evitan programas que se quedan funcionando y ocupan el sitio de la siguiente vez.",
   "segs": [
    [
     0,
     "Si hay que arrancar algo, quiero dos scripts que se llamen arrancar y parar y que lo hagan de un modo seguro: que no fallen si ya estaba arrancado o parado, que no dejen procesos colgados y que al arrancar me digan dónde queda la aplicación."
    ]
   ]
  },
  {
   "titulo": "Tres tareas que se repiten",
   "nota": "Quedan escritas como skills, que son instrucciones guardadas para usarlas cuando hagan falta: revisar bibliotecas, buscar vulnerabilidades conocidas y poner al día la documentación.",
   "segs": [
    [
     0,
     "Quiero tres skills en el proyecto. La primera se llama comprobar-dependencias: revisa qué versión tenemos de cada biblioteca, si sigue teniendo soporte y qué actualizaciones compatibles hay, separando las de seguridad de las que rompen algo, y me enseña qué cambiaría antes de actualizar nada. La segunda, detectar-vulnerabilidades, consulta un servicio de internet que registre vulnerabilidades conocidas, enviándole solo el nombre y la versión de cada biblioteca, y me dice cuáles nos afectan. La tercera, documentar, actualiza la documentación del proyecto con lo que ya funciona, redactada para que una persona de negocio entienda los cambios."
    ]
   ]
  },
  {
   "titulo": "La memoria del proyecto",
   "nota": "El agente no recuerda la sesión anterior. El CLAUDE.md le da las reglas cada vez que empieza, y el fichero de relevo le dice por dónde ibais. Si usas otro agente, pídele que lo guarde en el fichero que lea al empezar.",
   "segs": [
    [
     0,
     "Guarda en el CLAUDE.md del proyecto un mapa breve y las reglas generales para que las leas en cada sesión, y deja los procedimientos detallados (pruebas, dependencias, cierre) en ficheros o skills enlazados desde él. Si ves que algún cambio que te pido cambia las reglas que te estoy dando ahora, pregúntame si quiero que las actualicemos. "
    ],
    [
     1,
     "Guarda además en un fichero de relevo qué está aprobado, qué está pendiente de mi decisión y por dónde íbamos, y léelo al empezar cada sesión."
    ]
   ]
  },
  {
   "titulo": "Cuánto cuesta",
   "nota": "Las tareas sencillas van a un modelo más barato. Antes de una tarea larga, el agente mira cuánta cuota queda; si no puede calcularla, te avisa para que la mires tú.",
   "segs": [
    [
     0,
     "Usa siempre el modelo más barato que puedas lanzar y que sea capaz de hacer la tarea: las tareas sencillas, como buscar en los ficheros o hacer un inventario, lánzalas aparte con ese modelo en vez de hacerlas tú, y dime en el repaso final qué modelo ha hecho cada cosa. Si puedes calcular la cuota que nos queda y es menos del 10 %, pregúntame si queremos lanzarla de verdad. Si no puedes calcularla, dímelo antes de empezar una tarea larga para que la mire yo."
    ]
   ]
  },
  {
   "titulo": "Lo que decides tú",
   "nota": "Borrar, instalar y publicar tienen consecuencias fuera del proyecto, así que te pregunta antes. Y te explica las opciones con palabras que puedas entender para decidir.",
   "segs": [
    [
     0,
     "Cuando me pidas una decisión, explícame con palabras sencillas qué hace cada opción. Pregúntame antes de borrar algo, de instalar programas en mi ordenador o de publicar nada fuera de la carpeta del proyecto. No escribas claves ni contraseñas en el código ni en la bitácora."
    ]
   ]
  },
  {
   "titulo": "La demostración",
   "nota": "El repaso final separa lo hecho de lo que falta. La tabla te dice en qué puedes confiar, y los tres intentos enseñan qué se bloquea ese día y por esos caminos. Guarda esa respuesta y repite los intentos si cambias los permisos o de herramienta.",
   "segs": [
    [
     0,
     "Antes de decirme que has terminado, repasa punto por punto lo que te pedí y dime qué está hecho, qué falta y qué no has podido comprobar. "
    ],
    [
     1,
     "Si tu herramienta solo carga los permisos y los hooks al abrir la sesión, dime cuándo tengo que cerrarla y abrirla de nuevo, y no des por activo ningún bloqueo hasta haberlo visto funcionar. Cuando el proyecto esté preparado, enséñame una tabla con tres columnas: qué queda protegido por una comprobación que se ejecuta, qué depende solo de una instrucción escrita y qué queda sin proteger. Y demuéstramelo con una regla de ejemplo: intenta cambiar un valor esperado aprobado, primero editando y luego por terminal, e intenta integrar con una prueba que falla, y enséñame que las tres cosas se bloquean."
    ]
   ]
  }
 ],
 "partesEn": [
  {
   "titulo": "The starting agreement",
   "nota": "You say what kind of project you want: what you agree is written down and checked against results decided beforehand. If a later change breaks any of those cases, the tests warn you. What no case covers is still unchecked, which is why the prompt asks the agent to tell you. The gates mean that not everything depends on the agent saying it has done what was asked.",
   "segs": [
    [
     0,
     "I want to start a new application and build it from specifications. The idea is that the specification has tests with their expected values that you cannot tamper with, so that in those cases we can check the behaviour we agree on and detect regression problems. "
    ],
    [
     1,
     "It must be possible to check what we agree without taking your word for it, or mine."
    ],
    [
     0,
     " Also tell me what is left unchecked."
    ]
   ]
  },
  {
   "titulo": "Talk first, build afterwards",
   "nota": "The agent asks you questions and makes suggestions before writing anything, and gathers its doubts so as not to interrupt you with them one by one. If you do not program, you do not have to choose libraries: the agent suggests them and explains why. With the gates, the project is also prepared before there is any code to protect.",
   "segs": [
    [
     0,
     "Ask me what I want the application to do and suggest some ways it could work. If you have questions, ask them all at once before building anything. "
    ],
    [
     1,
     "Ask me what the application has to do, using examples; suggest the technical decisions yourself, tell me why and write them down. Before writing any application code, leave the project prepared as I describe here. If you have the hardMent catalogue connected, look in it for the piece for each step before writing one of your own, and tell me which one you have used."
    ]
   ]
  },
  {
   "titulo": "A place for words and decisions",
   "nota": "The vocabulary keeps you from calling the same thing by three names. The logbook holds what you asked for and also what the agent decided on its own, which is usually what surprises you weeks later.",
   "segs": [
    [
     0,
     "You can start establishing a vocabulary now: save it in a file and always use the same word for the same thing. I want a folder structure with, at the root, a document describing what the project does and a logbook where you note down the changes I ask you for, with the date, my words and what we decided. Also note down there, as an assumption, anything you decide without my having asked for it, so that I can review it."
    ]
   ]
  },
  {
   "titulo": "A folder for each thing",
   "nota": "With each rule in its own file you can follow the thread: who asked for it, which cases explain it, which test watches over it and which code fulfils it. The check command, further down, uses this information.",
   "segs": [
    [
     1,
     "Create these folders as well. In intentions, keep each request of mine exactly as it arrived. In specs, each rule in its own file, with an identifier, its version, its status, who decides it, who approved it, the cases and tests that check it and the code files that fulfil it. In cases, the cases with their expected result. In adr, the technical decisions with their reasons. In tests, the tests. In changes, the changes you propose to me that I have not approved yet."
    ]
   ]
  },
  {
   "titulo": "The order of each change",
   "nota": "You approve the tests and the agent fixes the code, not the other way round. Seeing a test fail before programming, and for the expected reason, shows that it detects what is missing. If a rule changes, the specification, the test and the code change together.",
   "segs": [
    [
     1,
     "For each change, follow this order: save the request, clarify it with me using examples, write the rule, agree its cases with me and write the tests."
    ],
    [
     0,
     " Show me the tests exactly as they will be run before I approve them and, once they are approved, do not change them or mark them as approved again unless I tell you to. "
    ],
    [
     1,
     "Show me that they fail because that behaviour is missing, and not because of a mistake in setting them up, and write the code afterwards."
    ],
    [
     0,
     " If a test fails, fix the code. If you think it is the test that is wrong, tell me and wait for me to decide. When I tell you about a failure, first write a test that reproduces it and then fix it. "
    ],
    [
     1,
     "When a rule has to change, do not touch its test: propose the new rule and its expected values in changes, wait for me to approve it, tell me how I can allow you to make that change, and put the rule, the test and the code in the same commit."
    ]
   ]
  },
  {
   "titulo": "What is approved is not touched",
   "nota": "An instruction can be forgotten in a long conversation. A denied permission stops the edit even if the agent attempts it, and the hook runs the tests after each change. Approving is up to you: you do it in your terminal and the agent is blocked from using that command, because if it could run it, it would be approving its own changes. Permissions do not cover every route, because a script can write the file another way. The check command looks for those changes, and the firmest protection is the review that the repository requires.",
   "segs": [
    [
     1,
     "What is approved has to be protected by something that runs, as well as by this instruction. Set up the permissions so that you cannot edit the rules, cases or tests I have already approved, not even with terminal commands, and set up a hook that runs the tests every time you edit. Protect the permissions themselves, the hook and the check command in the same way, so that you cannot disable them without my approval. I record my approval myself in my terminal, with a single command, approve, that shows me what I am approving before saving it; block that command for yourself too, so that you never run it. If the tool you are working in does not allow any part of this, tell me and explain what is left unprotected."
    ]
   ]
  },
  {
   "titulo": "A command that says yes or no",
   "nota": "The same check runs on your computer and in the repository. For it really to prevent a failing change from being merged, you have to enable it yourself in the repository. The agent gives you the steps; if it did the setup itself, it could also undo it. A command that checks can have mistakes too, so the agent first tests it with faults introduced on purpose.",
   "segs": [
    [
     1,
     "I want a single command, check, that is the same on my computer and in continuous integration, with the same versions of everything. It has to run the tests and also fail if an approved rule has no case or test, if any approved test has disappeared, is disabled or has changed without my approval, or if the code of a rule changes without its specification, or vice versa. If a change does not alter what was agreed, write down the reason and show it to me, without making up edits to get the check to pass. Before asking me to approve the command, try it out in a disposable copy with a correct project and with each of those faults, and show me the result. Set up continuous integration to run it on every change and tell me, step by step, what I have to configure in the repository so that nothing that fails can be merged; do not do that part yourself. Also tell me which part of my approval you could forge on my computer and is only protected when the repository requires my review. If there is no remote repository, leave a script called integrate that requires the same things, and remind me that in that case nothing prevents it from being bypassed."
    ]
   ]
  },
  {
   "titulo": "Tests that really keep watch",
   "nota": "A test can pass without checking anything. Breaking the rule on purpose once shows whether the test notices.",
   "segs": [
    [
     1,
     "For each approved rule, check once that its test really watches over it: break the rule on purpose in the code, show me that the test fails because of that, put the code back as it was and note down what you broke."
    ]
   ]
  },
  {
   "titulo": "Temporary things, kept apart",
   "nota": "Throwaway files soon get mixed up with the good ones. With a folder that can be deleted in its entirety, you always know what is not needed.",
   "segs": [
    [
     0,
     "If you need to create auxiliary files or run throwaway tests, do not clutter my root: put it all in a folder called throwaway, which must be deletable in its entirety at any time without losing anything. Make sure that nothing in the working folders links to or uses anything in throwaway. If something in there becomes necessary, move it to its proper place first."
    ]
   ]
  },
  {
   "titulo": "Starting and stopping without surprises",
   "nota": "Two commands you can run even if you do not know what is behind them. They prevent programs from being left running and occupying the resources needed the next time.",
   "segs": [
    [
     0,
     "If something needs starting, I want two scripts called start and stop that do it safely: they must not fail if it was already started or stopped, they must not leave hung processes, and when starting they must tell me where the application is running."
    ]
   ]
  },
  {
   "titulo": "Three tasks that come up again",
   "nota": "They are written as skills, which are instructions saved to be used when they are needed: reviewing libraries, looking for known vulnerabilities and bringing the documentation up to date.",
   "segs": [
    [
     0,
     "I want three skills in the project. The first is called check-dependencies: it checks which version we have of each library, whether it is still supported and which compatible updates are available, separating the security ones from those that break something, and shows me what would change before updating anything. The second, detect-vulnerabilities, queries an internet service that records known vulnerabilities, sending it only the name and version of each library, and tells me which ones affect us. The third, document, updates the project documentation with what already works, written so that a business person can understand the changes."
    ]
   ]
  },
  {
   "titulo": "The project's memory",
   "nota": "The agent does not remember the previous session. CLAUDE.md gives it the rules each time it starts, and the handover file tells it where you had got to. If you use another agent, ask it to keep this in the file that it reads when it starts.",
   "segs": [
    [
     0,
     "Keep in the project's CLAUDE.md a short map and the general rules so that you read them in every session, and leave the detailed procedures (tests, dependencies, closing) in files or skills linked from it. If you see that a change I ask for alters the rules I am giving you now, ask me whether I want us to update them. "
    ],
    [
     1,
     "Also keep in a handover file what is approved, what is waiting for my decision and where we had got to, and read it at the start of every session."
    ]
   ]
  },
  {
   "titulo": "How much it costs",
   "nota": "Simple tasks go to a cheaper model. Before a long task, the agent looks at how much quota is left; if it cannot work it out, it tells you so that you can check.",
   "segs": [
    [
     0,
     "Always use the cheapest model you can launch that is capable of doing the task: launch simple tasks, such as searching the files or making an inventory, separately with that model instead of doing them yourself, and tell me in the final review which model did what. If you can work out how much quota we have left and it is under 10%, ask me whether we really want to run the task. If you cannot work it out, tell me before starting a long task so that I can check it myself."
    ]
   ]
  },
  {
   "titulo": "What you decide",
   "nota": "Deleting, installing and publishing have consequences outside the project, so the agent asks you first. It also explains the options in words you can understand, so that you can decide.",
   "segs": [
    [
     0,
     "When you ask me for a decision, explain in simple words what each option does. Ask me before deleting anything, installing programs on my computer or publishing anything outside the project folder. Do not write keys or passwords in the code or in the logbook."
    ]
   ]
  },
  {
   "titulo": "The demonstration",
   "nota": "The final review separates what is done from what is missing. The table tells you what you can rely on, and the three attempts show what is blocked that day and by those routes. Keep that answer and repeat the attempts if you change the permissions or switch tools.",
   "segs": [
    [
     0,
     "Before telling me you have finished, go through what I asked for point by point and tell me what is done, what is missing and what you have not been able to check. "
    ],
    [
     1,
     "If your tool only loads permissions and hooks when the session opens, tell me when I have to close it and open it again, and do not treat any block as active until you have seen it work. When the project is ready, show me a table with three columns: what is protected by a check that runs, what depends only on a written instruction and what is left unprotected. And prove it to me with an example rule: try to change an approved expected value, first by editing and then from the terminal, and try to merge with a failing test, and show me that all three are blocked."
    ]
   ]
  }
 ],
 "frasesEn": {
  "CAP-0003": "each rule in its own file, with an identifier, its version, its status, who decides it, who approved it, the cases and tests that check it and the code files that fulfil it.",
  "CAP-0094": "In intentions, keep each request of mine exactly as it arrived.",
  "CAP-0090": "In changes, the changes you propose to me that I have not approved yet.",
  "CAP-0029": "Show me that they fail because that behaviour is missing, and not because of a mistake in setting them up, and write the code afterwards.",
  "CAP-0076": "When a rule has to change, do not touch its test: propose the new rule and its expected values in changes, wait for me to approve it, tell me how I can allow you to make that change, and put the rule, the test and the code in the same commit.",
  "CAP-0077": "a hook that runs the tests every time you edit.",
  "CAP-0115": "I want a single command, check, that is the same on my computer and in continuous integration, with the same versions of everything.",
  "CAP-0112": "if the code of a rule changes without its specification, or vice versa.",
  "CAP-0113": "Set up continuous integration to run it on every change",
  "CAP-0116": "what I have to configure in the repository so that nothing that fails can be merged; do not do that part yourself.",
  "CAP-0081": "For each approved rule, check once that its test really watches over it",
  "CAP-0135": "Also keep in a handover file what is approved, what is waiting for my decision and where we had got to, and read it at the start of every session."
 }
};
