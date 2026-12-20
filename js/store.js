// Progress saved on this device (localStorage).
// Keys look like "ruth:1:quiz" (chapter activity) or "ruth:book:bookquiz" (book activity).
const KEY = 'bibleGame.progress.v1';

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
  }
  return data;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ }
}

// ---------- difficulty ----------
export const LEVELS = ['easy', 'medium', 'hard'];
export const LEVEL_NAMES = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const LEVEL_KEY = 'bibleGame.level';
export function getLevel() {
  try { const l = localStorage.getItem(LEVEL_KEY); return LEVELS.includes(l) ? l : 'medium'; } catch { return 'medium'; }
}
export function setLevel(l) { try { localStorage.setItem(LEVEL_KEY, l); } catch { /* ignore */ } }
export const levelNum = (l) => LEVELS.indexOf(l) + 1; // easy 1, medium 2, hard 3

// Easy progress uses the plain key (so v1 progress counts as Easy); other levels add "@level".
const atLevel = (key, level) => (level === 'easy' ? key : `${key}@${level}`);

export const chapterKey = (bookId, ch, act) => `${bookId}:${ch}:${act}`;
export const bookKey = (bookId, act) => `${bookId}:book:${act}`;

export function get(key, level = getLevel()) { return load()[atLevel(key, level)]; }
// Done at this level, or at any harder level.
export function isDone(key, level = getLevel()) {
  return LEVELS.slice(LEVELS.indexOf(level)).some((l) => !!load()[atLevel(key, l)]?.done);
}
// Hardest level completed, or null.
export function bestLevel(key) {
  return [...LEVELS].reverse().find((l) => !!load()[atLevel(key, l)]?.done) || null;
}

// Records an attempt. Once done, an activity stays done; best score is kept.
export function record(key, { passed, score, total }, level = getLevel()) {
  const d = load();
  key = atLevel(key, level);
  const prev = d[key] || {};
  d[key] = {
    done: prev.done || !!passed,
    best: Math.max(prev.best ?? 0, total ? Math.round((score / total) * 100) : (passed ? 100 : 0)),
    plays: (prev.plays || 0) + 1,
    at: Date.now(),
  };
  save();
  return d[key];
}

export function resetAll() { data = {}; save(); }

export function exportProgress() { return JSON.stringify(load()); }
