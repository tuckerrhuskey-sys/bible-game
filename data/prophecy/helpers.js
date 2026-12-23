// Short-hand for Prophecy & Fulfillment files (data/prophecy/<collection>.js).
//
// Each collection file exports { name, icon, intro, items }:
//   intro   2–4 sentences on what this collection covers (our own words, no Bible text)
//   items   prophecies written with P() (key, used on every level) or D() (detail, Medium and Hard only):
//     P(otRef, prophecy, ntRef, fulfillment, { by, y, fy })
//       otRef        where it was spoken or written, e.g. 'Micah 5:2'
//       prophecy     what was promised, in a short line of our own words (under ~80 characters)
//       ntRef        where the Bible shows it coming true, e.g. 'Matthew 2:1–6'
//       fulfillment  how it came true, in a short line of our own words
//       by   who spoke or wrote it: a person id from data/people/<era>.js, or a plain name
//            ('God' and 'A psalm writer' are never asked in Who Spoke It?)
//       y    about when it was spoken (negative = BC), only where there's a fair consensus
//       fy   about when it came true. Both y and fy are needed for How Long Before?
//
// Only include links the Bible itself makes (an NT quote, a clear NT echo, or an OT record of it
// coming true). No prophecies that are still future.
export const D = (ot, o, nt, f, x = {}) => ({ ot, o, nt, f, by: x.by || '', y: x.y ?? null, fy: x.fy ?? null, k: false });
export const P = (ot, o, nt, f, x = {}) => ({ ...D(ot, o, nt, f, x), k: true });

// A promise chain: one promise as it unfolds through the Bible, in order. S(text, ref).
export const S = (t, r) => ({ t, r });
