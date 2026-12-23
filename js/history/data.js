// History & Culture data and the question builders its games share. No DOM in here
// (scripts/check_history.mjs imports it too).
//
// Every multiple-choice question comes out in one shape:
//   { id, kind, label, prompt, sub, options: [strings], answer, explain, r, summary }
// and an order round as { order: true, id: null, label, title, items: [{ t, r, y }] } (items in the right order).
import { shuffle, sample } from '../util.js';
import { BOOKS } from '../../data/books.js';
import {
  ERAS, eraById, CARDS, QUESTIONS, TIMELINE, STATEMENTS, SHOCKS, FINDS, FEAST_LIST, CALENDAR, MEASURE_LIST,
  PIECE_LIST, PLAN, GROUPS, groupName, KIND_NAMES, atomById, ATOM_COUNT,
} from '../../data/history/all.js';

export {
  ERAS, eraById, CARDS, QUESTIONS, TIMELINE, STATEMENTS, SHOCKS, FINDS, FEAST_LIST, CALENDAR, MEASURE_LIST,
  PIECE_LIST, PLAN, GROUPS, groupName, KIND_NAMES, atomById, ATOM_COUNT,
};

export const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const maxD = (level) => lv(level, 1, 2, 3);
const firstN = (list, n) => shuffle(list).slice(0, n);
// Wrong answers about as long as the right one, so length never gives it away: the k candidates
// closest in length, then n of those at random.
const nearLength = (pool, target, get, n, k = n + 3) =>
  sample(shuffle(pool).sort((x, y) => Math.abs(get(x).length - target.length) - Math.abs(get(y).length - target.length)).slice(0, k), n);

// ---------- references ----------
const ONE_CHAPTER = new Set(BOOKS.filter((b) => b.chapters === 1).map((b) => b.id));
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Luke 10:25–37' -> ['luke', 10]. Only the first passage named counts.
export function refChapter(r) {
  for (const [name, id] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) {
      // One-chapter books (Philemon 16, Jude 3) give a verse, not a chapter.
      if (ONE_CHAPTER.has(id)) return [id, 1];
      const ch = parseInt(r.slice(name.length + 1), 10);
      return ch ? [id, ch] : null;
    }
  }
  return null;
}
export const chapterHref = (r) => { const c = refChapter(r); return c ? `#/book/${c[0]}/${c[1]}` : null; };
export const fmtYear = (y) => (y < 0 ? `c. ${-y} BC` : `c. AD ${y}`);

// ---------- what's in play ----------
// A scope is a list of eras. Easy uses key cards and key items only (with a fallback when too few).
const keyOr = (list, level, min) => {
  if (level !== 'easy') return list;
  const k = list.filter((x) => x.k);
  return k.length >= min ? k : list;
};
export const cardsOf = (eras, level) => keyOr(eras.flatMap((e) => e.cards), level, 3);
// Easy: Easy questions on key cards, topped up with Easy questions from other cards, then Medium
// questions on key cards, so there are always enough to play.
export const questionsOf = (eras, level) => {
  const all = eras.flatMap((e) => e.cards).flatMap((c) => c.qs);
  if (level !== 'easy') return all.filter((q) => q.d <= maxD(level));
  const out = all.filter((q) => q.ck && q.d === 1);
  for (const extra of [all.filter((q) => !q.ck && q.d === 1), all.filter((q) => q.ck && q.d === 2)]) {
    if (out.length >= 10) break;
    out.push(...extra);
  }
  return out;
};
export const timelineOf = (eras) => eras.flatMap((e) => e.timeline);
export const statementsOf = (eras) => eras.flatMap((e) => e.groups);
export const shocksOf = (eras) => eras.flatMap((e) => e.shock);
export const findsOf = (eras) => eras.flatMap((e) => e.finds);
export const hasTopic = (eras, t) => eras.some((e) => e.topics.includes(t));

