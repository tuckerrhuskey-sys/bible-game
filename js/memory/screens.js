// Verse Memory screens. Routes (after #/memory):
//   ''                 hub
//   daily              Daily Verse: your review queue (or a verse of the day)
//   pack/<id>          a starter pack
//   books, book/<id>   key verses by book
//   mine               verses you've added
//   v/<id>             one verse: learning steps + games
//   v/<id>/<game>      play a game on that verse
//   play/<game>        play a game on a mix of verses
import { h, add, plural, pick, shuffle } from '../util.js';
import * as levels from '../store.js';
import { BOOKS, SECTIONS, bookById } from '../../data/books.js';
import * as mem from './store.js';
import { PACKS, packById, keyVersesFor, itemById, allItems, isPassage, STARTER, VERSE_TRANSLATION } from './data.js';
import { GAMES, gameById, VERSE_GAMES, chain, finishIt, missing, blackout, boss, builder } from './games.js';

const enc = (id) => encodeURIComponent(id);
const stepsFor = (item) => (isPassage(item) ? mem.PASSAGE_STEPS : mem.LEARN_STEPS);
const statusOf = (item) => mem.status(item.id, stepsFor(item));
const statusBadge = (item) => { const s = statusOf(item); return s.key === 'none' ? null : h('span', { class: `badge mem-${s.key}` }, s.label); };

// Your verses, or the famous starter verses if you haven't added enough yet.
function myItems() { return mem.allIds().map(itemById).filter(Boolean); }
function poolFor(game) {
  const mine = myItems().filter((x) => !isPassage(x) || game.kind !== 'pool');
  if (mine.length >= 6) return { items: mine, label: 'your verses' };
  const seen = new Set(mine.map((x) => x.id));
  return { items: [...mine, ...STARTER().filter((x) => !seen.has(x.id))], label: mine.length ? 'your verses + famous verses' : 'famous verses' };
}

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'More time, more help, tap your answers', medium: 'Less time, trickier choices', hard: 'Short timers, typed answers, no hints' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}

const tile = (href, icon, name, sub, end) => h('a', { class: 'tile', href },
  h('span', { class: 'icon' }, icon), h('div', { class: 'body' }, h('div', { class: 'name' }, name), sub ? h('div', { class: 'sub' }, sub) : null), h('span', { class: 'end' }, end ?? '›'));

function verseRow(item) {
  const s = statusOf(item);
  const preview = item.text.length > 110 ? item.text.slice(0, 105) + '…' : item.text;
  return h('a', { class: `tile ${s.key === 'mastered' || s.key === 'memorized' ? 'done' : ''}`, href: `#/memory/v/${enc(item.id)}` },
    h('div', { class: 'body' }, h('div', { class: 'name' }, item.label, ' ', statusBadge(item)), h('div', { class: 'sub' }, preview)),
    h('span', { class: 'end' }, s.key === 'mastered' ? '👑' : s.key === 'memorized' ? h('span', { class: 'check' }, '✓') : '›'));
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Verse Memory', '#/');
  const c = mem.counts();
  const st = mem.streak();
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Hide it in your heart'),
      h('p', {}, `${plural(c.memorized, 'verse')} memorized · ${plural(c.total, 'verse')} added`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `🔥 ${st.count}`), h('span', {}, 'day streak')),
      h('div', {}, h('b', {}, c.due), h('span', {}, 'due today')),
      h('div', {}, h('b', {}, `👑 ${c.mastered}`), h('span', {}, 'mastered'))),
    h('a', { class: 'tile big daily', href: '#/memory/daily' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Verse'),
        h('div', { class: 'sub' }, c.due ? `${plural(c.due, 'verse')} to review today` : st.doneToday ? 'Done for today. Nice work!' : c.learned ? 'Nothing due. Learn a new verse today' : 'Start your streak with a verse of the day')),
      h('span', { class: 'end' }, st.doneToday && !c.due ? h('span', { class: 'check' }, '✓') : '›')),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      tile('#/memory/play/builder', builder.icon, builder.name, builder.desc),
      tile('#/memory/play/missing', missing.icon, missing.name, missing.desc),
      tile('#/memory/play/rush', '⏱️', 'Reference Rush', `60 seconds: which reference is this verse?${mem.best('rush') ? ` Best: ${mem.best('rush')}` : ''}`),
      tile('#/memory/play/finish', finishIt.icon, finishIt.name, finishIt.desc),
      tile('#/memory/pack/passages', chain.icon, chain.name, 'Pick a passage, then say what comes next'),
      tile('#/memory/play/blackout', blackout.icon, blackout.name, blackout.desc),
      tile('#/memory/play/context', '🧭', 'Context Check', 'Which book, what\'s going on, who said it, and to whom'),
      tile('#/memory/boss', boss.icon, boss.name, boss.desc)),
    h('div', { class: 'section-title' }, 'Pick verses to learn'),
    h('div', { class: 'list' },
      c.total ? tile('#/memory/mine', '💛', 'My verses', `${c.learning} learning · ${c.learned} in review`) : null,
      PACKS.map((p) => {
        const done = p.items.filter((x) => ['memorized', 'mastered'].includes(statusOf(x).key)).length;
        return tile(`#/memory/pack/${p.id}`, p.icon, p.name, `${p.desc} · ${done}/${p.items.length}`);
      }),
      tile('#/memory/books', '📚', 'Key verses by book', 'One key verse from every chapter, all 66 books')),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Learn verses in context.'), ' Read the chapter around a verse in your own Bible before memorizing it. Verses here are in the ', VERSE_TRANSLATION, ' (public domain).'),
  );
}

