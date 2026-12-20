// Short-hand builders for content files.
// Q(d, question, answer, [3 wrong answers], ref, [other accepted typed answers], noType)
//   d = difficulty: 1 Easy, 2 Medium, 3 Hard
export const Q = (d, q, a, w, r, alt = [], noType = false) => ({ d, q, a, w, r, alt, ...(noType ? { noType: true } : {}) });
// T(d, statement, true/false, ref)
export const T = (d, s, v, r) => [s, v, r, d];

// Adds extra quiz/tf items (from "deep" files) onto a book's chapters.
export function mergeDeep(chapters, ...deepFiles) {
  for (const deep of deepFiles) {
    for (const [n, extra] of Object.entries(deep)) {
      const ch = chapters[n];
      if (!ch) continue;
      if (extra.quiz) ch.quiz = [...ch.quiz, ...extra.quiz];
      if (extra.tf) ch.tf = [...ch.tf, ...extra.tf];
      if (extra.people) ch.people = [...ch.people, ...extra.people];
    }
  }
  return chapters;
}
