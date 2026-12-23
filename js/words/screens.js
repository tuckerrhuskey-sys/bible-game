// Hebrew & Greek screens. Routes (after #/words):
//   ''                     hub: Hebrew sets, Greek sets, word families, name meanings, Daily Review
//   s/<set>                one set: intro, every word, games and Boss
//   w/<word>               one word: meaning, where it's used, related words
//   f                      Same Word, Different Original: every word family
//   n/<group>              Name Meanings for one group
//   play/<game>/<scope>    a game (scope: set id, 'all', 'heb'/'grk', family id, or name group id)
//   review                 Daily Review (review/practice when nothing is due)
import { h, add, plural, sample } from '../util.js';
import * as levels from '../store.js';
import * as pst from './store.js';
import { profile } from '../../data/people/all.js';
import {
  LANGS, SETS, WORDS, FAMILIES, NAME_GROUPS, NAMES, setById, wordById, familyById, groupById, partnerOf,
  chapterHref, familiesIn, groupsIn,
} from './data.js';
import { SET_GAMES, flash, meaning, under, family, names as namesGame, boss as bossGame, finalBoss, review as reviewGame, gameById, wordFace, phraseEl } from './games.js';

const bar = (frac) => h('div', { class: 'bar' }, h('i', { style: { width: `${Math.round(frac * 100)}%` } }));
const check = () => h('span', { class: 'check' }, '✓');
const refLink = (r) => { const href = chapterHref(r); return href ? h('a', { class: 'ref', href }, r) : h('span', { class: 'ref' }, r); };
const learned = (list) => list.filter((x) => pst.isSeen(x.id)).length;

function levelPicker(rerender) {
  const cur = levels.getLevel();
  const hints = { easy: 'Key words only, meanings shown, easier choices', medium: 'Every word, choices from the same set', hard: 'Typed answers, look-alike choices, flashcards flipped' };
  return [
    h('div', { class: 'levels', role: 'tablist', 'aria-label': 'Difficulty' }, levels.LEVELS.map((l) =>
      h('button', { class: l === cur ? 'on' : '', role: 'tab', 'aria-selected': String(l === cur), onclick: () => { levels.setLevel(l); rerender(); } }, levels.LEVEL_NAMES[l]))),
    h('div', { class: 'levels-hint' }, hints[cur]),
  ];
}
function gameTile(href, g, key, name, desc) {
  const best = key ? levels.bestLevel(key) : null;
  return h('a', { class: `tile ${best ? 'done' : ''}`, href },
    h('span', { class: 'icon' }, g.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, name || g.name), h('div', { class: 'sub' }, desc || g.desc),
      best ? h('div', { class: 'lvl-done' }, `✓ Beaten on ${levels.LEVEL_NAMES[best]}`) : null),
    h('span', { class: 'end' }, best ? check() : '›'));
}
const statusBadge = (s) => { const st = pst.setStatus(s.id); return st.label ? h('span', { class: `badge st-${st.key}` }, st.label) : null; };
const readNote = () => h('div', { class: 'note' }, '📖 ', h('strong', {}, 'Look the words up in your own Bible.'),
  ' Seeing them in their whole passage is what makes them stick. This game helps you notice what\'s under the English; it doesn\'t replace reading.');

function setTile(s) {
  const st = pst.setStatus(s.id).key;
  const n = learned(s.words);
  return h('a', { class: `tile ${st !== 'open' ? 'done' : ''}`, href: `#/words/s/${s.id}` }, h('span', { class: 'icon' }, s.icon),
    h('div', { class: 'body' }, h('div', { class: 'name' }, `${s.name} `, statusBadge(s)),
      h('div', { class: 'sub' }, `${plural(s.words.length, 'word')} · ${n} learned`), bar(n / s.words.length)),
    h('span', { class: 'end' }, st === 'mastered' ? '🏆' : st === 'cleared' ? check() : '›'));
}