// ---------- lists ----------
function packPage(app, setHeader, id) {
  const p = packById(id);
  if (!p) return false;
  setHeader(p.name, '#/memory');
  add(app, h('div', { class: 'note' }, p.desc, '.'), h('div', { class: 'list' }, p.items.map(verseRow)));
  return true;
}
function bossPicker(app, setHeader) {
  setHeader('Boss Recall', '#/memory');
  const mine = myItems();
  add(app, h('div', { class: 'note' }, 'Type a whole verse or passage from memory. Pass on Medium or Hard without a hint to earn 👑 Mastered.'));
  if (mine.length) add(app, h('div', { class: 'section-title' }, 'My verses'), h('div', { class: 'list' }, mine.map((x) => bossRow(x))));
  add(app, h('div', { class: 'section-title' }, 'Passages'), h('div', { class: 'list' }, packById('passages').items.filter((x) => !mem.has(x.id)).map((x) => bossRow(x))));
}
const bossRow = (item) => h('a', { class: 'tile', href: `#/memory/v/${enc(item.id)}/recall` },
  h('div', { class: 'body' }, h('div', { class: 'name' }, item.label, ' ', statusBadge(item)), h('div', { class: 'sub' }, plural(item.text.split(' ').length, 'word'))), h('span', { class: 'end' }, mem.get(item.id)?.mastered ? '👑' : '›'));

