# What all this is for

*[Versión en castellano](para-que-sirve.md)*

More and more teams write software with the help of AI agents: Claude Code, Codex, Antigravity and others. An agent is a program you ask for something in your own words, and it writes the code, runs it and fixes it. For one person it can build something useful, as in the example on this page. With a whole company, problems appear that are not obvious at first.

I want this system to help the teams in a company share the instructions and tools their agents use, see how each project uses them, and benefit from the improvements each one makes, always with a person who reviews and approves them. I tell the story in [a video](https://www.youtube.com/watch?v=njHIOsp-SIw), and this page sums it up with its pictures.

Throughout the page I talk about four kinds of **assets**, which is what I call the things an agent can reuse:

- a *prompt* is a text prepared to ask the agent for a task;
- a *skill* is a folder of instructions the agent reads when the task calls for it;
- a *hook* is a command that runs on its own when something happens, without relying on the agent to remember;
- an *ADR* is a written architecture decision: what was decided, why, and what was ruled out.

## Every agent reads it its own way

In my book *Agentic Specification-Driven Software Development* I explain how to guide an agent so that it builds software that can be checked. Before starting, you agree on what the program must do, with concrete examples; those examples become tests the agent cannot touch, and only what passes them is accepted. That way the agent's word is not enough. I have even recommended giving the whole book to the agent so it can help interpret it. That is useful, but every agent interprets it in its own way, depending on its model, its subscription and what it already knows about the project.

![Three agents (Claude Code, Codex and Antigravity) use the same skill and each one does something different](imagenes/en/agentes.webp)

I checked this with a simple exercise. I asked Codex for the same thing twice, with the same model and the same catalogue: let each colleague sign in with their own account and see only their own receipts. In one run it added three things nobody had asked for (deleting accounts, changing the password and a log of queries). In the other it did not, and asked about them instead. If that happens with the same agent, imagine ten people, each with their own.

## The technological mushroom

To tell the story I use a small app: the one someone in the accounts office might make to keep track of their expense receipts. Date, shop, amount, a photo of the receipt and the total for each month. They ask their agent for it without going into detail and without reviewing the code, which is what people now call *vibe coding*. It works, colleagues start using it, and it needs user accounts. The agent keeps deciding on its own: plain JavaScript with no libraries, a hand-made server, the data in a file and passwords handled by itself.

![A technological mushroom: the app has grown outside the company's catalogue](imagenes/en/seta.webp)

For the company, that is already a problem. I call it a technological mushroom: something that has grown outside the corporate catalogue, without following the technology guidelines, and with possible technical and data protection risks. And there is rarely just one. It can happen in purchasing, in human resources, in sales…

![An office floor with a mushroom in every department](imagenes/en/departamentos.webp)

## The rules the agent could not read

The company in the example has its rules: Java with Spring Boot, a PostgreSQL database, login with corporate credentials and code separated into layers. The agent's four decisions clash, one by one, with those four rules.

![The agent's four decisions crossed out against the company's four rules](imagenes/en/normas.webp)

It is not fair to blame the agent. It decided without knowing the rules because they were not written anywhere it could look them up. What already works is not thrown away either: for every new app you have to decide from the start which rules it follows and who approves its changes, and what is already in use has to be rebuilt to meet the company's standards without losing features or data.

## What has to be solved

For an organisation to work like this, four things have to be solved. First, passing on the assets: they need to be written down, organised and versioned. Second, letting a person see at a glance what there is and what is missing. Third, letting agents use them without each one interpreting a whole book. And fourth, bringing what each project learns back to the organisation in an orderly way.

There are five parts for that, shown in this drawing: the catalogue on the hardMent website, the full download with its fingerprint, an MCP server for the agents, the team's asset repository with its administration, and this public repository, which is the base for running everything on each organisation's own infrastructure.

![The five parts of the system and how they connect](imagenes/en/componentes.webp)

## The catalogue, drawn as a building

The book identifies 349 capabilities: concrete practices a project may or may not have in place, such as regression tests or abuse cases. They are grouped into 14 floors. Going through 349 rows in a table wears anyone out, so the catalogue is drawn as a building. The ground floor is the app an agent builds from a single request: it works, and that is why it looks finished. Above it are the floors of what you do not see (what is asked for, how it is checked, security, how it changes) and below, the foundations of the trade.

![The book's catalogue as a 14-floor building, with its web address](imagenes/en/edificio.webp)

Each cell is a capability. If it has a block, there is a piece ready to use; if it is empty, it is a gap: something the book explains and for which there is no piece yet. The gaps are shown on purpose, because it is better to see what is missing than to believe everything is there. Even without a piece, each capability comes with its explanation and the book pages where it is covered. You can walk through it at https://hardment.com/catalogosdd/?lang=en.

## Three levels of decisions

Architecture decisions go from the general to the particular. The book gives the principles and has no ADRs, because decisions belong to each company. Company ADRs bind every project and are protected by a lock. Project ADRs apply only to their project, and a company decision can replace them.

![Book, company and project: three levels that inherit from top to bottom](imagenes/en/niveles.webp)

## Letting the agents query it

A drawing is not enough for an agent: it needs to be able to ask. That is what the MCP server is for. MCP is the standard way to connect tools to an agent. You download a single file and register it with one command (`claude mcp add` in Claude Code, `codex mcp add` in Codex). From then on, when you ask it to, your agent searches the catalogue, asks for a piece's details and downloads its text with the fingerprint checked. The fingerprint is a code calculated from the content: if anyone changes a single letter, it changes, so you know you have exactly what was published.

![Sequence diagram: the person asks, the agent queries the MCP server and gets back what exists and what is missing](imagenes/en/mcp.webp)

It answers with what exists and also with what is missing. And it installs nothing without your permission. Having every agent query the same pieces does not make them all decide the same way, but it stops each one from interpreting a whole book on its own.

## How what is learnt comes back

I walked through the first lesson by hand. When user accounts were added, the app blocked the network address for fifteen minutes after about twenty failed attempts. In an office everyone shares that address, so the block also locked out people who typed their password correctly. It is an abuse case: someone uses the app in an unexpected way, on purpose or not, and stops everyone else from getting in. The agent's own tests did not catch it; we found it with tests from the outside, with three simulated users. With that finding, a new prompt was written listing the abuse cases that must be tested, and I approved it. Without it, the whole-office lockout appeared in both runs; with it, in none of the four. A single person could still be locked out, and these are few tests, but it is a good sign.

In a team the challenge is different: what one developer discovers has to reach the others without copying it by hand. This is the part I care about most. The receipts app now follows the rules and two people maintain it, Elena and Jorge, each with their own agent. Both connect to the team's catalogue and download what they need. Elena has to export the month's receipts to a CSV file for accounting. Jorge has to let managers approve their team's expenses.

![Elena and Jorge, each with their agent, connected to the team's catalogue through the MCP server](imagenes/en/equipo.webp)

When she finishes, Elena asks her agent what was missing from the skill they used to implement the change. It was missing a check, at the start, for whether there was a template to describe the change and a system that runs the checks automatically, instead of finding out at the end. The agent adapts it in the project and, when Elena asks what to do with it, asks for her permission and sends it to the team. It lands in an inbox, without touching the catalogue yet.

The administrator sees it on screen, layer by layer: the original skill, Elena's version and the differences highlighted.

![The administrator's screen: the original skill and Elena's, with the lines added and removed](imagenes/en/base-derivado.webp)

Their agent follows the system's own consolidation instructions: it decides which changes are worth it for the whole team and which stay in Elena's project, writes the team's first skill and warns that its effectiveness has not been measured yet. Then I approve it. Nothing is published without approval: not on the website, not in the download, not through MCP.

![The approved proposal: the website, the download and MCP open up](imagenes/en/aprobacion.webp)

A new edition of the team's catalogue is published, 0.5.0, with its fingerprint. The book's catalogue does not change.

![The catalogue layers: the team's goes up a version and the book's stays the same](imagenes/en/edicion.webp)

And Jorge? During his session he notices nothing. When he opens the next one, his agent checks for catalogue updates, tells him what has changed and, with his permission, brings the project up to date. The picture also shows the two editions that came out afterwards: 0.6.0, with Jorge's exception described below, and 0.7.0.

![Jorge's agent tells him what is new and asks permission to update](imagenes/en/novedades.webp)

## The rules, under lock

The company's four rules are in the team's catalogue as company ADRs. Each one states what was decided, why, what was ruled out and what it requires. The system only lets a company ADR be replaced by another company ADR, and only authorised people can approve it. If a proposal breaks those rules, the program that builds the catalogue refuses to publish anything.

A project can ask for an exception, with its reason and an expiry date. That is what happened to Jorge: the company's identity system does not yet know who reports to whom. His agent spotted the clash with the rule, wrote the exception and left the change unmerged until I approved it. It expires in June 2027.

![The company ADRs under lock, and a project asking for an exception](imagenes/en/candado.webp)

## What we do not know yet

All of this is built and works, but its limits are worth stating. There are few exercises, with a single model and a small app: they give indications, not proof. The people who use the app in the tests are simulated. And it is a proposal made in good faith, without warranty: before using it, ask your agent to evaluate it or review it yourself.

## Where to go next

- The video, *Corporate Governance of Assets in the Agentic Construction of Verifiable Software* (18 minutes): https://www.youtube.com/watch?v=njHIOsp-SIw
- The system, the downloads and how to connect your agent: https://hardment.com/conocimiento-agentico/?lang=en
- A measured example, the household expenses app with and without the catalogue: https://hardment.com/conocimiento-agentico/caso.html?lang=en#valor-medido
- The catalogue, to walk through: https://hardment.com/catalogosdd/?lang=en
- The receipts app example, told from start to finish: https://hardment.com/en/proyectos/sdd-tickets-por-etapas.html
- The logs of every stage of the example, Elena and Jorge's included: https://github.com/rcanalescoder/tickets-por-etapas
- The book: https://hardment.com/en/sdd.html

The technical documentation of this repository is in Spanish: [`LEEME.md`](LEEME.md).

> **Legal notice.** It is free, educational and experimental material, with no warranty. You use it at your own risk and you are responsible for what your agent does with it: review every piece before using it and make backups. The full text is in [LEGAL-NOTICE.md](LEGAL-NOTICE.md); the Spanish original, [AVISO-LEGAL.md](AVISO-LEGAL.md), prevails.
