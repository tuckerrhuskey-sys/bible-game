// Checks the Old + New Combo: clues for all 66 books, every Old-to-New reference, and that every
// question maker gives full, unambiguous choices on every level.
// Run:  node scripts/check_combo.mjs
import { BOOKS, CLUES, LINKS, bookById, isBook, drawChapters, mixedQuestions, mixedStatements, mixedPeople, clueQuestions, linkQuestion, linkQuestions, shelfQuestions, orderBooks, sideStatements, questionById } from '../js/combo/data.js';
import { loadBook, chapterPack } from '../js/content.js';
import { CHAPTER_GAMES } from '../js/games/index.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };

// Clues
const seen = new Set();
for (const b of BOOKS) {
  const c = CLUES[b.id];
  if (c?.length !== 4) { fail(`${b.id}: needs 4 clues`); continue; }
  const bare = b.name.replace(/^\d /, '');
  for (const t of c) {
    if (new RegExp(`\\b${bare}\\b`).test(t)) fail(`${b.id}: clue gives away the name: ${t}`);
    if (t.length > 95) fail(`${b.id}: clue is ${t.length} characters: ${t}`);
    if (seen.has(t)) fail(`${b.id}: clue repeats: ${t}`);
    seen.add(t);
  }
  for (const o of BOOKS) if (isBook(b.name, o.id) !== (b === o)) fail(`typing "${b.name}" is wrong for ${o.name}`);
}
for (const id of Object.keys(CLUES)) if (!bookById(id)) fail(`clues for unknown book ${id}`);
for (const [typed, id, want] of [['first samuel', '1samuel', true], ['II kings', '2kings', true], ['2 samuel', '1samuel', false], ['john', '1john', false], ['Song of Songs', 'songofsolomon', true], ['Phillipians', 'philippians', true], ['Revelations', 'revelation', true], ['philemon', 'philippians', false]]) {
  if (isBook(typed, id) !== want) fail(`typing "${typed}" for ${id} should be ${want}`);
}

// Links
const checkRef = (ref, testament) => {
  const m = /^(.*?) (\d+):\d/.exec(ref);
  const b = m && BOOKS.find((x) => x.name === m[1]);
  if (!b || b.testament !== testament || Number(m[2]) > b.chapters) fail(`bad ${testament} reference: ${ref}`);
};
if (new Set(LINKS.map((l) => l.id)).size !== LINKS.length) fail('a link repeats');
for (const l of LINKS) {
  checkRef(l.ot, 'OT'); checkRef(l.nt, 'NT');
  for (const t of [l.o, l.n]) if (t.length > 85) fail(`${l.id}: too long: ${t}`);
}

// Every chapter has every chapter game (the Combo progress counts rely on it)
for (const b of BOOKS) {
  const content = await loadBook(b.id);
  for (let n = 1; n <= b.chapters; n++) {
    const p = chapterPack(b.id, content, n);
    const missing = p ? CHAPTER_GAMES.filter((g) => !g.available(p)).map((g) => g.id) : ['all games'];
    if (missing.length) fail(`${b.name} ${n} is missing ${missing.join(', ')}`);
  }
}

// Question makers, many times over
const checkQs = async (name, qs, want) => {
  if (qs.length !== want) fail(`${name}: ${qs.length} of ${want} questions`);
  for (const q of qs) {
    if (/\b(undefined|null|NaN)\b/.test(`${q.q}${q.a}${q.r || ''}${q.from || ''}`)) fail(`${name}: broken question ${q.q}`);
    const strict = !q.id?.startsWith('q|');
    if (strict && (q.w.length !== 3 || new Set([q.a, ...q.w]).size !== 4)) fail(`${name}: bad choices for ${q.q}: ${[q.a, ...q.w]}`);
    if (q.match && !q.match(q.a)) fail(`${name}: right answer not accepted: ${q.a}`);
  }
};
const whole = Object.fromEntries(BOOKS.map((b) => [b.id, Array.from({ length: b.chapters }, (_, i) => i + 1)]));
for (const level of ['easy', 'medium', 'hard']) {
  for (const l of LINKS) for (const back of [true, false]) await checkQs(`link ${level}`, [linkQuestion(l, level, back)], 1);
  for (let i = 0; i < 60; i++) {
    await checkQs(`clues ${level}`, clueQuestions(level, 20), 20);
    await checkQs(`links ${level}`, linkQuestions(level, level === 'hard' ? 12 : 10), level === 'hard' ? 12 : 10);
    await checkQs(`shelf ${level}`, shelfQuestions(level, 15), 15);
    if (new Set(orderBooks(level)).size !== { easy: 4, medium: 5, hard: 7 }[level]) fail(`order ${level}`);
    const drawn = await drawChapters(whole);
    const ot = drawn.filter((p) => p[0].book.testament === 'OT').length;
    if (drawn.length !== 10 || ot !== 5) fail(`whole-Bible draw isn't balanced: ${ot} of ${drawn.length} from the Old Testament`);
    const qs = mixedQuestions(drawn, level, 20);
    await checkQs(`mixed ${level}`, qs, 20);
    if (mixedStatements(drawn, level, 60).length < 40) fail(`true/false ${level}: too few`);
    const ppl = mixedPeople(drawn, level, 7);
    if (ppl.length !== 7 || new Set(ppl.map((p) => p.name)).size !== 7) fail(`people ${level}: ${ppl.length}`);
    for (const q of [qs[0], clueQuestions(level, 1)[0], linkQuestions(level, 1)[0]]) if ((await questionById(q.id, level))?.q == null) fail(`can't rebuild ${q.id}`);
  }
  if (sideStatements(level).length < 40) fail(`Old or New ${level}: too few`);
  // The smallest mixes someone could have
  for (const b of BOOKS) {
    const drawn = await drawChapters({ [b.id]: [1] });
    if (mixedQuestions(drawn, level, 15).length < 8) fail(`${b.name} 1 alone, ${level}: too few questions`);
  }
}
console.log(`${BOOKS.length} books, ${seen.size} clues, ${LINKS.length} Old-to-New links. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
