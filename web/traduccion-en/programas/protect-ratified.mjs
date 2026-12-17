// .claude/hooks/protect-ratified.mjs
// Before an edit, asks for permission if the file is ratified. If it cannot check, it blocks.
// It only sees the editing tools. Terminal commands are checked by watch-terminal.mjs (H-08).
// Reads from .claude/hooks/project.json: protected.folders, protected.files, approved, specifications.
// .claude/ is always protected, whether the list names it or not.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, posix, relative, resolve, sep } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json. H-08 reads the same keys.
const FOLDERS = ['cases/', 'tests/teeth/', '.claude/'];
const FILES = ['docs/constitution.md', 'tests/teeth.yaml'];
// The ratified tests, one per line: "- test: tests/fee.test.mjs" (key "approved").
// Tests that are not on the list can be created and changed without permission. If the project has no list, none is protected.
const INVENTORY = 'tests/teeth.yaml';
// A specification is ratified if it says so in a line such as "Status: ratified".
const SPECIFICATIONS = 'specs/';
const RATIFIED = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// If the entry starts with a header and the status is there, that is the one that counts.
const isRatified = (text) => {
  const header = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const field = header && /^\s*(estado|status)\s*:.*$/im.exec(header[1]);
  return RATIFIED.test(field ? field[0] : text);
};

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
  console.error('Edit blocked: ' + reason);
  process.exit(2);
}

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

function ratifiedTests(root, inventory) {
  const path = join(root, inventory);
  if (!existsSync(path)) return [];
  const text = readFileSync(path, 'utf8');
  const tests = [...text.matchAll(/^\s*(?:-\s*)?test:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1]);
  const entries = text.split(/\r?\n/).filter((l) => /^\s*-\s/.test(l)).length;
  if (entries !== tests.length) block(`${inventory} has an entry without its "test:" line.`);
  if (new Set(tests).size !== tests.length) block(`${inventory} has a repeated test.`);
  const missing = tests.find((p) => !existsSync(join(root, p)));
  if (missing) block(`${inventory} names ${missing}, which does not exist.`);
  return tests;
}

try {
  const event = JSON.parse(readFileSync(0, 'utf8'));
  const input = event.tool_input || {};
  const requested = input.file_path || input.notebook_path;
  if (typeof requested !== 'string' || !requested.trim()) block('there is no telling which file is to be edited.');
  const path = realPath(resolve(event.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), requested));
  const root = rootOf(path);
  const file = relative(root, path).split(sep).join('/');

  const { values, faults } = readConfiguration(root, { 'protected.folders': ['paths', FOLDERS], 'protected.files': ['paths', FILES], approved: ['path', INVENTORY], specifications: ['path', SPECIFICATIONS] });
  // .claude/ is always protected: this way the agent cannot change this configuration or these programs without asking you.
  const clean = (r) => posix.normalize(r.replace(/\\/g, '/'));
  const folders = [...new Set([...values['protected.folders'], '.claude/'].map((c) => clean(c).replace(/\/*$/, '/')))];
  const specifications = clean(values.specifications).replace(/\/*$/, '/');

  // On Mac and Windows, "Cases/" and "cases/" are the same folder.
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  const inside = (folder) => file.toLowerCase().startsWith(folder.toLowerCase());
  // With a broken configuration there is no telling what is protected: it blocks, except when editing .claude/ (it asks), so that it can be fixed.
  if (faults.length && !inside('.claude/')) block(faults.join(' ') + ' Fix it by hand and try again.');
  const isProtected = folders.some(inside)
    || values['protected.files'].some((f) => same(clean(f), file))
    || ratifiedTests(root, values.approved).some((p) => same(p, file))
    || (inside(specifications) && existsSync(path) && isRatified(readFileSync(path, 'utf8')));

  if (isProtected) {
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `${file} is protected. Review the change before accepting it.`
    } }));
  }
} catch (error) {
  block(error.message);
}
