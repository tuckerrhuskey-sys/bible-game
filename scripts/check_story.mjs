// Checks the Story / Timeline data: every reference points at a real chapter, every person id exists,
// no event text repeats, and texts stay short. Run:  node scripts/check_story.mjs
import { ERAS, EVENTS, refChapter, BOOK_FIT, eraById, orderSet, pairSet, nextQuestions, dateQuestions, eraQuestions, bookQuestions, poolOf } from '../js/story/data.js';
import { bookById, BOOKS } from '../data/books.js';
import { profile } from '../data/people/all.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const checkRef = (r, where) => {
  const c = refChapter(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${r} is past the end of ${bookById(c[0]).name}`);
};
const texts = new Set();
for (const era of ERAS) {
  if (!era.intro || !era.read?.length) fail(`${era.id}: missing intro or read list`);
  for (const [, r] of era.read) for (const part of r.split(/,\s*(?=[1-3]?\s?[A-Z])/)) checkRef(part, `${era.id} read`);
  for (const e of era.events) {
    checkRef(e.r, e.id);
    for (const p of e.p) if (!profile(p)) fail(`${e.id}: no person "${p}"`);
    if (texts.has(e.t)) fail(`${e.id}: text repeats`);
    texts.add(e.t);
    if (e.t.length > 72) fail(`${e.id}: text is ${e.t.length} characters (keep it under 72)`);
    if (/\b\d{3,4}\s?(BC|AD)\b/.test(e.t)) fail(`${e.id}: has a date in its text`);
  }
}
for (const b of BOOKS) {
  const f = BOOK_FIT[b.id];
  if (!f) fail(`no BOOK_FIT for ${b.id}`);
  else if (!eraById(f[0]) || (f[2] || []).some((x) => !eraById(x))) fail(`BOOK_FIT ${b.id}: unknown era`);
}
// Smoke-test the question builders on every level.
for (const level of ['easy', 'medium', 'hard']) {
  for (const era of ERAS) {
    const pool = poolOf([era], level);
    const o = orderSet(pool, level);
    if (o.length < 4) fail(`${era.id} ${level}: only ${o.length} events for Timeline Sort`);
    if (pairSet(pool, level, 10).length < 8) fail(`${era.id} ${level}: too few Before or After pairs`);
    const nq = nextQuestions([era], level, 8);
    if (nq.length < 6 || nq.some((q) => q.options.length < 4)) fail(`${era.id} ${level}: What Happens Next is short`);
  }
  if (eraQuestions(ERAS, level, 10).some((q) => q.options.length < 3)) fail(`${level}: Which Era options`);
  if (bookQuestions(ERAS, level, 10).some((q) => q.options.length < 3)) fail(`${level}: Book Fit options`);
  if (dateQuestions(EVENTS, 10).some((q) => q.options.length < 4)) fail(`${level}: date options`);
}
console.log(`${EVENTS.length} events in ${ERAS.length} eras (${EVENTS.filter((e) => e.k).length} key, ${EVENTS.filter((e) => e.d).length} dated). ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
