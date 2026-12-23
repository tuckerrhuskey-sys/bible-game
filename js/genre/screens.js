// Genre mode screens. Routes (after #/genre):
//   ''                 hub: the 8 families, every genre lesson, the games, Daily Review
//   g/<id>             one genre: its lesson (clues, reading rules, mistakes), passages to read, Lesson Quiz and Boss
//   map                Genre Map: all 66 books colored by their main kind of writing
//   play/<game>        a main game (name, right, lines, parables, letters, books) or final
//   play/<game>/<id>   a genre's Lesson Quiz or Boss
//   review             Daily Review (review/practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as gst from './store.js';
import { BOOKS, SECTIONS } from '../../data/books.js';
import { FAMILIES, GENRES, BOOK_GENRES, ALL_ITEMS, PASSAGES, genreById, familyById, itemById, genreItems, chapterHref } from './data.js';
import { MAIN_GAMES, lesson as lessonGame, boss as bossGame, finalBoss, review as reviewGame, gameById } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const learnedOf = (items) => items.filter((x) => gst.isSeen(x.id)).length;
const COUNTED = ALL_ITEMS.filter((x) => x.kind !== 'fact');

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key items, the 8 big families, 3 choices', medium: 'Every item, all 14 genres, 4 choices', hard: 'References only, look-alike choices, 5 choices' };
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
const statusBadge = (gid) => { const s = gst.genreStatus(gid); return s.label ? h('span', { class: `badge st-${s.key}` }, s.label) : null; };
const famChip = (f) => h('span', { class: 'gn-chip', style: `--fc:${f.color}` }, f.icon, ' ', f.name);
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'This isn\'t a Bible.'),
  ' Read the passages in your own Bible. This mode helps you notice what kind of writing you\'re reading, so you read it the way it was meant.');

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Genres', '#/');
  const mastered = GENRES.filter((g) => gst.genreStatus(g.id).key === 'mastered').length;
  const due = gst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'Read each part the way it was written'), h('p', {}, `${GENRES.length} genres · ${FAMILIES.length} families · ${COUNTED.length} passages, verses, parables, letters, and books`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${learnedOf(COUNTED)}/${COUNTED.length}`), h('span', {}, 'learned')),
      h('div', {}, h('b', {}, `${mastered}/${GENRES.length}`), h('span', {}, 'mastered')),
      h('div', {}, h('b', {}, gst.inReview().length), h('span', {}, 'in review'))),
    h('a', { class: 'tile big daily', href: '#/genre/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'item')} to review today` : gst.inReview().length ? 'Nothing due today. Nice work!' : 'Anything you miss in a game shows up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    h('details', { class: 'more' }, h('summary', {}, 'The 8 big families (Easy level)'),
      h('div', { class: 'card' }, h('p', { style: { marginTop: 0 } }, 'Every genre belongs to one of these families. On Easy you name the family; on Medium and Hard you name the exact genre.'),
        h('div', { class: 'gn-chips' }, FAMILIES.map(famChip)))),
    h('div', { class: 'section-title' }, 'Genre lessons'),
    FAMILIES.map((f) => {
      const gs = GENRES.filter((g) => g.fam === f.id);
      return h('div', { class: 'list gn-fam' }, gs.map((g) => {
        const s = gst.genreStatus(g.id).key;
        const items = genreItems(g.id);
        const n = learnedOf(items);
        return h('a', { class: `tile ${s !== 'open' ? 'done' : ''}`, href: `#/genre/g/${g.id}`, style: `--fc:${f.color}` }, h('span', { class: 'icon' }, g.icon),
          h('div', { class: 'body' }, h('div', { class: 'name' }, `${g.name} `, statusBadge(g.id)),
            h('div', { class: 'sub' }, g.short), items.length ? bar(n / items.length) : null),
          h('span', { class: 'end' }, s === 'mastered' ? '🏆' : s === 'cleared' ? check() : '›'));
      }));
    }),
    h('div', { class: 'section-title' }, 'Games across every genre'),
    h('div', { class: 'list' },
      MAIN_GAMES.map((g) => gameTile(`#/genre/play/${g.id}`, g, gst.gameKey('all', g.id))),
      h('a', { class: 'tile', href: '#/genre/map' }, h('span', { class: 'icon' }, '🗺️'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'Genre Map'), h('div', { class: 'sub' }, 'All 66 books, colored by their main kind of writing')), h('span', { class: 'end' }, '›')),
      gameTile('#/genre/play/final', finalBoss, gst.gameKey('all', 'final'))),
    readNote(),
    h('div', { class: 'note' }, 'Many books mix genres (Exodus has story and law; Daniel has story and visions). The reading tips here are ones Christians of every tradition use; they don\'t take sides on debated views.'),
  );
}

