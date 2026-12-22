// Story / Timeline screens. Routes (after #/story):
//   ''                     hub: the campaign of eras, cross-era games, tester mode
//   era/<id>               one era: summary, read first, the story in order, its games and Boss
//   timeline               every unlocked event, Creation to Revelation
//   play/<game>/<era>      Timeline Sort, Before or After?, What Happens Next?, Era Boss on one era
//   play/<game>/all        Which Era?, Where Does This Book Fit?, Whole Story Boss on the unlocked eras
//   review                 Daily Review (review/practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as sst from './store.js';
import { ERAS, EVENTS, eraById, eventById, chapterHref } from './data.js';
import { ERA_GAMES, CROSS_GAMES, boss as bossGame, finalBoss, review as reviewGame, gameById } from './games.js';
import { PROFILES, profile } from '../../data/people/all.js';

const unlocked = () => ERAS.filter((e) => sst.isUnlocked(ERAS, e.index));
const isOpen = (era) => sst.isUnlocked(ERAS, era.index);
const allCleared = () => ERAS.every((e) => sst.bossBest(e.id));
const finalOpen = () => allCleared() || sst.modOn();
const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = h.bind(null, 'span', { class: 'check' }, '✓');

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key events only, far apart', medium: 'Every event, closer together', hard: 'Every event, tight timing, tough choices' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}
function gameTile(href, g, key, name, desc, { locked = false, lockNote } = {}) {
  if (locked) {
    return h('div', { class: 'tile disabled' }, h('span', { class: 'icon' }, g.icon),
      h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, lockNote)), h('span', { class: 'end' }, '🔒'));
  }
  const best = levels.bestLevel(key);
  return h('a', { class: `tile ${best ? 'done' : ''}`, href },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, desc || g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? check() : '›'));
}
const statusBadge = (era) => { const s = sst.eraStatus(era.id); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Read the story in your own Bible.'), ' Each era lists the passages to read first. This game helps the order stick; it doesn\'t replace reading.');

// ---------- one event, as a row in a list ----------
function eventRow(e) {
  const href = chapterHref(e.r);
  const people = e.p.map(profile).filter(Boolean);
  return h('li', { class: `st-ev ${e.k ? 'key' : ''}` },
    h('div', {}, e.t, e.d ? [' ', h('span', { class: 'badge st-date' }, e.d)] : null),
    h('div', { class: 'st-meta' },
      href ? h('a', { class: 'ref', href }, e.r) : h('span', { class: 'ref' }, e.r),
      people.length ? [' · ', people.flatMap((p, i) => [i ? ', ' : '', h('a', { href: `#/people/p/${encodeURIComponent(p.id)}` }, p.name)])] : null));
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Story Mode', '#/');
  const open = unlocked();
  const cleared = ERAS.filter((e) => sst.bossBest(e.id)).length;
  const due = sst.dueIds().length;
  const nextEra = ERAS.find((e) => isOpen(e) && !sst.bossBest(e.id));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'The whole story, in order'), h('p', {}, `${ERAS.length} eras · ${EVENTS.length} events · Creation to New Creation`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${cleared}/${ERAS.length}`), h('span', {}, 'eras cleared')),
      h('div', {}, h('b', {}, open.length), h('span', {}, 'unlocked')),
      h('div', {}, h('b', {}, sst.inReview().length), h('span', {}, 'in review'))),
    sst.modOn() ? h('div', { class: 'note st-mod' }, '🔧 ', h('strong', {}, 'Tester mode is on.'), ' Every era is unlocked.') : null,
    h('a', { class: 'tile big daily', href: '#/story/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'event')} to review today` : sst.inReview().length ? 'Nothing due today. Nice work!' : 'Events you miss in any game show up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'The campaign'),
    h('div', { class: 'list' }, ERAS.map((e) => {
      if (!isOpen(e)) {
        return h('div', { class: 'tile disabled' }, h('span', { class: 'icon' }, e.icon),
          h('div', { class: 'body' }, h('div', { class: 'name' }, `${e.index + 1}. ${e.name}`), h('div', { class: 'sub' }, `Beat the ${ERAS[e.index - 1].name} Boss to unlock`)), h('span', { class: 'end' }, '🔒'));
      }
      const s = sst.eraStatus(e.id).key;
      return h('a', { class: `tile ${s !== 'open' ? 'done' : ''} ${e === nextEra ? 'next' : ''}`, href: `#/story/era/${e.id}` }, h('span', { class: 'icon' }, e.icon),
        h('div', { class: 'body' }, h('div', { class: 'name' }, `${e.index + 1}. ${e.name} `, statusBadge(e)), h('div', { class: 'sub' }, `${e.span} · ${e.events.length} events`)),
        h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
    })),
    h('div', { class: 'section-title' }, 'Across the eras you\'ve unlocked'),
    h('div', { class: 'list' },
      CROSS_GAMES.map((g) => gameTile(`#/story/play/${g.id}/all`, g, sst.gameKey('all', g.id), null, null, { locked: open.length < 2, lockNote: 'Unlocks with your second era' })),
      h('a', { class: 'tile', href: '#/story/timeline' }, h('span', { class: 'icon' }, '📜'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'The Full Timeline'), h('div', { class: 'sub' }, 'Every event you\'ve unlocked, in order')), h('span', { class: 'end' }, '›')),
      gameTile('#/story/play/final/all', finalBoss, sst.gameKey('all', 'final'), null, null, { locked: !finalOpen(), lockNote: 'Beat all 9 Era Bosses to unlock' })),
    readNote(),
    testerBox(rerender),
  );
}

