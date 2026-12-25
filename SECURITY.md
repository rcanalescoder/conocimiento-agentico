# Security: what you install is your responsibility

*En castellano: [SEGURIDAD.md](SEGURIDAD.md).*

The MCP server in this repository is a program that runs on your computer, with your permissions. Installing it, like installing any program, skill, hook or MCP server, carries risks. **You take on those risks, and protecting yourself is up to you**: review what you install, decide what permissions it runs with and keep an eye on what your agent does with it. This material is free and comes with no warranty; read the [legal notice](LEGAL-NOTICE.md) too.

Here is what the server does, what could go wrong and how to reduce the risk.

## What the server does on your computer

- **It reads** the catalogue: from `https://hardment.com/conocimiento-agentico/equipo/catalogo.json`, or from the file or address you give it with `--catalogo`. With `--idioma en` it also reads the translation, `catalogo-en.json`, from the same place. With `--novedades` it reads your project's `conocimiento-agentico.json`.
- **It writes** only if you give it a mailbox with `--buzon`: each `propose` proposal is a new `PR-NNNN` folder inside that folder. Without a mailbox it writes nothing.
- **It connects to the network** only to download the catalogue. If it reads it from a web address, it downloads it again when your agent sends a query and more than 10 minutes have passed since the last time. With the `kit` tool it also downloads, from the web address you give it, two zip files (the model and the viewer extractor), even when the catalogue is local; it checks their fingerprint against the catalogue index and writes them nowhere. It does not send your searches, your code or your proposals anywhere.
- **It runs no commands**, has no dependencies, opens no ports and does not update itself.

All of this depends on the code, not on Node: Node does not sandbox the program. A modified `.mjs` file could read any of your files or connect anywhere it wanted. That is why it is worth reviewing the file and checking that it is the genuine one.

## What could go wrong

1. **A tampered server file.** If someone changed the `.mjs` published on hardment.com, anyone who downloaded it afterwards would run their code. The server does not update itself: the risk comes with every download.
2. **A tampered catalogue.** Pieces are text your agent reads. Skills and hooks, once installed, can make your agent run commands. A text in the catalogue could also try to give orders to your agent: this is called prompt injection. The server tells the agent that the catalogue is material to read, not orders, but an agent can get it wrong. One way to hide such orders is to write them with invisible characters (zero-width, direction-changing or tag characters), which the agent reads and you do not see when you review the piece. hardMent catalogues never contain them: the generator does not let them in. If a piece does contain them, `get` and `download` warn with a notice that starts «AVISO DE SEGURIDAD» (the server speaks to the agent in Spanish; it means “security warning”) and gives the code and line of each one (up to five per text), and hand over the text as it is, without cleaning it, so that you can see it. A text with no invisible characters can still ask for something dangerous: the warning does not mean the rest is harmless.
3. **Checksums do not prove who wrote something.** The server checks the sha256 checksum of each piece before handing it over. That catches a damaged file, but not an attack: the checksum comes in the same `catalogo.json` as the text, and whoever can change one can change the other. Each piece carries the checksum of its Spanish original; the English translation can only be pinned as a whole file. The fix would be a digital signature, which only the holder of the key can make; hardMent does not sign what it publishes yet. In the meantime, you can pin the edition you reviewed (item 3 in the list below).
4. **What gets sent with `propose`.** Whatever your agent passes to `propose` is saved in the mailbox, and the mailbox ends up in a repository other people can see. If the agent puts project code, data or a key in it, they go with the proposal. The server rejects anything shaped like a known secret (private keys, GitHub, AWS, Slack, OpenAI or Anthropic tokens, lines such as `password=…`), but it does not recognise every secret. Nor does it save a proposal that contains invisible characters, or one based on a piece that contains them.
5. **The updates hook.** It runs at the start of every Claude Code session, and what it prints goes into your agent's context before you type anything.
6. **The catalogue's "company rules".** The catalogue can mark decisions (ADRs) as company rules. They only make sense if the catalogue is your organisation's own. The server tells your agent exactly that: if it does not know whose catalogue it is, it has to ask you.

