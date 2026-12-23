// Short-hand for Hebrew & Greek files (data/words/<set>.js).
//
// Each set file exports { name, icon, lang: 'heb' | 'grk', intro, words }:
//   words  written with K() (key word, used on every level) or W() (Medium and Hard only):
//     K(script, translit, pron, gloss, eng, note, uses)
//       script    the word in Hebrew (with vowel points) or Greek letters
//       translit  how it's spelled in English letters; the id comes from this (text before " (")
//       pron      written pronunciation, stressed syllable in CAPS
//       gloss     short meaning, used as the answer in Meaning Match
//       eng       English words Bibles use for it (any of these counts as a typed answer)
//       note      1–2 sentences on what makes the word special (our own words)
//       uses      U(ref, phrase): a short phrase (never a whole passage) with the English word
//                 that translates it in [brackets], for Under the English
//
// No Bible text beyond those short phrases. Phrases follow common modern English wording.
export const U = (r, t) => ({ r, t });
export const W = (script, tr, pron, gloss, eng, note, uses) => ({ script, tr, pron, gloss, eng, note, uses, k: false });
export const K = (...a) => ({ ...W(...a), k: true });

// A name and what it means. N(name, meaning, ref, note, { p: person id, place: map place id })
export const N = (name, meaning, r, note, x = {}) => ({ name, meaning, r, note, p: x.p || null, place: x.place || null, k: !!x.k });
