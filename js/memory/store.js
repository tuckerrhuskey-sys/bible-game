// Verse Memory progress, saved on this device (separate from Books of the Bible progress).
// Each verse you add: { added, learn: {stepId: true}, box, due, reviews, lapses, mastered }
//   box 0 = still learning; box 1+ = learned and in the review schedule.
const KEY = 'bibleGame.memory.v1';
const DAY = 86400000;
// Days until the next review after a correct answer, by box.
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120, 240];

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
    data.verses ||= {};
    data.streak ||= { last: null, count: 0, best: 0 };
  }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ } }

export const today = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

export const get = (id) => load().verses[id] || null;
export const has = (id) => !!load().verses[id];
export const allIds = () => Object.keys(load().verses);

export function add(id) {
  const d = load();
  if (!d.verses[id]) { d.verses[id] = { added: Date.now(), learn: {}, box: 0, due: null, reviews: 0, lapses: 0, mastered: false }; save(); }
  return d.verses[id];
}
export function remove(id) { delete load().verses[id]; save(); }

// The learning ladder: play these in order on one verse. Passing all of them = learned.
export const LEARN_STEPS = ['blackout', 'builder', 'missing', 'finish', 'recall'];
// Passages (3+ verses) learn through Verse Chain instead of the word-by-word builder.
export const PASSAGE_STEPS = ['chain', 'blackout', 'missing', 'recall'];

export function markStep(id, step, passed, steps = LEARN_STEPS) {
  const v = add(id);
  if (passed) v.learn[step] = true;
  if (v.box === 0 && steps.every((s) => v.learn[s])) {
    v.box = 1;
    v.due = startOfDay() + INTERVALS[1] * DAY;
  }
  save();
  return v;
}
export const nextStep = (id, steps = LEARN_STEPS) => { const v = get(id); return steps.find((s) => !v?.learn[s]) || null; };

// A review answer. Right: wait longer next time. Wrong: drop back and see it again tomorrow.
export function review(id, ok) {
  const v = add(id);
  v.reviews++;
  if (ok) v.box = Math.min(INTERVALS.length - 1, Math.max(1, v.box + 1));
  else { v.lapses++; v.box = Math.max(1, v.box - 2); }
  v.due = startOfDay() + INTERVALS[ok ? v.box : 1] * DAY;
  save();
  return v;
}

// Reciting it perfectly also counts as learned: it joins the review schedule a week out.
export function setMastered(id) {
  const v = add(id);
  v.mastered = true;
  if (v.box < 3) { v.box = 3; v.due = startOfDay() + INTERVALS[3] * DAY; }
  save();
}

export const isDue = (v, t = Date.now()) => v && v.box >= 1 && v.due != null && v.due <= t;
export const dueIds = () => Object.entries(load().verses).filter(([, v]) => isDue(v)).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);

// Status shown on each verse.
export function status(id, steps = LEARN_STEPS) {
  const v = get(id);
  if (!v) return { key: 'none', label: 'Not added' };
  if (v.mastered) return { key: 'mastered', label: 'Mastered' };
  if (v.box >= 4) return { key: 'memorized', label: 'Memorized' };
  if (v.box >= 1) return { key: 'learned', label: 'Learned' };
  const done = steps.filter((s) => v.learn[s]).length;
  return { key: 'learning', label: done ? `Learning ${done}/${steps.length}` : 'New' };
}
export const daysUntilDue = (id) => { const v = get(id); return v?.due == null ? null : Math.max(0, Math.round((v.due - startOfDay()) / DAY)); };

// ---------- daily streak ----------
export function streak() {
  const s = load().streak;
  const y = today(Date.now() - DAY);
  const alive = s.last === today() || s.last === y;
  return { count: alive ? s.count : 0, best: s.best, doneToday: s.last === today() };
}
export function finishDay() {
  const s = load().streak;
  const t = today();
  if (s.last === t) return streak();
  s.count = s.last === today(Date.now() - DAY) ? s.count + 1 : 1;
  s.best = Math.max(s.best, s.count);
  s.last = t;
  save();
  return streak();
}

export function counts() {
  const vs = Object.values(load().verses);
  return {
    total: vs.length,
    learning: vs.filter((v) => v.box === 0).length,
    learned: vs.filter((v) => v.box >= 1).length,
    memorized: vs.filter((v) => v.box >= 4 || v.mastered).length,
    mastered: vs.filter((v) => v.mastered).length,
    due: vs.filter((v) => isDue(v)).length,
  };
}

// Best scores for the timed/practice games, e.g. Reference Rush.
export function best(game) { return load()[`best:${game}`] || 0; }
export function setBest(game, n) { const d = load(); if (n > (d[`best:${game}`] || 0)) { d[`best:${game}`] = n; save(); return true; } return false; }

export function resetAll() { data = { verses: {}, streak: { last: null, count: 0, best: 0 } }; save(); }