// ---------- hub ----------
function hub(app, setHeader, rerender) {
  setHeader('Hebrew & Greek', '#/');
  const mastered = SETS.filter((s) => pst.setStatus(s.id).key === 'mastered').length;
  const due = pst.dueIds().length;
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, 'See under the English'), h('p', {}, `${WORDS.length} key words · ${FAMILIES.length} word families · ${NAMES.length} name meanings`)),
    h('div', { class: 'mem-stats' },
      h('div', {}, h('b', {}, `${learned(WORDS)}/${WORDS.length}`), h('span', {}, 'words learned')),
      h('div', {}, h('b', {}, `${mastered}/${SETS.length}`), h('span', {}, 'sets mastered')),
      h('div', {}, h('b', {}, pst.inReview().length), h('span', {}, 'in review'))),
    h('a', { class: 'tile big daily', href: '#/words/review' }, h('span', { class: 'icon' }, '📅'),
      h('div', { class: 'body' }, h('div', { class: 'name' }, 'Daily Review'), h('div', { class: 'sub' }, due ? `${plural(due, 'word')} to review today` : pst.inReview().length ? 'Nothing due today. Nice work!' : 'Words and names you miss in any game show up here')),
      h('span', { class: 'end' }, due ? '›' : check())),
    levelPicker(rerender),
    ['heb', 'grk'].map((lang) => [
      h('div', { class: 'section-title' }, `${LANGS[lang].icon} ${LANGS[lang].name} · ${LANGS[lang].testament}`),
      h('div', { class: 'list' }, SETS.filter((s) => s.lang === lang).map(setTile)),
    ]),
    h('div', { class: 'section-title' }, '🧬 Same Word, Different Original'),
    h('div', { class: 'list' },
      h('a', { class: 'tile', href: '#/words/f' }, h('span', { class: 'icon' }, '📖'),
        h('div', { class: 'body' }, h('div', { class: 'name' }, 'Every word family'), h('div', { class: 'sub' }, 'Love, word, life, time, sin, praise, and more, side by side')), h('span', { class: 'end' }, '›')),
      ['heb', 'grk'].map((l) => gameTile(`#/words/play/family/${l}`, family, pst.gameKey(`fam-${l}`, 'family'), `${family.name}: ${LANGS[l].name}`, `${familiesIn(l).length} families`))),
    h('div', { class: 'section-title' }, '🏷️ Name Meanings'),
    h('div', { class: 'list' },
      NAME_GROUPS.map((g) => {
        const n = learned(g.names);
        const best = levels.bestLevel(pst.gameKey(`names-${g.id}`, 'names'));
        return h('a', { class: `tile ${best ? 'done' : ''}`, href: `#/words/n/${g.id}` }, h('span', { class: 'icon' }, g.icon),
          h('div', { class: 'body' }, h('div', { class: 'name' }, g.name), h('div', { class: 'sub' }, `${plural(g.names.length, 'name')} · ${n} learned`), bar(n / g.names.length)),
          h('span', { class: 'end' }, best ? check() : '›'));
      }),
      gameTile('#/words/play/names/all', namesGame, pst.gameKey('names-all', 'names'), 'Name Meanings: Everything', 'People and places mixed')),
    h('div', { class: 'section-title' }, 'Across every set'),
    h('div', { class: 'list' },
      gameTile('#/words/play/under/all', under, pst.gameKey('all', 'under'), `${under.name}: Everything`, 'Hebrew and Greek, Genesis to Revelation'),
      gameTile('#/words/play/meaning/all', meaning, pst.gameKey('all', 'meaning'), `${meaning.name}: Everything`),
      gameTile('#/words/play/family/all', family, pst.gameKey('fam-all', 'family'), `${family.name}: Everything`),
      gameTile('#/words/play/final/all', finalBoss, pst.gameKey('all', 'final'))),
    readNote(),
    h('div', { class: 'note' }, 'Pronunciations are a simple guide, with the stressed syllable in capitals. Hebrew is written right to left. Short phrases follow common modern English wording, and many name meanings are traditional.'),
  );
}

// ---------- one set ----------
function wordRow(w) {
  return h('a', { class: `tile hg-row ${pst.isSeen(w.id) ? 'done' : ''}`, href: `#/words/w/${w.id}` },
    h('div', { class: 'body' }, h('div', { class: 'name' }, wordFace(w), w.k ? h('span', { class: 'badge' }, 'Key') : null), h('div', { class: 'sub' }, w.gloss)),
    h('span', { class: 'end' }, pst.isSeen(w.id) ? check() : '›'));
}
function setPage(app, setHeader, id, rerender) {
  const s = setById(id);
  if (!s) return false;
  setHeader(s.name, '#/words');
  const n = learned(s.words);
  add(app,
    h('div', { class: 'hero' }, h('h2', {}, `${s.icon} ${s.name} `, statusBadge(s)), h('p', {}, `${LANGS[s.lang].name} · ${n} of ${s.words.length} learned`)),
    bar(n / s.words.length),
    h('div', { class: 'card' }, h('p', { style: { margin: 0 } }, s.intro)),
    h('details', { class: 'more' }, h('summary', {}, `Every word · ${s.words.length}`),
      h('div', { class: 'levels-hint', style: { margin: '4px 0 6px' } }, 'Key words are used on Easy. Tap a word to see where it\'s used.'),
      h('div', { class: 'list' }, s.words.map(wordRow))),
    levelPicker(rerender),
    h('div', { class: 'section-title' }, 'Games'),
    h('div', { class: 'list' },
      SET_GAMES.map((g) => gameTile(`#/words/play/${g.id}/${s.id}`, g, pst.gameKey(s.id, g.id))),
      gameTile(`#/words/play/boss/${s.id}`, bossGame, pst.gameKey(s.id, 'boss'), `${s.name} Boss`,
        pst.bossBest(s.id) ? 'Beaten! Try a harder level' : 'Beat it on Medium or Hard to master this set')),
    readNote(),
  );
  return true;
}