// TEMPORARY tester mode (password "hello"). Remove with sst.modOn/setMod when Tucker is done testing.
function testerBox(rerender) {
  if (sst.modOn()) {
    return h('details', { class: 'more st-tester' }, h('summary', {}, '🔧 Tester mode'),
      h('div', { class: 'card' }, h('p', { style: { marginTop: 0 } }, 'Every era is unlocked for testing. Your real progress is still saved.'),
        h('button', { class: 'btn secondary', onclick: () => { sst.setMod(false); rerender(); } }, 'Turn tester mode off')));
  }
  const input = h('input', { class: 'answer', type: 'password', placeholder: 'Password', autocomplete: 'off' });
  const msg = h('div', { class: 'levels-hint' });
  const go = () => {
    if (input.value.trim().toLowerCase() === sst.TESTER_PASSWORD) { sst.setMod(true); rerender(); } else { msg.textContent = 'That\'s not it.'; input.value = ''; }
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  return h('details', { class: 'more st-tester' }, h('summary', {}, '🔧 Tester mode'),
    h('div', { class: 'card' }, input, h('button', { class: 'btn secondary', style: { marginTop: '10px' }, onclick: go }, 'Unlock everything'), msg));
}

// ---------- one era ----------
function lockedPage(app, setHeader, era) {
  setHeader(era.name, '#/story');
  add(app, h('div', { class: 'note' }, '🔒 ', h('strong', {}, `${era.name} is locked.`), ` Beat the ${ERAS[era.index - 1].name} Boss to unlock it.`),
    h('a', { class: 'btn', href: `#/story/era/${ERAS[era.index - 1].id}` }, `Go to ${ERAS[era.index - 1].name}`));
  return true;
}
function eraPage(app, setHeader, id, rerender) {
  const era = eraById(id);
  if (!era) return false;
  if (!isOpen(era)) return lockedPage(app, setHeader, era);
  setHeader(era.name, '#/story');
  const nextEra = ERAS[era.index + 1];
  const people = PROFILES.filter((p) => p.era === era.id);
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${era.icon} ${era.name} `, statusBadge(era)), h('p', {}, `Era ${era.index + 1} of ${ERAS.length} · ${era.span}`)),
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, era.intro)),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Read first'),
      h('ul', { class: 'tight' }, era.read.map(([what, r]) => { const href = chapterHref(r); return h('li', {}, `${what}: `, href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r)); }))),
    h('details', { class: 'more' }, h('summary', {}, `The story in order · ${plural(era.events.length, 'event')}`),
      h('div', { class: 'card' }, h('div', { class: 'levels-hint', style: { margin: '0 0 6px' } }, 'Bold = key event (used on Easy). Dates are approximate.'),
        h('ol', { class: 'st-list' }, era.events.map(eventRow)))),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      ERA_GAMES.map((g) => gameTile(`#/story/play/${g.id}/${era.id}`, g, sst.gameKey(era.id, g.id))),
      gameTile(`#/story/play/boss/${era.id}`, bossGame, sst.gameKey(era.id, 'boss'), `${era.name} Boss`,
        sst.bossBest(era.id) ? (nextEra ? `Beaten! ${nextEra.name} is unlocked` : 'Beaten! The Whole Story Boss awaits') : (nextEra ? `Beat it to unlock ${nextEra.name}` : 'Beat it to finish the campaign'))),
    people.length ? h('div', { class: 'note' }, '👤 Meet the people of this era in ', h('a', { href: `#/people/era/${era.id}` }, 'Bible Characters'), '.') : null,
  );
  return true;
}

