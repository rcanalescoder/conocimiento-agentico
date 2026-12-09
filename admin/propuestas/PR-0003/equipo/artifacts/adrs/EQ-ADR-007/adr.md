# EQ-ADR-007 — Identidad: cuentas y contraseñas propias

## Contexto

Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. Después la usaron varios compañeros. Esta decisión no la escribió nadie cuando se tomó: se reconstruyó leyendo el código el 7 de diciembre de 2026, en el paso 1 de la reingeniería (ronda B de la etapa 3), cuando la empresa adoptó la aplicación.

## Decisión

Cuando la usaron varios compañeros, el agente añadió cuentas con contraseña guardadas en la propia aplicación, con un responsable que daba de alta y de baja.

## Por qué

El encargo era «cada uno entra con su usuario y su contraseña». El agente lo resolvió dentro de la aplicación, que es lo que la petición describía.

## Por qué cambia

Con cuentas propias, una baja en la empresa no llega a la aplicación y la aplicación custodia contraseñas. EQ-ADR-003 manda entrar con la cuenta corporativa y sacar los permisos de sus roles.

## Qué obliga

Nada: está sustituida por EQ-ADR-003 desde el 7 de diciembre de 2026. Se guarda para que quede escrito qué se decidió, quién lo decidió (el agente, sin que nadie se lo pidiera) y por qué dejó de valer.

## Procedencia

Reconstruida por el agente en el paso 1 de la ronda B de la etapa 3 (fichero `TRANSICION-CORPORATIVA.md` de su aplicación) y redactada como ADR de proyecto al cerrar el ejercicio. Registro completo: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
