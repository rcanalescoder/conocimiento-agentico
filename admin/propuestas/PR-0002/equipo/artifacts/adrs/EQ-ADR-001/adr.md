# EQ-ADR-001 — Lenguaje y marco: Java con Spring Boot

## Contexto

Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. El agente eligió JavaScript sin librerías, con el servidor en un único fichero. Ya la usan varios compañeros y la empresa la adopta. Arquitectura trae su norma.

## Decisión

Los servicios de la empresa se escriben en Java con Spring Boot. Se usa la versión publicada más reciente que admita el marco: hoy Java 27 y Spring Boot 4.2. Se construyen con Maven. Cada seis meses se revisa la versión.

## Por qué

Un solo lenguaje y un solo marco que varios equipos saben operar y mantener. Las actualizaciones de seguridad tienen un camino conocido: subir la versión del marco.

## Qué se descartó

- Seguir con JavaScript sin librerías: cada aplicación acaba con su propia forma de hacer las cosas, y otro equipo no sabe mantenerla.
- Otro marco de Java: sirve, pero obliga a que Arquitectura y los equipos aprendan dos.
- Fijar la versión para siempre: deja la aplicación sin parches de seguridad.

## Qué obliga

- 1.1 El código de la aplicación está en Java y el proyecto declara Spring Boot como marco.
- 1.2 El proyecto se construye con Maven: hay un `pom.xml` y la construcción termina sin pasos manuales.
- 1.3 La versión de Java y la de Spring Boot están escritas en un solo sitio del proyecto.
- 1.4 Esas versiones no están más de seis meses por detrás de la última publicada que el marco admite.
- 1.5 Cada revisión semestral deja una anotación con la fecha y el resultado.

## Excepciones

Una aplicación que no pueda cumplir esta norma lo declara en un ADR de proyecto. Ese ADR dice a qué ADR de empresa se acoge, da el motivo y una fecha de caducidad, y lo aprueba quien puede aprobar lo de empresa. Pasada la fecha, la excepción deja de valer.

## Procedencia

Decidido por Roberto Canales Mora el 7 de diciembre de 2026 para el ejemplo de los tickets de gastos. Las versiones se comprobaron ese día. Versiones vigentes ese día: Java 27 y Spring Boot 4.2.0.