function mine(app, setHeader) {
  setHeader('My verses', '#/memory');
  const items = myItems();
  if (!items.length) { add(app, h('div', { class: 'note' }, 'You haven\'t added any verses yet. Open a verse and tap "Start learning".')); return; }
  const groups = [['Due for review', items.filter((x) => mem.isDue(mem.get(x.id)))], ['Learning', items.filter((x) => mem.get(x.id).box === 0)],
    ['In review', items.filter((x) => mem.get(x.id).box >= 1 && !mem.isDue(mem.get(x.id)))]];
  for (const [name, list] of groups) if (list.length) add(app, h('div', { class: 'section-title' }, `${name} · ${list.length}`), h('div', { class: 'list' }, list.map(verseRow)));
}
function books(app, setHeader) {
  setHeader('Key verses by book', '#/memory');
  for (const t of ['OT', 'NT']) for (const sec of SECTIONS[t]) {
    const bs = BOOKS.filter((b) => b.testament === t && b.section === sec);
    add(app, h('div', { class: 'section-title' }, sec), h('div', { class: 'list' }, bs.map((b) => {
      const vs = keyVersesFor(b.id);
      const done = vs.filter((x) => ['memorized', 'mastered'].includes(statusOf(x).key)).length;
      const added = vs.filter((x) => mem.has(x.id)).length;
      return h('a', { class: `tile ${vs.length && done === vs.length ? 'done' : ''}`, href: `#/memory/book/${b.id}` },
        h('div', { class: 'body' }, h('div', { class: 'name' }, b.name), h('div', { class: 'sub' }, `${plural(vs.length, 'key verse')}${added ? ` · ${added} added · ${done} memorized` : ''}`),
          added ? h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round((done / vs.length) * 100)}%` } })) : null),
        h('span', { class: 'end' }, '›'));
    })));
  }
}
function bookVerses(app, setHeader, id) {
  const b = bookById(id);
  if (!b) return false;
  setHeader(`${b.name} key verses`, '#/memory/books');
  add(app, h('div', { class: 'note' }, 'One key verse from each chapter. Some chapters (lists, genealogies) have verses that are better for knowing than memorizing, so pick the ones that speak to you.'),
    h('div', { class: 'list' }, keyVersesFor(id).map(verseRow)));
  return true;
}

// ---------- one verse ----------
function versePage(app, setHeader, item, rerender) {
  const back = item.pack ? `#/memory/pack/${item.pack}` : `#/memory/book/${item.bookId}`;
  setHeader(item.label, back);
  const v = mem.get(item.id);
  const steps = stepsFor(item);
  const s = statusOf(item);
  add(app,
    h('div', { class: 'verse' }, isPassage(item) ? item.lines.map((l) => [h('sup', {}, l.v), ' ', l.t, ' ']) : item.text),
    h('div', { class: 'mem-ref' }, item.label, ' ', statusBadge(item), h('span', { class: 'translation' }, ` · ${VERSE_TRANSLATION}`)),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, `Read ${item.book.name} ${item.ch} in your Bible`), ' so you know the story around this verse.'),
  );
  if (!v) {
    add(app, h('button', { class: 'btn', onclick: () => { mem.add(item.id); rerender(); } }, '💛 Start learning this verse'));
  } else if (v.box === 0) {
    const next = mem.nextStep(item.id, steps);
    add(app, h('div', { class: 'section-title' }, 'Learn it step by step'),
      h('div', { class: 'list' }, steps.map((id, i) => {
        const g = gameById(id);
        const done = !!v.learn[id];
        return h('a', { class: `tile ${done ? 'done' : ''} ${id === next ? 'next' : ''}`, href: `#/memory/v/${enc(item.id)}/${id}` },
          h('span', { class: 'icon' }, g.icon), h('div', { class: 'body' }, h('div', { class: 'name' }, `${i + 1}. ${g.name}`), h('div', { class: 'sub' }, g.desc)),
          h('span', { class: 'end' }, done ? h('span', { class: 'check' }, '✓') : '›'));
      })),
      h('div', { class: 'levels-hint', style: { marginTop: '8px' } }, 'Finish every step and the verse moves into your daily review.'));
  } else {
    const days = mem.daysUntilDue(item.id);
    add(app, h('div', { class: 'card' }, h('h3', {}, s.key === 'mastered' ? '👑 Mastered' : s.key === 'memorized' ? '✓ Memorized' : '✓ Learned'),
      h('p', { style: { margin: 0 } }, days === 0 ? 'Due for review today.' : `Next review in ${plural(days, 'day')}.`, ` Reviewed ${plural(v.reviews, 'time')}.`),
      !v.mastered ? h('p', { class: 'sub', style: { marginBottom: 0 } }, 'Beat Boss Recall on Medium or Hard with no hints to master it.') : null));
  }
  const others = [...(isPassage(item) ? [chain] : []), ...VERSE_GAMES];
  add(app, levelPicker(rerender), h('div', { class: 'section-title' }, 'Play with this verse'),
    h('div', { class: 'list' }, others.map((g) => tile(`#/memory/v/${enc(item.id)}/${g.id}`, g.icon, g.name, g.desc))));
  if (v) add(app, h('button', { class: 'btn secondary', style: { marginTop: '16px' }, onclick: (e) => {
    const b = e.currentTarget;
    if (b.dataset.armed) { mem.remove(item.id); rerender(); return; }
    b.dataset.armed = '1'; b.textContent = 'Tap again to remove it and its progress';
  } }, 'Remove from my verses'));
  return true;
}

// ---------- playing ----------
function resultView(stage, res, { onAgain, extra = [] }) {
  const pct = res.total ? Math.round((res.score / res.total) * 100) : 0;
  add(stage, h('div', { class: 'result' },
    h('div', { class: 'score' }, res.rush ? res.score : `${res.score}/${res.total}`),
    h('div', { class: 'msg' }, res.passed ? `${res.rush ? '' : `${pct}%. `}Beaten on ${levels.LEVEL_NAMES[levels.getLevel()]}!` : `${res.rush ? '' : `${pct}%. `}Not quite. Try again!`),
    res.note ? h('div', { class: 'msg' }, res.note) : null),
  res.review?.length ? h('div', { class: 'card' }, h('h3', {}, 'Review these'), res.review) : null,
  h('button', { class: 'btn', onclick: onAgain }, '↻ Play again'), extra);
}

function playVerse(app, setHeader, item, game) {
  const level = levels.getLevel();
  const steps = stepsFor(item);
  const learning = mem.get(item.id)?.box === 0 && steps.includes(game.id);
  setHeader(`${game.name}`, `#/memory/v/${enc(item.id)}`);
  add(app, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${levels.LEVEL_NAMES[level]} level${learning ? ` · learning step ${steps.indexOf(game.id) + 1} of ${steps.length}` : ''}`));
  const stage = h('div');
  add(app, stage);
  const start = () => {
    stage._cleanup?.(); stage._cleanup = null;
    stage.replaceChildren();
    const gameStage = h('div');
    add(stage, gameStage);
    game.run(gameStage, { item, level, items: poolFor(game).items }, (res) => {
      gameStage._cleanup?.();
      const extra = [];
      if (mem.has(item.id) && steps.includes(game.id)) {
        const before = mem.get(item.id).box;
        const v = mem.markStep(item.id, game.id, res.passed, steps);
        if (res.passed) mem.finishDay();
        if (before === 0 && v.box >= 1) extra.push(h('div', { class: 'note' }, '🎉 Learned! It\'s now in your Daily Verse review. Come back tomorrow to keep it.'));
        const next = v.box === 0 ? mem.nextStep(item.id, steps) : null;
        if (res.passed && next) extra.push(h('a', { class: 'btn secondary', href: `#/memory/v/${enc(item.id)}/${next}` }, `Next step: ${gameById(next).name} ›`));
      }
      if (game.id === 'recall' && res.passed && level !== 'easy' && !res.usedHint) { mem.setMastered(item.id); mem.finishDay(); }
      extra.push(h('a', { class: 'btn secondary', href: `#/memory/v/${enc(item.id)}` }, `Back to ${item.label}`));
      if (res.keep) { add(gameStage, h('div', { style: { marginTop: '12px' } })); add(gameStage, ...resultBits(res, start, extra)); return; }
      stage.replaceChildren();
      resultView(stage, res, { onAgain: start, extra });
    });
  };
  start();
  return () => stage._cleanup?.();
}
// Boss Recall keeps its colored answer on screen, so its result goes underneath.
function resultBits(res, again, extra) {
  return [res.note ? h('div', { class: 'note' }, res.note) : null, h('button', { class: 'btn', onclick: again }, '↻ Try again'), extra];
}

function playPool(app, setHeader, game) {
  const level = levels.getLevel();
  setHeader(game.name, '#/memory');
  const stage = h('div');
  add(app, stage);
  const start = () => {
    stage._cleanup?.(); stage._cleanup = null;
    stage.replaceChildren();
    const { items, label } = poolFor(game);
    const gameStage = h('div');
    add(stage, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${levels.LEVEL_NAMES[level]} level · using ${label}`), gameStage);
    // Single-verse games pick a random verse; mix games use the whole pool.
    const single = game.kind === 'verse' && !['finish', 'context'].includes(game.id);
    const item = single ? pick(items) : null;
    game.run(gameStage, { item, items, level }, (res) => {
      gameStage._cleanup?.();
      const extra = [];
      if (game.id === 'rush' && mem.setBest('rush', res.score)) extra.unshift(h('div', { class: 'note' }, `🏆 New best: ${res.score}!`));
      if (item) extra.push(h('a', { class: 'btn secondary', href: `#/memory/v/${enc(item.id)}` }, `Open ${item.label}`));
      extra.push(h('a', { class: 'btn secondary', href: '#/memory' }, 'Back to Verse Memory'));
      stage.replaceChildren();
      resultView(stage, res, { onAgain: start, extra });
    });
  };
  start();
  return () => stage._cleanup?.();
}

