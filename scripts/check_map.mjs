// Checks the Geography / Map data: references point at real chapters, people ids exist, every
// journey stop is a real place, places sit on the map, and the question builders work on every
// level and era. Run:  node scripts/check_map.mjs
import { PLACES, JOURNEYS, ERAS, refChapter, placesIn, peopleAt } from '../data/map/all.js';
import { bookById } from '../data/books.js';
import { profile } from '../data/people/all.js';
import { BOX } from '../js/map/proj.js';
import { pinQuestions, nameQuestions, whatQuestions, whoQuestions, bossQuestions, reviewQuestion, journeyDecoys } from '../js/map/data.js';

let bad = 0;
const fail = (msg) => { bad++; console.log('✗', msg); };
const checkRef = (r, where) => {
  const c = refChapter(r);
  if (!c) return fail(`${where}: can't read reference "${r}"`);
  if (c[1] > bookById(c[0]).chapters) fail(`${where}: ${r} is past the end of ${bookById(c[0]).name}`);
};
const ids = new Set();
for (const p of PLACES) {
  if (ids.has(p.id)) fail(`${p.id}: id repeats`);
  ids.add(p.id);
  if (!(p.lat > BOX.south && p.lat < BOX.north && p.lon > BOX.west && p.lon < BOX.east)) fail(`${p.id}: off the map`);
  if (!p.what.length) fail(`${p.id}: nothing happened here`);
  for (const w of p.what) {
    checkRef(w.r, p.id);
    if (!w.era) fail(`${p.id}: no era for "${w.t}"`);
    if (w.t.length > 80) fail(`${p.id}: "${w.t}" is ${w.t.length} characters (keep it under 80)`);
  }
  for (const id of p.p) if (!profile(id)) fail(`${p.id}: no person "${id}"`);
  if ((p.kind === 'region' || p.kind === 'water') && !p.r && !p.nopin && p.kind === 'region') fail(`${p.id}: region needs r`);
  for (const e of Object.keys(p.names)) if (!ERAS.some((x) => x.id === e)) fail(`${p.id}: unknown era "${e}" in names`);
}
for (const j of JOURNEYS) {
  if (!ERAS.some((e) => e.id === j.era)) fail(`${j.id}: unknown era`);
  if (j.stops.length < 3) fail(`${j.id}: too few stops`);
  j.stops.forEach((s, i) => {
    if (!s.place) fail(`${j.id}: no place "${s.id}"`);
    checkRef(s.r, `${j.id} stop ${i + 1}`);
    if (i && s.id === j.stops[i - 1].id) fail(`${j.id}: stop ${i + 1} repeats the one before`);
  });
}
for (const level of ['easy', 'medium', 'hard']) {
  for (const scope of [...ERAS.map((e) => e.id), 'all']) {
    const n = placesIn(scope, 'medium').length;
    if (n < 8) fail(`${scope}: only ${n} places`);
    const pin = pinQuestions(scope, level, 8);
    if (pin.length < 6) fail(`${scope} ${level}: only ${pin.length} Pin the Place questions`);
    for (const q of nameQuestions(scope, level, 10)) if (!q.typed && q.options.length < 3) fail(`${scope} ${level}: Name It has ${q.options.length} options`);
    for (const q of whatQuestions(scope, level, 10)) if (q.options.length < 3 || new Set(q.options.map((o) => o.t)).size < q.options.length) fail(`${scope} ${level}: What Happened options for ${q.place.id}`);
    const who = whoQuestions(scope, level, 10);
    if (who.length < 5) fail(`${scope} ${level}: only ${who.length} Who Was Here questions`);
    for (const q of who) if (q.options.length < 3) fail(`${scope} ${level}: Who options for ${q.place.id}`);
    if (bossQuestions(scope, level).length < 10) fail(`${scope} ${level}: Boss is short`);
  }
  for (const j of JOURNEYS) if (journeyDecoys(j, level).length < 2) fail(`${j.id} ${level}: too few decoys`);
}
for (const p of PLACES) if (!reviewQuestion(p)) fail(`${p.id}: no review question`);
const linked = PLACES.filter((p) => peopleAt(p).length).length;
console.log(`${PLACES.length} places (${PLACES.filter((p) => p.k).length} key, ${linked} with people), ${JOURNEYS.length} journeys. ${bad ? `${bad} problem(s).` : 'All good.'}`);
process.exit(bad ? 1 : 0);
