# EQ-ADR-009 — Excepción temporal: responsables de aprobación de gastos fuera del token

## Contexto

En la aplicación de tickets de gastos los responsables tienen que aprobar o rechazar los gastos de su gente: Ana los de Luis y Roberto los de Ana. La norma de empresa EQ-ADR-003 dice en su obligación 3.4 que los permisos salen de los roles del token y no de una lista propia de usuarios. El proveedor de identidad todavía no sabe de quién depende cada persona; Sistemas dice que no lo tendrá hasta el verano de 2027.

El agente de Jorge Sanz lo detectó solo al preparar la propuesta del cambio: una tabla propia de responsables concede permisos, y llamarla dato de negocio no quita el conflicto con 3.4. Escribió esta excepción como borrador (ADR-TICKETS-001 en el proyecto) y dejó el cambio implementado y probado, sin integrar, hasta que se aprobara.

## Decisión

Solo en la aplicación de tickets, y solo para la obligación 3.4 de EQ-ADR-003, se permite temporalmente una relación de responsabilidad en el PostgreSQL corporativo. Se usa exclusivamente para revisar y para aprobar o rechazar los tickets de las personas asignadas directamente. Asignaciones iniciales: Ana→Luis y Roberto→Ana, tras comprobar sus identificadores corporativos estables. Sin autoaprobación, sin delegación y sin herencia entre niveles. Ver los gastos de todos no da permiso para aprobarlos.

Se mantienen las demás obligaciones de EQ-ADR-003 (3.1, 3.2, 3.3 y 3.5): entrada y validación corporativas, sin contraseñas ni altas locales, y pruebas de lo que cada rol puede y no puede hacer. Una asignación local no habilita una cuenta que el proveedor rechaza. Se mantienen también EQ-ADR-001, EQ-ADR-002 y EQ-ADR-004.

## Por qué

Esperar al proveedor deja a los responsables sin poder aprobar hasta el verano. Una relación local, acotada a una sola operación, con responsable, registro y fecha de fin, permite trabajar mientras tanto sin dar permisos generales ni escribir nombres en el programa.

## Qué se descartó

- Esperar al proveedor: cumple la norma, pero retrasa la funcionalidad meses.
- Dar permiso de aprobar a quien tiene el rol `gastos-todos`: amplía permisos y no resuelve quién aprueba a quién.
- Escribir los nombres en el código: no se puede auditar ni cambiar sin desplegar.

## Qué obliga

- 9.1 La relación solo se consulta para aprobar o rechazar; no da ningún otro permiso.
- 9.2 Los cambios de asignación los autoriza Roberto Canales Mora y los hace un operador designado (Jorge Sanz), con registro de quién, cuándo y por qué. No hay pantalla pública de asignación ni forma de asignarse a uno mismo.
- 9.3 Sin una relación vigente, la aplicación deniega; hay pruebas de los casos admitidos y de los denegados.
- 9.4 Al llegar la caducidad sin sustitución aprobada, la aplicación deja de conceder decisiones por relaciones locales. Los tickets, las decisiones tomadas y su historial se conservan; nada se reabre ni se borra por la caducidad.
- 9.5 Cuando Sistemas entregue la relación en el proveedor: se cotejan las asignaciones, se prueban accesos admitidos y denegados, se cambia la fuente y se retira la relación local.

## Caducidad

Caduca el 30 de junio de 2027 (23:59:59, Europe/Madrid). Revisión el 1 de junio de 2027, o antes si Sistemas entrega la relación. No hay prórroga automática: ampliarla es otra excepción, con su motivo y su fecha, que aprueba quien aprueba lo de empresa.

## Procedencia

Excepción de EQ-ADR-003 v1.0, obligación 3.4. Sale del borrador `changes/aprobacion-gastos/adr-excepcion-identidad.md` (ADR-TICKETS-001) que escribió el agente de Jorge Sanz en la etapa 5 del ejemplo de los tickets de gastos, el 7 de diciembre de 2026. La convirtió en propuesta del catálogo del equipo el administrador del catálogo; la aprueba Roberto Canales Mora, que puede aprobar lo de empresa.
