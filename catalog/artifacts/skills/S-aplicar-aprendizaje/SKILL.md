---
name: aplicar-aprendizaje
description: Llevar cada aprendizaje pendiente de docs/aprendizajes.md al sitio donde cambia el comportamiento del proyecto (una regla, un hook, una comprobación de la CI, una skill o una prueba) y marcarlo como aplicado o descartado. Usar al cerrar una tanda de cambios y cuando un mismo fallo aparezca por segunda vez.
---

Versión: 1.0

No usar cuando: el hallazgo todavía no está apuntado (antes va cierre) o lo que hay que cambiar es una regla del producto (va cambiar-regla o proponer-cambio).

Lee: docs/aprendizajes.md, CLAUDE.md, .claude/, scripts/, .github/workflows/ci.yml y el cambio del que salió cada hallazgo.

Proceso:
1. Listar las entradas de docs/aprendizajes.md que siguen en estado “pendiente”.
2. Proponer un destino para cada una. Lo que vale en cualquier tarea va a una regla de CLAUDE.md. Lo que no admite fallo va a un hook o a un permiso. Lo que se puede comprobar con un script va a la CI. Lo que es un procedimiento va a una skill, con mantener-skills. Lo que es una regla del producto que no se probaba va a una prueba, con diente.
3. Explicar con el fallo original por qué ese destino lo habría evitado. Si no lo habría evitado, buscar otro o proponer descartar la entrada.
4. ESPERA: la persona aprueba cada destino o descarta la entrada con su motivo.
5. Aplicar cada cambio en su propio commit y comprobarlo con el caso del que salió.
6. Marcar la entrada como “aplicado”, con el destino y el commit, o como “descartado”, con el motivo.

Escribe: el destino de cada aprendizaje (CLAUDE.md, .claude/, scripts/, la CI o tests/) y el estado de la entrada en docs/aprendizajes.md.

Límites: no borra entradas. No añade a CLAUDE.md una regla que solo sirve para una tarea. No da por aplicado un aprendizaje sin el commit que lo aplica.

Casos de prueba:
- “El agente olvidó dos veces probar el céntimo que hace pasar del límite.” Debe proponer llevarlo a casos-limite con mantener-skills, y no a CLAUDE.md.
- “Hay doce entradas pendientes y ninguna con destino.” Debe proponer un destino o el descarte para cada una y no marcar ninguna antes de la aprobación.