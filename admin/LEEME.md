# Control de aprobación de la capa del equipo

Aquí está lo que decide qué entra en el catálogo del equipo. Es la forma mínima del procedimiento editorial. El procedimiento completo (firmas, retiradas, comparación de versiones) todavía no está hecho.

La regla es una: **lo que no ha aprobado una persona no se publica, y lo aprobado no cambia sin otra aprobación.** No depende de que alguien se acuerde: el generador se niega a generar.

## Dónde vive cada cosa

| Carpeta o fichero | Qué es | ¿Lo lee el generador? |
|---|---|---|
| `admin/propuestas/PR-NNNN/` | Una propuesta: `propuesta.json` (qué, por qué, de qué sesión sale) y, dentro de `equipo/`, las piezas y capacidades tal como quedarían. | **No.** Mientras esté aquí no puede salir en la web, en las descargas ni en el MCP. |
| `equipo/` | La capa del equipo: solo lo aprobado. | Sí. |
| `equipo/base.json` | De qué catálogo del libro parte el equipo (versión **y huella**), la versión del catálogo del equipo y **quién puede aprobar** (`aprobadores` y, opcional, `aprobadoresEmpresa`). | Sí. |
| `equipo/cambios.json` | Una entrada por incorporación: qué entró, de qué sesión salió, quién lo aprobó y la **huella de lo que aprobó**. Se publica en el campo `cambios` del catálogo. `cambios.md` es su lectura para personas. | Sí. |
| `admin/ediciones.json` | El libro de ediciones selladas: la huella de cada versión ya publicada de los dos catálogos. | Sí. |
| `ediciones/<capa>/<versión>/` | El archivo de cada edición sellada, tal como se publicó (`catalogo.json`, `catalogo.zip`, `huellas.json`). Lo escribe `sella`. Se publica en `descargas/<capa>/ediciones/<versión>/`, una dirección que no cambia. | No: solo lo copia la publicación, que antes comprueba que su huella es la sellada. |

## Lo que impide el generador

Con cualquiera de estos casos, `node build/construir.mjs` da error y **no escribe nada**. El mensaje empieza por la etiqueta entre corchetes:

| Error | Cuándo salta |
|---|---|
| `[aprobacion]` | Hay una pieza o una capacidad en `equipo/` con estado «propuesta», o sin entrada en `cambios.json`, o aprobada por alguien que no está en la lista, o cuya ficha o contenido han cambiado un solo byte desde que se aprobó. |
| `[candado]` | Un ADR rompe las reglas de ámbito y sustitución, o lo de empresa lo ha aprobado quien no puede (ver «ADR: ámbito y candado»). |
| `[base]` | El catálogo del libro que hay delante no es el que el equipo fijó: otra versión, o la misma versión con otro contenido. |
| `[edicion]` | Se intenta generar con el número de una versión ya sellada y un contenido distinto. Hay que subir la versión. |
| `[huella]` | La `huella` que dice una `ficha.json` no es la del fichero de contenido de la pieza (porque se cambió el contenido o la huella está mal copiada). También salta si el contenido de la petición de arranque no es la unión de sus frases. Se arregla recalculando la huella (`shasum -a 256 <fichero>`, con `sha256:` delante). |
| `[lectura]` | Falta un fichero que tiene que estar (`catalogo.json`, `equipo/base.json`, una `ficha.json` o el fichero de contenido que ella nombra), o un JSON no se puede leer. |
| `[esquema]` | Una ficha, `base.json` o una entrada de `cambios.json` no cumple su esquema (`catalog/schemas/`): falta un campo obligatorio, un valor no es del tipo o `sesion` está vacía. También si una pieza de `equipo/` no tiene procedencia «equipo». |
| `[duplicado]` | Dos piezas, o dos capacidades, con el mismo identificador o el mismo alias; o un identificador que no coincide con el nombre de su carpeta o fichero. |
| `[sin-capacidad]` | Una pieza no está enlazada a ninguna capacidad, o apunta a una capacidad que no existe. |
| `[referencia]` | Algo apunta a lo que no existe: una capacidad a una dimensión inexistente, o una entrada de `cambios.json` a un elemento que no está en `equipo/` (o que dice que se retiró y sigue ahí). |
| `[relacion]` | Una pieza se relaciona o adapta una pieza inexistente, se relaciona consigo misma, o la capa del libro intenta «adaptar» (solo lo puede hacer el equipo). |
| `[adaptacion]` | Una adaptación del equipo se hizo sobre una versión de su base que ya no es la vigente: su `adaptaBase` (versión y huella de la base) no coincide con la base de hoy. Hay que revisar la adaptación sobre la base nueva, poner su versión y su huella en `adaptaBase` y aprobarla otra vez. También salta si una pieza lleva `adaptaBase` sin `adapta`. Una adaptación ya aprobada sin `adaptaBase` solo da aviso; una propuesta nueva sin él no se puede consolidar ni revisar. |

