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

export const chapterKey = (bookId, ch, act) => `${bookId}:${ch}:${act}`;
export const bookKey = (bookId, act) => `${bookId}:book:${act}`;

export function get(key) { return load()[key]; }
export function isDone(key) { return !!load()[key]?.done; }

// Records an attempt. Once done, an activity stays done; best score is kept.
export function record(key, { passed, score, total }) {
  const d = load();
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