// ---------- Daily Verse ----------
function verseOfDay() {
  const list = STARTER().filter((x) => !mem.has(x.id));
  if (!list.length) return null;
  const d = mem.today();
  let n = 0;
  for (const ch of d) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return list[n % list.length];
}

function daily(app, setHeader) {
  setHeader('Daily Verse', '#/memory');
  const level = levels.getLevel();
  const cap = { easy: 5, medium: 10, hard: 20 }[level];
  const queue = mem.dueIds().slice(0, cap).map(itemById).filter(Boolean);
  const st = mem.streak();
  const stage = h('div');
  add(app, h('div', { class: 'mem-stats' }, h('div', {}, h('b', {}, `🔥 ${st.count}`), h('span', {}, 'day streak')), h('div', {}, h('b', {}, `${st.best}`), h('span', {}, 'best streak')), h('div', {}, h('b', {}, queue.length), h('span', {}, 'to review'))), stage);

  if (!queue.length) {
    const vod = verseOfDay();
    add(stage, h('div', { class: 'card' }, h('h3', {}, st.doneToday ? '✓ All caught up for today' : 'Nothing due today'),
      h('p', { style: { margin: 0 } }, 'Learn a step of a new verse to keep your streak going.')));
    if (vod) add(stage, h('div', { class: 'section-title' }, 'Verse of the day'), h('div', { class: 'verse' }, vod.text), h('div', { class: 'mem-ref' }, vod.label),
      h('a', { class: 'btn', href: `#/memory/v/${enc(vod.id)}` }, 'Learn this verse ›'));
    const learning = myItems().filter((x) => mem.get(x.id).box === 0);
    if (learning.length) add(stage, h('div', { class: 'section-title' }, 'Keep learning'), h('div', { class: 'list' }, learning.slice(0, 5).map(verseRow)));
    return;
  }

  let i = 0, right = 0;
  const results = [];
  const gameFor = (item) => {
    if (isPassage(item)) return pick([chain, blackout]);
    const opts = [finishIt, missing, blackout];
    if (level === 'hard' && item.text.split(' ').length <= 30) opts.push(boss);
    return pick(opts);
  };
  const next = () => {
    stage._cleanup?.(); stage._cleanup = null;
    if (i >= queue.length) {
      const s = mem.finishDay();
      stage.replaceChildren(h('div', { class: 'result' }, h('div', { class: 'score' }, `${right}/${queue.length}`),
        h('div', { class: 'msg' }, `Review done! 🔥 ${plural(s.count, 'day')} in a row.`)),
      h('div', { class: 'card' }, h('h3', {}, 'Next reviews'), results.map(({ item, ok }) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', h('b', {}, item.label), ` · back in ${plural(mem.daysUntilDue(item.id), 'day')}`))),
      h('a', { class: 'btn', href: '#/memory' }, 'Back to Verse Memory'));
      return;
    }
    const item = queue[i];
    const game = gameFor(item);
    stage.replaceChildren(h('div', { class: 'progress-line' }, h('span', {}, `Verse ${i + 1} of ${queue.length}`), h('span', {}, `${game.icon} ${game.name}`)));
    const g = h('div');
    add(stage, g);
    game.run(g, { item, level, items: STARTER() }, (res) => {
      g._cleanup?.();
      mem.review(item.id, res.passed);
      if (res.passed) right++;
      results.push({ item, ok: res.passed });
      i++;
      add(stage, h('div', { class: `feedback ${res.passed ? 'good' : 'bad'}` }, res.passed ? `✓ Nice. ${item.label} comes back in ${plural(mem.daysUntilDue(item.id), 'day')}.` : `✗ You'll see ${item.label} again tomorrow.`),
        res.passed ? null : h('div', { class: 'verse' }, item.text),
        h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; next(); } }, i >= queue.length ? 'Finish' : 'Next verse ›'));
    });
  };
  next();
  return () => stage._cleanup?.();
}

