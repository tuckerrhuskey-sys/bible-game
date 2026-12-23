// Covenants data and the question builders its games share. No DOM in here
// (scripts/check_covenants.mjs imports it too).
import { shuffle, sample } from '../util.js';
import { BOOKS } from '../../data/books.js';
import { COVENANTS, LINKS, ITEMS, covenantById, itemById } from '../../data/covenants/all.js';

export { COVENANTS, LINKS, ITEMS, covenantById, itemById };

export const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const maxD = (level) => lv(level, 1, 2, 3);

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Genesis 9:8–17' or '1 Kings 8:20' -> ['genesis', 9] / ['1kings', 8] (the first passage named)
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
const chapterKey = (r) => (refChapter(r) || []).join(':');

// ---------- pools ----------
// Easy plays the main five covenants; Medium and Hard add Creation/Adam and Phinehas.
export const inPlay = (level) => (level === 'easy' ? COVENANTS.filter((c) => c.main) : COVENANTS);
export const quizPool = (covs, level) => covs.flatMap((c) => c.quiz.filter((q) => q.d <= maxD(level)));
export const fulfillPool = (covs, level) => covs.flatMap((c) => (level === 'easy' ? c.fulfill.filter((f) => f.k) : c.fulfill));
export const cluePool = (covs) => covs.flatMap((c) => c.clues);

// ---------- Covenant Quiz ----------
// Hard asks some questions as typed answers.
export function quizQuestions(covs, level, count, { from } = {}) {
  const list = from || sample(quizPool(covs, level), count);
  const nWrong = lv(level, 2, 3, 3);
  return list.map((q) => ({
    item: q,
    typed: level === 'hard' && !q.noType && Math.random() < 0.4,
    options: shuffle([q.a, ...sample(q.w, nWrong)]),
  }));
}

// ---------- Which Covenant? ----------
// A clue -> pick the covenant. Options come from the covenants in play for this level.
export function whichQuestions(covs, level, count, { from } = {}) {
  const all = inPlay(level);
  const nOpts = Math.min(all.length, lv(level, 3, 4, 5));
  const list = from || sample(cluePool(covs.filter((c) => all.includes(c))), count);
  return list.map((clue) => {
    const right = covenantById(clue.cov);
    const wrong = sample(all.filter((c) => c !== right), nOpts - 1);
    return { clue, answer: right, options: shuffle([right, ...wrong]) };
  });
}

// ---------- Promise to Fulfillment ----------
// dir 'fwd': promise -> pick where it comes true. 'back': fulfillment -> pick the promise.
// Wrong answers never share a chapter with the right one, so two answers can't both be right.
export function fulfillQuestions(covs, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 4);
  const everything = fulfillPool(COVENANTS, 'hard');
  const list = from || sample(fulfillPool(covs, level), count);
  return list.map((f) => {
    const dir = level === 'easy' ? 'fwd' : Math.random() < 0.5 ? 'fwd' : 'back';
    const side = dir === 'fwd' ? 'nt' : 'ot';
    const ok = (x) => x !== f && chapterKey(x[side]) !== chapterKey(f[side]) && x.nt !== f.nt && x.ot !== f.ot;
    const wrong = [];
    for (const x of shuffle(everything.filter(ok))) {
      if (wrong.length >= nOpts - 1) break;
      if (wrong.some((w) => chapterKey(w[side]) === chapterKey(x[side]))) continue;
      wrong.push(x);
    }
    return { f, dir, options: shuffle([f, ...wrong]) };
  });
}

// ---------- Covenant Builder ----------
// A round: a few covenants and some of their clues, mixed up, to sort back into place.
export function builderRound(level, { covs } = {}) {
  const pool = covs || inPlay(level);
  const k = Math.min(pool.length, lv(level, 2, 3, 4));
  const per = lv(level, 2, 3, 3);
  const chosen = sample(pool, k).sort((a, b) => a.index - b.index);
  const pieces = shuffle(chosen.flatMap((c) => {
    const base = [];
    if (c.sign) base.push({ kind: 'sign', t: `Sign: ${c.sign}`, r: c.key, cov: c.id, id: null });
    const clues = c.clues.filter((x) => x.kind !== 'sign');
    return sample([...base, ...clues], per);
  }));
  return { covs: chosen, pieces };
}

// ---------- Timeline Chain ----------
export const linksFor = (covs) => LINKS.filter((l) => covs.some((c) => c.id === l.from) && (l.to === 'jesus' || covs.some((c) => c.id === l.to)));
export const linkName = (id) => (id === 'jesus' ? 'Jesus' : covenantById(id).short);
// "What links A to B?" questions. Wrong answers are the other links' lines.
export function linkQuestions(level, count) {
  const links = linksFor(inPlay(level));
  const nOpts = lv(level, 3, 4, 4);
  return sample(links, Math.min(count, links.length)).map((l) => ({
    link: l, answer: l, options: shuffle([l, ...sample(LINKS.filter((x) => x !== l), nOpts - 1)]),
  }));
}
// "Which covenant comes right after X?" (Hard).
export function nextQuestions(level, count) {
  const list = inPlay(level);
  const pairs = list.slice(0, -1).map((c, i) => [c, list[i + 1]]);
  return sample(pairs, Math.min(count, pairs.length)).map(([a, b]) => ({
    from: a, answer: b, options: shuffle([b, ...sample(list.filter((c) => c !== b && c !== a), 3)]),
  }));
}
