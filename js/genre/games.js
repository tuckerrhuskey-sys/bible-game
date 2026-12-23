// Genre mode games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, g (one genre, for its Lesson Quiz and Boss), items (Daily Review), reviewing }
//   finish({ passed, score, total, note, review })
// The questions come from js/genre/data.js as plain objects; quizRun shows them.
import { h, add } from '../util.js';
import * as gst from './store.js';
import {
  lv, nameQuestions, rightQuestions, lineQuestions, parableQuestions, letterQuestions, bookQuestions,
  lessonQuestions, genreBossQuestions, finalBossQuestions, reviewQuestion, genreById,
} from './data.js';

// ---------- shared bits ----------
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null,
  r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text);

function promptCard(q) {
  return h('div', { class: 'card st-prompt' },
    q.tag ? h('div', { class: 'sub-label' }, q.tag) : null,
    q.quote ? h('div', { class: 'gn-quote' }, q.quote.map((line, i) => h('div', { class: `gn-line ${line === '…' ? 'blank' : ''}` }, h('span', { class: 'gn-n' }, i + 1), line))) : null,
    q.title ? h('div', { class: 'question', style: { margin: 0 } }, q.title) : null,
    q.sub ? h('div', { class: 'gn-sub' }, q.sub) : null);
}

function choices(root, q, onPick) {
  const wrap = h('div', { class: 'choices' });
  let locked = false;
  q.options.forEach((opt) => {
    const b = h('button', { class: 'choice' }, opt.text, opt.sub ? h('div', { class: 'gn-opt-sub' }, opt.sub) : null);
    b.addEventListener('click', () => {
      if (locked) return;
      locked = true;
      const ok = opt.key === q.answer;
      b.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) [...wrap.children][q.options.findIndex((o) => o.key === q.answer)]?.classList.add('correct');
      onPick(ok);
    });
    wrap.append(b);
  });
  add(root, wrap);
}

// A run of questions. Pass 80% unless told otherwise.
function quizRun(root, qs, finish, { pass = 0.8, note, reviewing = false } = {}) {
  qs = qs.filter(Boolean);
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough questions here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), h('div', { class: 'sub-label' }, q.label), promptCard(q));
    const after = h('div');
    choices(root, q, (ok) => {
      if (ok) score++;
      for (const id of q.ids || []) gst.answered(id, ok, { reviewing });
      review.push(reviewRow(ok, q.summary));
      add(after, feedback(ok, q.explain, q.ref),
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    });
    add(root, after);
    window.scrollTo(0, 0);
  };
  const end = () => {
    const passed = score >= qs.length * pass;
    finish({ passed, score, total: qs.length, review, note: typeof note === 'function' ? note(passed) : note });
  };
  step();
}

// ---------- the games ----------
const simple = (id, name, icon, desc, build) => ({
  id, name, icon, desc,
  run(root, { level }, finish) { quizRun(root, build(level), finish); },
});
export const name = simple('name', 'Name That Genre', '🏷️', 'Read a passage summary and name what kind of writing it is',
  (level) => nameQuestions(level, lv(level, 8, 10, 12)));
export const right = simple('right', 'Read It Right', '🔍', 'Pick the reading that fits the genre, and skip the common mistakes',
  (level) => rightQuestions(level, lv(level, 6, 8, 10)));
export const lines = simple('lines', 'Parallelism Puzzles', '🪞', 'Finish a line of Hebrew poetry and tell how its two halves fit',
  (level) => lineQuestions(level, lv(level, 8, 10, 12)));
export const parables = simple('parables', 'Parable Decoder', '🌱', 'Main point, audience, and twist of Jesus\' parables',
  (level) => parableQuestions(level, lv(level, 8, 10, 12)));
export const letters = simple('letters', 'Letter Detective', '✉️', 'Who wrote it, to whom, and what problem it answers',
  (level) => letterQuestions(level, lv(level, 8, 10, 12)));
export const books = simple('books', 'Sort the Books', '🗂️', 'Sort books of the Bible by their main kind of writing',
  (level) => bookQuestions(level, lv(level, 10, 12, 15)));

export const lesson = {
  id: 'lesson', name: 'Lesson Quiz', icon: '📝', desc: 'True or false, clues, and good reading rules for this genre',
  run(root, { level, g }, finish) { quizRun(root, lessonQuestions(g, level, lv(level, 6, 8, 10)), finish); },
};
export const boss = {
  id: 'boss', name: 'Genre Boss', icon: '🏆', desc: 'A mixed final test. Beat it on Medium or Hard to master the genre',
  run(root, { level, g }, finish) {
    const gen = genreById(g);
    quizRun(root, genreBossQuestions(g, level), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${gen.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${gen.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Genre Boss', icon: '👑', desc: 'Every genre and every game in one test',
  run(root, { level }, finish) {
    quizRun(root, finalBossQuestions(level), finish, {
      note: (passed) => (passed ? '👑 You can tell how every part of the Bible is written!' : 'Get 80% to beat the Whole Genre Boss.'),
    });
  },
};
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅', desc: 'What you missed comes back on a growing schedule',
  run(root, { items, level, reviewing = true }, finish) {
    quizRun(root, items.map((x) => reviewQuestion(x, level)), finish, { reviewing });
  },
};

export const MAIN_GAMES = [name, right, lines, parables, letters, books];
export const GENRE_GAMES = [lesson];
export const GAMES = [...MAIN_GAMES, lesson, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
