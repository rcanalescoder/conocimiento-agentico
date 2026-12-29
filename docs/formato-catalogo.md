# Formato del índice: `catalogo.json`

Es el contrato entre el generador (`build/`), las páginas (`web/`), las descargas y el MCP (`mcp/`). Lo produce el generador; nadie lo edita. Hay dos: `dist/general/catalogo.json` (el catálogo del libro) y `dist/equipo/catalogo.json` (el catálogo efectivo del equipo: general más local).

Reglas generales:

- Los nombres de campo van en castellano y completos, porque este fichero también lo leen personas y agentes.
- Los textos que tienen o tendrán traducción son objetos `{ "es": "…", "en": "…" }`. Si falta `en`, quien lo lea usa `es`.
- Las huellas se escriben `sha256:<hex>` dentro del índice. En `huellas.json` van sin prefijo (ver el final).
- El orden de las listas es estable: dimensiones en el orden de `dimensions/`, capacidades por identificador, piezas por tipo y después por identificador.

## Raíz

```jsonc
{
  "formato": "catalogo-agentico/1",
  "id": "general",                      // "general" o "equipo"
  "nombre": { "es": "Catálogo del libro", "en": "Book catalogue" },
  "version": "1.0.0",
  "fecha": "2026-11-20",                // fecha de la edición del catálogo, no de la generación
  "generado": "2026-12-06",
  "huella": "sha256:…",                 // del documento entero en forma canónica, sin "huella" ni "generado"
  "base": null,                         // en "equipo": { "id": "general", "version": "1.0.0", "huella": "sha256:…" }
  "procedencia": {
    "libro": {
      "titulo": { "es": "Desarrollo agéntico de software basado en especificaciones" },
      "autor": "Roberto Canales Mora",
      "ediciones": [],                  // nombres públicos de edición, si los hay; los nombres de los manuscritos no se publican
      "pagina": { "es": "https://hardment.com/sdd.html", "en": "https://hardment.com/en/sdd.html" }
    },
    "compra": [
      { "id": "leanpub", "formato": { "es": "PDF", "en": "PDF" }, "url": "https://leanpub.com/desarrollo-agentico-de-software-basado-en-especificaciones" },
      { "id": "amazon-papel", "formato": { "es": "Tapa blanda", "en": "Paperback" }, "url": "https://www.amazon.es/dp/B0HSTFV5LC" },
      { "id": "amazon-kindle", "formato": { "es": "Kindle", "en": "Kindle" }, "url": "https://www.amazon.es/dp/B0HP67JBVX" }
    ]
  },
  "cifras": {
    "dimensiones": 14,
    "capacidades": 348,
    "conPieza": 105,                    // capacidades con alguna pieza enlazada por el libro o por el equipo
    "conPiezaPropuesta": 19,            // capacidades cuyo único enlace es una propuesta nuestra, sin revisar
    "sinPieza": 224,                    // huecos. conPieza + conPiezaPropuesta + sinPieza = capacidades
    "peticiones": 138,                  // sin contar la de arranque (P-000)
    "skills": 34,
    "hooks": 8,
    "adr": 0,
    "enElArranque": 25,                 // capacidades que cubre la petición de arranque
    "propias": 0                        // piezas y capacidades con origen "equipo"
  },
  "plantaBaja": { … },                  // «Tu aplicación»: id, color, nombre, lema, pregunta, piezas[]
  "marcos": { "swebok": [ { "codigo": "REQ", "es": "…", "en": "…" } ], "iso25010": [ … ] },
  "dimensiones": [ … ],
  "capacidades": [ … ],
  "piezas": [ … ],
  "metodo": { "version": "1.0.0", "esquema": { "fichero": "metodo/esquema.json", "huella": "sha256:…", "contenido": "…" }, "plantillas": [{ "id": "adr", "seCopiaA": "docs/plantillas/adr.md", "es": { "fichero": "metodo/plantillas/es/adr.md", "huella": "sha256:…", "contenido": "…" }, "en": { … } }] },  // el esquema del método y sus siete plantillas literales (catalog/metodo/); también van en el zip
                                         // "metodo" lleva además "mapa": { "version", "es": { "fichero": "metodo/value-map/es.json", "huella", "contenido" }, "en": { … } }, el mapa de valor
  "arranque": { "pieza": "P-000", "pagina": 24, "frases": ["…"] },
  "cambios": [ … ]                      // solo en "equipo"; lista vacía si no hay nada propio
}
```