Además, `node web/publicar.mjs` solo publica ediciones selladas.

## Cómo se escribe una propuesta

Una propuesta es una carpeta con la misma forma que `equipo/`, más un `propuesta.json`:

```
admin/propuestas/PR-0001/
  propuesta.json
  equipo/artifacts/prompts/EQ-P-001/
    ficha.json
    peticion.md
```

El nombre de la carpeta es `PR-` y cuatro cifras. Dentro de `equipo/`, cada pieza va en `artifacts/<tipo>/<id>/`, donde `<tipo>` es `prompts`, `skills`, `hooks` o `adrs` (ver `equipo/artifacts/LEEME.md`). Una capacidad nueva iría en `capabilities/<id>.json`.

### `propuesta.json`

Ejemplo mínimo completo (es el que usa `revisa` sin quejarse):

```json
{
  "id": "PR-0001",
  "fecha": "2026-12-07",
  "estado": "pendiente",
  "proponente": "Ana Prueba",
  "iteracion": "Primera iteración de prueba",
  "sesion": "ensayo: sin sesión real",
  "que": { "es": "Una petición para pedir una demostración corta antes de cerrar." },
  "motivo": { "es": "En la iteración nadie pudo ver la funcionalidad funcionando hasta el final." },
  "evidencia": ["Ensayo sin registro: el agente entregó sin demostración."],
  "sustituye": false,
  "decision": null
}
```

| Campo | Qué pone |
|---|---|
| `id`, `fecha` | El identificador (igual que la carpeta) y la fecha de la propuesta, `AAAA-MM-DD`. |
| `estado` | `"pendiente"` al crearla. Solo `aprueba` y `rechaza` lo cambian (a `"aprobada"` o `"rechazada"`); con cualquier otro valor se niegan, porque ya se decidió. |
| `proponente` | Quién la propone (una persona o un agente, con su nombre). |
| `iteracion` | La iteración de trabajo de la que sale. Se copia a la ficha de la pieza y a `cambios.json`. |
| `sesion` | De qué sesión sale. **Obligatoria**: ver más abajo. |
| `que`, `motivo` | Qué se propone y por qué. Son textos con forma `{ "es": "…" }`. |
| `evidencia` | Opcional. Lista de textos: qué hay que mirar en la sesión para creerse la propuesta. |
| `comparacion`, `limites` | Opcionales, con forma `{ "es": "…" }`. `revisa` los enseña a quien decide: con qué se parece lo que ya hay, y qué no se ha probado. |
| `sustituye` | `false` si la pieza es nueva. `true` si sustituye entera a una ya aprobada con el mismo identificador. |
| `decision` | `null`. La rellenan `aprueba` y `rechaza` (quién, cuándo, la revisión y la versión). No la escribas tú. |

### La sesión es obligatoria

`sesion` tiene que ser un texto que no esté vacío. Con `null`, vacía o sin ponerla, `revisa` dice que la propuesta no está bien formada y `aprueba` se niega.

Qué se pone: la ruta o referencia del **registro de la sesión de trabajo** de la que sale la pieza: la carpeta con lo que se pidió, lo que contestó el agente y lo que se comprobó, la bitácora o un enlace. Cuando sí hay registro, se pone su ruta dentro del repositorio. Cuando es un ensayo, se pone `ensayo: sin sesión real` (ver más abajo).

