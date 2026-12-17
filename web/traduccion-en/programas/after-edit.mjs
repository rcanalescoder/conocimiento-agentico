// .claude/hooks/after-edit.mjs
// After code is edited, formats it, checks it and runs the tests. If something fails, the agent sees it straight away.
// Reads from .claude/hooks/project.json: code, tests, minutes.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
// Which files are code and which command runs the tests.
const CODE = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const TESTS = 'npm test --silent';
const MINUTES = 5;

// Reads .claude/hooks/project.json. Returns the values (the defaults where a key is missing) and any faults it found.
const TYPES = {
  text: [(v) => typeof v === 'string' && v.trim() !== '', 'a text that is not empty'],
  regex: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'a valid regular expression'],
  number: [(v) => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 10000, 'a number greater than zero and not greater than 10000']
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

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
let root = rootOf();
let minutes = MINUTES;

// What is written here with exit code 2 reaches the agent. Only the end, so as not to fill its context.
function report(what, output = '') {
  console.error(`${what}\n${output.trim().split('\n').slice(-25).join('\n')}`);
  process.exit(2);
}

function run(what, command, args, options = {}) {
  const r = spawnSync(command, args, { cwd: root, encoding: 'utf8', timeout: minutes * 60000, ...options });
  if (r.error || r.status !== 0) report(what, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

let file;
try { file = JSON.parse(readFileSync(0, 'utf8')).tool_input.file_path; } catch { /* reported below */ }
if (typeof file !== 'string') report('There is no telling which file was edited, so nothing has been checked.');
root = rootOf(dirname(file));
const { values, faults } = readConfiguration(root, { code: ['regex', CODE.source], tests: ['text', TESTS], minutes: ['number', MINUTES] });
if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
if (!new RegExp(values.code).test(file)) process.exit(0);
minutes = values.minutes;

// Prettier and ESLint are only used if the project already has them installed.
const prettier = join(root, 'node_modules/prettier/bin/prettier.cjs');
const eslint = join(root, 'node_modules/eslint/bin/eslint.js');
if (existsSync(prettier)) run(`${file} could not be formatted:`, process.execPath, [prettier, '--write', file]);
if (existsSync(eslint)) run(`ESLint finds problems in ${file}:`, process.execPath, [eslint, file]);
run(`After editing ${file}, "${values.tests}" fails:`, values.tests, [], { shell: true });
