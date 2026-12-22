// Story / Timeline data and the question builders its games share. No DOM in here
// (scripts/check_story.mjs imports it too).
import { shuffle, sample, pick } from '../util.js';
import { BOOKS, bookById } from '../../data/books.js';
import { ERAS, EVENTS, eventById, eraById } from '../../data/story/all.js';
import { BOOK_FIT } from '../../data/story/books.js';

export { ERAS, EVENTS, eventById, eraById, BOOK_FIT };

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Genesis 37:3' or '1 Samuel 17' -> ['genesis', 37] / ['1samuel', 17] (the first passage named)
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

// ---------- picking events ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
// Two events can be put in order against each other only if they're in the same thread.
// Side stories (Job, Ruth, the end of Judges) only compare with themselves.
const thread = (e) => (e.g ? `${e.era}:${e.g}` : '');
export const comparable = (a, b) => a !== b && thread(a) === thread(b);
export const before = (a, b) => a.n < b.n;

// Events for a game: one era, or several ('unlocked' lists). Easy uses only key events.
export function poolOf(eras, level) {
  const list = eras.flatMap((e) => e.events);
  return level === 'easy' ? list.filter((e) => e.k) : list;
}
const mainOnly = (pool) => pool.filter((e) => !e.g);

// n events in one thread, sorted in story order, spread out so it isn't just a run of neighbours.
export function orderSet(pool, level) {
  const n = lv(level, 4, 6, 8);
  const main = mainOnly(pool);
  if (main.length < n) return main.slice();
  // Hard sometimes picks a tight window, so the events are close together.
  if (level === 'hard' && Math.random() < 0.5) {
    const w = Math.min(main.length, n * 3);
    const start = Math.floor(Math.random() * (main.length - w + 1));
    return sample(main.slice(start, start + w), n).sort((a, b) => a.n - b.n);
  }
  return sample(main, n).sort((a, b) => a.n - b.n);
}

// "Which came first?" pairs. Easy: far apart. Hard: close together.
export function pairSet(pool, level, count) {
  const [minGap, maxGap] = lv(level, [6, 999], [2, 14], [1, 5]);
  const out = [];
  const used = new Set();
  for (let tries = 0; out.length < count && tries < count * 40; tries++) {
    const a = pick(pool);
    const cands = pool.filter((b) => comparable(a, b) && Math.abs(a.n - b.n) >= minGap && Math.abs(a.n - b.n) <= maxGap);
    if (!cands.length) continue;
    const b = pick(cands);
    const key = [a.id, b.id].sort().join('|');
    if (used.has(key)) continue;
    used.add(key);
    out.push(Math.random() < 0.5 ? [a, b] : [b, a]);
  }
  return out;
}

// "What happens next?" Given an event, pick the one right after it in the same era and thread.
export function nextQuestions(eras, level, count) {
  const qs = [];
  for (const era of eras) {
    const evs = era.events;
    for (let i = 0; i < evs.length - 1; i++) {
      const a = evs[i];
      const j = evs.findIndex((x, k) => k > i && comparable(a, x));
      if (j < 0) continue;
      const b = evs[j];
      if (level === 'easy' && !(a.k || b.k)) continue;
      if (evs.filter((x) => comparable(a, x)).length < 5) continue; // too small a side story for 4 choices
      qs.push({ era, a, b, j });
    }
  }
  return sample(qs, count).map(({ era, a, b, j }) => {
    const same = era.events.filter((x) => comparable(a, x) && x !== b);
    // Wrong answers: things that already happened, or things that happen later on.
    const near = same.filter((x) => (x.i < a.i && x.i >= a.i - 4) || (x.i > j + 1 && x.i <= j + 6));
    const far = same.filter((x) => x.i < a.i - 4 || x.i > j + 6);
    const tiers = lv(level, [far, same], [shuffle([...near, ...far]), same], [near, same]);
    const wrong = [];
    for (const t of tiers) for (const x of shuffle(t)) if (wrong.length < 3 && !wrong.includes(x) && x !== a) wrong.push(x);
    return { prompt: a, answer: b, options: shuffle([b, ...wrong]) };
  });
}

