// .claude/hooks/watch-terminal.mjs
// Before a terminal command runs, asks for permission if it could change something ratified. If it cannot check, it blocks.
// It only reads the text of the command: if a script changes a ratified file that the command does not name, it does not see it.
// That is why what is ratified also has to be compared before each commit or in continuous integration.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

// The same paths as in protect-ratified.mjs (H-02). Adapt them to your project.
const PROTECTED = ['cases/', 'specs/', 'tests/teeth/', 'tests/teeth.yaml', 'docs/constitution.md', '.claude/'];
const INVENTORY = 'tests/teeth.yaml';
const SPECIFICATIONS = 'specs';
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

  const inventory = join(root, INVENTORY);
  const tests = existsSync(inventory)
    ? [...readFileSync(inventory, 'utf8').matchAll(/^\s*(?:-\s*)?test:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1])
    : [];
  // "cases/" is also looked for without its final slash, to catch commands such as "rm -r cases".
  const paths = [...PROTECTED, ...tests].map((r) => r.replace(/\/$/, ''));

  // Draft specifications can be changed. If it is not clear which file it is, it asks.
  function onlyDrafts(text) {
    const mentioned = text.match(/specs\/?[^\s"';|&<>()]*/gi) || [];
    return mentioned.length > 0 && mentioned.every((n) => /^specs\/[\w./-]+\.\w+$/i.test(n) && !n.includes('..')
      && !(existsSync(join(root, n)) && isRatified(readFileSync(join(root, n), 'utf8'))));
  }
  const named = (text) => paths.filter((r) => new RegExp('(^|[^\\w.-])' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w-])', 'i').test(text)
    && !(r === SPECIFICATIONS && onlyDrafts(text)));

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