Por qué: la regla de este control es que lo que entra en `equipo/` sale de trabajo real, no de una idea que parecía buena. El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta; lo hace quien aprueba, y para eso tiene que poder abrirla. La referencia se copia a `cambios.json` y se publica.

Si solo estás ensayando el procedimiento: no inventes una sesión que parezca real. Escribe un texto que diga que es un ensayo (por ejemplo `ensayo: sin sesión real`) y haz todo en una **copia del proyecto** (una carpeta aparte; con `--raiz <carpeta>` las órdenes trabajan sobre ella). En esa copia puedes llegar hasta sellar, que es parte del procedimiento. Lo que no se hace es publicar ese ensayo ni mezclarlo con el catálogo real del equipo: no copies de vuelta sus `equipo/`, `admin/ediciones.json` ni `ediciones/`.

### `ficha.json` de una petición

Ejemplo mínimo completo de una petición **propuesta**. Su `peticion.md` contiene una sola línea: «Antes de dar por terminada una funcionalidad, prepara una demostración que yo pueda ejecutar en menos de cinco minutos.» (con salto de línea al final); con otro texto, la `huella` es otra.

```json
{
  "id": "EQ-P-001",
  "tipo": "peticion",
  "titulo": { "es": "Demostración corta antes de cerrar" },
  "version": "1.0",
  "huella": "sha256:3c850091da8002edf51f1c8a0f15b9b9eb2a0e4c218c50c9e7d96befe4d4ce47",
  "archivo": "peticion.md",
  "capacidades": ["CAP-0010"],
  "capacidadesPropuestas": [],
  "aplicabilidad": { "es": "Cualquier funcionalidad que una persona tenga que aceptar." },
  "procedencia": { "fuente": "equipo", "iteracion": "Primera iteración de prueba" },
  "estado": "propuesta",
  "desde": null
}
```

Lo que distingue a una ficha **propuesta** de una aprobada:

| Campo | En la propuesta | Después de `aprueba` |
|---|---|---|
| `estado` | `"propuesta"`. Con otro valor, `revisa` la rechaza («en una propuesta el estado tiene que ser «propuesta»»). | `"aprobado-por-el-equipo"` |
| `desde` | `null` (también vale no ponerlo). | La fecha de la aprobación. |
| `procedencia.aprobadoPor` | **No va.** Si está, `revisa` la rechaza. | El nombre de quien aprobó (`--por`). |
| `procedencia.fuente` | `"equipo"` (obligatorio en una propuesta). | `"equipo"` |

Esos tres campos los escribe `aprueba`; si los pones tú a mano, la propuesta no vale. El resto de la ficha no cambia al aprobar.

Más reglas de la ficha:

- `id`: `EQ-P-NNN` en una petición (el esquema de cada tipo está en `catalog/schemas/<tipo>.json`; el de un ADR pide además `ambito` y `decision`).
- `capacidades` y `capacidadesPropuestas`: toda pieza enlaza al menos una capacidad que exista en el catálogo.
- `archivo`: el fichero con el contenido (`peticion.md`), que está al lado de la ficha.
- `huella`: `sha256:` y la huella del fichero de contenido, byte a byte. En una terminal: `shasum -a 256 peticion.md` (anteponle `sha256:`). Si no coincide, el generador da error. Si cambias el contenido, cámbiala.

### Cómo se calculan las huellas

Hay tres, y no hace falta calcular a mano ninguna salvo la primera:

1. **`huella` de la ficha**: la del fichero de contenido (arriba). La escribes tú.
2. **Huella de aprobación** de cada pieza: sha256 del texto de su `ficha.json` en JSON canónico (claves ordenadas alfabéticamente en todos los niveles, sin espacios) **sin** `estado`, `desde` ni `procedencia.aprobadoPor`, seguido de un salto de línea y del sha256 del contenido. Es la que se apunta en `cambios.json`. Por eso la propuesta y lo que se incorpora tienen la misma huella.
3. **Revisión**: sha256 del JSON canónico de las huellas de aprobación de todas las piezas más `que`, `iteracion` y `sesion` de la propuesta. Se usan sus doce primeros caracteres. La dan `lista` y `revisa`; no se calcula a mano.

## El recorrido de una propuesta

