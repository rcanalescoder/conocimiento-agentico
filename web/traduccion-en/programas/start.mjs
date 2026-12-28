// .claude/hooks/start.mjs
// When the session opens, shows the agent the project rules and where the work was left.
// Whatever a SessionStart hook prints goes into the agent's context.
// Reads from .claude/hooks/project.json: onStart.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
const FILES = ['docs/constitution.md', 'docs/handover.md', 'throwaway/workpoint.md'];

// Reads project.json from .claude/hooks/ (or .codex/hooks/). Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
  paths: [(v) => Array.isArray(v) && v.every(isPath), 'a list of relative paths, without ".."']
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

// At the start, the project is the folder the session is opened in: the Claude Code variable or, if it is missing, the folder the tool sends.
let event = {};
try { if (!process.stdin.isTTY) event = JSON.parse(readFileSync(0, 'utf8')); } catch { /* no data: the session folder is used */ }
// If the session is opened in a folder inside the repository, it goes up to the one that has .git; without Git, it stays in the session folder.
function rootOf(start) {
  for (let d = start; ; d = dirname(d)) {
    if (existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
const root = process.env.CLAUDE_PROJECT_DIR || rootOf((typeof event.cwd === 'string' && event.cwd) || process.cwd());
const { values, faults } = readConfiguration(root, { onStart: ['paths', FILES] });
if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
for (const file of values.onStart) {
  const path = join(root, file);
  if (existsSync(path)) console.log(`\n## ${file}\n\n${readFileSync(path, 'utf8').trim()}`);
}
