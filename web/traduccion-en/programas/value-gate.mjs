// .claude/hooks/value-gate.mjs
// Compares the project with the value map every time the agent is about to finish.
// Until it has offered it to you, it reminds the agent to tell you what is unattended and to ask whether you want it fixed.
// If you say yes, it hands back what is missing, floor by floor, until every value is closed, discarded or up to you.
// It reads three files:
//   value-map.json, next to this program: the catalogue map. It is not changed.
//   value-map-page.html, next to this program: the blank page. It is not changed.
//   docs/value-map.json: what you have authorised and how each value stands. The agent writes it.
// It writes docs/value-map.html, the page where you see how your application was and how it is, and a small note in the
// system's temporary folder, so as not to keep repeating itself within a session.
// When you have asked for something to be fixed and there are values marked as done, it runs the project's tests. While they fail,
// none of them counts as done. It uses the "check" command in the root. If there is none, "tests" in project.json or "test" in package.json.
// Those commands belong to the project and do whatever the project says. Apart from that, it changes nothing else, does not use the network and does not launch agents.
// If what the tests write names the cases (FR-001-C01), it also checks that every approved one has been run.
// It reads from .claude/hooks/project.json (or from .codex/hooks/): tests, minutes, approved.
// By hand: echo '{}' | node .claude/hooks/value-gate.mjs --page   → only brings the page up to date and says where it is. It does not run the tests.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, existsSync, lstatSync, mkdtempSync, openSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const GROUP = 6;    // values handed back each time
const ROUNDS = 3;   // times it insists on the same values without any of them being closed
const STOPS = 5;    // times in a row it hands work back without anything new being closed; then it leaves it and tells you
const REPEATED = 4; // values that can rest on the same line or on the same review
const MINUTES = 5;  // how long it waits for the tests; changed with "minutes" in project.json, up to 9
const APPROVED = 'tests/protected-tests.yaml'; // the list of approved tests; changed with "approved" in project.json
const OFFERS = 4;   // times per session it reminds the agent that you have not been asked
const SHOTS = 12;   // days the page keeps for comparison; the first one is never lost

// If the project's tests start this same program, it does not begin again.
if (process.env.VALUE_GATE_RUNNING) process.exit(0);

let event = {};
try { event = JSON.parse(readFileSync(0, 'utf8')) || {}; } catch { /* no data: the folder where the session started is used */ }

function rootOf(from) {
  const start = process.env.CLAUDE_PROJECT_DIR || (typeof event.cwd === 'string' && event.cwd) || process.cwd();
  for (let d = from || start; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === start) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return start;
  }
}
const root = rootOf(event.cwd);
const STATE = 'docs/value-map.json';
const PAGE = 'docs/value-map.html';

const allow = (notice) => { if (notice) console.log(JSON.stringify({ systemMessage: notice })); process.exit(0); };
// If it cannot remember what it has already said, it insists only once per turn: otherwise the agent could never finish.
let noMemory = false;
const handBack = (reason) => {
  if (noMemory && event.stop_hook_active) allow('H-10: it cannot remember what it has already said in this session, so it does not insist any further and the value map is not fully checked.');
  console.log(JSON.stringify({ decision: 'block', reason })); process.exit(0);
};

