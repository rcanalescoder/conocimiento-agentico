// .claude/hooks/start.mjs
// When the session opens, shows the agent the project rules and where the work was left.
// Whatever a SessionStart hook prints goes into the agent's context.
// Reads from .claude/hooks/project.json: onStart.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Default values. Do not change them here: whatever differs in your project goes in .claude/hooks/project.json.
const FILES = ['docs/constitution.md', 'docs/handover.md', 'throwaway/where-we-left-off.md'];

// Reads .claude/hooks/project.json. Returns the values (the defaults where a key is missing) and any faults it found.
const isPath = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TYPES = {
  paths: [(v) => Array.isArray(v) && v.every(isPath), 'a list of relative paths, without ".."']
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

// At the start, the project is the folder the session is opened in.
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const { values, faults } = readConfiguration(root, { onStart: ['paths', FILES] });
if (faults.length) console.error(`${faults.join(' ')} For whatever fails, the default values are used.`);
for (const file of values.onStart) {
  const path = join(root, file);
  if (existsSync(path)) console.log(`\n## ${file}\n\n${readFileSync(path, 'utf8').trim()}`);
}
