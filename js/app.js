import { h, add, plural } from './util.js';
import { BOOKS, SECTIONS, bookById } from '../data/books.js';
import { loadBook, hasDeep, chapterPack, bookPack } from './content.js';
import { CHAPTER_GAMES, BOOK_GAMES, gameById } from './games/index.js';
import * as store from './store.js';
import { memoryRoute, resetMemory } from './memory/screens.js';
import { peopleRoute, resetPeople } from './people/screens.js';
import { storyRoute, resetStory } from './story/screens.js';
import { mapRoute, resetMap } from './map/screens.js';
import { comboRoute, resetCombo } from './combo/screens.js';
import { prophecyRoute, resetProphecy } from './prophecy/screens.js';
import { historyRoute, resetHistory } from './history/screens.js';
import { covenantsRoute, resetCovenants } from './covenants/screens.js';
import { themesRoute, resetThemes } from './themes/screens.js';
import { genreRoute, resetGenre } from './genre/screens.js';
import { wordsRoute, resetWords } from './words/screens.js';

const app = document.getElementById('app');
const titleEl = document.getElementById('title');
const backBtn = document.getElementById('back');

// ---------- Home hub: add new game modes here ----------
const MODES = [
  { id: 'books', name: 'Books of the Bible', icon: '📚', desc: 'Every book, chapter by chapter', route: '#/books' },
  { id: 'memory', name: 'Verse Memory', icon: '🧠', desc: 'Memorize verses and passages, with daily review', route: '#/memory' },
  { id: 'people', name: 'Bible Characters', icon: '👤', desc: 'Profiles, Who Am I?, family trees, and more', route: '#/people' },
  { id: 'story', name: 'Story Mode', icon: '🗺️', desc: 'The whole Bible story in order, era by era', route: '#/story' },
  { id: 'map', name: 'Geography & Maps', icon: '🌍', desc: 'Pin places, trace journeys, era by era', route: '#/map' },
  { id: 'prophecy', name: 'Prophecy & Fulfillment', icon: '🔮', desc: 'Old Testament promises and where they come true', route: '#/prophecy' },
  { id: 'history', name: 'History & Culture', icon: '🏛️', desc: 'Empires, customs, the Temple, and archaeology, era by era', route: '#/history' },
  { id: 'covenants', name: 'Covenants', icon: '🤝', desc: 'Noah, Abraham, Moses, David, the New Covenant, and how they connect', route: '#/covenants' },
  { id: 'themes', name: 'Themes', icon: '🎯', desc: 'Trace big ideas like grace and the Lamb from Genesis to Revelation', route: '#/themes' },
  { id: 'genre', name: 'Genres', icon: '🏷️', desc: 'Read poetry, law, prophecy, parables, and letters the way they were written', route: '#/genre' },
  { id: 'words', name: 'Hebrew & Greek', icon: 'א', desc: 'Key words under the English, word families, and name meanings', route: '#/words' },
];

// ---------- progress helpers ----------
function chapterStatus(bookId, content, n) {
  const pack = chapterPack(bookId, content, n);
  if (!pack) return { total: 0, done: 0 };
  const games = CHAPTER_GAMES.filter((g) => g.available(pack));
  return { total: games.length, done: games.filter((g) => store.isDone(store.chapterKey(bookId, n, g.id))).length };
}
function bookStatus(bookId, content) {
  const book = bookById(bookId);
  if (!content) return { chapters: book.chapters, complete: 0, partial: 0 };
  let complete = 0, partial = 0;
  for (let n = 1; n <= book.chapters; n++) {
    const s = chapterStatus(bookId, content, n);
    if (s.total && s.done === s.total) complete++;
    else if (s.done) partial++;
  }
  return { chapters: book.chapters, complete, partial };
}
const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));

// ---------- screens ----------
function setHeader(title, back) {
  titleEl.textContent = title;
  backBtn.hidden = !back;
  backBtn.onclick = back ? () => { location.hash = back; } : null;
  document.title = title === 'Bible Study Game' ? title : `${title} · Bible Study Game`;
}

