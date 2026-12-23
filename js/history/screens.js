// History & Culture screens. Routes (after #/history):
//   ''                     hub: eras, topics, games across every era, Daily Review
//   era/<id>               one era: intro, the background cards, timeline, finds, games and Boss
//   topic/<id>             feasts | measures | tabernacle | groups: a reference page and its game
//   finds                  your archaeology collection
//   play/<game>/<scope>    a game on one era, or 'all' (every era; the topic games use this too)
//   review                 Daily Review (review/practice when nothing is due)
// Every era is open. Unlocking for rewards comes with the reward system later.
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as hst from './store.js';
import {
  ERAS, eraById, CARDS, FINDS, TIMELINE, FEAST_LIST, CALENDAR, MEASURE_LIST, PIECE_LIST, GROUPS, KIND_NAMES,
  ATOM_COUNT, atomById, chapterHref, fmtYear,
} from './data.js';
import { ERA_GAMES, TOPIC_GAMES, ALL_GAMES, boss as bossGame, finalBoss, review as reviewGame, feasts as feastGame, measures as measureGame, build as buildGame, gameById } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
// 'Genesis 15:9–18; Jeremiah 34:18' -> a link for each passage that names a book.
function refLinks(r) {
  if (!r) return null;
  const parts = r.split(/;\s*/);
  let book = '';
  return parts.map((p, i) => {
    const href = chapterHref(p);
    if (href) book = p.replace(/\s\d.*$/, '');
    const full = href ? p : book && /^\d/.test(p) ? `${book} ${p}` : p;
    const link = chapterHref(full);
    return [i ? '; ' : '', link ? h('a', { class: 'ref', href: link }, p) : h('span', { class: 'ref' }, p)];
  });
}
const available = (g, eras) => !g.available || g.available(eras);
const readCount = (e) => e.cards.filter((c) => hst.isRead(c.id)).length;
const statusBadge = (e) => { const s = hst.eraStatus(e.id); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'This is background, not Scripture.'),
  ' Each card points to passages: read them in your own Bible and see how the background changes what you notice.');
const STORY_NAMES = { beginnings: 'Beginnings', patriarchs: 'Patriarchs', exodus: 'Exodus & Wilderness', judges: 'Conquest & Judges', united: 'United Kingdom', divided: 'Divided Kingdom', exile: 'Exile & Return', jesus: 'Life of Jesus', church: 'Early Church' };

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key cards and items only, fewer choices', medium: 'Every card, four choices', hard: 'Every question, reversed questions, tougher order rounds' };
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
const linkTile = (href, icon, name, sub) => h('a', { class: 'tile', href }, h('span', { class: 'icon' }, icon),
  h('div', { class: 'body' }, h('div', { class: 'name' }, name), h('div', { class: 'sub' }, sub)), h('span', { class: 'end' }, '›'));

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('History & Culture', '#/');
  const learned = hst.seenIds().filter((id) => atomById(id)).length;
  const mastered = ERAS.filter((e) => hst.eraStatus(e.id).key === 'mastered').length;
  const found = FINDS.filter((a) => hst.isSeen(a.id)).length;
  const due = hst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'The world behind the text'), h('p', {}, `${ERAS.length} eras · ${CARDS.length} background cards · ${FINDS.length} archaeology finds`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${learned}/${ATOM_COUNT}`), h('span', {}, 'facts learned')),
      h('div', {}, h('b', {}, `${mastered}/${ERAS.length}`), h('span', {}, 'eras mastered')),
      h('div', {}, h('b', {}, `${found}/${FINDS.length}`), h('span', {}, 'finds collected'))),
    h('a', { class: 'tile big daily', href: '#/history/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'item')} to review today` : hst.inReview().length ? 'Nothing due today. Nice work!' : 'Anything you miss in a game shows up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Eras'),
    h('div', { class: 'list' }, ERAS.map((e) => {
      const s = hst.eraStatus(e.id).key;
      const n = readCount(e);
      return h('a', { class: `tile ${s !== 'open' ? 'done' : ''}`, href: `#/history/era/${e.id}` }, h('span', { class: 'icon' }, e.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, `${e.name} `, statusBadge(e)),
          h('div', { class: 'sub' }, `${e.span} · ${n} of ${e.cards.length} cards`), bar(n / e.cards.length)),
        h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
    })),
    h('div', { class: 'section-title' }, 'Topics'),
    h('div', { class: 'list' },
      linkTile('#/history/topic/tabernacle', '⛺', 'The Tabernacle', `${PIECE_LIST.length} pieces, from the gate to the ark`),
      linkTile('#/history/topic/feasts', '🗓️', 'Feasts and holy times', `${FEAST_LIST.length} feasts, Sabbaths, and the Jubilee`),
      linkTile('#/history/topic/measures', '⚖️', 'Money & Measures', `${MEASURE_LIST.length} coins, weights, lengths, and hours`),
      linkTile('#/history/topic/groups', '👥', 'Groups and peoples', `${Object.keys(GROUPS).length} parties, offices, nations, and empires`),
      linkTile('#/history/finds', '🏺', 'Your finds', `${found} of ${FINDS.length} collected in Dig Site`)),
    h('div', { class: 'section-title' }, 'Across every era'),
    h('div', { class: 'list' },
      ALL_GAMES.map((g) => gameTile(`#/history/play/${g.id}/all`, g, hst.gameKey('all', g.id), `${g.name.replace(/\?$/, '')}: Everything`)),
      gameTile('#/history/play/final/all', finalBoss, hst.gameKey('all', 'final'))),
    readNote(),
    h('div', { class: 'note' }, 'Dates are approximate, and early dates (like Abraham\'s) are traditional estimates. Where scholars disagree on a detail, the cards stick to what\'s widely accepted.'),
  );
}

