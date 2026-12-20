import { h } from '../util.js';
import { fullRef } from '../content.js';

export const refEl = (pack, r) => (r ? h('span', { class: 'ref' }, fullRef(pack.book, r)) : null);

export function progressLine(i, total, right) {
  return h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
}

// Right/wrong box shown after an answer, always pointing back to the verse reference.
export function feedback(ok, pack, r, extra) {
  return h('div', { class: `feedback ${ok ? 'good' : 'bad'}` },
    ok ? '✓ Correct' : '✗ Not quite', extra ? h('div', {}, extra) : null,
    r ? h('div', {}, 'Look it up: ', refEl(pack, r)) : null);
}