// "About when did this happen?" for events with a date.
const yearOf = (d) => {
  const m = d.match(/(\d+)\s*(BC|AD)/) || d.match(/AD\s*(\d+)/);
  if (!m) return 0;
  const n = parseInt(m[1], 10);
  return /BC/.test(d) ? -n : n;
};
export function dateQuestions(pool, count) {
  const dated = EVENTS.filter((e) => e.d);
  const labels = [...new Set(dated.map((e) => e.d))];
  return sample(pool.filter((e) => e.d), count).map((e) => {
    const y = yearOf(e.d);
    const wrong = shuffle(labels.filter((l) => l !== e.d && Math.abs(yearOf(l) - y) >= 15))
      .sort((a, b) => Math.abs(yearOf(a) - y) - Math.abs(yearOf(b) - y)).slice(0, 6);
    return { prompt: e, answer: e.d, options: shuffle([e.d, ...sample(wrong, 3)]) };
  });
}

// "Which era?" for events, people, and books. eras = the eras that can be asked about.
export function eraQuestions(eras, level, count, { people = [] } = {}) {
  const ids = new Set(eras.map((e) => e.id));
  const items = [
    ...poolOf(eras, level).map((e) => ({ kind: 'event', text: e.t, r: e.r, era: e.era, ev: e })),
    ...people.filter((p) => ids.has(p.era)).map((p) => ({ kind: 'person', text: p.name, r: p.read, era: p.era, who: p })),
    ...Object.entries(BOOK_FIT).filter(([, f]) => ids.has(f[0])).map(([id, f]) => ({ kind: 'book', text: bookById(id).name, r: bookById(id).name + ' 1', era: f[0], also: f[2] || [], book: id })),
  ];
  const nOpts = lv(level, 3, 4, 6);
  return sample(items, count).map((q) => {
    const right = eraById(q.era);
    const bad = eras.filter((e) => e.id !== q.era && !(q.also || []).includes(e.id));
    // Harder levels use the eras right next to the answer.
    const ranked = level === 'easy' ? shuffle(bad) : bad.sort((a, b) => Math.abs(a.index - right.index) - Math.abs(b.index - right.index) || Math.random() - 0.5);
    const opts = [right, ...ranked.slice(0, nOpts - 1)].sort((a, b) => a.index - b.index);
    return { ...q, answer: right, options: opts };
  });
}

// "Where does this book fit?" Easy/Medium: pick the era. Hard: pick the right "when" note.
export function bookQuestions(eras, level, count) {
  const ids = new Set(eras.map((e) => e.id));
  const books = BOOKS.filter((b) => ids.has(BOOK_FIT[b.id][0]));
  return sample(books, count).map((b) => {
    const [era, when, also = []] = BOOK_FIT[b.id];
    if (level !== 'hard') {
      const right = eraById(era);
      const bad = eras.filter((e) => e.id !== era && !also.includes(e.id));
      const ranked = level === 'easy' ? shuffle(bad) : bad.sort((a, c) => Math.abs(a.index - right.index) - Math.abs(c.index - right.index) || Math.random() - 0.5);
      return { book: b, kind: 'era', answer: right, options: [right, ...ranked.slice(0, level === 'easy' ? 2 : 3)].sort((a, c) => a.index - c.index), when };
    }
    const others = BOOKS.filter((x) => x.id !== b.id && BOOK_FIT[x.id][1] !== when);
    const close = others.filter((x) => Math.abs(eraById(BOOK_FIT[x.id][0]).index - eraById(era).index) <= 1);
    const notes = (list) => [...new Set(list.map((x) => BOOK_FIT[x.id][1]))];
    const wrong = sample(notes(close).length >= 3 ? notes(close) : notes(others), 3);
    return { book: b, kind: 'when', answer: when, options: shuffle([when, ...wrong]), era: eraById(era) };
  });
}
