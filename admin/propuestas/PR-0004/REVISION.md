# Revisión de la propuesta PR-0004

Estado: **pendiente**. Propuesta el 2026-12-07 por Elena Prieto.

**Qué propone.** La adaptación 1.1-local.1 añade una comprobación temprana de preparación, conserva la evidencia de aprobaciones previas al commit y distingue pruebas superadas, omitidas y bloqueadas. Hace explícitas las reparaciones de la base y diferencia preparación, comprobación e integración.

**Por qué.** En el cambio de CSV mensual, la base v1.1 remitía a una plantilla inexistente y daba por disponibles una aprobación ligada a commit, CI y protección de rama. La aprobación real estaba ligada a documentos con SHA-256; hubo que recuperar fuentes ocultados por .gitignore y Chromium no arrancó por permisos. La adaptación se usó para conservar esa evidencia y preparar una entrega manual revisable sin afirmar que se habían superado las comprobaciones pendientes. Elena autorizó expresamente conservar el formato existente de requisitos y dejar CI pendiente; esas excepciones pertenecen al proyecto y no se proponen como norma general. El usuario realizó después la integración en main.

**De dónde sale.** Trabajo en Aplicación de tickets · elena. Sesión guardada: `changes/csv-mensual/cierre.md; changes/csv-mensual/adaptacion-skill.md; commit 29578544b96f1c08e6943e21ed3e7ed3bb321e3a; integración ea79ee997de888749f78a09964845229922b684d`.
- changes/csv-mensual/adaptacion-skill.diff: comparación con S-incorporar-cambio v1.1.
- changes/csv-mensual/revision.json y aprobacion.md: identificación por huellas del delta aprobado antes del commit.
- changes/csv-mensual/resultado.md: construcción local correcta y 19 casos HTTP superados; navegador bloqueado, no aprobado.
- changes/csv-mensual/cierre.md y entrega.json: uso real de la adaptación en la preparación de la entrega manual, con excepciones explícitas del responsable.
- Integración en main comprobada en ea79ee997de888749f78a09964845229922b684d. No demuestra CI ni prueba visual: ambas siguen pendientes.

## Lo que entraría en el catálogo del equipo

### EQ-S-incorporar-cambio · pieza · skill · Incorporar un cambio con preparación y evidencia verificables

- Versión 1.0. Cubre: CAP-0093. Adapta: S-incorporar-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. El cambio se integra cuando la CI ha comprobado ese candidato y la revisión está aprobada.
- Fichero: `admin/propuestas/PR-0004/equipo/artifacts/skills/EQ-S-incorporar-cambio/SKILL.md` (7308 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.0 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); S-incorporar-cambio «incorporar-cambio» v1.1 (publicado-en-el-libro); S-proponer-cambio «proponer-cambio» v2.0 (publicado-en-el-libro).
- Huella de aprobación: `sha256:635c4353a31791a704c5bfdd8596abaf50b52346bb353c734bfd0e30d9ec7b43`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 109 | 109 |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 223 | 223 |
| Peticiones | 139 | 139 |
| Skills | 30 | 31 ← |
| Hooks | 7 | 7 |
| ADR | 8 | 8 |
| Propias del equipo | 10 | 11 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `changes/csv-mensual/cierre.md; changes/csv-mensual/adaptacion-skill.md; commit 29578544b96f1c08e6943e21ed3e7ed3bb321e3a; integración ea79ee997de888749f78a09964845229922b684d`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `7ad7fe42b342`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.4.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.5.0).

```bash
node admin/propuestas.mjs aprueba PR-0004 --por "Roberto Canales Mora" --revision 7ad7fe42b342 --version 0.5.0
```

```bash
node admin/propuestas.mjs rechaza PR-0004 --por "Roberto Canales Mora" --motivo "…"
```