// ---------- the full timeline ----------
function timelinePage(app, setHeader) {
  setHeader('The Full Timeline', '#/story');
  add(app, h('div', { class: 'note' }, 'Every era you\'ve unlocked, in order. Bold events are the key ones. Dates are approximate and only shown where scholars mostly agree.'));
  for (const era of ERAS) {
    if (!isOpen(era)) {
      add(app, h('div', { class: 'section-title' }, `🔒 ${era.name}`));
      continue;
    }
    add(app, h('div', { class: 'section-title' }, `${era.icon} ${era.name}`),
      h('div', { class: 'card' }, h('ol', { class: 'st-list', start: String(era.events[0].n + 1) }, era.events.map(eventRow))));
  }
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
  if (scope === 'all') {
    if (!CROSS_GAMES.includes(g) && g !== finalBoss) return false;
    const open = unlocked();
    if (g === finalBoss ? !finalOpen() : open.length < 2) {
      setHeader(g.name, '#/story');
      add(app, h('div', { class: 'note' }, '🔒 ', g === finalBoss ? 'Beat all 9 Era Bosses to unlock the Whole Story Boss.' : 'This unlocks once you have two eras open.'));
      return true;
    }
    return playStage(app, setHeader, {
      title: g.name, back: '#/story', game: g, key: sst.gameKey('all', g.id),
      ctx: () => ({ eras: g === finalBoss ? ERAS : open, people: PROFILES }),
      extra: () => [h('a', { class: 'btn secondary', href: '#/story' }, 'Back to Story Mode')],
    });
  }
  const era = eraById(scope);
  if (!era || !(ERA_GAMES.includes(g) || g === bossGame)) return false;
  if (!isOpen(era)) return lockedPage(app, setHeader, era);
  const nextEra = ERAS[era.index + 1];
  return playStage(app, setHeader, {
    title: `${g === bossGame ? `${era.name} Boss` : `${g.name} · ${era.name}`}`, back: `#/story/era/${era.id}`, game: g, key: sst.gameKey(era.id, g.id),
    ctx: () => ({ eras: [era], people: PROFILES }),
    extra: (res) => [
      g === bossGame && res.passed && nextEra ? h('a', { class: 'btn', href: `#/story/era/${nextEra.id}` }, `🔓 On to ${nextEra.name} ›`) : null,
      g === bossGame && res.passed && !nextEra ? h('a', { class: 'btn', href: '#/story/play/final/all' }, '👑 Try the Whole Story Boss ›') : null,
      h('a', { class: 'btn secondary', href: `#/story/era/${era.id}` }, `Back to ${era.name}`),
    ],
  });
}

function reviewPage(app, setHeader, practice = false) {
  const open = unlocked();
  const openIds = new Set(open.map((e) => e.id));
  const due = sst.dueIds().map(eventById).filter((e) => e && openIds.has(e.era));
  if (practice || !due.length) {
    const studied = sst.seenIds().map(eventById).filter((e) => e && openIds.has(e.era));
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/story', game: reviewGame, key: null, ctx: () => ({ events: sample(studied, Math.min(10, studied.length)), eras: open, reviewing: false }) });
    }
    setHeader('Daily Review', '#/story');
    add(app, h('div', { class: 'card' }, h('h3', {}, sst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, sst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Any event you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/story/review/practice' }, `Practice ${Math.min(10, studied.length)} events you've studied`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/story', game: reviewGame, key: null, ctx: () => ({ events: due.slice(0, 15), eras: open }) });
}

// ---------- router ----------
export async function storyRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); storyRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'era') res = eraPage(app, setHeader, b, rerender);
  else if (a === 'timeline') timelinePage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/story');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/story' }, 'Back to Story Mode')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetStory = () => sst.resetAll();
