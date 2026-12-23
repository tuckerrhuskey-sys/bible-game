// Themes progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "themes:grace:boss".
// This file keeps what you've learned, the review queue, and your reflection notes.
//   seen:   { itemId: number of right answers }   (stops, echoes, and Names of God)
//   review: { itemId: { box, due, misses } }
//   notes:  { 'themeId:index': text }             (reflection answers, never scored)
import * as levels from '../store.js';

const KEY = 'bibleGame.themes.v1';
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
    data.seen ||= {};
    data.review ||= {};
    data.notes ||= {};
  }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ } }
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

export const gameKey = (scope, game) => `themes:${scope}:${game}`;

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

// Reflection notes.
export const note = (key) => load().notes[key] || '';
export function setNote(key, text) {
  const d = load();
  if (text.trim()) d.notes[key] = text; else delete d.notes[key];
  save();
}
export const noteKeys = () => Object.keys(load().notes);

// A theme's Boss beaten on any level clears it. Medium or Hard masters it.
export const bossBest = (themeId) => levels.bestLevel(gameKey(themeId, 'boss'));
export function themeStatus(themeId) {
  const b = bossBest(themeId);
  if (b === 'medium' || b === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (b) return { key: 'cleared', label: 'Cleared' };
  return { key: 'open', label: '' };
}

// Clears games and review. Reflection notes are kept unless notesToo is true.
export function resetAll({ notesToo = true } = {}) { data = { seen: {}, review: {}, notes: notesToo ? {} : load().notes }; save(); }
