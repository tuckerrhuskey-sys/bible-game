// Themes screens. Routes (after #/themes):
//   ''                     hub: the themes, games across all of them, Names of God, Daily Review
//   t/<id>                 one theme: its constellation, stops, echoes, reflection, games and Boss
//   names                  the Names of God collection
//   journal                every reflection you've written
//   play/<game>/<theme>    a game on one theme
//   play/<game>/all        Which Theme?, Thread It, Echo Match, Fill the Gap, Whole Themes Boss on everything
//   play/names/names       the Names of God game
//   review                 Daily Review (review/practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as tst from './store.js';
import { THEMES, STOPS, ECHOES, NAMES, themeById, itemById, chapterHref } from './data.js';
import { THEME_GAMES, ALL_GAMES, names as namesGame, boss as bossGame, finalBoss, review as reviewGame, gameById } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const learned = (t) => t.stops.filter((s) => tst.isSeen(s.id)).length;
const available = (g, themes) => !g.available || g.available(themes);

const THEME_HINTS = { easy: 'Key stops only, fewer choices', medium: 'Every stop, more choices, both directions', hard: 'Every stop, typed answers, longest threads' };
const NAME_HINTS = { easy: 'Name → meaning, 3 choices', medium: 'Both directions, 4 choices', hard: 'Both directions plus where it shows up, 5 choices' };
function levelPicker(rerender, hints = THEME_HINTS) {
  const cur = levels.getLevel();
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
const statusBadge = (t) => { const s = tst.themeStatus(t.id); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Read the passages in your own Bible.'),
  ' Tap any reference to open that chapter\'s games. This mode helps you see the big picture; it doesn\'t replace reading.');

// ---------- the constellation: one star per stop, lit once you've learned it ----------
const SVG = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs) => { const el = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); return el; };
function constellation(t, { small = false } = {}) {
  const W = 320, H = small ? 44 : 110, pad = small ? 8 : 14, n = t.stops.length;
  const pts = t.stops.map((s, i) => {
    const x = pad + (i * (W - 2 * pad)) / Math.max(1, n - 1);
    const y = H / 2 + (Math.sin(i * 0.9 + t.index) * 0.75 + Math.sin(i * 2.3 + t.index * 2) * 0.25) * (H / 2 - pad);
    return { x, y, s, lit: tst.isSeen(s.id) };
  });
  const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: `th-sky ${small ? 'small' : ''}`, role: 'img', 'aria-label': `${pts.filter((p) => p.lit).length} of ${n} stops learned` });
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    root.append(svg('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: a.lit && b.lit ? 'lit' : '' }));
  }
  for (const p of pts) root.append(svg('circle', { cx: p.x, cy: p.y, r: (p.s.k ? 5 : 3.5) * (small ? 0.8 : 1), class: p.lit ? 'lit' : '' }));
  return root;
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Themes', '#/');
  const mastered = THEMES.filter((t) => tst.themeStatus(t.id).key === 'mastered').length;
  const seen = STOPS.filter((s) => tst.isSeen(s.id)).length;
  const namesSeen = NAMES.filter((n) => tst.isSeen(n.id)).length;
  const due = tst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Follow the big ideas'), h('p', {}, `${THEMES.length} themes · ${STOPS.length} stops · ${ECHOES.length} echoes · ${NAMES.length} names of God`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${seen}/${STOPS.length}`), h('span', {}, 'stops learned')),
      h('div', {}, h('b', {}, `${mastered}/${THEMES.length}`), h('span', {}, 'mastered')),
      h('div', {}, h('b', {}, tst.inReview().length), h('span', {}, 'in review'))),
    h('a', { class: 'tile big daily', href: '#/themes/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'item')} to review today` : tst.inReview().length ? 'Nothing due today. Nice work!' : 'Anything you miss in a game shows up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Themes'),
    h('div', { class: 'list' }, THEMES.map((t) => {
      const s = tst.themeStatus(t.id).key;
      return h('a', { class: `tile ${s !== 'open' ? 'done' : ''}`, href: `#/themes/t/${t.id}` }, h('span', { class: 'icon' }, t.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, `${t.name} `, statusBadge(t)),
          h('div', { class: 'sub' }, t.idea), constellation(t, { small: true })),
        h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
    })),
    h('div', { class: 'section-title' }, 'Across every theme'),
    h('div', { class: 'list' },
      ALL_GAMES.map((g) => gameTile(`#/themes/play/${g.id}/all`, g, tst.gameKey('all', g.id), g.id === 'which' ? g.name : `${g.name}: Everything`)),
      linkTile('#/themes/names', '📛', 'Names of God', `${namesSeen} of ${NAMES.length} collected · what each name means`),
      gameTile('#/themes/play/final/all', finalBoss, tst.gameKey('all', 'final')),
      linkTile('#/themes/journal', '📓', 'My Reflections', `${plural(tst.noteKeys().length, 'answer')} saved on this device`)),
    readNote(),
    h('div', { class: 'note' }, 'Every stop and echo comes from a passage you can look up. Echoes are places where the New Testament picks up an Old Testament idea; they are not all predictions. For those, see ',
      h('a', { href: '#/prophecy' }, 'Prophecy & Fulfillment'), '.'),
  );
}

