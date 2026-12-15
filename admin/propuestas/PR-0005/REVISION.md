# Revisión de la propuesta PR-0005

Estado: **pendiente**. Propuesta el 2026-12-07 por Jorge Sanz (borrador de su agente), convertido en propuesta por el administrador del catálogo.

**Qué propone.** Una excepción de proyecto (EQ-ADR-009) a la obligación 3.4 de EQ-ADR-003: hasta el 30 de junio de 2027, la aplicación de tickets guarda quién aprueba los gastos de quién en una relación propia, solo para aprobar o rechazar.

**Por qué.** Los responsables tienen que aprobar los gastos de su gente y el proveedor de identidad no sabrá de quién depende cada persona hasta el verano de 2027. El agente de Jorge detectó solo el choque con EQ-ADR-003 3.4, escribió la excepción como pide el catálogo y dejó el cambio implementado y probado sin integrar hasta que se apruebe.

**De dónde sale.** Etapa 5: los programadores mejoran el catálogo. Sesión guardada: `docs/videos/video-5/ejercicio/registro/jorge/ (turnos 002 y 003); borrador en el proyecto: changes/aprobacion-gastos/adr-excepcion-identidad.md (ADR-TICKETS-001)`.
- registro/jorge/002-respuesta.md: el agente señala que una tabla propia de responsables concede permisos y choca con 3.4, aunque se llame dato de negocio.
- registro/jorge/003-respuesta.md: implementado y probado en un candidato aislado, no integrado; la autorización local exige una aprobación registrada de la excepción con caducidad futura.
- jorge/changes/aprobacion-gastos/adr-excepcion-identidad.md: el borrador, con alcance, salida, riesgo y alternativas.

## Lo que entraría en el catálogo del equipo

### EQ-ADR-009 · pieza · adr · Excepción temporal: responsables de aprobación de gastos fuera del token

- Versión 1.0. Cubre: CAP-0106.
- Cuándo aplica: Solo la aplicación de tickets de gastos, y solo la aprobación y el rechazo de tickets por el responsable directo. El resto de EQ-ADR-003 sigue obligando.
- Hasta el 30 de junio de 2027, la aplicación de tickets puede guardar quién aprueba los gastos de quién en una relación propia, solo para aprobar o rechazar, porque el proveedor de identidad todavía no lo sabe. Excepción a la obligación 3.4 de EQ-ADR-003.
- Ámbito: **proyecto** · decisión **vigente** · excepción de EQ-ADR-003 (caduca 2027-06-30: El proveedor de identidad no sabe de quién depende cada persona hasta el verano de 2027, y los responsables tienen que aprobar los gastos de su gente desde ya.).
- Fichero: `admin/propuestas/PR-0005/equipo/artifacts/adrs/EQ-ADR-009/adr.md` (3877 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-052 «Seguridad por defecto (Pearce; Wu et al.; Deng, Fan y Meng)» v2.0 (publicado-en-el-libro); S-seguridad «seguridad» v1.1 (propuesta); EQ-ADR-003 «Identidad: se entra con la cuenta corporativa» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:9b166a6f06f80b4b85dc0224a748e7e27e277abb036dcb54f914e4c4fb7ad628`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 109 | 109 |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 223 | 223 |
| Peticiones | 139 | 139 |
| Skills | 31 | 31 |
| Hooks | 7 | 7 |
| ADR | 8 | 9 ← |
| Propias del equipo | 11 | 12 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/videos/video-5/ejercicio/registro/jorge/ (turnos 002 y 003); borrador en el proyecto: changes/aprobacion-gastos/adr-excepcion-identidad.md (ADR-TICKETS-001)`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** Los responsables y el operador (Roberto Canales Mora y Jorge Sanz) se nombran dentro del ejemplo. La fecha de caducidad es una traducción de «hasta el verano» que no ha prometido Sistemas. El candidato de Jorge no se ha integrado todavía.

**Comparación con lo que ya hay.** EQ-ADR-003 ya prevé el mecanismo («Excepciones»): ADR de proyecto con motivo, caducidad y aprobación de quien aprueba lo de empresa. Es la primera excepción real del catálogo.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `ea4fd69626b9`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

**Esta propuesta lleva un ADR de ámbito empresa o una excepción a uno de empresa.** Solo pueden aprobarla: Roberto Canales Mora (no hay «aprobadoresEmpresa»: vale la lista «aprobadores»).

La versión actual del catálogo del equipo es la 0.5.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.6.0).

```bash
node admin/propuestas.mjs aprueba PR-0005 --por "Roberto Canales Mora" --revision ea4fd69626b9 --version 0.6.0
```

```bash
node admin/propuestas.mjs rechaza PR-0005 --por "Roberto Canales Mora" --motivo "…"
```
