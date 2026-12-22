// Loads book content files and turns them into "packs" that every game understands.
// A pack is the same shape for a single chapter or a whole book, so one game works at both levels.
import { bookById, DEEP_CONTENT } from '../data/books.js';
import { VERSES, VERSE_TRANSLATION } from '../data/verses.js';
import { balancedWrong } from './balance.js';

const cache = {};

export const hasDeep = (bookId) => DEEP_CONTENT.includes(bookId);

export async function loadBook(bookId) {
  if (!hasDeep(bookId)) return null;
  if (!cache[bookId]) cache[bookId] = import(`../data/books/${bookId}.js`).then((m) => m.default);
  return cache[bookId];
}

const tidyQuiz = (q) => ({ ...q, w: q.w || [], alt: q.alt || [] });

function verseFor(bookId, ref) {
  if (!ref) return null;
  const text = VERSES[bookId]?.[ref];
  return text ? { ref, text, translation: VERSE_TRANSLATION } : { ref, text: null };
}

export function chapterPack(bookId, content, n) {
  const book = bookById(bookId);
  const c = content.chapters[n];
  if (!c) return null;
  // Questions from this chapter and its neighbors, used to even out answer lengths.
  const nearby = [content.chapters[+n - 1], c, content.chapters[+n + 1]].filter(Boolean).flatMap((x) => x.quiz || []);
  return {
    scope: 'chapter',
    bookId, book, ch: n,
    label: `${book.name} ${n}`,
    title: c.title,
    summary: c.summary,
    keyInfo: c.keyInfo || [],
    keyVerse: verseFor(bookId, c.keyVerse),
    events: (c.events || []).map(([t, r]) => ({ t, r, ch: n })),
    people: (c.people || []).map(([name, did, r]) => ({ name, did, r, ch: n })),
    quiz: (c.quiz || []).map((q) => ({ ...tidyQuiz(q), w: balancedWrong(tidyQuiz(q), nearby), ch: n })),
    tf: (c.tf || []).map(([s, v, r, d]) => ({ s, v, r, d, ch: n })),
  };
}

export function bookPack(bookId, content) {
  const book = bookById(bookId);
  const nums = Object.keys(content.chapters).map(Number).sort((a, b) => a - b);
  const packs = nums.map((n) => chapterPack(bookId, content, n));
  return {
    scope: 'book',
    bookId, book,
    label: book.name,
    title: book.name,
    overview: content.overview,
    chapters: packs,
    keyVerse: verseFor(bookId, content.overview?.keyVerse),
    events: packs.flatMap((p) => p.events),
    people: dedupePeople(packs.flatMap((p) => p.people)),
    quiz: [...packs.flatMap((p) => p.quiz), ...(content.bookQuiz || []).map(tidyQuiz)],
    tf: packs.flatMap((p) => p.tf),
  };
}

// The same person shows up in many chapters; for book-level games keep one entry per name per deed.
function dedupePeople(list) {
  const seen = new Set();
  return list.filter((p) => {
    const k = p.name + '|' + p.did;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// Difficulty: every quiz/tf item has d = 1 (easy, default), 2 (medium) or 3 (hard).
// A level includes everything at or below it. Falls back to the whole list if too few items match.
const LEVEL_N = { easy: 1, medium: 2, hard: 3 };
export function byLevel(items, level, min = 1) {
  const n = LEVEL_N[level] || 2;
  const out = items.filter((i) => (i.d || 1) <= n);
  return out.length >= min ? out : items;
}
export const levelN = (level) => LEVEL_N[level] || 2;

// "1:16" -> "Ruth 1:16". Book-level refs that already name a book are left as is.
export const fullRef = (book, r) => (r ? (/^[1-3]?\s?[A-Za-z]/.test(r) ? r : `${book.name} ${r}`) : '');