// ---------- one theme ----------
function stopRow(s) {
  return h('li', { class: `pr-item ${s.k ? 'key' : ''} ${tst.isSeen(s.id) ? 'seen' : ''}` },
    h('div', { class: 'pr-ot' }, refLink(s.r), ' ', h('b', {}, s.t)), h('div', { class: 'st-meta' }, s.p));
}
const echoRow = (e) => h('li', { class: `pr-item ${tst.isSeen(e.id) ? 'seen' : ''}` },
  h('div', { class: 'pr-ot' }, refLink(e.ot), ' ', e.o), h('div', { class: 'pr-nt' }, '→ ', refLink(e.nt), ' ', e.n));

function reflectBlock(t) {
  return h('div', { class: 'card' }, h('h3', { style: { marginTop: 0 } }, '💭 Think it over'),
    h('p', { class: 'levels-hint', style: { margin: '0 0 8px' } }, 'Optional and never scored. Anything you write stays on this device.'),
    t.reflect.map((q, i) => {
      const key = `${t.id}:${i}`;
      const status = h('span', { class: 'levels-hint th-saved' }, '');
      const box = h('textarea', { class: 'th-note', rows: '3', placeholder: 'Write a few thoughts (optional)' });
      box.value = tst.note(key);
      let timer;
      box.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { tst.setNote(key, box.value); status.textContent = 'Saved'; }, 400); });
      return h('div', { class: 'th-q' }, h('div', {}, q), box, status);
    }));
}

function themePage(app, setHeader, id, rerender) {
  const t = themeById(id);
  if (!t) return false;
  setHeader(t.name, '#/themes');
  const n = learned(t);
  const games = THEME_GAMES.filter((g) => available(g, [t]));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${t.icon} ${t.name} `, statusBadge(t)), h('p', {}, t.idea)),
    constellation(t),
    h('div', { class: 'levels-hint', style: { textAlign: 'center', margin: '2px 0 8px' } }, `${n} of ${t.stops.length} stops lit · Genesis on the left, Revelation on the right`),
    bar(n / t.stops.length),
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, t.intro)),
    h('details', { class: 'more' }, h('summary', {}, `The path through the Bible · ${t.stops.length} stops`),
      h('div', { class: 'card' }, h('div', { class: 'levels-hint', style: { margin: '0 0 6px' } }, 'Bold = key stop (used on Easy). Tap a reference to open that chapter\'s games.'),
        h('ol', { class: 'pr-list' }, t.stops.map(stopRow)))),
    h('details', { class: 'more' }, h('summary', {}, `Echoes, Old to New · ${t.echoes.length}`),
      h('div', { class: 'card' }, h('ul', { class: 'pr-list' }, t.echoes.map(echoRow)))),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      games.map((g) => gameTile(`#/themes/play/${g.id}/${t.id}`, g, tst.gameKey(t.id, g.id))),
      gameTile(`#/themes/play/boss/${t.id}`, bossGame, tst.gameKey(t.id, 'boss'), `${t.name} Boss`,
        tst.bossBest(t.id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this theme')),
    reflectBlock(t),
    t.see.length ? [h('div', { class: 'section-title' }, 'See also'), h('div', { class: 'list' }, t.see.map(([label, href]) => linkTile(href, '↗', label, 'Another mode that goes with this theme')))] : null,
    readNote(),
  );
  return true;
}

// ---------- Names of God ----------
function namesPage(app, setHeader, rerender) {
  setHeader('Names of God', '#/themes');
  const got = NAMES.filter((x) => tst.isSeen(x.id)).length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, '📛 Names of God'), h('p', {}, `${got} of ${NAMES.length} collected`)),
    bar(got / NAMES.length),
    h('div', { class: 'note' }, 'In the Bible a name says who someone is. Each name of God shows another side of his character. Get one right in a game to collect its card.'),
    levelPicker(rerender, NAME_HINTS),
    h('div', { class: 'list' }, gameTile('#/themes/play/names/names', namesGame, tst.gameKey('names', 'names'))),
    h('div', { class: 'section-title' }, 'Your cards'),
    h('div', { class: 'th-cards' }, NAMES.map((x) => (tst.isSeen(x.id)
      ? h('div', { class: 'th-card' }, h('div', { class: 'th-name' }, x.name), h('div', { class: 'th-mean' }, x.meaning),
        h('div', { class: 'st-meta' }, x.note, ' · ', refLink(x.r)), x.lang ? h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, x.lang) : null)
      : h('div', { class: 'th-card locked' }, h('div', { class: 'th-name' }, '?'), h('div', { class: 'st-meta' }, 'Not collected yet'))))),
  );
  return true;
}

