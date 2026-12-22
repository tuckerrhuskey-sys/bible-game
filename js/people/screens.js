// Bible Characters screens. Routes (after #/people):
//   ''                  hub
//   era/<id>            people in an era
//   all                 everyone A–Z, with search
//   p/<id>              one person's profile
//   p/<id>/<game>       Life in Order or Character Boss for that person
//   play/<game>         pick an era, then
//   play/<game>/<era>   Who Am I?, Name That Person, Match Up, or Life in Order on an era
//   trees, tree/<id>    family trees
//   review              Daily Review
import { h, add, plural, pick, sample } from '../util.js';
import * as levels from '../store.js';
import { bookById } from '../../data/books.js';
import * as pst from './store.js';
import { loadIndex, ERAS, PROFILES, person, isMajor, familyOf, nameOf, profile, appearances, appRef, booksOf, poolOf, eraLabel, eraById, minorsIn, everyone, plainName } from './data.js';
import { GAMES, gameById, POOL_GAMES, order as orderGame, boss as bossGame, tree as treeGame, review as reviewGame } from './games.js';
import { TREES, treeById, treesWith } from '../../data/people/trees.js';

const enc = encodeURIComponent;
const tile = (href, icon, name, sub, end, cls = '') => h('a', { class: `tile ${cls}`, href },
  icon ? h('span', { class: 'icon' }, icon) : null, h('div', { class: 'body' }, h('div', { class: 'name' }, name), sub ? h('div', { class: 'sub' }, sub) : null), h('span', { class: 'end' }, end ?? '›'));
const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const statusBadge = (id) => { const s = pst.status(id); return s.key === 'new' ? null : h('span', { class: `badge ppl-${s.key}` }, s.label); };
const endMark = (id) => { const s = pst.status(id).key; return s === 'mastered' ? '👑' : s === 'learned' ? h('span', { class: 'check' }, '✓') : '›'; };
const counted = (list) => ({
  learned: list.filter((p) => ['learned', 'mastered'].includes(pst.status(p.id).key)).length,
  mastered: list.filter((p) => pst.status(p.id).key === 'mastered').length,
  studied: list.filter((p) => pst.status(p.id).key !== 'new').length,
});

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Famous people, clear choices', medium: 'Same-era choices, more detail', hard: 'Everyone named, typed answers, tough choices' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Meet them in Scripture first.'), ' Each person lists where to read their story in your own Bible. This game helps you remember them, it doesn\'t replace reading.');

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Bible Characters', '#/');
  const c = counted(PROFILES);
  const due = pst.dueIds().length;
  const total = everyone().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Meet the people of the Bible'), h('p', {}, `${PROFILES.length} full profiles · ${total} people named in all`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, c.studied), h('span', {}, 'studied')),
      h('div', {}, h('b', {}, `✓ ${c.learned}`), h('span', {}, 'learned')),
      h('div', {}, h('b', {}, `👑 ${c.mastered}`), h('span', {}, 'mastered'))),
    tile('#/people/review', '📅', 'Daily Review', due ? `${plural(due, 'person')} to review today` : pst.inReview().length ? 'Nothing due today. Nice work!' : 'People you miss in any game show up here', due ? '›' : h('span', { class: 'check' }, '✓'), 'big daily'),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      POOL_GAMES.map((g) => tile(`#/people/play/${g.id}`, g.icon, g.name, g.desc)),
      tile('#/people/play/order', orderGame.icon, orderGame.name, 'Put the events of someone\'s life in order'),
      tile('#/people/trees', treeGame.icon, 'Family Trees', `${TREES.length} families, from Adam to the Herods`),
      tile('#/people/bosses', bossGame.icon, bossGame.name, 'A final test on one person. Beat it to learn them')),
    h('div', { class: 'section-title' }, 'People by era'),
    h('div', { class: 'list' }, ERAS.map((e) => {
      const cc = counted(e.people);
      return h('a', { class: `tile ${cc.learned === e.people.length ? 'done' : ''}`, href: `#/people/era/${e.id}` },
        h('span', { class: 'icon' }, e.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, e.name), h('div', { class: 'sub' }, `${e.span} · ${cc.learned}/${e.people.length} learned`), cc.studied ? bar(cc.learned / e.people.length) : null),
        h('span', { class: 'end' }, '›'));
    }),
    tile('#/people/all', '🔎', 'Everyone A–Z', `Search all ${total} people named in the game`)),
    readNote(),
  );
}

