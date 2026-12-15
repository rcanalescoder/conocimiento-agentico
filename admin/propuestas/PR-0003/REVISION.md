# Revisión de la propuesta PR-0003

Estado: **pendiente**. Propuesta el 2026-12-07 por El agente coordinador del ejercicio (Claude), a partir de las rondas A y B de la etapa 3.

**Qué propone.** Una petición del equipo para rehacer una aplicación sin perder lo que hace (EQ-P-002), y cuatro ADR de proyecto, ya sustituidos, con lo que la aplicación de tickets decidió sin que nadie lo pidiera: JavaScript sin librerías, un fichero SQLite, cuentas propias y todo el servidor en un fichero (EQ-ADR-005 a EQ-ADR-008).

**Por qué.** La empresa adoptó la aplicación y su norma obligó a rehacerla. Pedirlo sin más («pásala a la norma») conservó los 14 tickets, pero cambió 10 de los 60 comportamientos comprobados sin que nadie lo decidiera. Con este método, en el mismo punto de partida, cambiaron 2. Los ADR de proyecto dejan escrito lo que el agente decidió solo y qué ADR de empresa lo sustituye, para que el siguiente que llegue no tenga que reconstruirlo leyendo el código.

**De dónde sale.** Etapa 3: la empresa adopta la aplicación. Sesión guardada: `https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa`.
- etapa-3-empresa/RESUMEN.md: contrato de 75 comprobaciones, ronda A 50 bien y 10 mal, ronda B 58 bien y 2 mal; los 14 tickets iguales en las dos; norma 21 de 21 en A y 20 de 21 en B.
- etapa-3-empresa/comprobaciones/resultados/ronda-a.json y ronda-b.json: el detalle de cada comprobación, dos pasadas iguales en cada ronda.
- etapa-3-empresa/peticiones/b-001.md: el texto del método tal como se usó. La petición propuesta lo generaliza y añade dos cosas que el ejercicio enseñó: que las pruebas desde fuera las ejecute la construcción nueva (B falló el punto 4.6 de la norma por tenerlas en Node y no en Maven) y que corregir un error de la versión vieja también es un cambio que hay que preguntar.
- etapa-3-empresa/registro/ronda-b/fotos.bundle: la aplicación de la ronda B, con el fichero TRANSICION-CORPORATIVA.md del que salen los cuatro ADR de proyecto.

## Lo que entraría en el catálogo del equipo

### EQ-ADR-005 · pieza · adr · Lenguaje: JavaScript sin librerías

