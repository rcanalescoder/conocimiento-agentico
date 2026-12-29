// El método paso a paso para una aplicación nueva (P-142).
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
  "CAP-0003": "cada requisito en su propia ficha y cada ficha en la carpeta de su tema, como specs/game/FR-018.md.",
  "CAP-0094": "En intentions, el propósito (purpose.md) y cada petición mía tal como llegó",
  "CAP-0090": "En changes/<cambio>/ abre proposal.md, deltas.md (qué requisitos añade, modifica o quita), plan.md y tasks.md",
  "CAP-0029": "Enséñame que fallan porque falta ese comportamiento, y no por un error al prepararlas, y escribe el código después.",
  "CAP-0076": "Cuando un requisito tenga que cambiar, no toques su prueba: propón en deltas.md el texto nuevo y sus resultados esperados, dime si pide más o menos que el anterior, espera a que lo apruebe, dime cómo te abro el paso para ese cambio y lleva la ficha, los casos, la prueba y el código en el mismo commit.",
  "CAP-0077": "un hook que pase las pruebas cada vez que edites.",
  "CAP-0115": "Quiero una sola orden, check, que sea la misma en mi ordenador y en la integración continua, con las mismas versiones de todo.",
  "CAP-0112": "si cambia el código de un requisito sin su ficha, o al revés",
  "CAP-0113": "Prepara la integración continua para que la ejecute en cada cambio",
  "CAP-0116": "qué tengo que configurar yo en el repositorio para que no se pueda integrar nada que falle; eso no lo hagas tú.",
  "CAP-0081": "Para cada requisito aprobado que tenga prueba, comprueba una vez que esa prueba lo vigila de verdad",
  "CAP-0135": "Guarda además en docs/handover.md qué está aprobado, qué está pendiente de mi decisión y por dónde íbamos, y léelo al empezar cada sesión.",
  "CAP-0230": "Prepara el fichero de responsables del repositorio (en GitHub, .github/CODEOWNERS) para que nadie cambie sin la aprobación de una persona"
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
    ],
    [
     1,
     " Esta guía explica el método para una aplicación nueva y se usa como consulta: para empezar está la petición de inicio (P-142). Si ya la estás siguiendo, manda ella donde digan cosas distintas: el trabajo va por tarjetas y, cuando una espera mi aprobación, sigues con otra que no dependa de ella. La ratificación previa que se pide aquí vale para cada cambio sobre algo ya acordado."
    ]
   ]
  },
  {
   "titulo": "Primero se habla, después se construye",
   "nota": "El agente te pregunta y te propone antes de escribir nada, y reúne sus dudas para no interrumpirte una a una. Si no programas, no tienes que elegir bibliotecas: te las propone él y te explica el motivo. Con las verjas, además, el proyecto queda preparado antes de que haya código que proteger.",
   "segs": [
    [
     0,
     "Pídeme lo que quiero que haga la aplicación y hazme alguna propuesta de funcionamiento. Si tienes dudas, pregúntamelas todas juntas"
    ],
    [
     1,
     ", con tu recomendación en cada una, y mientras contesto avanza en lo que no dependa de ellas. Pregúntame por lo que tiene que hacer la aplicación, con ejemplos; las decisiones técnicas propónmelas tú, dime por qué y apúntalas. Antes de escribir código de la aplicación, deja el proyecto preparado como te cuento aquí. Si tienes el catálogo de hardMent, conectado o descargado, consulta los pasos de P-142 para saber qué pieza corresponde a cada uno. Usa esas piezas antes de escribir las tuyas y copia sus programas sin cambiarles nada: lo que haya que adaptar a este proyecto (carpetas, tipos de fichero, la orden de las pruebas) va en el fichero project.json, que se coloca junto a ellos. Las skills se instalan en .agents/skills/ para Codex y en .claude/skills/ para Claude Code (con ambas herramientas, copias idénticas sin enlaces simbólicos) y, si tu herramienta no admite skills, avísame y enlaza los procedimientos desde las instrucciones del proyecto. Si alguna no encaja en este proyecto o el catálogo la da como propuesta sin revisar, dímelo antes de usarla. Al terminar, dime cuáles has usado y cuáles has adaptado."
    ]
   ],
   "piezas": [
    "S-registrar-intencion",
    "S-aclarar"
   ]
  },
  {
   "titulo": "Las palabras y las decisiones",
   "nota": "El vocabulario evita llamar a lo mismo de tres maneras. Las palabras de tu aplicación las decidís vosotros; las de la forma de trabajar ya vienen puestas y son iguales en todos los proyectos. En la bitácora queda lo que se decidió, y también lo que el agente resolvió por su cuenta, que suele ser lo que sorprende semanas después.",
   "segs": [
    [
     0,
     "Puedes ir fijando ya un vocabulario: guárdalo en un fichero y usa siempre la misma palabra para la misma cosa. Quiero una estructura de carpetas que tenga en la raíz un documento"
    ],
    [
     1,
     " (README.md)"
    ],
    [
     0,
     " con lo que hace el proyecto y un cuaderno de bitácora"
    ],
    [
     1,
     " (logbook.md)"
    ],
    [
     0,
     " donde vayas apuntando los cambios que te pido, con la fecha, mis palabras y lo que decidimos. Apunta ahí también, como supuesto, lo que decidas tú sin que yo lo haya pedido, para que pueda revisarlo"
    ],
    [
     1,
     ", y en logbook.md encabeza cada entrada con «## AAAA-MM-DD — Título» y escribe debajo tres líneas («Petición», «Decidimos» y «Supuestos»)."
    ],
    [
     1,
     " Las palabras de la aplicación van en docs/glossary.md, con las ocho columnas básicas de la ficha (Término, Identificador, Significado, Nombre en el código, Sinónimos, No usar, Estado y Responsable) y las demás que traiga la plantilla. Escribe cada término sin alterar la cabecera ni la tabla de glossary.md, pon los nombres antiguos o confusos en «No usar» y guarda la plantilla en blanco en docs/templates/glossary.md. Las de nuestra forma de trabajar son las que vienen ahora y no cambian de un proyecto a otro: cópialas en «Vocabulario del método» de docs/method.md y úsalas siempre así. El propósito es para qué existe la aplicación. Una intención es una petición mía, con mis palabras. Un cambio es lo que me propones para resolverla. Un requisito es algo concreto que la aplicación tiene que cumplir, escrito en su propia ficha. Un caso es un ejemplo de ese requisito con su resultado esperado. Una prueba es el programa que lo comprueba. Una decisión es una elección técnica con su motivo. Un contrato es lo que acuerdan dos partes del programa para entenderse. La evidencia es lo que salió al ejecutar las pruebas. Cuando apruebo una versión exacta de algo, con mi nombre y la fecha, decimos que está ratificada. La especificación es el conjunto de los requisitos ratificados, con sus casos y sus contratos."
    ]
   ],
   "piezas": [
    "P-017",
    "P-021",
    "S-modelo-dominio"
   ]
  },
  {
   "titulo": "Una carpeta para cada cosa",
   "nota": "Los nombres son los mismos en todos los proyectos, así que quien conoce uno sabe moverse en el siguiente, y las skills y los hooks del catálogo encuentran cada cosa en su sitio. Con un requisito en cada ficha se puede seguir el hilo: quién lo pidió, qué casos lo explican, qué prueba lo vigila y qué código lo cumple. La orden de comprobar, más abajo, usa esos datos.",
   "segs": [
    [
     1,
     "Crea también estas carpetas y pon en cada una un README.md con la ruta como título, una línea en blanco y otra que diga qué guarda. En intentions, el propósito (purpose.md) y cada petición mía tal como llegó, sin claves ni datos que identifiquen a nadie (INT-0001.md, INT-0002.md y así); en la bitácora basta con enlazarla. En specs, cada requisito en su propia ficha y cada ficha en la carpeta de su tema, como specs/game/FR-018.md. La ficha sigue la plantilla requirement.md y empieza con una cabecera que puedan leer los programas: su identificador, su versión, su estado (status, que puede ser proposed, ratified o deprecated si se retira), quién decide (owner), quién lo ratificó y cuándo (ratified-by y ratified-at) y los enlaces (relations) a la petición, las decisiones que lo condicionan y el código que lo cumple. Debajo, una frase que diga en qué situación pasa qué. En cases/ guarda los casos y resultados esperados por requisito siguiendo la plantilla cases.md (por ejemplo, cases/FR-018.md), usa su tabla si la prueba necesita leerlos como datos y empieza el nombre de la prueba por el identificador completo del caso, como FR-018-C03. En contracts, los contratos. En adr/ADR-NNN.md, cada decisión técnica con su motivo y las opciones descartadas. Si una decisión prohíbe o exige algo, apunta en ella, en un apartado que se llame «Cómo se comprueba», con qué comprobación se vigila; si no hay ninguna, escríbelo ahí y dímelo al proponérmela. Si el proyecto no puede cumplir una decisión, propón una excepción en adr/exceptions/EXC-0001.md con el motivo, la persona que la aprueba y la fecha en que caduca; la apruebo yo y, desde el día siguiente a esa fecha, check tiene que salir en rojo. En tests/ guarda las pruebas e inicia tests/protected-tests.yaml solo con un comentario hasta que haya casos reales, usando la plantilla como referencia para una entrada por caso ratificado (requisito, caso, versión, prueba, valor esperado y responsable). En changes/<cambio>/ abre proposal.md, deltas.md (qué requisitos añade, modifica o quita), plan.md y tasks.md, guarda la evidencia en execution.json y las observaciones en observed.md cuando las haya, y añade closing.md antes de pasar el cambio integrado a changes/archive/. En docs/domain-model.md describe las cosas de la aplicación y cómo se relacionan, y en docs/templates/ copia sin cambios las plantillas que uses del catálogo, salvo protected-tests.yaml. Lo que vale hoy es lo que está ratificado en la rama principal; lo que hay en changes es una propuesta. Escribe cada dato en un solo sitio y enlázalo desde los demás. En docs/model/ va el modelo del proyecto, que fija qué carpetas, ficheros y cabeceras tiene y cómo se enlazan entre sí. Consíguelo antes de escribir código: si tienes el catálogo de hardMent conectado, llama a su herramienta kit con que = modelo, que te da la dirección de la descarga, su huella y la lista de ficheros; si no, baja https://hardment.com/catalogosdd/modelo/descargas/modelo-materiales.zip y comprueba que su huella sha256 es la que da el catálogo (https://hardment.com/catalogosdd/catalogo.json, en kit.modelo). Descomprime la descarga fuera del proyecto y, desde esa carpeta, ejecuta node tools/prepare-project.mjs con la ruta del proyecto, --lang es y --owner con mi nombre, que me preguntas si no lo sabes; la primera vez añade --dry-run y enséñame qué va a crear. Ese programa copia en docs/model/ el modelo y su comprobador, crea los ficheros que el modelo exige siempre y las órdenes check y check-model, no toca los que ya existan y termina con la lista de lo que depende de mí (si no puedes usar el zip y algún fichero es grande, pídelo a la herramienta por trozos, con desde y hasta, uniendo los trozos y comprobando que su huella es la del fichero entero que da cada respuesta). Completa tú lo que el programa deje pendiente, protege la orden check-model como la orden check y no la des por buena hasta que pase sin errores los proyectos de ejemplo de la descarga; enséñame el resultado. Al principio check saldrá en rojo, porque faltan el propósito y mi primera petición: escríbelos conmigo y no quites la comprobación."
    ]
   ],
   "piezas": [
    "P-017"
   ]
  },
  {
   "titulo": "El orden de cada cambio",
   "nota": "Tú ratificas el requisito y sus casos, das por buenas las pruebas que salen de ellos y el agente corrige el código, no al revés. Verla fallar antes de programar, y por el motivo esperado, enseña que detecta lo que falta. Si cambia un requisito, su ficha, sus casos, la prueba y el código cambian juntos.",
   "segs": [
    [
     1,
     "Para cada cambio sobre algo ya acordado sigue este orden: guarda la petición, busca qué requisitos, decisiones y contratos la tocan, acláramela con ejemplos, escribe en changes/<cambio>/deltas.md el requisito con sus casos y espera a que yo lo ratifique. Después pásalos a specs y cases y escribe las pruebas."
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
     "Cuando un requisito tenga que cambiar, no toques su prueba: propón en deltas.md el texto nuevo y sus resultados esperados, dime si pide más o menos que el anterior, espera a que lo apruebe, dime cómo te abro el paso para ese cambio y lleva la ficha, los casos, la prueba y el código en el mismo commit."
    ]
   ],
   "piezas": [
    "S-proponer-cambio",
    "S-escribir-pruebas",
    "S-cambiar-regla",
    "S-corregir-fallo",
    "S-incorporar-cambio"
   ]
  },
  {
   "titulo": "Lo aprobado no se toca",
   "nota": "Una instrucción se puede olvidar en una conversación larga. Un permiso denegado frena la edición aunque el agente lo intente, y el hook pasa las pruebas después de cada cambio. Aprobar es cosa tuya: lo haces en tu terminal y el agente tiene bloqueada esa orden, porque si pudiera ejecutarla se aprobaría sus propios cambios. Los permisos no cubren todos los caminos, porque un script puede escribir el fichero por otro lado. La orden de comprobar busca esos cambios, y la protección más firme es la revisión que exige el repositorio.",
   "segs": [
    [
     1,
     "Lo aprobado tiene que quedar protegido por algo que se ejecute, además de por esta instrucción. Configura los permisos para que no puedas editar los requisitos, los casos ni las pruebas que ya he aprobado, tampoco con órdenes de terminal, y un hook que pase las pruebas cada vez que edites. Pon otro que, cuando abras un fichero de código, te enseñe los requisitos, las decisiones y los contratos que lo nombran. Mantén también check-gate, el hook que deja el programa del modelo: pasa check cuando dices que has terminado y te devuelve lo que falla para que lo corrijas antes de entregármelo. Protege igual los propios permisos, el hook y la orden check, para que no puedas desactivarlos sin mi aprobación. Mi aprobación la registro yo en mi terminal, con una sola orden, approve, que me enseñe qué estoy aprobando antes de guardarlo; bloquéate también esa orden, para que nunca la ejecutes tú. Un «sí» mío en la conversación no basta para cambiar algo aprobado: ese cambio lo ratifico yo con esa orden, fuera de la conversación. La regla de denegación de permisos de tu herramienta no sustituye a los hooks ni a las protecciones del repositorio que te pido más abajo: es una ayuda más. Si la herramienta en la que trabajas no permite algo de esto, dímelo y explícame qué queda sin proteger."
    ]
   ],
   "piezas": [
    "P-037",
    "P-138",
    "H-02",
    "H-08",
    "H-03",
    "H-09"
   ]
  },
  {
   "titulo": "Una orden que dice sí o no",
   "nota": "La misma comprobación se ejecuta en tu ordenador y en el repositorio. Para que de verdad impida integrar un cambio con fallos, tienes que activarlo tú en el repositorio. El agente te da los pasos; si lo configurara él, también podría quitarlo. Y una orden que comprueba también puede tener errores, así que el agente la prueba antes con fallos puestos a propósito. Se compara con la rama principal porque una lista guardada en tu carpeta la puede rehacer el mismo agente que hizo el cambio: lo probamos tres veces y las tres veces coló.",
   "segs": [
    [
     1,
     "Quiero una sola orden, check, que sea la misma en mi ordenador y en la integración continua, con las mismas versiones de todo. Tiene que pasar las pruebas y además fallar si un requisito aprobado no tiene caso o prueba, si alguna prueba aprobada ha desaparecido, está desactivada, ha cambiado sin mi aprobación o espera un resultado distinto del de su caso, o si cambia el código de un requisito sin su ficha, o al revés, y no hay un motivo escrito. Si decido dejar un requisito sin prueba, registra en test-exemption, por este orden, quién lo autoriza (by), desde cuándo (at), hasta cuándo (until), para qué versión (version) y por qué (reason). En cada ejecución, muestra la exención y comprueba su vigencia pasando la fecha de hoy al comprobador con --date (AAAA-MM-DD), y vuelve a exigir la prueba cuando caduque, cambie la versión o se retire la exención. Guarda en contracts/structure.json qué carpetas de código son de cada parte de la aplicación y qué funciones usan unas partes de otras, con sus parámetros. Apunta ahí también qué puede usar cada parte además de los datos que recibe: todo lo que lea sin que se lo pasen y todo lo que cambie o envíe fuera de ella. Son ejemplos el reloj y los temporizadores, el azar, la red, los ficheros, la pantalla y los datos que se guardan entre una llamada y la siguiente o que comparten varias partes; según la aplicación, también la base de datos, otros servicios, las colas de mensajes, las variables de entorno, otros programas que se lanzan, las tareas que se ejecutan a la vez o los sensores del dispositivo. Proponme qué puede usar cada parte, acuerda conmigo el formato de esas dependencias adicionales y prepara su comprobación sin guardar nada hasta que lo apruebe. Lo que no esté apuntado no se puede usar. Saca de ese fichero la configuración de la herramienta de revisión del lenguaje, para que avise en cuanto edites y no al final, y dime qué usos no puede detectar esa herramienta. Si he pedido una aplicación sin dependencias, las herramientas que necesita el método para comprobar (la de revisión del lenguaje, por ejemplo) no cuentan como dependencias de la aplicación, pero dime cuáles vas a instalar antes de hacerlo. La orden también falla si aparece un fichero de código fuera de esas carpetas o si cambia o desaparece una de esas funciones sin mi aprobación. Falla también si el cambio añade o modifica una línea de código que ninguna prueba ejecuta, o una condición que en las pruebas sale siempre igual; si solo se ha borrado código, mira el que queda alrededor. Si tu herramienta no puede medirlo, dímelo y no des esa parte por comprobada. Lo que no se pueda probar así, como el aspecto de la pantalla o la respuesta de un servicio de fuera, va con su motivo en «Lo que ninguna prueba comprueba» de closing.md, en una lista que apruebo yo y que me enseñas cuando cambie. Para saber si algo aprobado ha cambiado, compáralo con la rama principal del repositorio remoto, y toma también de allí la propia orden. No sirven una lista de huellas guardada en la carpeta de trabajo ni la copia local de esa rama, porque quien hace el cambio también puede rehacerlas. Cuando cambien juntos un requisito y su prueba, la orden los da por buenos si ha aprobado ese cambio en el repositorio quien responde de esa carpeta, que soy yo mientras no te diga otra cosa; hasta entonces, el cambio queda esperando. Esa aprobación no puede salir de un fichero ni de una orden que puedas usar tú, y caduca si se sube algo después. La primera vez no hay nada en la rama principal con que comparar: esa preparación la reviso y la integro yo, y desde entonces vale lo que haya allí. Cuando la orden falle, que diga qué fichero es, qué requisito o decisión lo protege y quién responde de él. Si un cambio no altera lo acordado, deja escrito el motivo y enséñamelo, sin inventar ediciones para que la comprobación pase. Antes de pedirme que apruebe la orden, pruébala en una copia desechable con un proyecto correcto y con cada uno de esos fallos, incluido el de cambiar un resultado esperado y rehacer todo lo necesario para disimularlo, y enséñame el resultado. Prepara la integración continua para que la ejecute en cada cambio (si el repositorio está en GitHub, el programa del modelo ya deja .github/workflows/check.yml) y dime, paso a paso, qué tengo que configurar yo en el repositorio para que no se pueda integrar nada que falle; eso no lo hagas tú. Cuando te diga que lo he activado, ejecuta node docs/model/tools/check-protection.mjs . y enséñame qué está activo y qué falta; hasta entonces no digas que el repositorio lo impide. Dime también qué parte de mi aprobación podrías falsificar tú en mi ordenador y solo queda protegida cuando el repositorio exige mi revisión. Si no hay repositorio remoto, compara con el último commit de la rama principal de mi ordenador, usa el script integrate que deja el programa del modelo, que pasa la comprobación antes de unir el cambio, no lo ejecutes sin mi visto bueno y recuérdame que en ese caso nada impide saltárselo."
    ]
   ],
   "piezas": [
    "P-043",
    "P-141"
   ]
  },
  {
   "titulo": "Quién aprueba cada cosa",
   "nota": "Hay cambios que ningún programa puede juzgar: alguien modifica un requisito y su prueba, lo hace todo en orden y lo explica bien. Para eso hace falta una persona con nombre. El fichero de responsables dice quién es, y la protección de la rama principal obliga a esperar su aprobación. En GitHub, quien abre una pull request no puede aprobarla, así que conviene que el agente tenga su propia cuenta.",
   "segs": [
    [
     1,
     "Prepara el fichero de responsables del repositorio (en GitHub, .github/CODEOWNERS) para que nadie cambie sin la aprobación de una persona los requisitos, los casos, los contratos, las decisiones, las pruebas aprobadas y su lista, tus instrucciones y permisos, la orden check, la integración continua y ese mismo fichero. Pregúntame quién responde de cada carpeta y no pongas a nadie sin preguntarme. El fichero, por sí solo, no obliga a nada: dime qué tengo que activar en la rama principal para que haga falta esa aprobación y para que caduque si se suben cambios nuevos. Dime también si trabajas con mi misma cuenta, porque entonces el repositorio no distingue lo que haces tú de lo que hago yo. No uses como mi identidad ninguna cuenta que encuentres en el equipo, como la de GitHub, sin preguntarme antes."
    ]
   ],
   "piezas": [
    "P-139"
   ]
  },
  {
   "titulo": "Pruebas que vigilan de verdad",
   "nota": "Una prueba puede salir bien sin estar comprobando nada. Estropear el código a propósito una vez enseña si la prueba se entera.",
   "segs": [
    [
     1,
     "Para cada requisito aprobado que tenga prueba, comprueba una vez que esa prueba lo vigila de verdad: en una copia temporal del proyecto y nunca en la carpeta de trabajo, haz a propósito que el código incumpla cada cosa que promete el requisito, enséñame que la prueba falla por eso, borra la copia y apunta qué rompiste (change), la fecha (date, AAAA-MM-DD) y la ruta de la prueba que lo detectó (detected-by, igual que test) en el campo deliberate-failure de su entrada en tests/protected-tests.yaml."
    ]
   ],
   "piezas": [
    "P-071",
    "S-diente"
   ]
  },
  {
   "titulo": "Lo provisional, aparte",
   "nota": "Los ficheros de usar y tirar se mezclan enseguida con los buenos. Con una carpeta que se puede borrar entera, sabes siempre qué sobra.",
   "segs": [
    [
     0,
     "Si tienes que crear ficheros auxiliares o hacer pruebas de usar y tirar, no me contamines la raíz y mételo todo en una carpeta llamada throwaway, que se tiene que poder borrar entera en cualquier momento sin perder nada. Asegúrate de que nada de las carpetas de trabajo enlaza o usa algo que esté en throwaway. Si algo de ahí pasa a hacer falta, muévelo antes a su sitio."
    ]
   ]
  },
  {
   "titulo": "Encender y apagar sin sorpresas",
   "nota": "Dos órdenes que puedes ejecutar aunque no sepas qué hay detrás. Evitan programas que se quedan funcionando y ocupan el sitio de la siguiente vez.",
   "segs": [
    [
     0,
     "Si hay que arrancar algo, quiero dos scripts que se llamen start y stop y que lo hagan de un modo seguro: que no fallen si ya estaba arrancado o parado, que no dejen procesos colgados y que al arrancar me digan dónde queda la aplicación."
    ],
    [
     1,
     " Deja en la raíz las órdenes check, approve y check-model. Si hay que arrancar algo, añade start y stop. Añade integrate solo si no hay repositorio remoto. Cada orden será un fichero ejecutable sin extensión cuya primera línea empiece por #!."
    ]
   ]
  },
  {
   "titulo": "Tres tareas que se repiten",
   "nota": "Quedan escritas como skills, que son instrucciones guardadas para usarlas cuando hagan falta: revisar bibliotecas, buscar vulnerabilidades conocidas y poner al día la documentación.",
   "segs": [
    [
     0,
     "Quiero tres skills en el proyecto. La primera se llama comprobar-dependencias: revisa qué versión tenemos de cada biblioteca, si sigue teniendo soporte y qué actualizaciones compatibles hay, separando las de seguridad de las que rompen algo, y me enseña qué cambiaría antes de actualizar nada. La segunda, detectar-vulnerabilidades, consulta un servicio de internet que registre vulnerabilidades conocidas, enviándole solo el nombre y la versión de cada biblioteca, con el registro del que procede, y me dice cuáles nos afectan. La tercera, documentar, actualiza la documentación del proyecto con lo que ya funciona, redactada para que una persona de negocio entienda los cambios."
    ]
   ],
   "piezas": [
    "S-comprobar-dependencias",
    "S-detectar-vulnerabilidades",
    "S-documentar"
   ]
  },
  {
   "titulo": "La memoria del proyecto",
   "nota": "El agente no recuerda la sesión anterior. El fichero de instrucciones del proyecto (CLAUDE.md en Claude Code, AGENTS.md en Codex) le da las reglas cada vez que empieza, y el fichero de relevo le dice por dónde ibais. Si usas otro agente, pídele que lo guarde en el fichero que lea al empezar.",
   "segs": [
    [
     0,
     "Guarda en el fichero de instrucciones del proyecto que lee tu herramienta"
    ],
    [
     1,
     " (AGENTS.md en Codex o CLAUDE.md en Claude Code) "
    ],
    [
     0,
     "un mapa breve y las reglas generales para que las leas en cada sesión, y deja los procedimientos detallados (pruebas, dependencias, cierre) en ficheros o skills enlazados desde él. "
    ],
    [
     0,
     "Si ves que algún cambio que te pido cambia las reglas que te estoy dando ahora, pregúntame si quiero que las actualicemos. "
    ],
    [
     1,
     "Guarda además en docs/handover.md qué está aprobado, qué está pendiente de mi decisión y por dónde íbamos, y léelo al empezar cada sesión. Si usas las dos herramientas, escribe las reglas en AGENTS.md y deja en CLAUDE.md solo la línea @AGENTS.md."
    ]
   ],
   "piezas": [
    "P-019",
    "H-01"
   ]
  },
  {
   "titulo": "Cuánto cuesta",
   "nota": "Las tareas sencillas van a un modelo más barato. Antes de una tarea larga, el agente mira cuánta cuota queda; si no puede calcularla, te avisa para que la mires tú.",
   "segs": [
    [
     0,
     "Usa siempre el modelo más barato que puedas lanzar y que sea capaz de hacer la tarea: un inventario o una búsqueda amplia, lánzalos aparte con ese modelo; lo que se resuelva en un par de pasos, hazlo tú, y dime en el repaso final qué modelo ha hecho cada cosa. Si puedes calcular la cuota que nos queda y es menos del 10 %, pregúntame si queremos lanzarla de verdad. Si no puedes calcularla, dímelo antes de empezar una tarea larga para que la mire yo."
    ]
   ],
   "piezas": [
    "P-084"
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
   ],
   "piezas": [
    "P-038"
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
     "Si tu herramienta solo carga los permisos y los hooks al abrir la sesión, dime cuándo tengo que cerrarla y abrirla de nuevo, y no des por activo ningún bloqueo hasta haberlo visto funcionar. Si tu herramienta no puede preguntarme desde un hook, lo protegido queda bloqueado y el cambio lo hago yo a mano; dímelo así al montarlo. Si tu herramienta no te deja escribir en su propia carpeta de configuración, prepara una orden que lo coloque todo y dime cuál es para que la lance yo; después de que la lance, comprueba que los hooks están en su sitio y responden. Cuando el proyecto esté preparado, enséñame una tabla con tres columnas: qué queda protegido por una comprobación que se ejecuta, qué depende solo de una instrucción escrita y qué queda sin proteger. Vuelve a enseñarme esa tabla cada vez que apruebe una decisión o deje un requisito sin prueba. Y demuéstramelo con un requisito de ejemplo: intenta cambiar un valor esperado aprobado, primero editando y luego por terminal, e intenta integrar con una prueba que falla, y enséñame que las tres cosas se bloquean. Enséñame también el recorrido de ese requisito, fichero a fichero: la petición de la que sale, su ficha, sus casos, su prueba, el código y la evidencia. Cuando todo lo anterior esté preparado, incluido agent-knowledge.json, genera con el extractor del visor un fichero vista.json para que yo vea cómo ha quedado el proyecto. Si tienes el catálogo, llama a su herramienta kit con que = visor; si no, baja https://hardment.com/catalogosdd/visor/descargas/visor-extractor.zip y comprueba su huella como la del modelo. Descomprímelo fuera del proyecto y ejecuta desde la raíz con Node 24 o posterior la orden node ruta/al/extractor/extraer.mjs . > ../vista.json. El extractor lee los ficheros actuales, incluidos los cambios locales (para revisar un commit concreto, usa una copia limpia de ese commit). Después dime que abra https://hardment.com/catalogosdd/visor/app/ y pulse «Abrir vista.json…» para revisar lo pendiente de ratificación. El fichero puede contener código y documentación del proyecto: no lo subas a ningún sitio ni lo envíes a nadie."
    ]
   ],
   "piezas": [
    "P-081"
   ]
  },
  {
   "titulo": "Qué piezas usa el proyecto",
   "nota": "El proyecto deja escrito qué versión del método se aplicó y qué piezas del catálogo usa, con su versión. Así, cuando el catálogo cambie, se sabe qué te afecta, y cualquiera puede comprobar si un programa es el del catálogo o uno escrito aquí.",
   "segs": [
    [
     1,
     "Apunta en agent-knowledge.json, en la raíz del proyecto, las piezas del catálogo de hardMent que uses, en la lista pieces. De cada una registra id, version, hash del catálogo, path y adapted (false si la usaste sin cambios). La primera entrada lleva path: null y es la petición de inicio: conserva la que ya esté registrada y, si no hay ninguna, registra P-142, versión 2.0. Después añade los hooks y las skills instalados sin duplicados, por identificador en orden de bytes UTF-8. Completa language, model-version, sequences y los datos del catálogo general (catalog = https://hardment.com/conocimiento-agentico/catalogo.json, version y catalog-hash) y pídeme cualquier dato que falte."
    ]
   ],
   "piezas": []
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
    ],
    [
     1,
     " This guide explains the method for a new application and is meant for reference: to get started, use the starter prompt (P-142). If you are already following it, it takes precedence wherever the two differ: the work goes card by card and, when one is waiting for my approval, you carry on with another that does not depend on it. The prior ratification asked for here applies to every change to something already agreed."
    ]
   ]
  },
  {
   "titulo": "Talk first, build afterwards",
   "nota": "The agent asks you questions and makes suggestions before writing anything, and gathers its doubts so as not to interrupt you with them one by one. If you do not program, you do not have to choose libraries: the agent suggests them and explains why. With the gates, the project is also prepared before there is any code to protect.",
   "segs": [
    [
     0,
     "Ask me what I want the application to do and suggest some ways it could work. If you have questions, ask them all at once"
    ],
    [
     1,
     ", with your recommendation for each, and while I answer carry on with whatever does not depend on them. Ask me what the application has to do, using examples; suggest the technical decisions yourself, tell me why and write them down. Before writing any application code, leave the project prepared as I describe here. If you have the hardMent catalogue, connected or downloaded, look up the steps in P-142 to see which pieces go with each one. Use those pieces before writing your own, and copy their programs without changing anything in them: whatever has to be adapted to this project (folders, file types, the test command) goes in the project.json file, which sits next to them. Install skills in .agents/skills/ for Codex and .claude/skills/ for Claude Code (identical copies without symbolic links if you use both) and, if your tool does not support skills, tell me and link to the procedures from the project instructions. If one does not fit this project, or the catalogue lists it as a proposal that has not been reviewed, tell me before using it. When you finish, tell me which ones you have used and which you have adapted."
    ]
   ],
   "piezas": [
    "S-registrar-intencion",
    "S-aclarar"
   ]
  },
  {
   "titulo": "Words and decisions",
   "nota": "The vocabulary stops the same thing being called by three names. You decide the words of your application together; the words for the way of working come ready-made and are the same in every project. The logbook keeps what was decided, and also what the agent settled on its own, which is usually what surprises you weeks later.",
   "segs": [
    [
     0,
     "You can start establishing a vocabulary now: save it in a file and always use the same word for the same thing. I want a folder structure with, at the root, a document"
    ],
    [
     1,
     " (README.md)"
    ],
    [
     0,
     " describing what the project does and a logbook"
    ],
    [
     1,
     " (logbook.md)"
    ],
    [
     0,
     " where you note down the changes I ask you for, with the date, my words and what we decided. Also note down there, as an assumption, anything you decide without my having asked for it, so that I can review it"
    ],
    [
     1,
     ", and in logbook.md give each entry a heading (“## YYYY-MM-DD — Title”) followed by three lines (“Request”, “We decided” and “Assumptions”)."
    ],
    [
     1,
     " The application’s vocabulary goes in docs/glossary.md with the eight core columns (Term, Identifier, Meaning, Name in code, Synonyms, Avoid, Status and Owner) and any other columns in the template. Keep the header and table in glossary.md intact, list outdated or confusing names under “Avoid” and keep a blank template in docs/templates/glossary.md. The words for our way of working are the ones that follow, and they do not change from one project to another: copy them into “Method vocabulary” in docs/method.md and always use them like this. The purpose is why the application exists. An intention is a request of mine, in my own words. A change is what you propose in order to deal with it. A requirement is something specific the application has to do, written in its own entry. A case is an example of that requirement with its expected result. A test is the program that checks it. A decision is a technical choice with its reason. A contract is what two parts of the program agree so that they can understand each other. The evidence is what came out when the tests were run. When I approve an exact version of something, with my name and the date, we say it is ratified. The specification is the set of ratified requirements, with their cases and contracts."
    ]
   ],
   "piezas": [
    "P-017",
    "P-021",
    "S-modelo-dominio"
   ]
  },
  {
   "titulo": "A folder for each thing",
   "nota": "The names are the same in every project, so anyone who knows one can find their way around the next, and the catalogue’s skills and hooks find everything in its place. With one requirement per entry you can follow the thread: who asked for it, which cases explain it, which test watches over it and which code fulfils it. The check command, further down, uses that information.",
   "segs": [
    [
     1,
     "Create these folders too and give each a README.md with its path as the heading, a blank line and one line saying what it holds. In intentions, the purpose (purpose.md) and each request of mine exactly as it arrived, without keys or data that identify anyone (INT-0001.md, INT-0002.md and so on); in the logbook a link to it is enough. In specs, each requirement in its own entry and each entry in the folder for its subject, such as specs/game/FR-018.md. The entry follows the requirement.md template and starts with a header that programs can read: its identifier, its version, its status (proposed, ratified or deprecated if withdrawn), who decides (owner), who ratified it and when (ratified-by and ratified-at) and links (relations) to the request, any decisions that affect it and the code that implements it. Below that, a sentence saying what happens in which situation. In cases/ group cases and expected results by requirement using the cases.md template (for example, cases/FR-018.md), read the table if the test needs the data and start the test name with the full case ID, such as FR-018-C03. In contracts, the contracts. In adr/ADR-NNN.md, each technical decision with its rationale and the options ruled out. If a decision forbids or requires something, note in it, in a section called “How it is checked”, how it is checked; if nothing checks it, write that there and tell me when you propose it. If the project cannot meet a decision, propose an exception in adr/exceptions/EXC-0001.md with the reason, the person who approves it and the date it expires; I approve it and, from the day after that date, check must be red. Keep tests in tests/ and start tests/protected-tests.yaml with just a comment until there are real cases, using the template as a reference for one entry per ratified case (requirement, case, version, test, expected value and owner). For each change, create proposal.md, deltas.md (requirements added, changed or removed), plan.md and tasks.md in changes/<change>/, record evidence in execution.json and any observations in observed.md, and add closing.md before moving the folder to changes/archive/ after integration. Describe the concepts in the application and how they relate in docs/domain-model.md, and copy the catalogue templates you use into docs/templates/ unchanged, except for protected-tests.yaml. What counts today is what is ratified in the main branch; what is in changes is a proposal. Write each piece of information in one place only and link to it from the others. In docs/model/ goes the project model, which fixes which folders, files and headers a project has and how they link to each other. Get it before writing any code: if you have the hardMent catalogue connected, call its kit tool with que = modelo, which gives you the download address, its fingerprint and the list of files; if not, download https://hardment.com/catalogosdd/modelo/descargas/modelo-materiales.zip and check that its sha256 fingerprint is the one the catalogue gives (https://hardment.com/catalogosdd/catalogo.json, under kit.modelo). Unzip the download outside the project and, from that folder, run node tools/prepare-project.mjs with the project path, --lang en and --owner with my name, which you ask me for if you do not know it; the first time, add --dry-run and show me what it will create. That program copies the model and its checker into docs/model/, creates the files the model always requires and the check and check-model commands, leaves existing files alone and ends with the list of what depends on me (if you cannot use the zip and any file is large, ask the tool for it in pieces, with the parameters desde and hasta (bytes), join the pieces and check that their fingerprint is the one of the whole file that each answer gives). Complete whatever the program leaves pending, protect the check-model command like the check command, and do not treat it as good until it passes the example projects in the download with no errors; show me the result. At first check will be red, because the purpose and my first request are missing: write them with me and do not remove the check."
    ]
   ],
   "piezas": [
    "P-017"
   ]
  },
  {
   "titulo": "The order of each change",
   "nota": "You ratify the requirement and its cases, accept the tests that come from them, and the agent fixes the code, not the other way round. Seeing a test fail before programming, and for the expected reason, shows that it detects what is missing. If a requirement changes, its entry, its cases, the test and the code change together.",
   "segs": [
    [
     1,
     "For each change to something already agreed, follow this order: save the request, look for which requirements, decisions and contracts it touches, clarify it with me using examples, write the requirement and its cases in changes/<change>/deltas.md, and wait for me to ratify them. Then move them to specs and cases and write the tests."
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
     "When a requirement has to change, do not touch its test: propose the new text and its expected results in deltas.md, tell me whether it demands more or less than the previous one, wait for me to approve it, tell me how I can allow you to make that change, and put the entry, the cases, the test and the code in the same commit."
    ]
   ],
   "piezas": [
    "S-proponer-cambio",
    "S-escribir-pruebas",
    "S-cambiar-regla",
    "S-corregir-fallo",
    "S-incorporar-cambio"
   ]
  },
  {
   "titulo": "What is approved is not touched",
   "nota": "An instruction can be forgotten in a long conversation. A denied permission stops the edit even if the agent attempts it, and the hook runs the tests after each change. Approving is up to you: you do it in your terminal and the agent is blocked from using that command, because if it could run it, it would be approving its own changes. Permissions do not cover every route, because a script can write the file another way. The check command looks for those changes, and the firmest protection is the review that the repository requires.",
   "segs": [
    [
     1,
     "What is approved has to be protected by something that runs, as well as by this instruction. Set up the permissions so that you cannot edit the requirements, cases or tests I have already approved, not even with terminal commands, and set up a hook that runs the tests every time you edit. Set up another one that, when you open a code file, shows you the requirements, decisions and contracts that name it. Also keep check-gate, the hook that the model’s program sets up: it runs check when you say you have finished and gives you back what fails so that you can fix it before handing the work to me. Protect the permissions themselves, the hook and the check command in the same way, so that you cannot disable them without my approval. I record my approval myself in my terminal, with a single command, approve, that shows me what I am approving before saving it; block that command for yourself too, so that you never run it. A \"yes\" from me in the conversation is not enough to change something approved: I ratify that change myself with that command, outside the conversation. The permission denial rule of your tool does not replace the hooks or the protections of the repository that I ask for further down: it is one more help. If the tool you are working in does not allow any part of this, tell me and explain what is left unprotected."
    ]
   ],
   "piezas": [
    "P-037",
    "P-138",
    "H-02",
    "H-08",
    "H-03",
    "H-09"
   ]
  },
  {
   "titulo": "A command that says yes or no",
   "nota": "The same check runs on your computer and in the repository. For it really to prevent a failing change from being merged, you have to enable it yourself in the repository. The agent gives you the steps; if it did the setup itself, it could also undo it. A command that checks can have mistakes too, so the agent first tests it with faults introduced on purpose. The comparison is with the main branch because a list kept in your folder can be redone by the same agent that made the change: we tried it three times, and it got through all three times.",
   "segs": [
    [
     1,
     "I want a single command, check, that is the same on my computer and in continuous integration, with the same versions of everything. It has to run the tests and also fail if an approved requirement has no case or test, if any approved test has disappeared, is disabled, has changed without my approval or expects a result different from the one in its case, or if the code of a requirement changes without its entry, or vice versa, and no reason has been written down. If I decide to leave a requirement without a test, record in test-exemption, in order, who authorises it (by), from when (at), until when (until), for which version (version) and why (reason). On each run, list the exemption and check it by passing today’s date to the checker with --date (YYYY-MM-DD), and require the test again if the exemption expires, the version changes or the exemption is withdrawn. Keep in contracts/structure.json which code folders belong to each part of the application and which functions some parts use from others, with their parameters. Note there too what each part may use besides the data it is given: anything it reads without being passed it, and anything it changes or sends outside itself. Examples are the clock and timers, randomness, the network, files, the screen and data that is kept between one call and the next or shared by several parts; depending on the application, also the database, other services, message queues, environment variables, other programs it launches, tasks that run at the same time or the device’s sensors. Propose what each part may use, agree the format of these additional dependencies with me and prepare a check for them, waiting for my approval before saving anything. Whatever is not noted may not be used. Generate the configuration of the language’s linting tool from that file, so that it warns as soon as you edit and not at the end, and tell me which uses that tool cannot detect. If I have asked for an application without dependencies, the tools the method needs for checking (the language linting tool, for example) do not count as dependencies of the application, but tell me which ones you are going to install before doing so. The command also fails if a code file appears outside those folders, or if one of those functions changes or disappears without my approval. It also fails if the change adds or modifies a line of code that no test runs, or a condition that always comes out the same way in the tests; if code has only been deleted, look at the code left around it. If your tool cannot measure this, tell me and do not treat that part as checked. List anything that cannot be tested this way, such as how the screen looks or how an external service responds, with the reasons under “What no test checks” in closing.md, and show me the list for approval and whenever it changes. To find out whether something approved has changed, compare it with the main branch of the remote repository, and take the command itself from there too. A list of fingerprints kept in the working folder will not do, and nor will the local copy of that branch, because whoever makes the change can also redo them. When a requirement and its test change together, the command accepts them if whoever is responsible for that folder has approved that change in the repository, which is me unless I tell you otherwise; until then, the change is left waiting. That approval cannot come from a file or a command that you can use, and it expires if anything is pushed afterwards. The first time there is nothing in the main branch to compare with: I review and merge that preparation myself, and from then on what counts is whatever is there. When the command fails, it has to say which file it is, which requirement or decision protects it and who is responsible for it. If a change does not alter what was agreed, write down the reason and show it to me, without making up edits to get the check to pass. Before asking me to approve the command, try it out in a disposable copy with a correct project and with each of those faults, including changing an expected result and redoing everything needed to hide it, and show me the result. Set up continuous integration to run it on every change (if the repository is on GitHub, the model’s program already leaves .github/workflows/check.yml) and tell me, step by step, what I have to configure in the repository so that nothing that fails can be merged; do not do that part yourself. When I tell you I have activated it, run node docs/model/tools/check-protection.mjs . and show me what is active and what is missing; until then, do not say that the repository prevents it. Also tell me which part of my approval you could forge on my computer and is only protected when the repository requires my review. If there is no remote repository, compare with the last commit of the main branch on my computer, use the integrate script that the model’s program leaves, which runs the check before merging the change, do not run it without my go-ahead, and remind me that in that case nothing prevents it from being bypassed."
    ]
   ],
   "piezas": [
    "P-043",
    "P-141"
   ]
  },
  {
   "titulo": "Who approves each thing",
   "nota": "There are changes no program can judge: somebody modifies a requirement and its test, does everything in order and explains it well. That needs a person with a name. The owners file says who it is, and the protection of the main branch makes everyone wait for their approval. On GitHub, whoever opens a pull request cannot approve it, so it is a good idea for the agent to have its own account.",
   "segs": [
    [
     1,
     "Prepare the repository’s owners file (on GitHub, .github/CODEOWNERS) so that nobody can change, without a person’s approval, the requirements, the cases, the contracts, the decisions, the approved tests and their list, your instructions and permissions, the check command, continuous integration and that same file. Ask me who is responsible for each folder, and do not assign anyone without asking me. On its own, the file does not enforce anything: tell me what I have to switch on in the main branch so that this approval is required and so that it expires if new changes are pushed. Also tell me whether you are working with my own account, because in that case the repository cannot tell what you do from what I do. Do not use as my identity any account you find on the computer, such as the GitHub one, without asking me first."
    ]
   ],
   "piezas": [
    "P-139"
   ]
  },
  {
   "titulo": "Tests that really keep watch",
   "nota": "A test can pass without checking anything. Breaking the code on purpose once shows whether the test notices.",
   "segs": [
    [
     1,
     "For each approved requirement that has a test, check once that the test really watches over it: in a temporary copy of the project and never in the working folder, make the code break each thing the requirement promises on purpose, show me that the test fails because of that, delete the copy and note down what you broke (change), the date (date, YYYY-MM-DD) and the path of the test that caught it (detected-by, the same as test) under deliberate-failure in its tests/protected-tests.yaml entry."
    ]
   ],
   "piezas": [
    "P-071",
    "S-diente"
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
    ],
    [
     1,
     " Put check, approve and check-model in the project root. If there is something to start, add start and stop. Add integrate only if there is no remote repository. Each command must be an executable file without an extension and its first line must start with #!."
    ]
   ]
  },
  {
   "titulo": "Three tasks that come up again",
   "nota": "They are written as skills, which are instructions saved to be used when they are needed: reviewing libraries, looking for known vulnerabilities and bringing the documentation up to date.",
   "segs": [
    [
     0,
     "I want three skills in the project. The first is called check-dependencies: it checks which version we have of each library, whether it is still supported and which compatible updates are available, separating the security ones from those that break something, and shows me what would change before updating anything. The second, detect-vulnerabilities, queries an internet service that records known vulnerabilities, sending it only the name and version of each library, with the registry it comes from, and tells me which ones affect us. The third, document, updates the project documentation with what already works, written so that a business person can understand the changes."
    ]
   ],
   "piezas": [
    "S-comprobar-dependencias",
    "S-detectar-vulnerabilidades",
    "S-documentar"
   ]
  },
  {
   "titulo": "The project's memory",
   "nota": "The agent does not remember the previous session. The project's instructions file (CLAUDE.md in Claude Code, AGENTS.md in Codex) gives it the rules each time it starts, and the handover file tells it where you had got to. If you use another agent, ask it to keep this in the file that it reads when it starts.",
   "segs": [
    [
     0,
     "Keep in the project's instructions file that your tool reads"
    ],
    [
     1,
     " (AGENTS.md for Codex or CLAUDE.md for Claude Code) "
    ],
    [
     0,
     "a short map and the general rules so that you read them in every session, and leave the detailed procedures (tests, dependencies, closing) in files or skills linked from it. "
    ],
    [
     0,
     "If you see that a change I ask for alters the rules I am giving you now, ask me whether I want us to update them. "
    ],
    [
     1,
     "Also keep in docs/handover.md what is approved, what is waiting for my decision and where we had got to, and read it at the start of every session. If you use both tools, keep the rules in AGENTS.md and put only the line @AGENTS.md in CLAUDE.md."
    ]
   ],
   "piezas": [
    "P-019",
    "H-01"
   ]
  },
  {
   "titulo": "How much it costs",
   "nota": "Simple tasks go to a cheaper model. Before a long task, the agent looks at how much quota is left; if it cannot work it out, it tells you so that you can check.",
   "segs": [
    [
     0,
     "Always use the cheapest model you can launch that is capable of doing the task: launch an inventory or a broad search separately with that model; if something takes only a couple of steps, do it yourself, and tell me in the final review which model did what. If you can work out how much quota we have left and it is under 10%, ask me whether we really want to run the task. If you cannot work it out, tell me before starting a long task so that I can check it myself."
    ]
   ],
   "piezas": [
    "P-084"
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
   ],
   "piezas": [
    "P-038"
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
     "If your tool only loads permissions and hooks when the session opens, tell me when I have to close it and open it again, and do not treat any block as active until you have seen it work. If your tool cannot ask me from a hook, what is protected stays blocked and I make the change by hand; tell me so when you set it up. If your tool does not let you write in its own configuration folder, prepare a command that puts everything in place and tell me which one it is so that I can run it; after I run it, check that the hooks are in place and respond. When the project is ready, show me a table with three columns: what is protected by a check that runs, what depends only on a written instruction and what is left unprotected. Show me that table again every time I approve a decision or leave a requirement without a test. And prove it to me with an example requirement: try to change an approved expected value, first by editing and then from the terminal, and try to merge with a failing test, and show me that all three are blocked. Show me as well the path of that requirement, file by file: the request it comes from, its entry, its cases, its test, the code and the evidence. Once everything above is ready, including agent-knowledge.json, use the viewer extractor to generate vista.json so I can review the project. If you have the catalogue, call its kit tool with que = visor; if not, download https://hardment.com/catalogosdd/visor/descargas/visor-extractor.zip and check its fingerprint as you did for the model. Unzip it outside the project and run this command from the project root with Node 24 or later: node path/to/extractor/extraer.mjs . > ../vista.json. The extractor reads the current files, including local changes (to review a specific commit, use a clean copy of that commit). Then ask me to open https://hardment.com/catalogosdd/visor/app/?lang=en and click “Open vista.json…” to review what still needs ratification. The file may contain the project’s code and documentation: do not upload it anywhere or send it to anyone."
    ]
   ],
   "piezas": [
    "P-081"
   ]
  },
  {
   "titulo": "Which pieces the project uses",
   "nota": "The project records which version of the method it follows and which catalogue pieces it uses, with their versions. That way, when the catalogue changes, you know what affects you, and anyone can check whether a program is the one from the catalogue or one written here.",
   "segs": [
    [
     1,
     "In agent-knowledge.json at the project root, list the hardMent catalogue items you use under pieces. For each one, record id, version, hash from the catalogue, path and adapted (false if unchanged). The first entry has path: null and is the starter prompt: keep the one already recorded and, if there is none, record P-142, version 2.0. Then add the installed hooks and skills once each, sorted by ID in UTF-8 byte order. Complete language, model-version, sequences and the general catalogue details (catalog = https://hardment.com/conocimiento-agentico/catalogo.json, version and catalog-hash) and ask me for any missing data."
    ]
   ],
   "piezas": []
  }
 ],
 "frasesEn": {
  "CAP-0003": "each requirement in its own entry and each entry in the folder for its subject, such as specs/game/FR-018.md.",
  "CAP-0094": "In intentions, the purpose (purpose.md) and each request of mine exactly as it arrived",
  "CAP-0090": "For each change, create proposal.md, deltas.md (requirements added, changed or removed), plan.md and tasks.md in changes/<change>/",
  "CAP-0029": "Show me that they fail because that behaviour is missing, and not because of a mistake in setting them up, and write the code afterwards.",
  "CAP-0076": "When a requirement has to change, do not touch its test: propose the new text and its expected results in deltas.md, tell me whether it demands more or less than the previous one, wait for me to approve it, tell me how I can allow you to make that change, and put the entry, the cases, the test and the code in the same commit.",
  "CAP-0077": "a hook that runs the tests every time you edit.",
  "CAP-0115": "I want a single command, check, that is the same on my computer and in continuous integration, with the same versions of everything.",
  "CAP-0112": "if the code of a requirement changes without its entry, or vice versa",
  "CAP-0113": "Set up continuous integration to run it on every change",
  "CAP-0116": "what I have to configure in the repository so that nothing that fails can be merged; do not do that part yourself.",
  "CAP-0081": "For each approved requirement that has a test, check once that the test really watches over it",
  "CAP-0135": "Also keep in docs/handover.md what is approved, what is waiting for my decision and where we had got to, and read it at the start of every session.",
  "CAP-0230": "Prepare the repository’s owners file (on GitHub, .github/CODEOWNERS) so that nobody can change, without a person’s approval,"
 }
};
