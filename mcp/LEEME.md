# Conocimiento agéntico de hardMent: servidor MCP

Un servidor MCP local para que un agente (Claude Code, Codex…) consulte el mismo catálogo que ve una persona en la web. Es un solo fichero, `conocimiento-agentico-mcp.mjs`, sin dependencias: hace falta Node 20 o posterior (lo mismo que pide el resto del repositorio).

**Lee el catálogo y no lo cambia nunca.** Lo único que puede escribir es una mejora sin consolidar (herramienta `propose`), y solo en la carpeta que se le dé con `--buzon`; sin buzón no escribe nada. Ni aprueba, ni publica, ni borra.

## Seguridad: léelo antes de instalarlo

El servidor se ejecuta en tu ordenador con tus permisos. Instalarlo, como instalar cualquier cosa, es un riesgo que asumes tú. Qué lee, qué escribe, a qué se conecta, qué podría salir mal y cómo reducirlo (revisar el código, comprobar la huella con dos fuentes, fijar versiones, ejecutarlo con un usuario sin privilegios o en un contenedor sin red, revisar lo que se manda con `propose`) está en [`SEGURIDAD.md`](../SEGURIDAD.md) (en inglés, [`SECURITY.md`](../SECURITY.md)).

Lo que hace el propio servidor para no añadir riesgos:

- Por la red solo lee por HTTPS (HTTP solo en la propia máquina, para pruebas) y no lee un catálogo de más de 32 MB.
- Le dice al agente que lo que devuelve es material para leer y no órdenes, y que si un texto del catálogo le pide ejecutar, descargar o mandar algo, se lo enseñe antes al usuario.
- Los títulos, nombres y notas de cambios del catálogo salen en una sola línea, también en la salida del hook de novedades. Del `agent-knowledge.json` del proyecto solo repite lo que tiene forma de id o de versión.
- Solo sugiere nombres de fichero relativos y sencillos: nada con `..`, nada que empiece por `/` y ninguna carpeta oculta como `.claude` o `.git`.
- `propose` no guarda nada si el texto parece llevar un secreto (claves privadas, tokens de GitHub, AWS, Slack, OpenAI o Anthropic, JWT, líneas como `password=…`) y lo dice sin repetirlo. También pone tope al tamaño de cada campo y crea cada fichero nuevo, sin escribir a través de uno que ya exista.
- La orden de un hook se enseña entera (con los saltos de línea escritos como `\n`). Con `--idioma en`, si viene traducida, enseña también la del original en castellano, que es la que hay que revisar.
- Las redirecciones se siguen de una en una (como mucho 5) y cada salto tiene que ser HTTPS. Un fichero local tiene que ser un fichero normal, y se lee con el mismo tope.

## Aviso legal y `--acepto-aviso=1`

