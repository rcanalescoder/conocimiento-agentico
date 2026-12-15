# EQ-ADR-004 — Estructura por capas y pruebas en cada una

## Contexto

El servidor de la aplicación de tickets es un único fichero que recibe la petición, aplica las reglas y escribe en la base. Para cambiar una cosa hay que leerlo todo. Otro equipo no puede mantenerlo con seguridad.

## Decisión

El código se organiza en tres capas: entrada (HTTP), reglas del negocio y datos. Una capa es un grupo de código con una sola responsabilidad. Las dependencias van en un solo sentido: la entrada usa las reglas y las reglas usan los datos. Las reglas no conocen HTTP ni SQL.

Cada capa tiene sus pruebas. Las reglas, pruebas unitarias. Los datos, pruebas de integración contra un PostgreSQL real. Lo que ve quien la usa, pruebas desde fuera, por HTTP.

## Por qué

Que otro equipo pueda mantenerla. Que un cambio en una capa no rompa las otras sin que una prueba lo diga.

## Qué se descartó

- Un solo bloque de código: es lo que hay hoy y no se puede cambiar por partes.
- Probar solo desde fuera: dice que algo falla, pero no en qué capa.
- Probar los datos con una base simulada en memoria: no detecta lo que PostgreSQL hace distinto.

## Qué obliga

- 4.1 El código está separado en tres capas, cada una en su propio paquete.
- 4.2 Ningún fichero de las reglas importa clases de HTTP ni de acceso a datos.
- 4.3 La entrada no consulta la base directamente; pasa por las reglas.
- 4.4 Las reglas tienen pruebas unitarias que no necesitan servidor ni base.
- 4.5 Las pruebas de la capa de datos se ejecutan contra un PostgreSQL real.
- 4.6 Hay pruebas por HTTP de lo que ve quien usa la aplicación.

## Excepciones

Una aplicación que no pueda cumplir esta norma lo declara en un ADR de proyecto. Ese ADR dice a qué ADR de empresa se acoge, da el motivo y una fecha de caducidad, y lo aprueba quien puede aprobar lo de empresa. Pasada la fecha, la excepción deja de valer.

## Procedencia

Decidido por Roberto Canales Mora el 7 de diciembre de 2026 para el ejemplo de los tickets de gastos. Las versiones se comprobaron ese día.
