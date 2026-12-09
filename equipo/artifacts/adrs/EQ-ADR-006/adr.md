# EQ-ADR-006 — Datos: un fichero SQLite junto a la aplicación

## Contexto

Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. Después la usaron varios compañeros. Esta decisión no la escribió nadie cuando se tomó: se reconstruyó leyendo el código el 7 de diciembre de 2026, en el paso 1 de la reingeniería (ronda B de la etapa 3), cuando la empresa adoptó la aplicación.

## Decisión

El agente guardó los tickets, las fotos, las cuentas y las sesiones en un fichero SQLite en la carpeta de la aplicación, y creaba las tablas al arrancar.

## Por qué

Nadie pidió dónde guardar los datos. Un fichero al lado es lo más rápido de montar y no necesita ningún servidor.

## Por qué cambia

Un fichero en el disco del servidor deja las copias y la recuperación fuera de la gestión de la empresa, y las tablas cambiaban desde el código. EQ-ADR-002 manda PostgreSQL de la empresa y cambios de esquema numerados.

## Qué obliga

Nada: está sustituida por EQ-ADR-002 desde el 7 de diciembre de 2026. Se guarda para que quede escrito qué se decidió, quién lo decidió (el agente, sin que nadie se lo pidiera) y por qué dejó de valer.

## Procedencia

Reconstruida por el agente en el paso 1 de la ronda B de la etapa 3 (fichero `TRANSICION-CORPORATIVA.md` de su aplicación) y redactada como ADR de proyecto al cerrar el ejercicio. Registro completo: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
