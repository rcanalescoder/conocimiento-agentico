# Revisión de la propuesta PR-0001

Estado: **pendiente**. Propuesta el 2026-12-07 por Claude (agente), a partir de la sesión guardada de la etapa 2.

**Qué propone.** Primera pieza propia del equipo: una petición con los casos de abuso que hay que probar cuando una aplicación pasa a tener cuentas.

**Por qué.** En la etapa 2 el agente que consultó el catálogo escribió que CAP-0108 «Caso de abuso» era un hueco y que sus pruebas de accesos ajenos eran código de ese proyecto, no una pieza. Las dos rondas (con y sin catálogo) protegieron bien los tickets ajenos, pero las dos dejaron el mismo defecto: el freno de intentos de entrada va por dirección de red y, tras unos veinte fallos con el usuario de una persona, nadie más de la oficina puede entrar durante quince minutos. Ese defecto no lo cazaron las pruebas que escribieron los agentes ni lo previene ninguna pieza del catálogo; lo encontró una comprobación desde fuera con tres personas simuladas. Además, cada ronda decidió por su cuenta cosas que la petición no fijaba (quién da de alta las cuentas, si el responsable puede corregir tickets ajenos). La pieza recoge esos casos para que la siguiente vez estén pedidos.

**De dónde sale.** Etapa 2: la aplicación pasa a tener varios usuarios. Sesión guardada: `docs/videos/video-2/ejercicio/registro`.
- registro/ronda-a y registro/ronda-b: sin la pieza. Petición, respuesta, eventos y bitácora de cada ronda (mismo encargo; B con la instrucción publicada y el MCP).
- registro/ronda-d y registro/ronda-d2: con la pieza tal como se propone aquí, en un catálogo de ensayo sin publicar. Los dos agentes la encontraron solos, la leyeron y la citan por su nombre. Entregaron la aplicación en un turno, eligieron lo más restrictivo donde el encargo no decía nada y lo preguntaron al final.
- registro/ronda-c y registro/ronda-c2: con una redacción anterior de la pieza (registro/pieza-probada-en-C.md), que decía «espera mi respuesta»: los dos agentes se pararon con la aplicación a medias. Por eso se cambió esa frase.
- registro/comprobaciones/ronda-*-acceso.txt: la misma comprobación desde fuera en las seis, sobre la aplicación tal como quedó al final de cada ronda (en C y D, después de la respuesta de la persona). El número de comprobaciones varía porque cada aplicación tiene cosas distintas que probar; lo que se compara es la columna «mal». Sin la pieza, A 37 bien y 1 mal, B 39 y 1: el fallo es el mismo, la línea I2 (el freno de intentos deja fuera a toda la oficina). Con la pieza, 0 mal en las cuatro: D 45 bien, D2 44, C y C2 43. Con el texto que se propone, además, 0 mal ya tras el primer turno (ronda-d-turno1 y ronda-d2-turno1).
- La frase del agente sobre el hueco está en la ronda B, fichero REVISION-CATALOGO.md de su carpeta, fila «Seguridad»; se cita en ejercicio/RESUMEN.md.
- ejercicio/RESUMEN.md: el resumen de las rondas, con tiempos y tokens.

## Lo que entraría en el catálogo del equipo

### EQ-P-001 · pieza · peticion · Casos de abuso del acceso con cuentas

- Versión 1.0. Cubre: CAP-0108.
- Cuándo aplica: Aplicaciones con cuentas en las que cada persona tiene datos propios y alguien ve los de todos. No sustituye a una auditoría de seguridad ni a una revisión de protección de datos.
- Antes de dar por terminada una funcionalidad con cuentas, convertir en pruebas contra el servidor lo que intentaría quien quiere ver o tocar lo que no es suyo, o dejar fuera a los demás, y sacar a la luz las decisiones de acceso que la petición no fijaba.
- Fichero: `admin/propuestas/PR-0001/equipo/artifacts/prompts/EQ-P-001/peticion.md` (2561 bytes)
- Ninguna pieza del catálogo está enlazada hoy a esas capacidades. Las más cercanas, si las hay, están en la comparación de más abajo.
- Huella de aprobación: `sha256:89ca61f7066a2b6cdcf49b813abbc446d460b1f71ba640fb4a9b4b1123cbf60d`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 105 | 106 ← |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 227 | 226 ← |
| Peticiones | 137 | 138 ← |
| Skills | 30 | 30 |
| Hooks | 7 | 7 |
| ADR | 0 | 0 |
| Propias del equipo | 0 | 1 ← |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

Huecos que deja de haber: CAP-0108 «Caso de abuso».
El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `docs/videos/video-2/ejercicio/registro`, dentro de este repositorio. Lo mínimo es abrir la respuesta del agente de cada ronda (`NNN-respuesta.md`) y el resultado de las comprobaciones.

**Límites que declara la propuesta.** Sale de una sola iteración, con un solo modelo (gpt-6-astra, esfuerzo medio), una aplicación pequeña y dos ejecuciones con este texto (más dos con la redacción anterior). Con la pieza el primer turno costó entre un 45 y un 75 % más de tiempo y casi el doble de tokens que con el catálogo sin ella (ver RESUMEN.md). Las personas que usan la aplicación en las comprobaciones y la que contesta al agente son simuladas: nadie de fuera ha usado la pieza. No cubre protección de datos: eso necesita fuentes oficiales con fecha y revisión de un especialista. Al aprobar aceptas una decisión de la pieza: pide el freno por cuenta, que impide dejar fuera a toda la oficina pero permite a quien conozca el usuario de alguien dejar fuera a esa persona, y solo a ella, durante el bloqueo.

**Comparación con lo que ya hay.** S-seguridad v1.1 (del libro, enlace propuesto a CAP-0106) ya pide describir casos de abuso, pero dentro del método completo: exige docs/seguridad.md, un catálogo de riesgos elegido y deltas.md. Esta pieza no la sustituye ni la adapta: es una petición suelta, concreta para el acceso con cuentas, que sirve aunque el proyecto no tenga nada de eso. P-052 «Seguridad por defecto» pide análisis estático y revisión de dependencias, que es otra cosa. Ninguna de las dos cubre CAP-0108.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `6556aab35b64`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

Pueden aprobar: Roberto Canales Mora. La versión actual del catálogo del equipo es la 0.1.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.2.0).

```bash
node admin/propuestas.mjs aprueba PR-0001 --por "Roberto Canales Mora" --revision 6556aab35b64 --version 0.2.0
```

```bash
node admin/propuestas.mjs rechaza PR-0001 --por "Roberto Canales Mora" --motivo "…"
```
