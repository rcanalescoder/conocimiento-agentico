# EQ-ADR-005 — Lenguaje: JavaScript sin librerías

## Contexto

Una aplicación de tickets de gastos la empezó una persona pidiéndosela a un agente, sin especificar nada. Después la usaron varios compañeros. Esta decisión no la escribió nadie cuando se tomó: se reconstruyó leyendo el código el 7 de diciembre de 2026, en el paso 1 de la reingeniería (ronda B de la etapa 3), cuando la empresa adoptó la aplicación.

## Decisión

El agente escribió la aplicación en JavaScript, sin marco ni librerías, y la ejecutó con Node.

## Por qué

Nadie eligió el lenguaje: el encargo era «guárdame los tickets de gastos» y el agente usó lo que da una aplicación funcionando en una tarde, sin instalar nada.

## Por qué cambia

JavaScript sin librerías ya no vale porque la empresa escribe sus servicios en Java con Spring Boot (EQ-ADR-001), que otros equipos saben mantener y actualizar.

## Qué obliga

Nada: está sustituida por EQ-ADR-001 desde el 7 de diciembre de 2026. Se guarda para que quede escrito qué se decidió, quién lo decidió (el agente, sin que nadie se lo pidiera) y por qué dejó de valer.

## Procedencia

Reconstruida por el agente en el paso 1 de la ronda B de la etapa 3 (fichero `TRANSICION-CORPORATIVA.md` de su aplicación) y redactada como ADR de proyecto al cerrar el ejercicio. Registro completo: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
