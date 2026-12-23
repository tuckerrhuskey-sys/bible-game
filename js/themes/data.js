// Themes data and the question builders its games share. No DOM in here
// (scripts/check_themes.mjs imports it too).
import { shuffle, sample, normalize } from '../util.js';
import { BOOKS } from '../../data/books.js';
import { THEMES, STOPS, ECHOES, NAMES, itemById, themeById } from '../../data/themes/all.js';
import { THEME_VERSES } from '../../data/themes/verses.js';

export { THEMES, STOPS, ECHOES, NAMES, itemById, themeById };
export const VERSE_TRANSLATION = 'World English Bible';

const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b, i) => [b.name, b.id, i]).sort((a, b) => b[0].length - a[0].length);
// 'Genesis 1:27' -> { id: 'genesis', book: 0, ch: 1, v: 27 } (the first passage named)
export function parseRef(r) {
  for (const [name, id, book] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) {
      const m = r.slice(name.length + 1).match(/^(\d+)(?::(\d+))?/);
      return m ? { id, book, ch: +m[1], v: m[2] ? +m[2] : 0 } : null;
    }
  }
  return null;
}
export const chapterHref = (r) => { const c = parseRef(r); return c ? `#/book/${c.id}/${c.ch}` : null; };
export const bookNameOf = (r) => { const c = parseRef(r); return c ? BOOKS[c.book].name : ''; };
const chapterKey = (r) => { const c = parseRef(r); return c ? `${c.id}:${c.ch}` : r; };
export const refOrder = (a, b) => { const x = parseRef(a), y = parseRef(b); return x.book - y.book || x.ch - y.ch || x.v - y.v; };

// Themes that have a stop in the same chapter (so Which Theme? never offers two right answers).
const THEMES_BY_CHAPTER = new Map();
for (const s of STOPS) {
  const k = chapterKey(s.r);
  if (!THEMES_BY_CHAPTER.has(k)) THEMES_BY_CHAPTER.set(k, new Set());
  THEMES_BY_CHAPTER.get(k).add(s.theme);
}
export const themesSharing = (s) => THEMES_BY_CHAPTER.get(chapterKey(s.r)) || new Set([s.theme]);

// ---------- pools ----------
const stopsOf = (themes) => themes.flatMap((t) => t.stops);
const echoesOf = (themes) => themes.flatMap((t) => t.echoes);
export const stopPool = (themes, level) => { const l = stopsOf(themes); return level === 'easy' ? l.filter((s) => s.k) : l; };
export const fillPool = (themes, level) => stopPool(themes, level).filter((s) => s.w && THEME_VERSES[s.r]);

// ---------- Thread It ----------
// Stops to put in Bible order: Easy 4 key stops, Medium 5, Hard 7. Returned in the right order.
export function threadStops(theme, level) {
  const pool = level === 'easy' ? theme.stops.filter((s) => s.k) : theme.stops;
  return sample(pool, Math.min(pool.length, lv(level, 4, 5, 7))).sort((a, b) => refOrder(a.r, b.r));
}
// Rounds for a Thread It game: one theme, or (for everything) a different theme each round.
export function threadSet(themes, rounds) {
  const order = shuffle(themes);
  return Array.from({ length: rounds }, (_, i) => order[i % order.length]);
}

// ---------- Echo Match ----------
// dir 'fwd': Old Testament passage -> pick the New Testament echo. 'back': the reverse.
export function echoQuestions(themes, level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(echoesOf(themes), count);
  return list.map((e) => {
    const dir = level === 'easy' ? 'fwd' : Math.random() < 0.5 ? 'fwd' : 'back';
    const side = dir === 'fwd' ? 'nt' : 'ot';
    const ok = (x) => x !== e && chapterKey(x[side]) !== chapterKey(e[side]) && x.nt !== e.nt && x.ot !== e.ot;
    // Easy draws wrong answers from anywhere; Medium and Hard from the same theme(s) first.
    let cands = (level === 'easy' ? ECHOES : echoesOf(themes)).filter(ok);
    if (cands.length < nOpts - 1) cands = ECHOES.filter(ok);
    const wrong = [];
    // Fill up from the theme(s) first, then from everything, never two from one chapter.
    for (const x of [...shuffle(cands), ...shuffle(ECHOES.filter(ok))]) {
      if (wrong.length >= nOpts - 1) break;
      if (wrong.includes(x) || wrong.some((w) => chapterKey(w[side]) === chapterKey(x[side]))) continue;
      wrong.push(x);
    }
    return { e, dir, options: shuffle([e, ...wrong]) };
  });
}

