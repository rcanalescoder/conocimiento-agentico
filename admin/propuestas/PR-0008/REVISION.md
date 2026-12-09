# Revisión de la propuesta PR-0008

Estado: **pendiente**. Propuesta el 2026-12-08 por Agente del administrador (Claude), por encargo del hilo coordinador.

**Qué propone.** EQ-S-incorporar-cambio 1.1: trae dentro la plantilla del requisito (docs/plantillas/requisito.md), copiada tal cual del libro (apéndice C.4, pág. 454), y añade un paso 11: al cerrar, si se ha usado una pieza adaptada que ya ha funcionado en trabajo real, comprueba si el MCP tiene buzón (--buzon) y, si lo tiene, pregunta al usuario si se manda al equipo con propose.

**Por qué.** Dos huecos de la etapa 5. La skill exige docs/plantillas/requisito.md, que el catálogo no entrega, y el agente de Elena no pudo incorporar el cambio (registro 003). Y el agente no ofreció por su cuenta mandar al equipo la skill que había adaptado: solo lo hizo cuando se le preguntó (registro 009); la instrucción general de AGENTS.md no bastó.

**De dónde sale.** Etapa 5: los programadores mejoran el catálogo. Sesión guardada: `docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md`.
- RESUMEN.md de la etapa 5, punto 5 (las plantillas) y punto 2 («Mejora candidata: que S-incorporar-cambio pida, al cerrar, preguntar si la pieza adaptada se manda al equipo»).
- registro/elena/003-respuesta.md: «S-incorporar-cambio v1.1 exige crear la ficha de cada requisito añadido con docs/plantillas/requisito.md… Esa plantilla sigue ausente».
- registro/elena/009-respuesta.md: el agente propone la mejora solo después de la pregunta «¿Y la skill que adaptamos?».
- La plantilla es la del libro, apéndice C.4, página 454 del Word de producción (SDD-castellano-1.0-produccion.docx), sin cambiar un carácter.
- Autorización de Roberto Canales Mora, transmitida por el hilo coordinador el 8 dic 2026 (bitácora docs/bitacora/fase-9), para preparar, aprobar en su nombre, sellar y publicar estas correcciones: «No me esperes, tomas las decisiones más razonables y tira» y «Corrige todo y termina».

## Lo que entraría en el catálogo del equipo

### EQ-S-incorporar-cambio · pieza · skill · Incorporar un cambio con preparación y evidencia verificables

- Versión 1.1. Cubre: CAP-0093. Adapta: S-incorporar-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. El cambio se integra cuando la CI ha comprobado ese candidato y la revisión está aprobada. Trae la plantilla del requisito del libro por si el proyecto no la tiene y, al cerrar, pregunta si una pieza adaptada se manda al equipo.
- Fichero: `admin/propuestas/PR-0008/equipo/artifacts/skills/EQ-S-incorporar-cambio/SKILL.md` (11483 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.0 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.0 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.0 (aprobado-por-el-equipo); S-incorporar-cambio «incorporar-cambio» v1.1 (publicado-en-el-libro); S-proponer-cambio «proponer-cambio» v2.0 (publicado-en-el-libro).
- Huella de aprobación: `sha256:531b689a1f1f4072ddd25f78789f9849c09254b776371cf1a5d0ba843f1a0dd0`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 109 | 109 |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 223 | 223 |
| Peticiones | 139 | 139 |
| Skills | 32 | 32 |
| Hooks | 7 | 7 |
| ADR | 9 | 9 |
| Propias del equipo | 13 | 13 |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:2a51c38924a3…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/videos/video-5/ejercicio/RESUMEN.md («Lo que enseña», puntos 2 y 5); docs/videos/video-5/ejercicio/registro/elena/002-respuesta.md, 003-respuesta.md y 009-respuesta.md`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** No se ha medido: ningún agente ha usado todavía esta versión. El paso 11 depende de que el agente pueda ver cómo está registrado el servidor MCP; si no puede, avisa de que hay una adaptación que podría mandarse y no ofrece el envío. Los proyectos que tienen fijada la 1.0 la verán en novedades.

**Comparación con lo que ya hay.** Sustituye a EQ-S-incorporar-cambio 1.0 (misma pieza, mismo identificador). De los pasos 0 a 10 solo cambia lo que toca a la plantilla (pasos 0, 4 y 5, con los campos ratified_by y ratified_at); el paso 11 es nuevo.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `2c07597df0ed`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.9.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.10.0).

```bash
node admin/propuestas.mjs aprueba PR-0008 --por "Roberto Canales Mora" --revision 2c07597df0ed --version 0.10.0
```

```bash
node admin/propuestas.mjs rechaza PR-0008 --por "Roberto Canales Mora" --motivo "…"
```
