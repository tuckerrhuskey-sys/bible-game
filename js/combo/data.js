// Combo questions: mixed trivia from the chapter content, plus questions about the library itself.
// Every question has the shape js/games/quiz.js understands: { q, a, w, r, alt, d }, and also
//   id    for Daily Review:  "q|book|chapter|question", "c|book|clue number", "l|link id", or none
//   from  a badge saying which chapter it's about, since questions were written for one chapter
import { BOOKS, SECTIONS, bookById } from '../../data/books.js';
import { CLUES } from '../../data/combo/clues.js';
import { LINKS } from '../../data/combo/links.js';
import { loadBook, chapterPack, fullRef } from '../content.js';
import { shuffle, sample, pick, normalize, answerMatches } from '../util.js';

export { BOOKS, SECTIONS, bookById, CLUES, LINKS };

const MAX_BOOKS = 10; // most books loaded for one game, so it starts quickly on a phone
const indexOf = new Map(BOOKS.map((b, i) => [b.id, i]));

// ---------- mixed trivia ----------
// Picks up to MAX_BOOKS books (half from each testament when both are in play), then chapters from them.
// allowed: { bookId: [chapter numbers] }. Returns chapter packs grouped by book: [[pack, pack], ...]
export async function drawChapters(allowed, perBook = 5) {
  // Longer books come up more often, but not so much that Psalms takes over.
  const weighted = Object.keys(allowed).filter((id) => allowed[id].length)
    .map((id) => ({ id, k: Math.random() ** (1 / Math.sqrt(allowed[id].length)) }))
    .sort((a, b) => b.k - a.k).map((x) => x.id);
  const ot = weighted.filter((id) => bookById(id).testament === 'OT');
  const nt = weighted.filter((id) => bookById(id).testament === 'NT');
  const mixed = [];
  while (mixed.length < MAX_BOOKS && (ot.length || nt.length)) {
    if (ot.length) mixed.push(ot.shift());
    if (nt.length && mixed.length < MAX_BOOKS) mixed.push(nt.shift());
  }
  // With only a few books in play, use more chapters from each.
  const each = Math.max(perBook, Math.ceil((perBook * MAX_BOOKS) / mixed.length));
  return Promise.all(mixed.map(async (id) => {
    const content = await loadBook(id);
    return sample(allowed[id], each).map((n) => chapterPack(id, content, n)).filter(Boolean);
  }));
}

export const suits = (d = 1, level) => (level === 'easy' ? d === 1 : level === 'hard' ? d >= 2 : d <= 2);
const place = (p) => `${p.book.name} ${p.ch}`;
const mixQ = (p, q) => ({ ...q, r: fullRef(p.book, q.r), ch: null, from: place(p), id: `q|${p.bookId}|${p.ch}|${q.q}` });

