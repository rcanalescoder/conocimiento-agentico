// .claude/hooks/what-applies.mjs
// When the agent opens a code file, or creates one, shows it the requirements, decisions and contracts that name it.
// It acts on reading, not on editing, because the notice arrives with the result of the tool: on editing it would be too late.
// It only informs: it never blocks an edit. What stops a merge is the repository check.
// Reads from .claude/hooks/project.json: agreements, approved, notCode.
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
// Where each thing is.
const AGREEMENTS = ['specs', 'adr', 'contracts'];
// The list of approved tests, with the requirement each one watches over.
const APPROVED = 'tests/teeth.yaml';
// Nothing is reported about these: they are not code.
const NOT_CODE = /^(specs|cases|adr|contracts|changes|intentions|docs|throwaway|\.claude|\.git)\//i;
const MAXIMUM = 12;

// Reads .claude/hooks/project.json. Returns the values (the defaults where a key is missing) and any faults it found.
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

// A document that cannot be read (a folder named like a file, for example) does not stop the others being looked at.
const read = (path) => { try { return readFileSync(path, 'utf8'); } catch { return ''; } };
// The real path, even if the file does not exist yet or is reached through a link.
function realPath(path) {
  if (existsSync(path)) return realpathSync(path);
  return dirname(path) === path ? path : join(realPath(dirname(path)), basename(path));
}
// The folder of the project the file belongs to. If it is in another copy of the repository (a worktree), it is that one.
function rootOf(path) {
  const start = realpathSync(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  for (let d = dirname(path); ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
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
  const watched = section(text, /^c[oó]mo se (comprueba|vigila)|^comprobaci[oó]n|^how it is checked/i);
  if (!decision && !watched) return summary(text);
  return [decision, watched ? `How it is checked: ${watched}` : 'It has no "How it is checked" section.'].filter(Boolean).join(' ');
}
// What the document says, without the header or the headings, in a few lines.
const summary = (text) => text.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^#.*$/gm, '').replace(/\s+/g, ' ').trim().slice(0, 300);

try {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  const requested = (input.tool_input || {}).file_path || (input.tool_input || {}).notebook_path;
  if (typeof requested !== 'string' || !requested.trim()) process.exit(0);
  const path = realPath(resolve(input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), requested));
  const root = rootOf(path);
  const file = relative(root, path).split(sep).join('/');
  const { values, faults } = readConfiguration(root, { agreements: ['paths', AGREEMENTS], approved: ['path', APPROVED], notCode: ['regex', NOT_CODE.source] });
  if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
  if (file.startsWith('../') || new RegExp(values.notCode, 'i').test(file)) process.exit(0);

  const documents = values.agreements.filter((c) => existsSync(join(root, c))).flatMap((c) =>
    readdirSync(join(root, c), { recursive: true }).map((f) => `${c}/${String(f).split(sep).join('/')}`)
      .filter((f) => /\.(md|json|ya?ml)$/i.test(f)).map((f) => ({ f, text: read(join(root, f)) })));
  const found = new Set(documents.filter((d) => names(d.text, file)));
  // Those that name it only by its name are shown with that warning: there may be another file with the same name.
  const byName = new Set(documents.filter((d) => !found.has(d) && namesWithoutFolder(d.text, file)));
  for (const d of byName) found.add(d);
  // The decisions each requirement found refers to: decided_by: ADR-003 → adr/003-….md
  for (const d of [...found]) for (const [, n] of d.text.matchAll(/\bADR-(\d+)\b/g))
    for (const a of documents) if (a.f.startsWith('adr/') && new RegExp(`^(adr-)?0*${Number(n)}\\b`, 'i').test(basename(a.f))) found.add(a);

  // A requirement is said to have an approved test or not, before the summary, so that it does not depend on where it is cut.
  // All that is known is whether the requirement appears in that list, comments aside. If the list does not exist, nothing is said.
  const approved = existsSync(join(root, values.approved)) ? read(join(root, values.approved)).replace(/(^|\s)#.*$/gm, '') : null;
  const test = (d) => {
    if (approved === null || !/^specs\/.*\.md$/i.test(d.f)) return '';
    const id = (d.text.match(/^id:\s*["']?([\w.-]+)/m) || [])[1] || basename(d.f, '.md');
    const listed = new RegExp(`(^|[^\\w-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\w-]|$)`, 'm').test(approved);
    return listed ? ` (listed in ${values.approved}: it has an approved test)` : ` (not listed in ${values.approved}: no approved test)`;
  };
  const line = (d) => `- ${d.f}${test(d)}${byName.has(d) ? ' (names it only by its name, without a folder: check that it is this file)' : ''}` +
    (d.f.endsWith('.md') ? ': ' + (d.f.startsWith('adr/') ? ofDecision(d.text) : summary(d.text)) : '');

  if (found.size) {
    const list = [...found].slice(0, MAXIMUM).map(line);
    if (found.size > MAXIMUM) list.push(`- and ${found.size - MAXIMUM} more.`);
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse',
      additionalContext: `Before changing ${file}, take into account what has already been agreed about it:\n${list.join('\n')}\nIf the change does not fit with any of this, say so before going on.` } }));
  }
} catch (e) {
  console.error('Could not look for what applies to the file: ' + e.message);
}
