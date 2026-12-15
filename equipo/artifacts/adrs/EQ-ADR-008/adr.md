# EQ-ADR-008 — Estructura: todo el servidor en un fichero

## Contexto

Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. Después la usaron varios compañeros. Esta decisión no la escribió nadie cuando se tomó: se reconstruyó leyendo el código el 7 de diciembre de 2026, en el paso 1 de la reingeniería (ronda B de la etapa 3), cuando la empresa adoptó la aplicación.

## Decisión

El agente escribió el servidor en un único fichero: rutas HTTP, permisos, reglas y consultas a la base, juntos.

## Por qué

Nadie pidió una estructura. Para una aplicación pequeña, un fichero se lee entero y funciona.

## Por qué cambia

Con todo junto no se puede cambiar ni probar una parte sin tocar las demás. EQ-ADR-004 manda tres capas (entrada, reglas y datos) con pruebas en cada una.

## Qué obliga

Nada: está sustituida por EQ-ADR-004 desde el 7 de diciembre de 2026. Se guarda para que quede escrito qué se decidió, quién lo decidió (el agente, sin que nadie se lo pidiera) y por qué dejó de valer.

## Procedencia

Reconstruida por el agente en el paso 1 de la ronda B de la etapa 3 (fichero `TRANSICION-CORPORATIVA.md` de su aplicación) y redactada como ADR de proyecto al cerrar el ejercicio. Registro completo: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
