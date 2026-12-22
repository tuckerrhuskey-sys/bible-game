// Verse Memory: where the verses come from.
// - Packs (data/memoryverses.js): curated verses and passages, World English Bible.
// - Key verses (data/verses.js): the one key verse per chapter from Books of the Bible.
// Every verse becomes the same shape, an "item":
//   { id: 'john:3:16', bookId, book, ch, ref: '3:16', label: 'John 3:16', lines: [{v, t}], text, who, to }
import { MEMORY_PACKS } from '../../data/memoryverses.js';
import { VERSES, VERSE_TRANSLATION } from '../../data/verses.js';
import { BOOKS, bookById } from '../../data/books.js';

export { VERSE_TRANSLATION };

// Pulling single verses out of a passage can leave a quote mark with no partner. Drop those.
export function cleanText(t) {
  const n = (re) => (t.match(re) || []).length;
  if (n(/“/g) !== n(/”/g)) t = t.replace(/[“”]/g, '');
  const closers = (t.replace(/([A-Za-z])’([A-Za-z])/g, '$1$2').match(/’/g) || []).length;
  if (n(/‘/g) !== closers) t = t.replace(/‘/g, '').replace(/(^|[^A-Za-z])’|’(?=[^A-Za-z]|$)/g, '$1');
  return t.replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').trim();
}

function makeItem(bookId, ref, lines, extra = {}) {
  const book = bookById(bookId);
  const clean = lines.map((l) => ({ v: l.v, t: cleanText(l.t) }));
  return {
    id: `${bookId}:${ref}`, bookId, book, ch: Number(ref.split(':')[0]), ref,
    label: `${bookId === 'psalms' ? 'Psalm' : book.name} ${ref}`,
    lines: clean,
    text: clean.map((l) => l.t).join(' '),
    who: '', to: '',
    ...extra,
  };
}

const byId = new Map();

export const PACKS = MEMORY_PACKS.map((p) => ({
  ...p,
  items: p.items.map((it) => {
    const item = makeItem(it.bookId, it.ref, it.lines, { who: it.who, to: it.to, pack: p.id });
    if (!byId.has(item.id)) byId.set(item.id, item);
    return byId.get(item.id);
  }),
}));
export const packById = (id) => PACKS.find((p) => p.id === id);

// Key verses, grouped by book, in chapter order.
const keyByBook = {};
for (const b of BOOKS) {
  const vs = VERSES[b.id] || {};
  keyByBook[b.id] = Object.keys(vs)
    .sort((x, y) => { const [a1, a2] = x.split(':').map(Number); const [b1, b2] = y.split(':').map(Number); return a1 - b1 || a2 - b2; })
    .map((ref) => {
      const id = `${b.id}:${ref}`;
      if (byId.has(id)) return byId.get(id);
      const item = makeItem(b.id, ref, [{ v: Number(ref.split(':')[1]), t: vs[ref] }], { key: true });
      byId.set(id, item);
      return item;
    });
}
export const keyVersesFor = (bookId) => keyByBook[bookId] || [];
export const ALL_KEY = BOOKS.flatMap((b) => keyByBook[b.id]);

export const itemById = (id) => byId.get(id) || null;
export const allItems = () => [...byId.values()];
export const isPassage = (item) => item.lines.length >= 3;
export const PASSAGES = () => allItems().filter(isPassage);

// Famous single verses: a good default pool when you haven't added verses yet.
export const STARTER = () => PACKS.filter((p) => p.id !== 'passages').flatMap((p) => p.items);

// ---------- words ----------
// Splits text into tokens, keeping punctuation and spaces attached so a verse can be rebuilt exactly.
export function tokenize(text) {
  return (text.match(/[A-Za-z0-9’'-]+|[^A-Za-z0-9’'-]+/g) || []).map((raw) => ({ raw, word: /^[A-Za-z0-9]/.test(raw) ? raw : null }));
}
export const wordsOf = (text) => tokenize(text).filter((t) => t.word).map((t) => t.word);
export const bare = (w) => w.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

// Split a verse roughly in half at a natural break (comma, semicolon...) near the middle.
export function splitHalf(text) {
  const words = text.split(' ');
  if (words.length < 4) return [words.slice(0, 1).join(' '), words.slice(1).join(' ')];
  const mid = words.length / 2;
  let best = Math.round(mid), bestScore = Infinity;
  for (let i = 2; i < words.length - 1; i++) {
    const punct = /[,;:.!?]$/.test(words[i - 1]) ? 0 : 3;
    const s = Math.abs(i - mid) + punct;
    if (s < bestScore) { bestScore = s; best = i; }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

// Word-by-word accuracy of a typed answer, forgiving small typos and punctuation.
// Returns { right, total, marks: [{word, ok}] } where marks follow the real verse.
export function typedAccuracy(typed, target) {
  const a = wordsOf(target).map(bare), raw = wordsOf(target);
  const b = wordsOf(typed).map(bare);
  const near = (x, y) => x === y || (x.length >= 4 && lev(x, y) <= 1) || (x.length >= 9 && lev(x, y) <= 2);
  // LCS alignment
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
    dp[i][j] = near(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
  const ok = new Array(m).fill(false);
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (near(a[i], b[j])) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const extra = Math.max(0, n - dp[0][0]);
  const right = Math.max(0, ok.filter(Boolean).length - Math.floor(extra / 2));
  return { right, total: m, marks: raw.map((w, k) => ({ word: w, ok: ok[k] })) };
}
function lev(a, b) {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
