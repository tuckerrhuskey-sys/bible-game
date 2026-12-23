// Prophecy & Fulfillment screens. Routes (after #/prophecy):
//   ''                     hub: the collections, games across all of them, Daily Review
//   c/<id>                 one collection: intro, every prophecy, its promise chains, games and Boss
//   play/<game>/<col>      a game on one collection
//   play/<game>/all        Match the Pair, Promise Chain, Whole Prophecy Boss on everything
//   review                 Daily Review (review/practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as pst from './store.js';
import { COLLECTIONS, PROPHECIES, CHAINS, collectionById, prophecyById, chapterHref, speakerName, speakerHref, fmtYear, gapOf } from './data.js';
import { COL_GAMES, ALL_GAMES, boss as bossGame, finalBoss, review as reviewGame, gameById } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const learned = (c) => c.items.filter((p) => pst.isSeen(p.id)).length;
const available = (g, cols) => !g.available || g.available(cols);

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key prophecies only, easier choices', medium: 'Every prophecy, choices from the same collection', hard: 'Every prophecy, references only, tough choices' };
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
const statusBadge = (c) => { const s = pst.colStatus(c.id); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Look up both passages in your own Bible.'),
  ' Read the prophecy in its setting, then read where it comes true. This game helps the links stick; it doesn\'t replace reading.');

// ---------- one prophecy, as a row in a list ----------
function prophecyRow(p) {
  const href = speakerHref(p.by);
  const who = p.by && p.by !== 'God' ? (href ? h('a', { href }, speakerName(p.by)) : speakerName(p.by)) : p.by === 'God' ? 'God' : null;
  const g = gapOf(p);
  return h('li', { class: `pr-item ${p.k ? 'key' : ''} ${pst.isSeen(p.id) ? 'seen' : ''}` },
    h('div', { class: 'pr-ot' }, refLink(p.ot), ' ', p.o),
    h('div', { class: 'pr-nt' }, '→ ', refLink(p.nt), ' ', p.f),
    who || g ? h('div', { class: 'st-meta' }, who ? ['🗣️ ', who] : null, who && g ? ' · ' : null,
      g ? `${fmtYear(p.y)} → ${fmtYear(p.fy)}, about ${g.toLocaleString('en-US')} years` : null) : null);
}
function chainBlock(ch) {
  return h('div', { class: 'card' }, h('h3', { style: { marginTop: 0 } }, `⛓️ ${ch.name}`),
    h('ol', { class: 'st-list' }, ch.steps.map((s) => h('li', { class: 'st-ev' }, h('div', {}, s.t), h('div', { class: 'st-meta' }, refLink(s.r))))));
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Prophecy & Fulfillment', '#/');
  const mastered = COLLECTIONS.filter((c) => pst.colStatus(c.id).key === 'mastered').length;
  const seen = PROPHECIES.filter((p) => pst.isSeen(p.id)).length;
  const due = pst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Promises made, promises kept'), h('p', {}, `${COLLECTIONS.length} collections · ${PROPHECIES.length} prophecies · ${CHAINS.length} promise chains`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${seen}/${PROPHECIES.length}`), h('span', {}, 'learned')),
      h('div', {}, h('b', {}, `${mastered}/${COLLECTIONS.length}`), h('span', {}, 'mastered')),
      h('div', {}, h('b', {}, pst.inReview().length), h('span', {}, 'in review'))),
    h('a', { class: 'tile big daily', href: '#/prophecy/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'prophecy').replace('prophecys', 'prophecies')} to review today` : pst.inReview().length ? 'Nothing due today. Nice work!' : 'Prophecies you miss in any game show up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Collections'),
    h('div', { class: 'list' }, COLLECTIONS.map((c) => {
      const s = pst.colStatus(c.id).key;
      const n = learned(c);
      return h('a', { class: `tile ${s !== 'open' ? 'done' : ''}`, href: `#/prophecy/c/${c.id}` }, h('span', { class: 'icon' }, c.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, `${c.name} `, statusBadge(c)),
          h('div', { class: 'sub' }, `${plural(c.items.length, c.types ? 'picture' : 'prophecy').replace('prophecys', 'prophecies')} · ${n} learned`), bar(n / c.items.length)),
        h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
    })),
    h('div', { class: 'section-title' }, 'Across every collection'),
    h('div', { class: 'list' },
      ALL_GAMES.map((g) => gameTile(`#/prophecy/play/${g.id}/all`, g, pst.gameKey('all', g.id), `${g.name}: Everything`)),
      h('a', { class: 'tile', href: '#/prophecy/chains' }, h('span', { class: 'icon' }, '📜'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'All Promise Chains'), h('div', { class: 'sub' }, `${CHAINS.length} promises traced from start to finish`)), h('span', { class: 'end' }, '›')),
      gameTile('#/prophecy/play/final/all', finalBoss, pst.gameKey('all', 'final'))),
    readNote(),
    h('div', { class: 'note' }, 'Only links the Bible itself makes are included: a New Testament quote, a clear New Testament echo, or an Old Testament record of it coming true. Prophecies that are still in the future are left out. Dates are approximate.'),
  );
}

