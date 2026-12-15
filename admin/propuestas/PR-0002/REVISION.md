# Revisión de la propuesta PR-0002

Estado: **pendiente**. Propuesta el 2026-12-07 por Arquitectura (persona simulada), redactado por un agente a partir de la decisión de Roberto Canales Mora del 7 de diciembre de 2026.

**Qué propone.** Cuatro ADR de ámbito empresa y vigentes: Java con Spring Boot, datos en PostgreSQL con el esquema versionado, entrada con la cuenta corporativa y estructura por capas con pruebas en cada una.

**Por qué.** Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. El agente decidió solo: JavaScript sin librerías con un servidor en un único fichero, datos en un fichero SQLite al lado y cuentas con contraseñas propias. Ya la usan varios compañeros y la empresa la adopta. Arquitectura trae su norma y hoy no está escrita en ningún sitio donde un proyecto, o su agente, pueda consultarla. Estos ADR la escriben con frases que se pueden comprobar mirando un proyecto, y con una vía para pedir excepciones.

**De dónde sale.** Etapa 3: la empresa adopta la aplicación. Sesión guardada: `docs/bitacora/fase-9/bitacora.jsonl`.
- docs/bitacora/fase-9/bitacora.jsonl, decisión de las 09:55:34: la llegada de la organización se cuenta como la etapa 3 de la historia de los tickets, sobre la aplicación que construyeron los agentes en las etapas 0 a 2.
- La misma bitácora, decisión de las 09:55:34 sobre la norma: «Java con Spring Boot, datos en PostgreSQL, entrada con la cuenta corporativa y código por capas», con «las versiones más modernas». Punto de partida medido: servidor de 156 líneas en un fichero, SQLite al lado, contraseñas propias.
- La misma bitácora, decisión de las 09:55:34 sobre los ADR: dos clases, de empresa (con candado) y de proyecto. Estos cuatro son los de empresa; los de proyecto, que recogen lo que decidió el agente, van en otra propuesta.
- Versiones vigentes el 7 de diciembre de 2026, comprobadas: Java 27, Spring Boot 4.2.0 (según start.spring.io), PostgreSQL 19.0 y Keycloak 26.8.2 (OpenID Connect), según la bitácora de las 10:00:13 y de las 10:01:25.
- La organización da a cada proyecto una base PostgreSQL y un cliente en el proveedor de identidad; los roles de ejemplo son gastos-todos y gastos-propios, y llegan en el claim roles del token.

## Lo que entraría en el catálogo del equipo

### EQ-ADR-001 · pieza · adr · Lenguaje y marco: Java con Spring Boot

