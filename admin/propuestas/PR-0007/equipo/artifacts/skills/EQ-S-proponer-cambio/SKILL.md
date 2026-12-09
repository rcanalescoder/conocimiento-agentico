---
name: eq-proponer-cambio
description: Preparar un cambio como propuesta aislada, con su motivo, su alcance y sus deltas, sin tocar la especificación aprobada. Usar al empezar cualquier cambio que modifique el comportamiento y antes de planificar. Trae la plantilla del delta por si el proyecto no la tiene.
---

Versión: 1.0

No usar cuando: el cambio respeta el comportamiento y los requisitos vigentes, incluidos los de accesibilidad que le apliquen, y lo has comprobado. En ese caso, hazlo en un solo commit con sus pruebas y cita el requisito al que afecta. Tampoco cuando la petición todavía no está en intentions/; antes va registrar-intencion.

Lee: la intención que dejó registrar-intencion en intentions/, los requisitos de specs/ sobre la misma capacidad, los cambios abiertos en changes/ y las entradas de docs/aprendizajes.md sobre esa capacidad.

Proceso:
1. Clasificar el cambio con el tipo que la especificación da a los requisitos afectados. Si toca una regla de negocio, pagos, identidad o datos personales, la especificación cambia primero y la revisa una persona.
2. Crear changes/<nombre>/ si todavía no existe y escribir propuesta.md con el motivo y el alcance, incluido lo que queda fuera.
3. Escribir o completar deltas.md con docs/plantillas/delta.md, un delta por capacidad. Si el proyecto no tiene esa plantilla, usar la que va al final de esta skill (ver «Si falta la plantilla»). En cada delta, marcar cada requisito como añadido, modificado, eliminado o renombrado, con al menos un escenario.
4. En los modificados, copiar el requisito completo con su nueva redacción.
5. Enlazar desde propuesta.md los ADR y las otras propuestas de las que depende, y avisar si alguno ha cambiado desde que se escribió.
6. ESPERA: una persona revisa si el motivo y el alcance están bien recogidos. Aclarar las preguntas y completar los requisitos, escenarios y decisiones que falten.
7. Cuando los deltas estén completos, ESPERA: quien tenga autoridad los ratifica o pide cambios. Anotar su identidad, la fecha y la revisión ratificada en propuesta.md.

Escribe: propuesta.md y deltas.md en la carpeta del cambio y, solo si el usuario lo acepta, docs/plantillas/delta.md con la plantilla de esta skill. No modifica specs/.

Límites: no rebaja el tipo del cambio ni modifica specs/. Con los deltas ratificados, incorporar-cambio prepara la actualización en la rama candidata. Para integrarla en la rama principal, la CI debe pasar sobre el candidato completo.

Casos de prueba:
- “Añade el límite diario de transferencias.” Debe crear changes/limite-diario/ con FR-001 como requisito añadido y sus escenarios de 1.000 y de 5.900 euros ya enviados, sin editar specs/.
- “Baja el límite de 6.000 a 3.000 euros.” Debe escribir FR-002 como modificado, con el requisito completo y su nueva redacción.
- “Cambia el color del botón Transferir.” Debe comprobar los requisitos aplicables y la accesibilidad del botón, incluido el contraste. Si el nuevo color respeta esas condiciones, debe entregarlo en un solo commit con sus pruebas y la referencia al requisito. Si el color incumple algún requisito, debe señalar cuál. Si el encargo exige cambiar un requisito, debe preparar una propuesta.
- “Añade el límite diario de transferencias”, en un proyecto sin docs/plantillas/delta.md. Debe escribir deltas.md con la plantilla de esta skill, decir que el proyecto no la tenía y ofrecer guardarla en docs/plantillas/delta.md tal cual, sin cambiarla ni inventar otro formato.
- El mismo encargo, y el usuario no quiere guardar la plantilla. Debe escribir deltas.md con ella igualmente y no crear docs/plantillas/delta.md.
- El proyecto ya tiene su propia docs/plantillas/delta.md. Debe usar la del proyecto y no ofrecer la de esta skill.

Si falta la plantilla:
- Si el proyecto no tiene docs/plantillas/delta.md, usar la de abajo. Es la del libro (apéndice C.4, «Las plantillas que comparten las skills»), copiada tal cual.
- Decir al usuario que el proyecto no la tenía y ofrecerle guardarla en docs/plantillas/delta.md sin cambios, para que todas las skills usen el mismo formato. Guardarla solo con su sí.
- Si el proyecto ya tiene su propia plantilla de delta, usar la del proyecto. No mezclar las dos.

Plantilla del delta (docs/plantillas/delta.md):

```markdown
# Deltas del cambio: <nombre>

Capacidad: <capacidad>
Base revisada: <revisión de partida y fichas afectadas>
Motivo del cambio: <razón acordada o referencia al motivo en propuesta.md>

## Añadidos

### FR-000 — Título corto
Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.

Escenario: <nombre>
- CUANDO <situación>
- ENTONCES <resultado>

## Modificados

### FR-000 — Título corto
<Requisito completo, con su nueva redacción.>
Motivo: <por qué cambia>

## Eliminados

### FR-000 — Título corto
Motivo: <por qué se retira>

## Renombrados

FR-000: <nombre anterior> pasa a <nombre nuevo>
```
