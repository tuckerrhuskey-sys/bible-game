import { h, add, shuffle, sample } from '../util.js';
import { progressLine, feedback } from './common.js';

export const chaptermatch = {
  id: 'chaptermatch',
  name: 'Chapter Match',
  icon: '🧩',
  desc: 'Given an event, pick which chapter it\'s in',
  scopes: ['book'],
  available: (p) => p.chapters.filter((c) => c.events.length).length >= 2,
  run(root, pack, finish) {
    const chNums = pack.chapters.map((c) => c.ch);
    const rounds = sample(pack.events, { easy: 8, medium: 10, hard: 15 }[pack.level] || 10);
    let i = 0, score = 0;
    const step = () => {
      root.replaceChildren();
      const ev = rounds[i];
      // Mix in nearby chapters so it isn't too easy in long books.
      // Easy: any chapters. Medium: nearby chapters. Hard: the closest neighbours.
      const others = chNums.filter((n) => n !== ev.ch);
      const near = others.slice().sort((a, b) => Math.abs(a - ev.ch) - Math.abs(b - ev.ch));
      const from = pack.level === 'easy' ? shuffle(others) : pack.level === 'hard' ? near.slice(0, 3) : shuffle(near.slice(0, 8));
      const wrong = from.slice(0, Math.min(3, others.length));
      const opts = shuffle([ev.ch, ...wrong]);
      const next = h('button', { class: 'btn', hidden: true, onclick: () => (++i < rounds.length ? step() : finish({ score, total: rounds.length, passed: score / rounds.length >= 0.8 })) }, i + 1 < rounds.length ? 'Next' : 'See results');
      const fb = h('div');
      const btns = opts.map((n) => h('button', { class: 'choice', onclick: () => {
        if (!next.hidden) return;
        const ok = n === ev.ch;
        if (ok) score++;
        btns.forEach((b, k) => {
          if (opts[k] === ev.ch) b.classList.add('correct');
          else if (opts[k] === n) b.classList.add('wrong');
        });
        fb.replaceWith(feedback(ok, pack, ev.r));
        next.hidden = false;
      } }, `Chapter ${n}`));
      add(root, progressLine(i, rounds.length, `Score ${score}`), h('div', { class: 'question' }, ev.t), h('div', { class: 'grid2' }, btns), fb, next);
    };
    step();
  },
};
