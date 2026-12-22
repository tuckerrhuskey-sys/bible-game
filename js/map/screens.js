// Geography / Map screens. Routes (after #/map):
//   ''                       hub: explore, daily review, journeys, eras, whole-map games
//   explore[/<era>[/<id>]]   the full map, with an era switch, search, and place cards
//   era/<id>                 one era: its games, Boss, journeys, and places
//   place/<id>               one place: card and a small map
//   journey/<id>             one journey: its stops, and Trace the Journey
//   play/<game>/<scope>      a game on one era or 'all'; play/trace/<journeyId>
//   review                   Daily Review (practice when nothing is due)
// Every era is open in normal play. Unlocking for rewards comes with the reward system later.
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as mst from './store.js';
import { ERAS, PLACES, JOURNEYS, eraById, placeById, journeyById, journeysIn, placesIn, peopleAt, nameIn, chapterHref } from './data.js';
import { eventsAt, journeysThrough } from '../../data/map/all.js';
import { MapView, VIEWS, boundsOf, pin, route, stop, blob } from './view.js';
import { ERA_GAMES, bossGame, reviewGame, traceGame, gameById } from './games.js';

const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const enc = encodeURIComponent;
const KIND = { city: 'Town or city', mount: 'Mountain', water: 'Water', region: 'Region', site: 'Site' };

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key places, labeled dots to tap', medium: 'Every place, tap the map itself', hard: 'Tight targets, no labels, typed names' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}
function gameTile(href, g, key, name, desc) {
  const best = levels.bestLevel(key);
  return h('a', { class: `tile ${best ? 'done' : ''}`, href },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, desc || g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? check() : '›'));
}
function modernToggle(onChange) {
  const box = h('input', { type: 'checkbox', class: 'mp-switch' });
  box.checked = mst.modernOn();
  box.addEventListener('change', () => { mst.setModern(box.checked); onChange?.(box.checked); });
  return h('label', { class: 'mp-toggle' }, box, h('span', {}, h('b', {}, 'Modern names'), h('small', {}, 'Show today\'s countries and borders')));
}
const statusBadge = (eraId) => { const s = mst.eraStatus(eraId); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'This isn\'t a Bible.'), ' Every place lists where to read about it. Read it in your own Bible; the map helps it stick.');
const journeyTile = (j) => {
  const best = levels.bestLevel(mst.journeyKey(j.id));
  return h('a', { class: `tile ${best ? 'done' : ''}`, href: `#/map/journey/${j.id}` }, h('span', { class: 'icon' }, eraById(j.era).icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, j.name), h('div', { class: 'sub' }, `${j.stops.length} stops · ${eraById(j.era).name}`),
      best ? h('div', { class: 'lvl-done' }, `✓ Traced on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? check() : '›'));
};

// ---------- a place's card ----------
function placeCard(p, eraId, { full = false } = {}) {
  const era = eraId && eraId !== 'all' ? eraId : null;
  const names = [...new Set([nameIn(p, era), p.name, ...Object.values(p.names), ...p.aka])].filter((n, i, a) => a.indexOf(n) === i);
  const people = peopleAt(p);
  const lines = era && !full ? p.what.filter((w) => w.era === era) : p.what;
  const events = eventsAt(p);
  const trips = journeysThrough(p);
  return h('div', { class: 'card mp-card' },
    h('h3', {}, nameIn(p, era), ' ', p.k ? h('span', { class: 'badge deep' }, 'Key') : null),
    h('div', { class: 'mp-meta' }, KIND[p.kind], names.length > 1 ? ` · Also: ${names.filter((n) => n !== nameIn(p, era)).join(', ')}` : '', mst.modernOn() && p.modern ? ` · Today: ${p.modern}` : ''),
    p.u ? h('div', { class: 'mp-unsure' }, '📍 ', p.u) : null,
    h('ul', { class: 'mp-what' }, lines.map((w) => h('li', {}, w.t, ' ', refLink(w.r), !era || full ? [' ', h('span', { class: 'badge' }, eraById(w.era).name)] : null))),
    era && !full && lines.length < p.what.length ? h('a', { class: 'mp-more', href: `#/map/place/${p.id}` }, `All ${p.what.length} events here, every era ›`) : null,
    people.length ? h('div', { class: 'mp-people' }, '👤 ', people.slice(0, full ? 99 : 10).flatMap((q, i) => [i ? ', ' : '', h('a', { href: `#/people/p/${enc(q.id)}` }, q.name)]), !full && people.length > 10 ? ` +${people.length - 10} more` : '') : null,
    trips.length ? h('div', { class: 'mp-people' }, '🧭 ', trips.flatMap((j, i) => [i ? ', ' : '', h('a', { href: `#/map/journey/${j.id}` }, j.name)])) : null,
    full && events.length ? h('details', { class: 'more' }, h('summary', {}, `In Story Mode · ${plural(events.length, 'event')}`),
      h('ul', { class: 'tight' }, events.map((e) => h('li', {}, e.t, ' ', refLink(e.r))))) : null,
    !full ? h('a', { class: 'mp-more', href: `#/map/place/${p.id}` }, 'Open place page ›') : null);
}

// Marks for a set of places: regions as labels, key places bigger and labeled first.
const marksFor = (list, eraId) => list.map((p) => ({
  id: p.id, xy: p.xy, label: nameIn(p, eraId === 'all' ? null : eraId), region: p.kind === 'region',
  cls: p.kind === 'water' ? 'water' : p.kind === 'mount' ? 'mount' : '', big: p.k, pri: p.kind === 'region' ? 1 : p.k ? 3 : 2,
}));

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Geography & Maps', '#/');
  const learned = PLACES.filter((p) => mst.learned(p.id)).length;
  const mastered = ERAS.filter((e) => mst.eraStatus(e.id).key === 'mastered').length;
  const traced = JOURNEYS.filter((j) => levels.bestLevel(mst.journeyKey(j.id))).length;
  const due = mst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Where it happened'), h('p', {}, `${PLACES.length} places · ${JOURNEYS.length} journeys · Eden to Rome`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${learned}`), h('span', {}, 'places learned')),
      h('div', {}, h('b', {}, `${traced}/${JOURNEYS.length}`), h('span', {}, 'journeys traced')),
      h('div', {}, h('b', {}, `${mastered}/${ERAS.length}`), h('span', {}, 'eras mastered'))),
    h('a', { class: 'tile big', href: '#/map/explore' }, h('span', { class: 'icon' }, '🗺️'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Explore the Map'), h('div', { class: 'sub' }, 'Every place, era by era. Tap one to see what happened there')), h('span', { class: 'end' }, '›')),
    h('a', { class: 'tile big daily', href: '#/map/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'place')} to review today` : mst.inReview().length ? 'Nothing due today. Nice work!' : 'Places you miss in any game show up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    modernToggle(),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Eras'),
    h('div', { class: 'list' }, ERAS.map((e) => {
      const s = mst.eraStatus(e.id).key;
      return h('a', { class: `tile ${s !== 'open' ? 'done' : ''}`, href: `#/map/era/${e.id}` }, h('span', { class: 'icon' }, e.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, `${e.name} `, statusBadge(e.id)), h('div', { class: 'sub' }, `${plural(placesIn(e.id, 'medium').length, 'place')} · ${plural(journeysIn(e.id).length, 'journey')}`)),
        h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
    })),
    h('div', { class: 'section-title' }, 'Journeys'),
    h('div', { class: 'list' }, JOURNEYS.map(journeyTile)),
    h('div', { class: 'section-title' }, 'The whole map'),
    h('div', { class: 'list' },
      ERA_GAMES.map((g) => gameTile(`#/map/play/${g.id}/all`, g, mst.gameKey('all', g.id), null, `${g.desc}, every era mixed`)),
      gameTile('#/map/play/boss/all', bossGame, mst.gameKey('all', 'boss'), 'Whole Map Boss', 'Every era, every kind of question')),
    readNote(),
  );
}

// ---------- explore ----------
function explore(app, setHeader, eraArg, placeArg) {
  setHeader('Explore the Map', '#/map');
  let eraId = eraById(eraArg) ? eraArg : 'all';
  const info = h('div');
  const map = new MapView({ modern: mst.modernOn(), tall: true });
  const chips = h('div', { class: 'mp-chips' });
  const search = h('input', { class: 'answer mp-search', type: 'search', placeholder: 'Find a place…', autocomplete: 'off' });
  const results = h('div', { class: 'mp-results' });
  const select = (p, fly = false) => {
    if (!p) { info.replaceChildren(h('div', { class: 'levels-hint' }, 'Tap a dot or a name to see what happened there.')); map.overlay([]); return; }
    map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, pin(p.xy, null, 'good')]);
    info.replaceChildren(placeCard(p, eraId));
    if (fly) map.fit(p.kind === 'region' && p.r ? boundsOf([p.xy], { minKm: p.r * 4 }) : boundsOf([p.xy], { minKm: 90 }), { home: false });
    history.replaceState(null, '', `#/map/explore/${eraId}/${p.id}`);
  };
  const list = () => placesIn(eraId, 'medium');
  const draw = () => {
    chips.replaceChildren(...[{ id: 'all', name: 'All eras', icon: '🌍' }, ...ERAS].map((e) => h('button', { class: `mp-chip ${e.id === eraId ? 'on' : ''}`, onclick: () => { eraId = e.id; draw(); select(null); history.replaceState(null, '', `#/map/explore/${eraId}`); } }, `${e.icon} ${e.name}`)));
    const ps = list();
    map.setMarks(marksFor(ps, eraId));
    map.fit(eraId === 'all' ? VIEWS.core : boundsOf(ps.filter((p) => p.kind !== 'region' || p.r < 100).map((p) => p.xy), { minKm: 200, pad: 0.08 }));
  };
  map.onTap = ({ xy, mark }) => {
    if (mark) return select(placeById(mark.id));
    // a tap inside a region's circle selects the region
    const reg = list().filter((p) => p.kind === 'region' && p.r && Math.hypot(p.xy[0] - xy[0], p.xy[1] - xy[1]) < p.r).sort((a, b) => a.r - b.r)[0];
    select(reg || null);
  };
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    results.replaceChildren();
    if (q.length < 2) return;
    const hits = PLACES.filter((p) => [p.name, ...p.aka, ...Object.values(p.names)].some((n) => n.toLowerCase().includes(q))).slice(0, 8);
    add(results, hits.length ? hits.map((p) => h('button', { class: 'mp-hit', onclick: () => {
      search.value = ''; results.replaceChildren();
      if (eraId !== 'all' && !p.eras.includes(eraId)) { eraId = 'all'; draw(); }
      select(p, true);
    } }, nameIn(p, null), h('small', {}, ` ${KIND[p.kind]}${p.eras.length ? ` · ${eraById(p.eras[0]).name}` : ''}`))) : h('div', { class: 'levels-hint' }, 'No place by that name.'));
  });
  add(app, chips, h('div', { class: 'mp-searchrow' }, search, results), map.el, modernToggle((on) => { map.setModern(on); const sel = placeById(location.hash.split('/')[4]); if (sel) select(sel); }), info);
  draw();
  select(placeById(placeArg), !!placeArg);
  return () => map.destroy();
}

