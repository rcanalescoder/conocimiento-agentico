# Conocimiento agéntico de hardMent

*[English version](README.en.md)*

> **Qué es: un estudio y una propuesta experimental, no un producto para producción.** Puedes usarlo como base para construir tu propio sistema, revisándolo y adaptándolo tú. Si buscas una propuesta comercial a partir de él, [escríbenos](https://hardment.com/#contacto).

> **Aviso legal: léelo antes de usar este repositorio.** Es material gratuito, educativo y experimental, sin garantía. Lo usas bajo tu responsabilidad y respondes de lo que tu agente de IA haga con él. Revisa cada pieza antes de usarla, sobre todo los hooks y las skills, que pueden hacer que tu agente ejecute órdenes en tu ordenador, y haz copias de seguridad. Clonar, descargar o usar este material supone aceptar el [aviso legal completo](AVISO-LEGAL.md) ([in English](LEGAL-NOTICE.md)). Si no estás de acuerdo, no lo uses.

Cuando una persona programa con un agente de IA (Claude Code, Codex, Antigravity…), el agente toma decisiones por su cuenta. Cuando lo hace un equipo entero, cada agente decide a su manera, nadie le ha contado las normas de la empresa y lo que aprende un programador no llega a los demás. Este repositorio es mi propuesta para ordenarlo: un catálogo común con los textos, instrucciones y decisiones de arquitectura que reutilizan los agentes, que todos consultan del mismo modo, y un camino para que las mejoras de cada proyecto vuelvan al equipo después de que una persona las revise y las apruebe.

![El catálogo del libro dibujado como un edificio de 14 plantas](imagenes/es/edificio.webp)

**Lo cuento en [un vídeo de 18 minutos](https://www.youtube.com/watch?v=FJ61B7e0WhI) y, con calma y con sus imágenes, en [Para qué sirve todo esto](para-que-sirve.md).**

## Qué hay aquí

El catálogo que sale del libro y el del equipo de ejemplo, con sus 349 capacidades y las piezas que las cubren. El programa que lo genera y comprueba que todo lo publicado está aprobado. Un servidor MCP, que es la forma estándar de conectar herramientas a un agente: con él tu agente busca en el catálogo, descarga piezas, se entera de las novedades y, si tú le dejas, propone una mejora. La administración del equipo: el buzón de propuestas, la pantalla donde el administrador compara una mejora con la pieza de partida, y las versiones publicadas, que ya no se pueden cambiar. Y las páginas web que se publican en hardMent.

Puedes usarlo tal cual o como base para montar el catálogo de tu organización con tus propios activos, en tu propia infraestructura.

## Un ejemplo de lo que cambia

Cuando pides una aplicación, el agente resuelve lo que has pedido, pero no siempre te avisa de lo que has olvidado: las copias de seguridad, los permisos o qué ocurre si dos personas corrigen el mismo dato. El catálogo reúne esas cuestiones en un [mapa de valor](https://hardment.com/conocimiento-agentico/mapa-de-activos.html?lang=es). La petición de inicio (`P-150`) hace que el agente lo compare con tu proyecto, te enseñe lo que falta y te pregunte si quieres completarlo.

Lo medimos con una aplicación para llevar los gastos de casa. Estos son los valores conseguidos, de 118 que se pueden comprobar en un proyecto:

| | Petición ingenua | Con el catálogo | Si además insiste un revisor |
| --- | ---: | ---: | ---: |
| Claude | 2 | 47 | 68 |
| Codex | 5 | 31 | 60 |

Es una sola ejecución por agente, de diciembre de 2026, con la edición 1.0.29; las posteriores no se han medido. El [ejemplo completo](https://hardment.com/conocimiento-agentico/caso.html?lang=es#valor-medido) explica qué mejoró, qué faltó, por qué y cuánto costó.

## Por dónde empezar

Si solo quieres verlo, entra en https://hardment.com/conocimiento-agentico/?lang=es (el sistema y cómo conectar tu agente) y en https://hardment.com/catalogosdd/?lang=es (el catálogo para recorrerlo). El ejemplo completo, una aplicación de tickets de gastos que pasa de una persona a una empresa, está contado en https://hardment.com/proyectos/sdd-tickets-por-etapas.html, y los registros de sus etapas 0 a 3 y 5 en https://github.com/rcanalescoder/tickets-por-etapas.

**Antes de instalar el servidor MCP, lee [`SEGURIDAD.md`](SEGURIDAD.md).** Es un programa que se ejecuta en tu ordenador con tus permisos: instalarlo es un riesgo que asumes tú, y protegerlo es tarea tuya. Ahí se explica qué lee, qué escribe y a qué se conecta, y cómo comprobar el fichero, fijar versiones y ejecutarlo con los permisos mínimos.

Si quieres instalarlo o montar el tuyo, sigue [`LEEME.md`](LEEME.md). Las instrucciones para trabajar con un agente sobre este repositorio están en [`AGENTS.md`](AGENTS.md).

## El libro

Todo sale del libro «Desarrollo agéntico de software basado en especificaciones», de Roberto Canales Mora: [página del libro](https://hardment.com/sdd.html), [Leanpub](https://leanpub.com/desarrollo-agentico-de-software-basado-en-especificaciones), [Amazon, tapa blanda](https://www.amazon.es/dp/B0HSTFV5LC) y [Amazon, Kindle](https://www.amazon.es/dp/B0HP67JBVX).

Licencia MIT, en [castellano](LICENCIA.md) y en [inglés](LICENSE).

El aviso legal completo está en [`AVISO-LEGAL.md`](AVISO-LEGAL.md), que es el que vale, y en inglés en [`LEGAL-NOTICE.md`](LEGAL-NOTICE.md).
