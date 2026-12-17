// .claude/hooks/protect-ratified.mjs
// Before an edit, asks for permission if the file is ratified. If it cannot check, it blocks.
// It only sees the editing tools. Terminal commands are checked by watch-terminal.mjs (H-08).
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Adapt these paths to your project and use the same ones in watch-terminal.mjs.
const FOLDERS = ['cases/', 'tests/teeth/', '.claude/'];
const FILES = ['docs/constitution.md', 'tests/teeth.yaml'];
// The ratified tests, one per line: "- test: tests/fee.test.mjs".
// Tests that are not on the list can be created and changed without permission. If the project has no list, none is protected.
const INVENTORY = 'tests/teeth.yaml';
// A specification is ratified if it says so in a line such as "Status: ratified".
const SPECIFICATIONS = 'specs/';
const RATIFIED = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// If the entry starts with a header and the status is there, that is the one that counts.
const isRatified = (text) => {
  const header = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const field = header && /^\s*(estado|status)\s*:.*$/im.exec(header[1]);
  return RATIFIED.test(field ? field[0] : text);
};

function block(reason) {
  console.error('Edit blocked: ' + reason);
  process.exit(2);
}

// The real path, even if the file does not exist yet or is reached through a link.
function realPath(path) {
  if (existsSync(path)) return realpathSync(path);
  return dirname(path) === path ? path : join(realPath(dirname(path)), basename(path));
}

// The folder of the project the file belongs to. If it is in another copy of the repository (a worktree), it is that one.
function rootOf(path) {
  const start = realpathSync(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  for (let d = dirname(path); ; d = dirname(d)) {
    if (d === start || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}

function ratifiedTests(root) {
  const path = join(root, INVENTORY);
  if (!existsSync(path)) return [];
  const text = readFileSync(path, 'utf8');
  const tests = [...text.matchAll(/^\s*(?:-\s*)?test:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1]);
  const entries = text.split(/\r?\n/).filter((l) => /^\s*-\s/.test(l)).length;
  if (entries !== tests.length) block(`${INVENTORY} has an entry without its "test:" line.`);
  if (new Set(tests).size !== tests.length) block(`${INVENTORY} has a repeated test.`);
  const missing = tests.find((p) => !existsSync(join(root, p)));
  if (missing) block(`${INVENTORY} names ${missing}, which does not exist.`);
  return tests;
}

try {
  const event = JSON.parse(readFileSync(0, 'utf8'));
  const input = event.tool_input || {};
  const requested = input.file_path || input.notebook_path;
  if (typeof requested !== 'string' || !requested.trim()) block('there is no telling which file is to be edited.');
  const path = realPath(resolve(event.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), requested));
  const root = rootOf(path);
  const file = relative(root, path).split(sep).join('/');

  // On Mac and Windows, "Cases/" and "cases/" are the same folder.
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  const inside = (folder) => file.toLowerCase().startsWith(folder.toLowerCase());
  const isProtected = FOLDERS.some(inside)
    || FILES.some((f) => same(f, file))
    || ratifiedTests(root).some((p) => same(p, file))
    || (inside(SPECIFICATIONS) && existsSync(path) && isRatified(readFileSync(path, 'utf8')));

  if (isProtected) {
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `${file} is protected. Review the change before accepting it.`
    } }));
  }
} catch (error) {
  block(error.message);
}
