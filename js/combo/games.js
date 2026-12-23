// Combo games. Each: { id, name, icon, desc, async prep({ level, allowed, ids }), run(root, prepared, finish) }
//   prep loads what the game needs and returns the pack that run() plays, or null if there isn't enough.
//   MIX_GAMES draw from the chapters in the mix. LIBRARY_GAMES and the Boss always use the whole Bible.
import { h, add, shuffle } from '../util.js';
import { askQuestion, isTypeable } from '../games/quiz.js';
import { flashcards as flashcardGame } from '../games/flashcards.js';
import { people as peopleGame } from '../games/people.js';
import { truefalse as truefalseGame } from '../games/truefalse.js';
import { progressLine, refEl } from '../games/common.js';
import { dragList } from '../people/games.js';
import * as cst from './store.js';
import {
  drawChapters, mixedQuestions, mixedStatements, mixedPeople, clueQuestions, sideStatements,
  linkQuestions, shelfQuestions, orderBooks, questionById,
} from './data.js';

const lv = (level, easy, medium, hard) => ({ easy, medium, hard })[level];
const PASS = 0.8;
const EMPTY = { scope: 'mix', book: null, quiz: [], tf: [], people: [] }; // what the shared games expect

// Asks a list of questions. Missed ones go to Daily Review.
function askAll(root, { qs, level, typed = level === 'hard', reviewing = false, note }, finish) {
  const pack = { ...EMPTY, level };
  const missed = [];
  let i = 0, score = 0;
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    askQuestion(root, pack, q, {
      typed: typed && isTypeable(q),
      header: progressLine(i, qs.length, `Score ${score}`),
      onAnswer: (ok) => {
        cst.answered(q.id, ok, { reviewing });
        if (ok) score++; else missed.push(q);
      },
      nextLabel: i + 1 < qs.length ? 'Next' : 'See results',
      onNext: () => {
        if (++i < qs.length) { step(); window.scrollTo(0, 0); return; }
        const passed = score / qs.length >= PASS;
        finish({
          score, total: qs.length, passed, note: note?.(passed),
          review: missed.map((q2) => h('div', { class: 'mem-review' }, q2.from ? h('b', {}, `${q2.from}${q2.from.endsWith('?') ? '' : ':'} `) : null, `${q2.q} → ${q2.a} `, refEl(pack, q2.r))),
        });
      },
    });
  };
  step();
}
const enough = (list, n) => list.length >= n;

// ---------- mixed trivia ----------
const quiz = {
  id: 'quiz', name: 'Mixed Quiz', icon: '❓', desc: 'Questions from all over. On Hard you type the answers',
  async prep({ level, allowed }) {
    const qs = mixedQuestions(await drawChapters(allowed), level, lv(level, 10, 15, 20));
    return enough(qs, 3) && { qs, level };
  },
  run: askAll,
};
const typing = {
  id: 'typing', name: 'Mixed Typing', icon: '⌨️', desc: 'Type each answer from memory (small typos forgiven)',
  async prep({ level, allowed }) {
    const qs = mixedQuestions(await drawChapters(allowed), level, lv(level, 8, 12, 15), isTypeable);
    return enough(qs, 3) && { qs, level, typed: true };
  },
  run: askAll,
};
const flashcards = {
  id: 'flashcards', name: 'Mixed Flashcards', icon: '🗂️', desc: 'Tap to flip. Keep going until you know them all',
  async prep({ level, allowed }) {
    const qs = mixedQuestions(await drawChapters(allowed), level, lv(level, 12, 20, 25));
    return enough(qs, 3) && { ...EMPTY, level: 'hard', quiz: qs.map((q) => ({ ...q, q: `${q.from}: ${q.q}` })) };
  },
  run: (root, pack, finish) => flashcardGame.run(root, pack, finish),
};
const people = {
  id: 'people', name: 'Who Did What?', icon: '👥', desc: 'Match people from different books to what they did',
  async prep({ level, allowed }) {
    const list = mixedPeople(await drawChapters(allowed), level, lv(level, 4, 5, 7));
    return enough(list, 3) && { ...EMPTY, level, people: list };
  },
  run: (root, pack, finish) => peopleGame.run(root, pack, finish),
};
const truefalse = {
  id: 'truefalse', name: 'True or False Speed Run', icon: '⚡', desc: '30 seconds. Swipe right for true, left for false',
  async prep({ level, allowed }) {
    const tf = mixedStatements(await drawChapters(allowed), level, 60);
    return enough(tf, 3) && { ...EMPTY, level, tf };
  },
  run(root, pack, finish) { return truefalseGame.run(root, { ...pack }, finish); },
};