// ---------- lists ----------
const personRow = (p) => h('a', { class: `tile ${['learned', 'mastered'].includes(pst.status(p.id).key) ? 'done' : ''}`, href: `#/people/p/${enc(p.id)}` },
  h('div', { class: 'body' }, h('div', { class: 'name' }, p.name, ' ', statusBadge(p.id)), h('div', { class: 'sub' }, isMajor(p) ? `${p.role} · ${p.known}` : (p.note || `${plural(p.apps.length, 'mention')}`))),
  h('span', { class: 'end' }, endMark(p.id)));

function eraPage(app, setHeader, id) {
  const e = eraById(id);
  if (!e) return false;
  setHeader(e.name, '#/people');
  const minors = minorsIn(id);
  add(app, h('div', { class: 'note' }, e.span, '. Tap anyone to see their profile and play.'),
    h('div', { class: 'row' },
      h('a', { class: 'btn secondary', href: `#/people/play/whoami/${id}` }, '🕵️ Who Am I?'),
      h('a', { class: 'btn secondary', href: `#/people/play/ntp/${id}` }, '🙋 Name That Person')),
    h('div', { class: 'section-title' }, `Main people · ${e.people.length}`),
    h('div', { class: 'list' }, e.people.map(personRow)));
  if (minors.length) {
    add(app, h('details', { class: 'more' }, h('summary', {}, `Others named in this era · ${minors.length}`),
      h('div', { class: 'list' }, minors.map(personRow))));
  }
  return true;
}

function allPage(app, setHeader) {
  setHeader('Everyone A–Z', '#/people');
  const list = everyone().slice().sort((a, b) => plainName(a.name).localeCompare(plainName(b.name)));
  const input = h('input', { class: 'answer', type: 'search', placeholder: 'Search by name…', autocomplete: 'off' });
  const out = h('div', { class: 'list' });
  const render = () => {
    const q = input.value.trim().toLowerCase();
    const hits = q ? list.filter((p) => [p.name, ...(p.aka || [])].some((n) => n.toLowerCase().includes(q))) : list;
    out.replaceChildren(...hits.slice(0, 150).map(personRow), hits.length > 150 ? h('div', { class: 'levels-hint' }, `Showing 150 of ${hits.length}. Type to narrow it down.`) : null);
  };
  input.addEventListener('input', render);
  add(app, input, h('div', { style: { height: '10px' } }), out);
  render();
}

// ---------- one person ----------
const link = (v) => (profile(v) ? h('a', { href: `#/people/p/${enc(v)}` }, profile(v).name) : h('span', {}, v));
const joinLinks = (list) => list.flatMap((v, i) => (i ? [', ', link(v)] : [link(v)]));

function appearsList(p) {
  const apps = appearances(p);
  if (!apps.length) return null;
  const byBook = new Map();
  for (const a of apps) { if (!byBook.has(a.book)) byBook.set(a.book, []); byBook.get(a.book).push(a); }
  return h('details', { class: 'more' }, h('summary', {}, `Appears in · ${plural(byBook.size, 'book')}, ${plural(apps.length, 'entry', )}`.replace('entrys', 'entries')),
    [...byBook.entries()].map(([book, list]) => h('div', { class: 'card app-book' }, h('h3', {}, bookById(book).name),
      list.map((a) => h('div', { class: 'mem-review' }, a.did, ' ', h('a', { class: 'ref', href: `#/book/${book}/${a.ch}` }, appRef(a)))))));
}

