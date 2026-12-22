// Story / Timeline progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "story:patriarchs:boss".
// This file keeps the review queue for events you missed, and tester mode.
//   seen:   { eventId: number of right answers }
//   review: { eventId: { box, due, misses } }
import * as levels from '../store.js';

const KEY = 'bibleGame.story.v1';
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

export const gameKey = (scope, game) => `story:${scope}:${game}`;

// A wrong answer puts the event in review for tomorrow. A right answer in review moves it along.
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

// ---------- campaign ----------
// An era's Boss, beaten on any level, unlocks the next era. Medium or Hard marks it Mastered.
export const bossBest = (eraId) => levels.bestLevel(gameKey(eraId, 'boss'));
export function eraStatus(eraId) {
  const b = bossBest(eraId);
  if (b === 'medium' || b === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (b) return { key: 'cleared', label: 'Cleared' };
  return { key: 'open', label: '' };
}

// TEMPORARY tester mode (Tucker, 2026-12-22): password "hello" unlocks every era for testing.
// Remove this, and its box on the Story Mode page, once testing is done.
const MOD_KEY = 'bibleGame.story.mod';
export const TESTER_PASSWORD = 'hello';
export function modOn() { try { return localStorage.getItem(MOD_KEY) === '1'; } catch { return false; } }
export function setMod(on) { try { on ? localStorage.setItem(MOD_KEY, '1') : localStorage.removeItem(MOD_KEY); } catch { /* ignore */ } }

export function isUnlocked(eras, index) {
  if (index === 0 || modOn()) return true;
  return !!bossBest(eras[index - 1].id);
}

export function resetAll() { data = { seen: {}, review: {} }; save(); setMod(false); }
