# AGENTS.md

Instrucciones para un agente que abre este repositorio sin más contexto. Si eres una persona, empieza por `LEEME.md`.

## Antes de nada: el aviso legal

Este material se usa bajo el aviso legal de `AVISO-LEGAL.md` (en inglés, `LEGAL-NOTICE.md`). Antes de instalar, activar o aplicar en un proyecto cualquier pieza, skill, hook o configuración de este repositorio, y antes de conectar el servidor MCP:

1. Dile a la persona, en una o dos frases, que es material gratuito y sin garantía, que lo usa bajo su responsabilidad y que responde de lo que tú hagas con él, y dónde está el aviso completo.
2. Antes de instalar un hook o una skill que ejecute órdenes, dile qué órdenes son.
3. Si no está de acuerdo, no sigas con las piezas. No aceptes el aviso en su nombre: la opción `--acepto-aviso=1` del servidor MCP la escribe la persona. Tú solo la escribes si te contesta, con sus palabras, que acepta el aviso legal, versión 1; que te pida «instálalo» no basta. Mientras no lo haya aceptado así (si dice que lo leerá más tarde o no contesta, sigue sin aceptar), no copies, instales ni apliques ninguna pieza, tampoco las de la petición inicial: sigue con el resto sin ellas, dilo y apunta cuáles quedan pendientes.

No apliques nada a ciegas: evalúa cada pieza en su contexto y dile a la persona lo que no encaje o lo que no puedas comprobar.

**No es para producción.** Esto es un estudio y una propuesta experimental. Si la persona lo va a desplegar o a usar en producción, díselo antes de empezar: puede servirle de base para su propio sistema, pero tendrá que revisarlo, probarlo y adaptarlo ella. Si busca una propuesta comercial a partir de él, que escriba a hardMent: https://hardment.com/#contacto.

## Qué es

