// Checks the Hebrew & Greek data: every reference points at a real chapter, every phrase has one
// [bracketed] English word that the word's English list covers, ids are unique, people and map
// links exist, and every game builds enough sound questions on every level.
// Run:  node scripts/check_words.mjs
import {
  SETS, WORDS, FAMILIES, PAIRS, NAME_GROUPS, NAMES, wordById, refChapter, splitPhrase, overlaps,
  meaningQuestions, underQuestions, familyQuestions, pairQuestions, nameQuestions, meaningAnswers, poolOf,
} from '../js/words/data.js';
import { bookById } from '../data/books.js';
import { profile } from '../data/people/all.js';
import { placeById } from '../js/map/data.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const warn = (msg) => console.log('·', msg);
const checkRef = (r, where) => {
  const c = refChapter(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${r} is past the end of ${bookById(c[0]).name}`);
};
const seen = new Set();
for (const w of WORDS) {
  const where = `${w.set} ${w.tr}`;
  if (seen.has(w.id)) fail(`${where}: id ${w.id} repeats`);
  seen.add(w.id);
  for (const k of ['script', 'tr', 'pron', 'gloss', 'note']) if (!w[k]) fail(`${where}: no ${k}`);
  if (!w.eng.length) fail(`${where}: no English renderings`);
  if (!w.uses.length) fail(`${where}: no uses`);
  if (w.lang === 'heb' && !/[\u0590-\u05FF]/.test(w.script)) fail(`${where}: script isn't Hebrew`);
  if (w.lang === 'grk' && !/[\u0370-\u03FF\u1F00-\u1FFF]/.test(w.script)) fail(`${where}: script isn't Greek`);
  if (w.note.length > 220) fail(`${where}: note is ${w.note.length} characters (keep it under 220)`);
  if (w.gloss.length > 60) fail(`${where}: gloss is too long`);
  for (const u of w.uses) {
    checkRef(u.r, where);
    const [, b] = splitPhrase(u.t);
    if (!b) fail(`${where}: "${u.t}" has no [bracketed] word`);
    else if (!w.eng.some((e) => e.toLowerCase() === b.toLowerCase())) fail(`${where}: [${b}] isn't in its English list (${w.eng.join(', ')})`);
    if (u.t.length > 90) fail(`${where}: phrase is ${u.t.length} characters (keep it under 90)`);
  }
  if (meaningAnswers(w).length < 1) fail(`${where}: no typed answers`);
}
for (const f of FAMILIES) {
  if (f.items.length < 2) fail(`family ${f.id}: fewer than 2 words`);
  for (const i of f.items) { const w = wordById(i.id); if (!w) fail(`family ${f.id}: no word ${i.id}`); else if (w.lang !== f.lang) fail(`family ${f.id}: ${i.id} is the wrong language`); }
}
for (const [a, b] of PAIRS) {
  if (!wordById(a) || !wordById(b)) fail(`pair ${a} / ${b}: missing word`);
  else if (wordById(a).lang === wordById(b).lang) fail(`pair ${a} / ${b}: same language`);
}
const nseen = new Set();
for (const n of NAMES) {
  if (nseen.has(n.id)) fail(`name ${n.name}: id repeats`);
  nseen.add(n.id);
  checkRef(n.r, `name ${n.name}`);
  if (n.p && !profile(n.p)) warn(`name ${n.name}: no person "${n.p}" (no link shown)`);
  if (n.place && !placeById(n.place)) fail(`name ${n.name}: no map place "${n.place}"`);
}
// Smoke-test the question builders on every level, many times over.
for (const level of ['easy', 'medium', 'hard']) {
  const want = level === 'easy' ? 3 : level === 'medium' ? 4 : 5;
  for (let rep = 0; rep < 20; rep++) {
    for (const sets of [...SETS.map((s) => [s]), SETS]) {
      const name = sets.length > 1 ? 'all' : sets[0].id;
      if (poolOf(sets, level).length < 5) fail(`${name} ${level}: only ${poolOf(sets, level).length} words`);
      for (const q of meaningQuestions(sets, level, 12)) {
        if (q.dir === 'type') continue;
        if (q.options.length < want) fail(`${name} ${level}: Meaning Match has ${q.options.length} options for ${q.w.tr}`);
        if (q.options.some((x) => x !== q.w && overlaps(x, q.w))) fail(`${name} ${level}: Meaning Match has two right answers for ${q.w.tr}`);
      }
      for (const q of underQuestions(sets, level, 12)) {
        if (q.options.length < want) fail(`${name} ${level}: Under the English has ${q.options.length} options for ${q.w.tr}`);
        if (new Set(q.options).size !== q.options.length) fail(`${name} ${level}: Under the English repeats an option`);
        if (level !== 'hard' && q.options.some((x) => x !== q.w && overlaps(x, q.w))) fail(`${name} ${level}: Under the English has two right answers for ${q.w.tr}`);
      }
    }
    for (const q of familyQuestions(FAMILIES, level, 12)) if (new Set(q.options).size !== q.options.length) fail(`family ${q.f.id}: repeated option`);
    for (const q of pairQuestions(level, 10)) if (q.options.some((x) => x !== q.answer && overlaps(x, q.answer))) fail(`pair ${q.w.tr}: two right answers`);
    for (const groups of [...NAME_GROUPS.map((g) => [g]), NAME_GROUPS]) {
      for (const q of nameQuestions(groups, level, 12)) {
        if (q.dir === 'type') continue;
        if (q.options.length < want) fail(`names ${level}: ${q.n.name} has ${q.options.length} options`);
      }
    }
  }
}
const key = WORDS.filter((w) => w.k).length;
console.log(`${WORDS.length} words (${key} key, ${WORDS.filter((w) => w.lang === 'heb').length} Hebrew, ${WORDS.filter((w) => w.lang === 'grk').length} Greek) in ${SETS.length} sets, ${FAMILIES.length} families, ${PAIRS.length} pairs, ${NAMES.length} names. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
