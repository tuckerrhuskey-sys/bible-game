// Bible Characters progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "people:abraham:boss".
// This file keeps who you've seen and the review queue for people you missed.
//   seen:   { id: number of right answers }
//   review: { id: { box, due, misses } }   box 1+ = in review; due = day it comes back
import * as levels from '../store.js';

const KEY = 'bibleGame.people.v1';
const DAY = 86400000;
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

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

// ---------- keys into the shared progress store ----------
export const personKey = (id, game) => `people:${id}:${game}`;
export const poolKey = (game, era) => `people:pool:${game}:${era}`;
export const treeKey = (id) => `people:tree:${id}`;

// ---------- right / wrong answers about a person ----------
// A wrong answer puts the person in the review queue for tomorrow. A right answer in review moves them along.
export function answered(id, ok, { reviewing = false } = {}) {
  const d = load();
  if (ok) d.seen[id] = (d.seen[id] || 0) + 1;
  const r = d.review[id];
  if (!ok) {
    d.review[id] = { box: 1, due: startOfDay() + DAY, misses: (r?.misses || 0) + 1 };
  } else if (r && reviewing) {
    r.box = Math.min(INTERVALS.length - 1, r.box + 1);
    r.due = startOfDay() + INTERVALS[r.box] * DAY;
  }
  save();
}
export const seen = (id) => load().seen[id] || 0;
export const dueIds = () => Object.entries(load().review).filter(([, r]) => r.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
export const inReview = () => Object.keys(load().review);
export const reviewOf = (id) => load().review[id] || null;
export const seenIds = () => Object.keys(load().seen);

// ---------- status of one person ----------
// new → studied (any right answer or game) → learned (beat their Boss) → mastered (Boss on Medium/Hard)
export function status(id) {
  const boss = levels.bestLevel(personKey(id, 'boss'));
  if (boss === 'medium' || boss === 'hard') return { key: 'mastered', label: 'Mastered' };
  if (boss) return { key: 'learned', label: 'Learned' };
  if (seen(id) || levels.bestLevel(personKey(id, 'order'))) return { key: 'studied', label: 'Studied' };
  return { key: 'new', label: 'New' };
}

export function resetAll() { data = { seen: {}, review: {} }; save(); }