Todas las órdenes aceptan `--raiz <carpeta>` para trabajar sobre otra copia del proyecto (sirve para ensayar sin tocar este).

```bash
node admin/propuestas.mjs lista
```

```bash
node admin/propuestas.mjs revisa PR-0001
```

`revisa` no toca nada: monta en una carpeta temporal el proyecto tal como quedaría, lo pasa por el generador y escribe `admin/propuestas/PR-0001/REVISION.md` con lo que entraría, qué huecos cierra, qué piezas del catálogo cubren ya lo mismo, las cifras de antes y después, si el catálogo del libro cambia (no debe) y la **revisión**: doce caracteres que identifican exactamente lo que se ha leído.

```bash
node admin/propuestas.mjs aprueba PR-0001 --por "Roberto Canales Mora" --revision <los doce caracteres> --version 0.2.0
```

Quien aprueba tiene que estar en `equipo/base.json`, citar la revisión que ha leído y dar una versión nueva.

`--version` tiene que tener forma `X.Y.Z` y ser **mayor** que la `equipo.version` de `equipo/base.json` (la orden se niega, sin tocar nada, si es igual o menor). `revisa` propone la siguiente «menor»: si el catálogo está en `0.1.0`, la primera aprobación da `0.2.0`. La `0.1.0` es el catálogo del equipo sin nada propio (el mismo contenido que el del libro) y no hace falta sellarla; si quieres publicarla vacía, `sella` la sella antes de aprobar nada. Una versión que ya está sellada con otro contenido la rechaza el generador (`[edicion]`). Si la propuesta cambió después de leerla, la revisión ya no coincide y hay que volver a leer. La aprobación es todo o nada: si algo falla a mitad, `equipo/` queda como estaba.

```bash
node admin/propuestas.mjs rechaza PR-0001 --por "Roberto Canales Mora" --motivo "…"
```

Una propuesta rechazada se queda en `admin/propuestas/` con su motivo. No se borra: también es conocimiento.

Después de aprobar: generar, comprobar, sellar y publicar. `sella` se niega si `dist/` no contiene la edición que se va a sellar, y la archiva en `ediciones/<capa>/<versión>/`: así la versión anterior sigue disponible para quien la fijó (o para un vídeo que la enseña).

**Lo archivado no se pisa nunca.** Si la carpeta `ediciones/<capa>/<versión>/` ya existe y su contenido no es idéntico a lo que se va a sellar, `sella` se niega, dice qué fichero difiere y no escribe nada (ni el archivo ni `admin/ediciones.json`). Hay dos salidas: subir la versión (la que das a `aprueba` con `--version`) y volver a generar; o, si estás empezando un catálogo nuevo a partir del ejemplo, borrar a mano las carpetas `ediciones/equipo/*` del ejemplo. Si la carpeta existe y es idéntica, no es error: se apunta la edición y ya. `sella` acepta además `--fecha AAAA-MM-DD` y `--nota "…"`.

```bash
node build/construir.mjs
```

```bash
node admin/propuestas.mjs sella
```

## Mejoras que llegan de los proyectos

Una **mejora** es una pieza del catálogo que un programador ha adaptado en su proyecto y quiere devolver al equipo. Llega por el MCP (herramienta `propose`, ver `mcp/LEEME.md`) y no es todavía una pieza: es lo que el proyecto hizo con una pieza. Por eso tiene un paso más que una propuesta normal.

| Estado | Qué hay en la carpeta | Quién la mueve |
|---|---|---|
| `sin-consolidar` | `propuesta.json` (`tipo: "mejora"`, `base`, `derivado`, qué, por qué, sesión, proponente), `base/` (la pieza tal como estaba en el catálogo) y `derivado/` (como la dejó el proyecto). Los dos ficheros llevan su huella en `propuesta.json`: si cambian, la mejora deja de valer. | El MCP del programador la crea. |
| `consolidada-en` | Lo mismo; se juntó con otra mejora de la misma pieza (`consolidadaEn`). | `consolida … --junta`. |
| `pendiente` | Además, `CONSOLIDACION.md` y la pieza del equipo en `equipo/` (con `adapta` igual a la base, o una versión nueva de la adaptación que ya había). Desde aquí es una propuesta normal. | El agente del administrador, con `admin/consolidar/SKILL.md`, y la orden `consolida`. |
| `aprobada` / `rechazada` | Además, la decisión. La entrada de `cambios.json` dice de qué mejoras sale (`deriva`) y en qué versión entró (`version`). | Una persona, con `aprueba` o `rechaza`. |

