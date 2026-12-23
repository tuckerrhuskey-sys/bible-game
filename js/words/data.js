// Hebrew & Greek data and the question builders its games share. No DOM in here
// (scripts/check_words.mjs imports it too).
import { shuffle, sample, normalize } from '../util.js';
import { BOOKS } from '../../data/books.js';
import {
  LANGS, SETS, WORDS, FAMILIES, PAIRS, NAME_GROUPS, NAMES,
  wordById, setById, familyById, partnerOf, nameById, groupById,
} from '../../data/words/all.js';

export { LANGS, SETS, WORDS, FAMILIES, PAIRS, NAME_GROUPS, NAMES, wordById, setById, familyById, partnerOf, nameById, groupById };

const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Psalms 23:1' -> ['psalms', 23]
export function refChapter(r) {
  for (const [name, id] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) {
      const ch = parseInt(r.slice(name.length + 1), 10);
      return ch ? [id, ch] : null;
    }
  }
  return null;
}
export const chapterHref = (r) => { const c = refChapter(r); return c ? `#/book/${c[0]}/${c[1]}` : null; };

// ---------- words ----------
const low = (s) => s.toLowerCase();
// Two words that could both fairly answer the same "what does it mean" question.
export function overlaps(a, b) {
  if (a === b) return true;
  if (normalize(a.gloss) === normalize(b.gloss)) return true;
  const ea = new Set(a.eng.map(low));
  return b.eng.some((e) => ea.has(low(e)));
}
// Words in play: some sets. Easy uses only key words.
export function poolOf(sets, level) {
  const list = sets.flatMap((s) => s.words);
  return level === 'easy' ? list.filter((w) => w.k) : list;
}
const langWords = (lang) => WORDS.filter((w) => w.lang === lang);
// Typed answers that count for a word's meaning: every English rendering, plus each part of the gloss.
export function meaningAnswers(w) {
  const parts = new Set(w.eng);
  const g = w.gloss.replace(/\(([^)]*)\)/g, (_, inner) => { inner.split(/[,;]/).forEach((x) => parts.add(x.replace(/^(literally|also|like|as|often|exact meaning unknown)\s*/i, '').replace(/["“”]/g, ''))); return ''; });
  for (const p of g.split(/[,;]/)) parts.add(p);
  const out = new Set();
  for (const p of parts) {
    const t = p.trim();
    if (!t) continue;
    out.add(t);
    if (/^to /i.test(t)) out.add(t.slice(3));
  }
  return [...out];
}

// Picks n wrong options from candidate lists, in order, skipping anything that clashes.
function pickWrong(lists, n, clash) {
  const out = [];
  for (const list of lists) {
    for (const x of shuffle(list)) {
      if (out.length >= n) return out;
      if (clash(x) || out.some((o) => o === x || clash(x, o))) continue;
      out.push(x);
    }
  }
  return out;
}

// ---------- Meaning Match ----------
// dir 'fwd': word -> pick its meaning. 'back': meaning -> pick the word. 'type': word -> type the meaning (Hard).
export function meaningQuestions(sets, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(poolOf(sets, level), count);
  return list.map((w) => {
    const r = Math.random();
    const dir = level === 'easy' ? 'fwd' : level === 'medium' ? (r < 0.5 ? 'fwd' : 'back') : (r < 0.45 ? 'type' : r < 0.75 ? 'back' : 'fwd');
    if (dir === 'type') return { w, dir, answers: meaningAnswers(w) };
    const set = setById(w.set);
    const lists = level === 'easy' ? [langWords(w.lang)] : [set.words, langWords(w.lang)];
    const wrong = pickWrong(lists, nOpts - 1, (x, o) => overlaps(w, x) || (o && overlaps(x, o)));
    return { w, dir, options: shuffle([w, ...wrong]) };
  });
}

// ---------- Under the English ----------
// A short phrase with the English word highlighted: pick the Hebrew or Greek word behind it.
// Easy and Medium never offer a word that shares an English rendering; Hard does on purpose
// (e.g. agapaō vs phileō for "love"), so you have to know which one that verse uses.
export const siblingsOf = (w) => FAMILIES.filter((f) => f.items.some((i) => i.id === w.id))
  .flatMap((f) => f.items.map((i) => wordById(i.id))).filter((x) => x && x !== w);
export function underQuestions(sets, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(poolOf(sets, level).filter((w) => w.uses.length), count);
  return list.map((w) => {
    const use = w.uses[Math.floor(Math.random() * w.uses.length)];
    const set = setById(w.set);
    const lists = level === 'easy' ? [langWords(w.lang)]
      : level === 'medium' ? [set.words, langWords(w.lang)]
        : [siblingsOf(w), langWords(w.lang).filter((x) => x !== w && overlaps(w, x)), set.words, langWords(w.lang)];
    const clash = level === 'hard'
      ? (x, o) => x === w || (o && normalize(x.gloss) === normalize(o.gloss))
      : (x, o) => overlaps(w, x) || (o && overlaps(x, o));
    const wrong = pickWrong(lists, nOpts - 1, clash);
    return { w, use, options: shuffle([w, ...wrong]) };
  });
}
// 'God is [love]' -> ['God is ', 'love', '']
export function splitPhrase(t) {
  const m = t.match(/^(.*?)\[(.+?)\](.*)$/);
  return m ? [m[1], m[2], m[3]] : [t, '', ''];
}

// ---------- Same Word, Different Original ----------
// mode 'desc': "Which Greek word for 'love' means warm affection between friends?"
// mode 'use':  a phrase from one of the words: which word is behind the English here?
export const familiesIn = (scope) => (scope === 'heb' || scope === 'grk' ? FAMILIES.filter((f) => f.lang === scope) : scope === 'all' ? FAMILIES : [familyById(scope)].filter(Boolean));
export function familyQuestions(fams, level, count) {
  const all = fams.flatMap((f) => f.items.map((it) => ({ f, it, w: wordById(it.id) })));
  const list = fams.length === 1 ? shuffle(all) : sample(all, count);
  return list.map(({ f, it, w }) => {
    const useOk = w.uses.some((u) => w.eng.some((e) => low(splitPhrase(u.t)[1]) === low(e)));
    const mode = level === 'easy' || !useOk ? 'desc' : level === 'medium' ? (Math.random() < 0.3 ? 'use' : 'desc') : (Math.random() < 0.6 ? 'use' : 'desc');
    const use = mode === 'use' ? shuffle(w.uses)[0] : null;
    return { f, it, w, mode, use, options: shuffle(f.items.map((i) => wordById(i.id))) };
  });
}

// ---------- Hebrew meets Greek ----------
export function pairQuestions(level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 4);
  const list = from || sample(PAIRS.map(([h, g]) => (Math.random() < 0.5 ? [wordById(h), wordById(g)] : [wordById(g), wordById(h)])), count);
  return list.map(([w, answer]) => {
    const wrong = pickWrong([langWords(answer.lang)], nOpts - 1, (x, o) => overlaps(answer, x) || (o && overlaps(x, o)));
    return { w, answer, options: shuffle([answer, ...wrong]) };
  });
}

// ---------- Name Meanings ----------
const sameMeaning = (a, b) => normalize(a.meaning) === normalize(b.meaning) || normalize(a.meaning.split(' (')[0]) === normalize(b.meaning.split(' (')[0]);
export const groupsIn = (scope) => (scope === 'all' ? NAME_GROUPS : [groupById(scope)].filter(Boolean));
// Names a typed answer can be: "Peter (Cephas)" -> Peter, Cephas, Peter Cephas; "Massah and Meribah" too.
export function nameAnswers(n) {
  const out = new Set([n.name, n.name.replace(/[()]/g, '')]);
  const m = n.name.match(/^(.*?) \((.*)\)$/);
  if (m) { out.add(m[1]); out.add(m[2]); }
  return [...out];
}
export function nameQuestions(groups, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const pool = groups.flatMap((g) => g.names);
  const list = from || sample(level === 'easy' ? pool.filter((n) => n.k) : pool, count);
  return list.map((n) => {
    const r = Math.random();
    const dir = level === 'easy' ? 'fwd' : level === 'medium' ? (r < 0.55 ? 'fwd' : 'back') : (r < 0.4 ? 'type' : r < 0.7 ? 'back' : 'fwd');
    if (dir === 'type') return { n, dir, answers: NAMES.filter((x) => sameMeaning(x, n)).flatMap(nameAnswers) };
    const same = groupById(n.group).names;
    const wrong = pickWrong([same, NAMES], nOpts - 1, (x, o) => x === n || sameMeaning(x, n) || (o && sameMeaning(x, o)));
    return { n, dir, options: shuffle([n, ...wrong]) };
  });
}
