// Short-hand for the Genre mode's data files (data/genre/*.js). Everything is in our own words,
// except the Parallelism lines (lines.js), which quote single verses from the World English Bible.
//
// Genre ids (fine genres) are listed in genres.js. Each one belongs to one of 8 big families
// (FAMILIES below), which is what Easy asks about.
//
//   X(ref, summary, genre, k)          a passage for Name That Genre. summary = one line, our words.
//                                      k = true for key items (used on Easy and every level).
//   R(ref, genre, setup, right, wrongs, why, k)
//                                      a Read It Right question: which reading fits the genre?
//   L(ref, a, b, type, k)              a Parallelism line: a and b are the two halves of one verse,
//                                      quoted exactly from the WEB. type = 'same' | 'flip' | 'build'.
//   PB(ref, name, audience, point, twist, k)
//                                      a parable: who heard it, its main point, and its surprise.
//   LT(book, author, to, problem, clues, k)
//                                      a letter: who wrote it, to whom, the problem it speaks to,
//                                      and 3+ short clues about its situation.
//   BK(bookId, family, also)           a book's main genre family for the Genre Map, and any other
//                                      families with a big share of it.
export const X = (ref, s, g, k = false) => ({ ref, s, g, k });
export const R = (ref, g, q, right, wrongs, why, k = false) => ({ ref, g, q, right, wrongs, why, k });
export const L = (ref, a, b, type, k = false) => ({ ref, a, b, type, k });
export const PB = (ref, name, aud, point, twist, k = false) => ({ ref, name, aud, point, twist, k });
export const LT = (book, author, to, problem, clues, k = false) => ({ book, author, to, problem, clues, k });
export const BK = (book, fam, also = []) => ({ book, fam, also });

// The 8 big families. Easy asks at this level; Medium and Hard use the finer genres.
export const FAMILIES = [
  { id: 'narrative', name: 'Narrative', icon: '📖', color: '#b5773d' },
  { id: 'law', name: 'Law', icon: '⚖️', color: '#5f6b82' },
  { id: 'poetry', name: 'Poetry & Psalms', icon: '🎵', color: '#4f7fa8' },
  { id: 'wisdom', name: 'Wisdom', icon: '🦉', color: '#5d8a4e' },
  { id: 'prophecy', name: 'Prophecy', icon: '📢', color: '#a8513f' },
  { id: 'apocalyptic', name: 'Apocalyptic', icon: '🐉', color: '#7b4f9e' },
  { id: 'gospel', name: 'Gospel', icon: '✝️', color: '#c49a2c' },
  { id: 'letter', name: 'Letter', icon: '✉️', color: '#3f8c86' },
];

// The three kinds of parallel lines in Hebrew poetry.
export const LINE_TYPES = {
  same: { name: 'Says it again', desc: 'Line 2 repeats line 1\'s idea in new words' },
  flip: { name: 'Flips it', desc: 'Line 2 shows the opposite side, often with "but"' },
  build: { name: 'Takes it further', desc: 'Line 2 adds to, explains, finishes, or compares with line 1' },
};
