// Genre mode data and the question builders its games share. No DOM in here
// (scripts/check_genre.mjs imports it too).
//
// Every builder returns plain question objects:
//   { ids, label, title, sub, tag, quote, options: [{ key, text, sub }], answer, explain, ref, summary }
// games.js turns them into screens.
import { shuffle, sample, pick } from '../util.js';
import { BOOKS, bookById } from '../../data/books.js';
import {
  FAMILIES, LINE_TYPES, GENRES, PASSAGES, RIGHT, LINES, PARABLES, LETTERS, BOOK_GENRES, FACTS,
  ALL_ITEMS, itemById, genreById, familyById,
} from '../../data/genre/all.js';

export { FAMILIES, LINE_TYPES, GENRES, PASSAGES, RIGHT, LINES, PARABLES, LETTERS, BOOK_GENRES, FACTS, ALL_ITEMS, itemById, genreById, familyById };

export const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const nOpts = (level) => lv(level, 3, 4, 5);

// ---------- references ----------
const BOOK_NAMES = [...BOOKS.map((b) => [b.name, b.id]), ['Psalm', 'psalms'], ['Song of Songs', 'songofsolomon']]
  .sort((a, b) => b[0].length - a[0].length);
// 'Psalm 23:1' -> ['psalms', 23]; 'Job 1–2' -> ['job', 1]
export function refChapter(r) {
  for (const [name, id] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) {
      const ch = parseInt(r.slice(name.length + 1), 10);
      return ch ? [id, ch] : null;
    }
  }
  return null;
}
export const chapterHref = (r) => { const c = refChapter(r); return c ? `#/book/${c[0]}/${c[1]}` : null; };

// ---------- pools ----------
// Easy uses only key items. A genre filter (g) keeps one genre's items.
export function pool(list, level, g) {
  let out = g ? list.filter((x) => x.g === g) : list;
  if (level === 'easy') { const keys = out.filter((x) => x.k); if (keys.length >= 4 || !g) out = keys; }
  return out;
}
const take = (list, n, from) => from || sample(list, Math.min(n, list.length));
const distinct = (arr) => [...new Set(arr)];
// n options: the right one plus n-1 wrong ones, all different, shuffled.
function opts(right, wrongs, n) {
  const pickW = distinct(wrongs.filter((w) => w !== right));
  return shuffle([right, ...sample(pickW, n - 1)]);
}
const famName = (id) => familyById(id).name;
const genreName = (id) => genreById(id).name;

// ---------- 1. Name That Genre ----------
// Easy: name the family (3 choices). Medium: the genre (4). Hard: reference only, genre, 5 choices,
// with wrong answers from the same family when there are some (praise vs lament vs thanks...).
export function nameQuestions(level, count, { g, from } = {}) {
  const list = take(pool(PASSAGES, level, g), count, from);
  return list.map((x) => {
    const gen = genreById(x.g);
    if (level === 'easy') {
      const options = opts(gen.fam, FAMILIES.map((f) => f.id), 3);
      return {
        ids: [x.id], label: 'What kind of writing is this?', title: x.s, sub: x.ref,
        options: options.map((f) => ({ key: f, text: `${familyById(f).icon} ${famName(f)}` })), answer: gen.fam,
        explain: `${famName(gen.fam)}: ${gen.short}.`, ref: x.ref, summary: `${x.ref}: ${famName(gen.fam)}`,
      };
    }
    const n = nOpts(level);
    let wrongs = GENRES.filter((o) => o.id !== x.g).map((o) => o.id);
    if (level === 'hard') {
      const sibs = shuffle(wrongs.filter((o) => genreById(o).fam === gen.fam));
      wrongs = [...sibs, ...shuffle(wrongs.filter((o) => !sibs.includes(o)))].slice(0, n - 1);
    }
    const options = level === 'hard' ? shuffle([x.g, ...wrongs]) : opts(x.g, wrongs, n);
    return {
      ids: [x.id], label: 'What kind of writing is this?',
      title: level === 'hard' ? x.ref : x.s, sub: level === 'hard' ? 'Reference only. Think of what happens there.' : x.ref,
      options: options.map((o) => ({ key: o, text: `${genreById(o).icon} ${genreName(o)}` })), answer: x.g,
      explain: `${genreName(x.g)}: ${gen.short}.${level === 'hard' ? ` (${x.s}.)` : ''}`, ref: x.ref, summary: `${x.ref}: ${genreName(x.g)}`,
    };
  });
}