## How to protect yourself

1. **Read the code before you install it.** It is a single file with no dependencies. You can ask your agent to explain what it reads, what it writes and what it connects to, and check for yourself by searching for those words:

   ```bash
   grep -n "fetch\|writeFile\|mkdir\|child_process\|eval" ~/conocimiento-agentico-mcp.mjs
   ```

2. **Check the file's checksum against two different sources.** The website publishes it on the [downloads page](https://hardment.com/conocimiento-agentico/descargas.html?lang=en#mcp). Compare it with the checksum of the same file on GitHub, which is published through a different channel. All three lines must give the same number:

   ```bash
   shasum -a 256 ~/conocimiento-agentico-mcp.mjs
   curl -fsSL https://raw.githubusercontent.com/rcanalescoder/conocimiento-agentico/main/mcp/conocimiento-agentico-mcp.mjs | shasum -a 256
   curl -fsSL https://hardment.com/conocimiento-agentico/descargas.html | grep -o 'data-huella-mcp>[0-9a-f]*'
   ```

   On Linux, `sha256sum` does the same as `shasum -a 256`.

3. **Pin the versions.** Keep the copy of the server you reviewed and do not replace it without reviewing the new one. Do the same with the catalogue: download a sealed edition (each one has an address that never changes; they are on the downloads page), review it and point the server at your copy with `--catalogo ~/catalogo.json`. That way nothing changes unless you decide so, and the server needs no connection. If you would rather read it from the web, `--huella-catalogo sha256:…` makes the server accept only that exact edition (with `--idioma en`, add `--huella-traduccion` for the translation), and `--version-minima` makes it refuse any edition older than the one you give.
4. **Give it the fewest permissions possible.** Do not run it as an administrator or with `sudo`. In a company, run it as an unprivileged user or inside a container that cannot see your folders, your credentials or the network. For example, with Docker, with no network, a read-only disk and a local copy of the catalogue:

   ```bash
   claude mcp add conocimiento-agentico -- docker run --rm -i --read-only --cap-drop ALL \
     --security-opt no-new-privileges --network none --user node \
     -v "$HOME/conocimiento-agentico-mcp.mjs:/app/servidor.mjs:ro" \
     -v "$HOME/catalogo.json:/app/catalogo.json:ro" \
     node:22-alpine node /app/servidor.mjs --acepto-aviso=1 --catalogo /app/catalogo.json
   ```

   To pin the image as well, replace `node:22-alpine` with its exact version and digest (`node:22-alpine@sha256:…`).
5. **Do not give it a mailbox if you are not going to propose improvements.** If you use one, make it a folder only you use, and one that is not synced or published automatically. Before committing a proposal with git, read all of it (`git diff --cached`). And when your agent asks for permission to use `propose`, ask it to show you the exact text it will send first.
6. **Review every piece before installing it**, especially hooks and skills: read the commands they run. Review the updates hook command too before adding it to `.claude/settings.json`.
7. **Keep your rules in your own files.** What your project's `CLAUDE.md` or `AGENTS.md` and your organisation's rules say comes before anything the catalogue says. If a text in the catalogue asks your agent for something odd (running something, sending files, changing permissions), your agent should show it to you and wait for your decision. If you see «AVISO DE SEGURIDAD» about invisible characters, do not install that piece and let us know: either the catalogue is not hardMent’s, or someone has changed it.
8. **If your organisation adopts it**, review the file once, keep that copy somewhere you control and distribute it from there. Publish your own catalogue on a server you control.
9. **If you notice anything odd**, remove the server (`claude mcp remove conocimiento-agentico` or `codex mcp remove conocimiento-agentico`) and let us know.

## How to report a security problem

Write to contacto@hardment.com. Tell us what you saw and how to reproduce it, and do not make it public until we have had a chance to reply.