function home() {
  setHeader('Bible Study Game');
  add(app, 
    h('div', { class: 'hero' }, h('h2', {}, 'Study what you read'), h('p', {}, 'Games to help Scripture stick, for after you\'ve read it.')),
    h('div', { class: 'note' }, h('strong', {}, 'This isn\'t a Bible.'), ' Read the chapter in your own Bible first, then come here to test yourself and remember it.'),
    h('div', { class: 'section-title' }, 'Game modes'),
    h('div', { class: 'list' }, MODES.map((m) => m.soon
      ? h('div', { class: 'tile disabled' }, h('span', { class: 'icon' }, m.icon), h('div', { class: 'body' }, h('div', { class: 'name' }, m.name)), h('span', { class: 'badge' }, 'Coming soon'))
      : h('a', { class: 'tile big', href: m.route }, h('span', { class: 'icon' }, m.icon), h('div', { class: 'body' }, h('div', { class: 'name' }, m.name), h('div', { class: 'sub' }, m.desc)), h('span', { class: 'end' }, '›')))),
    h('div', { class: 'footer-note' }, 'Progress is saved on this device. ', h('a', { href: '#/settings' }, 'Settings')),
  );
}

function booksHub() {
  setHeader('Books of the Bible', '#/');
  const count = (t) => BOOKS.filter((b) => b.testament === t).length;
  add(app, 
    h('div', { class: 'list' },
      h('a', { class: 'tile big', href: '#/books/OT' }, h('span', { class: 'icon' }, '📜'), h('div', { class: 'body' }, h('div', { class: 'name' }, 'Old Testament'), h('div', { class: 'sub' }, `${count('OT')} books · Genesis to Malachi`)), h('span', { class: 'end' }, '›')),
      h('a', { class: 'tile big', href: '#/books/NT' }, h('span', { class: 'icon' }, '✝️'), h('div', { class: 'body' }, h('div', { class: 'name' }, 'New Testament'), h('div', { class: 'sub' }, `${count('NT')} books · Matthew to Revelation`)), h('span', { class: 'end' }, '›')),
      h('a', { class: 'tile big', href: '#/books/combo' }, h('span', { class: 'icon' }, '🔀'), h('div', { class: 'body' }, h('div', { class: 'name' }, 'Old + New Combo'), h('div', { class: 'sub' }, 'All 66 books together, with mixed games')), h('span', { class: 'end' }, '›'))),
    h('div', { class: 'note' }, 'Books marked ', h('span', { class: 'badge deep' }, 'Games'), ' have chapter games ready. Every book has its summary; more games are added book by book.'),
  );
}

async function testament(t) {
  setHeader(t === 'OT' ? 'Old Testament' : 'New Testament', '#/books');
  const contents = {};
  await Promise.all(BOOKS.filter((b) => b.testament === t && hasDeep(b.id)).map(async (b) => { contents[b.id] = await loadBook(b.id); }));
  for (const sec of SECTIONS[t]) {
    const books = BOOKS.filter((b) => b.testament === t && b.section === sec);
    add(app, h('div', { class: 'section-title' }, `${sec} · ${books.length}`),
      h('div', { class: 'list' }, books.map((b) => {
        const deep = hasDeep(b.id);
        const st = bookStatus(b.id, contents[b.id]);
        return h('a', { class: `tile ${st.complete === b.chapters ? 'done' : ''}`, href: `#/book/${b.id}` },
          h('div', { class: 'body' },
            h('div', { class: 'name' }, b.name, ' ', deep ? h('span', { class: 'badge deep' }, 'Games') : null),
            h('div', { class: 'sub' }, `${plural(b.chapters, 'chapter')}${deep ? ` · ${st.complete} done` : ''}`),
            deep ? bar(st.complete / b.chapters) : null),
          h('span', { class: 'end' }, st.complete === b.chapters ? h('span', { class: 'check' }, '✓') : '›'));
      })));
  }
}

