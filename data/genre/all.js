// Every piece of Genre mode content, with ids worked out. No DOM in here
// (scripts/check_genre.mjs imports it too).
import { FAMILIES, LINE_TYPES } from './helpers.js';
import GENRES from './genres.js';
import RAW_PASSAGES from './passages.js';
import RAW_RIGHT from './readright.js';
import RAW_LINES from './lines.js';
import RAW_PARABLES from './parables.js';
import RAW_LETTERS from './letters.js';
import RAW_BOOKS from './bookmap.js';

export { FAMILIES, LINE_TYPES, GENRES };

// Ids come from references, so progress stays put when items are added or moved.
const slug = (s) => s.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const PASSAGES = RAW_PASSAGES.map((x) => ({ ...x, kind: 'name', id: `x~${slug(x.ref)}` }));
export const RIGHT = RAW_RIGHT.map((x) => ({ ...x, kind: 'right', id: `r~${slug(x.ref)}~${x.g}` }));
export const LINES = RAW_LINES.map((x) => ({ ...x, kind: 'line', id: `l~${slug(x.ref)}` }));
export const PARABLES = RAW_PARABLES.map((x) => ({ ...x, kind: 'parable', g: 'parable', id: `p~${slug(x.ref)}` }));
export const LETTERS = RAW_LETTERS.map((x) => ({ ...x, kind: 'letter', g: 'letter', id: `t~${x.book}` }));
export const BOOK_GENRES = RAW_BOOKS.map((x) => ({ ...x, kind: 'book', k: !x.also.length, id: `b~${x.book}` }));

// Each genre's lesson facts, as items with ids, so they can go into review too.
export const FACTS = GENRES.flatMap((g) => [
  ...g.tips.map((t, i) => ({ kind: 'fact', g: g.id, t, truth: true, id: `f~${g.id}~t${i}` })),
  ...g.myths.map((t, i) => ({ kind: 'fact', g: g.id, t, truth: false, id: `f~${g.id}~m${i}` })),
]);

export const ALL_ITEMS = [...PASSAGES, ...RIGHT, ...LINES, ...PARABLES, ...LETTERS, ...BOOK_GENRES, ...FACTS];
const byId = new Map(ALL_ITEMS.map((x) => [x.id, x]));
export const itemById = (id) => byId.get(id) || null;
export const genreById = (id) => GENRES.find((g) => g.id === id) || null;
export const familyById = (id) => FAMILIES.find((f) => f.id === id) || null;