// ---------- one era ----------
function cardBlock(c) {
  return h('div', { class: `card hc-card ${hst.isRead(c.id) ? 'read' : ''}` },
    h('h3', {}, c.k ? '★ ' : '', c.t, hst.isRead(c.id) ? ' ✓' : ''), h('p', {}, c.x), h('div', {}, '📖 ', refLinks(c.r)));
}
function eraPage(app, setHeader, id, rerender) {
  const e = eraById(id);
  if (!e) return false;
  setHeader(e.name, '#/history');
  const n = readCount(e);
  const games = ERA_GAMES.filter((g) => available(g, [e]));
  const found = e.finds.filter((a) => hst.isSeen(a.id));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${e.icon} ${e.name} `, statusBadge(e)), h('p', {}, `${e.span} · ${n} of ${e.cards.length} cards read`)),
    bar(n / e.cards.length),
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, e.intro),
      e.see ? h('div', { class: 'st-meta', style: { marginTop: '8px' } }, 'See also: ',
        h('a', { href: `#/story/era/${e.see}` }, `Story Mode · ${STORY_NAMES[e.see]}`), ' · ',
        h('a', { href: `#/map/era/${e.see}` }, 'Maps')) : null),
    h('details', { class: 'more' }, h('summary', {}, `Read the background · ${e.cards.length} cards`),
      h('div', { class: 'levels-hint', style: { margin: '6px 2px' } }, '★ = key card (used on Easy). Cards you\'ve worked through in Learn the Background get a ✓.'),
      e.cards.map(cardBlock)),
    e.timeline.length ? h('details', { class: 'more' }, h('summary', {}, `Timeline · ${e.timeline.length}`),
      h('div', { class: 'card' }, h('ol', { class: 'st-list' }, e.timeline.slice().sort((a, b) => a.y - b.y).map((t) =>
        h('li', { class: `st-ev ${t.k ? 'key' : ''}` }, h('div', {}, t.t), h('div', { class: 'st-meta' }, `${fmtYear(t.y)} · `, refLinks(t.r))))))) : null,
    e.finds.length ? h('details', { class: 'more' }, h('summary', {}, `Finds · ${found.length} of ${e.finds.length} collected`),
      h('div', { class: 'card' }, e.finds.map(findRow))) : null,
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      games.map((g) => gameTile(`#/history/play/${g.id}/${e.id}`, g, hst.gameKey(e.id, g.id))),
      gameTile(`#/history/play/boss/${e.id}`, bossGame, hst.gameKey(e.id, 'boss'), `${e.name} Boss`,
        hst.bossBest(e.id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this era')),
    readNote(),
  );
  return true;
}
function findRow(a) {
  const got = hst.isSeen(a.id);
  return h('div', { class: `hc-find ${got ? 'got' : ''}` },
    h('div', { class: 'name' }, got ? '🏺 ' : '🔒 ', got ? a.name : 'Not found yet'),
    got ? [h('div', {}, a.what), h('div', { class: 'st-meta' }, `Found: ${a.where}`, a.y ? ` · from ${fmtYear(a.y)}` : '', ' · ', refLinks(a.r))]
      : h('div', { class: 'st-meta' }, 'Answer it right in Dig Site to collect it'));
}
function findsPage(app, setHeader) {
  setHeader('Your finds', '#/history');
  const found = FINDS.filter((a) => hst.isSeen(a.id)).length;
  add(app, h('div', { class: 'hero' }, h('h2', {}, '🏺 Archaeology collection'), h('p', {}, `${found} of ${FINDS.length} collected`)), bar(found / FINDS.length),
    h('div', { class: 'note' }, 'Finds are things dug up that shed light on the Bible\'s world. Play Dig Site in any era to collect them.'),
    ERAS.filter((e) => e.finds.length).map((e) => [h('div', { class: 'section-title' }, `${e.icon} ${e.name}`), h('div', { class: 'card' }, e.finds.map(findRow))]));
}