// ---------- 2. Read It Right ----------
export function rightQuestions(level, count, { g, from } = {}) {
  const list = take(pool(RIGHT, level, g), count, from);
  return list.map((x) => {
    const options = shuffle([x.right, ...sample(x.wrongs, lv(level, 2, 3, 3))]);
    return {
      ids: [x.id], label: 'Which reading fits?', title: x.q, sub: x.ref,
      tag: level === 'hard' ? null : `${genreById(x.g).icon} ${genreName(x.g)}`,
      options: options.map((o) => ({ key: o, text: o })), answer: x.right,
      explain: x.why, ref: x.ref, summary: `${x.ref}: ${x.right}`,
    };
  });
}

// ---------- 3. Parallelism Puzzles ----------
// 'finish': see line 1, pick line 2. 'type': see both lines, say how line 2 relates.
export function lineQuestions(level, count, { from, kind } = {}) {
  const list = take(pool(LINES, level), count, from);
  return list.map((x) => {
    const k = kind || (Math.random() < 0.5 ? 'finish' : 'type');
    if (k === 'type') {
      return {
        ids: [x.id], label: 'How does line 2 relate to line 1?', title: null, quote: [x.a, x.b], sub: x.ref,
        options: Object.entries(LINE_TYPES).map(([key, t]) => ({ key, text: t.name, sub: t.desc })), answer: x.type,
        explain: `${LINE_TYPES[x.type].name}: ${LINE_TYPES[x.type].desc.toLowerCase()}.`, ref: x.ref, summary: `${x.ref}: ${LINE_TYPES[x.type].name}`,
      };
    }
    // Hard takes wrong lines of the same kind and the same book, so you have to know the verse.
    const book = refChapter(x.ref)[0];
    let cands = LINES.filter((o) => o !== x);
    if (level === 'hard') {
      const close = cands.filter((o) => o.type === x.type && refChapter(o.ref)[0] === book);
      const same = cands.filter((o) => o.type === x.type);
      cands = close.length >= 4 ? close : same.length >= 4 ? same : cands;
    }
    const n = nOpts(level);
    const wrong = sample(cands, n - 1).map((o) => o.b);
    return {
      ids: [x.id], label: 'Finish the verse: pick line 2', title: null, quote: [x.a, '…'], sub: x.ref,
      options: shuffle([x.b, ...wrong]).map((t) => ({ key: t, text: t })), answer: x.b,
      explain: `${x.a} ${x.b} (${LINE_TYPES[x.type].name.toLowerCase()})`, ref: x.ref, summary: `${x.ref}: ${x.a} ${x.b}`,
    };
  });
}

// ---------- 4. Parable Decoder ----------
// point: name → main point. aud: name → who heard it. twist: twist → which parable. name: point → which parable.
const PARABLE_KINDS = { easy: ['point', 'twist'], medium: ['point', 'aud', 'twist', 'name'], hard: ['point', 'aud', 'twist', 'name'] };
export function parableQuestions(level, count, { from, kind } = {}) {
  const list = take(pool(PARABLES, level), count, from);
  const n = nOpts(level);
  return list.map((x) => {
    const k = kind || pick(PARABLE_KINDS[level]);
    const others = PARABLES.filter((o) => o !== x);
    const base = { ids: [x.id], ref: x.ref };
    if (k === 'aud') {
      const wrongs = distinct(others.map((o) => o.aud)).filter((a) => a !== x.aud);
      return { ...base, label: 'Who was Jesus talking to?', title: x.name, sub: x.ref,
        options: opts(x.aud, wrongs, n).map((t) => ({ key: t, text: t })), answer: x.aud,
        explain: `${x.aud}. Main point: ${x.point}.`, summary: `${x.name}: ${x.aud}` };
    }
    if (k === 'twist' || k === 'name') {
      const right = x.name;
      const options = opts(right, others.map((o) => o.name), n);
      return { ...base, label: k === 'twist' ? 'Which parable has this twist?' : 'Which parable makes this point?',
        title: k === 'twist' ? x.twist : x.point, sub: null,
        options: options.map((t) => ({ key: t, text: t, sub: level === 'hard' ? null : PARABLES.find((o) => o.name === t).ref })), answer: right,
        explain: `${x.name} (${x.ref}). ${k === 'twist' ? `Point: ${x.point}.` : `Twist: ${x.twist}.`}`, summary: `${x.name}` };
    }
    return { ...base, label: 'What is the main point?', title: x.name, sub: x.ref,
      options: opts(x.point, others.map((o) => o.point), n).map((t) => ({ key: t, text: t })), answer: x.point,
      explain: `The twist: ${x.twist}. Told to: ${x.aud}.`, summary: `${x.name}: ${x.point}` };
  });
}

