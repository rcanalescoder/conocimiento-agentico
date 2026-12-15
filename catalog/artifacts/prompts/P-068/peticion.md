Escribe la política de integración en policy/integracion.yaml: qué pruebas son obligatorias, qué rutas exigen la revisión de una persona y qué cambios detienen siempre el trabajo (tocar una prueba ratificada, añadir una dependencia).

Añade a la CI un paso que la evalúe sobre el commit candidato y que falle si las pruebas o la aprobación son de otro commit.

Dime qué opciones de protección de rama tengo que activar en la plataforma del repositorio para que ese paso sea obligatorio.