// Short-hand for History & Culture files (data/history/<era>.js).
//
// Each era file exports { name, icon, span, see, intro, cards, timeline, groups, shock, finds }:
//   span     the Bible books or dates it covers, shown under the name
//   see      the matching era id in Story Mode and Maps (beginnings, patriarchs, exodus, judges,
//            united, divided, exile, jesus, church), for "see also" links
//   intro    2–4 sentences on the world of this era (our own words, no Bible text)
//   cards    explainer cards. Each is read first, then quizzed:
//     K(title, text, refs, [questions])   key card (used on every level)
//     C(title, text, refs, [questions])   detail card (Medium and Hard only)
//       text       2–4 short sentences of background in our own words
//       refs       passages where it matters, e.g. 'Luke 10:25–37' or 'Genesis 15; Jeremiah 34:18'
//       questions  M(d, question, answer, [3 wrong answers]). d = 1 Easy, 2 Medium, 3 Hard.
//                  Keep wrong answers about as long as the right one.
//   timeline L(y, text, ref) / LK(...) for key items: dated events for Empire Timeline.
//            y is the approximate year (negative = BC). Never put the date in the text.
//   groups   G(groupId, statement, ref): something true of one group (ids in data/history/groups.js)
//   shock    X(ref, puzzle, answer, [3 wrong explanations]) for Culture Shock: a moment that reads
//            strangely today, and the custom that explains it
//   finds    A(name, where, what, ref, y, k): an archaeology find. what = what it shows (one line).
export const M = (d, q, a, w) => ({ d, q, a, w });
export const C = (t, x, r, qs = []) => ({ t, x, r, qs, k: false });
export const K = (t, x, r, qs = []) => ({ ...C(t, x, r, qs), k: true });
export const L = (y, t, r) => ({ y, t, r, k: false });
export const LK = (y, t, r) => ({ ...L(y, t, r), k: true });
export const G = (g, s, r) => ({ g, s, r });
export const X = (r, p, a, w) => ({ r, p, a, w });
export const A = (name, where, what, r, y = null, k = false) => ({ name, where, what, r, y, k });