// ---------- one word ----------
function wordPage(app, setHeader, id) {
  const w = wordById(id);
  if (!w) return false;
  const s = setById(w.set);
  setHeader(w.tr, `#/words/s/${s.id}`);
  const partner = partnerOf(w);
  const fams = FAMILIES.filter((f) => f.items.some((i) => i.id === w.id));
  add(app,
    h('div', { class: 'card hg-detail' }, wordFace(w, { big: true, pron: true }),
      h('div', { class: 'hg-meaning' }, w.gloss),
      h('div', { class: 'hg-eng' }, 'Bibles translate it: ', w.eng.join(', ')),
      h('p', {}, w.note),
      h('div', { class: 'levels-hint', style: { margin: 0 } }, `${LANGS[w.lang].name} · ${s.name}${pst.isSeen(w.id) ? ' · ✓ learned' : ''}`)),
    h('div', { class: 'section-title' }, 'Where to find it'),
    h('div', { class: 'card' }, w.uses.map((u) => h('div', { class: 'hg-use' }, phraseEl(u), refLink(u.r))),
      h('div', { class: 'levels-hint', style: { margin: '8px 0 0' } }, 'Tap a reference to open that chapter\'s games, after you read it in your Bible.')),
    partner ? [h('div', { class: 'section-title' }, `Same idea in ${LANGS[partner.lang].name}`),
      h('div', { class: 'list' }, wordRow(partner))] : null,
    fams.map((f) => [h('div', { class: 'section-title' }, `Other ${LANGS[f.lang].name} words for “${f.en}”`),
      h('div', { class: 'card' }, f.items.map((i) => { const x = wordById(i.id); return h('div', { class: `hg-fam ${x === w ? 'me' : ''}` }, x === w ? wordFace(x) : h('a', { href: `#/words/w/${x.id}` }, wordFace(x)), h('div', { class: 'sub' }, i.d)); }),
        h('p', { class: 'sub', style: { marginBottom: 0 } }, f.note))]),
    h('a', { class: 'btn secondary', style: { marginTop: '12px' }, href: `#/words/s/${s.id}` }, `Back to ${s.name}`),
  );
  return true;
}

// ---------- word families ----------
function familiesPage(app, setHeader) {
  setHeader('Same Word, Different Original', '#/words');
  add(app, h('div', { class: 'note' }, 'English often uses one word where Hebrew or Greek has several. Each family shows the originals side by side and what sets them apart.'));
  for (const lang of ['heb', 'grk']) {
    add(app, h('div', { class: 'section-title' }, `${LANGS[lang].icon} ${LANGS[lang].name}`),
      familiesIn(lang).map((f) => h('div', { class: 'card' }, h('h3', { style: { marginTop: 0 } }, `“${f.en}”`),
        f.items.map((i) => { const w = wordById(i.id); return h('div', { class: 'hg-fam' }, h('a', { href: `#/words/w/${w.id}` }, wordFace(w)), h('div', { class: 'sub' }, i.d)); }),
        h('p', { class: 'sub' }, f.note),
        h('a', { class: 'btn secondary', href: `#/words/play/family/${f.id}` }, 'Practice this family'))));
  }
}

