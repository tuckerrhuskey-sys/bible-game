// Geography / Map: every place and journey, with their eras worked out and links to the people
// (Bible Characters) and events (Story Mode) that go with them. No DOM in here
// (scripts/check_map.mjs imports it too).
import { BOOKS } from '../books.js';
import { ERAS as PEOPLE_ERAS, PROFILES, eraOf } from '../people/all.js';
import { EVENTS } from '../story/all.js';
import { project } from '../../js/map/proj.js';
import land from './land.js';
import world from './world.js';
import journeys from './journeys.js';

export const ERAS = PEOPLE_ERAS.map((e, index) => ({ id: e.id, name: e.name, icon: e.icon, span: e.span, index }));
export const eraById = (id) => ERAS.find((e) => e.id === id) || null;

// ---------- references ----------
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// 'Genesis 37:3' or '1 Samuel 17' -> ['genesis', 37] (the first passage named)
export function refChapter(r) {
  for (const [name, id] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) {
      const ch = parseInt(r.slice(name.length + 1), 10);
      return ch ? [id, ch] : null;
    }
  }
  return null;
}
export const chapterHref = (r) => { const c = refChapter(r); return c ? `#/book/${c[0]}/${c[1]}` : null; };
const eraOfRef = (r) => { const c = refChapter(r); return c ? eraOf(c[0], c[1]) : null; };

// ---------- places ----------
const norm = (s) => s.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim();
const ORDER = new Map(ERAS.map((e) => [e.id, e.index]));

export const PLACES = [...land, ...world].map((p) => {
  const what = p.what.map(([t, r, era]) => ({ t, r, era: era || eraOfRef(r) }));
  const eras = [...new Set(what.map((w) => w.era))].sort((a, b) => ORDER.get(a) - ORDER.get(b));
  return { ...p, what, eras, xy: project(p.lat, p.lon) };
});
const byId = new Map(PLACES.map((p) => [p.id, p]));
export const placeById = (id) => byId.get(id) || null;

// The name a place went by in an era (Jerusalem is 'Jebus' in the judges' time), or its usual name.
export const nameIn = (p, eraId) => (eraId && p.names[eraId]) || p.name;
// Every name it can be typed as.
export const allNames = (p) => [...new Set([p.name, p.name.replace(/\s*\(.*\)$/, ''), ...p.aka, ...Object.values(p.names).map((n) => n.replace(/\s*\(.*\)$/, ''))])];

// People: everyone named in p.p, plus anyone whose profile lists one of the place's names.
const keys = new Map(PLACES.map((p) => [p.id, new Set([...allNames(p), ...p.m].map(norm))]));
export const peopleAt = (p) => {
  const k = keys.get(p.id);
  const ids = new Set(p.p);
  for (const q of PROFILES) if (q.places.some((x) => k.has(norm(x)))) ids.add(q.id);
  return [...ids].map((id) => PROFILES.find((q) => q.id === id)).filter(Boolean);
};

// Story events that name the place (by any of its names), in story order.
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Names that are also people or whole nations, so they'd match far too much.
const AMBIGUOUS = new Set(['Israel', 'Judah', 'Aram', 'Syria', 'Dan', 'Ephraim', 'Wilderness', 'Greece', 'the promised land', 'On', 'No']);
const eventRx = new Map(PLACES.map((p) => {
  const names = allNames(p).filter((n) => !AMBIGUOUS.has(n));
  return [p.id, names.length ? new RegExp(`\\b(${names.map(escape).join('|')})\\b`) : null];
}));
export const eventsAt = (p) => { const rx = eventRx.get(p.id); return rx ? EVENTS.filter((e) => rx.test(e.t)) : []; };

// Places in one era ('all' for every era). Easy keeps only the key places.
export function placesIn(eraId, level) {
  const list = eraId === 'all' ? PLACES : PLACES.filter((p) => p.eras.includes(eraId));
  return level === 'easy' ? list.filter((p) => p.k) : list;
}

// ---------- journeys ----------
export const JOURNEYS = journeys.map((j) => ({
  ...j,
  stops: j.stops.map(([id, t, r]) => ({ place: byId.get(id), id, t, r })),
}));
export const journeyById = (id) => JOURNEYS.find((j) => j.id === id) || null;
export const journeysIn = (eraId) => (eraId === 'all' ? JOURNEYS : JOURNEYS.filter((j) => j.era === eraId));
export const journeysThrough = (p) => JOURNEYS.filter((j) => j.stops.some((s) => s.id === p.id));