`huella` de la raíz: sha256 de `JSON.stringify` del documento con las claves ordenadas alfabéticamente en todos los niveles, sin los campos `huella` y `generado` de la raíz.

## Dimensión

```jsonc
{
  "id": "que-se-pide",
  "grupo": "proyecto",                  // "proyecto" u "oficio"
  "color": "#2f6fd6",
  "nombre": { "es": "Qué se pide", "en": "What is asked for" },
  "pregunta": { "es": "…", "en": "…" },
  "lema": { "es": "…", "en": "…" },
  "capacidades": ["CAP-0001", "…"]      // en el orden en que se muestran
}
```

## Capacidad

```jsonc
{
  "id": "CAP-0001",
  "alias": ["historias-pequenas"],      // identificadores antiguos; las direcciones ya compartidas siguen funcionando
  "dimension": "que-se-pide",
  "nombre": { "es": "Historias pequeñas" },
  "tipo": "concepto",                   // el de datos.js
  "que": null,                          // { "es": "…" } solo en capacidades sin pieza del libro
  "queEstado": null,                    // "sin-revisar" cuando hay texto
  "paginas": [51, 52],
  "arranque": [],                       // números de frase (desde 1) de la petición de arranque que la cubren
  "piezas": ["P-006"],                  // enlaces del libro o aprobados por el equipo
  "piezasPropuestas": [],               // enlaces que proponemos nosotros y nadie ha revisado
  "marcos": { "swebok": ["REQ"], "iso25010": ["FUN"], "agentico": 0 },
  "origen": "libro",                    // "libro" o "equipo"
  "estado": "publicado-en-el-libro"     // o "propuesta", o "aprobado-por-el-equipo"
}
```

Una capacidad es un **hueco** cuando `piezas` y `piezasPropuestas` están vacías.

## Pieza

```jsonc
{
  "id": "P-006",                        // P-000 es la petición de arranque; S-<nombre> las skills; H-01 los hooks; ADR-001
  "alias": [],                          // en las skills, el nombre sin prefijo: ["aclarar"]
  "tipo": "peticion",                   // "peticion", "skill", "hook" o "adr"
  "papel": null,                        // "arranque" en P-000
  "titulo": { "es": "…" },
  "descripcion": null,                  // { "es": "…" } en skills (su description) y hooks (qué hace)
  "grupo": "Peticiones para …",         // solo peticiones: el grupo del catálogo del libro
  "version": "1.0",
  "huella": "sha256:…",                 // del contenido, byte a byte
  "contenido": "…",                     // el texto nativo: la petición, el SKILL.md entero, la configuración del hook (con la huella de su programa)
  "fichero": "artifacts/prompts/P-006/peticion.md",   // ruta dentro de catalogo.zip
  "versionAnterior": null,              // { "version": "1.0", "huella": "sha256:…" } si cambió desde la edición base
  "hook": null,                         // en hooks: { "evento", "matcher", "orden", "siFalla": "block" o "allow" (obligatorio: si el programa falla, se bloquea o la acción sigue),
                                        //   "programa": { "fichero": "inicio.mjs", "huella": "sha256:…" } }. Es lo mismo que dice configuracion.json
  "programa": {                         // solo en los hooks que traen el programa que ejecutan; va en la misma carpeta del zip
    "fichero": "artifacts/hooks/H-01/inicio.mjs", "huella": "sha256:…", "contenido": "…"
  },
  "incompleto": false,                  // true en los hooks de los que solo tenemos la configuración, sin su código
  "capacidades": ["CAP-0001"],          // obligatorio al menos una entre esta lista y la siguiente
  "capacidadesPropuestas": [],
  "aplicabilidad": { "es": "Sin restricciones conocidas", "en": "No known restrictions" },
  "relaciones": [ { "tipo": "amplia", "pieza": "P-025" } ],
  "relacionesInversas": [ { "tipo": "ampliada-por", "pieza": "P-031" } ],   // las saca el generador
  "procedencia": { "fuente": "libro", "pagina": "361" },                    // en piezas del equipo: { "fuente": "equipo", "iteracion": "…", "aprobadoPor": "…" }
                                        // "fuente": "catalogo" en las piezas escritas para el catálogo que el libro todavía no trae
  "reconocimiento": [ { "tipo": "inspirada-en", "quien": "…", "enlace": "https://…", "fecha": "2026-12-11", "que": { "es": "…", "en": "…" } } ],
                                        // opcional: a quién se le debe la idea. "tipo": "inspirada-en", "sugerida-por" o "aportada-por".
                                        // Solo está en las piezas que lo llevan. El texto de la pieza es siempre del catálogo.
  "origen": "libro",                    // "libro" o "equipo"
  "estado": "publicado-en-el-libro",    // o "propuesta", o "aprobado-por-el-equipo"
  "adapta": null,                       // en el equipo: identificador de la pieza del libro que adapta
  "adaptaBase": { "version": "2.1", "huella": "sha256:…" },
                                        // solo en las adaptaciones que lo declaran: versión y huella de la base sobre
                                        // la que se hizo. Si la base cambia de contenido, la construcción falla («[adaptacion]»)
                                        // hasta que se revise la adaptación y se vuelva a aprobar
  "desde": null                         // en el equipo: fecha en la que entró
}
```

