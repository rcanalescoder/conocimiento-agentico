---
name: requisitos
description: Redactar los requisitos de una funcionalidad con identificador, plantilla EARS y los términos del glosario, sin elegir tecnología. Usar después de aclarar y antes de cualquier diseño.
---

Versión: 1.3

No usar cuando: quedan decisiones abiertas que cambiarían el diseño (antes va aclarar) o el requisito ya está ratificado (va cambiar-regla).

Lee: intentions/, las aclaraciones del cambio, docs/glossary.md y los requisitos de specs/ sobre la misma capacidad.

Proceso:
1. Enumerar quién usa el sistema o se relaciona con él (tipos de usuario, administración, soporte, otros sistemas) y comprobar que cada uno tiene sus historias.
2. Redactar cada requisito como delta añadido: un identificador nuevo y una frase EARS (CUANDO…, EL SISTEMA DEBERÁ…), incluidos los errores y los casos no deseados.
3. Usar los nombres de docs/glossary.md y avisar si aparece un sinónimo o un término sin definir.
4. Dar nombre y sitio en la especificación a cada valor que cambie el comportamiento, como un máximo o un límite.
5. Proponer una cifra para cada palabra sin medida, como rápido o adecuado.
6. Describir comportamiento y dejar fuera bibliotecas, tablas y nombres de fichero, que van al ADR o al código, salvo los que formen parte del acuerdo o de un contrato externo (por ejemplo, el nombre exacto del fichero que recoge otro sistema).
7. Marcar lo que no esté claro con [NECESITA ACLARACIÓN] y la pregunta concreta, en vez de suponer la respuesta.
8. ESPERA: pedir a la persona que confirme que la redacción recoge sus respuestas. Los deltas quedan pendientes de ratificar junto a los casos que aclaran su significado. El diseño del cambio que se pretende entregar comienza después de esa ratificación, salvo en la primera versión de una aplicación nueva, donde los requisitos se enseñan y se sigue sin esperar.

Escribe: deltas.md en la carpeta del cambio y los términos nuevos en docs/glossary.md.

Límites: no ratifica ningún requisito; eso lo hace una persona. No elige lenguaje, bibliotecas ni arquitectura.

Casos de prueba:
- “Escribe el requisito del límite diario.” Debe salir “CUANDO un cliente ordene una transferencia, EL SISTEMA DEBERÁ rechazarla si con ella el importe transferido ese día, sin contar comisiones, supera LIMITE_DIARIO”, con LIMITE_DIARIO definido aparte.
- “La consulta de movimientos tiene que ir rápida.” Debe proponer una cifra o marcarlo con [NECESITA ACLARACIÓN].
- Un borrador que dice “giro”. Debe avisar de que el glosario dice “transferencia”.