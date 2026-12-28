// .claude/hooks/watch-terminal.mjs
// Before a terminal command runs, asks for permission if it could change something ratified. If it cannot check, it blocks.
// It only reads the text of the command: if a script changes a ratified file that the command does not name, it does not see it.
// That is why what is ratified also has to be compared before each commit or in continuous integration.
// Reads from .claude/hooks/project.json: protected.folders, protected.files, approved, specifications.
// .claude/ and .codex/ are always protected, whether the list names them or not.
// It works in Claude Code and in Codex. Where the tool cannot ask from a hook (Codex), it blocks and the person runs the command by hand.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, posix, relative, resolve, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json. H-02 reads the same keys.
const FOLDERS = ['cases/', 'tests/protected/', '.claude/', '.codex/'];
const FILES = ['docs/constitution.md', 'tests/protected-tests.yaml'];
const INVENTORY = 'tests/protected-tests.yaml';
const SPECIFICATIONS = 'specs/';
const RATIFIED = /^\W*status\W+ratified(?![\w-])/im;
// If the entry starts with a header (between two "---", with or without a BOM), the status is read only there and only in column 0: an indented key (that of a nested block) or a line of the body does not count. Without a header, a line of the text is enough.
const isRatified = (text) => {
  text = text.replace(/^\uFEFF/, '');
  const header = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  if (!header) return RATIFIED.test(text);
  const field = /^status[ \t]*:.*$/im.exec(header[1]);
  return Boolean(field) && RATIFIED.test(field[0]);
};

// Commands that only read. Any other that names something protected asks for permission.
const READ_ONLY = /^(cat|less|more|head|tail|wc|ls|pwd|cd|pushd|popd|grep|rg|diff|cmp|stat|file|echo|printf|test|\[|true|false|shasum|sha256sum|jq|od|xxd|sort|uniq|cut|tr|nl|du|basename|dirname)$/;
// The Git ones that do not change the content of a file: add and commit record what is already written.
const GIT_READS_ONLY = /^(status|diff|log|show|blame|ls-files|add|commit)$/;
// Commands that change a lot at once without naming the files.
const GIT_ALL = /^(reset\s.*--hard|clean|stash(?!\s+(list|show))|(checkout|restore)\s(.*\s)?(\.|\*|:\/)(\s|$))/;
const CHANGERS = /^(rm|mv|chmod|truncate|find|sed|perl)$/;
const ALL = /^(\.|\.\.|\/|\*|\*\*|\.\/\*?)$/;

// Reads project.json from .claude/hooks/ (or .codex/hooks/). Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
  paths: [(v) => Array.isArray(v) && v.every(isPath), 'a list of relative paths, without ".."'],
  path: [isPath, 'a relative path, without ".."']
};
function readConfiguration(root, expected) {
  const values = {};
  const faults = [];
  let data = {};
  // The file goes in .claude/hooks/ or, if only Codex is used, in .codex/hooks/. If both exist, there is no telling which one rules.
  const claudePath = join(root, '.claude', 'hooks', 'project.json');
  const codexPath = join(root, '.codex', 'hooks', 'project.json');
  const both = existsSync(claudePath) && existsSync(codexPath);
  const path = existsSync(claudePath) ? claudePath : codexPath;
  const name = path === codexPath ? '.codex/hooks/project.json' : '.claude/hooks/project.json';
  if (both) faults.push('Both .claude/hooks/project.json and .codex/hooks/project.json exist: keep only one.');
  else if (existsSync(path)) {
    try {
      data = JSON.parse(readFileSync(path, 'utf8'));
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('must be an object');
    } catch (error) {
      data = {};
      faults.push(`${name} is not valid JSON (${error.message}).`);
    }
  }
  for (const [key, [type, fallback]] of Object.entries(expected)) {
    const [parent, child] = key.split('.');
    let value = data[parent];
    values[key] = fallback;
    if (child && value !== undefined) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) { faults.push(`${name}: the key "${parent}" must be an object.`); continue; }
      value = value[child];
    }
    if (value === undefined) continue;
    if (TYPES[type][0](value)) values[key] = value;
    else faults.push(`${name}: the key "${key}" must be ${TYPES[type][1]}.`);
  }
  return { values, faults: [...new Set(faults)] };
}