// Easy / Medium / Hard switch. Changing it re-renders the current screen.
function levelPicker() {
  const cur = store.getLevel();
  const hints = { easy: 'Fewer, simpler questions', medium: 'More detail, tougher choices', hard: 'Every question, typed answers, more blanks' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, store.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { const y = window.scrollY; store.setLevel(l); route({ keepScroll: true }).then(() => window.scrollTo(0, y)); } }, store.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}

function activityTile(href, g, key, name, desc) {
  const done = store.isDone(key);
  const best = store.bestLevel(key);
  return h('a', { class: `tile ${done ? 'done' : ''}`, href },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, desc || g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${store.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, done ? h('span', { class: 'check' }, '✓') : '›'));
}

async function bookPage(bookId) {
  const book = bookById(bookId);
  if (!book) return notFound();
  setHeader(book.name, `#/books/${book.testament}`);
  const content = await loadBook(bookId);
  const st = bookStatus(bookId, content);
  add(app, h('div', { class: 'card' },
    h('div', { class: 'sub', style: { color: 'var(--muted)', fontSize: '14px' } }, `${book.testament === 'OT' ? 'Old' : 'New'} Testament · ${book.section}`),
    h('p', { style: { margin: '6px 0' } }, book.summary),
    h('div', { class: 'kv' }, h('b', {}, 'Author'), h('span', {}, book.author), h('b', {}, 'Written'), h('span', {}, book.written), h('b', {}, 'Chapters'), h('span', {}, book.chapters)),
    content ? [h('div', { class: 'sub', style: { marginTop: '10px', fontSize: '14px', color: 'var(--muted)' } }, `${st.complete} of ${book.chapters} chapters complete`), bar(st.complete / book.chapters)] : null));

  if (!content) {
    add(app, h('div', { class: 'note' }, h('strong', {}, 'Chapter games for this book are coming soon.'), ' For now, read it in your Bible and use the summary above.'));
    add(app, h('div', { class: 'section-title' }, 'Chapters'), h('div', { class: 'chapters' },
      Array.from({ length: book.chapters }, (_, i) => h('div', { class: 'chap empty' }, i + 1))));
    return;
  }
  add(app, levelPicker());
  add(app, h('div', { class: 'section-title' }, 'Chapters'), h('div', { class: 'chapters' },
    Array.from({ length: book.chapters }, (_, i) => {
      const n = i + 1;
      const s = chapterStatus(bookId, content, n);
      if (!s.total) return h('div', { class: 'chap empty' }, n);
      const cls = s.done === s.total ? 'done' : s.done ? 'partial' : '';
      return h('a', { class: `chap ${cls}`, href: `#/book/${bookId}/${n}` }, n, h('small', {}, `${s.done}/${s.total}`));
    })));
  const pack = bookPack(bookId, content);
  add(app, h('div', { class: 'section-title' }, 'Whole-book games'),
    h('div', { class: 'list' }, BOOK_GAMES.filter((g) => g.available(pack)).map((g) =>
      activityTile(`#/book/${bookId}/play/${g.id}`, g, store.bookKey(bookId, g.id), g.bookName, g.bookDesc))));
}

async function chapterPage(bookId, n) {
  const book = bookById(bookId);
  const content = await loadBook(bookId);
  const pack = content && chapterPack(bookId, content, n);
  if (!pack) return notFound();
  setHeader(`${book.name} ${n}`, `#/book/${bookId}`);
  const games = CHAPTER_GAMES.filter((g) => g.available(pack));
  const done = games.filter((g) => store.isDone(store.chapterKey(bookId, n, g.id))).length;
  add(app, 
    h('div', { class: 'hero' }, h('h2', {}, pack.title), h('p', {}, `${done} of ${games.length} complete`)),
    bar(done / games.length),
    levelPicker(),
    h('div', { class: 'note' }, '📖 ', h('strong', {}, `Read ${book.name} ${n} in your Bible first.`), ' This game is a study companion, not a replacement.'),
    h('div', { class: 'list' }, games.map((g) => activityTile(`#/book/${bookId}/${n}/play/${g.id}`, g, store.chapterKey(bookId, n, g.id)))),
    h('div', { class: 'row', style: { marginTop: '8px' } },
      n > 1 && content.chapters[n - 1] ? h('a', { class: 'btn secondary', href: `#/book/${bookId}/${n - 1}` }, `‹ Chapter ${n - 1}`) : h('span'),
      n < book.chapters && content.chapters[n + 1] ? h('a', { class: 'btn secondary', href: `#/book/${bookId}/${n + 1}` }, `Chapter ${n + 1} ›`) : h('span')),
  );
}

