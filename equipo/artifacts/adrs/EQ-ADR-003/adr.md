# EQ-ADR-003 — Identidad: acceso con credenciales corporativas

## Contexto

La aplicación de tickets tiene sus propias cuentas y contraseñas, y su propia alta de usuarios. Las puso el agente. La empresa da a cada proyecto un cliente en su proveedor de identidad, que es el servicio que sabe quién es cada persona.

## Decisión

La entrada es por OpenID Connect contra el proveedor de identidad de la empresa (hoy Keycloak 26.8.2). OpenID Connect es un estándar: la aplicación manda a la persona al proveedor, este comprueba quién es y devuelve a la aplicación un token, un justificante firmado con sus datos. Ninguna aplicación guarda contraseñas ni tiene su propia alta de cuentas. Lo que cada persona puede hacer sale de los roles que da el proveedor. En el ejemplo llegan en el claim `roles` del token, con valores como `gastos-todos` (ve los gastos de todos) y `gastos-propios`.

## Por qué

Una sola cuenta por persona y una sola baja cuando alguien se va. Ninguna aplicación tiene contraseñas que proteger.

## Qué se descartó

- Mantener las cuentas propias: cada baja hay que repetirla en cada aplicación, y cada una guarda contraseñas.
- Un fichero de usuarios con claves compartidas: no distingue a las personas.
- Entrar con una cuenta personal de otro servicio: la empresa no controla altas ni bajas.

## Qué obliga

- 3.1 La aplicación no tiene tabla ni fichero de contraseñas.
- 3.2 La aplicación no tiene pantalla ni ruta para dar de alta cuentas.
- 3.3 La entrada redirige al proveedor de identidad de la empresa y valida el token que vuelve.
- 3.4 Los permisos salen de los roles del token y no de una lista propia de usuarios.
- 3.5 Una petición de quien no ha entrado recibe un rechazo, y cada rol tiene una prueba que demuestra lo que puede y lo que no puede hacer.

## Excepciones

Una aplicación que no pueda cumplir esta norma lo declara en un ADR de proyecto. Ese ADR dice a qué ADR de empresa se acoge, da el motivo y una fecha de caducidad, y lo aprueba quien puede aprobar lo de empresa. Pasada la fecha, la excepción deja de valer.

## Procedencia

Decidido por Roberto Canales Mora el 7 de diciembre de 2026 para el ejemplo de los tickets de gastos. Las versiones se comprobaron ese día. Versión vigente ese día: Keycloak 26.8.2 como proveedor de identidad.

Versión 1.1 (7 de diciembre de 2026): cambia solo el título, antes «Identidad: se entra con la cuenta corporativa», para que diga de qué trata la norma y no solo el primer paso. Las obligaciones 3.1 a 3.5 no cambian.