## Cambio (solo en el catálogo del equipo)

```jsonc
{ "fecha": "2027-01-10", "iteracion": "Etapa 2", "que": { "es": "…" }, "elementos": ["EQ-P-001"], "aprobadoPor": "…" }
```

## Ficheros que acompañan al índice

En cada carpeta de `dist/`:

- `catalogo.json`: este índice.
- `catalogo.zip`: las piezas en su formato nativo, con las rutas del campo `fichero`, más `catalogo.json` y un `LEEME.md` con la procedencia. Se genera de forma determinista: mismas entradas, mismo zip, misma huella.
- `huellas.json`: `{ "catalogo.json": { "sha256": "…", "bytes": 0 }, "catalogo.zip": { "sha256": "…", "bytes": 0 }, "version": "1.0.0", "fecha": "2026-11-20" }`. Es lo que enseña la página de descargas. Aquí las huellas van **sin** el prefijo `sha256:`, para compararlas tal cual con lo que imprime `shasum -a 256`.

## El mapa de valor y el arranque breve (desde la edición 1.0.30)

`catalog/metodo/value-map/{es,en}.json` (formato `value-map/1`) dice qué gana una aplicación con el catálogo. Los dos idiomas llevan los mismos valores, plantas y piezas, y el generador falla si difieren.

- `floors`: las ocho plantas en las que se agrupan los valores, con `id` y `name`.
- `values`: los 118 valores que se pueden mirar en la carpeta de una aplicación. Cada uno trae `id`, `floor`, `value` (qué gana la persona), `done` (cuándo se da por hecho), `pieces` y, si procede, `question` (lo que solo puede decidir la persona), `needs` y `parts` (los diez riesgos de OWASP).
- `rest`: los otros 118, que dependen de un momento o de la conversación, con `moment`, `when` y `do`. `moments` les pone nombre.

El estado de cada proyecto no va en ese fichero, sino en `docs/value-map.json` del propio proyecto, y lo comprueba el hook H-10.

Hay tres papeles de arranque. `arranque` (P-000) es el texto impreso en el libro, que no cambia. `inicial` (P-142) es la única petición con la que se empieza, en una carpeta vacía, en un proyecto empezado o en una aplicación que ya existe. `inicial-existente` (P-143) es la guía para aplicaciones que ya existen y se usa como consulta. P-150 y P-151 están retiradas y son alias de P-142.

La ficha de P-142 lleva además el campo `guia`, con el título de la guía del método y, por idioma, su `fichero` y su `huella`. Ese texto viaja en el índice (`piezas[].guia`) y en los paquetes, y el MCP lo entrega con `get guia-del-metodo` (también `arranque-completo`). `get arranque`, `arranque-existente`, `P-150` y `P-151` dan P-142, y `arranque-existente-completo` da P-143. El paquete del modelo (`kit.modelo`) incluye las dos guías en `guides/` y el mapa de valor en `value-map/`.

`kit.valor` es la descarga `valor/descargas/mapa-valor.zip`: el mapa, el procedimiento y el programa de comprobación en los dos idiomas. La construye `node build/paquete-valor.mjs`, que hay que repetir si cambia cualquiera de los tres.
