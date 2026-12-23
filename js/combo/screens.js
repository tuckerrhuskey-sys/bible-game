// Combo screens: the Old and New Testaments together. Routes (after #/books/combo):
//   ''            hub: progress, what's in the mix, games, Boss, Daily Review
//   list          all 66 books in one searchable list
//   pick          choose which books are in the mix
//   play/<game>   a game
//   review        Daily Review
import { h, add, plural } from '../util.js';
import * as levels from '../store.js';
import * as cst from './store.js';
import { CHAPTER_GAMES } from '../games/index.js';
import { BOOKS, SECTIONS, bookById } from './data.js';
import { MIX_GAMES, LIBRARY_GAMES, boss, review as reviewGame, gameById } from './games.js';

const HOME = '#/books/combo';
const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const TOTAL_CHAPTERS = BOOKS.reduce((n, b) => n + b.chapters, 0);

// Every chapter of every book has all of the chapter games (scripts/check_combo.mjs makes sure),
// so progress can be counted without loading the books.
function bookProgress(b) {
  let complete = 0, started = 0;
  for (let n = 1; n <= b.chapters; n++) {
    const done = CHAPTER_GAMES.filter((g) => levels.isDone(levels.chapterKey(b.id, n, g.id))).length;
    if (done === CHAPTER_GAMES.length) complete++;
    else if (done) started++;
  }
  return { complete, started, finished: complete === b.chapters };
}

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Well-known facts, easier choices', medium: 'More detail, closer choices', hard: 'Tough questions, typed answers' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}
function gameTile(g, key) {
  const best = key && levels.bestLevel(key);
  return h('a', { class: `tile ${best ? 'done' : ''}`, href: `${HOME}/play/${g.id}` },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, g.name), h('div', { class: 'sub' }, g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? check() : '›'));
}
const chips = (options, current, onPick) => h('div', { class: 'mp-chips' }, options.map(([id, label]) =>
  h('button', { class: `mp-chip ${id === current ? 'on' : ''}`, 'aria-pressed': String(id === current), onclick: () => onPick(id) }, label)));

// ---------- hub ----------
// Results count toward checkmarks for the whole Bible and for "What I've studied". Hand-picked books
// change too much for a checkmark to mean anything.
const mixKey = (scope, g) => (scope.kind === 'pick' ? null : cst.gameKey(scope.kind, g.id));

function mixPicker(scope, rerender) {
  const mine = Object.values(cst.studied()).reduce((n, c) => n + c.length, 0);
  const text = {
    all: 'Questions come from all 66 books, half from each testament.',
    mine: mine ? `Questions come only from the ${plural(mine, 'chapter')} where you've beaten a game.` : 'Beat any chapter game in Books of the Bible and that chapter joins this mix.',
    pick: scope.books.length ? `In the mix: ${scope.books.length > 6 ? plural(scope.books.length, 'book') : scope.books.map((id) => bookById(id).name).join(', ')}.` : 'No books picked yet.',
  }[scope.kind];
  return [
    chips([['all', 'Whole Bible'], ['mine', 'What I\'ve studied'], ['pick', 'Pick books']], scope.kind, (kind) => {
      cst.setScope(kind);
      if (kind === 'pick' && !scope.books.length) location.hash = `${HOME}/pick`;
      else rerender();
    }),
    h('div', { class: 'levels-hint', style: { margin: '0 0 10px' } }, text, ' ', scope.kind === 'pick' ? h('a', { class: 'ref', href: `${HOME}/pick` }, 'Change books') : null),
  ];
}

