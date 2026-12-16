// .claude/hooks/after-edit.mjs
// After code is edited, formats it, checks it and runs the tests. If something fails, the agent sees it straight away.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Adapt these two lines to your project: which files are code and which command runs the tests.
const CODE = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const TESTS = 'npm test --silent';
const MINUTES = 5;

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
let root = rootOf();

// What is written here with exit code 2 reaches the agent. Only the end, so as not to fill its context.
function report(what, output = '') {
  console.error(`${what}\n${output.trim().split('\n').slice(-25).join('\n')}`);
  process.exit(2);
}

function run(what, command, args, options = {}) {
  const r = spawnSync(command, args, { cwd: root, encoding: 'utf8', timeout: MINUTES * 60000, ...options });
  if (r.error || r.status !== 0) report(what, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

let file;
try { file = JSON.parse(readFileSync(0, 'utf8')).tool_input.file_path; } catch { /* reported below */ }
if (typeof file !== 'string') report('There is no telling which file was edited, so nothing has been checked.');
if (!CODE.test(file)) process.exit(0);
root = rootOf(dirname(file));

// Prettier and ESLint are only used if the project already has them installed.
const prettier = join(root, 'node_modules/prettier/bin/prettier.cjs');
const eslint = join(root, 'node_modules/eslint/bin/eslint.js');
if (existsSync(prettier)) run(`${file} could not be formatted:`, process.execPath, [prettier, '--write', file]);
if (existsSync(eslint)) run(`ESLint finds problems in ${file}:`, process.execPath, [eslint, file]);
run(`After editing ${file}, "${TESTS}" fails:`, TESTS, [], { shell: true });
