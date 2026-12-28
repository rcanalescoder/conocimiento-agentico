// .claude/hooks/what-applies.mjs
// When the agent opens a code file, or creates one, shows it the requirements, decisions and contracts that name it.
// It acts on reading, not on editing, because the notice arrives with the result of the tool: on editing it would be too late.
// It works in Claude Code and in Codex: on opening a file, on editing it with a patch (apply_patch) and on naming it in a terminal command (cat, sed…); up to three files per call.
// It only informs: it never blocks an edit. What stops a merge is the repository check.
// Reads from .claude/hooks/project.json: agreements, approved, notCode.
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
// Where each thing is.
const AGREEMENTS = ['specs', 'adr', 'contracts'];
// The list of approved tests, with the requirement each one watches over.
const APPROVED = 'tests/protected-tests.yaml';
// Nothing is reported about these: they are not code.
const NOT_CODE = /^(specs|cases|adr|contracts|changes|intentions|docs|throwaway|\.claude|\.codex|\.git)\//i;
const REST = 40; // of those that do not fit in that maximum, how many it names
const MAXIMUM = 12;

// Reads project.json from .claude/hooks/ (or .codex/hooks/). Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
  paths: [(v) => Array.isArray(v) && v.every(isPath), 'a list of relative paths, without ".."'],
  path: [isPath, 'a relative path, without ".."'],
  regex: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'a valid regular expression']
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

