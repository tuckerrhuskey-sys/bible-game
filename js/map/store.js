// Geography / Map progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "map:patriarchs:pin" or "map:journey:exodus".
// This file keeps the review queue for places you missed, and the modern-names setting.
//   seen:   { placeId: number of right answers }
//   review: { placeId: { box, due, misses } }
// Every era is open in normal play (Tucker, 2026-12-22). Unlocking for rewards comes later
// with the reward system.
import * as levels from '../store.js';

const KEY = 'bibleGame.map.v1';
const MODERN_KEY = 'bibleGame.map.modern';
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

export const gameKey = (scope, game) => `map:${scope}:${game}`;
export const journeyKey = (id) => `map:journey:${id}`;

// A wrong answer puts the place in review for tomorrow. A right answer in review moves it along.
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
// A place is "learned" once you've got it right twice and it isn't waiting in review.
export const learned = (id) => (load().seen[id] || 0) >= 2 && !(load().review[id]?.due <= Date.now());

// An era's Boss on Easy = Cleared; on Medium or Hard = Mastered.
export function eraStatus(eraId) {
  const b = levels.bestLevel(gameKey(eraId, 'boss'));
  if (b === 'medium' || b === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (b) return { key: 'cleared', label: 'Cleared' };
  return { key: 'open', label: '' };
}

export function modernOn() { try { return localStorage.getItem(MODERN_KEY) === '1'; } catch { return false; } }
export function setModern(on) { try { on ? localStorage.setItem(MODERN_KEY, '1') : localStorage.removeItem(MODERN_KEY); } catch { /* ignore */ } }

export function resetAll() { data = { seen: {}, review: {} }; save(); }
