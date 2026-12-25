# Cambios de la capa del equipo

Qué entró en `equipo/`, en qué iteración, de dónde salió y quién lo aprobó. La fuente estructurada es `cambios.json` (de ahí sale el campo `cambios` del catálogo del equipo); este fichero es su lectura para personas y lo escribe la orden `aprueba`.

Parte del catálogo del libro 1.0.31. Versión 0.15.27, con 11 entradas.

## Las tres reglas

1. **Lo que entra en `equipo/` es real.** Sale de una iteración real de trabajo, con su sesión guardada, y lo aprueba una persona. No se rellena con piezas de adorno.
2. **Cada entrada queda apuntada aquí:** qué entró, en qué iteración, de dónde salió y quién lo aprobó.
3. **Nada pasa de `equipo/` a `catalog/` por sí solo.** Si una pieza del equipo merece estar en el general, es una publicación aparte y expresa.

## Cómo entra algo

No se edita esta carpeta a mano. Lo propuesto vive en `admin/propuestas/`, que el generador no lee; cuando una persona de la lista de `base.json` lo aprueba con `node admin/propuestas.mjs aprueba …`, se copia aquí y queda apuntado con la huella exacta de lo que aprobó. Si después cambia un byte, el generador se niega a generar. El detalle está en `admin/LEEME.md`.

## Formato de una entrada (en `cambios.json`)

```json
{ "fecha": "2027-01-10", "iteracion": "Etapa 2", "que": { "es": "…" }, "elementos": ["EQ-P-001"], "aprobadoPor": "…",
  "tipo": "alta", "propuesta": "PR-0001", "sesion": "ruta al registro de la sesión", "huellas": { "EQ-P-001": "sha256:…" } }
```

## Entradas

### 2026-12-07 · Etapa 2: la aplicación pasa a tener varios usuarios · PR-0001

- **Qué:** Primera pieza propia del equipo: una petición con los casos de abuso que hay que probar cuando una aplicación pasa a tener cuentas.
- **Tipo:** alta
- **Elementos:** `EQ-P-001`
- **De dónde sale:** docs/videos/video-2/ejercicio/registro
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-P-001` sha256:89ca61f7066a…

### 2026-12-07 · Etapa 3: la empresa adopta la aplicación · PR-0002

- **Qué:** Cuatro ADR de ámbito empresa y vigentes: Java con Spring Boot, datos en PostgreSQL con el esquema versionado, entrada con la cuenta corporativa y estructura por capas con pruebas en cada una.
- **Tipo:** alta
- **Elementos:** `EQ-ADR-001`, `EQ-ADR-002`, `EQ-ADR-003`, `EQ-ADR-004`
- **De dónde sale:** docs/bitacora/fase-9/bitacora.jsonl
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-ADR-001` sha256:ddaeffd3a1af…, `EQ-ADR-002` sha256:544e4b006a77…, `EQ-ADR-003` sha256:96ad26448457…, `EQ-ADR-004` sha256:99814f2aa44e…

### 2026-12-07 · Etapa 3: la empresa adopta la aplicación · PR-0003

- **Qué:** Una petición del equipo para rehacer una aplicación sin perder lo que hace (EQ-P-002), y cuatro ADR de proyecto, ya sustituidos, con lo que la aplicación de tickets decidió sin que nadie lo pidiera: JavaScript sin librerías, un fichero SQLite, cuentas propias y todo el servidor en un fichero (EQ-ADR-005 a EQ-ADR-008).
- **Tipo:** alta
- **Elementos:** `EQ-ADR-005`, `EQ-ADR-006`, `EQ-ADR-007`, `EQ-ADR-008`, `EQ-P-002`
- **De dónde sale:** https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-ADR-005` sha256:9355dcd519cc…, `EQ-ADR-006` sha256:6e94804a69a6…, `EQ-ADR-007` sha256:52d7de79aa0d…, `EQ-ADR-008` sha256:6085570473bf…, `EQ-P-002` sha256:80561e9b6b19…

### 2026-12-07 · Trabajo en Aplicación de tickets · elena · PR-0004

- **Qué:** La adaptación 1.1-local.1 añade una comprobación temprana de preparación, conserva la evidencia de aprobaciones previas al commit y distingue pruebas superadas, omitidas y bloqueadas. Hace explícitas las reparaciones de la base y diferencia preparación, comprobación e integración.
- **Tipo:** alta
- **Elementos:** `EQ-S-incorporar-cambio`
- **De dónde sale:** changes/csv-mensual/cierre.md; changes/csv-mensual/adaptacion-skill.md; commit 29578544b96f1c08e6943e21ed3e7ed3bb321e3a; integración ea79ee997de888749f78a09964845229922b684d
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-incorporar-cambio` sha256:635c4353a317…

### 2026-12-07 · Etapa 5: los programadores mejoran el catálogo · PR-0005

