Escribe la política de integración en `docs/integration-policy.yaml` o donde el proyecto ya la guarde. Enumera las pruebas obligatorias (`required-tests`), las rutas que exigen revisión de una persona (`human-review-paths`) y los cambios que detienen siempre el trabajo (`blocking-changes`), como tocar una prueba ratificada o añadir una dependencia.

Añade a la CI un paso que la evalúe sobre el commit candidato y que falle si las pruebas o la aprobación son de otro commit.

Dime qué opciones de protección de rama tengo que activar en la plataforma del repositorio para que ese paso sea obligatorio.