import { shuffle, sample } from '../util.js';
import { progressLine } from './common.js';
import { byLevel } from '../content.js';
import { askQuestion, isTypeable } from './quiz.js';

const BOOK_COUNT = { easy: 8, medium: 12, hard: 20 };

export const typing = {
  id: 'typing',
  name: 'Typing Game',
  icon: '⌨️',
  desc: 'Type the answer from memory (small typos forgiven)',
  scopes: ['chapter', 'book'],
  available: (p) => p.quiz.filter(isTypeable).length >= 3,
  run(root, pack, finish) {
    const pool = byLevel(pack.quiz.filter(isTypeable), pack.level, 3);
    const qs = pack.scope === 'book' ? sample(pool, BOOK_COUNT[pack.level] || 12) : shuffle(pool);
    let i = 0, score = 0;
    const step = () => {
      root.replaceChildren();
      askQuestion(root, pack, qs[i], {
        typed: true,
        header: progressLine(i, qs.length, `Score ${score}`),
        onAnswer: (ok) => { if (ok) score++; },
        nextLabel: i + 1 < qs.length ? 'Next' : 'See results',
        onNext: () => (++i < qs.length ? step() : finish({ score, total: qs.length, passed: score / qs.length >= 0.8 })),
      });
    };
    step();
  },
};
