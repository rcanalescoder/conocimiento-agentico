# Revisión de la propuesta PR-0009

Estado: **pendiente**. Propuesta el 2026-12-19 por Agente del administrador (Claude), por encargo del hilo coordinador.

**Qué propone.** Sustituye EQ-S-proponer-cambio 1.0 por la 1.1 y EQ-S-incorporar-cambio 1.1 por la 1.2: dos versiones reducidas, que son la skill base del catálogo general sin tocar más una «Sección de equipo» corta con la plantilla del delta (proponer) o la del requisito (incorporar), y el aviso de la capa del equipo. Los textos están en docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/skills/reducida/ (proponer.md e incorporar.md) y se copian tal cual como SKILL.md.

**Por qué.** El estudio de skills sugería que los textos largos cuestan más sin acertar más. El ensayo del 19 de diciembre de 2026 comparó, en siete casos reservados, la base del catálogo general, la vigente del equipo y la reducida: la reducida acierta lo mismo o más que la vigente y es más corta (incorporar pasa de 11,5 KB a 6,2 KB) y más barata.

**De dónde sale.** Etapa 5: los programadores mejoran el catálogo. Sesión guardada: `docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/ (conclusiones.md, dictamen-codex.md, resumen.md, diseno.md)`.
- docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/conclusiones.md: 84 ejecuciones (7 casos, Claude Code con Sonnet y Codex, 2 repeticiones, 3 variantes), ninguna con fallo de herramienta; los 21 fallos se leyeron a mano.
- Aciertos de proponer (12 por variante): base 4/12, vigente 10/12, reducida 11/12. Los dos casos sin plantilla del delta en el proyecto fallan 8 de 8 con la base, lo que justifica conservar la pieza del equipo.
- Aciertos de incorporar en los casos medibles (12 por variante, sin I1 ni I3 de Codex, cuyo entorno aislado no dejó escribir en .git): 12/12 en las tres.
- Coste medio en Claude frente a la vigente: proponer 0,159 frente a 0,171 dólares (−7,1 %); incorporar 0,163 frente a 0,172 dólares (−5,2 %). Detalle en resumen.md y resultados.tsv; diseño del ensayo en diseno.md.
- docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/dictamen-codex.md: revisión independiente de Codex, conforme con adoptar las dos reducidas tras las correcciones.
- Autorización de Roberto Canales Mora, transmitida por el hilo coordinador: «No me preguntes más, haz lo más sensato» (18 dic 2026, sobre cerrar con correcciones y subir) y «Sí, ensáyalas» (19 dic 2026, sobre ensayar las versiones reducidas antes de fusionarlas).

## Lo que entraría en el catálogo del equipo

### EQ-S-incorporar-cambio · pieza · skill · Incorporar un cambio con preparación y evidencia verificables

- Versión 1.2. Cubre: CAP-0093. Adapta: S-incorporar-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final. Trae la plantilla del requisito por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0009/equipo/artifacts/skills/EQ-S-incorporar-cambio/SKILL.md` (6167 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.1 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.1 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.0 (aprobado-por-el-equipo); S-planificar «planificar» v1.2 (publicado-en-el-libro).
- Huella de aprobación: `sha256:ae8e4fa8f15175ae25f3c102c30e1eef012dd4262e056b3a750a1cdadb90deb1`

### EQ-S-proponer-cambio · pieza · skill · Proponer un cambio, con la plantilla del delta incluida

- Versión 1.1. Cubre: CAP-0093. Adapta: S-proponer-cambio.
- Cuándo aplica: Sin restricciones conocidas
- Preparar un cambio como propuesta aislada, con su motivo, su alcance y sus deltas, sin tocar la especificación aprobada. Usar al empezar cualquier cambio que modifique el comportamiento y antes de planificar. Trae la plantilla del delta por si el proyecto no la tiene.
- Fichero: `admin/propuestas/PR-0009/equipo/artifacts/skills/EQ-S-proponer-cambio/SKILL.md` (4348 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-054 «Plan guardado (Abubakar et al.; Abdo y Brom)» v2.0 (publicado-en-el-libro); P-102 «Contrastar el plan con la constitución» v2.0 (publicado-en-el-libro); P-109 «Tareas trazables» v2.1 (propuesta); P-115 «Explorar antes de proponer» v2.0 (publicado-en-el-libro); EQ-S-incorporar-cambio «Incorporar un cambio con preparación y evidencia verificables» v1.1 (aprobado-por-el-equipo); EQ-S-proponer-cambio «Proponer un cambio, con la plantilla del delta incluida» v1.0 (aprobado-por-el-equipo); S-planificar «planificar» v1.2 (publicado-en-el-libro).
- Huella de aprobación: `sha256:b53f44a41ec45991845479ba0e371b3b1261dd35e5ada08d0a14a5c52327e375`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 108 | 108 |
| Solo con pieza propuesta | 20 | 20 |
| Huecos | 220 | 220 |
| Peticiones | 145 | 145 |
| Skills | 36 | 36 |
| Hooks | 9 | 9 |
| ADR | 9 | 9 |
| Propias del equipo | 13 | 13 |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:a34bab574b25…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/propuestas/evaluacion-estudio-skills/ensayo-equipo/ (conclusiones.md, dictamen-codex.md, resumen.md, diseno.md)`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** Muestra pequeña (n = 2 por celda) y juez con expresiones regulares, revisado a mano en todos los fallos pero solo en una muestra de los aciertos. El buzón de adaptaciones (propose) y la búsqueda de plantillas en el catálogo no se pudieron ensayar sin simular el servidor MCP. Éxito según el juez no es cumplimiento íntegro: en la muestra revisada por Codex hubo defectos de ejecución (carpeta movida a changes/archivo/ antes de la revisión humana; plantilla usada sin ofrecer guardarla) con las dos variantes del equipo. En P3 con Claude, la vigente y la reducida juntaron dos capacidades en un solo delta.

**Comparación con lo que ya hay.** Sustituye a EQ-S-proponer-cambio 1.0 y a EQ-S-incorporar-cambio 1.1 (mismos identificadores). Frente a la vigente, la reducida de proponer acierta 11/12 frente a 10/12 y la de incorporar 12/12 en ambas; frente a la base, las dos conservan su contenido y añaden solo la sección de equipo.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `47a71fdb46ed`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.15.14; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.16.0).

```bash
node admin/propuestas.mjs aprueba PR-0009 --por "Roberto Canales Mora" --revision 47a71fdb46ed --version 0.16.0
```

```bash
node admin/propuestas.mjs rechaza PR-0009 --por "Roberto Canales Mora" --motivo "…"
```
