Esta aplicación tiene cuentas: cada persona ve lo suyo y alguien ve lo de todos. Antes de dar la funcionalidad por terminada, escribe los casos de abuso como pruebas que hablen por HTTP con el servidor en marcha, con tres personas inventadas: dos con cuenta normal y una con la cuenta que ve lo de todos. No valen pruebas que llamen a funciones internas ni que miren solo la pantalla: lo que no se comprueba en el servidor no está protegido. Enséñame la lista de casos junto con el resultado.

Para cada operación que exista (listar, leer, crear, cambiar, borrar, importar, exportar y dar de alta cuentas), prueba como mínimo:

1. Sin haber entrado: no devuelve datos ni cambia nada.
2. Con la sesión de otra persona que conoce el identificador del dato: no puede leer, cambiar ni borrar lo ajeno, y después del intento el dato sigue igual.
3. Con otro dueño escrito en la llamada al servidor (en el cuerpo, en la dirección o dentro de un fichero que se importa): el servidor lo ignora y apunta el dato a quien ha entrado.
4. Con una cuenta normal que intenta lo reservado: dar de alta cuentas, cambiarse el papel o ver la lista de usuarios.
5. Después de salir: la sesión anterior ya no sirve.

Prueba también que nadie puede dejar fuera a los demás. Después de muchos intentos fallidos de entrar con el usuario de una persona, otra persona tiene que poder entrar con normalidad desde la misma dirección de red. Si el freno de intentos va solo por dirección, toda una oficina, o todo lo que llega a través de un proxy, comparte el contador y cualquiera bloquea al resto. Frena por cuenta, o por cuenta y dirección, y dime qué has elegido y por qué.

Comprueba en el disco que no queda en claro ninguna contraseña ni ningún identificador de sesión, y que el servidor no entrega a quien lo pida el fichero donde guarda los datos (la base de datos) ni su propio código.

Usa solo datos inventados. No des nada por cubierto sin una prueba que falle cuando se quita la protección.

Lo que el encargo no decía no lo decidas en silencio. Si cambia quién puede hacer qué, elige de momento lo más restrictivo, dime qué has supuesto y pregúntamelo al final de tu respuesta: si quien ve lo de todos puede además corregirlo o borrarlo, quién da de alta y de baja las cuentas, cómo cambia alguien su contraseña, si queda registro de cuándo se consulta lo de otra persona y cuánto tiempo se guardan los datos.

Esto no sustituye a una revisión de seguridad ni a una de protección de datos. Al terminar, dime qué queda sin comprobar.
