// Genre mode progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "genre:lament:boss".
// This file keeps the review queue for items you missed (passages, lines, parables, letters, books, lesson facts).
//   seen:   { itemId: number of right answers }
//   review: { itemId: { box, due, misses } }
import * as levels from '../store.js';

const KEY = 'bibleGame.genre.v1';
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
    data.seen ||= {};
    data.review ||= {};
  }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ } }
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

export const gameKey = (scope, game) => `genre:${scope}:${game}`;

// A wrong answer puts the item in review for tomorrow. A right answer in review moves it along.
export function answered(id, ok, { reviewing = false } = {}) {
  if (!id) return;
  const d = load();
  if (ok) d.seen[id] = (d.seen[id] || 0) + 1;
  const r = d.review[id];
  if (!ok) d.review[id] = { box: 1, due: startOfDay() + DAY, misses: (r?.misses || 0) + 1 };
  else if (r && reviewing) {
    r.box = Math.min(INTERVALS.length - 1, r.box + 1);
    r.due = startOfDay() + INTERVALS[r.box] * DAY;
  }
  save();
}
export const dueIds = () => Object.entries(load().review).filter(([, r]) => r.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
export const inReview = () => Object.keys(load().review);
export const seenIds = () => Object.keys(load().seen);
export const isSeen = (id) => !!load().seen[id];

// A genre's Boss beaten on any level clears it. Medium or Hard masters it.
export const bossBest = (gid) => levels.bestLevel(gameKey(gid, 'boss'));
export function genreStatus(gid) {
  const b = bossBest(gid);
  if (b === 'medium' || b === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (b) return { key: 'cleared', label: 'Cleared' };
  return { key: 'open', label: '' };
}

export function resetAll() { data = { seen: {}, review: {} }; save(); }