// Options that tell Git not to run the project's checks (its hooks). The text of the message (-m) does not count.
function saltaControles(texto) {
  const p = (texto.match(/(?:[^\s"']|"[^"]*"|'[^']*')+/g) || []).map((x) => x.replace(/["']/g, ''));
  let i = 1;
  for (; i < p.length && p[i].startsWith('-'); i++) {
    if (/^-c$/.test(p[i]) && /^core\.hookspath=/i.test(p[i + 1] || '')) return 'core.hooksPath';
    if (/^(-C|-c|--git-dir|--work-tree|--namespace)$/.test(p[i])) i++;
  }
  if (p[i] === 'config' && p.slice(i + 1).some((x) => /^core\.hookspath$/i.test(x)) && !p.slice(i + 1).some((x) => /^(get|--get)$/.test(x))) return 'core.hooksPath';
  if (!/^(commit|push|merge|rebase|am|pull)$/.test(p[i])) return '';
  const corta = p[i] === 'commit' || p[i] === 'am';
  for (let k = i + 1; k < p.length && p[k] !== '--'; k++) {
    if (/^--no-veri(f|fy)?$/.test(p[k])) return '--no-verify';
    if (corta && /^-[aeiopqsvz]*n/.test(p[k])) return '-n';
    if (/^(-[a-zA-Z]*[mFCct]|--(message|file|author|date|template|trailer))$/.test(p[k])) k++;
  }
  return '';
}

function block(reason) {
  console.error('Command blocked: ' + reason);
  process.exit(2);
}

// Only Claude Code lets a hook ask the person: it defines CLAUDE_PROJECT_DIR and its input carries no "turn_id" (only Codex sends it, even if it inherits the variable). Otherwise, what is protected gets blocked.
let canAsk = Boolean(process.env.CLAUDE_PROJECT_DIR);
// The folder the tool sends in the input, if there is no Claude Code variable.
let inputCwd = '';

// Splits the line into commands respecting quotes: inside single quotes nothing separates; inside double quotes only "$(" and the backtick separate, because what they hold is executed.
function splitCommands(texto) {
  const trozos = [];
  const pila = [];
  let actual = '';
  let comilla = '';
  const corta = () => { trozos.push(actual); actual = ''; };
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (c === '\\' && comilla !== "'") { actual += texto.slice(i, i + 2); i++; continue; }
    if (comilla === "'") { if (c === "'") comilla = ''; actual += c; continue; }
    // «$(» y la comilla invertida ejecutan lo que llevan dentro, también entre comillas dobles; dentro vuelve a valer todo.
    if (c === '$' && texto[i + 1] === '(') { corta(); pila.push({ t: '(', previa: comilla, n: 0 }); comilla = ''; i++; continue; }
    if (c === '`') { corta(); if (pila.length && pila[pila.length - 1].t === '`') comilla = pila.pop().previa; else { pila.push({ t: '`', previa: comilla, n: 0 }); comilla = ''; } continue; }
    if (comilla === '"') { if (c === '"') comilla = ''; actual += c; continue; }
    if (c === "'" || c === '"') { comilla = c; actual += c; continue; }
    const arriba = pila[pila.length - 1];
    if (arriba && arriba.t === '(' && c === '(') arriba.n++;
    if (arriba && arriba.t === '(' && c === ')') { if (arriba.n > 0) arriba.n--; else { comilla = pila.pop().previa; corta(); continue; } }
    const dos = texto.slice(i, i + 2);
    if (dos === '&&' || dos === '||') { corta(); i++; continue; }
    if (';|\n&'.includes(c)) { corta(); continue; }
    actual += c;
  }
  trozos.push(actual);
  return trozos;
}

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = realpathSync(process.env.CLAUDE_PROJECT_DIR || inputCwd || process.cwd());
  for (let d = from && existsSync(from) ? realpathSync(from) : start; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === start) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}