function personPage(app, setHeader, p, rerender) {
  const back = `#/people/era/${p.era}`;
  setHeader(plainName(p.name), back);
  const e = eraById(p.era);
  if (!isMajor(p)) {
    const multi = booksOf(p).length > 2 ? h('div', { class: 'levels-hint' }, 'This name may belong to more than one person. Check each passage.') : null;
    add(app, h('div', { class: 'hero' }, h('h2', {}, p.name), h('p', {}, [p.note, `${e.icon} ${e.name}`].filter(Boolean).join(' · '))),
      p.aka.length ? h('div', { class: 'note' }, 'Also called ', p.aka.join(', '), '.') : null,
      multi,
      h('div', { class: 'note' }, 'A minor character. They show up in Name That Person on Hard. Read the passages below to meet them.'),
      appearsList(p));
    return true;
  }
  const f = familyOf(p);
  const trees = treesWith(p.id);
  const s = pst.status(p.id);
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, p.name, ' ', statusBadge(p.id)), h('p', {}, `${p.role} · ${e.icon} ${e.name}`)),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, `Read first: ${p.read}`)),
    h('div', { class: 'card' }, h('p', { style: { marginTop: 0 } }, p.summary),
      h('div', { class: 'kv' },
        p.aka.length ? [h('b', {}, 'Also called'), h('span', {}, p.aka.join(', '))] : null,
        h('b', {}, 'Known for'), h('span', {}, p.known),
        p.places.length ? [h('b', {}, 'Places'), h('span', {}, p.places.join(', '))] : null,
        f.parents.length ? [h('b', {}, 'Parents'), h('span', {}, joinLinks(f.parents))] : null,
        f.spouses.length ? [h('b', {}, p.g === 'f' ? 'Husband' : 'Wife'), h('span', {}, joinLinks(f.spouses))] : null,
        f.siblings.length ? [h('b', {}, 'Siblings'), h('span', {}, joinLinks(f.siblings))] : null,
        f.children.length ? [h('b', {}, 'Children'), h('span', {}, joinLinks(f.children))] : null)),
    h('details', { class: 'more' }, h('summary', {}, `Their story in order · ${plural(p.events.length, 'event')}`),
      h('div', { class: 'card' }, h('ol', { class: 'tight' }, p.events.map(([t, r]) => h('li', {}, t, ' ', h('span', { class: 'ref' }, r)))))),
    appearsList(p),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, `Play with ${plainName(p.name)}`),
    h('div', { class: 'list' },
      gameTile(`#/people/p/${enc(p.id)}/order`, orderGame, pst.personKey(p.id, 'order')),
      trees.map((t) => gameTile(`#/people/tree/${t.id}`, treeGame, pst.treeKey(t.id), `Family Tree: ${t.name}`, `Read ${t.read}`)),
      gameTile(`#/people/p/${enc(p.id)}/boss`, bossGame, pst.personKey(p.id, 'boss'), null, s.key === 'mastered' ? 'Mastered! Replay any time' : bossGame.desc)),
    h('div', { class: 'section-title' }, `More from the ${e.name}`),
    h('div', { class: 'row' },
      h('a', { class: 'btn secondary', href: `#/people/play/whoami/${p.era}` }, '🕵️ Who Am I?'),
      h('a', { class: 'btn secondary', href: `#/people/play/ntp/${p.era}` }, '🙋 Name That Person')),
  );
  return true;
}
function gameTile(href, g, key, name, desc) {
  const best = levels.bestLevel(key);
  return h('a', { class: `tile ${best ? 'done' : ''}`, href },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, desc || g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? h('span', { class: 'check' }, '✓') : '›'));
}