// ---------- explainer card questions ----------
export function cardQ(q, level) {
  const nWrong = lv(level, 2, 3, 3);
  return {
    id: q.id, kind: 'q', label: q.card, prompt: q.q, sub: null,
    options: shuffle([q.a, ...sample(q.w, nWrong)]), answer: q.a,
    explain: q.a, r: q.r, summary: `${q.q} ${q.a}`,
  };
}
export const cardQuestions = (eras, level, n) => firstN(questionsOf(eras, level), n).map((q) => cardQ(q, level));

// ---------- Which Group? ----------
export function groupQ(s, level, pool = STATEMENTS) {
  const n = lv(level, 3, 4, 4);
  const fam = GROUPS[s.g].fam;
  // Choices: groups that show up in this pool from the same family, then any from that family.
  const inPool = [...new Set(pool.map((x) => x.g))].filter((g) => g !== s.g && GROUPS[g].fam === fam);
  const others = Object.keys(GROUPS).filter((g) => g !== s.g && GROUPS[g].fam === fam && !inPool.includes(g));
  const wrong = [...shuffle(inPool), ...shuffle(others)].slice(0, n - 1);
  return {
    id: s.id, kind: 'g', label: 'Which group is this?', prompt: s.s, sub: null,
    options: shuffle([s.g, ...wrong]).map(groupName), answer: groupName(s.g),
    explain: `${groupName(s.g)}: ${GROUPS[s.g].blurb.toLowerCase()}.`, r: s.r, summary: `${s.s}: ${groupName(s.g)}`,
  };
}
export const groupQuestions = (eras, level, n) => { const pool = statementsOf(eras); return firstN(pool, n).map((s) => groupQ(s, level, pool)); };

// ---------- Culture Shock ----------
export function shockQ(x, level) {
  return {
    id: x.id, kind: 'x', label: 'Culture Shock', prompt: x.p, sub: x.r,
    options: shuffle([x.a, ...sample(x.w, lv(level, 2, 3, 3))]), answer: x.a,
    explain: x.a, r: x.r, summary: `${x.r}: ${x.a}`,
  };
}
export const shockQuestions = (eras, level, n) => firstN(shocksOf(eras), n).map((x) => shockQ(x, level));

// ---------- Dig Site (archaeology) ----------
// Find -> what it shows. Hard (and half of Medium) turns it around: what it shows -> which find.
export function findQ(a, level) {
  const n = lv(level, 3, 4, 4);
  const back = level === 'hard' || (level === 'medium' && Math.random() < 0.4);
  const others = shuffle(FINDS.filter((x) => x !== a));
  // Prefer decoys from nearby eras so the choices feel alike.
  const near = others.sort((x, y) => Math.abs(eraById(x.era).index - eraById(a.era).index) - Math.abs(eraById(y.era).index - eraById(a.era).index)).slice(0, 12);
  const wrong = back ? nearLength(near, a.name, (x) => x.name, n - 1) : nearLength(near, a.what, (x) => x.what, n - 1);
  return back
    ? { id: a.id, kind: 'a', label: 'Which find shows this?', prompt: a.what, sub: a.r, options: shuffle([a, ...wrong]).map((x) => x.name), answer: a.name,
      explain: `${a.name}, found at ${a.where}.`, r: a.r, summary: `${a.name}: ${a.what}` }
    : { id: a.id, kind: 'a', label: 'What does this find show?', prompt: a.name, sub: `Found: ${a.where}`, options: shuffle([a, ...wrong]).map((x) => x.what), answer: a.what,
      explain: a.what, r: a.r, summary: `${a.name}: ${a.what}` };
}
export const findQuestions = (eras, level, n) => firstN(findsOf(eras), n).map((a) => findQ(a, level));

