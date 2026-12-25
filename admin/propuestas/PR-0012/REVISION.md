# Revisión de la propuesta PR-0012

Estado: **pendiente**. Propuesta el 2026-12-25 por Hilo coordinador del catálogo (Claude Opus 5.6).

**Qué propone.** EQ-S-incorporar-cambio pasa de la 1.3 a la 1.4 para seguir a la skill general S-incorporar-cambio 1.4: lleva también los casos a cases/, comprueba los cuatro datos de la ratificación, conserva los requisitos retirados como deprecated y exige closing.md con sus resultados antes de archivar. La sección de equipo se conserva entera, con tres precisiones de nombres.

**Por qué.** La skill general ha cambiado para que lo que manda escribir coincida con el modelo 3.0. La adaptación del equipo sigue sobre la versión anterior y dejaría un proyecto sin los casos en cases/ y sin parte de los datos de ratificación.

**De dónde sale.** Peticiones y skills alineadas con el modelo 3.0. Sesión guardada: `docs/propuestas/alinear-peticiones-3.0/informe-peticiones.md`.
- El catálogo no se construye mientras la adaptación declare la base 1.3 y la general sea la 1.4.
- docs/propuestas/alinear-peticiones-3.0/informe-peticiones.md y revision-final.md: diferencias entre las piezas y el modelo.

## Lo que entraría en el catálogo del equipo

### EQ-S-incorporar-cambio · pieza · skill · Incorporar un cambio con preparación y evidencia verificables

- Versión 1.4. Cubre: CAP-0093. Adapta: S-incorporar-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Sincronizar specs/ y cases/ con los deltas ratificados y archivar el cambio tras el cierre. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final. Trae la plantilla del requisito por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0012/equipo/artifacts/skills/EQ-S-incorporar-cambio/SKILL.md` (6739 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.1 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.3 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.2 (aprobado-por-el-equipo); S-planificar «planificar» v1.3 (publicado-en-el-libro).
- Huella de aprobación: `sha256:65ead31c15038431c9684e3621b9151f2ebc3f7245bb1d8a439c856261e5dcf5`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 349 | 349 |
| Con pieza | 108 | 108 |
| Solo con pieza propuesta | 24 | 24 |
| Huecos | 217 | 217 |
| Peticiones | 149 | 149 |
| Skills | 37 | 37 |
| Hooks | 10 | 10 |
| ADR | 9 | 9 |
| Propias del equipo | 13 | 13 |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

La pieza que se sustituye se hizo sobre una versión anterior de su base y por eso el proyecto no genera todavía. La comparación es con la última edición sellada del equipo, la 0.15.26.

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/propuestas/alinear-peticiones-3.0/informe-peticiones.md`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** No se ha probado con un agente. La plantilla del requisito es la del modelo, que está en obras.

**Comparación con lo que ya hay.** Sustituye a EQ-S-incorporar-cambio 1.3 (mismo identificador). Las líneas nuevas son las de la general 1.4; la plantilla del requisito no cambia.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `a71a70dbdb83`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.15.26; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.16.0).

```bash
node admin/propuestas.mjs aprueba PR-0012 --por "Roberto Canales Mora" --revision a71a70dbdb83 --version 0.16.0
```

```bash
node admin/propuestas.mjs rechaza PR-0012 --por "Roberto Canales Mora" --motivo "…"
```
