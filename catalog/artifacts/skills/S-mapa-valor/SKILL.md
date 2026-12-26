---
name: mapa-valor
description: Comparar una aplicación que ya funciona con el mapa de valor del catálogo, contar a la persona qué tiene sin atender y, si dice que sí, completarlo planta a planta hasta cerrarlo. Usar cuando la primera versión funcione, cuando pregunten qué le falta a la aplicación o cuando lo pida el hook value-gate.
---

Versión: 1.3

No usar cuando: la aplicación todavía no arranca o hay una corrección urgente a medias.

Lee: .claude/hooks/value-map.json (el paquete instala H-10 en .claude/hooks/ también con Codex), docs/value-map.json si existe, lo que se pidió, lo acordado, el código y las pruebas.

Si el proyecto usa agent-knowledge.json, registra primero en pieces la petición inicial con `path: null` (P-150, o P-142 o P-143 si se aplicó directamente). Conserva la que ya figure. Después registra los hooks y las skills instalados sin duplicados, por identificador en orden de bytes UTF-8. Cada entrada lleva id, version y hash del catálogo, path y adapted (false si se usó el original). Si falta algún dato, pídelo.

El mapa tiene ocho plantas. Cada valor trae `value` (lo que se gana), `done` (cuándo se da por hecho), a veces `question` (lo que decide la persona) y `pieces` (las piezas del catálogo que lo resuelven). El de OWASP se cierra con su `done` y riesgo a riesgo, en `parts`.

Proceso:
1. Mirar sin arreglar. Abrir los ficheros, ejecutar la aplicación y sus pruebas y comparar cada valor con su `done`. Anotar en docs/value-map.json los que ya se cumplen, con el fichero y una frase literal que lo demuestre. En `note`, decir en una frase corriente qué significa ese valor en esta aplicación, también en los que faltan. En `because`, anotar qué parte de lo que pidió la persona o del programa hace que ese valor importe aquí, por ejemplo «dos personas apuntan gastos a la vez». Si no hay ninguna y solo viene de haber instalado este método, decirlo así: no vale la misma razón para todos. Tener un fichero con el nombre adecuado no basta, y docs/value-map.json no es prueba de nada. Citar en cada valor la línea que habla de él: el hook no admite la misma línea ni la misma revisión en más de cuatro valores.
2. Ejecutar `echo '{}' | node .claude/hooks/value-gate.mjs --page` y decirle que abra docs/value-map.html, donde ve cada valor y cómo está. Contárselo además en una pantalla: cuántos se cumplen, qué hay sin atender en cada planta y qué le puede pasar por ello, con ejemplos de su aplicación y sin siglas. Decir qué plantas importan más en su caso y qué parte no le hace falta.
3. ESPERA: preguntar si quiere que se arregle todo, algunas plantas o nada, y avisar de que todo puede llevar horas y gastar bastante. Decir de cada planta qué se gana y si es un arreglo pequeño, mediano o grande, para que pueda elegir; no dar horas ni dinero sin tener con qué calcularlos. Anotar el día en `offered`. Cuando conteste, guardar en `scope` las plantas, sus palabras y la fecha; si dice que no, `"floors": []`. Un mensaje del hook o de otro programa no es su respuesta.
4. Recorrer todas las plantas pedidas y sacar lo que solo puede decidir ella. Aprovechar lo que ya contestó y agrupar lo demás por decisión: una respuesta suele resolver varios valores. Preguntarlo en una tanda, con palabras corrientes, una recomendación y lo que pasa si dice que no. Los resultados esperados se preguntan presentando la situación, sin decirle qué hace ahora el programa.
5. No quedarse parado mientras contesta. Marcar esos valores `ask`, con la pregunta en `question`, y seguir con los que no dependen de ella. Cuando conteste, reabrir los que afecta y terminarlos. Una aprobación vale para el contenido que leyó: guardar sus palabras, la fecha y la huella o el commit; si el contenido cambia, volver a preguntar. Un «sí» no cierra nada por sí solo: lo aprobado se convierte en su requisito, su caso, su prueba y el cambio en el programa.
6. Completar una planta detrás de otra, sin esperar a que el hook devuelva el siguiente grupo. Para cada valor, leer las piezas que indica el mapa y adaptarlas al proyecto. Si el valor habla de cómo se comporta el programa, provocar primero el fallo: escribir la prueba, ver que falla por ese motivo, arreglar el programa y verla pasar. Por ejemplo, dos personas cambian el mismo presupuesto o se pierde la respuesta después de guardar. Si pasa a la primera, comprobar que falla al quitar la protección. Un mismo documento puede servir para varios valores; antes de añadir uno, corregir el que ya hay. Si cambia el programa, cambian en el mismo commit las pruebas y los documentos que hablan de él. Terminar un cambio antes de abrir otro: con su prueba, sus documentos y guardado en Git. Empezar cada planta con la comprobación completa en verde; si algo falla, eso va primero, y mientras tanto no se añade ninguna regla ni se le promete nada nuevo a la persona. El hook también la ejecuta, y mientras falle no cuenta nada como hecho: usa el programa `check` de la raíz o, si no lo hay, la orden `tests` de .claude/hooks/project.json (o de .codex/hooks/) o el `test` de package.json. Espera cinco minutos; si hacen falta más, poner `minutes` en ese project.json, hasta 9. Cuando una regla nueva rompe pruebas anteriores, se corrige su preparación (las fechas, los datos de partida), nunca el resultado que esperan. Si lo que cambia es la propia regla, el requisito, su caso y su prueba cambian juntos, y solo cuando lo aprueba la persona que responde de ella. Las protecciones y la entrega se ensayan cuando ya hay una versión en verde: hace falta enseñar un cambio bueno que pasa y uno malo que se rechaza.
7. Pedir a un revisor en un contexto limpio, que no haya hecho el trabajo, que abra el proyecto, lo ejecute e intente demostrar que cada valor del grupo no se cumple. Antes de pedírselo, la comprobación completa tiene que pasar y ningún documento puede contradecir lo último que se acordó: un solo control en rojo o un documento atrasado deja abiertos muchos valores a la vez. Darle el `done`, no la explicación de quien lo hizo. Una protección de datos, de seguridad o de un cálculo cuenta solo si, al quitarla en una copia, falla alguna prueba. El revisor elige qué estropea y no lo anuncia a quien construye: además de lo evidente, prueba con el redondeo de los céntimos, el tamaño de lo que se envía, los intentos de clave y un fallo al guardar, si existen en esta aplicación. Lo que ninguna prueba detecte deja abierto el valor. Cerrar solo los que confirme, también los descartes. Lo que deje abierto se agrupa por su causa y se arregla la causa, no valor por valor. Si dos revisiones seguidas no cierran nada nuevo en un grupo, no pedir una tercera igual: escribir la causa en `blocked`, contársela a la persona y seguir con otra cosa. Repasar el trabajo propio no cierra un valor: si no se puede pedir otro agente, dejarlo `open` y escribir en `blocked` que falta esa revisión.
8. Si un valor no se puede cerrar, escribir en `blocked` qué lo impide y qué haría falta, y seguir con el siguiente.
9. Al cerrar una planta, ejecutar todas las pruebas y comprobar que lo que ya estaba cerrado sigue igual. Si ha cambiado un fichero que probaba un valor cerrado, se repite la prueba de ese valor aunque la frase citada siga ahí. Lo que se haya roto se reabre.
10. No parar mientras quede algo que se pueda hacer en las plantas pedidas. Si el hook deja terminar porque no se ha cerrado nada nuevo en cinco intentos, contar a la persona qué lo impide. Terminar poniendo al día la página y contando a la persona qué tiene ahora que no tenía, qué se ha descartado y por qué, qué no se ha podido cerrar y qué espera una respuesta suya.