function hub(app, setHeader, rerender) {
  setHeader('Old + New Combo', '#/books');
  const progress = BOOKS.map(bookProgress);
  const chapters = progress.reduce((n, p) => n + p.complete, 0);
  const finished = progress.filter((p) => p.finished).length;
  const due = cst.dueIds().length;
  const scope = cst.getScope();
  const bossBest = levels.bestLevel(cst.gameKey('all', 'boss'));
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'The whole Bible together'), h('p', {}, 'Old and New Testament, mixed')),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${finished}/${BOOKS.length}`), h('span', {}, 'books done')),
      h('div', {}, h('b', {}, `${chapters}/${TOTAL_CHAPTERS}`), h('span', {}, 'chapters done')),
      h('div', {}, h('b', {}, cst.inReview().length), h('span', {}, 'in review'))),
    h('div', { class: 'list' },
      h('a', { class: 'tile big', href: `${HOME}/list` }, h('span', { class: 'icon' }, '📖'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'All 66 Books'), h('div', { class: 'sub' }, 'Search and open any book, Genesis to Revelation'), bar(chapters / TOTAL_CHAPTERS)), h('span', { class: 'end' }, '›')),
      h('a', { class: 'tile big daily', href: `${HOME}/review` }, h('span', { class: 'icon' }, '📅'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'question')} to review today` : cst.inReview().length ? 'Nothing due today. Nice work!' : 'Questions you miss in Combo show up here')),
        h('span', { class: 'end' }, due ? '›' : check()))),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Mixed trivia'),
    mixPicker(scope, rerender),
    h('div', { class: 'list' }, MIX_GAMES.map((g) => gameTile(g, mixKey(scope, g)))),
    h('div', { class: 'section-title' }, 'Know your Bible'),
    h('div', { class: 'list' }, LIBRARY_GAMES.map((g) => gameTile(g, cst.gameKey('all', g.id)))),
    h('div', { class: 'section-title' }, 'Final test'),
    h('a', { class: `tile big ${bossBest ? 'done' : ''}`, href: `${HOME}/play/boss` }, h('span', { class: 'icon' }, boss.icon),
      h('div', { class: 'body' }, h('div', { class: 'name' }, boss.name), h('div', { class: 'sub' }, boss.desc),
        bossBest ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[bossBest]}`) : null),
      h('span', { class: 'end' }, bossBest === 'medium' || bossBest === 'hard' ? '🏆' : bossBest ? check() : '›')),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Read it in your own Bible first.'), ' These games mix up what you\'ve read to help it stick. They don\'t replace reading.'),
  );
}

// ---------- all 66 books ----------
const view = { filter: 'all', search: '' }; // remembered while the app is open
const FILTERS = [['all', 'All'], ['OT', 'Old'], ['NT', 'New'], ['started', 'In progress'], ['done', 'Finished'], ['new', 'Not started']];
const eachSection = (fn) => ['OT', 'NT'].flatMap((t) => SECTIONS[t].map((s) => fn(t, s, BOOKS.filter((b) => b.testament === t && b.section === s))));
const sectionName = (t, s) => `${t === 'OT' ? 'Old' : 'New'} · ${s}`;

function listPage(app, setHeader) {
  setHeader('All 66 Books', HOME);
  const progress = new Map(BOOKS.map((b) => [b.id, bookProgress(b)]));
  const matches = (b) => {
    const p = progress.get(b.id), begun = p.complete || p.started;
    const inFilter = { all: true, OT: b.testament === 'OT', NT: b.testament === 'NT', started: begun && !p.finished, done: p.finished, new: !begun }[view.filter];
    return inFilter && b.name.toLowerCase().includes(view.search.trim().toLowerCase());
  };
  const results = h('div');
  const chipRow = h('div');
  const draw = () => {
    chipRow.replaceChildren(chips(FILTERS, view.filter, (id) => { view.filter = id; draw(); }));
    results.replaceChildren();
    eachSection((t, s, books) => {
      const shown = books.filter(matches);
      if (!shown.length) return;
      add(results, h('div', { class: 'section-title' }, `${sectionName(t, s)} · ${shown.length}`),
        h('div', { class: 'list' }, shown.map((b) => {
          const p = progress.get(b.id);
          return h('a', { class: `tile ${p.finished ? 'done' : ''}`, href: `#/book/${b.id}` },
            h('div', { class: 'body' }, h('div', { class: 'name' }, b.name),
              h('div', { class: 'sub' }, `${plural(b.chapters, 'chapter')} · ${p.complete} done${p.started ? ` · ${p.started} started` : ''}`), bar(p.complete / b.chapters)),
            h('span', { class: 'end' }, p.finished ? check() : '›'));
        })));
    });
    if (!results.children.length) add(results, h('div', { class: 'note' }, 'No books match.'));
  };
  const search = h('input', { class: 'answer', type: 'search', placeholder: 'Search books', 'aria-label': 'Search books', autocomplete: 'off', value: view.search });
  search.addEventListener('input', () => { view.search = search.value; draw(); });
  add(app, search, chipRow, results);
  draw();
}

// ---------- pick books ----------
function pickPage(app, setHeader) {
  setHeader('Pick Books', HOME);
  const chosen = new Set(cst.getScope().books);
  const count = h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } });
  const body = h('div');
  const done = h('a', { class: 'btn', href: HOME });
  const draw = () => {
    // Saved in Bible order as you tap, so leaving the page by any route keeps it.
    cst.setScope('pick', BOOKS.filter((b) => chosen.has(b.id)).map((b) => b.id));
    count.textContent = chosen.size ? `${plural(chosen.size, 'book')} picked` : 'Tap the books you want questions from.';
    done.textContent = chosen.size ? `Use ${plural(chosen.size, 'book')}` : 'Back to Combo';
    body.replaceChildren(...eachSection((t, s, books) => {
      const all = books.every((b) => chosen.has(b.id));
      return h('div', {},
        h('div', { class: 'section-title cb-head' }, sectionName(t, s),
          h('button', { class: 'cb-all', onclick: () => { books.forEach((b) => (all ? chosen.delete(b.id) : chosen.add(b.id))); draw(); } }, all ? 'Clear' : 'Pick all')),
        h('div', { class: 'cb-wrap' }, books.map((b) => h('button', {
          class: `mp-chip ${chosen.has(b.id) ? 'on' : ''}`, 'aria-pressed': String(chosen.has(b.id)),
          onclick: () => { if (!chosen.delete(b.id)) chosen.add(b.id); draw(); },
        }, b.name))));
    }));
  };
  draw();
  add(app, count, body, h('div', { class: 'cb-done' }, done));
}