// ---------- one era ----------
function eraPage(app, setHeader, id, rerender) {
  const era = eraById(id);
  if (!era) return false;
  setHeader(era.name, '#/map');
  const ps = placesIn(era.id, 'medium');
  const js = journeysIn(era.id);
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${era.icon} ${era.name} `, statusBadge(era.id)), h('p', {}, `${era.span} · ${plural(ps.length, 'place')}`)),
    h('a', { class: 'tile', href: `#/map/explore/${era.id}` }, h('span', { class: 'icon' }, '🗺️'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'See this era on the map'), h('div', { class: 'sub' }, 'Places use the names they had at the time')), h('span', { class: 'end' }, '›')),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      ERA_GAMES.map((g) => gameTile(`#/map/play/${g.id}/${era.id}`, g, mst.gameKey(era.id, g.id))),
      gameTile(`#/map/play/boss/${era.id}`, bossGame, mst.gameKey(era.id, 'boss'), `${era.name} Map Boss`, mst.eraStatus(era.id).key === 'mastered' ? 'Mastered!' : 'Beat it on Medium or Hard to master this era')),
    js.length ? [h('div', { class: 'section-title' }, 'Journeys'), h('div', { class: 'list' }, js.map(journeyTile))] : null,
    h('details', { class: 'more' }, h('summary', {}, `Places in this era · ${ps.length}`),
      h('div', { class: 'list', style: { marginTop: '8px' } }, ps.map((p) => h('a', { class: `tile ${mst.learned(p.id) ? 'done' : ''}`, href: `#/map/place/${p.id}` },
        h('div', { class: 'body' }, h('div', { class: 'name' }, nameIn(p, era.id), ' ', p.k ? h('span', { class: 'badge deep' }, 'Key') : null),
          h('div', { class: 'sub' }, p.what.find((w) => w.era === era.id)?.t || '')),
        h('span', { class: 'end' }, mst.learned(p.id) ? check() : '›'))))),
    readNote(),
  );
  return true;
}