```bash
node admin/propuestas.mjs consolida PR-0004 --por "Agente del administrador" --junta PR-0005
```

`consolida` no aprueba nada. Comprueba que la base y el derivado siguen teniendo su huella, que hay `CONSOLIDACION.md`, que la pieza nueva está bien formada y adapta la base, y que el catálogo se generaría con ella; entonces la deja `pendiente` y da su revisión. `revisa` y `aprueba` se niegan con una mejora sin consolidar, y `rechaza` sí la acepta (también es conocimiento: el motivo queda).

Una **excepción** a un ADR de empresa que sale de un proyecto no es una mejora: no adapta una pieza, añade una decisión de proyecto. Va como propuesta normal (un ADR de proyecto con `excepcionDe` y `excepcion`) y la aprueba quien puede aprobar lo de empresa.

## ADR: ámbito y candado

Hay tres niveles. **El libro** no trae ADR: da principios y piezas, porque las decisiones son de cada empresa. **La empresa** decide con ADR de ámbito empresa, que tienen candado. **El proyecto** decide con ADR de ámbito proyecto: puede sustituirlos, y solo puede apartarse de uno de empresa con una excepción declarada, con motivo y caducidad.

Los ADR del equipo son de dos clases, y la ficha de cada uno lo dice con dos campos obligatorios que el generador copia a `catalogo.json`:

- `ambito`: `"empresa"` (vale para todos los proyectos) o `"proyecto"`.
- `decision`: `estado` (`"vigente"` o `"sustituida"`), `sustituidaPor` (id de otro ADR, o `null`), `excepcionDe` (id de un ADR de empresa, o `null`) y `excepcion` (`null`, o `{ "motivo": {"es": "…"}, "caduca": "AAAA-MM-DD" }`; obligatoria si `excepcionDe` no es `null`).

El candado son estas reglas; si alguna falla, el generador da `[candado]` y no escribe nada. `revisa` y `aprueba` las pasan igual, porque ensayan con el generador.

| Regla | Detalle |
|---|---|
| Los destinos existen | `sustituidaPor` y `excepcionDe` apuntan a un ADR que está en el catálogo que se genera. |
| Empresa solo se sustituye por empresa | Un ADR de ámbito empresa solo puede quedar sustituido por otro de empresa. Uno de proyecto puede quedar sustituido por uno de empresa. |
| Las excepciones | `excepcionDe` solo apunta a un ADR de empresa y solo lo declara un ADR de proyecto; lleva su `excepcion` con motivo y fecha de caducidad válida, y sin `excepcionDe` no hay `excepcion`. |
| Estado y sustitución | Un ADR «vigente» no declara `sustituidaPor`; uno «sustituida» sí. Dos ADR no se sustituyen en círculo ni uno a sí mismo. |
| Quién aprueba lo de empresa | La entrada de `equipo/cambios.json` de un ADR de ámbito empresa, y la de cualquier ADR con `excepcionDe`, tiene que ser de alguien de `equipo.aprobadoresEmpresa` en `equipo/base.json`. Si esa lista no existe, vale `aprobadores`. |

Una propuesta de ADR va por el mismo camino que una petición. La hoja `REVISION.md` dice, de cada ADR, su ámbito, el estado de su decisión, por cuál está sustituido y de cuál es excepción, y si la propuesta lleva algo de empresa dice quién puede aprobarla; `aprueba` se niega, sin tocar nada, si `--por` no está en esa lista. Los campos entran en la huella de aprobación: cambiar el ámbito o la decisión de un ADR aprobado necesita otra aprobación.

El candado mira solo lo que se genera. No sabe si una excepción ya ha caducado (el generador no depende de la fecha de hoy: dos ejecuciones dan lo mismo), ni impide que un ADR de proyecto contradiga a uno de empresa sin declararse excepción; eso lo mira quien aprueba.