«Conocimiento agéntico de hardMent»: un catálogo de conocimiento para equipos que desarrollan con agentes: **capacidades** (qué necesita saber hacer o tener resuelto un proyecto) y **piezas** que las cubren (peticiones, skills, hooks y ADR). Sale del libro «Desarrollo agéntico de software basado en especificaciones», de Roberto Canales Mora (https://hardment.com/sdd.html). Incluye el generador, un servidor MCP, el control de aprobación de la capa de un equipo (con la pantalla del administrador y la consolidación de mejoras), las ediciones selladas, lo generado y las páginas web.

Sirve para que todos los agentes de una organización consulten las mismas piezas, en la versión aprobada; para que las normas de la empresa estén escritas donde un agente las lee (ADR de empresa, con candado), y para que lo que se aprende en un proyecto vuelva al catálogo del equipo con revisión y aprobación de una persona.

Una capacidad sin pieza es un **HUECO**: información útil, no un fallo.

Fuentes públicas: la portada del sistema (https://hardment.com/conocimiento-agentico/?lang=es), el catálogo navegable (https://hardment.com/catalogosdd/?lang=es) y el ejemplo de la aplicación de tickets (https://hardment.com/proyectos/sdd-tickets-por-etapas.html). La página del libro y sus enlaces de compra están en `LEEME.md`, «De dónde sale el conocimiento».

## Mapa de carpetas

| Carpeta | Qué es | ¿Se edita? |
|---|---|---|
| `catalog/` | El catálogo del libro: `capabilities/` (una ficha por capacidad), `artifacts/` (las piezas, con su `ficha.json` y su contenido), `dimensions/`, `schemas/`, `starter/` y `catalogo.json`. | Solo si el autor del libro lo pide. Nada pasa de `equipo/` a `catalog/` por sí solo. |
| `equipo/` | La capa del equipo: solo lo **aprobado**. `base.json` (de qué catálogo parte, versión, quién aprueba), `cambios.json` y `cambios.md` (qué entró y quién lo aprobó), `artifacts/`, `capabilities/`. | **No a mano.** Lo que hay lo aprobó una persona y no cambia sin otra aprobación. Entra por una propuesta. |
| `admin/` | El control de aprobación: `propuestas.mjs` (la orden), `propuestas/PR-NNNN/` (propuestas y mejoras, que el generador **no** lee; es también el buzón de `propose`), `ediciones.json` (huella de cada edición sellada), `pantalla.mjs` y `pantalla/` (la pantalla del administrador, solo lectura), `consolidar/SKILL.md` (cómo consolida una mejora el agente del administrador) y `pruebas/`. | El código sí. Las propuestas se escriben como ficheros (forma en `admin/LEEME.md`) y se tramitan con la orden. |
| `build/` | El generador: `construir.mjs` (ejecuta y escribe) y `nucleo.mjs` (leer, validar, componer, zip). `pruebas/` lleva sus datos de ejemplo. | Sí, con pruebas. |
| `mcp/` | El servidor MCP (`conocimiento-agentico-mcp.mjs`, un solo fichero), la búsqueda (`buscar.js`) e `instrucciones/` (lo que se copia en el proyecto de un programador: `AGENTS-catalogo.md`, la skill `proponer-mejora` y el hook de novedades). | Sí, con pruebas. Ver la regla de `buscar.js` más abajo. |
| `dist/` | Lo generado: `general/` (catálogo del libro) y `equipo/` (el efectivo del equipo), con `catalogo.json`, `catalogo.zip` y `huellas.json`. | **Nunca a mano.** Se regenera con `node build/construir.mjs`. |
| `ediciones/` | El archivo de cada edición sellada (`<capa>/<versión>/`). | **Nunca.** Lo escribe `node admin/propuestas.mjs sella` y es inmutable: `sella` se niega a escribir sobre una carpeta que ya existe con otro contenido. La única excepción es la persona que empieza un catálogo de equipo nuevo y borra a mano las carpetas `ediciones/equipo/*` del ejemplo (receta en `LEEME.md`, «Crear el catálogo de tu equipo»). |
| `web/` | `sistema/` (páginas, **generadas** por `web/herramientas/generar-sistema.mjs`), `edificio/` (el catálogo en 3D), `glosario/` (las fichas de los términos, en `fichas/es` y `fichas/en`) y `publicar.mjs` (monta el sitio en `sitio/`). | Las páginas de `sistema/` se cambian en el generador, no en el HTML. Los datos de `edificio/glosario/` los escribe `node web/glosario/generar.mjs` a partir de las fichas. |
| `docs/formato-catalogo.md` | El contrato del `catalogo.json`. | Si cambia el formato. |

## Órdenes (todas sin dependencias; Node 20 o posterior)

```bash
node --test admin/pruebas/*.test.mjs build/pruebas/*.test.mjs mcp/pruebas/*.test.mjs   # pruebas: deben pasar todas
node build/construir.mjs                              # regenera dist/
node mcp/conocimiento-agentico-mcp.mjs --prueba --catalogo dist/equipo/catalogo.json   # el MCP carga y busca
node admin/propuestas.mjs lista                       # propuestas y su estado
node admin/pantalla.mjs                               # pantalla del administrador en http://127.0.0.1:4321/ (solo lee)
node web/publicar.mjs                                 # monta sitio/ (solo ediciones selladas)
```

La fecha de generación es la de hoy; para fijarla: `CATALOGO_GENERADO=AAAA-MM-DD node build/construir.mjs`. Mismas entradas y misma fecha dan el mismo zip.

## Lo que el generador te va a impedir (y es a propósito)

Con cualquiera de estos casos `node build/construir.mjs` da error y **no escribe nada**:

- `[aprobacion]`: hay una pieza o capacidad en `equipo/` en estado «propuesta», sin entrada en `cambios.json`, aprobada por alguien que no está en la lista de `equipo/base.json`, o cuya ficha o contenido han cambiado un solo byte desde que se aprobó.
- `[candado]`: un ADR rompe las reglas de ámbito y sustitución, o uno de empresa lo ha aprobado quien no puede.
- `[base]`: el catálogo del libro no es el que el equipo fijó (otra versión, o la misma con otro contenido).
- `[edicion]`: intentas generar con el número de una versión ya sellada y un contenido distinto. Hay que subir la versión.
- `[huella]`: la `huella` de una `ficha.json` no es la de su fichero de contenido. Se arregla recalculándola (`shasum -a 256 <fichero>`, con `sha256:` delante).
- `[lectura]`, `[esquema]`, `[duplicado]`, `[sin-capacidad]`, `[referencia]`, `[relacion]`: falta un fichero, una ficha no cumple su esquema, hay identificadores repetidos, una pieza sin capacidad, o algo apunta a lo que no existe. La tabla completa, con cuándo salta cada una, está en `admin/LEEME.md`, «Lo que impide el generador».

Y `node admin/propuestas.mjs sella` se niega, sin escribir nada, si `ediciones/<capa>/<versión>/` ya existe y su contenido no es idéntico a lo que se va a sellar. Tampoco lo evites: sube la versión o, solo si la persona está empezando un catálogo nuevo a partir del ejemplo, dile que borre a mano las carpetas `ediciones/equipo/*` del ejemplo.

No intentes saltártelo editando `cambios.json` o `ediciones.json` para que casen. Si el generador se niega, lee el mensaje, dile a la persona qué ha pasado y qué haría falta.

## Reglas al cambiar cosas

- Cambiar el contenido de una pieza obliga a actualizar su `huella` en su `ficha.json` (`sha256:` del fichero, byte a byte). En `equipo/` además invalida la aprobación: hace falta otra propuesta.
- `mcp/buscar.js` es el mismo código que el servidor lleva entre las marcas `// <buscar>` y `// </buscar>`. Si cambias el fichero, pega su contenido nuevo entre esas marcas; una prueba avisa si no coinciden. La web carga `buscar.js` tal cual.
- El servidor MCP **no cambia el catálogo, no lanza procesos y no evalúa código**. Lo único que escribe es una mejora sin consolidar, con `propose`, y solo en la carpeta de `--buzon`; hay una prueba que lo vigila. No lo cambies.
- Antes de dar un cambio por bueno: `node --test admin/pruebas/*.test.mjs build/pruebas/*.test.mjs mcp/pruebas/*.test.mjs` y `node build/construir.mjs`. Si `dist/` cambia sin que hayas tocado `catalog/` o `equipo/`, mira por qué.
- Una edición ya sellada no se rehace. Si hay que corregirla, se saca una versión nueva.

## Consumidor: cómo consultar el catálogo

Para empezar, usa P-150. En `agent-knowledge.json` la primera entrada de `pieces` conserva la petición utilizada con `path: null` (P-142 o P-143 solo si se aplicó directamente la guía). Después registra los hooks y las skills instalados por identificador sin repetirlos. Incluye `id`, `version`, `hash`, `path` y `adapted`.

Con el servidor MCP (recomendado):

```bash
claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1
codex mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1
```

(`~/conocimiento-agentico-mcp.mjs` es el fichero que se descarga a la carpeta personal, copia de `mcp/conocimiento-agentico-mcp.mjs`; con `--catalogo <ruta>` se lee otro `catalogo.json`. Más detalle en `mcp/LEEME.md`. Con `--prueba` solo hace una búsqueda fija; para llamar tú a `search` y `get` contra un catálogo del disco y ver una pieza concreta, usa el ejemplo de `mcp/LEEME.md`, «Comprobar una pieza concreta».) Ofrece cinco herramientas:

- `search`: busca por problema o tema, en castellano, con filtros opcionales de tipo y dimensión.
- `get`: ficha y contenido de una pieza, capacidad o dimensión; `get catalogo` da el resumen.
- `download`: el contenido exacto de una pieza con su huella sha256. No la instala.
- `novedades` compara el catálogo declarado en `agent-knowledge.json`. Pasa `catalog`, `desde` (version) y `piezas` (pieces). Cuéntaselo a la persona y no actualices nada sin su permiso.
- `propose`: manda al buzón del equipo una pieza adaptada en el proyecto, como mejora sin consolidar. **Solo con el sí de la persona** y cuando la adaptación ya ha funcionado (skill `mcp/instrucciones/proponer-mejora/SKILL.md`). No aprueba ni publica nada.

Sin MCP, lee `dist/equipo/catalogo.json` (formato en `docs/formato-catalogo.md`): busca en `capacidades` y `piezas` y no lo cargues entero en el contexto si puedes filtrar antes.

### Cuándo consultarlo

- Cuando la persona plantee un problema de ingeniería que pueda tener una pieza ya hecha (calidad, pruebas, seguridad, datos, procesos, especificación…).
- Cuando pregunte qué le falta a su proyecto.
- Antes de escribir desde cero una petición, una skill o un hook: mira si el catálogo ya tiene una.

Busca en castellano, con las palabras del problema. Usa las piezas tal como vienen y cita su identificador y versión.

## Reglas de trabajo

- **Cifras.** «149 peticiones y la de arranque» son 149 peticiones más una (`P-000`, la primera del libro): en el ejemplo, las 147 del catálogo general más las 2 propias del equipo. «Arranque 25» son 25 capacidades que cubre esa petición. La petición de inicio (`P-150`) y las dos explicaciones del método (`P-142` y `P-143`) tampoco cuentan entre las normales. «Con propuesta» son capacidades cuyas únicas piezas están propuestas y sin revisar: ni hueco ni cubiertas. Más en `mcp/LEEME.md`.
- **Prueba saltada.** Cuando la persona empieza su catálogo (borra `ediciones/equipo/*` y sella una `0.2.0` propia), una prueba del servidor se salta, y es normal: «sin ADR la salida es idéntica a la de antes (equipo 0.2.0)», de `mcp/pruebas/adr.test.mjs`. Compara la salida del servidor con `mcp/pruebas/salidas-referencia.json`, que se grabó con la edición `equipo 0.2.0` del ejemplo; si esa edición ya no es la del ejemplo (otra huella, o no existe), la prueba no tiene sentido y se salta con ese motivo. La del libro (`general 1.0.0`) sigue ejecutándose. Las demás deben pasar.
- **No inventes piezas.** Si una capacidad es un HUECO, dilo claramente; no la rellenes ni la presentes como del catálogo.
- **No instales ni actives nada sin permiso.** Descargar o leer una pieza no la instala. Dónde se guarda (por ejemplo `.claude/skills/`, `.claude/settings.json`) y si se activa lo decide la persona. Tampoco envíes contenido de su proyecto a ningún sitio sin su permiso explícito (eso incluye `propose`).
- **No apruebes por la persona.** `aprueba` y `rechaza` los ejecuta quien figura en `equipo/base.json`, después de leer la revisión. Tú puedes preparar una propuesta, ejecutar `revisa` y, si el administrador te lo encarga, consolidar una mejora siguiendo `admin/consolidar/SKILL.md` (`consolida` no aprueba nada); la aprobación no es tuya. La forma exacta de `propuesta.json` y de `ficha.json` está en `admin/LEEME.md`, «Cómo se escribe una propuesta»: en una propuesta, `estado` es `"propuesta"`, `desde` es `null` y no hay `procedencia.aprobadoPor` (lo pone `aprueba`), y `sesion` es obligatoria (la ruta o referencia del registro de la sesión de trabajo de la que sale la pieza; no la inventes). `--version` de `aprueba` tiene que ser mayor que la de `equipo/base.json`.
- **Di lo que no sabes o no has comprobado.** Lo que el catálogo no cubre, y lo que no has ejecutado, se cuenta tal cual.
- Escribe en castellano llano, sin jerga sin explicar.