// ---------- Feast Calendar ----------
const FEAST_ASKS = [
  ['month', (f) => `When was ${f.name}?`, (f) => f.month],
  ['remembers', (f) => `What did ${f.name} celebrate or remember?`, (f) => f.remembers],
  ['nt', (f) => `How does the New Testament connect ${f.name}?`, (f) => f.nt],
];
export function feastQ(f, level) {
  const n = lv(level, 3, 4, 4);
  const asks = FEAST_ASKS.filter(([k]) => f[k] && (k !== 'nt' || level !== 'easy'));
  const [k, ask, get] = asks[Math.floor(Math.random() * asks.length)];
  const back = level === 'hard' && Math.random() < 0.5;
  const pool = FEAST_LIST.filter((x) => x !== f && x[k] && x[k] !== f[k]);
  const wrong = back ? sample(pool, n - 1) : nearLength(pool, get(f), get, n - 1);
  if (back) {
    return { id: f.id, kind: 'f', label: 'Which feast or holy time?', prompt: get(f), sub: null, options: shuffle([f, ...wrong]).map((x) => x.name), answer: f.name,
      explain: `${f.name} (${f.heb}): ${f.month}.`, r: f.ref, summary: `${f.name}: ${get(f)}` };
  }
  return { id: f.id, kind: 'f', label: `${f.name} · ${f.heb}`, prompt: ask(f), sub: null, options: shuffle([f, ...wrong]).map(get), answer: get(f),
    explain: get(f), r: k === 'nt' ? f.ntref : f.ref, summary: `${f.name}: ${get(f)}` };
}
export const feastPool = (level) => keyOr(FEAST_LIST, level, 5);
export const feastQuestions = (level, n) => firstN(feastPool(level), n).map((f) => feastQ(f, level));
export function calendarRound(level) {
  const n = lv(level, 5, 7, CALENDAR.length);
  const pick = n >= CALENDAR.length ? CALENDAR.slice() : sample(CALENDAR, n).sort((a, b) => a.cal - b.cal);
  return { order: true, id: null, label: 'Put the feasts in calendar order', title: 'Israel\'s year, from spring', items: pick.map((f) => ({ t: f.name, r: f.month, y: f.cal })), summary: 'Feast calendar order' };
}

// ---------- Money & Measures ----------
export function measureQ(m, level) {
  const n = lv(level, 3, 4, 4);
  const same = MEASURE_LIST.filter((x) => x !== m && x.kind === m.kind && x.modern !== m.modern);
  const pool = same.length >= n - 1 ? same : MEASURE_LIST.filter((x) => x !== m);
  const back = level === 'hard' || (level === 'medium' && Math.random() < 0.3);
  const wrong = back ? sample(pool, n - 1) : nearLength(pool, m.modern, (x) => x.modern, n - 1, n + 1);
  return back
    ? { id: m.id, kind: 'm', label: `${KIND_NAMES[m.kind]}: which one is it?`, prompt: `${m.modern}. ${m.is}.`, sub: null, options: shuffle([m, ...wrong]).map((x) => x.unit), answer: m.unit,
      explain: `${m.unit}: ${m.is.toLowerCase()}, ${m.modern.charAt(0).toLowerCase()}${m.modern.slice(1)}.`, r: m.ref, summary: `${m.unit}: ${m.modern}` }
    : { id: m.id, kind: 'm', label: KIND_NAMES[m.kind], prompt: `About how much is a ${m.unit.toLowerCase().replace(/^the /, '')}?`, sub: m.is, options: shuffle([m, ...wrong]).map((x) => x.modern), answer: m.modern,
      explain: `${m.unit}: ${m.modern}.`, r: m.ref, summary: `${m.unit}: ${m.modern}` };
}
export const measureQuestions = (level, n, kind) => firstN(keyOr(MEASURE_LIST.filter((m) => !kind || m.kind === kind), level, 6), n).map((m) => measureQ(m, level));

