# Revisión de la propuesta PR-0007

Estado: **pendiente**. Propuesta el 2026-12-08 por Agente del administrador (Claude), por encargo del hilo coordinador.

**Qué propone.** EQ-S-proponer-cambio 1.0: la versión del equipo de S-proponer-cambio 2.0 trae dentro la plantilla del delta (docs/plantillas/delta.md), copiada tal cual del libro (apéndice C.4, pág. 454). Si el proyecto no la tiene, la skill la usa y ofrece guardarla; el resto del procedimiento no cambia.

**Por qué.** S-proponer-cambio exige docs/plantillas/delta.md y el catálogo no la entrega. En la etapa 5 el agente de Elena escribió la propuesta y el delta sin esa plantilla y avisó de que faltaba (registro 002); no se inventó una sustituta, que es lo correcto, pero en un proyecto sin la plantilla el paso 3 no se puede seguir tal como está escrito.

**De dónde sale.** Etapa 5: los programadores mejoran el catálogo. Sesión guardada: `docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md`.
- RESUMEN.md de la etapa 5, punto 5: «docs/plantillas/requisito.md y docs/plantillas/delta.md, que exigen S-proponer-cambio y S-incorporar-cambio, no están en el catálogo».
- registro/elena/002-respuesta.md: «Sigue pendiente la plantilla que S-proponer-cambio v2.0 exige».
- La plantilla es la del libro, apéndice C.4 «Las plantillas que comparten las skills», página 454 del Word de producción (SDD-castellano-1.0-produccion.docx), sin cambiar un carácter (sin la primera línea, que en el libro solo dice el nombre del fichero).
- Autorización de Roberto Canales Mora, transmitida por el hilo coordinador el 8 dic 2026 (bitácora docs/bitacora/fase-9), para preparar, aprobar en su nombre, sellar y publicar estas correcciones: «No me esperes, tomas las decisiones más razonables y tira» y «Corrige todo y termina».

## Lo que entraría en el catálogo del equipo

### EQ-S-proponer-cambio · pieza · skill · Proponer un cambio, con la plantilla del delta incluida

- Versión 1.0. Cubre: CAP-0093. Adapta: S-proponer-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Preparar un cambio como propuesta aislada, con su motivo, su alcance y sus deltas, sin tocar la especificación aprobada. Usar al empezar cualquier cambio que modifique el comportamiento y antes de planificar. Trae la plantilla del delta del libro por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0007/equipo/artifacts/skills/EQ-S-proponer-cambio/SKILL.md` (4950 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.0 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.0 (aprobado-por-el-equipo); S-incorporar-cambio «incorporar-cambio» v1.1 (publicado-en-el-libro); S-proponer-cambio «proponer-cambio» v2.0 (publicado-en-el-libro).
- Huella de aprobación: `sha256:4e42efc35a1d8d64105e6391e084de5600f7ae7b2cc4c0ac55093eef0e23910e`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 109 | 109 |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 223 | 223 |
| Peticiones | 139 | 139 |
| Skills | 31 | 32 ← |
| Hooks | 7 | 7 |
| ADR | 9 | 9 |
| Propias del equipo | 12 | 13 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:2a51c38924a3…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** No se ha medido: ningún agente ha usado todavía esta versión. El libro guarda las plantillas en docs/plantillas/ para que varias skills compartan formato; con la plantilla dentro de la skill, si el usuario no la guarda en el proyecto, el formato vive en la skill.

**Comparación con lo que ya hay.** Cubre CAP-0093 como S-proponer-cambio 2.0, a la que adapta; en el equipo vale esta. Ninguna otra pieza del catálogo trae la plantilla del delta.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `1afc0d19a6af`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.8.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.9.0).

```bash
node admin/propuestas.mjs aprueba PR-0007 --por "Roberto Canales Mora" --revision 1afc0d19a6af --version 0.9.0
```

```bash
node admin/propuestas.mjs rechaza PR-0007 --por "Roberto Canales Mora" --motivo "…"
```