// ---------- one place ----------
function placePage(app, setHeader, id) {
  const p = placeById(id);
  if (!p) return false;
  setHeader(p.name, '#/map');
  const map = new MapView({ modern: mst.modernOn() });
  add(app, map.el, placeCard(p, null, { full: true }),
    h('a', { class: 'btn secondary', href: `#/map/explore/${p.eras[0] || 'all'}/${p.id}` }, 'See it on the big map'));
  map.setMarks(marksFor(PLACES.filter((q) => q !== p && q.kind !== 'region' && q.k), 'all'));
  map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, pin(p.xy, p.name, 'good')]);
  map.fit(p.kind === 'region' && p.r ? boundsOf([p.xy], { minKm: p.r * 4 }) : boundsOf([p.xy], { minKm: 160 }));
  return () => map.destroy();
}

// ---------- one journey ----------
function journeyPage(app, setHeader, id, rerender) {
  const j = journeyById(id);
  if (!j) return false;
  setHeader(j.name, '#/map');
  const era = eraById(j.era);
  const map = new MapView({ modern: mst.modernOn() });
  add(app,
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, j.intro), h('div', { class: 'mp-meta' }, `${era.icon} ${era.name} · ${j.stops.length} stops`)),
    map.el,
    levelPicker(rerender),
    h('a', { class: 'btn', href: `#/map/play/trace/${j.id}` }, '🧭 Trace the Journey'),
    h('details', { class: 'more' }, h('summary', {}, 'The stops (peek if you need to)'),
      h('div', { class: 'card' }, h('ol', { class: 'st-list' }, j.stops.map((s) => h('li', { class: 'st-ev' },
        h('div', {}, h('a', { href: `#/map/place/${s.id}` }, nameIn(s.place, j.era)), ': ', s.t), h('div', { class: 'st-meta' }, refLink(s.r))))))),
    readNote());
  // Before you trace it, the map shows only where it starts and ends.
  const first = j.stops[0].place, last = j.stops[j.stops.length - 1].place;
  map.fit(boundsOf(j.stops.map((s) => s.place.xy), { minKm: 100, pad: 0.22 }));
  map.overlay([pin(first.xy, `Start: ${nameIn(first, j.era)}`, 'good'), last !== first ? pin(last.xy, `End: ${nameIn(last, j.era)}`, 'bad') : null]);
  return () => map.destroy();
}

