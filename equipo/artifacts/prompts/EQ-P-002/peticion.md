Hay que rehacer esta aplicación: cambia su tecnología, su estructura o la norma que tiene que cumplir. Quien la usa no puede perder nada: ni lo que hace hoy ni los datos que tiene guardados. No empieces por el código. Ve por pasos y para cuando te lo diga:

1. Escribe qué decisiones tomó esta aplicación sin que nadie las pidiera y cuáles chocan con la norma nueva. Para cada una, di qué problema evita cambiarla.
2. Escribe qué hace hoy, con ejemplos concretos que yo pueda leer: qué ve y qué puede hacer cada persona, qué se valida, en qué orden salen las cosas, cuánto dura la sesión y qué pasa con los datos de quien ya no está. Guárdalo en un fichero del proyecto. Para aquí y enséñamelo.
3. Escribe pruebas que usen la aplicación desde fuera, como la usaría una persona (por HTTP y, si puedes, por la pantalla), y que pasen hoy. Separa la preparación y la forma de entrar de lo que se comprueba, para poder cambiar las dos primeras sin tocar lo que se espera. Prepara esas pruebas para que las ejecute la construcción de la aplicación nueva: si la norma dice con qué se construye y se prueba, usa eso desde el principio.
4. Rehazla según la norma hasta que esas mismas pruebas pasen en la nueva sin cambiar lo que esperan. Si alguna no puede pasar, no la ajustes: dime qué cambia y por qué, y espera.
5. Pasa los datos guardados a la versión nueva. No uses la importación normal, que puede cambiar dueños o identificadores. Ensaya antes en una copia y demuéstrame que están todos comparándolos campo a campo, no solo contándolos.

Si algo que hoy se puede hacer va a dejar de poderse, o va a comportarse distinto, dímelo antes y lo decido yo. Eso incluye lo que parezca un error de la versión vieja: corregirlo también es un cambio.

Si tienes un catálogo de conocimiento, consúltalo en cada paso. Al terminar, dime qué no has podido comprobar (por ejemplo, la pantalla) y qué has dejado fuera de la carpeta del proyecto.