// ---------- journal ----------
function journalPage(app, setHeader) {
  setHeader('My Reflections', '#/themes');
  const entries = THEMES.flatMap((t) => t.reflect.map((q, i) => ({ t, q, text: tst.note(`${t.id}:${i}`) }))).filter((e) => e.text);
  if (!entries.length) {
    add(app, h('div', { class: 'card' }, h('h3', {}, 'Nothing written yet'),
      h('p', { style: { margin: 0 } }, 'Each theme has a few optional questions to think over at the bottom of its page. What you write shows up here, and stays on this device.')));
    return true;
  }
  add(app, entries.map((e) => h('div', { class: 'card' },
    h('div', { class: 'sub-label' }, h('a', { href: `#/themes/t/${e.t.id}`, style: { color: 'var(--accent)' } }, `${e.t.icon} ${e.t.name}`)),
    h('div', { style: { fontWeight: 600, margin: '4px 0' } }, e.q),
    h('div', { class: 'th-written' }, e.text))));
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
  if (scope === 'names') {
    if (g !== namesGame) return false;
    return playStage(app, setHeader, { title: g.name, back: '#/themes/names', game: g, key: tst.gameKey('names', 'names'), ctx: () => ({ themes: THEMES }), extra: back('#/themes/names', 'Back to Names of God') });
  }
  if (scope === 'all') {
    if (!ALL_GAMES.includes(g) && g !== finalBoss) return false;
    return playStage(app, setHeader, {
      title: g === finalBoss || g.id === 'which' ? g.name : `${g.name}: Everything`, back: '#/themes', game: g, key: tst.gameKey('all', g.id),
      ctx: () => ({ themes: THEMES }), extra: back('#/themes', 'Back to Themes'),
    });
  }
  const t = themeById(scope);
  if (!t || !(THEME_GAMES.includes(g) || g === bossGame) || !available(g, [t])) return false;
  return playStage(app, setHeader, {
    title: g === bossGame ? `${t.name} Boss` : `${g.name} · ${t.name}`, back: `#/themes/t/${t.id}`, game: g, key: tst.gameKey(t.id, g.id),
    ctx: () => ({ themes: [t] }), extra: back(`#/themes/t/${t.id}`, `Back to ${t.name}`),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = tst.dueIds().map(itemById).filter(Boolean);
  if (practice || !due.length) {
    const studied = tst.seenIds().map(itemById).filter(Boolean);
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/themes', game: reviewGame, key: null, ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/themes');
    add(app, h('div', { class: 'card' }, h('h3', {}, tst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, tst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Anything you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/themes/review/practice' }, `Practice ${Math.min(10, studied.length)} things you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/themes', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15) }) });
}

// ---------- router ----------
export async function themesRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); themesRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 't') res = themePage(app, setHeader, b, rerender);
  else if (a === 'names') res = namesPage(app, setHeader, rerender);
  else if (a === 'journal') res = journalPage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/themes');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/themes' }, 'Back to Themes')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetThemes = () => tst.resetAll();
