// Geography / Map question builders. No DOM in here (scripts/check_map.mjs imports it too).
import { shuffle, sample, pick } from '../util.js';
import { PLACES, ERAS, eraById, placeById, placesIn, peopleAt, nameIn, allNames, JOURNEYS, journeysIn, journeyById, chapterHref, refChapter } from '../../data/map/all.js';
import { PROFILES } from '../../data/people/all.js';
import { VIEWS, viewFor } from './view.js';
import { dist } from './proj.js';

export { PLACES, ERAS, eraById, placeById, placesIn, peopleAt, nameIn, allNames, JOURNEYS, journeysIn, journeyById, chapterHref, refChapter };

const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const eraOk = (scope) => (w) => scope === 'all' || w.era === scope;

// The places a game draws from. Easy keeps to key places, unless an era has too few.
export function pool(scope, level, filter = () => true) {
  const all = placesIn(scope, 'medium').filter(filter);
  if (level !== 'easy') return all;
  const key = all.filter((p) => p.k);
  return key.length >= 8 ? key : all;
}
const nearest = (p, list, n) => list.filter((q) => q !== p).sort((a, b) => dist(a.xy, p.xy) - dist(b.xy, p.xy)).slice(0, n);
// Wrong choices: random on Easy, a mix on Medium, the closest on Hard.
function wrongPlaces(p, list, level, n) {
  const others = list.filter((q) => q.id !== p.id && q.name !== p.name);
  if (level === 'easy') return sample(others, n);
  if (level === 'hard') return nearest(p, others, n);
  return sample(nearest(p, others, n * 2), n);
}

// ---------- Pin the Place ----------
// How close counts, in km: a share of the width of the view the question opens on.
export function pinReach(view, level) {
  const b = VIEWS[view];
  return Math.max(4, (b[2] - b[0]) * lv(level, 0.07, 0.045, 0.03));
}
export function pinQuestions(scope, level, count) {
  const list = pool(scope, level, (p) => !p.nopin);
  return sample(list, Math.min(count, list.length)).map((p) => {
    const view = viewFor(p.xy);
    return { kind: 'pin', place: p, view, reach: pinReach(view, level) + (p.r || 0), scope, dots: level === 'easy' ? list.filter((q) => q !== p) : null };
  });
}

// ---------- Name It ----------
export function nameQuestions(scope, level, count) {
  const list = pool(scope, level);
  const all = placesIn(scope, 'medium');
  return sample(list, Math.min(count, list.length)).map((p) => {
    const kinds = all.filter((q) => (p.kind === 'region' || p.kind === 'water') === (q.kind === 'region' || q.kind === 'water'));
    const wrong = wrongPlaces(p, kinds.length > 6 ? kinds : all, level, lv(level, 2, 3, 3));
    return { kind: 'name', place: p, scope, typed: level === 'hard', options: shuffle([p, ...wrong]) };
  });
}

// ---------- What Happened Here? ----------
export function whatQuestions(scope, level, count) {
  const list = pool(scope, level, (p) => p.what.some(eraOk(scope)));
  const lines = PLACES.flatMap((p) => p.what.filter(eraOk(scope)).map((w) => ({ ...w, place: p })));
  return sample(list, Math.min(count, list.length)).map((p) => {
    const mine = p.what.filter(eraOk(scope));
    const right = { ...pick(mine), place: p };
    // Wrong answers come from other places, nearby ones on harder levels.
    const near = new Set(nearest(p, PLACES, lv(level, 200, 25, 12)).map((q) => q.id));
    let cands = lines.filter((l) => l.place.id !== p.id && near.has(l.place.id) && !p.what.some((w) => w.t === l.t));
    if (cands.length < 3) cands = lines.filter((l) => l.place.id !== p.id);
    const seen = new Set([right.t]);
    cands = shuffle(cands).filter((l) => !seen.has(l.t) && seen.add(l.t));
    const wrong = cands.slice(0, lv(level, 2, 3, 3));
    return { kind: 'what', place: p, scope, answer: right, options: shuffle([right, ...wrong]) };
  });
}

// ---------- Who Was Here? ----------
// Place -> person, or (Medium and Hard, half the time) person -> place.
export function whoQuestions(scope, level, count) {
  const list = pool(scope, level, (p) => peopleAt(p).length > 0);
  const eraPeople = scope === 'all' ? PROFILES : PROFILES.filter((q) => q.era === scope);
  return sample(list, Math.min(count, list.length)).map((p) => {
    const here = peopleAt(p);
    const inEra = here.filter((q) => scope === 'all' || q.era === scope);
    const who = pick(inEra.length ? inEra : here);
    const reverse = level !== 'easy' && Math.random() < 0.5;
    if (reverse) {
      const linked = new Set(PLACES.filter((q) => peopleAt(q).includes(who)).map((q) => q.id));
      const others = placesIn(scope, 'medium').filter((q) => !linked.has(q.id));
      const wrong = wrongPlaces(p, others, level, 3);
      return { kind: 'where', place: p, person: who, scope, options: shuffle([p, ...wrong]) };
    }
    const hereIds = new Set(here.map((q) => q.id));
    const others = (eraPeople.length > 6 ? eraPeople : PROFILES).filter((q) => !hereIds.has(q.id));
    const wrong = sample(others, lv(level, 2, 3, 3));
    return { kind: 'who', place: p, person: who, scope, options: shuffle([who, ...wrong]) };
  });
}

// ---------- Boss and review ----------
export function bossQuestions(scope, level) {
  return shuffle([
    ...pinQuestions(scope, level, lv(level, 4, 5, 6)),
    ...nameQuestions(scope, level, lv(level, 3, 3, 4)),
    ...whatQuestions(scope, level, lv(level, 3, 4, 4)),
    ...whoQuestions(scope, level, lv(level, 2, 3, 3)),
  ]);
}
// One question for a place you missed: pin it, name it, or say what happened there.
export function reviewQuestion(p) {
  const scope = p.eras[0] && placesIn(p.eras[0], 'medium').length >= 8 ? p.eras[0] : 'all';
  const kinds = ['name', 'what'];
  if (!p.nopin) kinds.push('pin', 'pin');
  const kind = pick(kinds);
  const make = { pin: pinQuestions, name: nameQuestions, what: whatQuestions }[kind];
  // Build from a pool that's just this place, then fill in its choices from its era.
  const qs = make(scope, 'medium', 400);
  return qs.find((q) => q.place.id === p.id) || nameQuestions('all', 'medium', 400).find((q) => q.place.id === p.id);
}

// ---------- Trace the Journey ----------
// Decoy places near the route, so you have to know which one comes next.
export function journeyDecoys(j, level) {
  const ids = new Set(j.stops.map((s) => s.id));
  const n = lv(level, 2, 4, 5);
  const near = PLACES.filter((p) => !ids.has(p.id) && !p.nopin && p.kind !== 'region')
    .map((p) => ({ p, d: Math.min(...j.stops.map((s) => dist(s.place.xy, p.xy))) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n * 3)
    .map((x) => x.p);
  return sample(near, n);
}