// ---------- the whole library ----------
const which = {
  id: 'which', name: 'Which Book?', icon: '🔎', desc: 'Read a clue and name the book. On Hard you type it',
  prep: async ({ level }) => ({ level, qs: clueQuestions(level, lv(level, 10, 15, 20)) }),
  run: askAll,
};
const links = {
  id: 'links', name: 'Old Meets New', icon: '🔗', desc: 'Match New Testament passages to the Old Testament stories behind them',
  prep: async ({ level }) => ({ level, qs: linkQuestions(level, lv(level, 8, 10, 12)) }),
  run: askAll,
};
const sides = {
  id: 'sides', name: 'Old or New?', icon: '↔️', desc: '30 seconds. Swipe left for Old Testament, right for New',
  prep: async ({ level }) => ({ ...EMPTY, level, tf: sideStatements(level), sides: ['Old', 'New'] }),
  run: (root, pack, finish) => truefalseGame.run(root, pack, finish),
};
const shelf = {
  id: 'shelf', name: 'Bookshelf Quiz', icon: '📚', desc: 'Sections, neighbors, and lengths of the 66 books',
  prep: async ({ level }) => ({ level, qs: shelfQuestions(level, lv(level, 8, 12, 15)) }),
  run: askAll,
};
const ROUNDS = 3;
const order = {
  id: 'order', name: 'Book Order', icon: '🔢', desc: 'Drag books into the order they come in your Bible',
  prep: async ({ level }) => ({ rounds: Array.from({ length: ROUNDS }, () => orderBooks(level)) }),
  run(root, { rounds }, finish) {
    let i = 0, firstTry = 0;
    const step = () => {
      root.replaceChildren();
      const right = rounds[i];
      let items = shuffle(right);
      while (items.every((b, k) => b === right[k])) items = shuffle(right);
      items = items.map((b) => [b.name, b]);
      let tries = 0, done = false;
      const list = h('div', { class: 'order' });
      dragList(list, () => items, (next) => { items = next; });
      const check = h('button', { class: 'btn', onclick: () => {
        if (done) {
          if (++i < rounds.length) return step();
          return finish({ score: firstTry, total: rounds.length, passed: firstTry >= 2, note: 'Get 2 of 3 right on the first try to beat this.' });
        }
        tries++;
        const rows = [...list.children];
        const oks = rows.map((row, k) => row._ev[1] === right[k]);
        rows.forEach((row, k) => { row.classList.toggle('ok', oks[k]); row.classList.toggle('no', !oks[k]); });
        done = oks.every(Boolean);
        if (done) {
          if (tries === 1) firstTry++;
          list.style.pointerEvents = 'none';
        }
        check.textContent = !done ? 'Check again' : i + 1 < rounds.length ? 'Next round' : 'See results';
      } }, 'Check order');
      add(root, progressLine(i, rounds.length, `First try: ${firstTry}`), h('p', { class: 'note' }, 'Drag the books into Bible order (first at the top).'), list, check);
    };
    step();
  },
};

// ---------- Boss and Daily Review ----------
export const boss = {
  id: 'boss', name: 'Whole Bible Boss', icon: '🏆', desc: 'Trivia, clues, links, and the bookshelf, all in one test',
  async prep({ level }) {
    const trivia = mixedQuestions(await drawChapters(cst.chaptersIn({ kind: 'all' })), level, lv(level, 10, 13, 15));
    const n = lv(level, [4, 3, 3], [5, 4, 3], [6, 5, 4]);
    return {
      level, qs: shuffle([...trivia, ...clueQuestions(level, n[0]), ...linkQuestions(level, n[1]), ...shelfQuestions(level, n[2])]),
      note: (passed) => (!passed ? 'Get 80% to beat the Boss.' : level === 'easy' ? 'Cleared! Beat it on Medium or Hard to master it.' : '🏆 Whole Bible Boss mastered!'),
    };
  },
  run: askAll,
};
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  async prep({ level, ids }) {
    const qs = [];
    for (const id of ids) {
      const q = await questionById(id, level);
      if (q) qs.push(q); else cst.forget(id);
      if (qs.length === 15) break;
    }
    return qs.length > 0 && { qs, level, typed: false, reviewing: true };
  },
  run: askAll,
};

export const MIX_GAMES = [quiz, typing, flashcards, people, truefalse];
export const LIBRARY_GAMES = [which, links, sides, order, shelf];
export const gameById = (id) => [...MIX_GAMES, ...LIBRARY_GAMES, boss].find((g) => g.id === id);
