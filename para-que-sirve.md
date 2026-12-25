# Para qué sirve todo esto

*[English version](what-it-is-for.md)*

Cada vez más equipos programan con ayuda de agentes de inteligencia artificial: Claude Code, Codex, Antigravity y otros. Un agente es un programa al que le pides algo con tus palabras y que escribe el código, lo ejecuta y lo corrige. Para una persona puede construir algo útil, como en el ejemplo de esta página. Con una empresa entera aparecen problemas que no se ven a primera vista.

Lo que quiero conseguir con este sistema es que una empresa pueda compartir entre sus equipos lo que usan sus agentes, sepa cómo lo usa cada proyecto y aproveche las mejoras que hace cada uno, siempre con una persona que revisa y aprueba. Lo cuento en [un vídeo](https://www.youtube.com/watch?v=FJ61B7e0WhI), y esta página resume ese relato con sus imágenes.

A lo largo de la página hablo de cuatro tipos de **activos**, que es como llamo a lo que un agente puede reutilizar:

- una *petición* es un texto preparado para pedirle una tarea al agente (mucha gente lo llama *prompt*);
- una *skill* es una carpeta de instrucciones que el agente consulta cuando la tarea lo requiere;
- un *hook* es una orden que se ejecuta sola cuando pasa algo, sin depender de que el agente se acuerde;
- un *ADR* es una decisión de arquitectura escrita: qué se decidió, por qué y qué se descartó.

## Cada agente lo entiende a su manera

En el libro «Desarrollo agéntico de software basado en especificaciones» explico cómo guiar a un agente para que construya software que se pueda comprobar. Antes de empezar se acuerda qué tiene que hacer el programa, con ejemplos concretos; de esos ejemplos salen pruebas que el agente no puede tocar, y solo se acepta lo que las supera. Así no basta con la palabra del agente. Yo mismo he recomendado darle el libro entero al agente para que ayude a interpretarlo. Es útil, pero cada agente lo interpreta a su manera, según su modelo, su suscripción y lo que ya sepa del proyecto.

![Tres agentes (Claude Code, Codex y Antigravity) usan la misma skill y cada uno hace algo distinto](imagenes/es/agentes.webp)

Lo comprobé con un ejercicio sencillo. Le pedí dos veces lo mismo a Codex, con el mismo modelo y el mismo catálogo: que cada compañero entrara con su usuario y viera solo sus tickets. En una de las dos ejecuciones añadió tres cosas que nadie había pedido (dar de baja cuentas, cambiar la contraseña y un registro de consultas). En la otra no las hizo y preguntó por ellas. Si eso pasa con el mismo agente, imagina diez personas, cada una con el suyo.

## La seta tecnológica

Para contarlo uso una aplicación pequeña: la que alguien de administración podría hacerse para apuntar sus tickets de gastos. Fecha, comercio, importe, una foto del ticket y el total de cada mes. Se la pide a su agente sin entrar en detalles y sin revisar el código, que es lo que hoy se llama *vibe coding*. Funciona, los compañeros empiezan a usarla y hay que añadir usuarios. El agente sigue decidiendo por su cuenta: JavaScript sin librerías, un servidor hecho a mano, los datos en un fichero y las contraseñas gestionadas por él mismo.

![Una seta tecnológica: la aplicación ha crecido fuera del catálogo de la empresa](imagenes/es/seta.webp)

Para la empresa, eso ya es un problema. Es lo que llamo una seta tecnológica: algo que ha crecido fuera del catálogo corporativo, sin seguir las directrices de tecnología y con posibles riesgos técnicos y de protección de datos. Y no suele haber una sola. Puede pasar en compras, en recursos humanos, en comercial…

![Una planta de oficinas con una seta en cada departamento](imagenes/es/departamentos.webp)

## Las normas que el agente no podía leer

La empresa del ejemplo tiene sus normas: Java con Spring Boot, base de datos PostgreSQL, entrada con las credenciales corporativas y el código separado por capas. Las cuatro decisiones del agente chocan, una por una, con esas cuatro normas.

![Las cuatro decisiones del agente tachadas frente a las cuatro normas de la empresa](imagenes/es/normas.webp)

Conviene no echarle la culpa al agente. Decidió sin conocer las normas porque no estaban escritas en ningún sitio que pudiera consultar. Lo que ya funciona tampoco se tira: para cada aplicación nueva hay que decidir desde el principio qué normas cumple y quién aprueba sus cambios, y lo que ya está en uso hay que rehacerlo según la norma sin perder funciones ni datos.

## Lo que hay que resolver

Para que una organización trabaje así hay que resolver cuatro cosas. La primera, transmitir los activos: que estén escritos, ordenados y con su versión. La segunda, que una persona pueda ver de un vistazo qué hay y qué falta. La tercera, que los agentes los usen sin tener que interpretar cada uno un libro entero. Y la cuarta, que lo que se aprende en cada proyecto vuelva a la organización de forma ordenada.

Para eso hay cinco piezas, que se ven en este dibujo: el catálogo en la web de hardMent, la descarga completa con su huella, un servidor MCP para los agentes, el repositorio de activos del equipo con su administración, y este repositorio público, que sirve de base para montarlo todo en la infraestructura de cada organización.

![Las cinco piezas del sistema y cómo se conectan](imagenes/es/componentes.webp)

## El catálogo, dibujado como un edificio

El libro identifica 349 capacidades: prácticas concretas que un proyecto puede tener resueltas o no, como las pruebas de regresión o los casos de abuso. Están agrupadas en 14 plantas. Revisar 349 filas en una tabla cansa a cualquiera, así que el catálogo se dibuja como un edificio. La planta baja es la aplicación que un agente construye con un solo encargo: funciona y por eso parece terminada. Encima están las plantas de lo que no se ve (qué se pide, cómo se comprueba, la seguridad, cómo se cambia) y debajo, los cimientos del oficio.

![El catálogo del libro como un edificio de 14 plantas, con su dirección web](imagenes/es/edificio.webp)

Cada casilla es una capacidad. Si tiene un bloque, hay una pieza lista para usar; si está vacía, es un hueco: algo que el libro explica y para lo que todavía no hay pieza. Los huecos se enseñan a propósito, porque es mejor ver lo que falta que creer que está todo. Aun sin pieza, cada capacidad trae su explicación con las páginas del libro donde se trata. Se puede recorrer en https://hardment.com/catalogosdd/?lang=es.

## Tres niveles de decisiones

Las decisiones de arquitectura se ordenan de lo general a lo particular. El libro da los principios y no trae ningún ADR, porque las decisiones son de cada empresa. Los de empresa obligan a todos los proyectos y están protegidos con un candado. Los de proyecto valen solo para su proyecto, y una decisión de empresa puede sustituirlos.

![Libro, empresa y proyecto: tres niveles que heredan de arriba abajo](imagenes/es/niveles.webp)

## Que lo consulten los agentes

A un agente no le basta un dibujo: necesita poder preguntar. Para eso está el servidor MCP. MCP es la forma estándar de conectar herramientas a un agente. Te descargas un único fichero y lo registras con una orden (`claude mcp add` en Claude Code, `codex mcp add` en Codex). Desde ese momento, cuando se lo pides, tu agente busca en el catálogo, pide la ficha de una pieza y descarga su texto con la huella comprobada. La huella es un código que se calcula a partir del contenido: si alguien cambia una sola letra, cambia, y así sabes que tienes exactamente lo que se publicó.

![Diagrama de secuencia: la persona pregunta, el agente consulta el servidor MCP y recibe lo que hay y lo que falta](imagenes/es/mcp.webp)

Responde con lo que hay y también con lo que falta. Y sin tu permiso no instala nada. Que todos los agentes consulten las mismas piezas no hace que todos decidan igual, pero evita que cada uno interprete un libro entero por su cuenta.

## Cómo vuelve lo aprendido

El primer aprendizaje lo recorrí yo a mano. Al añadir usuarios, la aplicación bloqueaba la dirección de red durante quince minutos tras unos veinte intentos fallidos. En una oficina todos comparten esa dirección, así que el bloqueo dejaba fuera también a quien escribía bien su contraseña. Es un caso de abuso: alguien usa la aplicación de una forma no prevista, a propósito o no, e impide entrar a los demás. Las pruebas del agente no lo vieron; lo encontramos con pruebas desde fuera, con tres usuarios simulados. Con ese hallazgo se redactó una petición nueva con los casos de abuso que hay que probar, y la aprobé. Sin ella, el bloqueo de toda la oficina apareció en las dos ejecuciones; con ella, en ninguna de las cuatro. Aún se podía bloquear a una persona concreta, y son pocas pruebas, pero es un buen indicio.

En un equipo el reto es otro: que lo que descubre un programador llegue a los demás sin copiarlo a mano. Esta es la parte que más me interesa. La aplicación de tickets ya cumple la norma y la mantienen dos personas, Elena y Jorge, cada una con su agente. Los dos se conectan al catálogo del equipo y descargan lo que necesitan. Elena tiene que sacar los tickets del mes en un fichero CSV para contabilidad. Jorge, que los responsables aprueben los gastos de su equipo.

![Elena y Jorge, cada uno con su agente, conectados al catálogo del equipo por el servidor MCP](imagenes/es/equipo.webp)

Al terminar, Elena le pregunta a su agente qué le ha faltado a la skill que han usado para incorporar el cambio. Le faltaba comprobar al principio si había una plantilla para describir el cambio y un sistema que pasara las comprobaciones automáticamente, en vez de descubrirlo al final. El agente la adapta en el proyecto y, cuando Elena le pregunta qué hacer con ella, le pide permiso y la envía al equipo. Llega a un buzón, sin tocar todavía el catálogo.

El administrador la ve en su pantalla, capa por capa: la skill de partida, la de Elena y las diferencias marcadas.

![La pantalla del administrador: la skill de partida y la de Elena, con las líneas añadidas y quitadas](imagenes/es/base-derivado.webp)

Su agente sigue las instrucciones de consolidación del propio sistema: decide qué cambios valen para todo el equipo y cuáles se quedan en el proyecto de Elena, redacta la primera skill del equipo y avisa de que su eficacia todavía no está medida. Después la apruebo yo. Sin aprobación no se publica nada: ni en la página, ni en la descarga, ni por el MCP.

![La propuesta aprobada: se abren la página, la descarga y el MCP](imagenes/es/aprobacion.webp)

Se publica una edición nueva del catálogo del equipo, la 0.5.0, con su huella. El catálogo del libro no cambia.

![Las capas del catálogo: la del equipo sube de versión y la del libro sigue igual](imagenes/es/edicion.webp)

¿Y Jorge? Durante su sesión no se entera de nada. Al abrir la siguiente, su agente consulta las novedades, le cuenta qué ha cambiado y, con su permiso, pone el proyecto al día. En la imagen se ven también las dos ediciones que salieron después: la 0.6.0, con la excepción de Jorge que cuento a continuación, y la 0.7.0.

![El agente de Jorge le avisa de las novedades y le pide permiso para actualizar](imagenes/es/novedades.webp)

## Las normas, con candado

Las cuatro normas de la empresa están en el catálogo del equipo como ADR de empresa. Cada uno dice qué se decidió, por qué, qué se descartó y a qué obliga. El sistema solo deja sustituir un ADR de empresa por otro de empresa, y solo lo pueden aprobar las personas autorizadas. Si una propuesta se salta esas reglas, el programa que genera el catálogo se niega a publicar nada.

Un proyecto sí puede pedir una excepción, con su motivo y su fecha de caducidad. Es lo que le pasó a Jorge: el sistema de identidad de la empresa todavía no sabe de quién depende cada persona. Su agente detectó el choque con la norma, redactó la excepción y dejó el cambio sin integrar hasta que yo la aprobé. Caduca en junio de 2027.

![La excepción de Jorge: un ADR de proyecto que se aparta de uno de empresa, con motivo y caducidad](imagenes/es/candado.webp)

## Lo que no sabemos todavía

Todo esto está construido y funciona, pero conviene decir sus límites. Los ejercicios son pocos, con un solo modelo y una aplicación pequeña: dan indicios, no demostraciones. Las personas que usan la aplicación en las pruebas son simuladas. Y es una propuesta hecha de buena fe, sin garantía: antes de usarla, pide a tu agente que la evalúe o revísala tú.

## Por dónde seguir

- El vídeo, «Gobierno corporativo de activos en la construcción agéntica de software verificable» (18 minutos): https://www.youtube.com/watch?v=FJ61B7e0WhI
- El sistema, las descargas y cómo conectar tu agente: https://hardment.com/conocimiento-agentico/?lang=es
- Un ejemplo medido, la aplicación de gastos de casa con y sin el catálogo: https://hardment.com/conocimiento-agentico/caso.html?lang=es#valor-medido
- El catálogo para recorrerlo: https://hardment.com/catalogosdd/?lang=es
- El ejemplo de la aplicación de tickets, contado de principio a fin: https://hardment.com/proyectos/sdd-tickets-por-etapas.html
- Los registros de cada etapa del ejemplo, también los de Elena y Jorge: https://github.com/rcanalescoder/tickets-por-etapas
- Cómo montarlo con tus propios activos: [`LEEME.md`](LEEME.md)

El libro «Desarrollo agéntico de software basado en especificaciones», de Roberto Canales Mora, está en [su página](https://hardment.com/sdd.html), en [Leanpub](https://leanpub.com/desarrollo-agentico-de-software-basado-en-especificaciones) y en Amazon, en [tapa blanda](https://www.amazon.es/dp/B0HSTFV5LC) y en [Kindle](https://www.amazon.es/dp/B0HP67JBVX).

> **Aviso legal.** Es material gratuito, educativo y experimental, sin garantía. Lo usas bajo tu responsabilidad y respondes de lo que tu agente haga con él: revisa cada pieza antes de usarla y haz copias de seguridad. El texto completo, que es el que vale, está en [AVISO-LEGAL.md](AVISO-LEGAL.md).
