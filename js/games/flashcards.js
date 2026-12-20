import { h, add, shuffle, sample } from '../util.js';
import { refEl } from './common.js';
import { byLevel } from '../content.js';

const BOOK_COUNT = { easy: 12, medium: 20, hard: 30 };

function cardsFor(pack) {
  const cards = [
    ...byLevel(pack.quiz, pack.level, 3).map((q) => ({ front: q.q, back: q.a, r: q.r })),
    ...pack.people.map((p) => ({ front: `${p.name}: what did they do here?`, back: p.did, r: p.r })),
  ];
  if (pack.keyVerse) cards.push({ front: `What is the key verse of ${pack.label}?`, back: pack.keyVerse.ref, r: pack.keyVerse.ref, refOnly: true });
  return pack.scope === 'book' ? sample(cards, BOOK_COUNT[pack.level] || 20) : shuffle(cards);
}

export const flashcards = {
  id: 'flashcards',
  name: 'Flashcards',
  icon: '🗂️',
  desc: 'Tap to flip. Keep going until you know them all',
  scopes: ['chapter', 'book'],
  available: (p) => p.quiz.length + p.people.length >= 3,
  run(root, pack, finish) {
    const queue = cardsFor(pack);
    const total = queue.length;
    let known = 0, again = 0;
    const step = () => {
      root.replaceChildren();
      const c = queue[0];
      const card = h('div', { class: 'flash', role: 'button', 'aria-label': 'Flip card' },
        h('div', { class: 'flash-inner' },
          h('div', { class: 'flash-face' }, c.front, h('span', { class: 'hint' }, 'Tap to flip')),
          h('div', { class: 'flash-face back' }, c.refOnly ? refEl(pack, c.r) : h('div', {}, c.back, h('div', {}, refEl(pack, c.r))))));
      const btns = h('div', { class: 'row', style: { visibility: 'hidden' } },
        h('button', { class: 'btn secondary', onclick: () => { again++; queue.push(queue.shift()); step(); } }, '↺ Again'),
        h('button', { class: 'btn', onclick: () => { known++; queue.shift(); queue.length ? step() : finish({ passed: true, score: total, total, note: again ? `You repeated ${again} card${again === 1 ? '' : 's'}.` : 'Knew them all first try!' }); } }, '✓ Got it'));
      card.addEventListener('click', () => { card.classList.toggle('flipped'); btns.style.visibility = 'visible'; });
      add(root, h('div', { class: 'progress-line' }, h('span', {}, `${known} of ${total} known`), h('span', {}, `${queue.length} left`)), card, btns);
    };
    step();
  },
};
