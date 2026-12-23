// Covenants screens. Routes (after #/covenants):
//   ''                     hub: the Covenant Map, Daily Review, the covenants, games across all of them
//   c/<id>                 one covenant: who, sign, promises, what to read, games and Boss
//   play/<game>/<cov>      a game on one covenant
//   play/<game>/all        Which Covenant?, Builder, Timeline Chain, Promise to Fulfillment, Whole Boss
//   review                 Daily Review (practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as cst from './store.js';
import { profile } from '../../data/people/all.js';
import { COVENANTS, LINKS, ITEMS, covenantById, itemById, chapterHref, inPlay, linkName } from './data.js';
import { COV_GAMES, ALL_GAMES, boss as bossGame, finalBoss, review as reviewGame, gameById } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const itemsOf = (c) => [...c.clues, ...c.quiz, ...c.fulfill];
const learned = (c) => itemsOf(c).filter((x) => cst.isSeen(x.id)).length;
const frac = (c) => learned(c) / itemsOf(c).length;
const available = (g, covs) => !g.available || g.available(covs);

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'The main five covenants, easier questions', medium: 'All seven covenants, more detail', hard: 'Every question, typed answers, references only' };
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
const statusBadge = (c) => { const s = cst.covStatus(c.id); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Read the passages in your own Bible.'),
  ' Each covenant lists what to read. This game helps it stick; it doesn\'t replace reading.');

// ---------- Covenant Map: one node per covenant, filling in as you learn it ----------
function covenantMap() {
  const nodes = [];
  COVENANTS.forEach((c, i) => {
    const s = cst.covStatus(c.id).key;
    const pct = Math.round(frac(c) * 100);
    nodes.push(h('a', { class: `cv-node st-${s} ${c.main ? '' : 'extra'}`, href: `#/covenants/c/${c.id}`, style: `--fill: ${pct}%` },
      h('span', { class: 'cv-icon' }, c.icon),
      h('span', { class: 'cv-body' }, h('b', {}, c.name), h('small', {}, s === 'mastered' ? '🏆 Mastered' : s === 'cleared' ? `✓ Cleared · ${pct}% learned` : `${pct}% learned`))));
    const link = LINKS.find((l) => l.from === c.id);
    if (link) nodes.push(h('div', { class: `cv-link ${cst.covStatus(c.id).key !== 'open' ? 'lit' : ''}` }, h('span', {}, link.t)));
  });
  const all = COVENANTS.every((c) => cst.covStatus(c.id).key !== 'open');
  nodes.push(h('a', { class: `cv-node cv-end ${all ? 'st-mastered' : ''}`, href: '#/people/p/jesus' },
    h('span', { class: 'cv-icon' }, '✝️'),
    h('span', { class: 'cv-body' }, h('b', {}, 'Jesus'), h('small', {}, all ? 'Every covenant cleared!' : 'Clear every covenant\'s Boss to light this up'))));
  return h('div', { class: 'cv-map' }, nodes);
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Covenants', '#/');
  const mastered = COVENANTS.filter((c) => cst.covStatus(c.id).key === 'mastered').length;
  const seen = ITEMS.filter((x) => cst.isSeen(x.id)).length;
  const due = cst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'God\'s promises, start to finish'), h('p', {}, `${COVENANTS.length} covenants, from Eden to the upper room`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${seen}/${ITEMS.length}`), h('span', {}, 'learned')),
      h('div', {}, h('b', {}, `${mastered}/${COVENANTS.length}`), h('span', {}, 'mastered')),
      h('div', {}, h('b', {}, cst.inReview().length), h('span', {}, 'in review'))),
    h('a', { class: 'tile big daily', href: '#/covenants/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'item')} to review today` : cst.inReview().length ? 'Nothing due today. Nice work!' : 'Anything you miss in a game shows up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    h('div', { class: 'section-title' }, 'Covenant Map'),
    h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, 'Each covenant fills in as you learn it. Tap one to open it.'),
    covenantMap(),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Across every covenant'),
    h('div', { class: 'list' },
      ALL_GAMES.map((g) => gameTile(`#/covenants/play/${g.id}/all`, g, cst.gameKey('all', g.id), g.id === 'fulfill' ? `${g.name}: Everything` : null)),
      gameTile('#/covenants/play/final/all', finalBoss, cst.gameKey('all', 'final'))),
    readNote(),
    h('div', { class: 'note' }, 'Christians describe how the covenants fit together in different ways. This mode sticks to what the passages say, so you can read them and decide for yourself.'),
  );
}