// ---------- one collection ----------
function colPage(app, setHeader, id, rerender) {
  const c = collectionById(id);
  if (!c) return false;
  setHeader(c.name, '#/prophecy');
  const n = learned(c);
  const games = COL_GAMES.filter((g) => available(g, [c]));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${c.icon} ${c.name} `, statusBadge(c)), h('p', {}, `${n} of ${c.items.length} learned`)),
    bar(n / c.items.length),
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, c.intro)),
    c.types ? h('div', { class: 'note' }, '🖼️ ', h('strong', {}, 'Pictures, not predictions.'), ' Each one is a person, event, or object the New Testament says pointed ahead to Jesus.') : null,
    h('details', { class: 'more' }, h('summary', {}, `Every ${c.types ? 'picture' : 'prophecy'} · ${c.items.length}`),
      h('div', { class: 'card' }, h('div', { class: 'levels-hint', style: { margin: '0 0 6px' } }, 'Bold = key (used on Easy). Tap a reference to open that chapter\'s games.'),
        h('ul', { class: 'pr-list' }, c.items.map(prophecyRow)))),
    c.chains.length ? h('details', { class: 'more' }, h('summary', {}, `Promise chains · ${c.chains.length}`), c.chains.map(chainBlock)) : null,
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      games.map((g) => gameTile(`#/prophecy/play/${g.id}/${c.id}`, g, pst.gameKey(c.id, g.id))),
      gameTile(`#/prophecy/play/boss/${c.id}`, bossGame, pst.gameKey(c.id, 'boss'), `${c.name} Boss`,
        pst.bossBest(c.id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this collection')),
    readNote(),
  );
  return true;
}

function chainsPage(app, setHeader) {
  setHeader('All Promise Chains', '#/prophecy');
  add(app, h('div', { class: 'note' }, 'Each chain follows one promise through the Bible, in order. Read the passages in your own Bible to see each step.'),
    CHAINS.map(chainBlock));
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
    if (!ALL_GAMES.includes(g) && g !== finalBoss) return false;
    return playStage(app, setHeader, {
      title: g === finalBoss ? g.name : `${g.name}: Everything`, back: '#/prophecy', game: g, key: pst.gameKey('all', g.id),
      ctx: () => ({ cols: COLLECTIONS }), extra: back('#/prophecy', 'Back to Prophecy'),
    });
  }
  const c = collectionById(scope);
  if (!c || !(COL_GAMES.includes(g) || g === bossGame) || !available(g, [c])) return false;
  return playStage(app, setHeader, {
    title: g === bossGame ? `${c.name} Boss` : `${g.name} · ${c.name}`, back: `#/prophecy/c/${c.id}`, game: g, key: pst.gameKey(c.id, g.id),
    ctx: () => ({ cols: [c] }), extra: back(`#/prophecy/c/${c.id}`, `Back to ${c.name}`),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = pst.dueIds().map(prophecyById).filter(Boolean);
  if (practice || !due.length) {
    const studied = pst.seenIds().map(prophecyById).filter(Boolean);
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/prophecy', game: reviewGame, key: null, ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), cols: COLLECTIONS, reviewing: false }) });
    }
    setHeader('Daily Review', '#/prophecy');
    add(app, h('div', { class: 'card' }, h('h3', {}, pst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, pst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Any prophecy you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/prophecy/review/practice' }, `Practice ${Math.min(10, studied.length)} prophecies you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/prophecy', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15), cols: COLLECTIONS }) });
}

// ---------- router ----------
export async function prophecyRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); prophecyRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'c') res = colPage(app, setHeader, b, rerender);
  else if (a === 'chains') chainsPage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/prophecy');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/prophecy' }, 'Back to Prophecy')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetProphecy = () => pst.resetAll();
