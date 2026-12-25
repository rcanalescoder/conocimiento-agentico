# Revisión de la propuesta PR-0011

Estado: **pendiente**. Propuesta el 2026-12-23 por Agente de la unidad C (Claude Sonnet), por encargo del hilo coordinador.

**Qué propone.** EQ-S-incorporar-cambio pasa de la 1.2 a la 1.3 y EQ-S-proponer-cambio de la 1.1 a la 1.2. Solo cambian los nombres de rutas y ficheros al modelo 3.0 (proposal.md, docs/templates/requirement.md, docs/templates/delta.md, changes/archive/, agent-knowledge.json, docs/lessons.md), según la tabla de renombrado del piloto. El texto libre no cambia.

**Por qué.** Roberto decidió el 23/12/2026 que la web ofrezca una sola versión del modelo, el 3.0 en obras (D-53). Las piezas del catálogo general ya usan los nombres 3.0; estas dos adaptaciones del equipo seguían con los del 2.10 y mandaban al agente a rutas que un proyecto 3.0 no tiene.

**De dónde sale.** Nombres universales: el catálogo pasa al modelo 3.0 en obras (D-53). Sesión guardada: `docs/propuestas/nombres-universales/publicar-3-en-obras.md (unidad C); renombrado con docs/propuestas/nombres-universales/publicar-3/renombrar-catalogo.mjs`.
- build/pruebas/metodo.test.mjs, «(b) piezas en es/en»: con los nombres 2.10, las dos piezas citan rutas que no están en el esquema del método 3.0.
- Autorización de Roberto Canales Mora en el hilo coordinador, 23/12/2026: «Sí, apruébalo», a la pregunta de aprobar el renombrado al 3.0 de las skills de equipo de proponer e incorporar cambios.

## Lo que entraría en el catálogo del equipo

### EQ-S-incorporar-cambio · pieza · skill · Incorporar un cambio con preparación y evidencia verificables

- Versión 1.3. Cubre: CAP-0093. Adapta: S-incorporar-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final. Trae la plantilla del requisito por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0011/equipo/artifacts/skills/EQ-S-incorporar-cambio/SKILL.md` (6310 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.1 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.2 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.1 (aprobado-por-el-equipo); S-planificar «planificar» v1.3 (publicado-en-el-libro).
- Huella de aprobación: `sha256:7c2b9530b363ae86e9c27e3c19fe1cc83c2a5779f8144016863f3020d028c30e`

### EQ-S-proponer-cambio · pieza · skill · Proponer un cambio, con la plantilla del delta incluida

- Versión 1.2. Cubre: CAP-0093. Adapta: S-proponer-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Preparar un cambio como propuesta aislada, con su motivo, su alcance y sus deltas, sin tocar la especificación aprobada. Usar al empezar cualquier cambio que modifique el comportamiento y antes de planificar. Trae la plantilla del delta por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0011/equipo/artifacts/skills/EQ-S-proponer-cambio/SKILL.md` (4333 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.1 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.2 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.1 (aprobado-por-el-equipo); S-planificar «planificar» v1.3 (publicado-en-el-libro).
- Huella de aprobación: `sha256:16af9e95dc9ca749d7a4328e62b07bdbb4a19679dc7bb2a206595fb4953b8c12`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 349 | 349 |
| Con pieza | 108 | 108 |
| Solo con pieza propuesta | 23 | 23 |
| Huecos | 218 | 218 |
| Peticiones | 149 | 149 |
| Skills | 36 | 36 |
| Hooks | 9 | 9 |
| ADR | 9 | 9 |
| Propias del equipo | 13 | 13 |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:9ff31908e627…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/propuestas/nombres-universales/publicar-3-en-obras.md (unidad C); renombrado con docs/propuestas/nombres-universales/publicar-3/renombrar-catalogo.mjs`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** El modelo 3.0 no trae plantilla del delta: EQ-S-proponer-cambio conserva la suya y propone guardarla en docs/templates/delta.md.

**Comparación con lo que ya hay.** Sustituye a EQ-S-incorporar-cambio 1.2 y EQ-S-proponer-cambio 1.1 (mismos identificadores), con el mismo contenido salvo los nombres.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `06b4d6409ba2`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.15.23; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.16.0).

```bash
node admin/propuestas.mjs aprueba PR-0011 --por "Roberto Canales Mora" --revision 06b4d6409ba2 --version 0.16.0
```

```bash
node admin/propuestas.mjs rechaza PR-0011 --por "Roberto Canales Mora" --motivo "…"
```
