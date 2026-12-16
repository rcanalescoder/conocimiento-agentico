// .claude/hooks/pending.mjs
// When the agent finishes its answer, tells you if any tasks are still unticked. It does not stop it from finishing.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Adapt this to your project: every changes/<change>/tasks.md is checked.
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
const folder = join(rootOf(event.cwd), CHANGES);
let open = 0;
for (const change of existsSync(folder) ? readdirSync(folder) : []) {
  const path = join(folder, change, TASKS);
  if (existsSync(path)) open += (readFileSync(path, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
}
if (open) console.log(JSON.stringify({ systemMessage: `Unticked tasks in ${CHANGES}/: ${open}.` }));
