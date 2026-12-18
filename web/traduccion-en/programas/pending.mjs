// .claude/hooks/pending.mjs
// When the agent finishes its answer, tells you if any tasks are still unticked. It does not stop it from finishing.
// Reads from .claude/hooks/project.json: changes, tasks.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
// Every changes/<change>/tasks.md is checked.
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
const folder = join(root, values.changes);
let open = 0;
for (const change of existsSync(folder) ? readdirSync(folder) : []) {
  const path = join(folder, change, values.tasks);
  if (existsSync(path)) open += (readFileSync(path, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
}
if (open) console.log(JSON.stringify({ systemMessage: `Unticked tasks in ${values.changes}/: ${open}.` }));