// ---------- 5. Letter Detective ----------
// clue: a clue → which letter. to / problem / author: a letter → its recipients, problem, or writer.
const LETTER_KINDS = { easy: ['clue', 'problem'], medium: ['clue', 'problem', 'to', 'author'], hard: ['clue', 'clue', 'problem', 'to'] };
const bookName = (id) => bookById(id).name;
export function letterQuestions(level, count, { from, kind } = {}) {
  const list = take(pool(LETTERS, level), count, from);
  const n = nOpts(level);
  return list.map((x) => {
    const k = kind || pick(LETTER_KINDS[level]);
    const others = LETTERS.filter((o) => o !== x);
    const base = { ids: [x.id], ref: `${bookName(x.book)} 1` };
    if (k === 'clue') {
      // Hard picks wrong letters by the same writer when it can (Paul vs Paul).
      let wrongs = others;
      if (level === 'hard') { const same = others.filter((o) => o.author === x.author); if (same.length >= n - 1) wrongs = same; }
      const clue = pick(x.clues);
      return { ...base, label: 'Which letter is this?', title: clue, sub: null,
        options: opts(x.book, wrongs.map((o) => o.book), n).map((b) => ({ key: b, text: bookName(b) })), answer: x.book,
        explain: `${bookName(x.book)}: from ${x.author} to ${x.to}.`, summary: `${clue}: ${bookName(x.book)}` };
    }
    if (k === 'author') {
      const wrongs = distinct(others.map((o) => o.author)).filter((a) => a !== x.author);
      return { ...base, label: 'Who wrote this letter?', title: bookName(x.book), sub: x.problem,
        options: opts(x.author, wrongs, Math.min(n, 4)).map((t) => ({ key: t, text: t })), answer: x.author,
        explain: `${x.author}, to ${x.to}.`, summary: `${bookName(x.book)}: ${x.author}` };
    }
    if (k === 'to') {
      return { ...base, label: 'Who was this letter written to?', title: bookName(x.book), sub: null,
        options: opts(x.to, others.map((o) => o.to), n).map((t) => ({ key: t, text: t })), answer: x.to,
        explain: `${x.to}. The problem: ${x.problem}.`, summary: `${bookName(x.book)}: ${x.to}` };
    }
    return { ...base, label: 'What situation is this letter answering?', title: bookName(x.book), sub: level === 'easy' ? `From ${x.author} to ${x.to}` : null,
      options: opts(x.problem, others.map((o) => o.problem), n).map((t) => ({ key: t, text: t })), answer: x.problem,
      explain: `${x.problem}. ${pick(x.clues)}.`, summary: `${bookName(x.book)}: ${x.problem}` };
  });
}

// ---------- 6. Genre Map ----------
export function bookQuestions(level, count, { from } = {}) {
  const list = take(level === 'easy' ? BOOK_GENRES.filter((b) => b.k) : BOOK_GENRES, count, from);
  return list.map((x) => {
    const b = bookById(x.book);
    const wrongs = FAMILIES.map((f) => f.id).filter((f) => f !== x.fam && !x.also.includes(f));
    const options = opts(x.fam, wrongs, nOpts(level));
    return {
      ids: [x.id], label: 'What kind of writing is this book mostly?', title: b.name,
      sub: level === 'hard' ? null : `${b.testament === 'OT' ? 'Old' : 'New'} Testament · ${b.chapters} chapters`,
      options: options.map((f) => ({ key: f, text: `${familyById(f).icon} ${famName(f)}` })), answer: x.fam,
      explain: `${b.name} is mostly ${famName(x.fam)}${x.also.length ? `, with ${x.also.map(famName).join(' and ')} too` : ''}.`,
      ref: `${b.name} 1`, summary: `${b.name}: ${famName(x.fam)}`,
    };
  });
}

