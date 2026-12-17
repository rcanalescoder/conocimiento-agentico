// .claude/hooks/watch-terminal.mjs
// Before a terminal command runs, asks for permission if it could change something ratified. If it cannot check, it blocks.
// It only reads the text of the command: if a script changes a ratified file that the command does not name, it does not see it.
// That is why what is ratified also has to be compared before each commit or in continuous integration.
// Reads from .claude/hooks/project.json: protected.folders, protected.files, approved, specifications.
// .claude/ is always protected, whether the list names it or not.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json. H-02 reads the same keys.
const FOLDERS = ['cases/', 'tests/teeth/', '.claude/'];
const FILES = ['docs/constitution.md', 'tests/teeth.yaml'];
const INVENTORY = 'tests/teeth.yaml';
const SPECIFICATIONS = 'specs/';
const RATIFIED = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// If the entry starts with a header and the status is there, that is the one that counts.
const isRatified = (text) => {
  const header = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const field = header && /^\s*(estado|status)\s*:.*$/im.exec(header[1]);
  return RATIFIED.test(field ? field[0] : text);
};

// Commands that only read. Any other that names something protected asks for permission.
const READ_ONLY = /^(cat|less|more|head|tail|wc|ls|pwd|cd|pushd|popd|grep|rg|diff|cmp|stat|file|echo|printf|test|\[|true|false|shasum|sha256sum|jq|od|xxd|sort|uniq|cut|tr|nl|du|basename|dirname)$/;
const GIT_READS_ONLY = /^(status|diff|log|show|blame|ls-files|add|commit)$/;
// Commands that change a lot at once without naming the files.
const GIT_ALL = /^(reset\s.*--hard|clean|stash(?!\s+(list|show))|(checkout|restore)\s(.*\s)?(\.|\*|:\/)(\s|$))/;
const CHANGERS = /^(rm|mv|chmod|truncate|find|sed|perl)$/;
const ALL = /^(\.|\.\.|\/|\*|\*\*|\.\/\*?)$/;

// Reads .claude/hooks/project.json. Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
  paths: [(v) => Array.isArray(v) && v.every(isPath), 'a list of relative paths, without ".."'],
  path: [isPath, 'a relative path, without ".."']
};
function readConfiguration(root, expected) {
  const values = {};
  const faults = [];
  let data = {};
  const path = join(root, '.claude', 'hooks', 'project.json');
  if (existsSync(path)) {
    try {
      data = JSON.parse(readFileSync(path, 'utf8'));
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('must be an object');
    } catch (error) {
      data = {};
      faults.push(`.claude/hooks/project.json is not valid JSON (${error.message}).`);
    }
  }
  for (const [key, [type, fallback]] of Object.entries(expected)) {
    const [parent, child] = key.split('.');
    let value = data[parent];
    values[key] = fallback;
    if (child && value !== undefined) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) { faults.push(`.claude/hooks/project.json: the key "${parent}" must be an object.`); continue; }
      value = value[child];
    }
    if (value === undefined) continue;
    if (TYPES[type][0](value)) values[key] = value;
    else faults.push(`.claude/hooks/project.json: the key "${key}" must be ${TYPES[type][1]}.`);
  }
  return { values, faults: [...new Set(faults)] };
}

function block(reason) {
  console.error('Command blocked: ' + reason);
  process.exit(2);
}

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = realpathSync(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  for (let d = from && existsSync(from) ? realpathSync(from) : start; ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}

try {
  const event = JSON.parse(readFileSync(0, 'utf8'));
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
    ? [...readFileSync(inventory, 'utf8').matchAll(/^\s*(?:-\s*)?test:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1])
    : [];
  // "cases/" is also looked for without its final slash, to catch commands such as "rm -r cases".
  const paths = [...new Set([...values['protected.folders'], ...values['protected.files'], specifications, '.claude/', ...tests].map(withoutSlash))];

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
  for (const piece of clean.split(/&&|\|\||[;|\n&]|\$\(|`/)) {
    // "do", "then" and other shell words come before the real command.
    const part = piece.trim().replace(/^[({\s]+/, '').replace(/^((do|then|else|elif|if|while|until)\s+)+/, '').replace(/^(\w+=\S*\s+)+/, '');
    if (!part || part === 'done' || part === 'fi') continue;
    const words = part.split(/\s+/);
    const program = words[0].split('/').pop();
    if (program === 'cd' || program === 'pushd') { inside = named(words.slice(1).join(' ')); continue; }
    // A loop over protected files: whatever writes inside it counts, even if it names them through a variable.
    if (program === 'for') { loop = named(part); continue; }
    const reads = !/>|\s(-o|--output)\b/.test(part)
      && (program === 'git' ? GIT_READS_ONLY.test(words[1] || '')
        : READ_ONLY.test(program) || (program === 'sed' && /\s-n\b/.test(part) && !/\s(-\w*i|--in-place)/.test(part)));
    if (reads) continue;
    [...named(part), ...inside, ...loop].forEach((r) => atRisk.add(r));
    const changes = program === 'git' ? GIT_ALL.test(words.slice(1).join(' '))
      : CHANGERS.test(program) && words.slice(1).some((p) => ALL.test(p))
        && !(program === 'find' && !/\s-(delete|exec|execdir|ok)\b/.test(part))
        && !(/^(sed|perl)$/.test(program) && !/\s-\w*i/.test(part));
    if (changes) atRisk.add('the whole project');
  }

  if (atRisk.size) {
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `The command could change ${[...atRisk].join(', ')}, where something is protected. Read it before accepting it.`
    } }));
  }
} catch (error) {
  block(error.message);
}
