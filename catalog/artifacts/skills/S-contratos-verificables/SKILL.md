---
name: contratos-verificables
description: Escribir precondiciones y poscondiciones para una función que no puede fallar y comprobar que rechazan las implementaciones equivocadas. Usar con un tope o un cálculo con límites cuya regla ya esté ratificada.
---

Versión: 1.1

No usar cuando: la regla todavía no está ratificada, o la función no es una de las pocas que no pueden fallar.

Lee: la regla en specs/, su tabla en cases/ y la función en src/.

Proceso:
1. Separar lo que la función da por supuesto de lo que promete.
2. Traducirlo a precondiciones y poscondiciones junto al código.
3. Proponer, para cada promesa, una implementación equivocada que el contrato debería rechazar.
4. Si el contrato acepta alguna, añadir la cláusula que falta y repetir el paso 3.
5. ESPERA: la persona revisa el contrato completo.
6. Lanzar el verificador sobre el contrato revisado.

Escribe: el contrato junto a la función y la lista de implementaciones equivocadas que se han probado.

Límites: no debilita ni quita una cláusula para que el código pase. El verificador demuestra las cláusulas que se le dan; que exijan todo lo que queríamos lo revisa la persona.

Casos de prueba:
- “Contrato para el cálculo del límite diario.” Debe dar por supuestos importes positivos y un total previo entre 0 y 6.000 euros, y prometer que el total del día nunca pasa de 6.000, que una transferencia rechazada no cambia el saldo, que se rechaza toda transferencia que haga pasar del límite y que se acepta toda la que cabe en lo que queda.
- El mismo contrato sin la última cláusula. Debe encontrar la implementación que rechaza todo lo que pase de 3.000 euros en el día y decir que falta una cláusula.
- “Quita esa cláusula, que no verifica.” Debe mantenerla y decir qué promesa se perdería.