// ---------- playing ----------
function resultView(stage, res, onAgain) {
  const pct = res.total ? Math.round((res.score / res.total) * 100) : 0;
  add(stage, h('div', { class: 'result' },
    h('div', { class: 'score' }, res.total ? `${res.score}/${res.total}` : res.passed ? '✓' : '…'),
    h('div', { class: 'msg' }, res.passed ? `Beaten on ${levels.LEVEL_NAMES[levels.getLevel()]}!` : `${res.total ? `${pct}%. ` : ''}Not quite. Try again!`),
    res.note ? h('div', { class: 'msg' }, res.note) : null),
  res.review?.length ? h('details', { class: 'more' }, h('summary', {}, 'Review what you missed'), h('div', { class: 'card' }, res.review)) : null,
  h('button', { class: 'btn', onclick: onAgain }, '↻ Play again'),
  h('a', { class: 'btn secondary', href: HOME }, 'Back to Combo'));
}
// key: () => where to save the result, or null for none.
function playStage(app, setHeader, { game, key, ctx, empty, again = true }) {
  const level = levels.getLevel();
  setHeader(game.name, HOME);
  add(app, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${levels.LEVEL_NAMES[level]} level · change it on the Combo page`));
  const stage = h('div');
  add(app, stage);
  let left = false;
  const start = async () => {
    stage.replaceChildren(h('div', { class: 'note' }, 'Shuffling questions…'));
    let pack;
    try { pack = await game.prep({ level, ...ctx() }); } catch (err) {
      console.error(err);
      if (!left) stage.replaceChildren(h('div', { class: 'note' }, 'Couldn\'t load those questions. Check your connection. '), h('button', { class: 'btn', onclick: start }, 'Try again'));
      return;
    }
    if (left) return;
    stage.replaceChildren();
    if (!pack) { add(stage, empty || h('div', { class: 'note' }, 'There isn\'t enough in this mix for this game yet. ', h('a', { href: HOME }, 'Change the mix'))); return; }
    game.run(stage, pack, (res) => {
      if (left) return;
      if (key) levels.record(key, res);
      stage.replaceChildren();
      if (again) resultView(stage, res, start);
      else {
        add(stage, h('div', { class: 'result' }, h('div', { class: 'score' }, `${res.score}/${res.total}`), h('div', { class: 'msg' }, 'Review done. Questions you got right come back later; missed ones come back tomorrow.')),
          res.review?.length ? h('div', { class: 'card' }, h('h3', {}, 'Look these up again'), res.review) : null,
          cst.dueIds().length ? h('button', { class: 'btn', onclick: start }, `Keep going · ${cst.dueIds().length} left`) : null,
          h('a', { class: 'btn secondary', href: HOME }, 'Back to Combo'));
      }
      window.scrollTo(0, 0);
    });
  };
  start();
  return () => { left = true; stage._cleanup?.(); };
}

function play(app, setHeader, id) {
  const game = gameById(id);
  if (!game) return false;
  const mix = MIX_GAMES.includes(game);
  const scope = mix ? cst.getScope() : { kind: 'all' };
  return playStage(app, setHeader, { game, key: mix ? mixKey(scope, game) : cst.gameKey('all', game.id), ctx: () => ({ allowed: cst.chaptersIn(scope) }) });
}
function reviewPage(app, setHeader) {
  const caughtUp = h('div', { class: 'card' }, h('h3', {}, cst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
    h('p', { style: { margin: 0 } }, cst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Any question you miss in Combo comes back here the next day, then less and less often as you get it right.'));
  return playStage(app, setHeader, { game: reviewGame, key: null, ctx: () => ({ ids: cst.dueIds() }), empty: caughtUp, again: false });
}

// ---------- router ----------
export async function comboRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); hub(app, setHeader, rerender); window.scrollTo(0, y); };
  const [a, b] = parts.map(decodeURIComponent);
  let res;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'list') listPage(app, setHeader);
  else if (a === 'pick') pickPage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader);
  else if (a === 'play') res = play(app, setHeader, b);
  else res = false;
  if (res === false) {
    setHeader('Not found', HOME);
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: HOME }, 'Back to Combo')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetCombo = () => cst.resetAll();