// ---------- pickers ----------
function eraPicker(app, setHeader, gameId) {
  const g = gameById(gameId);
  if (!g || !(POOL_GAMES.includes(g) || g.id === 'order')) return false;
  setHeader(g.name, '#/people');
  add(app, h('div', { class: 'note' }, g.id === 'order' ? 'Pick an era. You\'ll get someone from it at random.' : 'Pick an era to play, or mix them all.'),
    h('div', { class: 'list' },
      [{ id: 'all', name: 'All eras', icon: '📜', span: 'Genesis to Revelation' }, ...ERAS].map((e) => {
        const best = levels.bestLevel(pst.poolKey(g.id, e.id));
        return tile(`#/people/play/${g.id}/${e.id}`, e.icon, e.name, e.span, best ? h('span', { class: 'check' }, '✓') : '›', best ? 'done' : '');
      })));
  return true;
}
function bossPicker(app, setHeader) {
  setHeader('Character Boss', '#/people');
  add(app, h('div', { class: 'note' }, 'Pick a person. Beat their Boss on Medium or Hard to earn 👑 Mastered.'));
  for (const e of ERAS) {
    add(app, h('div', { class: 'section-title' }, e.name), h('div', { class: 'list' }, e.people.map((p) =>
      h('a', { class: `tile ${levels.bestLevel(pst.personKey(p.id, 'boss')) ? 'done' : ''}`, href: `#/people/p/${enc(p.id)}/boss` },
        h('div', { class: 'body' }, h('div', { class: 'name' }, p.name, ' ', statusBadge(p.id)), h('div', { class: 'sub' }, p.role)), h('span', { class: 'end' }, endMark(p.id))))));
  }
}
function treesPage(app, setHeader) {
  setHeader('Family Trees', '#/people');
  add(app, h('div', { class: 'note' }, 'Fill in the missing names. Harder levels blank out more people and add decoys.'));
  for (const e of ERAS) {
    const ts = TREES.filter((t) => t.era === e.id);
    if (!ts.length) continue;
    add(app, h('div', { class: 'section-title' }, e.name), h('div', { class: 'list' }, ts.map((t) => gameTile(`#/people/tree/${t.id}`, treeGame, pst.treeKey(t.id), t.name, `Read ${t.read}`))));
  }
}

// ---------- playing ----------
function resultView(stage, res, { onAgain, extra = [] }) {
  const pct = res.total ? Math.round((res.score / res.total) * 100) : 0;
  add(stage, h('div', { class: 'result' },
    h('div', { class: 'score' }, res.total ? `${res.score}/${res.total}` : res.passed ? '✓' : '…'),
    h('div', { class: 'msg' }, res.passed ? `Beaten on ${levels.LEVEL_NAMES[levels.getLevel()]}!` : `${res.total ? `${pct}%. ` : ''}Not quite. Try again!`),
    res.note ? h('div', { class: 'msg' }, res.note) : null),
  res.review?.length ? h('div', { class: 'card' }, h('h3', {}, 'Review'), res.review) : null,
  h('button', { class: 'btn', onclick: onAgain }, '↻ Play again'), extra);
}

function playStage(app, setHeader, { title, back, game, ctx, key, extra }) {
  const level = levels.getLevel();
  setHeader(title, back);
  add(app, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${levels.LEVEL_NAMES[level]} level`));
  const stage = h('div');
  add(app, stage);
  const start = () => {
    stage.replaceChildren();
    game.run(stage, { ...ctx(), level }, (res) => {
      if (key) levels.record(key, res);
      stage.replaceChildren();
      resultView(stage, res, { onAgain: start, extra: extra?.(res) || [] });
      window.scrollTo(0, 0);
    });
  };
  start();
  return () => stage._cleanup?.();
}

function playPool(app, setHeader, gameId, era) {
  const g = gameById(gameId);
  if (!g || !(POOL_GAMES.includes(g) || g.id === 'order') || (era !== 'all' && !eraById(era))) return false;
  const level = levels.getLevel();
  if (g.id === 'order') {
    const back = `#/people/play/order`;
    return playStage(app, setHeader, {
      title: `Life in Order · ${eraLabel(era)}`, back, game: g,
      ctx: () => { const p = pick(poolOf(era).filter((q) => q.events.length >= 3)); app._p = p; return { person: p }; },
      key: null,
      extra: () => [h('a', { class: 'btn secondary', href: `#/people/p/${enc(app._p.id)}` }, `See ${plainName(app._p.name)}'s profile`), h('a', { class: 'btn secondary', href: back }, 'Pick another era')],
    });
  }
  const pool = poolOf(era, { includeMinor: g.id === 'ntp' && level === 'hard' });
  return playStage(app, setHeader, {
    title: `${g.name} · ${eraLabel(era)}`, back: `#/people/play/${g.id}`, game: g,
    ctx: () => ({ pool }), key: pst.poolKey(g.id, era),
    extra: () => [h('a', { class: 'btn secondary', href: era === 'all' ? '#/people' : `#/people/era/${era}` }, era === 'all' ? 'Back to Bible Characters' : `See the ${eraLabel(era)} people`)],
  });
}

