// Prophecy & Fulfillment data and the question builders its games share. No DOM in here
// (scripts/check_prophecy.mjs imports it too).
import { shuffle, sample } from '../util.js';
import { BOOKS } from '../../data/books.js';
import { profile } from '../../data/people/all.js';
import { COLLECTIONS, PROPHECIES, CHAINS, prophecyById, collectionById } from '../../data/prophecy/all.js';

export { COLLECTIONS, PROPHECIES, CHAINS, prophecyById, collectionById };

const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Micah 5:2' or '1 Kings 13:2' -> ['micah', 5] / ['1kings', 13] (the first passage named)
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

// ---------- speakers and dates ----------
export const speakerName = (by) => profile(by)?.name || by;
export const speakerHref = (by) => (profile(by) ? `#/people/p/${encodeURIComponent(by)}` : null);
const NO_ASK = new Set(['', 'God', 'A psalm writer']);
export const askable = (p) => !NO_ASK.has(p.by) && !collectionById(p.c).types;

export const fmtYear = (y) => (y < 0 ? `c. ${-y} BC` : `c. AD ${y}`);
const roundGap = (g) => (g < 100 ? Math.round(g / 10) * 10 : g < 300 ? Math.round(g / 50) * 50 : Math.round(g / 100) * 100);
// Rounded years between the prophecy and its fulfillment, or null if unknown or too short to ask.
export function gapOf(p) {
  if (p.y == null || p.fy == null) return null;
  const g = p.fy - p.y;
  return g < 10 ? null : roundGap(g);
}
export const gapLabel = (g) => `About ${g.toLocaleString('en-US')} years`;

// ---------- pools ----------
const itemsOf = (cols) => cols.flatMap((c) => c.items);
// Prophecies for a game: some collections. Easy uses only key prophecies.
export function poolOf(cols, level) {
  const list = itemsOf(cols);
  return level === 'easy' ? list.filter((p) => p.k) : list;
}

// ---------- Match the Pair ----------
// dir 'fwd': prophecy -> pick the fulfillment. dir 'back': fulfillment -> pick the prophecy.
// Wrong answers never share a chapter with the right one, so two answers can't both be right.
export function matchQuestions(cols, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(poolOf(cols, level), count);
  return list.map((p) => {
    const dir = level === 'easy' ? 'fwd' : Math.random() < 0.5 ? 'fwd' : 'back';
    const side = dir === 'fwd' ? 'nt' : 'ot';
    const ok = (x) => x !== p && chapterKey(x[side]) !== chapterKey(p[side]) && x.nt !== p.nt && x.ot !== p.ot;
    // Easy draws wrong answers from anywhere; Medium and Hard from the same collection(s).
    let cands = (level === 'easy' ? PROPHECIES : itemsOf(cols)).filter(ok);
    if (cands.length < nOpts - 1) cands = PROPHECIES.filter(ok);
    const wrong = [];
    for (const x of shuffle(cands)) {
      if (wrong.length >= nOpts - 1) break;
      if (wrong.some((w) => chapterKey(w[side]) === chapterKey(x[side]))) continue;
      wrong.push(x);
    }
    return { p, dir, options: shuffle([p, ...wrong]) };
  });
}

// ---------- Who Spoke It? ----------
export function whoQuestions(cols, level, count, { from } = {}) {
  const all = PROPHECIES.filter(askable);
  const names = [...new Set(all.map((p) => p.by))];
  const yearOf = new Map();
  for (const p of all) if (p.y != null && !yearOf.has(p.by)) yearOf.set(p.by, p.y);
  const nOpts = lv(level, 3, 4, 4);
  const list = from || sample(poolOf(cols, level).filter(askable), count);
  return list.map((p) => {
    let bad = names.filter((n) => n !== p.by);
    // Hard picks speakers from about the same time, so you have to really know it.
    if (level === 'hard' && yearOf.has(p.by)) {
      const y = yearOf.get(p.by);
      const close = bad.filter((n) => yearOf.has(n) && Math.abs(yearOf.get(n) - y) <= 300);
      if (close.length >= nOpts - 1) bad = close;
    }
    return { p, answer: p.by, options: shuffle([p.by, ...sample(bad, nOpts - 1)]) };
  });
}

// ---------- How Long Before? ----------
export function gapQuestions(cols, level, count, { from } = {}) {
  const list = from || sample(poolOf(cols, level).filter(gapOf), count);
  return list.map((p) => {
    const g = gapOf(p);
    const unit = g < 100 ? 10 : g < 300 ? 50 : 100;
    const step = Math.max(unit, Math.round((g * lv(level, 0.6, 0.35, 0.2)) / unit) * unit);
    const cands = [g - 2 * step, g - step, g + step, g + 2 * step, g + 3 * step].filter((x) => x >= 10);
    const wrong = sample(cands, 3).sort((a, b) => a - b);
    return { p, answer: g, options: shuffle([g, ...wrong]) };
  });
}

// ---------- Promise Chain ----------
export const chainsOf = (cols) => (cols.length === COLLECTIONS.length ? CHAINS : cols.flatMap((c) => c.chains));
// The steps to put in order: Easy 4, Medium 5, Hard all of them. Always keeps the first and last.
export function chainSteps(chain, level) {
  const n = Math.min(chain.steps.length, lv(level, 4, 5, 99));
  if (n === chain.steps.length) return chain.steps.slice();
  const mid = sample(chain.steps.slice(1, -1).map((_, i) => i + 1), n - 2).sort((a, b) => a - b);
  return [0, ...mid, chain.steps.length - 1].map((i) => chain.steps[i]);
}
export function chainSet(cols, rounds) {
  const chains = chainsOf(cols);
  if (!chains.length) return [];
  const out = shuffle(chains).slice(0, rounds);
  while (out.length < rounds) out.push(chains[out.length % chains.length]);
  return out;
}