async function play(bookId, n, gameId) {
  const book = bookById(bookId);
  const content = await loadBook(bookId);
  const game = gameById(gameId);
  if (!book || !content || !game) return notFound();
  const base = n ? chapterPack(bookId, content, n) : bookPack(bookId, content);
  if (!base || !game.available(base)) return notFound();
  const level = store.getLevel();
  const pack = { ...base, level };
  const backTo = n ? `#/book/${bookId}/${n}` : `#/book/${bookId}`;
  const key = n ? store.chapterKey(bookId, n, gameId) : store.bookKey(bookId, gameId);
  const list = (n ? CHAPTER_GAMES : BOOK_GAMES).filter((g) => g.available(pack));
  const name = !n && game.bookName ? game.bookName : game.name;
  setHeader(`${pack.label} · ${name}`, backTo);
  add(app, h('div', { class: 'levels-hint', style: { margin: '0 0 8px' } }, `${store.LEVEL_NAMES[level]} level · change it on the ${n ? 'chapter' : 'book'} page`));

  const stage = h('div');
  add(app, stage);
  const start = () => {
    stage.replaceChildren();
    game.run(stage, pack, (res) => {
      const rec = store.record(key, res);
      showResult(res, rec);
    });
  };
  const showResult = (res, rec) => {
    stage.replaceChildren();
    const idx = list.indexOf(game);
    const nextGame = list.slice(idx + 1).concat(list.slice(0, idx)).find((g) => !store.isDone(n ? store.chapterKey(bookId, n, g.id) : store.bookKey(bookId, g.id)));
    const pct = res.total ? Math.round((res.score / res.total) * 100) : 100;
    const scored = ['quiz', 'typing', 'truefalse', 'chaptermatch'].includes(game.id);
    add(stage, 
      h('div', { class: 'result' },
        h('div', { class: 'score' }, scored ? `${res.score}/${res.total}` : (res.passed ? '✓' : '…')),
        h('div', { class: 'msg' }, res.passed
          ? (scored ? `${pct}%. Nice work! Beaten on ${store.LEVEL_NAMES[level]}.` : `Beaten on ${store.LEVEL_NAMES[level]}.`)
          : (scored ? `${pct}%. Get 80% or better to check this off on ${store.LEVEL_NAMES[level]}.` : 'Not checked off yet. Try again!')),
        res.note ? h('div', { class: 'msg' }, res.note) : null),
      res.review?.length ? h('div', { class: 'card' }, h('h3', {}, 'Review these'), res.review) : null,
      h('button', { class: 'btn', onclick: start }, '↻ Play again'),
      nextGame ? h('a', { class: 'btn secondary', href: n ? `#/book/${bookId}/${n}/play/${nextGame.id}` : `#/book/${bookId}/play/${nextGame.id}` }, `Next: ${!n && nextGame.bookName ? nextGame.bookName : nextGame.name} ›`) : null,
      h('a', { class: 'btn secondary', href: backTo }, n ? `Back to ${pack.label}` : `Back to ${book.name}`),
    );
    if (res.passed && level !== 'hard' && !nextGame) {
      add(stage, h('div', { class: 'note' }, `Everything here is beaten on ${store.LEVEL_NAMES[level]}. Ready for a challenge? Switch to ${level === 'easy' ? 'Medium' : 'Hard'} on the ${n ? 'chapter' : 'book'} page.`));
    }
    if (rec.done && n && !nextGame && content.chapters[n + 1]) {
      add(stage, h('div', { class: 'note' }, `🎉 ${pack.label} complete! When you're ready, read ${book.name} ${n + 1} in your Bible.`),
        h('a', { class: 'btn', href: `#/book/${bookId}/${n + 1}` }, `Go to ${book.name} ${n + 1} ›`));
    }
  };
  start();
  return () => stage._cleanup?.();
}

