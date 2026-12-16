// .claude/hooks/pending-strict.mjs
// Does not let the agent finish while the current change has unticked tasks.
// Say which change it is when you open the session:
//   Mac and Linux:      SDD_CHANGE=surcharge-cap claude
//   Windows PowerShell: $env:SDD_CHANGE="surcharge-cap"; claude
// Without that variable it does nothing. Use it instead of pending.mjs, not alongside it.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const change = (process.env.SDD_CHANGE || '').trim();
if (!change) process.exit(0);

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

// Sends the work back to the agent. If it was already sent back and no task has been closed, the agent needs something from you: it may stop.
const memory = join(tmpdir(), `pending-${String(event.session_id || 'session').replace(/[^\w-]/g, '')}.txt`);
function keepGoing(count, reason) {
  const before = existsSync(memory) ? Number(readFileSync(memory, 'utf8')) : Infinity;
  writeFileSync(memory, String(count));
  if (event.stop_hook_active && count >= before) {
    console.log(JSON.stringify({ systemMessage: `The agent has stopped without finishing. ${reason}` }));
    process.exit(0);
  }
  console.log(JSON.stringify({ decision: 'block', reason: `${reason} Finish them. If one depends on the person, tell them which and why; if it is postponed, they add it to .claude/postponed.txt.` }));
  process.exit(0);
}

// What you leave for later, one line per task: "surcharge-cap: start of the task text".
// It is in .claude/, which H-02 and H-08 protect: the agent cannot postpone tasks without asking you.
const postponed = join(root, '.claude/postponed.txt');
const allowed = (existsSync(postponed) ? readFileSync(postponed, 'utf8').split(/\r?\n/) : [])
  .filter((l) => l.startsWith(change + ':'))
  .map((l) => l.slice(change.length + 1).trim())
  .filter(Boolean);

const tasks = join(root, 'changes', change, 'tasks.md');
if (!existsSync(tasks)) keepGoing(1, `changes/${change}/tasks.md does not exist, so there is no telling which tasks are left.`);
const open = [...readFileSync(tasks, 'utf8').matchAll(/^\s*- \[ \]\s*(.+?)\s*$/gm)]
  .map((m) => m[1])
  .filter((t) => !allowed.some((p) => t.startsWith(p)));

if (open.length) keepGoing(open.length, `Unticked tasks in changes/${change}/tasks.md: ${open.length} (${open.slice(0, 5).join('; ')}).`);