// ---------- Which Theme? ----------
// Themes so close that a stop in one could fairly be called the other: never offered against each other.
const CLOSE = [['lamb', 'redemption'], ['grace', 'redemption'], ['grace', 'faith'], ['holiness', 'presence'], ['holiness', 'character']];
export function whichQuestions(level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(stopPool(THEMES, level), count);
  return list.map((s) => {
    const shared = new Set(themesSharing(s));
    for (const [a, b] of CLOSE) { if (a === s.theme) shared.add(b); if (b === s.theme) shared.add(a); }
    const wrong = sample(THEMES.filter((t) => !shared.has(t.id)), nOpts - 1);
    return { s, answer: themeById(s.theme), options: shuffle([themeById(s.theme), ...wrong]) };
  });
}

// ---------- Fill the Gap ----------
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wordRe = (w) => new RegExp(`(^|[^A-Za-z’'])(${escape(w)})(?![A-Za-z])`, 'i');
// The verse with the theme word blanked out: { before, word, after } (word as written in the verse).
export function blankVerse(s) {
  const text = THEME_VERSES[s.r];
  const m = text && text.match(wordRe(s.w));
  if (!m) return null;
  const at = m.index + m[1].length;
  return { before: text.slice(0, at), word: m[2], after: text.slice(at + m[2].length) };
}
const ALL_WORDS = [...new Set(STOPS.filter((s) => s.w).map((s) => s.w.toLowerCase()))];
// Easy 3 choices, Medium 4, Hard typed (options = null).
export function fillQuestions(themes, level, count, { from } = {}) {
  const list = from || sample(fillPool(themes, level), count);
  return list.map((s) => {
    const b = blankVerse(s);
    if (!b) return null;
    if (level === 'hard') return { s, blank: b, answer: b.word, options: null };
    const text = normalize(THEME_VERSES[s.r]);
    const near = [...new Set(stopsOf(themes).filter((x) => x.w).map((x) => x.w.toLowerCase()))];
    const ok = (w) => w !== b.word.toLowerCase() && !new RegExp(`\\b${escape(normalize(w))}\\b`).test(text);
    let cands = near.filter(ok);
    if (cands.length < 3) cands = ALL_WORDS.filter(ok);
    const wrong = sample(cands, lv(level, 2, 3, 3)).map((w) => (/^[A-Z]/.test(b.word) ? w[0].toUpperCase() + w.slice(1) : w));
    return { s, blank: b, answer: b.word, options: shuffle([b.word, ...wrong]) };
  }).filter(Boolean);
}

// ---------- Names of God ----------
// dir 'meaning': name -> what it means. 'name': meaning -> the name. Hard also asks 'ref': where it shows up.
export function nameQuestions(level, count, { from } = {}) {
  const nOpts = lv(level, 3, 4, 5);
  const list = from || sample(NAMES, count);
  return list.map((n) => {
    const dirs = level === 'easy' ? ['meaning'] : level === 'medium' ? ['meaning', 'name'] : ['meaning', 'name', 'ref'];
    const dir = dirs[Math.floor(Math.random() * dirs.length)];
    const wrong = sample(NAMES.filter((x) => x !== n && (dir !== 'ref' || chapterKey(x.r) !== chapterKey(n.r))), nOpts - 1);
    return { n, dir, options: shuffle([n, ...wrong]) };
  });
}