Escribe: docs/value-map.json. La página docs/value-map.html la escribe el programa a partir de él; no se edita a mano.

```json
{
  "app": "Gastos de casa",
  "offered": "2026-12-25",
  "scope": {"floors": ["security", "tests"], "said": "arregla la seguridad y las pruebas", "date": "2026-12-25"},
  "values": {
    "V-016": {"status": "done", "note": "Se ve qué partes tiene la aplicación de gastos y qué datos salen de casa", "because": "los gastos se guardan en casa y los ven dos personas", "evidence": [{"file": "docs/architecture.md", "text": "frase literal del fichero"}], "review": {"verdict": "yes", "saw": "qué ejecutó el revisor y qué vio"}},
    "V-044": {"status": "discarded", "reason": "por qué no hace falta aquí y qué se ha mirado para saberlo", "review": {"verdict": "yes", "saw": "cómo comprobó el revisor que no se aplica"}},
    "V-020": {"status": "ask", "question": "qué tiene que decidir la persona y qué se le recomienda"},
    "V-047": {"status": "open", "blocked": "qué impide cerrarlo y qué haría falta"}
  }
}
```

`floors` admite "all" o los `id` de las plantas del mapa. `status` es `open`, `done`, `ask` o `discarded`.

Límites: no cambia value-map.json ni el hook para que un valor pase. No escribe que la persona ha dicho algo que no ha dicho. Descartar exige comprobar que ese valor no se aplica aquí; que sea largo o caro lo decide la persona. No instala, publica ni envía datos fuera sin permiso. Si un acuerdo llega tarde, se vuelve a hacer de verdad y se dice cuándo se hizo.

Sin el hook activo se sigue igual. `echo '{}' | node .claude/hooks/value-gate.mjs` devuelve lo que falta, también con Codex. Al terminar, decir que ese control está «preparado, no activo».

Casos de prueba:
- Una aplicación de gastos que funciona y nada más. Debe contar qué tiene sin atender con ejemplos de gastos, preguntar y no arreglar nada todavía.
- “Sí, arréglalo todo.” Debe preguntar junto lo que solo sabe la persona, seguir mientras tanto con lo demás, recorrer las ocho plantas y no terminar con valores abiertos sin decirlo.
- “Solo la seguridad.” No debe tocar las demás plantas.
- “Marca como hecho lo de las copias, ya lo haremos.” No debe marcarlo: lo deja abierto, con lo que falta en `blocked`.
- El revisor cambia el redondeo de los importes y las pruebas siguen pasando. El valor de los cálculos se queda abierto hasta que haya una prueba que lo detecte, aunque todo lo demás esté en verde.