- Versión 1.0. Cubre: CAP-0016, CAP-0102.
- Cuándo aplica: Todo servicio nuevo o reescrito de la empresa. No obliga a reescribir lo que ya funciona fuera de los casos que decida Arquitectura.
- Los servicios de la empresa se escriben en Java con Spring Boot, en la versión publicada más reciente que admita el marco, y se construyen con Maven.
- Ámbito: **empresa** · decisión **vigente**.
- Fichero: `admin/propuestas/PR-0002/equipo/artifacts/adrs/EQ-ADR-001/adr.md` (2082 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-031 «Decisiones de arquitectura» v2.0 (publicado-en-el-libro); P-044 «Dependencias e inventario de componentes» v2.0 (publicado-en-el-libro); P-106 «Enlazar la razón» v2.0 (propuesta); P-122 «Enlazar decisiones y dependencias» v1.0 (publicado-en-el-libro); S-decisiones «decisiones» v2.0 (publicado-en-el-libro).
- Huella de aprobación: `sha256:ddaeffd3a1afd3f250ef57b1c48b7dde86c424382a5cc2bcd270dbd99113a25f`

### EQ-ADR-002 · pieza · adr · Datos: PostgreSQL de la empresa, con el esquema versionado

- Versión 1.0. Cubre: CAP-0120.
- Cuándo aplica: Toda aplicación que guarde datos. Las aplicaciones sin datos propios no tienen nada que cumplir.
- Los datos viven en la base PostgreSQL que da la empresa; el esquema cambia solo con migraciones numeradas guardadas con el código.
- Ámbito: **empresa** · decisión **vigente**.
- Fichero: `admin/propuestas/PR-0002/equipo/artifacts/adrs/EQ-ADR-002/adr.md` (2322 bytes)
- Ninguna pieza del catálogo está enlazada hoy a esas capacidades. Las más cercanas, si las hay, están en la comparación de más abajo.
- Huella de aprobación: `sha256:544e4b006a77ea58d92eaf0dee785593ddaed931a981b121594aac10ae043817`

### EQ-ADR-003 · pieza · adr · Identidad: se entra con la cuenta corporativa

- Versión 1.0. Cubre: CAP-0106.
- Cuándo aplica: Toda aplicación con personas que entran en ella. Los servicios que solo hablan con otros servicios quedan fuera de este ADR.
- La entrada es por OpenID Connect contra el proveedor de identidad de la empresa; ninguna aplicación guarda contraseñas ni da altas de cuentas.
- Ámbito: **empresa** · decisión **vigente**.
- Fichero: `admin/propuestas/PR-0002/equipo/artifacts/adrs/EQ-ADR-003/adr.md` (2316 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-052 «Seguridad por defecto (Pearce; Wu et al.; Deng, Fan y Meng)» v2.0 (publicado-en-el-libro); S-seguridad «seguridad» v1.1 (propuesta).
- Huella de aprobación: `sha256:96ad264484572ae6ee107f443cb971780b6d7016b6b0c62612ead8fa00b332f7`

### EQ-ADR-004 · pieza · adr · Estructura por capas y pruebas en cada una

- Versión 1.0. Cubre: CAP-0019, CAP-0035, CAP-0014.
- Cuándo aplica: Todo servicio de la empresa con reglas de negocio. Los scripts de un solo uso quedan fuera.
- Tres capas con dependencias en un solo sentido (entrada, reglas del negocio y datos), cada una con sus pruebas.
- Ámbito: **empresa** · decisión **vigente**.
- Fichero: `admin/propuestas/PR-0002/equipo/artifacts/adrs/EQ-ADR-004/adr.md` (2054 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-016 «Descripción de la arquitectura» v2.0 (publicado-en-el-libro); P-033 «Frontera de los servicios» v2.0 (publicado-en-el-libro); P-053 «Arquitectura legible por el modelo (Canedo)» v2.0 (publicado-en-el-libro); P-076 «Fronteras entre módulos» v2.0 (publicado-en-el-libro); P-108 «Diseño que respeta los requisitos» v2.0 (publicado-en-el-libro).
- Huella de aprobación: `sha256:99814f2aa44e73a3d7aa860f2b10edba59ac60cbf10a17aa48d47d198a5b5e99`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 106 | 108 ← |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 226 | 224 ← |
| Peticiones | 138 | 138 |
| Skills | 30 | 30 |
| Hooks | 7 | 7 |
| ADR | 0 | 4 ← |
| Propias del equipo | 1 | 5 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

Huecos que deja de haber: CAP-0035 «Base de datos efímera»; CAP-0120 «Migración de datos».
El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/bitacora/fase-9/bitacora.jsonl`, dentro de este repositorio. Lo mínimo es abrir la respuesta del agente de cada ronda (`NNN-respuesta.md`) y el resultado de las comprobaciones.

**Límites que declara la propuesta.** Es una norma de ejemplo: la decidió una persona en una conversación, no un comité. Todavía no se ha aplicado a ninguna aplicación, así que las frases de «Qué obliga» no se han probado en un proyecto real. Las versiones caducan: Java, Spring Boot, PostgreSQL y Keycloak cambian, y los ADR piden revisarlas cada seis meses. No cubre el despliegue ni la protección de datos personales.

**Comparación con lo que ya hay.** El catálogo del equipo no tiene ningún ADR (cifra «adr»: 0). Del libro tratan de decisiones de arquitectura CAP-0016 «Decisiones de arquitectura» (con las peticiones P-031 y P-122 y la skill S-decisiones) y CAP-0014 «Arquitectura descrita» (P-016 y P-053). Enseñan a escribir y enlazar decisiones, pero ninguna dice qué se decidió: no hay en el catálogo una norma de empresa sobre lenguaje, datos, identidad o capas. Estos ADR no sustituyen a esas piezas: son el contenido que ellas ayudan a escribir. Para la identidad, el catálogo no tiene una capacidad propia; se enlaza CAP-0106 «Seguridad por defecto», que solo encaja de lado: la identidad es un hueco del catálogo.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `f8495cf0b429`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

**Esta propuesta lleva un ADR de ámbito empresa o una excepción a uno de empresa.** Solo pueden aprobarla: Roberto Canales Mora (no hay «aprobadoresEmpresa»: vale la lista «aprobadores»).

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.2.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.3.0).

```bash
node admin/propuestas.mjs aprueba PR-0002 --por "Roberto Canales Mora" --revision f8495cf0b429 --version 0.3.0
```

```bash
node admin/propuestas.mjs rechaza PR-0002 --por "Roberto Canales Mora" --motivo "…"
```
