// .claude/hooks/protect-ratified.mjs
// Before an edit, asks for permission if the file is ratified. If it cannot check, it blocks.
// It only sees the editing tools. Terminal commands are checked by watch-terminal.mjs (H-08).
// Reads from .claude/hooks/project.json: protected.folders, protected.files, approved, specifications.
// .claude/ and .codex/ are always protected, whether the list names them or not.
// It works in Claude Code and in Codex. Where the tool cannot ask from a hook (Codex), it blocks and the person makes the change by hand.
import { existsSync, lstatSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, parse, posix, relative, resolve, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json. H-08 reads the same keys.
const FOLDERS = ['cases/', 'tests/teeth/', '.claude/', '.codex/'];
const FILES = ['docs/constitution.md', 'tests/teeth.yaml'];
// The ratified tests, one per line: "- test: tests/fee.test.mjs" (key "approved"); the Spanish form "- prueba:" is read too.
// Tests that are not on the list can be created and changed without permission. If the project has no list, none is protected.
const INVENTORY = 'tests/teeth.yaml';
// A specification is ratified if it says so in a line such as "Status: ratified".
const SPECIFICATIONS = 'specs/';
const RATIFIED = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// If the entry starts with a header (between two "---", with or without a BOM), the status is read only there and only in column 0: an indented key (that of a nested block) or a line of the body does not count. Without a header, a line of the text is enough.
const isRatified = (text) => {
  text = text.replace(/^\uFEFF/, '');
  const header = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  if (!header) return RATIFIED.test(text);
  const field = /^(estado|status)[ \t]*:.*$/im.exec(header[1]);
  return Boolean(field) && RATIFIED.test(field[0]);
};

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

function block(reason) {
  console.error('Edit blocked: ' + reason);
  process.exit(2);
}

// Only Claude Code lets a hook ask the person: it defines CLAUDE_PROJECT_DIR and its input carries no "turn_id" (only Codex sends it, even if it inherits the variable). Otherwise, what is protected gets blocked.
let canAsk = Boolean(process.env.CLAUDE_PROJECT_DIR);
// The folder the tool sends in the input, if there is no Claude Code variable.
let inputCwd = '';

// The paths the edit touches: "file_path" in Claude Code and, in Codex, the lines of the apply_patch patch.
function pathsOf(data) {
  const requested = data.file_path || data.notebook_path;
  if (typeof requested === 'string' && requested.trim()) return [requested];
  if (typeof data.command !== 'string') return [];
  const paths = [...data.command.matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+?)\s*$/gm)].map((m) => m[1]);
  return [...new Set(paths)];
}

// The project folder comes from the environment only: CLAUDE_PROJECT_DIR or, if there is none, the first folder with .git going up from the working folder. Never from the requested path.
function projectRoot() {
  if (process.env.CLAUDE_PROJECT_DIR) return resolve(process.env.CLAUDE_PROJECT_DIR);
  const cwd = resolve(inputCwd || process.cwd());
  for (let d = cwd; ; d = dirname(d)) {
    if (existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return cwd;
  }
}

// H-02 does not follow symbolic links: if the requested path goes through one, it blocks. It walks, as written and without normalising, the parts that follow a starting folder (by its real path): a ".." goes up one level, a "." is ignored and any other part is checked with lstat. Since before each ".." every part is a real folder, going up is the same lexically as physically. If a part does not exist, the rest cannot have links. Returns the physical path.
const THROUGH_LINK = 'the path goes through a symbolic link; edit the file where it lives.';
function walk(start, partsText, reason = THROUGH_LINK) {
  const parts = partsText.split(/[\\/]+/).filter(Boolean);
  let current = start;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === '.') continue;
    if (parts[i] === '..') { current = dirname(current); continue; }
    const next = join(current, parts[i]);
    let state;
    try { state = lstatSync(next); } catch (error) {
      // A ".." after a part that does not exist cannot be followed with certainty.
      if (error.code !== 'ENOENT' || parts.slice(i + 1).includes('..')) block(reason);
      return join(current, ...parts.slice(i));
    }
    if (state.isSymbolicLink()) block(reason);
    current = next;
  }
  return current;
}

// The folders with .git that contain a path (from the system root down), looking at the path as it is.
function reposOf(path) {
  const folders = [];
  for (let d = path; ; d = dirname(d)) { folders.unshift(d); if (d === dirname(d)) break; }
  return folders.filter((d) => existsSync(join(d, '.git')));
}

