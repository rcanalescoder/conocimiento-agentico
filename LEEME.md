# Conocimiento agéntico de hardMent

> **Qué es: un estudio y una propuesta experimental, no un producto para producción.** Puedes usarlo como base para construir tu propio sistema, revisándolo y adaptándolo tú. Si buscas una propuesta comercial a partir de él, [escríbenos](https://hardment.com/#contacto).

> **Aviso legal: léelo antes de usar este repositorio.** Es material gratuito, educativo y experimental, sin garantía. Lo usas bajo tu responsabilidad y respondes de lo que tu agente de IA haga con él. Revisa cada pieza antes de usarla, sobre todo los hooks y las skills, que pueden hacer que tu agente ejecute órdenes en tu ordenador, y haz copias de seguridad. Clonar, descargar o usar este material supone aceptar el [aviso legal completo](AVISO-LEGAL.md) ([in English](LEGAL-NOTICE.md)). Si no estás de acuerdo, no lo uses.

Un catálogo de conocimiento de ingeniería para equipos que desarrollan software con la ayuda de agentes de IA (Claude Code, Codex y similares), con las herramientas para consultarlo, regenerarlo y ampliarlo con lo que aprende tu equipo.

Cada agente interpreta las mismas prácticas a su manera, las normas de la empresa no suelen estar escritas donde el agente pueda leerlas y lo que aprende un programador no llega a los demás. Este sistema publica, con su versión y su huella, las peticiones, skills, hooks y decisiones de arquitectura (ADR) que un agente puede reutilizar. Las enseña dibujadas como un edificio, con lo que falta a la vista (https://hardment.com/catalogosdd/?lang=es). Deja que todos los agentes las consulten igual, por un servidor MCP. Y recoge las mejoras de cada proyecto: un agente propone, otro consolida y una persona aprueba antes de que salga una edición nueva. Las normas de la empresa son ADR con candado, y el generador se niega a publicar un cambio en ellas que no hayan aprobado las personas autorizadas.

Si es la primera vez que llegas aquí, lee antes [Para qué sirve todo esto](para-que-sirve.md): lo cuenta con las imágenes del vídeo y con el ejemplo de una aplicación de tickets de gastos que pasa de una persona a una empresa (https://hardment.com/proyectos/sdd-tickets-por-etapas.html).

Es un conjunto de ficheros, no un servicio en la nube. No hay cuentas ni base de datos: todo se lee de ficheros JSON y de Markdown que están en este repositorio. El servidor MCP y la pantalla del administrador son programas pequeños que se ejecutan en tu máquina.

## Para quién es

- Para quien trabaja con un agente y quiere que, antes de dar algo por terminado, el agente consulte qué le falta a lo que ha construido (seguridad, pruebas, datos, procesos, especificación…). Basta con conectarle el servidor MCP; son cinco minutos y se explica más abajo.
- Para un equipo o una empresa que quiere su propio catálogo, con las peticiones, skills, hooks y decisiones que su gente ya ha probado, aprobadas por una persona, al alcance del agente de todos y mejorando con lo que aprende cada proyecto.
- Para quien quiere ver cómo está hecho. El generador, el control de aprobación y las páginas son código corto, sin dependencias, que se puede leer entero.

## Qué hay dentro (palabras que se usan)

- **Capacidad**: algo que un proyecto necesita saber hacer o tener resuelto. Por ejemplo, «Claves fuera del código». El catálogo del libro recoge 349 capacidades repartidas en 14 **dimensiones** (grupos como «Seguridad» o «Cómo se comprueba»).
- **Pieza**: algo ya hecho que cubre una capacidad. Hay cuatro tipos:
  - **petición**: un texto para pedirle algo al agente con las palabras adecuadas;
  - **skill**: una instrucción empaquetada que el agente carga cuando la necesita;
  - **hook**: una orden que se ejecuta sola en un momento del trabajo del agente (por ejemplo, antes de guardar un cambio);
  - **ADR**: una decisión de arquitectura escrita («usamos PostgreSQL») para que nadie tenga que adivinarla.
- **HUECO**: una capacidad que el catálogo sabe que hace falta y para la que todavía no tiene pieza. Es información útil, no un fallo.
- **Petición de inicio** (`P-142`): la que se le da al agente para empezar una aplicación, mejorar una que ya existe o continuar un proyecto. Junto a ella va la guía del método (`starter/P-142/guia.md`), y `P-143` es la guía para aplicaciones que ya existen. Las dos se usan como consulta. `P-000` es la primera petición del libro (página 24), un texto de 29 frases que se conserva tal como se publicó y que cubre 25 de las 349 capacidades. Las tres vías (la página, el paquete y el servidor) entregan el mismo texto, con su versión y su huella. Por eso, cuando una cifra dice «135 peticiones y la de arranque», son 135 peticiones normales **más esa una**; y cuando el generador dice «arranque 25», son **25 capacidades** (no peticiones ni frases) las que cubre esa petición del libro. El detalle está en `mcp/LEEME.md` («Cómo leer las cifras de `--prueba`») y en `docs/formato-catalogo.md`.
- **Cifras del catálogo** (las del ejemplo del equipo): de las 349 capacidades, 108 están **con pieza**, 217 son **hueco** (sin ninguna pieza) y 24 están **con propuesta**: solo tienen piezas cuyo enlace está propuesto y sin revisar, y no cuentan ni como hueco ni como cubiertas. Una capacidad con pieza puede tener además propuestas pendientes: «con propuesta» son solo las que no tienen ninguna pieza aprobada. «135 peticiones» son las 133 del catálogo general más las 2 propias del equipo, sin contar la de arranque (139 piezas de tipo petición en total); sube con cada petición que apruebes. Además, un texto «Qué es» marcado **[sin-revisar]** (lo ves en `get` de una capacidad) es un texto «Qué es» que ninguna persona ha revisado todavía. Lo normal es que sea de una capacidad sin pieza, pero también puede ser de una con pieza (por ejemplo, si la pieza llegó después): úsalo como pista, no como verdad.
- **Catálogo del libro** (`catalog/`, generado en `dist/general/`): el contenido que sale del libro. No cambia por lo que haga un equipo.
- **Catálogo del equipo** (`equipo/`, generado en `dist/equipo/`): el del libro más lo propio de un equipo. Cada pieza propia la ha aprobado una persona.
- **MCP** (Model Context Protocol): la forma estándar de enchufar herramientas a un agente. El servidor de aquí **no cambia el catálogo ni instala nada**: busca, devuelve piezas y dice qué hay nuevo. Lo único que puede escribir es una mejora para el equipo (`propose`), y solo en la carpeta que se le indique con `--buzon`; mandarla no la aprueba ni la publica.
- **ADR de empresa y candado**: un ADR dice qué se decidió, por qué, qué se descartó y a qué obliga. El catálogo del libro no trae ninguno, porque las decisiones son de cada empresa. Un ADR de empresa obliga a todos los proyectos: solo lo sustituye otro de empresa y solo lo aprueban las personas autorizadas. Un proyecto no puede cambiarlo; puede pedir una excepción, con su motivo y su fecha de caducidad. Si una propuesta rompe estas reglas, el generador se niega a generar.
- **Huella**: un resumen (sha256) del contenido de un fichero. Si cambias un solo byte, la huella cambia. Se usa para saber que lo que lees es lo que se aprobó.
- **Edición sellada**: una versión del catálogo ya publicada, guardada en `ediciones/` con su huella. No se modifica; si algo cambia, se saca una versión nueva.

## Qué puedes hacer en cinco minutos: conectar el MCP a tu agente

Necesitas Node 20 o posterior (`node --version` te lo dice). Es lo mismo que pide el generador.

**Antes de instalarlo, lee [`SEGURIDAD.md`](SEGURIDAD.md)** ([in English](SECURITY.md)). El servidor se ejecuta en tu ordenador con tus permisos, y protegerlo es cosa tuya. Ahí tienes cómo comprobar la huella del fichero con dos fuentes, fijar versiones, ejecutarlo en un contenedor sin red y revisar lo que se manda con `propose`.

**Sin descargar este repositorio**, con el catálogo publicado:

```bash
curl -fsSL -o ~/conocimiento-agentico-mcp.mjs https://hardment.com/conocimiento-agentico/mcp/conocimiento-agentico-mcp.mjs
```

(`~/conocimiento-agentico-mcp.mjs` es el fichero que acabas de descargar, en tu carpeta personal. Es una copia del que hay en `mcp/` de este repositorio.)

**Antes de la orden siguiente, lee el [aviso legal](AVISO-LEGAL.md)** (o su resumen: `node ~/conocimiento-agentico-mcp.mjs --aviso`). La orden termina con `--acepto-aviso=1`: al escribirla aceptas la versión 1 del aviso. El material es gratuito y sin garantía, lo usas bajo tu responsabilidad y respondes de lo que tu agente haga con él. Sin esa opción el servidor arranca, pero a tu agente solo le da el aviso y cómo aceptarlo, no el catálogo.

```bash
# Claude Code
claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1

# Codex
codex mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1
```

**Desde una copia de este repositorio**, leyendo el catálogo del equipo que hay en el disco (así no necesitas conexión):

```bash
claude mcp add conocimiento-agentico -- node /ruta/a/este/repositorio/mcp/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --catalogo /ruta/a/este/repositorio/dist/equipo/catalogo.json
```

(Cambia `claude` por `codex` si usas Codex, y pon la ruta real de tu carpeta.)

Para comprobar que el servidor funciona antes de registrarlo:

```bash
node mcp/conocimiento-agentico-mcp.mjs --prueba --catalogo dist/equipo/catalogo.json
```

Carga el catálogo, enseña su nombre, versión y cifras, hace **una búsqueda fija** («contraseñas») y sale con código 0. No sirve para comprobar una pieza concreta: para llamar tú a `search` y `get` y ver qué devuelve el servidor, hay un ejemplo que se ejecuta tal cual en `mcp/LEEME.md`, «Comprobar una pieza concreta».

Después pídele a tu agente algo como: «Antes de dar por terminada esta funcionalidad, consulta el catálogo conocimiento-agentico y dime qué le falta. Si para algo no hay pieza, dímelo; no la inventes. No instales nada sin preguntarme.» El servidor ofrece cinco herramientas. Cuatro solo leen; `propose` solo escribe en el buzón que le indiques:

| Herramienta | Qué hace |
|---|---|
| `search` | Busca por problema o tema, en castellano (o en inglés, con `--idioma en`). Se puede filtrar por tipo y dimensión. |
| `get` | Da la ficha y el contenido de una pieza, una capacidad o una dimensión. `get catalogo` da el resumen. |
| `download` | Devuelve el contenido exacto de una pieza con su huella, comprobada. No la instala. |
| `novedades` | Consulta las novedades del catálogo que declara `agent-knowledge.json` y avisa si el servidor está conectado a otro. No actualiza nada. |
| `propose` | Manda al equipo una pieza que has adaptado en tu proyecto, como mejora sin consolidar. Solo escribe en la carpeta que le des con `--buzon` (el `admin/propuestas/` de una copia del repositorio de activos); sin buzón no escribe nada. Ni aprueba ni publica. |

Si el proyecto usa `agent-knowledge.json`, conserva primero en `pieces` la petición inicial con `path: null`. Si empiezas ahora, es P-142. Si el proyecto empezó con otra petición, deja la que ya esté apuntada. Después registra los hooks y las skills instalados, sin duplicados y por identificador en orden de bytes UTF-8. Cada entrada lleva `id`, `version`, `hash`, `path` y `adapted`. El modelo 3.0 usa el catálogo general. El ejemplo completo está en `mcp/LEEME.md`.

Todas las opciones, las instrucciones para el agente del programador (`mcp/instrucciones/`: qué añadir a su `AGENTS.md`, la skill `proponer-mejora` y el hook de novedades) y las pruebas del servidor están en `mcp/LEEME.md`. Para otros clientes de MCP, la configuración equivalente es `{"mcpServers":{"conocimiento-agentico":{"command":"node","args":["/ruta/a/conocimiento-agentico-mcp.mjs","--acepto-aviso=1"]}}}`.

## Regenerar el catálogo

El generador no tiene dependencias: no hace falta `npm install`. Necesita Node 20 o posterior, igual que el servidor MCP.

```bash
node build/construir.mjs
```

Lee `catalog/` (el libro) y `equipo/` (lo del equipo) y escribe `dist/general/` y `dist/equipo/` (`catalogo.json`, `catalogo.zip` y `huellas.json` en cada una). Si encuentra un error, no escribe nada y sale con código 1. Los avisos (huecos, textos sin traducir) se imprimen pero no impiden generar. Detalles en `build/LEEME.md`; el formato del índice, en `docs/formato-catalogo.md`.

Para comprobar que todo está bien:

```bash
node --test admin/pruebas/*.test.mjs build/pruebas/*.test.mjs mcp/pruebas/*.test.mjs
```

## Crear el catálogo de tu equipo

Este repositorio trae en `equipo/` un ejemplo ya relleno, de la historia de la aplicación de tickets: dos peticiones propias, dos skills propias (`EQ-S-incorporar-cambio`, que sale de la mejora de una programadora, y `EQ-S-proponer-cambio`) y nueve ADR (cuatro de empresa con candado; cuatro de proyecto, ya sustituidos por los de empresa, y una excepción de proyecto con fecha de caducidad), con sus propuestas y todas sus ediciones selladas. Para empezar con el tuyo, parte de cero. Hazlo en este orden y ejecuta cada paso desde la carpeta raíz del repositorio.

1. **Quita las piezas del ejemplo.** Borra todas las carpetas `EQ-…` de `equipo/artifacts/` (en el ejemplo: `prompts/EQ-P-001` y `EQ-P-002`, `skills/EQ-S-incorporar-cambio` y `EQ-S-proponer-cambio`, y `adrs/EQ-ADR-001` a `EQ-ADR-009`; si hay algún `LEEME.md` en esas carpetas, déjalo, aunque en el ejemplo no hay ninguno) y deja `equipo/cambios.json` con `[]`.
2. **Quita las propuestas del ejemplo.** Borra todas las carpetas `admin/propuestas/PR-…` (las que empiezan por `PR-`). Mira antes `PR-0001` (una propuesta normal) y `PR-0004` (una mejora que llegó por el MCP): te sirven de modelo.
3. **Vacía las ediciones selladas del ejemplo en el libro de ediciones.** En `admin/ediciones.json`, deja el apartado `"equipo"` como `{}`. No toques `"general"`: es la edición del catálogo del libro, no la del ejemplo.
4. **Borra las ediciones archivadas del ejemplo.** Borra a mano todas las carpetas de `ediciones/equipo/` (una por cada edición del ejemplo). No toques `ediciones/general/`. Este paso es necesario: si dejas esas carpetas, `sella` se niega a escribir encima de una edición archivada que no es la tuya (lo archivado no se pisa nunca).
5. **Pon los datos de tu equipo en `equipo/base.json`.** Cambia solo el bloque `equipo`; el bloque `base` dice de qué versión del catálogo del libro partes, no lo toques:

   ```json
   "equipo": {
     "nombre": { "es": "Catálogo de Mi Equipo" },
     "version": "0.1.0",
     "fecha": "2026-12-07",
     "aprobadores": ["Ana Prueba"],
     "aprobadoresEmpresa": ["Ana Prueba"]
   }
   ```

   `nombre` es un objeto con el texto en castellano en `es` (el inglés, en `en`, es opcional); no vale un texto suelto. `version` y `fecha` (`AAAA-MM-DD`) son textos. `aprobadores` es la lista de nombres de quienes pueden aprobar piezas; después, `--por` tiene que ser exactamente uno de ellos. `aprobadoresEmpresa` es opcional: es la lista de quienes pueden aprobar un ADR de ámbito empresa o una excepción a uno. Hace falta si quieres que esa decisión la tome un grupo más pequeño que `aprobadores`; si falta, vale la lista `aprobadores`.
6. **Genera.** Ejecuta `node build/construir.mjs`. Debe terminar bien, sin piezas propias (`propias 0`: el catálogo del equipo tiene el mismo contenido que el del libro) y avisando de que la edición 0.1.0 está sin sellar. Ese aviso es normal: la 0.1.0 es «el del libro sin nada propio». Para trabajar y aprobar propuestas no hace falta sellarla. Para publicar las páginas con `node web/publicar.mjs` sí: solo se publica una edición sellada, y se sella con `node admin/propuestas.mjs sella`. Tu primera aprobación tiene que dar una versión **mayor** que la de `base.json`: con la `0.1.0`, `--version 0.2.0`, y esa es la que sellarás.

`equipo/cambios.md` lo escribe `aprueba` entero, a partir de `equipo/base.json` y `equipo/cambios.json`; en un catálogo nuevo no conserva nada del ejemplo (hasta la primera aprobación sigue el texto del ejemplo, que puedes ignorar). A partir de aquí, sigue con «Proponer y aprobar una pieza».

## Proponer y aprobar una pieza

La regla es una: **lo que no ha aprobado una persona no se publica, y lo aprobado no cambia sin otra aprobación.** El generador se niega a generar si no se cumple.

Una pieza nueva empieza como **propuesta**: una carpeta `admin/propuestas/PR-NNNN/` con un `propuesta.json` (qué es, por qué, de qué sesión de trabajo sale) y, dentro de esa misma carpeta, una subcarpeta `equipo/` con la pieza tal como quedaría (el `equipo/` de la raíz no se toca hasta que se aprueba). En la ficha de una propuesta, `estado` es `"propuesta"`, `desde` es `null` y no hay `procedencia.aprobadoPor`: esos los pone `aprueba`. La `sesion` es obligatoria: la ruta o referencia del registro de la sesión de trabajo de la que sale la pieza. Los dos ficheros, con un ejemplo mínimo completo, están en `admin/LEEME.md`, «Cómo se escribe una propuesta». Mientras sea propuesta, no puede salir en la web, en las descargas ni en el MCP. Las órdenes son:

```bash
node admin/propuestas.mjs lista
node admin/propuestas.mjs revisa PR-0001
node admin/propuestas.mjs aprueba PR-0001 --por "Nombre de quien aprueba" --revision <doce caracteres> --version 0.2.0
node admin/propuestas.mjs rechaza PR-0001 --por "Nombre de quien aprueba" --motivo "…"
node admin/propuestas.mjs sella
```

- `revisa` no cambia el catálogo: ensaya la propuesta en una carpeta temporal y escribe `REVISION.md` con lo que entraría y la **revisión** (doce caracteres que identifican exactamente lo leído).
- `aprueba` exige que quien aprueba esté en `equipo/base.json`, que cite esa revisión y que dé una versión nueva. Si la propuesta cambió después de leerla, vuelve a leerla.
- `sella` archiva la edición en `ediciones/<capa>/<versión>/` y la registra en `admin/ediciones.json`. Después de aprobar: `node build/construir.mjs`, luego `sella`. Si esa carpeta ya existe con otro contenido, `sella` se niega y no escribe nada: lo archivado no se pisa.

Todo el procedimiento, con las reglas de los ADR de empresa («candado») y lo que la aprobación comprueba, está en `admin/LEEME.md`.

## Mejoras que llegan de los proyectos

Cuando un programador adapta una pieza del catálogo en su proyecto y la adaptación funciona, su agente le ofrece mandarla al equipo; con su sí, la manda con `propose`. Llega al buzón como **mejora sin consolidar**, con la pieza de partida (base), la del proyecto (derivado) y la sesión de la que sale. Después:

1. El administrador la ve en su pantalla: `node admin/pantalla.mjs` y abrir http://127.0.0.1:4321/. Enseña la base, el derivado y la versión consolidada lado a lado, con las diferencias marcadas, y la orden que toca ahora. Solo lee: no aprueba nada.
2. Su agente la consolida con `admin/consolidar/SKILL.md`: separa lo que vale para todo el equipo de lo que es propio del proyecto, redacta la pieza del equipo y ejecuta `node admin/propuestas.mjs consolida PR-NNNN`. Desde ahí es una propuesta normal.
3. Una persona la aprueba (`revisa` y `aprueba`), se genera y se sella una edición nueva.
4. Los demás se enteran con la herramienta `novedades` o, si su proyecto tiene el hook de inicio de sesión (`--novedades`), al empezar su siguiente sesión: les dice qué ha cambiado, y su agente pide permiso antes de actualizar nada.

En el ejemplo, así entró la skill del equipo de la edición 0.5.0. El detalle está en `admin/LEEME.md`, «Mejoras que llegan de los proyectos».

## Ver las páginas en local

`web/` contiene las dos páginas públicas: `web/sistema/` (portada, descargas, documentación) y `web/edificio/` (el catálogo como un edificio en 3D, con su glosario en `web/edificio/glosario/`). Los textos del glosario, una ficha por término y por idioma, están en `web/glosario/fichas/`; si cambias alguno, ejecuta `node web/glosario/generar.mjs` antes de montar el sitio. Para montarlas tal como se publican:

```bash
node web/publicar.mjs
```

Las deja en `sitio/` (carpetas `catalogosdd/` y `conocimiento-agentico/`) y se abren con cualquier servidor de ficheros estáticos. La pantalla del administrador no forma parte del sitio: se abre en local con `node admin/pantalla.mjs`. Solo publica ediciones selladas. Las páginas de `web/sistema/` están generadas por `web/herramientas/generar-sistema.mjs`: si quieres cambiar un texto, cambia ese fichero y vuelve a ejecutarlo.

`node web/publicar.mjs` no abre ningún servidor ni usa la red: deja una carpeta.

Las páginas cuentan la historia del ejemplo con textos fijos, escritos en `web/herramientas/generar-sistema.mjs`. Con tu propio catálogo, los datos (JSON, descargas, ediciones) son los tuyos, pero los textos siguen hablando del ejemplo hasta que los cambies en ese fichero y regeneres las páginas.

## Qué NO hace todavía

- **No identifica a la persona que aprueba.** «Quién aprueba» es un nombre de una lista: quien pueda escribir en el repositorio puede escribirlo. La identidad la da el control de versiones (quién hace el commit). Una firma de verdad no está hecha.
- **No retira piezas con una orden.** El generador ya entiende una entrada de tipo `retirada`, pero no hay orden para hacerla.
- **El buzón es una carpeta.** `propose` escribe en una copia del repositorio de activos (o en una carpeta compartida). Mandar una mejora como rama o pull request de un repositorio remoto no está hecho.
- **No enseña la diferencia entre dos versiones aprobadas.** La pantalla del administrador compara una mejora con su base; una versión nueva del equipo con la anterior, todavía no.
- **El catálogo está incompleto, y lo dice.** Hay muchas capacidades sin pieza (huecos), piezas sin descripción o sin página del libro, y textos sin versión en inglés. El generador los cuenta en cada ejecución.
- **No instala nada.** Descargar una pieza no la activa: dónde se guarda y si se activa lo decide quien la usa.

## De dónde sale el conocimiento

Del libro **«Desarrollo agéntico de software basado en especificaciones»**, de Roberto Canales Mora. Cada pieza lleva en su ficha su procedencia y, cuando la tiene, la página del libro.

- Página del libro: https://hardment.com/sdd.html
- Leanpub (PDF): https://leanpub.com/desarrollo-agentico-de-software-basado-en-especificaciones
- Amazon, tapa blanda: https://www.amazon.es/dp/B0HSTFV5LC
- Amazon, Kindle: https://www.amazon.es/dp/B0HP67JBVX

El catálogo del equipo crece con lo que aprende cada equipo; lo que viene del libro y lo que es propio se distinguen siempre.

## Dónde está publicado

- https://hardment.com/conocimiento-agentico/?lang=es : la portada del sistema, las descargas y el servidor MCP.
- https://hardment.com/catalogosdd/?lang=es : el catálogo para navegarlo.
- https://hardment.com/proyectos/sdd-tickets-por-etapas.html : el ejemplo de la aplicación de tickets, contado de principio a fin.
- https://github.com/rcanalescoder/conocimiento-agentico : este repositorio.

## Un ejemplo que lo ilustra

Hay un repositorio hermano, [`tickets-por-etapas`](https://github.com/rcanalescoder/tickets-por-etapas), con una aplicación de tickets de gastos que crece por etapas y los ejercicios en los que un agente la construye, con y sin este catálogo, con sus registros y sus instrumentos de medida. Las propuestas de `admin/propuestas/` nacen de ese ejemplo: `PR-0001` a `PR-0003`, de las etapas 2 y 3; `PR-0004` a `PR-0008`, de la etapa 5, en la que dos programadores, cada uno con su agente, mantienen la aplicación (mejoras de skills que suben al catálogo y una excepción a un ADR de empresa). Algunas rutas del campo `sesion` y de las revisiones son del repositorio donde se trabajó. Para encontrarlas en `tickets-por-etapas`, cambia el principio de la ruta según esta tabla y deja el resto igual:

| Principio de la ruta | Carpeta en `tickets-por-etapas` |
|---|---|
| `docs/videos/video-1/ejercicio/` | `etapa-0-1-una-persona/` |
| `docs/videos/video-2/ejercicio/` | `etapa-2-companeros/` |
| `docs/videos/video-3/ejercicio/` | `etapa-3-empresa/` |
| `docs/videos/video-5/ejercicio/` | `etapa-5-equipo/` |

Por ejemplo, `docs/videos/video-5/ejercicio/RESUMEN.md` es `etapa-5-equipo/RESUMEN.md`. Otras rutas apuntan a registros de trabajo internos, que no se publican. En los datos aprobados y en las ediciones selladas se conservan las rutas originales, porque cambiarlas cambiaría lo aprobado. Las rutas `docs/plantillas/…` son otra cosa: dicen dónde buscan las skills sus plantillas dentro del proyecto que las usa, no son ficheros de este repositorio. En tus propuestas, quien apruebe tiene que poder abrir el registro que cites.

## Seguridad y aviso legal

Qué riesgos tiene el servidor y cómo protegerte está en [`SEGURIDAD.md`](SEGURIDAD.md) (en inglés, [`SECURITY.md`](SECURITY.md)).

El material se usa bajo el aviso legal de [`AVISO-LEGAL.md`](AVISO-LEGAL.md) (en inglés, [`LEGAL-NOTICE.md`](LEGAL-NOTICE.md)); su resumen está al principio de este documento. La licencia MIT incluye además su propia exclusión de garantías y de responsabilidad; el texto completo está en [`LICENCIA.md`](LICENCIA.md) y en [`LICENSE`](LICENSE).

## Licencia

MIT. El texto está en [`LICENCIA.md`](LICENCIA.md), en castellano, y en [`LICENSE`](LICENSE), el original en inglés. Puedes usar, copiar, cambiar y distribuir todo, también en proyectos de tu empresa, siempre que conserves el aviso de copyright y el de la licencia.