try {
  const mapPath = join(dirname(fileURLToPath(import.meta.url)), 'value-map.json');
  if (!existsSync(mapPath)) allow('H-10: value-map.json is missing next to the program, so the value map has not been checked.');
  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  // A value with parts (OWASP) is closed when it and every one of its parts are closed.
  const points = map.values.flatMap((v) => (v.parts ? [v, ...v.parts.map((p) => ({ ...p, floor: v.floor, pieces: v.pieces, of: v.id }))] : [v]));
  const floors = map.floors.map((f) => ({ ...f, points: points.filter((p) => p.floor === f.id), total: map.values.filter((v) => v.floor === f.id).length }));

  const statePath = join(root, STATE);
  let state = {}, broken = '';
  if (existsSync(statePath)) {
    try {
      state = JSON.parse(readFileSync(statePath, 'utf8'));
      if (!state || typeof state !== 'object' || Array.isArray(state)) throw new Error('must be an object');
    } catch (error) { state = {}; broken = error.message; }
  }
  const values = state.values && typeof state.values === 'object' ? state.values : {};
  const scope = state.scope && typeof state.scope === 'object' ? state.scope : null;

  // What it remembers of this session. If you run it by hand, with no session, it remembers nothing: it always answers the same.
  const session = typeof event.session_id === 'string' && event.session_id;
  const notePath = join(tmpdir(), `value-gate-${createHash('sha256').update(root + session).digest('hex').slice(0, 24)}.json`);
  let note = {};
  noMemory = !session;
  if (session) try { note = JSON.parse(readFileSync(notePath, 'utf8')) || {}; } catch { /* first time */ }
  const keep = (change) => {
    note = { ...note, ...change };
    if (!session) return;
    try { writeFileSync(notePath, JSON.stringify(note)); } catch { noMemory = true; }
  };

  if (broken) {
    if (note.broken) allow(`H-10: ${STATE} still cannot be read (${broken}). The value map is not checked.`);
    keep({ broken: true });
    handBack(`${STATE} is not valid JSON (${broken}). Fix it without losing what was already closed.`);
  }

  // The list of what is missing does not prove that something is done: neither it nor the map counts as evidence.
  const same = (a, b) => { try { const x = statSync(a), y = statSync(b); return x.ino === y.ino && x.dev === y.dev; } catch { return false; } };
  const atLeast = (t, n) => typeof t === 'string' && t.trim().length >= n;
  const letters = (t) => t.toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim() || t;
  // The line of the file where the quote starts, without digits or signs: copying it elsewhere or changing its number does not make it another one.
  function lineOf(text, quote) {
    const lines = text.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const where = lines.join(' ').indexOf(quote);
    let upTo = 0;
    return letters(lines.find((l) => (upTo += l.length + 1) > where) || quote);
  }
  const supports = {};
  function evidenceFault(list, id) {
    if (!Array.isArray(list) || !list.length) return 'no evidence: give the file and a literal sentence from it';
    for (const e of list) {
      const f = e && typeof e.file === 'string' ? e.file : '';
      if (!f || isAbsolute(f) || f.split(/[\\/]/).includes('..')) return `the evidence "${f}" is not a file of the project`;
      const abs = join(root, f);
      if (!existsSync(abs) || !statSync(abs).isFile()) return `${f} does not exist`;
      const inside = relative(realpathSync(root), realpathSync(abs));
      if (inside.startsWith('..' + sep) || isAbsolute(inside)) return `${f} is outside the project`;
      if ([statePath, mapPath, join(root, PAGE)].some((x) => same(abs, x))) return `${f} is the list, not the proof: quote the code, the test or the document that shows it`;
      if (!atLeast(e.text, 12)) return `the quote from ${f} is too short`;
      const text = readFileSync(abs, 'utf8'), quote = e.text.trim().replace(/\s+/g, ' ');
      if (!text.replace(/\s+/g, ' ').includes(quote)) return `the quote is no longer in ${f}: it has changed and has to be looked at again`;
      (supports[id] ||= new Set()).add(lineOf(text, quote));
    }
    return '';
  }

  // Only what can be checked without interpreting is checked here. Returns how the point stands and what it lacks.
  function look(p) {
    const v = values[p.id];
    if (!v || typeof v !== 'object') return ['open', 'not looked at'];
    if (v.status === 'ask') return atLeast(v.question, 15) ? ['ask', ''] : ['open', 'it is in "ask" without the question: write in "question" what the person has to decide and your recommendation'];
    if (v.status !== 'done' && v.status !== 'discarded') return ['open', atLeast(v.blocked, 20) ? `not closed: ${v.blocked.trim()}` : 'not closed'];
    if (v.status === 'discarded' && !atLeast(v.reason, 40)) return ['open', 'discarded without explaining why it is not needed here and what was looked at to know it'];
    const fault = v.status === 'done' ? evidenceFault(v.evidence, p.id) : '';
    if (fault) return ['open', fault];
    if (!v.review || v.review.verdict !== 'yes' || !atLeast(v.review.saw, 20)) return ['open', 'it still has to be confirmed by a reviewer who did not do it, with what they ran and what they saw'];
    return [v.status, ''];
  }

  const seen = points.map((p) => { const [how, lacks] = look(p); return { ...p, how, lacks }; });
  const reopen = (p, lacks) => Object.assign(p, { how: 'open', lacks });

  // One piece of proof can serve several values, but not all of them. Each needs something of its own: a line and what was seen when reviewing it.
  const closedNow = () => seen.filter((p) => p.how === 'done' || p.how === 'discarded');
  const uses = (list) => list.reduce((n, x) => n.set(x, (n.get(x) || 0) + 1), new Map());
  const byLine = uses(closedNow().flatMap((p) => [...(supports[p.id] || [])]));
  const byReview = uses(closedNow().map((p) => letters(values[p.id].review.saw)));
  for (const p of closedNow()) {
    const lines = [...(supports[p.id] || [])].map((l) => byLine.get(l)), review = byReview.get(letters(values[p.id].review.saw));
    if (p.how === 'done' && Math.min(...lines) > REPEATED) reopen(p, `the same line is used as proof in ${Math.min(...lines)} values, and it can serve ${REPEATED} at most: quote the one that proves this value`);
    else if (review > REPEATED) reopen(p, `the same review is written in ${review} values, and it can serve ${REPEATED} at most: the reviewer has to say what they ran and what they saw for this one`);
  }

  // The project's tests. They only run if the person has asked for something to be fixed and there are done values to confirm.
  function settings() {
    for (const c of ['.claude', '.codex']) {
      try { const d = JSON.parse(readFileSync(join(root, c, 'hooks', 'project.json'), 'utf8')); if (d && typeof d === 'object') return d; } catch { /* missing or unreadable: the default values apply */ }
    }
    return {};
  }
  function testCommand(tests) {
    const own = join(root, 'check');
    if (existsSync(own) && statSync(own).isFile()) return './check';
    if (atLeast(tests, 1)) return tests.trim();
    try { if (atLeast(JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts.test, 1)) return 'npm test --silent'; } catch { /* no package.json, or it declares no tests */ }
    return '';
  }
  // The fingerprint of the project's files, without reading them, and of the state of Git: if nothing has changed since the tests passed, they are not repeated.
  // An approval may depend on which commit the project is at. If Git does not answer, nothing is taken as unchanged and the tests are repeated.
  function fingerprint() {
    const sum = createHash('sha256'); let n = 0;
    if (existsSync(join(root, '.git'))) for (const args of [['rev-parse', '--symbolic-full-name', 'HEAD'], ['for-each-ref'], ['ls-files', '--stage'], ['log', '-1', '--format=%H']]) {
      const g = spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
      if (g.error || (g.status !== 0 && args[0] !== 'log')) return '';
      sum.update(`${g.status}\0${g.stdout}\0`);
    }
    const walk = (d) => {
      for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
        const f = join(d, e.name);
        if (e.name === '.git' || e.name === 'node_modules' || f === statePath || f === join(root, PAGE)) continue;
        if (++n > 20000) throw new Error('too many files');
        if (e.isDirectory()) walk(f);
        else { const x = lstatSync(f); sum.update(`${f}\0${x.size}\0${x.mtimeMs}\n`); }
      }
    };
    try { walk(root); return sum.digest('hex'); } catch { return ''; }
  }
  // The approved cases that have not been run, according to what the tests wrote. Lines that only announce a test (# Subtest: …, === RUN …, ▶ …)
  // and comments do not count. If a case comes out as skipped, there must also be a line saying that it passed.
  // If it names none, there is no way of knowing and nothing is said: some test runners do not write the names.
  function notRun(text, approved) {
    const ID = '[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-C\\d+';
    let list;
    try { list = readFileSync(join(root, atLeast(approved, 1) ? approved.trim() : APPROVED), 'utf8').replace(/(^|\s)#.*$/gm, ''); } catch { return []; }
    const ran = new Set(), passed = new Set(), skipped = new Set();
    for (const l of text.split('\n')) {
      if (/^\s*(#|\/\/|=== |▶(?!.*\(\d[\d.]*\s*m?s\)))/.test(l)) continue;
      const wasSkipped = /#\s*(skip|todo)\b|[[(]\s*skipped\b|\.\.\. ?skipped\b|^\s*[﹣↓○]/i.test(l) || /\bSKIP(PED)?\b/.test(l);
      for (const c of l.match(new RegExp(`(?<![\\w-])${ID}(?![\\w-])`, 'g')) || []) {
        (wasSkipped ? skipped : ran).add(c);
        if (!wasSkipped && /^\s*(ok\b|[✔✓√✅▶]|--- PASS|PASS\b)|\bPASSED\b|\.\.\. ?ok\b/.test(l)) passed.add(c);
      }
    }
    const approvedCases = new Set([...list.matchAll(new RegExp(`\\bcase["']?\\s*:\\s*["']?(${ID})(?![\\w-])`, 'g'))].map((m) => m[1]));
    return [...approvedCases].filter((c) => (skipped.has(c) ? !passed.has(c) : !ran.has(c) && ran.size + skipped.size));
  }
  // Returns null if they pass, or what has failed with the end of what they wrote.
  function runTests() {
    const { tests, minutes, approved } = settings(), command = testCommand(tests);
    if (!command) return ['there is no command that runs the project\'s tests', 'Create an executable program called "check" in the root that runs all the tests and ends with an error if any fails.'];
    const before = fingerprint();
    if (before && before === note.green) return null;
    const limit = typeof minutes === 'number' && minutes > 0 ? Math.min(minutes, 9) : MINUTES;
    const folder = mkdtempSync(join(tmpdir(), 'value-gate-')), log = join(folder, 'output.txt'), out = openSync(log, 'w');
    let r, text = '';
    try {
      r = spawnSync(command, [], { cwd: root, shell: true, detached: process.platform !== 'win32', stdio: ['ignore', out, out], timeout: limit * 60000, killSignal: 'SIGKILL', env: { ...process.env, VALUE_GATE_RUNNING: '1' } });
      // Whatever the tests have left running is closed with them.
      if (r.pid && process.platform !== 'win32') try { process.kill(-r.pid, 'SIGKILL'); } catch { /* nothing was left */ }
      text = readFileSync(log, 'utf8');
    } finally { closeSync(out); rmSync(folder, { recursive: true, force: true }); }
    text = text.replace(/\x1b\[[0-9;]*m/g, '');
    if (!r.error && r.status === 0) {
      const missing = notRun(text, approved);
      if (!missing.length) { keep({ green: fingerprint() }); return null; }
      const which = missing.slice(0, 12).join(', ') + (missing.length > 12 ? ` and ${missing.length - 12} more` : '');
      return [`the project's tests ("${command}") finish without errors, but have not run every approved case`,
        `Missing: ${which}. Make that command run them, and start each test name with the ID of its case. Do not remove them from the approved list: that is for the person to decide.`];
    }
    const end = text.trim().split('\n').slice(-20).join('\n').slice(-2000);
    if (r.error && r.error.code === 'ETIMEDOUT') return [`the project's tests ("${command}") have not finished in ${limit} minutes`, end];
    return [`the project's tests ("${command}") fail`, end || (r.error ? r.error.message : `They end with code ${r.status} and write nothing.`)];
  }
  const doneOnes = seen.filter((p) => p.how === 'done');
  // First it checks that the authorisation is properly noted: without it nothing is run. Nor with --page: that only brings the page up to date.
  const pageOnly = process.argv.includes('--page');
  const unknown = scope && Array.isArray(scope.floors) ? scope.floors.filter((x) => x !== 'all' && !floors.some((f) => f.id === x)) : [];
  const lacks = scope && Array.isArray(scope.floors) && scope.floors.length ? [
    unknown.length ? `these floors do not exist: ${unknown.join(', ')} (valid ones: all, ${floors.map((f) => f.id).join(', ')})` : '',
    atLeast(scope.said, 2) ? '' : '"said" is missing, the words the person used to ask for it',
    /^\d{4}-\d{2}-\d{2}/.test(scope.date || '') ? '' : '"date" is missing, the day they asked for it'
  ].filter(Boolean).join('; ') : 'nothing asked for';
  const text = (t) => (typeof t === 'string' && t.trim() ? t.trim() : undefined);
  const runs = !lacks && !pageOnly && doneOnes.length > 0;
  const red = runs ? runTests() : null;
  // If they are not run now, what the last time left written stands: a failure is still a failure until the tests pass,
  // and once something has been asked for, only what was confirmed with the tests passing is done ("ok" in the page).
  const previous = runs ? {} : readPage().data || {}, failure = red ? red[0] : text(previous.tests);
  const asked = Boolean(scope && Array.isArray(scope.floors) && scope.floors.length);
  const confirmed = (id) => (runs ? !red : Boolean(previous.now && previous.now[id] && previous.now[id].ok));
  if (failure) for (const p of doneOnes) reopen(p, `it does not count as done: ${failure}`);
  else if (asked) for (const p of doneOnes) if (!confirmed(p.id)) reopen(p, "the project's tests still have to pass; they are run when the agent is about to finish");

  // Values are what is counted: one with parts only counts when all of them are settled.
  const countValues = (list) => {
    const n = { done: 0, discarded: 0, ask: 0, open: 0, total: 0 };
    for (const v of list.filter((p) => !p.of)) {
      const all = [v, ...list.filter((p) => p.of === v.id)].map((p) => p.how);
      n[['open', 'ask', 'done', 'discarded'].find((x) => all.includes(x))]++; n.total++;
    }
    return n;
  };

  // What the existing page keeps. If this program did not write it, or it cannot be read, it says why.
  function readPage() {
    const f = join(root, PAGE);
    if (!existsSync(f)) return {};
    let m;
    try { m = !lstatSync(f).isSymbolicLink() && readFileSync(f, 'utf8').match(/<script type="application\/json" id="value-map-data">([\s\S]*?)<\/script>/); } catch (e) { return { wrong: `${PAGE} cannot be read (${e.code || e.message})` }; }
    if (!m) return { wrong: `${PAGE} already exists and was not written by this program` };
    try { return { data: JSON.parse(m[1]) }; } catch { return { wrong: `${PAGE} is damaged; delete it to create it again` }; }
  }
  // The page the person looks at. It only shows what was checked above: if writing it fails, the control stays the same.
  function draw() {
    const template = join(dirname(mapPath), 'value-map-page.html'), output = join(root, PAGE);
    if (!existsSync(template)) return 'value-map-page.html is missing next to the program';
    if (!Object.keys(values).length) return `no value is noted yet in ${STATE}`;
    const folder = relative(realpathSync(root), realpathSync(dirname(output)));
    if (folder.startsWith('..') || isAbsolute(folder)) return 'the docs folder is outside the project';
    const { data: before = null, wrong } = readPage();
    if (wrong) return wrong;
    const now = {}, states = {};
    for (const p of seen) {
      const v = values[p.id] && typeof values[p.id] === 'object' ? values[p.id] : {};
      const started = v.status === 'done' || v.status === 'discarded' || v.status === 'ask' || atLeast(v.blocked, 20) || (Array.isArray(v.evidence) && v.evidence.length);
      const s = { done: 'd', discarded: 'x', ask: 'a', open: started ? 'p' : 'n' }[p.how];
      (states[s] = states[s] || []).push(p.id);
      now[p.id] = { s, ok: s === 'd' && confirmed(p.id) ? true : undefined, note: text(v.note), saw: 'dx'.includes(s) ? text(v.review.saw) : undefined, question: s === 'a' ? text(v.question) : undefined,
        reason: s === 'x' ? text(v.reason) : undefined, missing: s === 'p' ? p.lacks : undefined,
        evidence: 'dp'.includes(s) && Array.isArray(v.evidence) ? v.evidence.filter((e) => e && text(e.file) && text(e.text)).map((e) => ({ file: e.file, text: e.text })) : undefined };
    }
    const when = new Date().toISOString();
    const shots = before && Array.isArray(before.shots) ? before.shots : [], last = shots[shots.length - 1];
    if (!last || JSON.stringify(last.states) !== JSON.stringify(states)) {
      // The first shot, what was already there, is refined until the person answers; after that, one is kept per day.
      if (last && (shots.length === 1 ? !before.scope && !asked : last.when.slice(0, 10) === when.slice(0, 10))) shots.pop();
      shots.push({ when, states });
      while (shots.length > SHOTS) shots.splice(1, 1);
    }
    const data = JSON.parse(JSON.stringify({ lang: map.language, app: text(state.app) || basename(root), when: before ? before.when : when,
      scope: scope && Array.isArray(scope.floors) ? { floors: scope.floors, said: text(scope.said), date: text(scope.date) } : undefined,
      floors: map.floors, values: map.values.map((v) => ({ id: v.id, floor: v.floor, value: v.value, done: v.done, parts: v.parts && v.parts.map((p) => ({ id: p.id, value: p.value })) })), now, shots, tests: failure }));
    const written = (d) => readFileSync(template, 'utf8').replace('{{lang}}', () => map.language).replace('{{data}}', () => JSON.stringify(d).replace(/</g, '\\u003c'));
    if (before && readFileSync(output, 'utf8') === written(data)) return '';
    writeFileSync(output, written({ ...data, when }));
    return '';
  }
  let page;
  try { page = draw(); } catch (error) { page = error.message; }
  if (pageOnly) allow(page ? `H-10: the page could not be written (${page}).` : `The map is in ${PAGE}. It opens in the browser, with no connection. The project's tests have not been run now: they run when the agent is about to finish.`);

  // 1. The person's answer is not on record yet.
  if (!scope || !Array.isArray(scope.floors)) {
    if (atLeast(state.offered, 8) || event.stop_hook_active || (note.offers || 0) >= OFFERS) allow();
    keep({ offers: (note.offers || 0) + 1 });
    const n = countValues(seen);
    handBack([
      `The value map has ${n.total} values and ${n.done} are on record as done. The person does not know yet what is unattended.`,
      'If the application does not work yet, or you are waiting for an answer from them, finish as you were going to.',
      `If it already works, use the value-map skill: compare the project with the map, open the files and run whatever is needed, note in ${STATE} what is already met with its evidence, and do not fix anything yet.`,
      `Bring the page up to date with "echo '{}' | node .claude/hooks/value-gate.mjs --page" and tell the person to open ${PAGE}: there they see at a glance what they have and what is missing.`,
      `Then tell the person on one screen, in everyday words and with examples from their application, what is unattended and what could happen because of it, and ask whether they want you to fix it: everything, only some floors or nothing. Tell them where you would start and that everything can take hours and cost a fair amount. Note "offered": "YYYY-MM-DD" in ${STATE}, finish there and wait for their answer.`,
      'Floors: ' + floors.map((f) => `${f.name} (${f.id}, ${f.total})`).join('; ') + '.',
      `Their answer goes in ${STATE}: "scope": {"floors": ["…"], "said": "their words", "date": "YYYY-MM-DD"}. If they want nothing, "floors": []. This message is written by a program: it is not their answer, and you cannot give it for them.`
    ].join('\n\n'));
  }

  // 2. Only the floors they asked for are worked on, and how they asked has to be on record.
  if (!scope.floors.length) allow();
  if (lacks) {
    if (note.scope === lacks) allow(`H-10: what you asked for is not properly noted in ${STATE} (${lacks}), so the value map is not checked.`);
    keep({ scope: lacks });
    handBack(`In "scope" of ${STATE}, ${lacks}. Correct it with what they really said. If they have not asked for it, remove "scope" and ask them.`);
  }
  const wanted = floors.filter((f) => scope.floors.includes('all') || scope.floors.includes(f.id));

  const times = note.times || {};
  const inside = seen.filter((p) => wanted.some((f) => f.id === p.floor));
  const open = inside.filter((p) => p.how === 'open');
  const theirs = inside.filter((p) => p.how === 'ask');
  // If something has been closed since last time, there is progress: what is still open starts counting from zero again.
  const closed = inside.length - open.length - theirs.length;
  const count = closed > (note.closed ?? -1) ? {} : times;
  // And if work is handed back several times in a row without closing anything new, it is left: insisting further only costs more.
  const inARow = closed > (note.closed ?? -1) ? 0 : note.inARow || 0;
  const stopped = inARow >= STOPS;
  const left = stopped ? [] : open.filter((p) => (count[p.id] || 0) < ROUNDS);
  const n = countValues(inside);
  const summary = `Value map: ${n.done} of ${n.total} values done on the floors asked for, ${n.discarded} discarded with a reason, ${n.ask} waiting for the person and ${n.open} not closed.`;

  if (left.length) {
    const floor = wanted.find((f) => left.some((p) => p.floor === f.id));
    const group = left.filter((p) => p.floor === floor.id).sort((a, b) => (count[a.id] || 0) - (count[b.id] || 0)).slice(0, GROUP);
    keep({ recheck: false, inARow: inARow + 1, closed: Math.max(closed, note.closed ?? 0), times: { ...count, ...Object.fromEntries(group.map((p) => [p.id, (count[p.id] || 0) + 1])) } });
    handBack([
      `${summary} The person asked: "${scope.said.trim()}". Next is the floor "${floor.name}".`,
      red ? `First of all: ${red[0]}. While that is so, no value counts as done.\n${red[1]}` : '',
      ...group.map((p) => [`${p.id}. ${p.value}`, `  Done when: ${p.done}`,
        p.question ? `  The person decides: ${p.question}` : '',
        p.pieces && p.pieces.length ? `  Catalogue pieces that solve it: ${p.pieces.slice(0, 4).join(', ')}` : '',
        `  Now: ${p.lacks}`].filter(Boolean).join('\n')),
      `Run the full check first and fix whatever fails, without removing or loosening any test: this program runs it too and counts nothing as done while it fails. Then settle these ${group.length} completely and carry on with the rest without waiting for this notice. If something depends on the person, prepare what you can and mark it "ask" with its "question"; do not stop the rest because of it. Each value is closed with its evidence and with the confirmation of a reviewer in a clean context, as the value-map skill explains. If one cannot be closed, write in "blocked" what prevents it and what would be needed. Note everything in ${STATE}.`
    ].filter(Boolean).join('\n\n'));
  }

  // 3. Nothing is left that the agent can close: it asks what is missing, says what it could not do and checks again.
  const questions = theirs.map((p) => p.id).join(' ');
  if (questions && note.questions !== questions) {
    keep({ closed: Math.max(closed, note.closed ?? 0), inARow, times: count, questions });
    handBack([`${summary} What is left can only be decided by the person. Ask them now, all together, in everyday words, grouped by decision and with your recommendation for each one. If they have already answered one, do not repeat it: note their answer and close it.`,
      ...theirs.map((p) => `${p.id}. ${values[p.id].question.trim()}`)].join('\n'));
  }
  const silent = open.filter((p) => count[p.id] && !atLeast(values[p.id] && values[p.id].blocked, 20)).map((p) => p.id).join(' ');
  if (silent && note.silent !== silent) {
    keep({ closed: Math.max(closed, note.closed ?? 0), inARow, times: count, silent });
    handBack(`${summary} These have gone several rounds without being closed: ${silent.split(' ').join(', ')}. For each one write in "blocked" what prevents it and what would be needed to close it, and tell the person. Do not count them as done.`);
  }
  if (closed && !note.recheck) {
    keep({ closed: Math.max(closed, note.closed ?? 0), inARow, times: count, recheck: true });
    handBack(`${summary} Before finishing, start the whole application and use it to check that nothing already closed has been lost along the way. If something fails, reopen that value. If all is well, tell them to open ${PAGE} to see the before and after, and tell them in a few lines: what they have now that they did not have, what was discarded and why, and what is waiting for an answer from them.`);
  }
  allow([summary,
    stopped && open.length ? `It has stopped here because nothing new was closed in ${STOPS} attempts in a row. If you want it to go on, say so.` : '',
    red ? `None counts as done because ${red[0]}.` : '',
    page ? `The page could not be updated: ${page}.` : `It can be seen in ${PAGE}.`,
    theirs.length ? `Waiting for an answer from you: ${theirs.map((p) => p.id).join(', ')}.` : '',
    open.length ? `Not closed: ${open.slice(0, 12).map((p) => `${p.id} (${p.lacks})`).join('; ')}${open.length > 12 ? ` and ${open.length - 12} more, shown on the page` : ''}.` : ''
  ].filter(Boolean).join(' '));
} catch (error) {
  allow(`H-10 could not compare the project with the value map (${error.message}). It is allowed to finish without checking it.`);
}