// Anchor of an absolute path: the longest part without ".." that exists. Below the root of its outermost repository (or of the project, if it is inside) it cannot go through links: its real path has to match the written one. What remains is walked literally.
function anchorOf(raw, exists, P) {
  const top = P.parse(raw).root;
  const parts = raw.slice(top.length).split(/[\\/]+/).filter(Boolean);
  const before = parts.indexOf('..') < 0 ? parts.length : parts.indexOf('..');
  let n = before;
  while (n > 0 && !exists(P.join(top, ...parts.slice(0, n)))) n--;
  return { anchor: P.join(top, ...parts.slice(0, n)), rest: parts.slice(n).join(P.sep) };
}
function walkAbsolute(raw, realRoot, requestedRoot) {
  const { anchor, rest } = anchorOf(raw, existsSync, { parse, join, sep });
  const real = realpathSync(anchor);
  const outer = [...reposOf(anchor), ...[requestedRoot, realRoot].filter((f) => anchor === f || anchor.startsWith(f + sep))]
    .sort((a, b) => a.length - b.length)[0];
  if (outer && real !== join(realpathSync(outer), relative(outer, anchor))) block(THROUGH_LINK);
  return walk(real, rest);
}

function ratifiedTests(root, configuredInventory) {
  // Backslashes count as slashes, also in the configured path.
  const inventory = posix.normalize(configuredInventory.replace(/\\/g, '/'));
  const path = join(root, inventory);
  if (!existsSync(path)) return [];
  const text = readFileSync(path, 'utf8');
  // Each entry starts on a "- " line and is checked on its own. An ambiguous entry blocks: better not to edit than to trust a list that cannot be understood.
  const keys = { requirement: 'requirement', requisito: 'requirement', case: 'case', caso: 'case', test: 'test', prueba: 'test' };
  const read = (raw) => {
    let v = raw.trim();
    const quote = /^["']/.exec(v);
    if (quote) {
      const end = v.indexOf(quote[0], 1);
      const rest = end < 0 ? 'x' : v.slice(end + 1).trim();
      return end < 0 || (rest && !rest.startsWith('#')) ? null : v.slice(1, end).trim();
    }
    v = v.replace(/(^|\s)#.*$/, '').trim();
    return /["']/.test(v) ? null : v;
  };
  const entries = [];
  let empty = false;
  let useful = false;
  for (const line of text.split(/\r?\n/)) {
    const bare = line.replace(/(^|\s)#.*$/, '').trim();
    if (/^---(\s+#.*)?\s*$/.test(line) && entries.length) block(`${inventory} has more than one document.`);
    if (bare === '[]' && entries.length) block(`${inventory} mixes "[]" with entries.`);
    if (/^\s*-(\s|$)/.test(line)) {
      if (empty) block(`${inventory} is an empty list and has entries.`);
      entries.push([]);
    } else if (!entries.length) {
      // "[]" is a complete empty list: a project with no ratified tests yet.
      if (bare === '[]' && !empty) { empty = true; useful = true; continue; }
      // "---" (with or without a comment after it) is the YAML document marker: it counts only on the first useful line.
      if (/^---(\s+#.*)?\s*$/.test(line) && !useful) { useful = true; continue; }
      if (line.trim() !== '' && !/^\s*#.*$/.test(line)) block(`${inventory} has lines before its first entry.`);
      continue;
    }
    entries[entries.length - 1].push(line.replace(/^\s*-\s*/, ''));
  }
  const pairs = new Set();
  const tests = new Set();
  for (const lines of entries) {
    const fields = {};
    for (const line of lines) {
      const m = /^\s*(?:(["'])([\w-]+)\1|([\w-]+))\s*:(.*)$/.exec(line);
      const word = m && (m[2] ?? m[3]).toLowerCase();
      const name = m && Object.hasOwn(keys, word) && keys[word];
      if (!name) continue;
      const value = read(m[4]);
      if (value === null) block(`${inventory} has a value with unclosed quotes.`);
      if (value === '') block(`${inventory} has a key with no value.`);
      if (name in fields) block(`${inventory} repeats a key inside an entry.`);
      fields[name] = value;
    }
    if (!fields.test) block(`${inventory} has an entry without its "test:" line (or "prueba:"), or with more than one.`);
    if (fields.case && !fields.requirement) block(`${inventory} has a case without its requirement.`);
    // One test can cover several cases: what cannot be repeated is the pair of requirement and case.
    if (fields.requirement && fields.case) {
      const pair = `${fields.requirement}\n${fields.case}`;
      if (pairs.has(pair)) block(`${inventory} repeats a pair of requirement and case.`);
      pairs.add(pair);
    }
    // Each entry gets the same rule as a requested path: no ".." and no symbolic links.
    const written = fields.test.replace(/\\/g, '/');
    if (written.split('/').includes('..')) block(`${inventory}: the entry "${fields.test}" contains ".."; write the path without them.`);
    const clean = posix.normalize(written);
    if (/^([\\/]|[a-z]:)/i.test(clean)) block(`${inventory}: the entry "${fields.test}" is outside the project.`);
    tests.add(clean);
  }
  const unique = [...tests];
  const missing = unique.find((p) => !existsSync(join(root, p)));
  if (missing) block(`${inventory} names ${missing}, which does not exist.`);
  const realRoot = realpathSync(root);
  for (const p of unique) {
    const physical = walk(realRoot, p, `${inventory}: the entry "${p}" goes through a symbolic link; name the file where it lives.`);
    if (!statSync(physical).isFile()) block(`${inventory}: the entry "${p}" is not a file.`);
  }
  return unique;
}

try {
  const event = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof event.cwd === 'string') inputCwd = event.cwd;
  if (event.turn_id !== undefined) canAsk = false;
  const requestedPaths = pathsOf(event.tool_input || {});
  if (!requestedPaths.length) block('there is no telling which file is to be edited.');
  const protectedFiles = [];
  for (const requested of requestedPaths) {
    // A relative path is walked from the real working folder and an absolute one from its anchor: a link is never followed. With the resulting physical path, the union of what each folder with .git that contains it protects (repositories, submodules, worktrees and other copies) applies and, if it is inside, so does the project.
    const requestedRoot = projectRoot();
    const realRoot = realpathSync(requestedRoot);
    const insideOf = (name, folder) => name.toLowerCase().startsWith(folder.toLowerCase());
    const physical = isAbsolute(requested) ? walkAbsolute(requested, realRoot, requestedRoot) : walk(realpathSync(resolve(inputCwd || process.env.CLAUDE_PROJECT_DIR || process.cwd())), requested);
    const roots = reposOf(dirname(physical));
    if ((physical === realRoot || physical.startsWith(realRoot + sep)) && !roots.includes(realRoot)) roots.push(realRoot);
    roots.sort((a, b) => a.length - b.length);
    let named = false;
    for (const root of roots) {
      const file = relative(root, physical).split(sep).join('/');
      const { values, faults } = readConfiguration(root, { 'protected.folders': ['paths', FOLDERS], 'protected.files': ['paths', FILES], approved: ['path', INVENTORY], specifications: ['path', SPECIFICATIONS] });
      // .claude/ and .codex/ are always protected: this way the agent cannot change this configuration or these programs without your approval.
      const clean = (r) => posix.normalize(r.replace(/\\/g, '/'));
      const folders = [...new Set([...values['protected.folders'], '.claude/', '.codex/'].map((c) => clean(c).replace(/\/*$/, '/')))];
      const specifications = clean(values.specifications).replace(/\/*$/, '/');
      // On Mac and Windows, "Cases/" and "cases/" are the same folder.
      const same = (a, b) => a.toLowerCase() === b.toLowerCase();
      const inside = (folder) => insideOf(file, folder);
      // With a broken configuration there is no telling what is protected: it blocks, except when editing .claude/ or .codex/ (protected anyway), so that it can be fixed.
      if (faults.length && !inside('.claude/') && !inside('.codex/')) block(faults.join(' ') + ' Fix it by hand and try again.');
      // The list is only read when needed: a broken inventory has to be fixable.
      const isProtected = folders.some(inside)
        || values['protected.files'].some((f) => same(clean(f), file))
        || ratifiedTests(root, values.approved).some((p) => same(p, file))
        || (inside(specifications) && existsSync(join(root, file)) && isRatified(readFileSync(join(root, file), 'utf8')));
      if (isProtected && !named) { protectedFiles.push(relative(roots[0], physical).split(sep).join('/')); named = true; }
    }
  }

  if (protectedFiles.length) {
    const list = protectedFiles.join(', ');
    const one = protectedFiles.length === 1;
    if (!canAsk) block(`${list} ${one ? 'is' : 'are'} protected and this tool cannot ask you from a hook: the person makes the change by hand.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `${list} ${one ? 'is' : 'are'} protected. Review the change before accepting it.`
    } }));
  }
} catch (error) {
  block(error.message);
}
