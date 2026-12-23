// Checks the Prophecy & Fulfillment data: every reference points at a real chapter, every speaker
// id exists, no pair repeats, texts stay short, and every game has enough questions on every level.
// Run:  node scripts/check_prophecy.mjs
import { COLLECTIONS, PROPHECIES, CHAINS, refChapter, matchQuestions, whoQuestions, gapQuestions, chainSteps, chainsOf, gapOf, askable, poolOf } from '../js/prophecy/data.js';
import { bookById } from '../data/books.js';
import { profile } from '../data/people/all.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const warn = (msg) => console.log('·', msg);
const checkRef = (r, where) => {
  const c = refChapter(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${r} is past the end of ${bookById(c[0]).name}`);
};
const ids = new Set();
const PLAIN = new Set(['God', 'A psalm writer', 'A man of God', 'Sons of Korah', 'Ethan the Ezrahite', 'Jehu son of Hanani']);
for (const p of PROPHECIES) {
  const w = `${p.c} ${p.ot}`;
  checkRef(p.ot, w); checkRef(p.nt, w);
  if (ids.has(p.id)) fail(`${w}: pair repeats (${p.id})`);
  ids.add(p.id);
  if (!p.by) fail(`${w}: no speaker`);
  else if (!PLAIN.has(p.by) && !profile(p.by)) fail(`${w}: no person "${p.by}" (add it to PLAIN if it's a plain name)`);
  for (const [k, t] of [['o', p.o], ['f', p.f]]) if (t.length > 82) fail(`${w}: ${k} is ${t.length} characters (keep it under 82)`);
  if ((p.y == null) !== (p.fy == null) && p.fy != null) fail(`${w}: fy without y`);
}
for (const ch of CHAINS) {
  if (!COLLECTIONS.some((c) => c.id === ch.c)) fail(`chain ${ch.id}: unknown collection ${ch.c}`);
  if (ch.steps.length < 5) fail(`chain ${ch.id}: fewer than 5 steps`);
  for (const s of ch.steps) { checkRef(s.r, `chain ${ch.id}`); if (s.t.length > 72) fail(`chain ${ch.id}: "${s.t}" is too long`); }
}
// Smoke-test the question builders on every level.
for (const level of ['easy', 'medium', 'hard']) {
  for (const c of [...COLLECTIONS.map((x) => [x]), COLLECTIONS]) {
    const name = c.length > 1 ? 'all' : c[0].id;
    const mq = matchQuestions(c, level, 10);
    if (mq.length < 6) fail(`${name} ${level}: only ${mq.length} Match questions`);
    const want = level === 'easy' ? 3 : level === 'medium' ? 4 : 5;
    if (mq.some((q) => q.options.length < want)) fail(`${name} ${level}: Match has too few options`);
    if (poolOf(c, 'medium').filter(askable).length >= 4) {
      const wq = whoQuestions(c, level, 10);
      if (wq.some((q) => new Set(q.options).size !== q.options.length || q.options.length < 3)) fail(`${name} ${level}: Who Spoke It options`);
      if (wq.length < 4) warn(`${name} ${level}: only ${wq.length} Who Spoke It questions`);
    }
    if (poolOf(c, 'medium').filter(gapOf).length >= 4) {
      const gq = gapQuestions(c, level, 10);
      if (gq.some((q) => new Set(q.options).size !== 4)) fail(`${name} ${level}: How Long options`);
      if (gq.length < 4) warn(`${name} ${level}: only ${gq.length} How Long questions`);
    }
    for (const ch of chainsOf(c)) if (chainSteps(ch, level).length < 4) fail(`${ch.id} ${level}: chain too short`);
  }
}
console.log(`${PROPHECIES.length} prophecies in ${COLLECTIONS.length} collections (${PROPHECIES.filter((p) => p.k).length} key, ${PROPHECIES.filter(gapOf).length} with dates), ${CHAINS.length} promise chains. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