// ---------- one genre ----------
function genrePage(app, setHeader, id, rerender) {
  const g = genreById(id);
  if (!g) return false;
  const f = familyById(g.fam);
  setHeader(g.name, '#/genre');
  const items = genreItems(id);
  const n = learnedOf(items);
  const examples = PASSAGES.filter((x) => x.g === id);
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${g.icon} ${g.name} `, statusBadge(id)), h('p', {}, famChip(f), items.length ? ` · ${n} of ${items.length} learned` : '')),
    items.length ? bar(n / items.length) : null,
    h('div', { class: 'card' }, h('p', { style: { margin: '0 0 8px', fontWeight: 600 } }, g.short), h('p', { style: { margin: 0 } }, g.what),
      h('div', { class: 'kv', style: { marginTop: '10px' } }, h('b', {}, 'Where'), h('span', {}, g.where))),
    h('div', { class: 'card' }, h('h3', {}, '🔎 How to spot it'), h('ul', { class: 'tight' }, g.signs.map((s) => h('li', {}, s)))),
    h('div', { class: 'card' }, h('h3', {}, '✅ How to read it'), h('ul', { class: 'tight' }, g.tips.map((s) => h('li', {}, s)))),
    h('div', { class: 'card' }, h('h3', {}, '⚠️ Common mistakes'), h('ul', { class: 'tight' }, g.myths.map((s) => h('li', {}, s)))),
    h('div', { class: 'card' }, h('h3', {}, '📖 Go read some'), h('p', { class: 'sub', style: { margin: '0 0 6px' } }, 'Read these in your own Bible and watch for the clues above.'),
      h('div', { class: 'gn-reads' }, g.read.map(refLink))),
    examples.length ? h('details', { class: 'more' }, h('summary', {}, `More examples · ${examples.length}`),
      h('div', { class: 'card' }, h('ul', { class: 'pr-list' }, examples.map((x) => h('li', { class: `pr-item ${x.k ? 'key' : ''} ${gst.isSeen(x.id) ? 'seen' : ''}` },
        h('div', { class: 'pr-ot' }, refLink(x.ref), ' ', x.s)))))) : null,
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      gameTile(`#/genre/play/lesson/${id}`, lessonGame, gst.gameKey(id, 'lesson')),
      gameTile(`#/genre/play/boss/${id}`, bossGame, gst.gameKey(id, 'boss'), `${g.name} Boss`,
        gst.bossBest(id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this genre')),
  );
  return true;
}

// ---------- Genre Map ----------
function mapPage(app, setHeader) {
  setHeader('Genre Map', '#/genre');
  const famOf = new Map(BOOK_GENRES.map((b) => [b.book, b]));
  const seen = BOOK_GENRES.filter((b) => gst.isSeen(b.id)).length;
  add(app,
    h('div', { class: 'note' }, 'Every book colored by its main kind of writing. A stripe means another genre has a big share too. ✓ = you\'ve sorted it right in Sort the Books. Tap a book to open it.'),
    h('div', { class: 'gn-chips', style: { margin: '0 0 12px' } }, FAMILIES.map(famChip)),
    h('div', { class: 'list' }, gameTile('#/genre/play/books', gameById('books'), gst.gameKey('all', 'books'), null, `${seen} of ${BOOK_GENRES.length} books sorted right so far`)));
  for (const t of ['OT', 'NT']) {
    add(app, h('div', { class: 'section-title' }, t === 'OT' ? 'Old Testament' : 'New Testament'));
    for (const sec of SECTIONS[t]) {
      const list = BOOKS.filter((b) => b.testament === t && b.section === sec);
      add(app, h('div', { class: 'gn-sec' }, sec), h('div', { class: 'gn-shelf' }, list.map((b) => {
        const bg = famOf.get(b.id);
        const fam = familyById(bg.fam);
        const also = bg.also.map(familyById);
        return h('a', { class: `gn-book ${gst.isSeen(bg.id) ? 'seen' : ''}`, href: `#/book/${b.id}`, style: `--fc:${fam.color};--ac:${also[0]?.color || fam.color}`,
          title: `${b.name}: ${fam.name}${also.length ? ` (also ${also.map((a) => a.name).join(', ')})` : ''}` },
          h('span', { class: 'gn-bname' }, b.name), h('span', { class: 'gn-bfam' }, fam.icon, also.map((a) => a.icon).join('')));
      })));
    }
  }
}

// ---------- playing ----------
function resultView(stage, res, { onAgain, extra = [] }) {
  const pct = res.total ? Math.round((res.score / res.total) * 100) : 0;
  add(stage, h('div', { class: 'result' },
    h('div', { class: 'score' }, res.total ? `${res.score}/${res.total}` : res.passed ? '✓' : '…'),
    h('div', { class: 'msg' }, res.passed ? `Beaten on ${levels.LEVEL_NAMES[levels.getLevel()]}!` : `${res.total ? `${pct}%. ` : ''}Get 80% to beat it. Try again!`),
    res.note ? h('div', { class: 'msg' }, res.note) : null),
  res.review?.length ? h('details', { class: 'more' }, h('summary', {}, 'Review your answers'), h('div', { class: 'card' }, res.review)) : null,
  h('button', { class: 'btn', onclick: onAgain }, '↻ Play again'), extra);
}
function playStage(app, setHeader, { title, back, backLabel, game, ctx, key }) {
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
      resultView(stage, res, { onAgain: start, extra: [h('a', { class: 'btn secondary', href: back }, backLabel)] });
      window.scrollTo(0, 0);
    });
  };
  start();
  return () => stage._cleanup?.();
}

