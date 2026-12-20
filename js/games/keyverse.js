import { h, add, shuffle } from '../util.js';
import { refEl } from './common.js';
import { VERSES } from '../../data/verses.js';

const STOP = new Set('that this with from have they them their there were which will your when what into unto shall said also than then because about would could should been being upon over under after before where while these those whom whose very just only even more most such some each every other ever none nothing among against through until shall'.split(' '));

// Pick up to `n` meaningful words (longest first), then put them back in reading order.
function chooseBlanks(tokens, n, minLen = 4) {
  const cands = tokens
    .map((t, i) => ({ i, w: t.word }))
    .filter((t) => t.w && t.w.length >= minLen && !STOP.has(t.w.toLowerCase()));
  const picked = [];
  const used = new Set();
  for (const c of cands.sort((a, b) => b.w.length - a.w.length)) {
    if (picked.length >= n) break;
    if (used.has(c.w.toLowerCase())) continue;
    used.add(c.w.toLowerCase());
    picked.push(c.i);
  }
  return picked.sort((a, b) => a - b);
}

export const keyverse = {
  id: 'keyverse',
  name: 'Key Verse',
  icon: '✨',
  desc: 'Fill in the blanks of the one verse worth remembering',
  scopes: ['chapter', 'book'],
  available: (p) => !!p.keyVerse?.text,
  run(root, pack, finish) {
    const kv = pack.keyVerse;
    // Split into word tokens while keeping punctuation/spacing attached.
    const tokens = kv.text.match(/[A-Za-z’'-]+|[^A-Za-z’'-]+/g).map((t) => ({ raw: t, word: /^[A-Za-z]/.test(t) ? t : null }));
    const words = tokens.filter((t) => t.word).length;
    const lvl = pack.level || 'medium';
    const count = lvl === 'easy' ? 3 : lvl === 'hard' ? Math.min(14, Math.max(6, Math.round(words / 2.5))) : Math.min(7, Math.max(4, Math.round(words / 5)));
    const blankIdx = chooseBlanks(tokens, count, lvl === 'hard' ? 3 : 4);
    // Hard: add decoy words from other key verses in this book.
    const used = new Set(blankIdx.map((i) => tokens[i].word.toLowerCase()));
    const decoys = lvl !== 'hard' ? [] : shuffle(Object.values(VERSES[pack.bookId] || {}).join(' ').match(/[A-Za-z]{5,}/g) || [])
      .filter((w) => !used.has(w.toLowerCase()) && !STOP.has(w.toLowerCase()) && (used.add(w.toLowerCase()), true)).slice(0, 4);
    let cur = 0, mistakes = 0;
    const blankEls = new Map();
    const verse = h('div', { class: 'verse' }, tokens.map((t, i) => {
      if (!blankIdx.includes(i)) return t.raw;
      const b = h('span', { class: 'blank' }, '\u00a0');
      blankEls.set(i, b);
      return b;
    }));
    const mark = () => blankIdx.forEach((bi, k) => blankEls.get(bi).classList.toggle('active', k === cur));
    const bank = h('div', { class: 'bank' }, shuffle([...blankIdx.map((bi) => tokens[bi].word), ...decoys]).map((word) => {
      const w = h('button', { class: 'word' }, word);
      w.addEventListener('click', () => {
        const want = tokens[blankIdx[cur]].word;
        if (word.toLowerCase() === want.toLowerCase()) {
          // Use the first unused button with that word so duplicate words work.
          const el = blankEls.get(blankIdx[cur]);
          el.textContent = want;
          el.classList.add('ok');
          w.classList.add('used');
          cur++;
          mark();
          if (cur === blankIdx.length) done();
        } else {
          mistakes++;
          w.classList.add('no');
          setTimeout(() => w.classList.remove('no'), 450);
        }
      });
      return w;
    }));
    const done = () => {
      bank.replaceWith(h('div', { class: 'feedback good' }, '✓ Complete! Say it out loud a couple of times, then look it up in your Bible: ', refEl(pack, kv.ref)));
      add(root, h('button', { class: 'btn', onclick: () => finish({ passed: lvl !== 'hard' || mistakes <= 2, score: blankIdx.length, total: blankIdx.length + mistakes, note: lvl === 'hard' && mistakes > 2 ? `${mistakes} wrong taps. On Hard you need 2 or fewer to check it off.` : mistakes ? `${mistakes} wrong tap${mistakes === 1 ? '' : 's'}.` : 'No mistakes!' }) }, 'Finish'));
    };
    mark();
    add(root, 
      h('div', { class: 'progress-line' }, h('span', {}, refEl(pack, kv.ref)), h('span', {}, 'Tap the words in order')),
      verse,
      h('div', { class: 'translation' }, `${kv.translation} (public domain). Read it in context in your own Bible.`),
      bank);
  },
};
