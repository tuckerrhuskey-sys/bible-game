import { h, add, shuffle } from '../util.js';
import { refEl } from './common.js';

// One entry per name, so every name on the left has exactly one match.
function pairs(pack, max) {
  const byName = new Map();
  for (const p of shuffle(pack.people)) if (!byName.has(p.name)) byName.set(p.name, p);
  return shuffle([...byName.values()]).slice(0, max);
}

export const people = {
  id: 'people',
  name: 'Key People',
  icon: '👥',
  desc: 'Match each person to what they did',
  scopes: ['chapter', 'book'],
  available: (p) => new Set(p.people.map((x) => x.name)).size >= 2,
  run(root, pack, finish) {
    const set = pairs(pack, { easy: 4, medium: 5, hard: 7 }[pack.level] || 5);
    let selected = null, mistakes = 0, matched = 0;
    const left = set.map((p) => h('button', { class: 'mitem', 'data-name': p.name }, p.name));
    const right = shuffle(set).map((p) => h('button', { class: 'mitem', 'data-name': p.name }, p.did));
    const refs = h('div', { class: 'card', style: { marginTop: '12px' } }, h('b', {}, 'Matched'));
    const choose = (btn, side) => {
      if (btn.classList.contains('ok')) return;
      if (!selected || selected.side === side) {
        (selected?.btn)?.classList.remove('sel');
        selected = { btn, side };
        btn.classList.add('sel');
        return;
      }
      const a = selected.btn, b = btn;
      a.classList.remove('sel');
      selected = null;
      if (a.dataset.name === b.dataset.name) {
        a.classList.add('ok'); b.classList.add('ok');
        matched++;
        const p = set.find((x) => x.name === a.dataset.name);
        refs.append(h('div', {}, `${p.name} `, refEl(pack, p.r)));
        if (matched === set.length) {
          setTimeout(() => finish({ passed: true, score: set.length, total: set.length + mistakes, note: mistakes ? `${mistakes} wrong tr${mistakes === 1 ? 'y' : 'ies'} along the way.` : 'Perfect, no mistakes!' }), 600);
        }
      } else {
        mistakes++;
        [a, b].forEach((x) => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 500); });
      }
    };
    left.forEach((b) => b.addEventListener('click', () => choose(b, 'L')));
    right.forEach((b) => b.addEventListener('click', () => choose(b, 'R')));
    add(root, 
      h('p', { class: 'note' }, 'Tap a name, then tap what they did.'),
      h('div', { class: 'match' }, h('div', { class: 'col' }, left), h('div', { class: 'col' }, right)),
      refs);
  },
};