// ---------- the Tabernacle (questions; the building game itself is in games.js) ----------
const PIECE_ASKS = [
  ['clue', (p) => p.clue, 'Which piece is this?'],
  ['made', (p) => p.made, 'Which piece was made like this?'],
  ['use', (p) => p.use, 'Which piece was used for this?'],
  ['points', (p) => p.points, 'Which piece points ahead to this?'],
];
export function pieceQ(p, level) {
  const asks = level === 'easy' ? PIECE_ASKS.slice(0, 1) : level === 'medium' ? PIECE_ASKS.slice(0, 3) : PIECE_ASKS;
  const [k, get, label] = asks[Math.floor(Math.random() * asks.length)];
  const wrong = sample(PIECE_LIST.filter((x) => x !== p), lv(level, 2, 3, 3));
  return { id: p.id, kind: 'p', label, prompt: get(p), sub: k === 'points' ? p.ntref : null, options: shuffle([p, ...wrong]).map((x) => x.name), answer: p.name,
    explain: `${p.name}: ${p.points.charAt(0).toLowerCase()}${p.points.slice(1)} (${p.ntref}).`, r: p.ref, summary: `${p.name}: ${get(p)}` };
}
export const pieceQuestions = (level, n) => firstN(PIECE_LIST, n).map((p) => pieceQ(p, level));

// ---------- Empire Timeline ----------
// n items with years far enough apart to tell them apart (Easy 20+ years, Medium 10+, Hard any gap).
// Easy tries key items first, then everything.
export function timelineRound(items, level, n) {
  const gap = lv(level, 20, 10, 1);
  const keys = items.filter((x) => x.k);
  // A tightly packed era (like the Gospels) falls back to smaller gaps.
  return (level === 'easy' && keys.length >= n && pickRound(keys, n, gap)) || pickRound(items, n, gap)
    || pickRound(items, n, Math.ceil(gap / 2)) || pickRound(items, n, 1);
}
function pickRound(pool, n, gap) {
  for (let tries = 0; tries < 40; tries++) {
    const out = [];
    for (const it of shuffle(pool)) {
      if (out.length >= n) break;
      if (out.every((o) => Math.abs(o.y - it.y) >= gap)) out.push(it);
    }
    if (out.length >= Math.min(n, 4)) {
      out.sort((a, b) => a.y - b.y);
      return { order: true, id: null, ids: out.map((o) => o.id), label: 'Put these in order, earliest at the top', title: 'Empire Timeline', items: out, summary: 'Timeline order' };
    }
  }
  return null;
}
export const timelineSize = (level) => lv(level, 4, 5, 6);
export const canTimeline = (eras) => timelineOf(eras).length >= 5;

// ---------- Daily Review: one question for any id ----------
export function reviewQ(id, level) {
  const a = atomById(id);
  if (!a) return null;
  const { kind, item } = a;
  if (kind === 'q') return cardQ(item, level);
  if (kind === 'g') return groupQ(item, level);
  if (kind === 'x') return shockQ(item, level);
  if (kind === 'a') return findQ(item, level);
  if (kind === 'f') return feastQ(item, level);
  if (kind === 'm') return measureQ(item, level);
  if (kind === 'p') return pieceQ(item, level);
  if (kind === 't') {
    // A timeline item comes back as "which came first?" against another item from its era or nearby.
    const near = TIMELINE.filter((x) => x !== item && Math.abs(x.y - item.y) >= 10 && Math.abs(x.y - item.y) <= 400);
    const other = near.length ? near[Math.floor(Math.random() * near.length)] : TIMELINE.find((x) => x !== item);
    const first = item.y < other.y ? item : other;
    return { id: item.id, kind: 't', label: 'Which came first?', prompt: 'Which of these happened earlier?', sub: null,
      options: shuffle([item.t, other.t]), answer: first.t,
      explain: `${item.t}: ${fmtYear(item.y)}. ${other.t}: ${fmtYear(other.y)}.`, r: item.r, summary: `${item.t}: ${fmtYear(item.y)}` };
  }
  return null;
}
