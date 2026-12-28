// .claude/hooks/after-edit.mjs
// After code is edited, formats it, checks it and runs the tests. If something fails, the agent sees it straight away.
// It works in Claude Code and in Codex. It sees edits with file_path (Claude Code), with a patch (apply_patch, in Codex) and terminal commands:
// after a terminal command it does not know which file changed, so it asks git which code has changed since the tests last passed.
// To keep files and functions small, set it in ESLint as an error (for example, max-lines at 180 and max-lines-per-function at 40): it warns about that as well.
// Reads from .claude/hooks/project.json: code, tests, minutes.
import { existsSync, readFileSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
// Which files are code and which command runs the tests.
const CODE = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const TESTS = 'npm test --silent';
const MINUTES = 5;

// Reads project.json from .claude/hooks/ (or .codex/hooks/). Returns the values (the defaults where a key is missing) and any faults it found.
const TYPES = {
  text: [(v) => typeof v === 'string' && v.trim() !== '', 'a text that is not empty'],
  regex: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'a valid regular expression'],
  number: [(v) => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 10000, 'a number greater than zero and not greater than 10000']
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

// What the tool sends in the input.
let event = {};
try { event = JSON.parse(readFileSync(0, 'utf8')); } catch { /* reported below */ }
const inputCwd = typeof event.cwd === 'string' ? event.cwd : '';

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || inputCwd || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === start) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
let root = rootOf();
let minutes = MINUTES;

// What is written here with exit code 2 reaches the agent. Only the end, so as not to fill its context.
function report(what, output = '') {
  console.error(`${what}\n${output.trim().split('\n').slice(-25).join('\n')}\nFix the cause: do not switch off a rule or a test to make it pass.`);
  process.exit(2);
}

function run(what, command, args, options = {}) {
  const r = spawnSync(command, args, { cwd: root, encoding: 'utf8', timeout: minutes * 60000, ...options });
  if (r.error || r.status !== 0) report(what, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

// The paths touched by an apply_patch patch (Codex).
const pathsOfPatch = (text) => [...new Set([...text.matchAll(/^[ \t]*\*\*\* (?:Add File|Update File|Delete File|Move to): (.+?)\s*$/gm)].map((m) => m[1]))];

const data = event.tool_input || {};
const byTerminal = event.tool_name === 'Bash';
let files = [];
if (typeof data.file_path === 'string') files = [data.file_path];
else if (byTerminal) files = [];
else if (typeof data.command === 'string') {
  // A patch with no recognisable paths: there is nothing to check.
  files = pathsOfPatch(data.command).map((p) => resolve(inputCwd || root, p));
  if (!files.length) process.exit(0);
} else report('There is no telling which file was edited, so nothing has been checked.');
root = rootOf(files.length ? dirname(files[0]) : undefined);
const { values, faults } = readConfiguration(root, { code: ['regex', CODE.source], tests: ['text', TESTS], minutes: ['number', MINUTES] });
if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
const isCode = new RegExp(values.code);
minutes = values.minutes;

// The mark of the last time the tests passed: an empty file whose modification date is that time. It goes in .claude/ or, if only Codex is used, in .codex/.
const markFolder = ['.claude', '.codex'].map((c) => join(root, c)).find((c) => existsSync(c));
const mark = markFolder ? join(markFolder, '.tests-passed') : null;

// When a file changed. For a deleted one, when the nearest folder that remains changed: deleting it changes the folder.
function changed(path) {
  for (let p = path; ; p = dirname(p)) {
    try { return statSync(p).mtimeMs; } catch { if (p === dirname(p)) return 0; }
  }
}

let code;
if (byTerminal) {
  // There is no telling which file the command changed: it looks for code with changes newer than the last tests that passed. Without Git it does nothing.
  const git = (...args) => spawnSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: root, encoding: 'utf8' });
  const g = git('ls-files', '-z', '-m', '-o', '--exclude-standard');
  if (g.error || g.status !== 0) process.exit(0);
  // What is already staged with "git add" does not show as modified: what differs from the last commit (if there is one) is added.
  const staged = git('diff', '-z', '--name-only', 'HEAD');
  const since = mark && existsSync(mark) ? statSync(mark).mtimeMs : 0;
  code = [...new Set([...g.stdout.split('\0'), ...(staged.status === 0 ? staged.stdout.split('\0') : [])])].filter((f) => f && !/^\.(claude|codex)\//.test(f) && !f.includes('node_modules/') && isCode.test(f)).filter((f) => changed(join(root, f)) > since);
  if (!code.length) process.exit(0);
} else {
  code = files.filter((f) => isCode.test(f));
  if (!code.length) process.exit(0);
  // Prettier and ESLint are only used if the project already has them installed.
  const prettier = join(root, 'node_modules/prettier/bin/prettier.cjs');
  const eslint = join(root, 'node_modules/eslint/bin/eslint.js');
  for (const file of code.filter((f) => existsSync(f))) {
    if (existsSync(prettier)) run(`${file} could not be formatted:`, process.execPath, [prettier, '--write', file]);
    if (existsSync(eslint)) run(`ESLint finds problems in ${file}:`, process.execPath, [eslint, file]);
  }
}
const what = byTerminal ? `the terminal command (it changed ${code.slice(0, 3).join(', ')})` : code.slice(0, 3).join(', ');
run(`After ${byTerminal ? '' : 'editing '}${what}, "${values.tests}" fails:`, values.tests, [], { shell: true });
if (mark) { try { writeFileSync(mark, ''); const now = new Date(); utimesSync(mark, now, now); } catch { /* without a mark, it will check again next time */ } }
