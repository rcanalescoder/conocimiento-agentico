// .claude/hooks/start.mjs
// When the session opens, shows the agent the project rules and where the work was left.
// Whatever a SessionStart hook prints goes into the agent's context.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Adapt these paths to your project.
const FILES = ['docs/constitution.md', 'docs/handover.md', 'throwaway/where-we-left-off.md'];

// At the start, the project is the folder the session is opened in.
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
for (const file of FILES) {
  const path = join(root, file);
  if (existsSync(path)) console.log(`\n## ${file}\n\n${readFileSync(path, 'utf8').trim()}`);
}