try {
  const event = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof event.cwd === 'string') inputCwd = event.cwd;
  if (event.turn_id !== undefined) canAsk = false;
  const command = (event.tool_input || {}).command;
  if (typeof command !== 'string') block('there is no telling which command is to be run.');
  const root = rootOf(event.cwd);

  const { values, faults } = readConfiguration(root, { 'protected.folders': ['paths', FOLDERS], 'protected.files': ['paths', FILES], approved: ['path', INVENTORY], specifications: ['path', SPECIFICATIONS] });
  if (faults.length) block(faults.join(' ') + ' Fix it by hand and try again.');
  const withoutSlash = (r) => posix.normalize(r.replace(/\\/g, '/')).replace(/\/+$/, '');
  const specifications = withoutSlash(values.specifications);
  const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const inventory = join(root, values.approved);
  const tests = existsSync(inventory)
    ? [...readFileSync(inventory, 'utf8').matchAll(/^\s*(?:-\s*)?(?:test|prueba):\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1])
    : [];
  // "cases/" is also looked for without its final slash, to catch commands such as "rm -r cases".
  const paths = [...new Set([...values['protected.folders'], ...values['protected.files'], specifications, '.claude/', '.codex/', ...tests].map(withoutSlash))];

  // Draft specifications can be changed. If it is not clear which file it is, it asks.
  function onlyDrafts(text) {
    const mentioned = text.match(new RegExp(escape(specifications) + '\\/?[^\\s"\';|&<>()]*', 'gi')) || [];
    return mentioned.length > 0 && mentioned.every((n) => new RegExp('^' + escape(specifications) + '\\/[\\w./-]+\\.\\w+$', 'i').test(n) && !n.includes('..')
      && !(existsSync(join(root, n)) && isRatified(readFileSync(join(root, n), 'utf8'))));
  }
  const named = (text) => paths.filter((r) => new RegExp('(^|[^\\w.-])' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w-])', 'i').test(text)
    && !(r === specifications && onlyDrafts(text)));

  // One line can hold several commands. Redirections to /dev/null and between outputs (2>&1) change nothing.
  const clean = command.replace(/\d*>&\d|&>\s*\/dev\/null|\d*>>?\s*\/dev\/null/g, ' ');
  const atRisk = new Set();
  // Inside a protected folder, any command that writes counts: "cd cases && rm x" does not name it when deleting.
  const here = event.cwd && existsSync(event.cwd) ? relative(root, realpathSync(event.cwd)).split(sep).join('/') : '';
  let inside = named(here);
  let loop = [];
  // Folder the command runs in (follows each "cd"; null if it cannot be known, for example with a variable).
  let folder = event.cwd && existsSync(event.cwd) ? realpathSync(event.cwd) : root;
  const within = (p, r) => p === r || p.startsWith(r + '/');
  const relativeTo = (abs) => relative(root, abs).split(sep).join('/');
  // Writes each path the way the protected list does: no "./", no double slashes, no "..", from the project root, taking into account the folder it runs in. The word changes only if it falls on something protected. A trailing wildcard (tests/*, tests/f*) is replaced by the protected paths it covers. With variables, "~", braces or a wildcard in an intermediate folder it cannot be known and the word stays as it is.
  function normalise(word) {
    const m = /^(\d*>{1,2}|[\w-]+=)?(["']?)([^"'`$~{}\s]+)\2$/.exec(word);
    if (!m || folder === null) return word;
    const before = m[1] || '';
    const route = m[3];
    const wildcard = m[2] ? -1 : route.search(/[*?]/); // inside quotes the shell does not expand it
    if (wildcard >= 0) {
      if (route.slice(wildcard).includes('/')) return word;
      const stem = route.slice(0, wildcard);
      const dir = stem.slice(0, stem.lastIndexOf('/') + 1);
      const start = stem.slice(dir.length);
      const rel = relativeTo(resolve(folder, dir || '.'));
      if (rel.startsWith('..') || isAbsolute(rel)) return word;
      const covered = paths.filter((r) => within(rel, r) || (posix.dirname(r).replace(/^\.$/, '') === rel && posix.basename(r).startsWith(start)));
      return covered.length ? before + covered.join(' ') : word;
    }
    let abs = resolve(folder, route);
    try { abs = join(realpathSync(dirname(abs)), basename(abs)); } catch { /* the folder does not exist: the written path stands */ }
    const rel = relativeTo(abs);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) return word;
    return paths.some((r) => within(rel, r)) ? before + rel : word;
  }
  let salta = '';
  for (const piece of splitCommands(clean)) {
    // "do", "then" and other shell words come before the real command.
    const raw = piece.trim().replace(/^[({\s]+/, '').replace(/^((do|then|else|elif|if|while|until)\s+)+/, '').replace(/^(\w+=\S*\s+)+/, '');
    if (!raw || raw === 'done' || raw === 'fi') continue;
    const part = raw.split(/\s+/).map(normalise).join(' ');
    const words = part.split(/\s+/);
    const program = words[0].split('/').pop();
    if (program === 'git' && !salta) salta = saltaControles(raw);
    if (program === 'cd' || program === 'pushd') {
      const target = (raw.split(/\s+/).slice(1).find((p) => !p.startsWith('-')) || '').replace(/^(["'])(.*)\1$/, '$2');
      if (!target || folder === null || /[$`~*?[{]/.test(target) || target === '-') folder = null;
      else {
        folder = resolve(folder, target);
        try { folder = realpathSync(folder); } catch { /* does not exist: the written path stands */ }
      }
      inside = [...new Set([...named(words.slice(1).join(' ')), ...(folder === null ? [] : named(relativeTo(folder)))])];
      continue;
    }
    if (program === 'popd') folder = null;
    // A loop over protected files: whatever writes inside it counts, even if it names them through a variable.
    if (program === 'for') { loop = named(part); continue; }
    const withoutQuotes = part.replace(/'[^']*'|"[^"]*"/g, '""');
    // Running a test (node --test) does not change it, except with options that run other code or rewrite files.
    const testOnly = program === 'node' && words.includes('--test') && !words.slice(1).some((p) => /^(-[a-zA-Z]*[epr][a-zA-Z]*|--(eval|print|require|import|test-update-snapshots|watch)\b.*)$/.test(p));
    // Running a protected file (directly, with node/bash/sh/zsh or with npm) does not change it, except with options that run other code and as long as the other words do not name another protected route.
    const CODE_OPTIONS = /^(-[a-zA-Z]*[ecpr][a-zA-Z]*|--(eval|print|require|import|test-update-snapshots|watch)\b.*)$/;
    let runs = false;
    if (!inside.length && !loop.length && !/>/.test(withoutQuotes)) {
      if (/^(node|bash|sh|zsh)$/.test(program)) {
        const i = words.findIndex((p, k) => k > 0 && !p.startsWith('-'));
        runs = i > 0 && !words.slice(1, i).some((p) => CODE_OPTIONS.test(p)) && named(words[i]).length > 0 && named(words.slice(i + 1).join(' ')).length === 0;
      } else if (program === 'npm' && /^(test|run)$/.test(words[1] || '')) {
        runs = named(words.slice(words[1] === 'run' ? 3 : 2).join(' ')).length === 0;
      } else {
        runs = named(words[0]).length > 0 && named(words.slice(1).join(' ')).length === 0;
      }
    }
    const reads = runs || (!/>|\s(-o|--output)\b/.test(withoutQuotes)
      && (program === 'git' ? GIT_READS_ONLY.test(words[1] || '')
        : READ_ONLY.test(program) || testOnly || (program === 'sed' && /\s-n\b/.test(part) && !/\s(-\w*i|--in-place)/.test(part))));
    if (reads) continue;
    [...named(part), ...inside, ...loop].forEach((r) => atRisk.add(r));
    const changes = program === 'git' ? GIT_ALL.test(words.slice(1).join(' '))
      : CHANGERS.test(program) && words.slice(1).some((p) => ALL.test(p))
        && !(program === 'find' && !/\s-(delete|exec|execdir|ok)\b/.test(part))
        && !(/^(sed|perl)$/.test(program) && !/\s-\w*i/.test(part));
    if (changes) atRisk.add('the whole project');
    // Deleting or moving a folder that holds something protected (rm -rf tests) also touches it. Only for commands that delete or move: reading or searching that folder still goes through.
    const destroys = /^(rm|rmdir|mv)$/.test(program) || (program === 'find' && /\s-delete\b/.test(part)) || (program === 'git' && /^(rm|clean)(\s|$)/.test(words.slice(1).join(' ')));
    if (destroys && folder !== null) {
      for (const p of raw.split(/\s+/).slice(1).filter((x) => !x.startsWith('-')).map((x) => x.replace(/^(["'])(.*)\1$/, '$2')).filter((x) => x && !/[$`~{}*?]/.test(x))) {
        const rel = relativeTo(resolve(folder, p));
        if (rel.startsWith('..') || isAbsolute(rel)) continue;
        if (!rel || paths.some((r) => r.startsWith(rel + '/'))) atRisk.add(rel || 'the whole project');
      }
    }
  }

  if (salta) {
    if (!canAsk) block(`The command tells Git not to run the project's checks (${salta}), and this tool cannot ask you from a hook: run the command yourself by hand.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `The command tells Git not to run the project's checks (${salta}). Accept it only if you know why they have to be skipped.`
    } }));
  } else if (atRisk.size) {
    if (!canAsk) block(`The command could change ${[...atRisk].join(', ')}, where something is protected, and this tool cannot ask you from a hook: the person runs the command by hand.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `The command could change ${[...atRisk].join(', ')}, where something is protected. Read it before accepting it.`
    } }));
  }
} catch (error) {
  block(error.message);
}
