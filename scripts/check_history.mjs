// Checks the History & Culture data: references point at real chapters, ids don't repeat, group ids
// exist, right answers don't give themselves away by length, and every game builds on every level.
// Run:  node scripts/check_history.mjs
import {
  ERAS, CARDS, QUESTIONS, TIMELINE, STATEMENTS, SHOCKS, FINDS, FEAST_LIST, MEASURE_LIST, PIECE_LIST, GROUPS,
  refChapter, cardQuestions, groupQuestions, shockQuestions, findQuestions, feastQuestions, calendarRound, measureQuestions,
  pieceQuestions, timelineRound, timelineOf, timelineSize, canTimeline, reviewQ, ATOM_COUNT,
} from '../js/history/data.js';
import { bookById } from '../data/books.js';
import { tooLong as balanceTooLong } from '../js/balance.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const warn = (msg) => console.log('·', msg);
// Every passage in "Genesis 15:9–18; Jeremiah 34:18" (a bare "25:9" reuses the last book).
const NON_BIBLE = /Maccabees/;
function checkRefs(r, where) {
  if (!r) return fail(`${where}: missing reference`);
  let book = null;
  for (const part of r.split(/;\s*/)) {
    if (NON_BIBLE.test(part)) continue;
    let c = refChapter(part);
    if (!c && book && /^\d/.test(part)) c = refChapter(`${book} ${part}`);
    if (!c) { fail(`${where}: can't read reference "${part}" in "${r}"`); continue; }
    book = bookById(c[0]).name;
    if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${part} is past the end of ${book}`);
  }
}
const ids = new Set();
const uniq = (id, where) => { if (ids.has(id)) fail(`${where}: id repeats (${id})`); ids.add(id); };
// The right answer shouldn't be clearly the longest choice.
const tooLong = balanceTooLong;
let longCount = 0;

for (const e of ERAS) {
  if (!e.intro || !e.name || !e.span) fail(`${e.id}: missing name, span, or intro`);
  if (e.cards.length < 6) fail(`${e.id}: only ${e.cards.length} cards`);
  if (e.cards.filter((c) => c.k).length < 3) fail(`${e.id}: fewer than 3 key cards`);
  for (const c of e.cards) {
    uniq(c.id, `${e.id} card`);
    checkRefs(c.r, `${e.id} card "${c.t}"`);
    if (c.x.length > 480) warn(`${e.id} card "${c.t}": text is ${c.x.length} characters`);
    if (c.qs.length < 2) fail(`${e.id} card "${c.t}": fewer than 2 questions`);
    if (c.k && !c.qs.some((q) => q.d === 1)) fail(`${e.id} key card "${c.t}": no Easy question`);
    for (const q of c.qs) {
      uniq(q.id, `${e.id} question`);
      if (q.w.length !== 3) fail(`${e.id} "${q.q}": needs exactly 3 wrong answers`);
      if (q.w.includes(q.a) || new Set(q.w).size !== q.w.length) fail(`${e.id} "${q.q}": repeated answer`);
      if (![1, 2, 3].includes(q.d)) fail(`${e.id} "${q.q}": bad difficulty`);
      if (tooLong(q.a, q.w)) { longCount++; warn(`${e.id} "${q.q}": right answer stands out by length`); }
    }
  }
  for (const t of e.timeline) { uniq(t.id, `${e.id} timeline`); checkRefs(t.r, `${e.id} timeline "${t.t}"`); if (typeof t.y !== 'number') fail(`${e.id} timeline "${t.t}": no year`); if (/\b\d{3,4}\b/.test(t.t)) fail(`${e.id} timeline "${t.t}": has a date in its text`); }
  for (const g of e.groups) { uniq(g.id, `${e.id} group`); checkRefs(g.r, `${e.id} group "${g.s}"`); if (!GROUPS[g.g]) fail(`${e.id} group: no group "${g.g}"`); }
  for (const x of e.shock) {
    uniq(x.id, `${e.id} shock`); checkRefs(x.r, `${e.id} shock`);
    if (x.w.length !== 3) fail(`${e.id} shock "${x.p}": needs 3 wrong answers`);
    if (tooLong(x.a, x.w)) { longCount++; warn(`${e.id} shock "${x.p}": right answer stands out by length`); }
  }
  for (const a of e.finds) { uniq(a.id, `${e.id} find`); checkRefs(a.r, `${e.id} find "${a.name}"`); }
}
for (const f of FEAST_LIST) { uniq(f.id, 'feast'); checkRefs(f.ref, `feast ${f.name}`); if (f.ntref) checkRefs(f.ntref, `feast ${f.name}`); }
for (const m of MEASURE_LIST) { uniq(m.id, 'measure'); checkRefs(m.ref, `measure ${m.unit}`); }
for (const p of PIECE_LIST) { uniq(p.id, 'piece'); checkRefs(p.ref, `piece ${p.name}`); checkRefs(p.ntref, `piece ${p.name}`); }

// Smoke-test every builder on every level.
for (const level of ['easy', 'medium', 'hard']) {
  for (const eras of [...ERAS.map((e) => [e]), ERAS]) {
    const name = eras.length > 1 ? 'all' : eras[0].id;
    const cq = cardQuestions(eras, level, 10);
    if (cq.length < 6) fail(`${name} ${level}: only ${cq.length} card questions`);
    const want = level === 'easy' ? 3 : 4;
    for (const q of [...cq, ...groupQuestions(eras, level, 10), ...shockQuestions(eras, level, 8), ...findQuestions(eras, level, 8)]) {
      if (q.options.length !== want && q.kind !== 'g') fail(`${name} ${level}: ${q.kind} question has ${q.options.length} options`);
      if (new Set(q.options).size !== q.options.length) fail(`${name} ${level}: repeated option in "${q.prompt}"`);
      if (!q.options.includes(q.answer)) fail(`${name} ${level}: answer missing from options in "${q.prompt}"`);
    }
    if (canTimeline(eras)) {
      for (let i = 0; i < 5; i++) {
        const r = timelineRound(timelineOf(eras), level, timelineSize(level));
        if (!r || r.items.length < 4) { fail(`${name} ${level}: timeline round too short`); break; }
      }
    }
  }
  for (const q of [...feastQuestions(level, 12), ...measureQuestions(level, 20), ...pieceQuestions(level, 8)]) {
    if (new Set(q.options).size !== q.options.length || !q.options.includes(q.answer)) fail(`${level}: bad ${q.kind} question "${q.prompt}"`);
  }
  if (calendarRound(level).items.length < 5) fail(`${level}: calendar round too short`);
}
for (const id of ids) if (!id.startsWith('c:') && !reviewQ(id, 'medium')) fail(`review can't rebuild ${id}`);

console.log(`${ERAS.length} eras: ${CARDS.length} cards (${CARDS.filter((c) => c.k).length} key), ${QUESTIONS.length} questions, ${TIMELINE.length} timeline items, ${STATEMENTS.length} group statements, ${SHOCKS.length} culture shocks, ${FINDS.length} finds; ${FEAST_LIST.length} feasts, ${MEASURE_LIST.length} measures, ${PIECE_LIST.length} Tabernacle pieces. ${ATOM_COUNT} reviewable items. ${longCount} long-answer warnings. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
