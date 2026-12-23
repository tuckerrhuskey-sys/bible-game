// Checks the Covenants data: every reference points at a real chapter, ids don't repeat, people
// exist, quiz answers don't stand out by length, and every game has enough on every level.
// Run:  node scripts/check_covenants.mjs
import { COVENANTS, LINKS, ITEMS, refChapter, quizPool, fulfillPool, quizQuestions, whichQuestions, fulfillQuestions, builderRound, linkQuestions, nextQuestions, inPlay } from '../js/covenants/data.js';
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
for (const x of ITEMS) { if (ids.has(x.id)) fail(`id repeats: ${x.id}`); ids.add(x.id); }
let longest = 0, quizCount = 0;
for (const c of COVENANTS) {
  const w = c.id;
  if (!profile(c.by)) fail(`${w}: no person "${c.by}"`);
  checkRef(c.key, `${w} key`);
  for (const [, r] of c.read) checkRef(r, `${w} read`);
  for (const p of c.promises) checkRef(p.r, `${w} promise`);
  for (const x of c.clues) { checkRef(x.r, `${w} clue`); if (x.t.length > 90) fail(`${w} clue too long: ${x.t}`); }
  for (const f of c.fulfill) { checkRef(f.ot, `${w} fulfill`); checkRef(f.nt, `${w} fulfill`); }
  for (const q of c.quiz) {
    quizCount++;
    checkRef(q.r, `${w} quiz`);
    if (q.w.length !== 3) fail(`${w}: "${q.q}" needs 3 wrong answers`);
    if (q.w.includes(q.a)) fail(`${w}: "${q.q}" lists the answer as wrong`);
    const max = Math.max(...q.w.map((x) => x.length));
    if (q.a.length > max * 1.35 && q.a.length - max > 6) { longest++; warn(`${w}: answer stands out by length: "${q.a}"`); }
  }
  for (const d of [1, 2, 3]) if (c.quiz.filter((q) => q.d === d).length < 5) fail(`${w}: fewer than 5 level-${d} questions`);
  if (c.fulfill.length < 5) fail(`${w}: fewer than 5 fulfillments`);
  if (c.clues.length < 6) fail(`${w}: fewer than 6 clues`);
}
for (const l of LINKS) { checkRef(l.r, `link ${l.from}`); }
// Smoke-test the question builders on every level.
for (const level of ['easy', 'medium', 'hard']) {
  for (const c of COVENANTS) {
    if (quizPool([c], level).length < 5) fail(`${c.id} ${level}: too few quiz questions`);
    const fq = fulfillQuestions([c], level, 6);
    if (fq.some((q) => q.options.length < (level === 'easy' ? 3 : 4))) fail(`${c.id} ${level}: Promise to Fulfillment has too few options`);
    if (fulfillPool([c], level).length < 2) fail(`${c.id} ${level}: too few fulfillments`);
  }
  const wq = whichQuestions(inPlay(level), level, 14);
  if (wq.length < 10) fail(`${level}: only ${wq.length} Which Covenant? questions`);
  for (let i = 0; i < 20; i++) { const b = builderRound(level); if (b.pieces.length < 4) fail(`${level}: builder round too small`); }
  if (linkQuestions(level, 6).length < 3) fail(`${level}: too few links`);
  if (level === 'hard' && nextQuestions(level, 3).length < 3) fail('hard: too few next questions');
  quizQuestions(COVENANTS, level, 10);
}
console.log(`${COVENANTS.length} covenants · ${quizCount} quiz questions · ${ITEMS.length} review items · ${longest} long answers`);
if (bad) { console.log(`${bad} problem(s)`); process.exit(1); }
console.log('✓ Covenants data looks good');
