// Checks the Themes data: every reference points at a real chapter, stops are in Bible order with
// one stop per chapter, Fill the Gap words are in their verses, texts stay short, links point at
// real pages, and every game has enough questions on every level.
// Run:  node scripts/check_themes.mjs   (after editing stops with w, rerun build_theme_verses.mjs)
import { THEMES, STOPS, ECHOES, NAMES, parseRef, refOrder, blankVerse, threadStops, echoQuestions, whichQuestions, fillQuestions, fillPool, nameQuestions } from '../js/themes/data.js';
import { bookById } from '../data/books.js';
import { COLLECTIONS } from '../data/prophecy/all.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const checkRef = (r, where) => {
  const c = parseRef(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c.ch > bookById(c.id).chapters) fail(`${where}: ${r} is past the end of ${bookById(c.id).name}`);
};
const ids = new Set();
for (const x of [...STOPS, ...ECHOES, ...NAMES]) { if (ids.has(x.id) && x.kind !== 'echo') fail(`${x.id} repeats`); ids.add(x.id); }
const echoIds = new Set();
for (const e of ECHOES) { if (echoIds.has(e.id)) fail(`echo ${e.id} is in two themes`); echoIds.add(e.id); }

for (const t of THEMES) {
  if (t.stops.length < 14) fail(`${t.id}: only ${t.stops.length} stops`);
  if (t.echoes.length < 6) fail(`${t.id}: only ${t.echoes.length} echoes`);
  if (t.stops.filter((s) => s.k).length < 6) fail(`${t.id}: fewer than 6 key stops`);
  if (fillPool([t], 'easy').length < 4) fail(`${t.id}: fewer than 4 key stops with a Fill the Gap word`);
  if (t.reflect.length < 2) fail(`${t.id}: fewer than 2 reflection questions`);
  const words = new Set();
  t.stops.forEach((s, i) => {
    const w = `${t.id} ${s.r}`;
    checkRef(s.r, w);
    if (i && refOrder(t.stops[i - 1].r, s.r) >= 0) fail(`${w}: out of Bible order`);
    const a = i && parseRef(t.stops[i - 1].r), b = parseRef(s.r);
    if (a && a.id === b.id && a.ch === b.ch) fail(`${w}: two stops in one chapter (Thread It can't order them)`);
    if (s.t.length > 45) fail(`${w}: title is ${s.t.length} characters (keep it under 46)`);
    if (s.p.length > 125) fail(`${w}: point is ${s.p.length} characters (keep it under 126)`);
    if (s.w) {
      if (!blankVerse(s)) fail(`${w}: "${s.w}" isn't in the verse (rerun build_theme_verses.mjs?)`);
      if (words.has(s.w.toLowerCase())) fail(`${w}: "${s.w}" is blanked twice in this theme`);
      words.add(s.w.toLowerCase());
    }
  });
  for (const e of t.echoes) {
    checkRef(e.ot, `${t.id} echo`); checkRef(e.nt, `${t.id} echo`);
    if (parseRef(e.ot).book > 38 || parseRef(e.nt).book < 39) fail(`${t.id} echo ${e.ot} → ${e.nt}: must go Old → New Testament`);
    if (e.o.length > 82 || e.n.length > 82) fail(`${t.id} echo ${e.ot}: line too long`);
  }
  for (const [, href] of t.see) {
    const m = href.match(/^#\/prophecy\/c\/(\w+)$/);
    if (m && !COLLECTIONS.some((c) => c.id === m[1])) fail(`${t.id}: see-also link to unknown prophecy collection ${m[1]}`);
  }
}
for (const n of NAMES) { checkRef(n.r, `name ${n.name}`); if (n.meaning.length > 60) fail(`name ${n.name}: meaning too long`); }

// Smoke-test the question builders on every level, many times over.
for (let rep = 0; rep < 30; rep++) for (const level of ['easy', 'medium', 'hard']) {
  for (const c of [...THEMES.map((t) => [t]), THEMES]) {
    const name = c.length > 1 ? 'all' : c[0].id;
    const want = level === 'easy' ? 3 : level === 'medium' ? 4 : 5;
    const eq = echoQuestions(c, level, 6);
    if (eq.length < 5 || eq.some((q) => q.options.length < want || new Set(q.options).size !== q.options.length)) fail(`${name} ${level}: Echo Match options`);
    const fq = fillQuestions(c, level, 8);
    if (fq.length < 4) fail(`${name} ${level}: only ${fq.length} Fill the Gap questions`);
    if (level !== 'hard' && fq.some((q) => q.options.length < (level === 'easy' ? 3 : 4) || new Set(q.options.map((o) => o.toLowerCase())).size !== q.options.length)) fail(`${name} ${level}: Fill the Gap options`);
    if (c.length === 1) {
      const ts = threadStops(c[0], level);
      if (ts.length < (level === 'easy' ? 4 : level === 'medium' ? 5 : 7)) fail(`${name} ${level}: Thread It has only ${ts.length} stops`);
    }
  }
  const wq = whichQuestions(level, 12);
  if (wq.some((q) => q.options.length < (level === 'easy' ? 3 : level === 'medium' ? 4 : 5) || new Set(q.options).size !== q.options.length)) fail(`${level}: Which Theme? options`);
  const nq = nameQuestions(level, 12);
  if (nq.some((q) => new Set(q.options.map((o) => (q.dir === 'ref' ? o.r : q.dir === 'name' ? o.name : o.meaning))).size !== q.options.length)) fail(`${level}: Names of God options repeat`);
}
console.log(`${THEMES.length} themes, ${STOPS.length} stops (${STOPS.filter((s) => s.k).length} key, ${STOPS.filter((s) => s.w).length} with Fill the Gap), ${ECHOES.length} echoes, ${NAMES.length} names`);
if (bad) { console.log(`${bad} problem(s)`); process.exit(1); }
console.log('✓ all good');
