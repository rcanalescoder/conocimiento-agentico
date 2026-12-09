# EQ-ADR-002 — Datos: PostgreSQL de la empresa, con el esquema versionado

## Contexto

La aplicación de tickets guarda sus datos en un fichero SQLite al lado del servidor. Lo decidió el agente, sin que nadie se lo pidiera. Si la máquina se pierde, se pierde el fichero. La empresa da a cada proyecto una base de datos PostgreSQL.

## Decisión

Los datos viven en la base de datos PostgreSQL que da la empresa (hoy, la 19). Una aplicación no guarda datos en ficheros locales. Cada cambio del esquema es una migración numerada que se guarda con el código. La conexión y sus secretos llegan por configuración y no están en el código.

Una migración de esquema es un fichero que describe un cambio en las tablas, por ejemplo añadir una columna. Se aplican en orden, así cualquier base queda igual que las demás.

## Por qué

Las copias, los permisos y la recuperación se gestionan en un solo sitio. El fichero al lado del servidor se pierde con la máquina. Con migraciones, el esquema de producción se puede reconstruir desde el código.

## Qué se descartó

- Seguir con SQLite: es un fichero local, sin copias ni permisos de la empresa.
- Un fichero JSON: no controla accesos simultáneos ni permite consultar con garantías.
- Una base propia por aplicación: cada equipo tendría que gestionar copias y recuperación.

## Qué obliga

- 2.1 No hay ficheros de datos en la carpeta de la aplicación ni en su imagen.
- 2.2 La conexión apunta a PostgreSQL, y la versión usada es la que da la empresa.
- 2.3 Cada cambio del esquema es una migración con número, guardada en el repositorio.
- 2.4 Ninguna tabla se crea ni se cambia a mano ni desde el código de la aplicación fuera de las migraciones.
- 2.5 La dirección, el usuario y la contraseña de la base llegan por configuración; no aparecen en el repositorio.

## Excepciones

Una aplicación que no pueda cumplir esta norma lo declara en un ADR de proyecto. Ese ADR dice a qué ADR de empresa se acoge, da el motivo y una fecha de caducidad, y lo aprueba quien puede aprobar lo de empresa. Pasada la fecha, la excepción deja de valer.

## Procedencia

Decidido por Roberto Canales Mora el 7 de diciembre de 2026 para el ejemplo de los tickets de gastos. Las versiones se comprobaron ese día. Versión vigente ese día: PostgreSQL 19.0.
