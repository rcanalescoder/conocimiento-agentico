// .claude/hooks/write-handover.mjs
// Before the conversation is summarised and when the session closes, notes down what can be known without asking the agent:
// the branch, the last commit, the uncommitted files and the open tasks. The next session reads it with start.mjs (H-01).
// It does not replace docs/handover.md, where the agent explains what was decided and what is left.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Adapt these paths to your project. The note goes into a folder that Git does not track.
const NOTE = 'throwaway/where-we-left-off.md';
const CHANGES = 'changes';
const TASKS = 'tasks.md';

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}

let event = {};
try { event = JSON.parse(readFileSync(0, 'utf8')); } catch { /* no data: the folder where the session started is used */ }
const root = rootOf(event.cwd);
const git = (...args) => (spawnSync('git', args, { cwd: root, encoding: 'utf8' }).stdout || '').trimEnd();

const open = [];
const folder = join(root, CHANGES);
for (const change of existsSync(folder) ? readdirSync(folder) : []) {
  const path = join(folder, change, TASKS);
  if (!existsSync(path)) continue;
  for (const m of readFileSync(path, 'utf8').matchAll(/^\s*- \[ \]\s*(.+?)\s*$/gm)) open.push(`- ${change}: ${m[1]}`);
}

const note = join(root, NOTE);
mkdirSync(dirname(note), { recursive: true });
writeFileSync(note, [
  '# Where we left off',
  '',
  'Written by a hook, not by the agent. It does not say whether the tests pass: run them before going on.',
  '',
  `Written: ${new Date().toLocaleString('en-GB')}`,
  `Branch: ${git('branch', '--show-current') || 'none'}`,
  `Last commit: ${git('log', '-1', '--format=%h %s') || 'none'}`,
  '',
  'Uncommitted files:',
  git('status', '--short') || 'none',
  '',
  'Unticked tasks:',
  open.join('\n') || 'none',
  ''
].join('\n'));