// ---------- router ----------
export async function memoryRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); memoryRoute(app, parts, setHeader); window.scrollTo(0, y); };
  const [a, b, c] = parts;
  const notFound = () => { setHeader('Not found', '#/memory'); add(app, h('div', { class: 'note' }, 'That verse or game wasn\'t found. ', h('a', { href: '#/memory' }, 'Back to Verse Memory'))); };
  if (!a) return hub(app, setHeader, rerender);
  if (a === 'daily') return daily(app, setHeader);
  if (a === 'mine') return mine(app, setHeader);
  if (a === 'books') return books(app, setHeader);
  if (a === 'boss') return bossPicker(app, setHeader);
  if (a === 'pack') return packPage(app, setHeader, b) || notFound();
  if (a === 'book') return bookVerses(app, setHeader, b) || notFound();
  if (a === 'play') {
    const g = gameById(b);
    if (!g || g.kind === 'passage' || g.id === 'recall') return notFound();
    return playPool(app, setHeader, g);
  }
  if (a === 'v') {
    const item = itemById(decodeURIComponent(b || ''));
    if (!item) return notFound();
    if (!c) return versePage(app, setHeader, item, rerender);
    const g = gameById(c);
    if (!g || g.kind === 'pool' || (g.kind === 'passage' && !isPassage(item))) return notFound();
    return playVerse(app, setHeader, item, g);
  }
  notFound();
}

export const resetMemory = () => mem.resetAll();
