// History & Culture progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "history:rome:boss".
// This file keeps what you've learned and the review queue for things you missed.
//   seen:   { id: number of right answers }   (questions, timeline items, finds, feasts...)
//   read:   { cardId: true }                    (explainer cards you've worked through)
//   review: { id: { box, due, misses } }
import * as levels from '../store.js';

const KEY = 'bibleGame.history.v1';
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
    data.seen ||= {};
    data.read ||= {};
    data.review ||= {};
  }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ } }
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

export const gameKey = (scope, game) => `history:${scope}:${game}`;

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
export function markRead(cardId) { load().read[cardId] = true; save(); }
export const isRead = (cardId) => !!load().read[cardId];
export const isSeen = (id) => !!load().seen[id];
export const seenIds = () => Object.keys(load().seen);
export const dueIds = () => Object.entries(load().review).filter(([, r]) => r.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
export const inReview = () => Object.keys(load().review);

// An era's Boss beaten on any level clears it. Medium or Hard masters it.
export const bossBest = (eraId) => levels.bestLevel(gameKey(eraId, 'boss'));
export function eraStatus(eraId) {
  const b = bossBest(eraId);
  if (b === 'medium' || b === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (b) return { key: 'cleared', label: 'Cleared' };
  return { key: 'open', label: '' };
}

export function resetAll() { data = { seen: {}, read: {}, review: {} }; save(); }