// ---------- topics ----------
function topicPage(app, setHeader, id) {
  const all = 'all';
  if (id === 'feasts') {
    setHeader('Feasts and holy times', '#/history');
    add(app, h('div', { class: 'list' }, gameTile(`#/history/play/feasts/${all}`, feastGame, hst.gameKey('all', 'feasts'))),
      h('div', { class: 'section-title' }, 'Israel\'s year, from spring'),
      h('div', { class: 'card' }, h('ol', { class: 'st-list' }, CALENDAR.map(feastRow))),
      h('div', { class: 'section-title' }, 'Other holy times'),
      h('div', { class: 'card' }, h('ul', { class: 'st-list' }, FEAST_LIST.filter((f) => f.cal == null).map(feastRow))),
      h('div', { class: 'note' }, '⛺ = one of the three pilgrim feasts, when every man went up to the sanctuary (Deuteronomy 16:16).'));
    return true;
  }
  if (id === 'measures') {
    setHeader('Money & Measures', '#/history');
    add(app, h('div', { class: 'list' }, gameTile(`#/history/play/measures/${all}`, measureGame, hst.gameKey('all', 'measures'))),
      Object.entries(KIND_NAMES).map(([k, name]) => [h('div', { class: 'section-title' }, name),
        h('div', { class: 'card' }, h('ul', { class: 'st-list' }, MEASURE_LIST.filter((m) => m.kind === k).map((m) =>
          h('li', { class: `st-ev ${m.k ? 'key' : ''}` }, h('div', {}, h('b', {}, m.unit), `: ${m.modern}`), h('div', { class: 'st-meta' }, m.is, ' · ', refLinks(m.ref))))))]),
      h('div', { class: 'note' }, 'All modern equivalents are rough. Wages and coin values changed over the centuries.'));
    return true;
  }
  if (id === 'tabernacle') {
    setHeader('The Tabernacle', '#/history');
    add(app, h('div', { class: 'list' }, gameTile(`#/history/play/build/${all}`, buildGame, hst.gameKey('all', 'build'))),
      h('div', { class: 'note' }, 'Read Exodus 25–27 and 30 for the plans, Exodus 35–40 for the building, and Hebrews 8–10 for what it pointed to.'),
      h('div', { class: 'section-title' }, 'From the gate to the Most Holy Place'),
      PIECE_LIST.map((p) => h('div', { class: 'card hc-card' }, h('h3', {}, p.name), h('p', {}, p.clue, '. ', p.made, '. ', p.use, '.'),
        h('div', {}, '➜ ', p.points, ' ', refLinks(p.ntref)), h('div', { class: 'st-meta' }, '📖 ', refLinks(p.ref)))));
    return true;
  }
  if (id === 'groups') {
    setHeader('Groups and peoples', '#/history');
    const fams = { sects: 'Parties in Jesus\'s day', roles: 'Offices and callings in Israel', nations: 'Israel\'s neighbors', empires: 'The great empires' };
    add(app, h('div', { class: 'note' }, 'Play Which Group? in any era, or across every era from the History hub.'),
      Object.entries(fams).map(([f, name]) => [h('div', { class: 'section-title' }, name),
        h('div', { class: 'card' }, h('ul', { class: 'st-list' }, Object.values(GROUPS).filter((g) => g.fam === f).map((g) =>
          h('li', { class: 'st-ev' }, h('div', {}, h('b', {}, g.name)), h('div', { class: 'st-meta' }, g.blurb)))))]));
    return true;
  }
  return false;
}
function feastRow(f) {
  return h('li', { class: `st-ev ${f.k ? 'key' : ''}` },
    h('div', {}, h('b', {}, f.name), ` (${f.heb})`, f.pilgrim ? ' ⛺' : ''),
    h('div', { class: 'st-meta' }, f.month, ' · ', refLinks(f.ref)),
    h('div', {}, f.remembers, '.'),
    f.nt ? h('div', { class: 'st-meta' }, '➜ ', f.nt, ' ', refLinks(f.ntref)) : null);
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

function play(app, setHeader, gameId, scope) {
  const g = gameById(gameId);
  if (!g) return false;
  const back = (href, label) => () => [h('a', { class: 'btn secondary', href }, label)];
  if (scope === 'all') {
    if (!ALL_GAMES.includes(g) && !TOPIC_GAMES.includes(g) && g !== finalBoss) return false;
    const topic = { feasts: 'feasts', measures: 'measures', build: 'tabernacle' }[g.id];
    const backTo = topic ? `#/history/topic/${topic}` : '#/history';
    return playStage(app, setHeader, {
      title: g === finalBoss || topic ? g.name : `${g.name.replace(/\?$/, '')}: Everything`, back: backTo, game: g, key: hst.gameKey('all', g.id),
      ctx: () => ({ eras: ERAS }), extra: back(backTo, topic ? 'Back to the topic' : 'Back to History & Culture'),
    });
  }
  const e = eraById(scope);
  if (!e || !(ERA_GAMES.includes(g) || g === bossGame) || !available(g, [e])) return false;
  return playStage(app, setHeader, {
    title: g === bossGame ? `${e.name} Boss` : `${g.name} · ${e.name}`, back: `#/history/era/${e.id}`, game: g, key: hst.gameKey(e.id, g.id),
    ctx: () => ({ eras: [e] }), extra: back(`#/history/era/${e.id}`, `Back to ${e.name}`),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = hst.dueIds().filter((id) => atomById(id));
  if (practice || !due.length) {
    const studied = hst.seenIds().filter((id) => atomById(id));
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/history', game: reviewGame, key: null, ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/history');
    add(app, h('div', { class: 'card' }, h('h3', {}, hst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, hst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Anything you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/history/review/practice' }, `Practice ${Math.min(10, studied.length)} things you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/history', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15) }) });
}

// ---------- router ----------
export async function historyRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); historyRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'era') res = eraPage(app, setHeader, b, rerender);
  else if (a === 'topic') res = topicPage(app, setHeader, b);
  else if (a === 'finds') findsPage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/history');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/history' }, 'Back to History & Culture')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetHistory = () => hst.resetAll();