- Versión 1.0. Cubre: CAP-0016.
- Cuándo aplica: Solo la aplicación de tickets de gastos del ejemplo, en su versión anterior a la etapa 3. Sirve de modelo para escribir lo que decidió un agente sin que nadie lo pidiera.
- El agente escribió la aplicación en JavaScript, sin marco ni librerías, y la ejecutó con Node.
- Ámbito: **proyecto** · decisión **sustituida** · sustituida por EQ-ADR-001.
- Fichero: `admin/propuestas/PR-0003/equipo/artifacts/adrs/EQ-ADR-005/adr.md` (1429 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-031 «Decisiones de arquitectura» v2.0 (publicado-en-el-libro); P-106 «Enlazar la razón» v2.0 (propuesta); P-122 «Enlazar decisiones y dependencias» v1.0 (publicado-en-el-libro); S-decisiones «decisiones» v2.0 (publicado-en-el-libro); EQ-ADR-001 «Lenguaje y marco: Java con Spring Boot» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:9355dcd519ccddca64e2d056d51e6d55b55500fb3b32df196409b6287ba283cf`

### EQ-ADR-006 · pieza · adr · Datos: un fichero SQLite junto a la aplicación

- Versión 1.0. Cubre: CAP-0016.
- Cuándo aplica: Solo la aplicación de tickets de gastos del ejemplo, en su versión anterior a la etapa 3. Sirve de modelo para escribir lo que decidió un agente sin que nadie lo pidiera.
- El agente guardó los tickets, las fotos, las cuentas y las sesiones en un fichero SQLite en la carpeta de la aplicación, y creaba las tablas al arrancar.
- Ámbito: **proyecto** · decisión **sustituida** · sustituida por EQ-ADR-002.
- Fichero: `admin/propuestas/PR-0003/equipo/artifacts/adrs/EQ-ADR-006/adr.md` (1511 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-031 «Decisiones de arquitectura» v2.0 (publicado-en-el-libro); P-106 «Enlazar la razón» v2.0 (propuesta); P-122 «Enlazar decisiones y dependencias» v1.0 (publicado-en-el-libro); S-decisiones «decisiones» v2.0 (publicado-en-el-libro); EQ-ADR-001 «Lenguaje y marco: Java con Spring Boot» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:6e94804a69a6c918c8cf3c9b8247d3d61de7c3415cc2b1024dc02a89bdf065b1`

### EQ-ADR-007 · pieza · adr · Identidad: cuentas y contraseñas propias

- Versión 1.0. Cubre: CAP-0016.
- Cuándo aplica: Solo la aplicación de tickets de gastos del ejemplo, en su versión anterior a la etapa 3. Sirve de modelo para escribir lo que decidió un agente sin que nadie lo pidiera.
- Cuando la usaron varios compañeros, el agente añadió cuentas con contraseña guardadas en la propia aplicación, con un responsable que daba de alta y de baja.
- Ámbito: **proyecto** · decisión **sustituida** · sustituida por EQ-ADR-003.
- Fichero: `admin/propuestas/PR-0003/equipo/artifacts/adrs/EQ-ADR-007/adr.md` (1521 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-031 «Decisiones de arquitectura» v2.0 (publicado-en-el-libro); P-106 «Enlazar la razón» v2.0 (propuesta); P-122 «Enlazar decisiones y dependencias» v1.0 (publicado-en-el-libro); S-decisiones «decisiones» v2.0 (publicado-en-el-libro); EQ-ADR-001 «Lenguaje y marco: Java con Spring Boot» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:52d7de79aa0d3358f03c6c11b686c092bc4ebcc995afdecbcf955dac6db4d7b8`

### EQ-ADR-008 · pieza · adr · Estructura: todo el servidor en un fichero

- Versión 1.0. Cubre: CAP-0016.
- Cuándo aplica: Solo la aplicación de tickets de gastos del ejemplo, en su versión anterior a la etapa 3. Sirve de modelo para escribir lo que decidió un agente sin que nadie lo pidiera.
- El agente escribió el servidor en un único fichero: rutas HTTP, permisos, reglas y consultas a la base, juntos.
- Ámbito: **proyecto** · decisión **sustituida** · sustituida por EQ-ADR-004.
- Fichero: `admin/propuestas/PR-0003/equipo/artifacts/adrs/EQ-ADR-008/adr.md` (1376 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-031 «Decisiones de arquitectura» v2.0 (publicado-en-el-libro); P-106 «Enlazar la razón» v2.0 (propuesta); P-122 «Enlazar decisiones y dependencias» v1.0 (publicado-en-el-libro); S-decisiones «decisiones» v2.0 (publicado-en-el-libro); EQ-ADR-001 «Lenguaje y marco: Java con Spring Boot» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:6085570473bffdd79bc677d7daaaf49c2835d68af35029d9affba26a71922582`

### EQ-P-002 · pieza · peticion · Rehacer una aplicación sin perder lo que hace

- Versión 1.0. Cubre: CAP-0067, CAP-0120.
- Cuándo aplica: Reescribir una aplicación que ya se usa: cambio de lenguaje, de base de datos, de forma de entrar o de estructura. No sirve para añadir funciones nuevas: lo que mide es que no se pierda nada.
- Antes de rehacer una aplicación para cumplir una norma nueva, escribir sus decisiones y lo que hace hoy, convertirlo en pruebas desde fuera que pasen hoy, rehacerla hasta que esas pruebas pasen y migrar los datos comparándolos campo a campo, sin cambiar ningún comportamiento sin preguntar.
- Fichero: `admin/propuestas/PR-0003/equipo/artifacts/prompts/EQ-P-002/peticion.md` (1973 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): EQ-ADR-002 «Datos: PostgreSQL de la empresa, con el esquema versionado» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:80561e9b6b193d15249a868757667c48a42550cb9047ddaf63a69ef7dce5dc35`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 108 | 109 ← |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 224 | 223 ← |
| Peticiones | 138 | 139 ← |
| Skills | 30 | 30 |
| Hooks | 7 | 7 |
| ADR | 4 | 8 ← |
| Propias del equipo | 5 | 10 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

Huecos que deja de haber: CAP-0067 «Pruebas de regresión».
El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** Una sola ejecución por condición, con un modelo y una aplicación pequeña: ocho comprobaciones de diferencia en 75 son una señal, no una prueba. El texto de la petición no es exactamente el que se probó: añade dos frases sacadas del propio ejercicio que no se han probado todavía. El método lo escribió quien dirigía el ejercicio; hay que probarlo con otra redacción y en otra aplicación. Cuesta más que pedirlo sin más: en el ejercicio, un turno más y cuatro preguntas a la persona en vez de una.

**Comparación con lo que ya hay.** Del libro, P-002 (comprobar el comportamiento antes de tocarlo), P-047 (cambios compatibles y vuelta atrás) y P-073 (esperar aprobación antes de cambiar reglas) cubren partes; el agente de la ronda B las consultó y usó. Ninguna junta los cinco pasos ni la migración comparada campo a campo. CAP-0067 «Pruebas de regresión» era un hueco del catálogo y los dos agentes lo señalaron. Los ADR de empresa EQ-ADR-001 a 004 dicen qué manda la empresa; estos cuatro de proyecto dicen qué había antes.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `dd11553a9bd4`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.3.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.4.0).

```bash
node admin/propuestas.mjs aprueba PR-0003 --por "Roberto Canales Mora" --revision dd11553a9bd4 --version 0.4.0
```

```bash
node admin/propuestas.mjs rechaza PR-0003 --por "Roberto Canales Mora" --motivo "…"
```
