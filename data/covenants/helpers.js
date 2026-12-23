// Short-hand for Covenants files (data/covenants/<id>.js).
//
// Each covenant file exports:
//   name, short, icon   e.g. 'The Covenant with Noah', 'Noah', '🌈'
//   main                true for the main five (Noah, Abraham, Moses, David, New). Easy uses only these.
//   by                  people id of the one it was made through (data/people/<era>.js)
//   withWhom            who it was made with, in a few words
//   key                 the key passage, e.g. 'Genesis 9:8–17'
//   sign                its sign in a few words, or '' when the Bible names none
//   intro               2–4 sentences in our own words (no Bible text)
//   read                [['What to read', 'Genesis 9'], ...] passages to read in your own Bible
//   promises            [S(text, ref)] what God promised or required, in short lines of our own words
//   clues               C(kind, text, ref) facts that point to this covenant and no other.
//                       kind: 'who' | 'sign' | 'promise' | 'place' | 'event' | 'nt'
//                       Used by Which Covenant?, Covenant Builder, and the Bosses.
//   quiz                Q(d, question, answer, [3 wrong], ref, [other typed answers], noType) from ../helpers.js
//   fulfill             F(otRef, promise, ntRef, how it comes true, key?) for Promise to Fulfillment
//
// Only links the Bible itself makes. Where Christians disagree about covenants, stick to what the
// text says and leave the systems out.
export const S = (t, r) => ({ t, r });
export const C = (kind, t, r) => ({ kind, t, r });
export const F = (ot, o, nt, f, k = false) => ({ ot, o, nt, f, k });