// Takes turns between books so no single one crowds out the rest.
function takeTurns(groups, count) {
  const piles = shuffle(groups.map(shuffle)).filter((g) => g.length);
  const out = [];
  for (let i = 0; out.length < count && piles.some((p) => p.length); i++) {
    const p = piles[i % piles.length];
    if (p.length) out.push(p.pop());
  }
  return shuffle(out);
}
export function mixedQuestions(drawn, level, count, filter = () => true) {
  const all = drawn.map((packs) => packs.flatMap((p) => p.quiz.map((q) => mixQ(p, q)).filter(filter)));
  const fit = all.map((g) => g.filter((q) => suits(q.d, level)));
  return takeTurns(fit.flat().length >= Math.min(count, 8) ? fit : all, count);
}
export function mixedStatements(drawn, level, count) {
  const all = drawn.map((packs) => packs.flatMap((p) => p.tf.map((t) => ({ ...t, s: `${place(p)}: ${t.s}`, r: fullRef(p.book, t.r) }))));
  const fit = all.map((g) => g.filter((t) => suits(t.d, level)));
  return takeTurns(fit.flat().length >= Math.min(count, 8) ? fit : all, count);
}
// One named person per book where possible. Groups and names for God are left out, since what
// they did in one chapter could fit another just as well.
const NOT_ONE_PERSON = /^(the|god|lord|jesus|christ|israel|judah|ephraim|a|an|his|her|two|three|four|seven|anyone|whoever|everyone|false|man|men|many|some|those|all|you|wicked|wise|certain|one|lords|princes|gatekeepers|arabians|couriers|foreigners|strangers|sinners|fools|wives|husbands|fathers|mothers|children|overseers|teachers|peacemakers|damascus|jerusalem|zion|samaria|babylon|assyria|egypt|edom|moab|tyre|nineveh|wickedness|[a-z]+ites)\b|\b(and|sons|people|men|women|household|house|family|servants|brothers|kings|priests|prophets|prophetesses|elders|leaders|officials|believers)\b|['’]s? |,/i;
// A plain name, with at most "the ...", "of ...", or "son of ..." after it.
const ONE_NAME = /^[A-Z][a-z-]+( [A-Z][a-z-]+)?( (the|of|son|daughter) .+| \(.+\))?$/;
export function mixedPeople(drawn, level, count) {
  const seen = new Set();
  const used = new Set();
  const out = [];
  for (let pass = 0; pass < 4 && out.length < count; pass++) {
    for (const packs of shuffle(drawn)) {
      if (out.length >= count) break;
      const options = shuffle(packs.flatMap((p) => p.people.map((x) => ({ ...x, p }))))
        .filter((x) => ONE_NAME.test(x.name) && !NOT_ONE_PERSON.test(x.name) && !/sea monster/i.test(x.did) && !seen.has(firstName(x.name)) && !used.has(x.did));
      const x = options[0];
      if (!x) continue;
      seen.add(firstName(x.name));
      used.add(x.did);
      const where = level === 'hard' || place(x.p).includes(firstName(x.name)) ? '' : ` (${place(x.p)})`;
      out.push({ name: x.name, did: x.did + where, r: fullRef(x.p.book, x.r) });
    }
  }
  return out;
}
const firstName = (n) => n.replace(/^(Simon|King|Queen) (?=[A-Z])/, '').split(/[ (]/)[0];

// ---------- Which Book? ----------
const clueLevel = (i) => Math.min(3, i + 1);
const NUMS = { first: 1, second: 2, third: 3, '1st': 1, '2nd': 2, '3rd': 3, i: 1, ii: 2, iii: 3, one: 1, two: 2, three: 3 };
const ALSO = { songofsolomon: ['Song of Songs', 'Songs', 'Canticles'], psalms: ['Psalm'], proverbs: ['Proverb'], revelation: ['Revelations'], acts: ['Acts of the Apostles'] };
function splitNumber(s) {
  const [first, ...rest] = normalize(s).split(' ');
  const n = NUMS[first] || (/^[123]$/.test(first) ? Number(first) : 0);
  return n && rest.length ? { n, name: rest.join(' ') } : { n: 0, name: [first, ...rest].join(' ') };
}
// Forgives small typos, but "1 John", "2 John", and "John" stay three different answers.
export function isBook(typed, id) {
  const got = splitNumber(typed);
  const want = splitNumber(bookById(id).name);
  if (!got.name || got.n !== want.n) return false;
  const exact = BOOKS.find((b) => { const x = splitNumber(b.name); return x.n === got.n && x.name === got.name; });
  if (exact) return exact.id === id;
  return answerMatches(got.name, [want.name, ...(ALSO[id] || [])]);
}
function nearbyBooks(id, n) {
  const at = indexOf.get(id), b = bookById(id);
  const near = BOOKS.filter((x) => x.id !== id && x.testament === b.testament).sort((x, y) => Math.abs(indexOf.get(x.id) - at) - Math.abs(indexOf.get(y.id) - at));
  return sample(near.slice(0, n + 5), n);
}
export function clueQuestion(id, i, level = 'medium') {
  const b = bookById(id);
  const others = level === 'easy' ? sample(BOOKS.filter((x) => x.id !== id), 3) : nearbyBooks(id, 3);
  return { id: `c|${id}|${i}`, from: 'Which book is this?', q: CLUES[id][i], a: b.name, w: others.map((x) => x.name), alt: [], d: clueLevel(i), match: (t) => isBook(t, id), why: b.summary };
}
export function clueQuestions(level, count) {
  const ids = BOOKS.map((b) => b.id);
  const half = Math.ceil(count / 2);
  const chosen = shuffle([
    ...sample(ids.filter((id) => bookById(id).testament === 'OT'), half),
    ...sample(ids.filter((id) => bookById(id).testament === 'NT'), count - half)]);
  return chosen.map((id) => clueQuestion(id, pick([0, 1, 2, 3].filter((i) => suits(clueLevel(i), level))), level));
}
// Old or New?: the same clues, sorted by testament. v = true means New.
export const sideStatements = (level) => BOOKS.flatMap((b) => CLUES[b.id].map((s, i) => ({ s, v: b.testament === 'NT', r: b.name, d: clueLevel(i) })))
  .filter((t) => suits(t.d, level) && !/Testament/.test(t.s));

// ---------- Old Meets New ----------
const refBook = (r) => r.replace(/\s\d+:.*$/, '');
const mayMix = (a, b) => a !== b && a.o !== b.o && !a.topics.some((t) => b.topics.includes(t));
export function linkQuestion(link, level = 'medium', back = Math.random() < 0.5) {
  const pool = shuffle(LINKS.filter((x) => mayMix(link, x)));
  // Hard: wrong answers from the same Bible book come first.
  const close = (x) => (back ? refBook(x.nt) === refBook(link.nt) : refBook(x.ot) === refBook(link.ot));
  if (level === 'hard') pool.sort((a, b) => close(b) - close(a));
  const wrong = [];
  for (const x of pool) if (wrong.length < 3 && wrong.every((y) => mayMix(x, y))) wrong.push(x);
  const show = (x) => (back ? x.n : x.o);
  const ref = level === 'hard' ? '' : ` (${back ? link.ot : link.nt})`;
  return {
    id: `l|${link.id}`, d: link.d, noType: true, alt: [],
    from: back ? 'Where does the New Testament use this?' : 'Which Old Testament story is behind this?',
    q: `${back ? link.o : link.n}${ref}`, a: show(link), w: wrong.map(show),
    r: `${link.ot} and ${link.nt}`,
  };
}
export const linkQuestions = (level, count) => sample(LINKS.filter((l) => (level === 'medium' ? true : suits(l.d, level))), count).map((l) => linkQuestion(l, level));

// ---------- Bookshelf ----------
const shelf = (b) => `${b.testament === 'OT' ? 'Old' : 'New'} Testament: ${b.section}`;
const SHELVES = [...new Set(BOOKS.map(shelf))];
function shelfQ(kind, level) {
  if (kind === 'section') {
    const b = pick(BOOKS);
    const others = SHELVES.filter((s) => s !== shelf(b) && (level === 'easy' || s.startsWith(shelf(b).slice(0, 3))));
    return { q: `Which part of the Bible is ${b.name} in?`, a: shelf(b), w: sample(others, 3), noType: true };
  }
  if (kind === 'after' || kind === 'before') {
    const step = kind === 'after' ? 1 : -1;
    const i = Math.floor(Math.random() * (BOOKS.length - 1)) + (step < 0 ? 1 : 0);
    const b = BOOKS[i], a = BOOKS[i + step];
    const near = BOOKS.filter((x, k) => x !== a && x !== b && Math.abs(k - i) <= 6);
    return { q: `Which book comes right ${kind} ${b.name}?`, a: a.name, w: sample(level === 'easy' ? BOOKS.filter((x) => x !== a && x !== b) : near, 3).map((x) => x.name), match: (t) => isBook(t, a.id) };
  }
  if (kind === 'between') {
    const i = 1 + Math.floor(Math.random() * (BOOKS.length - 2));
    const near = BOOKS.filter((x, k) => Math.abs(k - i) > 1 && Math.abs(k - i) <= 7);
    return { q: `Which book sits between ${BOOKS[i - 1].name} and ${BOOKS[i + 1].name}?`, a: BOOKS[i].name, w: sample(near, 3).map((x) => x.name), match: (t) => isBook(t, BOOKS[i].id) };
  }
  // longest: four books with clearly different lengths
  const four = [];
  for (const b of shuffle(BOOKS)) if (four.length < 4 && four.every((x) => Math.abs(x.chapters - b.chapters) >= (level === 'easy' ? 8 : 3))) four.push(b);
  four.sort((x, y) => y.chapters - x.chapters);
  return { q: 'Which of these books has the most chapters?', a: four[0].name, w: four.slice(1).map((x) => x.name), noType: true, why: four.map((x) => `${x.name} ${x.chapters}`).join(' · ') };
}
export function shelfQuestions(level, count) {
  const kinds = { easy: ['section', 'after', 'longest'], medium: ['section', 'after', 'before', 'longest'], hard: ['section', 'before', 'between', 'after'] }[level];
  const out = [];
  while (out.length < count) {
    const q = shelfQ(kinds[out.length % kinds.length], level);
    if (!out.some((x) => x.q === q.q && x.a === q.a)) out.push({ alt: [], ...q });
  }
  return shuffle(out);
}
// Books to drag into Bible order. Easy spreads them out; Hard keeps them close together.
export function orderBooks(level) {
  const n = { easy: 4, medium: 5, hard: 7 }[level];
  let from = BOOKS;
  if (level !== 'easy') {
    const span = level === 'hard' ? 12 : 28;
    const start = Math.floor(Math.random() * (BOOKS.length - span + 1));
    from = BOOKS.slice(start, start + span);
  }
  return sample(from, n).sort((a, b) => indexOf.get(a.id) - indexOf.get(b.id));
}

// ---------- Daily Review ----------
// Rebuilds a missed question from its id, or null if it's been reworded or removed since.
export async function questionById(id, level) {
  const [kind, a, b, ...rest] = id.split('|');
  if (kind === 'c') return CLUES[a]?.[b] ? clueQuestion(a, Number(b), level) : null;
  if (kind === 'l') { const l = LINKS.find((x) => x.id === a); return l ? linkQuestion(l, level) : null; }
  const content = bookById(a) && await loadBook(a);
  const p = content && chapterPack(a, content, Number(b));
  const q = p?.quiz.find((x) => x.q === rest.join('|'));
  return q ? mixQ(p, q) : null;
}
