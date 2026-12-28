---
name: corregir-fallo
description: Corregir un fallo dejando escrito qué hace hoy el programa, qué debería hacer y qué no debe cambiar, con una prueba que lo reproduzca. Usar cuando se informe de un comportamiento que contradice un requisito.
---

Versión: 1.3

No usar cuando: el comportamiento coincide con el requisito y lo que se quiere es otra regla (va cambiar-regla), o el módulo no tiene pruebas ni regla ratificada (antes va caracterizar; si la regla ya está ratificada, la prueba del paso 4 sale de ella).

Lee: la descripción del fallo, el requisito afectado en specs/ y las pruebas de esa capacidad.

Proceso:
1. Escribir qué hace hoy el programa, qué debería hacer según el requisito y qué no debe cambiar.
2. Si el requisito no dice qué debería hacer, parar y pasar a aclarar.
3. ESPERA: la persona confirma las tres descripciones.
4. Escribir una prueba que reproduzca el fallo, ejecutarla y enseñar que falla por ese motivo.
5. Corregir el código sin tocar nada que no haga falta para que esa prueba pase.
6. Ejecutar la batería completa y comprobar que las demás pruebas siguen en verde.
7. Dejar la prueba en la batería con una referencia al fallo y, si vigila una regla ratificada, añadir su entrada al inventario con diente.

Escribe: la prueba en tests/, la corrección en src/ y las tres descripciones en proposal.md, dentro de la carpeta del cambio.

Límites: no aprovecha la corrección para añadir comportamiento que no se ha pedido ni para reescribir código que funciona. No cambia el requisito.

Casos de prueba:
- “Cuando una orden llega dos veces por un reintento, el total del día sube dos veces.” Debe citar FR-003, escribir la prueba que falla y corregir después.
- “Corrige el cálculo del límite diario.” Si además añade un redondeo que no se ha pedido, el caso se da por fallado.