function settings() {
  setHeader('Settings', '#/');
  add(app, 
    h('div', { class: 'card' }, h('h3', {}, 'Install on your iPhone'),
      h('ol', { class: 'tight' }, h('li', {}, 'Open this page in Safari.'), h('li', {}, 'Tap the Share button (square with an arrow).'), h('li', {}, 'Tap "Add to Home Screen", then "Add".')),
      h('p', { class: 'sub' }, 'It then opens like an app and works offline.')),
    h('div', { class: 'card' }, h('h3', {}, 'About the verses'),
      h('p', {}, 'This app doesn\'t contain the Bible. The only Scripture text it shows is one key verse per chapter, plus a small set of famous verses and passages for Verse Memory, single verses for the Themes fill-in game, and about 50 single verses for the Genres mode\'s Parallelism Puzzles, in the World English Bible (public domain). Everything else points you to the reference so you can read it yourself.')),
    h('div', { class: 'card' }, h('h3', {}, 'Reset progress'),
      h('p', {}, 'Clears every checkmark, memorized verse, character, story era, map place, prophecy, history fact, covenant, theme, reflection, genre, and Hebrew & Greek word on this device.'),
      h('button', { class: 'btn secondary', onclick: (e) => {
        const b = e.currentTarget;
        if (b.dataset.armed) { store.resetAll(); resetMemory(); resetPeople(); resetStory(); resetMap(); resetProphecy(); resetCombo(); resetHistory(); resetCovenants(); resetThemes(); resetGenre(); resetWords(); b.textContent = 'Progress cleared'; b.disabled = true; return; }
        b.dataset.armed = '1'; b.textContent = 'Tap again to confirm';
      } }, 'Reset all progress')),
  );
}

function notFound() {
  setHeader('Not found', '#/');
  add(app, h('div', { class: 'note' }, 'That page doesn\'t exist yet. ', h('a', { href: '#/' }, 'Go home')));
}

// ---------- router ----------
let cleanup = null;
async function route({ keepScroll = false } = {}) {
  cleanup?.();
  cleanup = null;
  app.replaceChildren();
  if (!keepScroll) window.scrollTo(0, 0);
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  try {
    if (!parts.length) return home();
    if (parts[0] === 'settings') return settings();
    if (parts[0] === 'history') { cleanup = (await historyRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'covenants') { cleanup = (await covenantsRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'themes') { cleanup = (await themesRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'genre') { cleanup = (await genreRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'words') { cleanup = (await wordsRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'prophecy') { cleanup = (await prophecyRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'map') { cleanup = (await mapRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'story') { cleanup = (await storyRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'people') { cleanup = (await peopleRoute(app, parts.slice(1), setHeader)) || null; return; }
    if (parts[0] === 'memory') { cleanup = (await memoryRoute(app, parts.slice(1), setHeader)) || null; if (typeof cleanup !== 'function') cleanup = null; return; }
    if (parts[0] === 'books' && parts[1] === 'combo') { cleanup = (await comboRoute(app, parts.slice(2), setHeader)) || null; return; }
    if (parts[0] === 'books') return parts[1] ? testament(parts[1] === 'NT' ? 'NT' : 'OT') : booksHub();
    if (parts[0] === 'book') {
      const [, id, a, b, c] = parts;
      if (!a) return bookPage(id);
      if (a === 'play') { cleanup = await play(id, null, b); return; }
      const n = Number(a);
      if (b === 'play') { cleanup = await play(id, n, c); return; }
      return chapterPage(id, n);
    }
    notFound();
  } catch (err) {
    console.error(err);
    app.replaceChildren(h('div', { class: 'note' }, 'Something went wrong loading this page. ', h('a', { href: '#/' }, 'Go home')));
  }
}
window.addEventListener('hashchange', () => route());
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
