// .claude/hooks/what-applies.mjs
// When the agent opens a code file, or creates one, shows it the requirements, decisions and contracts that name it.
// It acts on reading, not on editing, because the notice arrives with the result of the tool: on editing it would be too late.
// It only informs: it never blocks an edit. What stops a merge is the repository check.
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Where each thing is. Adapt it to your project.
const AGREEMENTS = ['specs', 'adr', 'contracts'];
// Nothing is reported about these: they are not code.
const NOT_CODE = /^(specs|cases|adr|contracts|changes|intentions|docs|throwaway|\.claude|\.git)\//i;
const MAXIMUM = 12;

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
// The paths a text names: "src/game/balls.js" or a whole folder, "src/game/**".
const paths = (text) => text.match(/[\w@.-]+(?:\/[\w@.*-]+)+/g) || [];
const names = (text, file) => paths(text).some((r) => {
  const clean = r.replace(/^\.\//, '').replace(/\.$/, '');
  if (!clean.includes('*')) return clean === file;
  const pattern = clean.split('**').map((x) => x.split('*').map((y) => y.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*');
  return new RegExp(`^${pattern}$`).test(file);
});
// What the document says, without the header or the headings, in a few lines.
const summary = (text) => text.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^#.*$/gm, '').replace(/\s+/g, ' ').trim().slice(0, 300);

try {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  const requested = (input.tool_input || {}).file_path || (input.tool_input || {}).notebook_path;
  if (typeof requested !== 'string' || !requested.trim()) process.exit(0);
  const path = realPath(resolve(input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), requested));
  const root = rootOf(path);
  const file = relative(root, path).split(sep).join('/');
  if (file.startsWith('../') || NOT_CODE.test(file)) process.exit(0);

  const documents = AGREEMENTS.filter((c) => existsSync(join(root, c))).flatMap((c) =>
    readdirSync(join(root, c), { recursive: true }).map((f) => `${c}/${String(f).split(sep).join('/')}`)
      .filter((f) => /\.(md|json|ya?ml)$/i.test(f)).map((f) => ({ f, text: readFileSync(join(root, f), 'utf8') })));
  const found = new Set(documents.filter((d) => names(d.text, file)));
  // The decisions each requirement found refers to: decided_by: ADR-003 → adr/003-….md
  for (const d of [...found]) for (const [, n] of d.text.matchAll(/\bADR-(\d+)\b/g))
    for (const a of documents) if (a.f.startsWith('adr/') && new RegExp(`^(adr-)?0*${Number(n)}\\b`, 'i').test(basename(a.f))) found.add(a);

  if (found.size) {
    const list = [...found].slice(0, MAXIMUM).map((d) => `- ${d.f}${d.f.endsWith('.md') ? ': ' + summary(d.text) : ''}`);
    if (found.size > MAXIMUM) list.push(`- and ${found.size - MAXIMUM} more.`);
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse',
      additionalContext: `Before changing ${file}, take into account what has already been agreed about it:\n${list.join('\n')}\nIf the change does not fit with any of this, say so before going on.` } }));
  }
} catch (e) {
  console.error('Could not look for what applies to the file: ' + e.message);
}
