// Keeps multiple-choice answers about the same length, so the longest choice isn't a giveaway.
// When the right answer is clearly longer than every written wrong answer, the shortest wrong
// answers are swapped for right answers to other questions about the same passage (this chapter
// or the ones next to it) that are about as long. Those read like real answers but don't fit
// this question, which makes them good decoys.

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const isNumberish = (s) => /^(about |over |nearly |more than )?[\d,]+\b|^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|hundred|thousand)\b/i.test(s);
const asksNumber = (q) => /^how (many|much|long|old|often)\b/i.test(q.q) || isNumberish(q.a);
const asksPerson = (q) => /^(who|whom|whose)\b/i.test(q.q);

// True when the right answer gives itself away by length.
export function tooLong(right, wrongs) {
  if (!wrongs.length || right.length <= 14) return false;
  const longest = Math.max(...wrongs.map((w) => w.length));
  return right.length > longest * 1.25 && right.length - longest >= 6;
}

// Rough grammatical shape, so a "Because..." answer only replaces a "Because..." answer, and so on.
const shape = (s) => {
  const t = String(s).trim();
  if (/^["“']/.test(t)) return 'quote';
  const w = t.split(/\s+/)[0].toLowerCase();
  if (['because', 'since', 'so'].includes(w)) return 'reason';
  if (w === 'to') return 'to';
  if (/ing$/.test(w) && w.length > 4) return 'ing';
  return 'plain';
};
const fits = (cand, right) => cand.length >= right.length * 0.8 && cand.length <= right.length * 1.4;

function clashes(cand, q) {
  const c = norm(cand), a = norm(q.a);
  if (!c || c === a || a.includes(c) || c.includes(a)) return true;
  if ((q.alt || []).some((x) => norm(x) === c)) return true;
  return norm(q.q).includes(c);
}

const shuffled = (arr) => {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

// q: a quiz item. nearby: other quiz items from the same passage.
export function balancedWrong(q, nearby) {
  const orig = (q.w || []).slice(0, 3);
  if (!q.a || !tooLong(q.a, orig)) return orig;
  const wantNumber = asksNumber(q), wantPerson = asksPerson(q);
  const taken = new Set([q.a, ...orig].map(norm));
  const cands = [];
  for (const o of shuffled(nearby)) {
    if (o === q || !o.a) continue;
    if (wantNumber !== asksNumber(o)) continue;
    if (wantPerson !== asksPerson(o)) continue;
    if (shape(o.a) !== shape(q.a)) continue;
    if (!fits(o.a, q.a) || clashes(o.a, q) || taken.has(norm(o.a))) continue;
    taken.add(norm(o.a));
    cands.push(o.a);
  }
  if (!cands.length) return orig;
  // Swap out the shortest wrong answers until the right one no longer stands out (at most two swaps).
  const out = orig.slice().sort((x, y) => x.length - y.length);
  for (let swaps = 0; swaps < 2 && cands.length && tooLong(q.a, out); swaps++) out[swaps] = cands.shift();
  if (tooLong(q.a, out) && cands.length) out[0] = cands.shift();
  return out;
}
