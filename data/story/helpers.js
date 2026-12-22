// Short-hand for Story / Timeline files (data/story/<era>.js).
//
// Each era file exports { intro, read, events }:
//   intro   2–4 sentences on what happens in this part of the story (our own words, no Bible text)
//   read    [['What to read', 'Genesis 1–3'], ...] passages to read in your own Bible first
//   events  in the order they happened. Write them with:
//     K(text, ref, { d, p })  a key event (used on every level)
//     E(text, ref, { d, p })  a detail event (Medium and Hard only)
//       d  an approximate date label, only where scholars mostly agree, e.g. 'c. 586 BC'
//       p  people ids from data/people/<era>.js who are part of it
//       g  a side story whose timing isn't certain (like Job). Its events are only put in order
//          against each other, never against the main story.
//
// Keep text short (under ~70 characters) and never name a date inside the text itself,
// so the order games can't be solved by reading the dates.
export const E = (t, r, o = {}) => ({ t, r, d: o.d || '', p: o.p || [], g: o.g || '', k: false });
export const K = (t, r, o = {}) => ({ ...E(t, r, o), k: true });