function play(app, setHeader, gameId, scope) {
  const g = gameById(gameId);
  if (!g) return false;
  if (g === lessonGame || g === bossGame) {
    const gen = genreById(scope);
    if (!gen) return false;
    return playStage(app, setHeader, {
      title: g === bossGame ? `${gen.name} Boss` : `${g.name} · ${gen.name}`, back: `#/genre/g/${gen.id}`, backLabel: `Back to ${gen.name}`,
      game: g, key: gst.gameKey(gen.id, g.id), ctx: () => ({ g: gen.id }),
    });
  }
  if (!MAIN_GAMES.includes(g) && g !== finalBoss) return false;
  const back = g.id === 'books' ? '#/genre/map' : '#/genre';
  return playStage(app, setHeader, {
    title: g.name, back, backLabel: g.id === 'books' ? 'Back to the Genre Map' : 'Back to Genres',
    game: g, key: gst.gameKey('all', g.id), ctx: () => ({}),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = gst.dueIds().map(itemById).filter(Boolean);
  if (practice || !due.length) {
    const studied = gst.seenIds().map(itemById).filter(Boolean);
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/genre', backLabel: 'Back to Genres', game: reviewGame, key: null,
        ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/genre');
    add(app, h('div', { class: 'card' }, h('h3', {}, gst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, gst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Anything you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/genre/review/practice' }, `Practice ${Math.min(10, studied.length)} things you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/genre', backLabel: 'Back to Genres', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15) }) });
}

// ---------- router ----------
export async function genreRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); genreRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 'g') res = genrePage(app, setHeader, b, rerender);
  else if (a === 'map') mapPage(app, setHeader);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/genre');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/genre' }, 'Back to Genres')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetGenre = () => gst.resetAll();