// ---------- names ----------
function namesPage(app, setHeader, id, rerender) {
  const g = groupById(id);
  if (!g) return false;
  setHeader(g.name, '#/words');
  add(app,
    levelPicker(rerender),
    h('div', { class: 'list' }, gameTile(`#/words/play/names/${g.id}`, namesGame, pst.gameKey(`names-${g.id}`, 'names'), `${namesGame.name}: ${g.name}`)),
    h('div', { class: 'section-title' }, `Every name · ${g.names.length}`),
    h('div', { class: 'card' }, h('ul', { class: 'pr-list' }, g.names.map((n) => {
      const who = n.p && profile(n.p) ? h('a', { href: `#/people/p/${encodeURIComponent(n.p)}` }, `👤 ${profile(n.p).name}`) : null;
      const where = n.place ? h('a', { href: `#/map/place/${n.place}` }, '📍 On the map') : null;
      return h('li', { class: `pr-item ${n.k ? 'key' : ''} ${pst.isSeen(n.id) ? 'seen' : ''}` },
        h('div', { class: 'pr-ot' }, h('b', {}, n.name), ': “', n.meaning, '”'),
        h('div', { class: 'pr-nt' }, n.note, ' ', refLink(n.r)),
        who || where ? h('div', { class: 'st-meta' }, who, who && where ? ' · ' : null, where) : null);
    }))),
    h('div', { class: 'note' }, 'Where the Bible explains a name, that\'s the meaning used here. Otherwise it\'s the most widely accepted meaning, and some are debated.'),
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
  if (!g || !scope) return false;
  const hubBack = { back: '#/words', backLabel: 'Back to Hebrew & Greek' };
  if (g === family) {
    const fams = familiesIn(scope);
    if (!fams.length) return false;
    const one = familyById(scope);
    const label = one ? `“${one.en}” (${LANGS[one.lang].name})` : scope === 'all' ? 'Everything' : LANGS[scope].name;
    return playStage(app, setHeader, { title: `${g.name}: ${label}`, ...(one ? { back: '#/words/f', backLabel: 'Back to word families' } : hubBack), game: g, key: one ? null : pst.gameKey(`fam-${scope}`, 'family'), ctx: () => ({ fams }) });
  }
  if (g === namesGame) {
    const groups = groupsIn(scope);
    if (!groups.length) return false;
    const one = groupById(scope);
    return playStage(app, setHeader, { title: `${g.name}: ${one ? one.name : 'Everything'}`, ...(one ? { back: `#/words/n/${one.id}`, backLabel: `Back to ${one.name}` } : hubBack), game: g, key: pst.gameKey(`names-${scope}`, 'names'), ctx: () => ({ groups }) });
  }
  if (scope === 'all') {
    if (![meaning, under, finalBoss].includes(g)) return false;
    return playStage(app, setHeader, { title: g === finalBoss ? g.name : `${g.name}: Everything`, ...hubBack, game: g, key: pst.gameKey('all', g.id), ctx: () => ({ sets: SETS }) });
  }
  const s = setById(scope);
  if (!s || !(SET_GAMES.includes(g) || g === bossGame)) return false;
  return playStage(app, setHeader, {
    title: g === bossGame ? `${s.name} Boss` : `${g.name} · ${s.name}`, back: `#/words/s/${s.id}`, backLabel: `Back to ${s.name}`,
    game: g, key: pst.gameKey(s.id, g.id), ctx: () => ({ sets: [s] }),
  });
}

function reviewPage(app, setHeader, practice = false) {
  const due = pst.dueIds().filter((id) => wordById(id) || NAMES.some((n) => n.id === id));
  if (practice || !due.length) {
    const studied = pst.seenIds().filter((id) => wordById(id) || NAMES.some((n) => n.id === id));
    if (practice && studied.length >= 4) {
      return playStage(app, setHeader, { title: 'Practice', back: '#/words', backLabel: 'Back to Hebrew & Greek', game: reviewGame, key: null, ctx: () => ({ items: sample(studied, Math.min(10, studied.length)), reviewing: false }) });
    }
    setHeader('Daily Review', '#/words');
    add(app, h('div', { class: 'card' }, h('h3', {}, pst.inReview().length ? '✓ All caught up' : 'Nothing to review yet'),
      h('p', { style: { margin: 0 } }, pst.inReview().length ? 'Nothing is due today. Come back tomorrow.' : 'Any word or name you miss in a game comes back here the next day, then less and less often as you get it right.')));
    if (studied.length >= 4) add(app, h('a', { class: 'btn', style: { marginTop: '12px' }, href: '#/words/review/practice' }, `Practice ${Math.min(10, studied.length)} words you've learned`));
    return true;
  }
  return playStage(app, setHeader, { title: 'Daily Review', back: '#/words', backLabel: 'Back to Hebrew & Greek', game: reviewGame, key: null, ctx: () => ({ items: due.slice(0, 15) }) });
}

// ---------- router ----------
export async function wordsRoute(app, parts, setHeader) {
  const rerender = () => { const y = window.scrollY; app.replaceChildren(); wordsRoute(app, parts, setHeader).then(() => window.scrollTo(0, y)); };
  const [a, b, c] = parts.map(decodeURIComponent);
  let res = true;
  if (!a) hub(app, setHeader, rerender);
  else if (a === 's') res = setPage(app, setHeader, b, rerender);
  else if (a === 'w') res = wordPage(app, setHeader, b);
  else if (a === 'f') familiesPage(app, setHeader);
  else if (a === 'n') res = namesPage(app, setHeader, b, rerender);
  else if (a === 'review') res = reviewPage(app, setHeader, b === 'practice');
  else if (a === 'play') res = play(app, setHeader, b, c);
  else res = false;
  if (res === false) {
    setHeader('Not found', '#/words');
    add(app, h('div', { class: 'note' }, 'That page doesn\'t exist. ', h('a', { href: '#/words' }, 'Back to Hebrew & Greek')));
  }
  return typeof res === 'function' ? res : null;
}
export const resetWords = () => pst.resetAll();