> **Qué es: un estudio y una propuesta experimental, no un producto para producción.** Puedes usarlo como base para construir tu propio sistema, revisándolo y adaptándolo tú. Si buscas una propuesta comercial a partir de él, [escríbenos](https://hardment.com/#contacto).

> **Léelo antes de instalarlo.** El servidor y el catálogo son material gratuito, educativo y experimental, sin garantía. Los usas bajo tu responsabilidad y respondes de lo que tu agente haga con ellos: revisa cada pieza antes de usarla, sobre todo los hooks y las skills, que pueden hacer que tu agente ejecute órdenes, y haz copias de seguridad. El texto completo, que es el que vale, está en [`AVISO-LEGAL.md`](../AVISO-LEGAL.md) (en inglés, [`LEGAL-NOTICE.md`](../LEGAL-NOTICE.md)) y en https://hardment.com/conocimiento-agentico/aviso-legal.html.

Desde la versión 0.6.0 el servidor pide una aceptación expresa: la opción `--acepto-aviso=1` al registrarlo. El número es la versión del aviso que aceptas; si el aviso cambia, el servidor te pedirá aceptar la nueva. Esa orden queda escrita en la configuración de tu agente, y así consta que lo aceptaste.

- **Con `--acepto-aviso=1`:** funciona como siempre. `search`, `get` y `download` terminan con una línea que recuerda el aviso, y las instrucciones piden al agente que te lo recuerde antes de instalar o aplicar una pieza.
- **Sin ella, o con otra versión:** el servidor arranca, pero cada herramienta responde con el resumen del aviso y cómo aceptarlo, sin dar nada del catálogo. El agente no puede aceptarlo por ti: solo puede escribir la opción si tú le dices, con tus palabras, que aceptas el aviso legal, versión 1.
- **`--aviso`:** enseña el resumen en la terminal (con `--idioma en`, en inglés) y sale.
- **`--prueba`:** empieza enseñando el resumen y dice si lo has aceptado. Sin aceptarlo, solo comprueba que el catálogo se puede leer.
- **`--novedades`:** sin la opción, solo recuerda que falta aceptarlo. El hook de `instrucciones/hook-novedades.json` no la trae escrita: si quieres novedades al empezar cada sesión, añádela tú a su orden después de leer el aviso.

## Instalación

Descarga `conocimiento-agentico-mcp.mjs` (por ejemplo a tu carpeta personal) y regístralo en tu cliente:

```bash
# Claude Code
claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1

# Codex
codex mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1
```

Para comprobar que funciona antes de registrarlo:

```bash
node ~/conocimiento-agentico-mcp.mjs --prueba
```

Enseña el resumen del aviso legal (y si lo has aceptado), carga el catálogo, enseña nombre, versión y cifras, hace **una búsqueda fija** («contraseñas») y sale con 0. Sirve para saber que el servidor arranca y lee el catálogo; no sirve para comprobar una pieza concreta (ver «Comprobar una pieza concreta», más abajo).

### Cómo leer las cifras de `--prueba`

```
Cifras: 349 capacidades / 135 peticiones y la de arranque / 38 skills / 9 hooks (217 huecos)
```

- **«135 peticiones»** son las peticiones normales del catálogo, sin contar la de arranque. En el catálogo del equipo del ejemplo son las 133 del catálogo general más las 2 propias del equipo. La cifra sube con cada petición que se apruebe.
- **«y la de arranque»** cuenta la primera petición del libro, `P-000` (página 24). Las piezas de inicio y de consulta se cuentan aparte de las peticiones normales. Para empezar o mejorar una aplicación, usa `get` con `arranque` (P-142).
- **El 25 de «arranque 25»** (lo ves al generar con `node build/construir.mjs`; en `catalogo.json` es `cifras.enElArranque`) es otra cosa: el número de **capacidades** que cubre esa petición de arranque. No son peticiones ni frases. Cada una de esas capacidades dice en su campo `arranque` qué frases de `P-000` la cubren (formato en `docs/formato-catalogo.md`).
- Los «217 huecos» son capacidades sin ninguna pieza enlazada.
- Hay una tercera categoría que `--prueba` no imprime pero está en el catálogo (`cifras.conPiezaPropuesta`, 24 en el ejemplo): capacidades **con propuesta**, cuyas únicas piezas están enlazadas por una propuesta nuestra y sin revisar. No cuentan como hueco ni como cubiertas: con pieza + con propuesta + huecos = el total de capacidades. Una capacidad con pieza puede tener además propuestas pendientes: «con propuesta» son solo las que no tienen ninguna pieza aprobada. El servidor las enseña con la marca «[propuesta sin revisar]».
- La marca **«[sin-revisar]»** que sale detrás de «Qué es:» en `get` de una capacidad (campo `queEstado` del catálogo) significa que ese texto «Qué es» todavía no lo ha revisado ninguna persona. Lo normal es que sea de una capacidad sin pieza, pero también puede ser de una con pieza (por ejemplo, si la pieza llegó después).

(Las cifras de arriba son las del catálogo de ejemplo del equipo; las de tu catálogo pueden ser otras.)

## Opciones

| Opción | Qué hace |
| --- | --- |
| `--acepto-aviso=1` | Aceptas la versión 1 del aviso legal (ver «Aviso legal y `--acepto-aviso=1`»). Sin ella, o con otra versión, las herramientas solo devuelven el aviso y cómo aceptarlo. |
| `--aviso` | Enseña el resumen del aviso legal y dónde está el texto completo, y sale. |
| `--catalogo <ruta o URL>` | Lee otro `catalogo.json`. También sirve la variable `CONOCIMIENTO_AGENTICO_CATALOGO`. Por defecto: `https://hardment.com/conocimiento-agentico/equipo/catalogo.json`. |
| `--huella-catalogo <h>` | Solo acepta un `catalogo.json` cuyos bytes tengan esa huella (`sha256:…`): fija una edición. Con `--idioma en`, añade `--huella-traduccion <h>`, o se sigue en castellano. También: `CONOCIMIENTO_AGENTICO_HUELLA`. |
| `--version-minima <v>` | No acepta un catálogo de versión anterior. Durante una sesión tampoco acepta uno anterior al que ya leyó. Con el catálogo por defecto hay ya un mínimo puesto. También: `CONOCIMIENTO_AGENTICO_VERSION_MINIMA`. |
| `--idioma en\|es` | Idioma del contenido que devuelve. También sirve la variable `CONOCIMIENTO_AGENTICO_IDIOMA`. Por defecto `es`. Ver «Idioma». |
| `--buzon <carpeta>` | Dónde deja `propose` las mejoras: la carpeta `admin/propuestas/` de una copia del repositorio de activos del equipo. También sirve la variable `CONOCIMIENTO_AGENTICO_BUZON`. Sin buzón, `propose` no escribe nada y explica cómo configurarlo. |
| `--novedades [fichero]` | Para un hook de inicio de sesión: lee `agent-knowledge.json` de la carpeta actual (o el fichero que se le dé), lo compara con el catálogo publicado y, si hay algo nuevo, escribe un aviso corto. También avisa si los catálogos no coinciden. Si está al día en el mismo catálogo, no escribe nada y sale con 0. |
| `--prueba` | Comprobación de la instalación (ver arriba). |
| `--version` | Muestra la versión. |
| `--help` | Muestra la ayuda. |

Con una copia local: `claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --catalogo ~/catalogo.json`.

El catálogo se carga en la primera llamada y se guarda en memoria. Si no se puede leer, las herramientas responden con un error que explica cómo usar una copia local.

## Idioma

Con `--idioma en` (o `CONOCIMIENTO_AGENTICO_IDIOMA=en`) el servidor carga además `catalogo-en.json`, la traducción inglesa que la web publica junto a cada `catalogo.json` (formato `catalogo-agentico-en/1`). Lo busca en el mismo sitio que el catálogo, cambiando el nombre del fichero (`catalogo.json` pasa a `catalogo-en.json`; vale para una carpeta y para una URL) y lo junta con el catálogo igual que hace la web. Entonces `search`, `get`, `download` y `novedades` devuelven en inglés los nombres y el «qué es» de las capacidades, los títulos, las descripciones, la aplicabilidad, el texto completo de cada pieza, la orden de los hooks, los grupos y los cambios; lo que no tenga traducción sale en castellano. La búsqueda encuentra por palabras inglesas y castellanas.

La huella de una pieza es la de su original en castellano; `get` y `download` lo dicen cuando entregan la traducción, y `propose` sigue partiendo del original. Si `catalogo-en.json` no existe o no se puede leer, el servidor sigue en castellano y lo avisa una vez por stderr. Los textos propios del servidor (descripciones de las herramientas, avisos, cabeceras) siguen en castellano: los lee el agente, no la persona.

```bash
claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --idioma en
```

## Herramientas

`search`, `get`, `download`, `kit` y `novedades` son de solo lectura (`readOnlyHint`). `propose` es la única que escribe, y solo en el buzón. El contenido está en castellano y se busca en castellano (con `--idioma en`, en inglés: ver «Idioma»).

### `search`

Parámetros: `consulta` (obligatorio), `tipo` (`capacidad`, `peticion`, `skill`, `hook`, `adr`), `dimension` (id) y `limite` (por defecto 10, máximo 50).

El límite recorta cada lista (capacidades y piezas) por separado. La cabecera cuenta lo que se muestra, no lo que hay: si ves «10 capacidades», puede haber más. Para ver más, sube `limite` (hasta 50).

```json
{ "consulta": "contraseñas", "limite": 3 }
```

Las decisiones (`adr`) llevan su ámbito y su estado en la línea («ADR de empresa (con candado) · vigente»), y se encuentran con «ADR», «decisión» o «norma». Un ADR de empresa no se salta sin una excepción aprobada; `get` se lo dice al agente.

Devuelve capacidades y piezas por relevancia. Una capacidad sin pieza lleva la marca **HUECO**:

```
## Capacidades
- CAP-0004 · Gestión de contraseñas y secretos · dimensión: Seguridad · **HUECO: el catálogo sabe que esto hace falta y todavía no tiene una pieza para resolverlo.**
```

### `get`

Parámetro: `id`. Acepta una pieza (`P-006`, `S-aclarar` o `aclarar`, `H-01`, o `arranque` para P-142), una capacidad (`CAP-0001` o su alias), una dimensión (su id) o `catalogo`.

P-142 sirve en una carpeta vacía, en un proyecto empezado y en una aplicación que ya existe. Las entradas `arranque-existente`, `P-150` y `P-151` llevan a esa misma petición. Para consultar el detalle de cada paso, pide la guía del método con `guia-del-metodo` (o `arranque-completo`) y la guía para aplicaciones que ya existen con P-143 (o `arranque-existente-completo`). Las dos enlazan las piezas de cada paso.

De una pieza dice también su procedencia (del libro con su página, del equipo, o escrita para el catálogo si el libro todavía no la trae) y, cuando la idea es de otra persona, una línea «Reconocimiento» con su nombre.

```json
{ "id": "aclarar" }
```

En una pieza, ficha (versión, origen, estado, procedencia con página del libro, capacidades que cubre) y contenido completo. En una capacidad, su ficha y sus piezas, o la marca de hueco. En una dimensión, sus capacidades. `catalogo` da el resumen: versión, cifras, dimensiones con su pregunta y sus huecos, procedencia y enlaces de compra.

### `download`

Parámetro: `id` de una pieza.

```json
{ "id": "P-006" }
```

Devuelve dos bloques: la huella sha256 verificada, la versión, el nombre de fichero sugerido y el recordatorio de que esto no instala nada, y después el contenido exacto. Si el contenido no tiene la huella del índice, responde con error.

## Comprobar una pieza concreta

`--prueba` solo hace su búsqueda fija. Para ver qué devuelve el servidor a una búsqueda tuya, o el contenido de una pieza, hay que hablarle el protocolo por la entrada estándar. Cada línea es un mensaje JSON-RPC: primero `initialize`, después `notifications/initialized` (este no tiene respuesta) y después las llamadas `tools/call` que quieras. Cuando acaba la entrada, el servidor responde a todo y sale.

Este ejemplo lee el catálogo del disco, hace una búsqueda y pide una pieza del libro. Se ejecuta tal cual desde la carpeta raíz del repositorio, después de `node build/construir.mjs`:

```bash
node mcp/conocimiento-agentico-mcp.mjs --catalogo dist/equipo/catalogo.json <<'FIN'
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"prueba","version":"0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search","arguments":{"consulta":"contraseñas","limite":3}}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get","arguments":{"id":"P-038"}}}
FIN
```

Salen tres líneas JSON, una por respuesta (`id` 1, 2 y 3). Lo que vería tu agente está en `result.content[0].text`, con los saltos de línea escritos como `\n`. Para leerlo con saltos de línea de verdad, pasa la salida por este filtro (el mismo ejemplo, más legible):

```bash
node mcp/conocimiento-agentico-mcp.mjs --catalogo dist/equipo/catalogo.json <<'FIN' | node -e 'require("readline").createInterface({input:process.stdin}).on("line",l=>{const m=JSON.parse(l);if(m.id>1)console.log(m.result.content.map(c=>c.text).join("\n")+"\n---")})'
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"prueba","version":"0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search","arguments":{"consulta":"contraseñas","limite":3}}}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get","arguments":{"id":"P-038"}}}
FIN
```

Para otra pieza, cambia el `id` de `get`; con `download` (mismo `id`) ves su huella ya comprobada. Para otro catálogo del disco, cambia la ruta de `--catalogo`. Si pides algo que no existe, la respuesta lleva `"isError":true` y explica qué pasa.

## Pruebas

```bash
node --test mcp/pruebas/*.test.mjs
```

Arrancan el servidor como proceso hijo y hablan el protocolo de verdad, con un catálogo pequeño (`mcp/pruebas/catalogo-prueba.json`). Comprueban también que la copia de `buscar.js` incluida en el servidor es idéntica al fichero.

## La búsqueda es la misma que la de la web

`buscar.js` es un script clásico (sin DOM ni APIs de Node) que define `buscarEnCatalogo(catalogo, consulta, { tipo, dimension, limite })`. La web lo carga tal cual y el servidor lleva una copia idéntica entre las marcas `// <buscar>` y `// </buscar>`. Si cambias `buscar.js`, pega su contenido nuevo entre esas marcas; la prueba avisa si no coinciden.

### `kit`

La herramienta `kit` entrega los mismos paquetes que la web. Con `que: "valor"` obtienes el mapa de valor. Con `que: "modelo"`, el paquete que pide P-142: el modelo del proyecto con sus plantillas, su comprobador y sus ejemplos para `docs/model/`, las dos guías y el mapa de valor. Con `que: "visor"`, el extractor que genera el `vista.json` del proyecto. El índice del catálogo (`kit` en `catalogo.json`) lleva de cada uno su versión, tamaño y huella sha256; el servidor baja el zip, lo coteja con esa huella y, si no coincide, no entrega nada.

```json
{ "que": "modelo" }
{ "que": "modelo", "fichero": "<ruta de la lista>" }
```

Sin `fichero` da la versión, la dirección de descarga, la huella del zip y la lista de ficheros con su tamaño y su huella; con `fichero`, el contenido exacto de uno (los de más de 300 KB se piden por trozos con `desde` y `hasta`, en bytes: cada respuesta lleva la huella del fichero entero y el `siguiente` desde, y al unirlos la huella del resultado debe ser esa; también se pueden sacar del zip). No escribe nada: dónde se guarda lo decide la persona. Si la web no es la de siempre (una copia local), `--kit <carpeta o URL>` o `CONOCIMIENTO_AGENTICO_KIT`; la huella sigue siendo la del catálogo. Si fijas una edición con `--catalogo` (la dirección `descargas/<capa>/ediciones/<versión>/catalogo.json` o su carpeta archivada), `kit` sirve los zip de su carpeta `kit/`, que se archivan al sellar la edición y se publican junto a ella; así el modelo y el extractor son los de esa edición aunque la web ya tenga otros.

### `novedades`

Si existe `agent-knowledge.json`, pasa a `novedades` su `catalog`, la `version` en `desde` y sus `pieces` en `piezas`. Los tres parámetros son opcionales. Si omites `catalog` se usa el catálogo conectado.

```json
{ "catalog": "https://hardment.com/conocimiento-agentico/catalogo.json", "desde": "1.0.30", "piezas": [{ "id": "P-142", "version": "1.9" }] }
```

El MCP avisa si el proyecto declara un catálogo distinto del conectado. Si tienes conectado el del equipo y el proyecto usa el general, compara solo con la edición general de base (`base`), sin mezclar versiones, adaptaciones ni novedades del equipo. Si no tiene el catálogo solicitado, avisa sin comparar. Nunca descarga una dirección indicada por el proyecto.

Dice si el proyecto está al día; si no, qué ha entrado en cada versión desde la suya (con quién lo aprobó y, si sale de una mejora de un programador, de cuál), y de cada pieza si tiene versión nueva o si el equipo la ha adaptado (entonces, en ese equipo, vale la adaptación). Termina diciéndole al agente que se lo cuente al usuario y no actualice nada sin su permiso.

### `propose`

Parámetros: `base` (la pieza del catálogo de la que parte), `contenido` (el texto entero de la pieza tal como la dejó el proyecto), `que`, `motivo`, `sesion` (dónde está el registro de la sesión de la que sale) y `proponente`; opcionales `proyecto`, `evidencia` (lista de textos) y `huellaBase`.

Deja en el buzón una carpeta `PR-NNNN/` con `propuesta.json` (`estado: "sin-consolidar"`, `tipo: "mejora"`), `base/` (la pieza tal como está en el catálogo, con su huella) y `derivado/` (la del proyecto). No cambia el catálogo ni publica nada: lo siguiente lo hace el administrador (ver `admin/LEEME.md`, «Mejoras que llegan de los proyectos»). Se niega, sin escribir nada, si no hay buzón, si la base no existe, si el contenido es igual a la base, si pasa de 200 KB, si una nota pasa de 8 KB (o hay más de 50 evidencias), si `huellaBase` no tiene forma de huella o si algún campo parece llevar un secreto. Una variable de entorno (`process.env.CLAVE`) o un marcador en mayúsculas (`TU_CLAVE`) no cuentan como secreto.

## El ciclo de una mejora

1. **El programador** usa una pieza del catálogo en su proyecto, la apunta en `agent-knowledge.json` y, cuando la adapta y la adaptación funciona, su agente se la ofrece mandar (skill `instrucciones/proponer-mejora/SKILL.md`). Con su sí, `propose`.
2. **El administrador** la ve en su pantalla (`node admin/pantalla.mjs`): la base y el derivado lado a lado.
3. **Su agente** la consolida con `admin/consolidar/SKILL.md`: separa lo que vale para todo el equipo de lo propio del proyecto, redacta la versión del equipo y ejecuta `node admin/propuestas.mjs consolida`.
4. **Una persona** la revisa y la aprueba (`revisa` y `aprueba`), y se genera, sella y publica la versión nueva del catálogo del equipo.
5. **Los demás programadores** se enteran al empezar la siguiente sesión: el hook `--novedades` (o la herramienta `novedades`) les dice qué ha cambiado, y su agente compara antes de sustituir nada local.

## Instrucciones para el agente del programador

En `instrucciones/` hay tres ficheros para copiar en el proyecto:

| Fichero | Dónde va | Qué hace |
| --- | --- | --- |
| `AGENTS-catalogo.md` | En Codex se añade a `AGENTS.md`. Con ambas herramientas, `CLAUDE.md` solo contiene `@AGENTS.md`. Con Claude Code solo, se añade a `CLAUDE.md`. | Dice al agente cuándo consultar el catálogo, que llame a `novedades` al empezar, que apunte lo que instala y cuándo proponer. |
| `proponer-mejora/SKILL.md` | `.claude/skills/proponer-mejora/SKILL.md` (Claude Code) o `.agents/skills/proponer-mejora/SKILL.md` (Codex). | Cómo y cuándo mandar una mejora con `propose`. |
| `hook-novedades.json` | Se fusiona con `.claude/settings.json` del proyecto. | Al abrir una sesión de Claude Code ejecuta `--novedades`; si hay algo nuevo, el agente lo ve antes de empezar. No trae la aceptación del aviso: funciona después de que añadas tú `--acepto-aviso=1` a su orden, si lo aceptas. Hasta entonces, en cada sesión solo recuerda que falta aceptarlo. |

En la raíz del proyecto, `agent-knowledge.json` registra el catálogo y las piezas utilizadas. Este ejemplo usa los datos de la edición general 1.0.30. Ajusta el idioma, los contadores, las rutas y las piezas a tu proyecto y toma la versión y las huellas de la edición utilizada.

```json
{
  "language": "es",
  "model-version": "3.0.0-pilot",
  "sequences": {
    "FR": 1,
    "NFR": 0,
    "SEC": 0,
    "INT": 1,
    "ADR": 1,
    "C": {
      "FR-001": 2
    },
    "REV": 1,
    "OBS": 2
  },
  "catalog": "https://hardment.com/conocimiento-agentico/catalogo.json",
  "version": "1.0.30",
  "catalog-hash": "sha256:8e9dd54bfcecf843b5c6712c9c8dfa2686037299f30ebdeac6be20d26ea5a8c9",
  "pieces": [
    {
      "id": "P-142",
      "version": "1.9",
      "hash": "sha256:ae285ebc200413c4eb245e6483ec31bb12a64e61df962f444b63af6d5b6428af",
      "path": null,
      "adapted": false
    },
    {
      "id": "S-aclarar",
      "version": "1.2",
      "hash": "sha256:b636ca4435058f5f8c91fcf11a6cf4731e25984ab1ed7665dd81f4ec38ea00a2",
      "path": ".claude/skills/aclarar/SKILL.md",
      "adapted": false
    }
  ]
}
```

En `pieces` conserva primero la petición utilizada con `path: null`. Si empiezas ahora, es P-142. Si el proyecto empezó con otra petición, deja la que ya esté apuntada. Después registra los hooks y las skills instalados sin duplicados, por identificador en orden de bytes UTF-8. Cada `hash` es la huella de la pieza original. Usa `adapted: true` si la adaptas. Pide los datos que te falten.

El modelo 3.0 usa el catálogo general. Para consultar las novedades propias del equipo, indica en `novedades` su `catalog` (`https://hardment.com/conocimiento-agentico/equipo/catalogo.json`), su versión y sus piezas por separado. Ese registro del equipo no cumple el modelo 3.0.

**English.** Model 3.0 uses the general catalogue. Use the example above with the language, counters and paths of your project and the versions and hashes from your edition. Keep the initial prompt first with `path: null` (P-142 when starting now; leave the one already recorded if the project began with another), followed by installed hooks and skills sorted by ID in UTF-8 byte order without duplicates. Set `adapted` to true only for changed copies. Pass `catalog`, `desde` (version) and `piezas` (pieces) to `novedades`. A team server warns about the mismatch and uses its general base edition. Ask for team updates separately using the team URL and version. A team record is outside model 3.0.