function playPerson(app, setHeader, p, gameId) {
  const g = { order: orderGame, boss: bossGame }[gameId];
  if (!g || !isMajor(p)) return false;
  return playStage(app, setHeader, {
    title: `${plainName(p.name)} · ${g.name}`, back: `#/people/p/${enc(p.id)}`, game: g,
    ctx: () => ({ person: p }), key: pst.personKey(p.id, g.id),
    extra: () => [h('a', { class: 'btn secondary', href: `#/people/p/${enc(p.id)}` }, `Back to ${plainName(p.name)}`)],
  });
}

function playTree(app, setHeader, id) {
  const t = treeById(id);
  if (!t) return false;
  return playStage(app, setHeader, {
    title: t.name, back: '#/people/trees', game: treeGame, ctx: () => ({ tree: t }), key: pst.treeKey(t.id),
    extra: () => [h('a', { class: 'btn secondary', href: '#/people/trees' }, 'More family trees')],
  });
}

function reviewPage(app, setHeader) {
  const due = pst.dueIds().map(person).filter(Boolean);
  if (!due.length) {
    setHeader('Daily Review', '#/people');
    const studied = pst.seenIds().map(person).filter(Boolean);
    add(app, h('div', { class: 'card' }, h('h3', {}, pst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, pst.inReview().length ? 'No one is due today. Come back tomorrow.' : 'Anyone you miss in a game comes back here the next day, then less and less often as you get them right.')));
    if (studied.length >= 4) add(app, h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: () => { location.hash = '#/people/review/practice'; } }, `Practice ${Math.min(10, studied.length)} people you've studied`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/people', game: reviewGame, ctx: () => ({ pool: sample(due, Math.min(due.length, 15)) }), key: null });
}
function practicePage(app, setHeader) {
  const studied = pst.seenIds().map(person).filter(Boolean);
  if (studied.length < 4) return reviewPage(app, setHeader);
  return playStage(app, setHeader, { title: 'Practice', back: '#/people', game: reviewGame, ctx: () => ({ pool: sample(studied, Math.min(10, studied.length)), reviewing: false }), key: null });
}

// ---------- router ----------
export async function peopleRoute(app, parts, setHeader) {
  await loadIndex();
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); peopleRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'era') res = eraPage(app, setHeader, b);
  else if (a === 'all') allPage(app, setHeader);
  else if (a === 'bosses') bossPicker(app, setHeader);
  else if (a === 'trees') treesPage(app, setHeader);
  else if (a === 'tree') res = playTree(app, setHeader, b);
  else if (a === 'review') res = b === 'practice' ? practicePage(app, setHeader) : reviewPage(app, setHeader);
  else if (a === 'play' && b === 'tree') treesPage(app, setHeader);
  else if (a === 'play') res = c ? playPool(app, setHeader, b, c) : eraPicker(app, setHeader, b);
  else if (a === 'p') {
    const p = person(b);
    res = p ? (c ? playPerson(app, setHeader, p, c) : personPage(app, setHeader, p, rerender)) : false;
  } else res = false;
  if (res === false) {
    setHeader('Not found', '#/people');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/people' }, 'Back to Bible Characters')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetPeople = () => pst.resetAll();