// ---------- one covenant ----------
function covPage(app, setHeader, id, rerender) {
  const c = covenantById(id);
  if (!c) return false;
  setHeader(c.name, '#/covenants');
  const n = learned(c), total = itemsOf(c).length;
  const who = profile(c.by);
  const prev = LINKS.find((l) => l.to === c.id), next = LINKS.find((l) => l.from === c.id);
  const games = COV_GAMES.filter((g) => available(g, [c]));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${c.icon} ${c.name} `, statusBadge(c)), h('p', {}, `${n} of ${total} learned`)),
    bar(n / total),
    h('div', { class: 'card' }, h('p', { style: { marginTop: 0 } }, c.intro),
      h('div', { class: 'kv' },
        h('b', {}, 'Made with'), h('span', {}, c.withWhom),
        h('b', {}, 'Through'), h('span', {}, who ? h('a', { href: `#/people/p/${c.by}` }, who.name) : c.by),
        h('b', {}, 'Key passage'), h('span', {}, refLink(c.key)),
        h('b', {}, 'Sign'), h('span', {}, c.sign || 'None named'))),
    h('div', { class: 'card' }, h('h3', { style: { marginTop: 0 } }, '📖 Read these first'),
      h('ul', { class: 'tight' }, c.read.map(([what, r]) => h('li', {}, `${what}: `, refLink(r))))),
    h('details', { class: 'more' }, h('summary', {}, `Promises and terms · ${c.promises.length}`),
      h('div', { class: 'card' }, h('ol', { class: 'st-list' }, c.promises.map((p) => h('li', { class: 'st-ev' }, h('div', {}, p.t), h('div', { class: 'st-meta' }, refLink(p.r))))))),
    h('details', { class: 'more' }, h('summary', {}, `Where it leads · ${c.fulfill.length}`),
      h('div', { class: 'card' }, h('ul', { class: 'pr-list' }, c.fulfill.map((f) => h('li', { class: `pr-item ${f.k ? 'key' : ''}` },
        h('div', { class: 'pr-ot' }, refLink(f.ot), ' ', f.o), h('div', { class: 'pr-nt' }, '→ ', refLink(f.nt), ' ', f.f)))))),
    prev || next ? h('div', { class: 'card' }, h('h3', { style: { marginTop: 0 } }, '⛓️ In the chain'),
      prev ? h('p', {}, h('b', {}, `${linkName(prev.from)} → ${c.short}: `), prev.t, ' ', refLink(prev.r)) : null,
      next ? h('p', { style: { marginBottom: 0 } }, h('b', {}, `${c.short} → ${linkName(next.to)}: `), next.t, ' ', refLink(next.r)) : null) : null,
    levelPicker(rerender),
    !c.main && levels.getLevel() === 'easy' ? h('div', { class: 'note' }, 'This covenant is left out of the games across every covenant on Easy. Its own games below work on every level.') : null,
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      games.map((g) => gameTile(`#/covenants/play/${g.id}/${c.id}`, g, cst.gameKey(c.id, g.id))),
      gameTile(`#/covenants/play/boss/${c.id}`, bossGame, cst.gameKey(c.id, 'boss'), `${c.short === 'New' ? 'New Covenant' : c.short} Boss`,
        cst.bossBest(c.id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this covenant')),
    readNote(),
  );
  return true;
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
    game.run(stage, { ...ctx(level), level }, (res) => {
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
      title: g.id === 'fulfill' ? `${g.name}: Everything` : g.name, back: '#/covenants', game: g, key: cst.gameKey('all', g.id),
      ctx: (level) => ({ covs: inPlay(level) }), extra: back('#/covenants', 'Back to Covenants'),
    });
  }
  const c = covenantById(scope);
  if (!c || !(COV_GAMES.includes(g) || g === bossGame) || !available(g, [c])) return false;
  return playStage(app, setHeader, {
    title: g === bossGame ? `${c.short === 'New' ? 'New Covenant' : c.short} Boss` : `${g.name} · ${c.short === 'New' ? 'New Covenant' : c.short}`,
    back: `#/covenants/c/${c.id}`, game: g, key: cst.gameKey(c.id, g.id),
    ctx: () => ({ covs: [c] }), extra: back(`#/covenants/c/${c.id}`, `Back to ${c.name}`),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = cst.dueIds().map(itemById).filter(Boolean);
  if (practice || !due.length) {
    const studied = cst.seenIds().map(itemById).filter(Boolean);
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/covenants', game: reviewGame, key: null, ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/covenants');
    add(app, h('div', { class: 'card' }, h('h3', {}, cst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, cst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Anything you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/covenants/review/practice' }, `Practice ${Math.min(10, studied.length)} things you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/covenants', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15) }) });
}

// ---------- router ----------
export async function covenantsRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); covenantsRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'c') res = covPage(app, setHeader, b, rerender);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/covenants');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/covenants' }, 'Back to Covenants')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetCovenants = () => cst.resetAll();
