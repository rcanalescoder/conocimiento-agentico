// .claude/hooks/pending.mjs
// When the agent is about to finish, checks whether any tasks are still unticked.
// If you tell it nothing else, it warns you how many are left and lets the agent finish.
// If you name the current change when you open the session, it does not let the agent finish while that change has unticked tasks:
//   Mac and Linux:      SDD_CHANGE=surcharge-cap claude
//   Windows PowerShell: $env:SDD_CHANGE="surcharge-cap"; claude
// With Codex it is the same, with codex instead of claude.
// If H-10 is installed and it is its turn to send the work back, this program only warns: two hooks do not hold up the same finish.
// Reads from .claude/hooks/project.json: changes, tasks.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const change = (process.env.SDD_CHANGE || '').trim();

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
const CHANGES = 'changes';
const TASKS = 'tasks.md';

// Reads project.json from .claude/hooks/ (or .codex/hooks/). Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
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

// The project folder being worked in. If the agent has moved to another copy of the repository (a worktree), it is that one.
function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || (typeof event.cwd === 'string' && event.cwd) || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === start) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}

let event = {};
try { event = JSON.parse(readFileSync(0, 'utf8')); } catch { /* no data: the folder where the session started is used */ }
const root = rootOf(event.cwd);
const { values, faults } = readConfiguration(root, { changes: ['path', CHANGES], tasks: ['path', TASKS] });
if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);

const warn = (text) => { console.log(JSON.stringify({ systemMessage: text })); process.exit(0); };

// No change named: counts the empty boxes of every change and warns.
if (!change) {
  const folder = join(root, values.changes);
  let open = 0;
  for (const c of existsSync(folder) ? readdirSync(folder) : []) {
    const path = join(folder, c, values.tasks);
    if (existsSync(path)) open += (readFileSync(path, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
  }
  if (open) warn(`Unticked tasks in ${values.changes}/: ${open}.`);
  process.exit(0);
}

// Can H-10 send the work back at this same finish? It can if it is alongside with its map and has not yet offered you the review, or if you have asked for floors.
function mapRules() {
  const here = dirname(fileURLToPath(import.meta.url));
  if (!existsSync(join(here, 'value-gate.mjs')) || !existsSync(join(here, 'value-map.json'))) return false;
  const path = join(root, 'docs/value-map.json');
  let state = {};
  if (existsSync(path)) try { state = JSON.parse(readFileSync(path, 'utf8')); } catch { return true; }
  if (!state || typeof state !== 'object' || Array.isArray(state)) return true;
  const floors = state.scope && state.scope.floors;
  if (Array.isArray(floors)) return floors.length > 0;
  return !(typeof state.offered === 'string' && state.offered.trim().length >= 8) && !event.stop_hook_active;
}

// Sends the work back to the agent. If it was already sent back and no task has been closed, the agent needs something from you: it may stop.
const memory = join(tmpdir(), `pending-${String(event.session_id || 'session').replace(/[^\w-]/g, '')}.txt`);
function keepGoing(count, reason) {
  if (mapRules()) warn(`${reason} H-04 does not hold the agent back because H-10, the value map check, takes care of this finish.`);
  const before = existsSync(memory) ? Number(readFileSync(memory, 'utf8')) : Infinity;
  writeFileSync(memory, String(count));
  if (event.stop_hook_active && count >= before) warn(`The agent has stopped without finishing. ${reason}`);
  console.log(JSON.stringify({ decision: 'block', reason: `${reason} Finish them. If one depends on the person, tell them which and why; if it is postponed, they add it to .claude/postponed.txt.` }));
  process.exit(0);
}

// If the tasks or the postponements cannot be read, there is no telling what is left: this hook does not hold the agent back for that (siFalla: allow). It lets the agent finish and says so, on stderr and as a warning to you.
try {
  // What you leave for later, one line per task: "surcharge-cap: start of the task text".
  // It is in .claude/, which H-02 and H-08 protect: the agent cannot postpone tasks without asking you.
  const postponed = join(root, '.claude/postponed.txt');
  const allowed = (existsSync(postponed) ? readFileSync(postponed, 'utf8').split(/\r?\n/) : [])
    .filter((l) => l.startsWith(change + ':'))
    .map((l) => l.slice(change.length + 1).trim())
    .filter(Boolean);

  const open = [...readFileSync(join(root, values.changes, change, values.tasks), 'utf8').matchAll(/^\s*- \[ \][ \t]*(.*?)[ \t]*\r?$/gm)]
    .map((m) => m[1] || '(box without text)')
    .filter((t) => !allowed.some((p) => t.startsWith(p)));

  if (open.length) keepGoing(open.length, `Unticked tasks in ${values.changes}/${change}/${values.tasks}: ${open.length} (${open.slice(0, 5).join('; ')}).`);
} catch (error) {
  const cause = error.code === 'ENOENT' ? `${values.changes}/${change}/${values.tasks} does not exist` : error.message;
  const notice = `H-04 could not read the tasks of the change "${change}" (${cause}). The agent is allowed to finish without checking them: fix it and check by hand what is left.`;
  console.error(notice);
  warn(notice);
}
