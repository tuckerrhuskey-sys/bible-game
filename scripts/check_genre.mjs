// Checks the Genre mode data: references point at real chapters, genre ids exist, ids don't repeat,
// every letter and book is covered, and every question builder gives clean options on every level.
// Run:  node scripts/check_genre.mjs
import {
  FAMILIES, GENRES, PASSAGES, RIGHT, LINES, PARABLES, LETTERS, BOOK_GENRES, FACTS, ALL_ITEMS, LINE_TYPES, refChapter,
  nameQuestions, rightQuestions, lineQuestions, parableQuestions, letterQuestions, bookQuestions, lessonQuestions,
  genreBossQuestions, finalBossQuestions, reviewQuestion, pool,
} from '../js/genre/data.js';
import { BOOKS, bookById } from '../data/books.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const warn = (msg) => console.log('·', msg);
const checkRef = (r, where) => {
  const c = refChapter(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${r} is past the end of ${bookById(c[0]).name}`);
};
const gids = new Set(GENRES.map((g) => g.id));
const fids = new Set(FAMILIES.map((f) => f.id));

for (const g of GENRES) {
  if (!fids.has(g.fam)) fail(`genre ${g.id}: unknown family ${g.fam}`);
  if (g.signs.length < 3 || g.tips.length < 4 || g.myths.length < 3) fail(`genre ${g.id}: needs 3+ signs, 4+ tips, 3+ myths`);
  for (const r of g.read) checkRef(r, `genre ${g.id} read`);
  const np = PASSAGES.filter((x) => x.g === g.id).length;
  const nr = RIGHT.filter((x) => x.g === g.id).length;
  if (np < 6) fail(`genre ${g.id}: only ${np} passages (want 6+)`);
  if (nr < 4) fail(`genre ${g.id}: only ${nr} Read It Right questions (want 4+)`);
  if (PASSAGES.filter((x) => x.g === g.id && x.k).length < 3) fail(`genre ${g.id}: fewer than 3 key passages`);
}
for (const f of FAMILIES) if (!GENRES.some((g) => g.fam === f.id)) fail(`family ${f.id}: no genres`);

const ids = new Set();
for (const x of ALL_ITEMS) { if (ids.has(x.id)) fail(`id repeats: ${x.id}`); ids.add(x.id); }
for (const x of PASSAGES) { checkRef(x.ref, `passage ${x.ref}`); if (!gids.has(x.g)) fail(`passage ${x.ref}: unknown genre ${x.g}`); if (x.s.length > 95) fail(`passage ${x.ref}: summary is ${x.s.length} characters (keep under 95)`); }
for (const x of RIGHT) {
  checkRef(x.ref, `read-right ${x.ref}`);
  if (!gids.has(x.g)) fail(`read-right ${x.ref}: unknown genre ${x.g}`);
  if (x.wrongs.length < 3) fail(`read-right ${x.ref}: needs 3 wrong readings`);
  if (new Set([x.right, ...x.wrongs]).size !== x.wrongs.length + 1) fail(`read-right ${x.ref}: repeated answer`);
}
for (const x of LINES) { checkRef(x.ref, `line ${x.ref}`); if (!LINE_TYPES[x.type]) fail(`line ${x.ref}: unknown type ${x.type}`); }
for (const x of PARABLES) { checkRef(x.ref, `parable ${x.name}`); }
if (new Set(PARABLES.map((x) => x.name)).size !== PARABLES.length) fail('two parables share a name');
if (new Set(PARABLES.map((x) => x.point)).size !== PARABLES.length) fail('two parables share a main point');
const letterBooks = BOOKS.filter((b) => b.testament === 'NT' && (b.section === 'Letters of Paul' || b.section === 'General Letters')).map((b) => b.id);
for (const id of letterBooks) if (!LETTERS.some((l) => l.book === id)) fail(`letter ${id} missing from letters.js`);
for (const l of LETTERS) { if (!bookById(l.book)) fail(`letter ${l.book}: unknown book`); if (l.clues.length < 3) fail(`letter ${l.book}: fewer than 3 clues`); }
if (new Set(LETTERS.map((x) => x.to)).size !== LETTERS.length) fail('two letters share recipients text');
if (new Set(LETTERS.map((x) => x.problem)).size !== LETTERS.length) fail('two letters share a problem');
for (const b of BOOKS) if (!BOOK_GENRES.some((x) => x.book === b.id)) fail(`book ${b.id} missing from bookmap.js`);
for (const x of BOOK_GENRES) { if (!fids.has(x.fam)) fail(`book ${x.book}: unknown family`); for (const a of x.also) if (!fids.has(a) || a === x.fam) fail(`book ${x.book}: bad "also" ${a}`); }

// Does the right answer stand out by being the longest? (It shouldn't, most of the time.)
const longest = (right, all) => right.length >= Math.max(...all.map((t) => t.length));
const share = (list, f) => Math.round((list.filter(f).length / list.length) * 100);
const rr = share(RIGHT, (x) => longest(x.right, [x.right, ...x.wrongs]));
console.log(`Read It Right: right answer is the longest in ${rr}% (1 in 4 by chance)`);
if (rr > 45) warn('Read It Right: right answers are often the longest; trim them or lengthen the wrong ones');

// Smoke-test every builder on every level.
const okQ = (q, where) => {
  if (!q) return fail(`${where}: no question`);
  const keys = q.options.map((o) => o.key);
  if (new Set(keys).size !== keys.length) fail(`${where}: repeated option (${q.summary})`);
  if (!keys.includes(q.answer)) fail(`${where}: answer not among options (${q.summary})`);
  if (keys.length < 2) fail(`${where}: fewer than 2 options`);
};
for (const level of ['easy', 'medium', 'hard']) {
  const want = level === 'easy' ? 3 : level === 'medium' ? 4 : 5;
  for (let rep = 0; rep < 20; rep++) {
    for (const [nm, fn] of [['name', nameQuestions], ['right', rightQuestions], ['lines', lineQuestions], ['parables', parableQuestions], ['letters', letterQuestions], ['books', bookQuestions]]) {
      const qs = fn(level, 12);
      if (qs.length < 6) fail(`${nm} ${level}: only ${qs.length} questions`);
      qs.forEach((q) => okQ(q, `${nm} ${level}`));
    }
    nameQuestions(level, 12).forEach((q) => { if (q.options.length !== want) fail(`name ${level}: ${q.options.length} options`); });
    for (const g of GENRES) {
      lessonQuestions(g.id, level, 10).forEach((q) => okQ(q, `lesson ${g.id} ${level}`));
      const bq = genreBossQuestions(g.id, level);
      if (bq.length < 8) fail(`boss ${g.id} ${level}: only ${bq.length} questions`);
      bq.forEach((q) => okQ(q, `boss ${g.id} ${level}`));
      if (pool(PASSAGES, level, g.id).length < 3) fail(`${g.id} ${level}: fewer than 3 passages in its pool`);
    }
    finalBossQuestions(level).forEach((q) => okQ(q, `final ${level}`));
  }
  for (const x of ALL_ITEMS) okQ(reviewQuestion(x, level), `review ${x.id} ${level}`);
}

console.log(`${GENRES.length} genres in ${FAMILIES.length} families · ${PASSAGES.length} passages (${PASSAGES.filter((x) => x.k).length} key) · ${RIGHT.length} Read It Right · ${LINES.length} lines · ${PARABLES.length} parables · ${LETTERS.length} letters · ${BOOK_GENRES.length} books · ${FACTS.length} lesson facts. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
