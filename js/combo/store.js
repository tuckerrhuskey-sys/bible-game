// Combo progress, saved on this device.
// Game results use the shared store (js/store.js) with keys like "combo:all:quiz".
// This file keeps which books are in the mix, and the review queue for questions you missed.
//   scope:  { kind: 'all' | 'mine' | 'pick', books: [bookId] }
//   review: { questionId: { box, due, misses } }   (question ids are made in data.js)
import * as levels from '../store.js';
import { BOOKS, bookById } from '../../data/books.js';

const KEY = 'bibleGame.combo.v1';
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

let data;
function load() {
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
    data.review ||= {};
    data.scope ||= { kind: 'all', books: [] };
  }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ } }
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const daysAhead = (n) => { const d = new Date(startOfDay()); d.setDate(d.getDate() + n); return d.getTime(); };

export const gameKey = (scope, game) => `combo:${scope}:${game}`;

// ---------- what's in the mix ----------
export const getScope = () => load().scope;
export function setScope(kind, books = load().scope.books) { load().scope = { kind, books }; save(); }

// Every chapter with at least one game beaten, as { bookId: [chapter numbers] }.
export function studied() {
  const out = {};
  for (const [key, rec] of Object.entries(JSON.parse(levels.exportProgress()))) {
    const m = rec?.done && /^([a-z0-9]+):(\d+):/.exec(key);
    if (!m || !bookById(m[1])) continue;
    (out[m[1]] ||= new Set()).add(Number(m[2]));
  }
  return Object.fromEntries(Object.entries(out).map(([id, set]) => [id, [...set].sort((a, b) => a - b)]));
}
// The chapters a scope allows, in the same shape.
export function chaptersIn(scope) {
  if (scope.kind === 'mine') return studied();
  const books = scope.kind === 'pick' ? BOOKS.filter((b) => scope.books.includes(b.id)) : BOOKS;
  return Object.fromEntries(books.map((b) => [b.id, Array.from({ length: b.chapters }, (_, i) => i + 1)]));
}

// ---------- review ----------
// A wrong answer puts the question in review for tomorrow. A right answer in review moves it along.
export function answered(id, ok, { reviewing = false } = {}) {
  if (!id) return;
  const { review } = load();
  const r = review[id];
  if (!ok) review[id] = { box: 1, due: daysAhead(1), misses: (r?.misses || 0) + 1 };
  else if (r && reviewing) {
    r.box = Math.min(INTERVALS.length - 1, r.box + 1);
    r.due = daysAhead(INTERVALS[r.box]);
  }
  save();
}
export const forget = (id) => { delete load().review[id]; save(); };
export const dueIds = () => Object.entries(load().review).filter(([, r]) => r.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
export const inReview = () => Object.keys(load().review);

export function resetAll() { data = { review: {}, scope: { kind: 'all', books: [] } }; save(); }