// The folder the tool sends in the input, if there is no Claude Code variable.
let inputCwd = '';
// How many files are handled at most in one call (a patch or a terminal command can name many).
const MAXIMUM_FILES = 3;
// A document that cannot be read (a folder named like a file, for example) does not stop the others being looked at.
const read = (path) => { try { return readFileSync(path, 'utf8'); } catch { return ''; } };
// The real path, even if the file does not exist yet or is reached through a link.
function realPath(path) {
  if (existsSync(path)) return realpathSync(path);
  return dirname(path) === path ? path : join(realPath(dirname(path)), basename(path));
}
// The folder of the project the file belongs to. If it is in another copy of the repository (a worktree), it is that one.
function rootOf(path) {
  const start = realpathSync(process.env.CLAUDE_PROJECT_DIR || inputCwd || process.cwd());
  for (let d = dirname(path); ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === start) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
// The paths a text names: "src/game/balls.js" or a whole folder, "src/game/**".
const paths = (text) => text.match(/[\w@.-]+(?:\/[\w@.*-]+)+/g) || [];
const names = (text, file) => paths(text).some((r) => {
  const clean = r.replace(/^\.\//, '').replace(/\.$/, '');
  if (!clean.includes('*')) return clean === file;
  const pattern = clean.split('**').map((x) => x.split('*').map((y) => y.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*');
  return new RegExp(`^${pattern}$`).test(file);
});
// A file named only by its name, without a folder: "Code in game.js".
const bare = (text) => text.match(/(?<![\w@./-])[\w@-]+(?:\.[\w-]+)*\.[a-z]{1,5}(?![\w/-])/gi) || [];
const namesWithoutFolder = (text, file) => bare(text).includes(basename(file));
// What comes under a heading of the document, up to the next heading.
function section(text, heading) {
  const lines = text.split(/\r?\n/);
  const i = lines.findIndex((l) => /^#{2,4}\s/.test(l) && heading.test(l.replace(/^#+\s*/, '')));
  if (i < 0) return '';
  // It ends at the next heading of the same level or a higher one: its subsections count.
  const level = lines[i].match(/^#+/)[0].length;
  const end = lines.findIndex((l, j) => j > i && new RegExp(`^#{1,${level}}\\s`).test(l));
  return lines.slice(i + 1, end < 0 ? undefined : end).map((l) => l.replace(/^#+\s*(.*\S)\s*$/, '$1:')).join(' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}
// What matters in a decision is what was decided and what watches over it, which are rarely at the top of the file.
function ofDecision(text) {
  const decision = section(text, /^(la )?decisi[oó]n\b|^(the )?decision\b/i);
  const watched = section(text, /^c[oó]mo se (comprueba|vigila)|^comprobaci[oó]n|^how it is checked|^verification\b/i);
  if (!decision && !watched) return summary(text);
  return [decision, watched ? `How it is checked: ${watched}` : 'It has no "How it is checked" section.'].filter(Boolean).join(' ');
}
// What the document says, without the header or the headings, in a few lines.
const summary = (text) => text.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^#.*$/gm, '').replace(/\s+/g, ' ').trim().slice(0, 300);

// What the project knows about a file, or '' if there is nothing to say.
function contextOf(file, root) {
  const { values, faults } = readConfiguration(root, { agreements: ['paths', AGREEMENTS], approved: ['path', APPROVED], notCode: ['regex', NOT_CODE.source] });
  if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
  if (file.startsWith('../') || new RegExp(values.notCode, 'i').test(file)) return '';

  const documents = values.agreements.filter((c) => existsSync(join(root, c))).flatMap((c) =>
    readdirSync(join(root, c), { recursive: true }).map((f) => `${c}/${String(f).split(sep).join('/')}`)
      .filter((f) => /\.(md|json|ya?ml)$/i.test(f)).map((f) => ({ f, text: read(join(root, f)) })));
  // What is a decision and what is a requirement is known by the folder or, if project.json sets others, by the identifier inside them.
  const isDecision = (d) => /(^|\/)adr\//i.test(d.f) || /^adr-\d+/i.test(basename(d.f)) || /^(id:[ \t]*["']?|#[ \t]*)ADR-\d+/m.test(d.text);
  // A contract is not a requirement even if it is in Markdown.
  const isRequirement = (d) => /\.md$/i.test(d.f) && !isDecision(d) && !/(^|\/)contracts\//i.test(d.f) && (/(^|\/)specs\//i.test(d.f) || /^id:/m.test(d.text));
  const found = new Set(documents.filter((d) => names(d.text, file)));
  // Those that name it only by its name are shown with that warning: there may be another file with the same name.
  const byName = new Set(documents.filter((d) => !found.has(d) && namesWithoutFolder(d.text, file)));
  for (const d of byName) found.add(d);
  // The decisions each requirement found refers to: is-governed-by: ADR-003 → adr/003-….md
  for (const d of [...found]) for (const [, n] of d.text.matchAll(/\bADR-(\d+)\b/g))
    for (const a of documents) if (isDecision(a) && new RegExp(`^(adr-)?0*${Number(n)}\\b`, 'i').test(basename(a.f))) found.add(a);

  // A requirement is said to have an approved test or not, before the summary, so that it does not depend on where it is cut.
  // All that is known is whether the requirement appears in that list, comments aside. If the list does not exist, nothing is said.
  const approved = existsSync(join(root, values.approved)) ? read(join(root, values.approved)).replace(/(^|\s)#.*$/gm, '') : null;
  const test = (d) => {
    if (approved === null || !isRequirement(d)) return '';
    const id = (d.text.match(/^id:\s*["']?([\w.-]+)/m) || [])[1] || basename(d.f, '.md');
    const listed = new RegExp(`(?:^|[{,])[ \\t]*(?:-[ \\t]+)?["']?requirement["']?[ \\t]*:[ \\t]*["']?${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'm').test(approved);
    return listed ? ` (listed in ${values.approved}: it has an approved test)` : ` (not listed in ${values.approved}: no approved test)`;
  };
  const line = (d) => `- ${d.f}${test(d)}${byName.has(d) ? ' (names it only by its name, without a folder: check that it is this file)' : ''}` +
    (d.f.endsWith('.md') ? ': ' + (isDecision(d) ? ofDecision(d.text) : summary(d.text)) : '');

  if (found.size) {
    // Decisions come first: they are the hardest to see in the code. For what does not fit, the path is given so that it can be opened.
    const order = [...found].sort((a, b) => isDecision(b) - isDecision(a));
    const list = order.slice(0, MAXIMUM).map(line), rest = order.slice(MAXIMUM, MAXIMUM + REST).map((d) => d.f);
    if (rest.length) list.push(`- These name it too, and have to be opened to see what they say: ${rest.join(', ')}${order.length > MAXIMUM + REST ? ` and ${order.length - MAXIMUM - REST} more` : ''}.`);
    return `Before changing ${file}, take into account what has already been agreed about it:\n${list.join('\n')}\nIf the change does not fit with any of this, say so before going on.`;
  }
  return '';
}

// The files the call touches: file_path (Claude Code), the lines of a patch (apply_patch, in Codex) or, in a terminal command, the words that are files of the project.
function filesOf(input) {
  const data = input.tool_input || {};
  const base = inputCwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const requested = data.file_path || data.notebook_path;
  if (typeof requested === 'string' && requested.trim()) return [requested];
  if (typeof data.command !== 'string') return [];
  if (input.tool_name !== 'Bash') return [...new Set([...data.command.matchAll(/^[ \t]*\*\*\* (?:Add File|Update File|Move to): (.+?)\s*$/gm)].map((m) => m[1]))];
  const root = rootOf(join(base, 'x'));
  return [...new Set(data.command.split(/[\s"'`<>|;&()=,]+/))].filter((p) => {
    if (!p || p.startsWith('-') || p.includes('*')) return false;
    try { return statSync(resolve(base, p)).isFile() && relative(root, realPath(resolve(base, p))).split(sep)[0] !== '..'; } catch { return false; }
  });
}

try {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof input.cwd === 'string') inputCwd = input.cwd;
  const texts = [];
  for (const requested of filesOf(input)) {
    if (texts.length >= MAXIMUM_FILES) break;
    const path = realPath(resolve(inputCwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), requested));
    const root = rootOf(path);
    const file = relative(root, path).split(sep).join('/');
    const text = contextOf(file, root);
    if (text) texts.push(text);
  }
  if (texts.length) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: texts.join('\n\n') } }));
} catch (e) {
  console.error('Could not look for what applies to the file: ' + e.message);
}
