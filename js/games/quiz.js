import { h, add, shuffle, sample } from '../util.js';
import { progressLine, feedback } from './common.js';

export const quiz = {
  id: 'quiz',
  name: 'Quiz',
  bookName: 'Book Quiz',
  icon: '❓',
  desc: 'Multiple choice questions',
  bookDesc: '15 questions mixed from every chapter',
  scopes: ['chapter', 'book'],
  available: (p) => p.quiz.length >= 3,
  run(root, pack, finish) {
    const qs = pack.scope === 'book' ? sample(pack.quiz, 15) : shuffle(pack.quiz);
    let i = 0, score = 0;
    const step = () => {
      root.replaceChildren();
      const q = qs[i];
      const opts = shuffle([q.a, ...q.w.slice(0, 3)]);
      const next = h('button', { class: 'btn', hidden: true, onclick: () => (++i < qs.length ? step() : finish({ score, total: qs.length, passed: score / qs.length >= 0.8 })) }, i + 1 < qs.length ? 'Next' : 'See results');
      const fb = h('div');
      const buttons = opts.map((o) => h('button', {
        class: 'choice',
        onclick: () => {
          if (!next.hidden) return;
          const ok = o === q.a;
          if (ok) score++;
          buttons.forEach((b) => {
            if (b.textContent === q.a) b.classList.add('correct');
            else if (b.textContent === o) b.classList.add('wrong');
          });
          fb.replaceWith(feedback(ok, pack, q.r, ok ? null : `Answer: ${q.a}`));
          next.hidden = false;
        },
      }, o));
      add(root, 
        progressLine(i, qs.length, `Score ${score}`),
        pack.scope === 'book' && q.ch ? h('div', { class: 'badge' }, `Chapter ${q.ch}`) : null,
        h('div', { class: 'question' }, q.q),
        h('div', { class: 'choices' }, buttons), fb, next);
    };
    step();
  },
};