- **Qué:** Una excepción de proyecto (EQ-ADR-009) a la obligación 3.4 de EQ-ADR-003: hasta el 30 de junio de 2027, la aplicación de tickets guarda quién aprueba los gastos de quién en una relación propia, solo para aprobar o rechazar.
- **Tipo:** alta
- **Elementos:** `EQ-ADR-009`
- **De dónde sale:** docs/videos/video-5/ejercicio/registro/jorge/ (turnos 002 y 003); borrador en el proyecto: changes/aprobacion-gastos/adr-excepcion-identidad.md (ADR-TICKETS-001)
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-ADR-009` sha256:9b166a6f06f8…

### 2026-12-07 · Etapa 5: los programadores mejoran el catálogo · PR-0006

- **Qué:** EQ-ADR-003 pasa a la versión 1.1 con el título «Identidad: acceso con credenciales corporativas». Cambia solo el título y una línea de versión; las obligaciones 3.1 a 3.5 no cambian.
- **Tipo:** cambio
- **Elementos:** `EQ-ADR-003`
- **De dónde sale:** Revisión del vídeo «Gobierno corporativo de activos», 7 dic 2026: la escena del choque nombra la norma por su asunto, «Credenciales corporativas»
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-ADR-003` sha256:2f2baa2de10b…

### 2026-12-08 · Etapa 5: los programadores mejoran el catálogo · PR-0007

- **Qué:** EQ-S-proponer-cambio 1.0: la versión del equipo de S-proponer-cambio 2.0 trae dentro la plantilla del delta (docs/plantillas/delta.md), copiada tal cual del libro (apéndice C.4, pág. 454). Si el proyecto no la tiene, la skill la usa y ofrece guardarla; el resto del procedimiento no cambia.
- **Tipo:** alta
- **Elementos:** `EQ-S-proponer-cambio`
- **De dónde sale:** docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-proponer-cambio` sha256:4e42efc35a1d…

### 2026-12-08 · Etapa 5: los programadores mejoran el catálogo · PR-0008

- **Qué:** EQ-S-incorporar-cambio 1.1: trae dentro la plantilla del requisito (docs/plantillas/requisito.md), copiada tal cual del libro (apéndice C.4, pág. 454), y añade un paso 11: al cerrar, si se ha usado una pieza adaptada que ya ha funcionado en trabajo real, comprueba si el MCP tiene buzón (--buzon) y, si lo tiene, pregunta al usuario si se manda al equipo con propose.
- **Tipo:** cambio
- **Elementos:** `EQ-S-incorporar-cambio`
- **De dónde sale:** docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-incorporar-cambio` sha256:531b689a1f1f…

### 2026-12-19 · Etapa 5: los programadores mejoran el catálogo · PR-0009

- **Qué:** Sustituye EQ-S-proponer-cambio 1.0 por la 1.1 y EQ-S-incorporar-cambio 1.1 por la 1.2: dos versiones reducidas, que son la skill base del catálogo general sin tocar más una «Sección de equipo» corta con la plantilla del delta (proponer) o la del requisito (incorporar), y el aviso de la capa del equipo. Los textos están en docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/skills/reducida/ (proponer.md e incorporar.md) y se copian tal cual como SKILL.md.
- **Tipo:** cambio
- **Elementos:** `EQ-S-incorporar-cambio`, `EQ-S-proponer-cambio`
- **De dónde sale:** docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/ (conclusiones.md, dictamen-codex.md, resumen.md, diseno.md)
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-incorporar-cambio` sha256:ae8e4fa8f151…, `EQ-S-proponer-cambio` sha256:b53f44a41ec4…

### 2026-12-23 · Nombres universales: el catálogo pasa al modelo 3.0 en obras (D-53) · PR-0011

- **Qué:** EQ-S-incorporar-cambio pasa de la 1.2 a la 1.3 y EQ-S-proponer-cambio de la 1.1 a la 1.2. Solo cambian los nombres de rutas y ficheros al modelo 3.0 (proposal.md, docs/templates/requirement.md, docs/templates/delta.md, changes/archive/, agent-knowledge.json, docs/lessons.md), según la tabla de renombrado del piloto. El texto libre no cambia.
- **Tipo:** cambio
- **Elementos:** `EQ-S-incorporar-cambio`, `EQ-S-proponer-cambio`
- **De dónde sale:** docs/propuestas/nombres-universales/publicar-3-en-obras.md (unidad C); renombrado con docs/propuestas/nombres-universales/publicar-3/renombrar-catalogo.mjs
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-incorporar-cambio` sha256:7c2b9530b363…, `EQ-S-proponer-cambio` sha256:16af9e95dc9c…

### 2026-12-25 · Peticiones y skills alineadas con el modelo 3.0 · PR-0012

- **Qué:** EQ-S-incorporar-cambio pasa de la 1.3 a la 1.4 para seguir a la skill general S-incorporar-cambio 1.4: lleva también los casos a cases/, comprueba los cuatro datos de la ratificación, conserva los requisitos retirados como deprecated y exige closing.md con sus resultados antes de archivar. La sección de equipo se conserva entera, con tres precisiones de nombres.
- **Tipo:** cambio
- **Elementos:** `EQ-S-incorporar-cambio`
- **De dónde sale:** docs/propuestas/alinear-peticiones-3.0/informe-peticiones.md
- **Lo aprobó:** Roberto Canales Mora
- **Huella de lo aprobado:** `EQ-S-incorporar-cambio` sha256:65ead31c1503…
