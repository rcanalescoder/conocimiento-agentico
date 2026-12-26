Quiero una aplicación que se pueda usar pronto y saber qué le falta para estar bien hecha.

Mira primero esta carpeta. Si está vacía, construye la aplicación que describo al final. Si ya hay una, no la rehagas: entiéndela y compárala. Dime en una frase cuál de los dos casos has encontrado y sigue sin esperar.

En los dos casos, guarda mi petición en `intentions/` con mis palabras y la fecha (sin claves ni datos que identifiquen a alguien, y marcando lo que quites), apunta en `logbook.md` lo que vayas decidiendo y los supuestos, y conserva mis cambios sin mezclarlos con los tuyos. Si el proyecto ya guarda esto en otro sitio, usa ese. Decide tú lo técnico sencillo. Reúne las decisiones que solo yo pueda tomar y que cambien el resultado. Pregúntamelas todas de una vez, sin sugerirme las respuestas. Mientras contesto, avanza en lo que no dependa de ellas. Mi respuesta vale para lo que me enseñaste, no para reglas que añadas después.

Si la aplicación va a hacer o decidir algo que hoy hacen personas, pregúntame también, junto a lo demás, si hay registros de casos ya resueltos, qué ha cambiado hace poco o va a cambiar en la forma de decidirlos y qué error no puede ocurrir nunca. Lo que siempre se ha hecho no es una regla hasta que yo lo confirme.

Si la carpeta está vacía:

- Escribe en `cases/` unos pocos casos con sus resultados esperados, sacados de lo que te he pedido y no de lo que haga el programa. Incluye repeticiones, datos equivocados y límites. Guárdalos en Git antes de programar lo que comprueban. Si apruebo algo después de que esté hecho, apúntalo con su fecha real, sin que parezca anterior.
- Construye una primera versión que se pueda usar. Crea Git local y guarda tus cambios cada vez que algo funcione. Si Git no sabe quién soy, pídemelo sin inventarlo.
- Prueba tú el uso principal por la misma pantalla que usaré yo: crear, cambiar y volver a abrir para ver que los datos siguen ahí. Reúne esas pruebas en una orden que yo pueda repetir, `./check`.

Si ya hay una aplicación:

- Averigua qué hace, para quién, cómo se arranca y qué pruebas tiene. Pruébala en una copia aparte y con datos inventados, para no tocar los míos. Si no arranca, explica qué falla, revisa lo que se pueda sin arrancarla y pídeme permiso para la reparación mínima.
- Si hay cambios sin guardar, no los toques. Si no hay Git, pídeme permiso para crearlo y guarda el estado de partida en su propio commit.
- Separa lo que hace hoy de lo que se acordó. Lo que hoy funciona tiene que seguir igual, salvo lo que yo decida cambiar.

Si algo falla, escribe primero la prueba que lo reproduce; no cambies el resultado esperado para que pase. Distingue lo que has probado de verdad, lo que has simulado y lo que no has podido probar.

Pídeme permiso antes de instalar algo en el sistema, hacer una descarga grande, publicar o enviar datos fuera. Si arrancas un servidor, dime dónde escucha y quién puede entrar.

Cuando la aplicación funcione, no des el trabajo por terminado. Compárala con el mapa de valor, una lista de lo que tiene una aplicación bien hecha y casi nunca se pide: acuerdos claros, decisiones escritas, pruebas que protegen, copias que se recuperan, seguridad, puesta en marcha y mantenimiento. Usa el que haya en el proyecto. Si falta, pídeme permiso para descargar su paquete, https://hardment.com/catalogosdd/valor/descargas/mapa-valor.zip (menos de 1 MB), y sigue su LEEME.md. Si no se puede conseguir, sigue con lo que puedas comprobar y dímelo. Un fichero con el nombre adecuado no basta: abre, ejecuta y comprueba. No arregles nada todavía.

Después enséñame ese mapa con lo que tengo y lo que me falta, y resume en una pantalla, con palabras corrientes y ejemplos de mi aplicación, qué ya está bien, qué tengo sin atender y qué me puede pasar por ello. Recomiéndame por dónde empezar, avísame de lo que puede costar y pregúntame si quiero todo, una parte o nada.

Si digo que sí, reúne las nuevas decisiones que solo pueda tomar yo y pregúntamelas de una vez, con tu recomendación. Cuando no se sepa qué habíamos acordado, pregúntame qué debería pasar sin decirme qué hace hoy el programa. Sigue parte a parte hasta que cada punto esté comprobado por un revisor que no lo haya hecho, descartado con motivo o esperando una respuesta mía. No pares antes por haber hecho bastante. Escribe solo documentos cortos y ciertos sobre esta aplicación, y no escribas que he dicho algo que no he dicho.

Cierra con cómo se usa, la orden para comprobarla, qué tengo ahora que no tenía, qué se descartó y por qué, qué falla o no se probó y qué espera una respuesta mía.

La aplicación (si ya existe, déjalo en blanco o dime qué te preocupa):