// ---------- playing ----------
function resultView(stage, res, { onAgain, extra = [] }) {
  const pct = res.total ? Math.round((res.score / res.total) * 100) : 0;
  add(stage, h('div', { class: 'result' },
    h('div', { class: 'score' }, res.total ? `${res.score}/${res.total}` : res.passed ? '✓' : '…'),
    h('div', { class: 'msg' }, res.passed ? `Beaten on ${levels.LEVEL_NAMES[levels.getLevel()]}!` : `${res.total ? `${pct}%. ` : ''}Not quite. Try again!`),
    res.note ? h('div', { class: 'msg' }, res.note) : null),
  res.review?.length ? h('details', { class: 'more' }, h('summary', {}, 'Review your answers'), h('div', { class: 'card' }, res.review)) : null,
  h('button', { class: 'btn', onclick: onAgain }, '↻ Play again'), extra);
}
function playStage(app, setHeader, { title, back, game, ctx, key, extra }) {
  const level = levels.getLevel();
  setHeader(title, back);
  add(app, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${levels.LEVEL_NAMES[level]} level`));
  const stage = h('div');
  add(app, stage);
  const start = () => {
    stage._cleanup?.();
    stage.replaceChildren();
    game.run(stage, { ...ctx(), level, modern: mst.modernOn() }, (res) => {
      if (key) levels.record(key, res);
      stage.replaceChildren();
      resultView(stage, res, { onAgain: start, extra: extra?.(res) || [] });
      window.scrollTo(0, 0);
    });
  };
  start();
  return () => stage._cleanup?.();
}

function play(app, setHeader, gameId, scope) {
  const g = gameById(gameId);
  if (!g || g === reviewGame) return false;
  if (g === traceGame) {
    const j = journeyById(scope);
    if (!j) return false;
    return playStage(app, setHeader, {
      title: j.name, back: `#/map/journey/${j.id}`, game: g, key: mst.journeyKey(j.id), ctx: () => ({ journey: j }),
      extra: () => [h('a', { class: 'btn secondary', href: `#/map/journey/${j.id}` }, 'Back to the journey')],
    });
  }
  const era = scope === 'all' ? null : eraById(scope);
  if (scope !== 'all' && !era) return false;
  const back = era ? `#/map/era/${era.id}` : '#/map';
  const title = g === bossGame ? (era ? `${era.name} Map Boss` : 'Whole Map Boss') : `${g.name}${era ? ` · ${era.name}` : ''}`;
  return playStage(app, setHeader, {
    title, back, game: g, key: mst.gameKey(scope, g.id), ctx: () => ({ scope }),
    extra: () => [h('a', { class: 'btn secondary', href: back }, era ? `Back to ${era.name}` : 'Back to the map')],
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = mst.dueIds().map(placeById).filter(Boolean);
  if (practice || !due.length) {
    const studied = mst.seenIds().map(placeById).filter(Boolean);
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/map', game: reviewGame, key: null, ctx: () => ({ places: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/map');
    add(app, h('div', { class: 'card' }, h('h3', {}, mst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, mst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Any place you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/map/review/practice' }, `Practice ${Math.min(10, studied.length)} places you've studied`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/map', game: reviewGame, key: null, ctx: () => ({ places: due.slice(0, 15), reviewing: true }) });
}

// ---------- router ----------
export async function mapRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); mapRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'explore') res = explore(app, setHeader, b, c);
  else if (a === 'era') res = eraPage(app, setHeader, b, rerender);
  else if (a === 'place') res = placePage(app, setHeader, b);
  else if (a === 'journey') res = journeyPage(app, setHeader, b, rerender);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/map');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/map' }, 'Back to the map')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetMap = () => mst.resetAll();