## Qué cubre la huella de aprobación

La ficha entera y el contenido de la pieza, menos los tres campos que escribe la propia aprobación (`estado`, `desde` y `procedencia.aprobadoPor`). Por eso lo que se propone y lo que se incorpora tienen la misma huella, y cambiar cualquier otra cosa (el texto, el título, qué capacidades dice cubrir) la invalida. La revisión que cita quien aprueba cubre además la nota del cambio (qué, iteración y sesión), porque esa nota se publica.

## Las reglas que esto hace cumplir

1. Lo que entra en `equipo/` es real: sale de una iteración real, con su sesión guardada, y lo aprueba una persona. `propuesta.json` lleva `iteracion`, `sesion` y `evidencia`; el generador no puede comprobar que la sesión existe, eso lo mira quien aprueba.
2. Cada entrada queda apuntada, con quién la aprobó y qué aprobó exactamente.
3. Nada pasa de `equipo/` a `catalog/` por sí solo.

## Lo que todavía no hace

- **No identifica a la persona.** «Quién aprueba» es un nombre de una lista; quien pueda escribir en el repositorio puede escribirlo. La identidad la da el control de versiones (quién hace el commit). Una firma de verdad todavía no está hecha.
- **No retira piezas con una orden.** El generador ya entiende una entrada de tipo `retirada`, pero no hay orden para hacerla.
- **No gestiona cambios de una pieza ya aprobada** más que como otra propuesta que la sustituye entera (`"sustituye": true`). La pantalla enseña la diferencia de una mejora con su base; la de una versión nueva con la anterior del equipo, todavía no.
- **El buzón es una carpeta.** Quien propone tiene que poder escribir en una copia del repositorio de activos (o en una carpeta compartida). Una propuesta como rama o pull request de un repositorio remoto no está hecha.

## Pruebas

Hace falta Node 20 o posterior.

```bash
node --test admin/pruebas/*.test.mjs build/pruebas/*.test.mjs mcp/pruebas/*.test.mjs
```

`admin/pruebas/propuestas.test.mjs` recorre todo de punta a punta sobre una copia del catálogo de ejemplo.

## La pantalla del administrador

Para ver una mejora sin leer ficheros: `node admin/pantalla.mjs [--raiz <carpeta>] [--puerto 4321]` y abrir `http://127.0.0.1:4321/`. Solo escucha en 127.0.0.1, **solo lee** (no aprueba ni escribe nada) y no necesita instalar nada.

- **El buzón**, a la izquierda: las propuestas agrupadas en «sin consolidar», «para revisar» y «decididas». Si hay varias mejoras de la misma pieza sin consolidar, salen juntas («2 mejoras de S-incorporar-cambio») y se pueden ver a la vez.
- **Una mejora**: qué cambia, por qué, la sesión de la que sale, la evidencia y las huellas; debajo, la **base**, el **derivado** y, cuando el agente la ha consolidado, la **consolidada**, columna a columna con las líneas (y palabras) añadidas y quitadas marcadas, y la nota `CONSOLIDACION.md`.
- **La orden que toca ahora**, lista para copiar: encargar la consolidación al agente, `revisa`, o `aprueba … --revision … --version …` cuando ya hay revisión. La revisión y la versión se leen de `lista` y de `equipo/base.json`, no se calculan en la pantalla. Quien aprueba lo hace en la terminal.
- **Una propuesta normal** (no mejora): qué trae, su estado, `REVISION.md` y quién la aprobó, sin comparación.

Prueba: `admin/pruebas/pantalla.test.mjs`.

## Firma de lo publicado (pospuesta)

Las huellas detectan un fichero dañado, pero no uno cambiado a propósito por quien controle la web: la huella viaja con el texto. La solución es firmar lo publicado (catálogos, traducciones y el servidor MCP) con una clave que no esté en ningún servidor. Se llegó a preparar y se ha dejado para más adelante, para no complicar el sistema mientras tanto. Hasta entonces, quien use el servidor puede fijar la edición que ha revisado (`--huella-catalogo`, `--version-minima`; ver `SEGURIDAD.md`).