// ---------- 7. Lesson questions (one genre) ----------
// tf: true or false (a tip or a myth). tip: pick the good rule. sign: pick the clue that points to this genre.
export function lessonQuestions(gid, level, count, { from } = {}) {
  const gen = genreById(gid);
  const facts = FACTS.filter((f) => f.g === gid);
  const out = [];
  const list = from || [];
  if (!from) {
    const kinds = shuffle(['tf', 'tf', 'tip', 'sign', 'tf', 'sign', 'tip', 'tf', 'tf', 'sign', 'tip', 'tf']).slice(0, count);
    const tfs = shuffle(facts);
    for (const k of kinds) list.push(k === 'tf' ? tfs.pop() || pick(facts) : { kind: k, g: gid });
  }
  for (const it of list) {
    if (it.kind === 'fact') {
      out.push({ ids: [it.id], label: `True or false? · ${gen.name}`, title: it.t, sub: null,
        options: [{ key: true, text: 'True' }, { key: false, text: 'False' }], answer: it.truth,
        explain: it.truth ? 'True. That\'s a good rule for reading it.' : `False. ${pick(gen.tips)}.`, ref: gen.read[0], summary: `${it.truth ? 'True' : 'False'}: ${it.t}` });
    } else if (it.kind === 'tip') {
      const right = pick(gen.tips);
      const myths = shuffle([...gen.myths, ...sample(GENRES.filter((o) => o.id !== gid).flatMap((o) => o.myths), 2)]);
      out.push({ ids: [], label: `Which is a good way to read ${gen.name}?`, title: null, sub: null,
        options: shuffle([right, ...myths.slice(0, nOpts(level) - 1)]).map((t) => ({ key: t, text: t })), answer: right,
        explain: right + '.', ref: gen.read[0], summary: `${gen.name}: ${right}` });
    } else {
      const right = pick(gen.signs);
      const otherFam = GENRES.filter((o) => genreById(o.id).fam !== gen.fam);
      const wrongs = sample(otherFam.flatMap((o) => o.signs), nOpts(level) - 1);
      out.push({ ids: [], label: `Which clue tells you you're reading ${gen.name}?`, title: null, sub: null,
        options: shuffle([right, ...wrongs]).map((t) => ({ key: t, text: t })), answer: right,
        explain: `Clues for ${gen.name}: ${gen.signs.join('; ')}.`, ref: gen.read[0], summary: `${gen.name}: ${right}` });
    }
  }
  return out;
}

// ---------- bosses and review ----------
// One genre's Boss: its lesson, its passages, its Read It Right questions, and its own game if it has one.
export function genreBossQuestions(gid, level) {
  const qs = [
    ...lessonQuestions(gid, level, lv(level, 3, 4, 4)),
    ...nameQuestions(level, lv(level, 3, 3, 4), { g: gid }),
    ...rightQuestions(level, lv(level, 2, 3, 4), { g: gid }),
  ];
  if (gid === 'parable') qs.push(...parableQuestions(level, lv(level, 2, 3, 3)));
  if (gid === 'letter') qs.push(...letterQuestions(level, lv(level, 2, 3, 3)));
  if (['praise', 'lament', 'thanks', 'royal', 'song', 'proverb'].includes(gid)) qs.push(...lineQuestions(level, lv(level, 1, 2, 2)));
  return shuffle(qs);
}
export function finalBossQuestions(level) {
  return shuffle([
    ...nameQuestions(level, lv(level, 4, 5, 6)),
    ...rightQuestions(level, lv(level, 3, 3, 4)),
    ...lineQuestions(level, lv(level, 2, 2, 3)),
    ...parableQuestions(level, lv(level, 2, 2, 3)),
    ...letterQuestions(level, lv(level, 2, 2, 3)),
    ...bookQuestions(level, lv(level, 2, 2, 3)),
  ]);
}
// One question about an item, for Daily Review.
export function reviewQuestion(item, level) {
  const from = [item];
  switch (item.kind) {
    case 'name': return nameQuestions(level, 1, { from })[0];
    case 'right': return rightQuestions(level, 1, { from })[0];
    case 'line': return lineQuestions(level, 1, { from })[0];
    case 'parable': return parableQuestions(level, 1, { from })[0];
    case 'letter': return letterQuestions(level, 1, { from })[0];
    case 'book': return bookQuestions(level, 1, { from })[0];
    case 'fact': return lessonQuestions(item.g, level, 1, { from })[0];
    default: return null;
  }
}
// How many items each genre has, for its page.
export const genreItems = (gid) => ALL_ITEMS.filter((x) => x.g === gid && x.kind !== 'fact');
