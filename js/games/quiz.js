import { h, add, shuffle, sample, answerMatches } from '../util.js';
import { progressLine, feedback } from './common.js';
import { byLevel } from '../content.js';

const BOOK_COUNT = { easy: 10, medium: 15, hard: 25 };
export const isTypeable = (q) => !q.noType && q.a.length <= 30;
const DIFF_LABEL = { 2: 'Medium', 3: 'Hard' };

// Renders one question. Multiple choice, or (Hard mode) a typed answer with no options shown.
// Calls onAnswer(correct) once answered; returns nothing.
// Optional on q: from (a badge saying where it's from), why (shown after answering), match(typed) (custom check).
export function askQuestion(root, pack, q, { typed, header, onAnswer, nextLabel, onNext }) {
  const next = h('button', { class: 'btn', hidden: true, onclick: onNext }, nextLabel);
  const fb = h('div');
  let answered = false;
  const reveal = (ok) => {
    answered = true;
    fb.replaceChildren(feedback(ok, pack, q.r, [ok && !typed ? null : h('div', {}, `Answer: ${q.a}`), q.why ? h('div', {}, q.why) : null]));
    next.hidden = false;
    onAnswer(ok);
  };
  let body;
  if (typed) {
    const input = h('input', { class: 'answer', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Type your answer' });
    const check = h('button', { class: 'btn' }, 'Check');
    const skip = h('button', { class: 'btn secondary' }, 'I don\'t know');
    const go = (giveUp) => {
      if (answered) return;
      if (!giveUp && !input.value.trim()) return input.focus();
      input.disabled = true; check.hidden = true; skip.hidden = true;
      reveal(!giveUp && (q.match ? q.match(input.value) : answerMatches(input.value, [q.a, ...q.alt])));
      next.focus();
    };
    check.addEventListener('click', () => go(false));
    skip.addEventListener('click', () => go(true));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); answered ? onNext() : go(false); } });
    body = [input, check, skip];
    setTimeout(() => input.focus(), 50);
  } else {
    const buttons = shuffle([q.a, ...q.w.slice(0, 3)]).map((o) => h('button', {
      class: 'choice',
      onclick: () => {
        if (answered) return;
        buttons.forEach((b) => {
          if (b.textContent === q.a) b.classList.add('correct');
          else if (b.textContent === o) b.classList.add('wrong');
        });
        reveal(o === q.a);
      },
    }, o));
    body = h('div', { class: 'choices' }, buttons);
  }
  add(root, header,
    h('div', { class: 'qtags' },
      q.from ? h('span', { class: 'badge' }, q.from) : null,
      pack.scope === 'book' && q.ch ? h('span', { class: 'badge' }, `Chapter ${q.ch}`) : null,
      DIFF_LABEL[q.d] ? h('span', { class: `badge lvl${q.d}` }, DIFF_LABEL[q.d]) : null),
    h('div', { class: 'question' }, q.q), body, fb, next);
}

export const quiz = {
  id: 'quiz',
  name: 'Quiz',
  bookName: 'Book Quiz',
  icon: '❓',
  desc: 'Multiple choice. On Hard you type the answers',
  bookDesc: 'Questions mixed from every chapter',
  scopes: ['chapter', 'book'],
  available: (p) => p.quiz.length >= 3,
  run(root, pack, finish) {
    const pool = byLevel(pack.quiz, pack.level, 3);
    const qs = pack.scope === 'book' ? sample(pool, BOOK_COUNT[pack.level] || 15) : shuffle(pool);
    let i = 0, score = 0;
    const step = () => {
      root.replaceChildren();
      const q = qs[i];
      askQuestion(root, pack, q, {
        typed: pack.level === 'hard' && isTypeable(q),
        header: progressLine(i, qs.length, `Score ${score}`),
        onAnswer: (ok) => { if (ok) score++; },
        nextLabel: i + 1 < qs.length ? 'Next' : 'See results',
        onNext: () => (++i < qs.length ? step() : finish({ score, total: qs.length, passed: score / qs.length >= 0.8 })),
      });
    };
    step();
  },
};
