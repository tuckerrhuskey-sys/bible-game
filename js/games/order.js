import { h, add, shuffle, sample } from '../util.js';
import { refEl } from './common.js';

function eventsFor(pack) {
  const n = { easy: 4, medium: 6, hard: 9 }[pack.level] || 6;
  if (pack.scope === 'chapter') {
    // Keep a random subset, still in story order.
    const keep = new Set(sample(pack.events.map((_, i) => i), n));
    return pack.events.filter((_, i) => keep.has(i));
  }
  // Book: one event from each of up to n chapters, in story order.
  const chs = sample(pack.chapters.filter((c) => c.events.length), n).sort((a, b) => a.ch - b.ch);
  return chs.map((c) => c.events[Math.floor(Math.random() * c.events.length)]);
}

export const order = {
  id: 'order',
  name: 'Put It in Order',
  icon: '🔢',
  desc: 'Drag the events into the order they happened',
  scopes: ['chapter', 'book'],
  available: (p) => (p.scope === 'chapter' ? p.events.length >= 3 : p.chapters.filter((c) => c.events.length).length >= 3),
  run(root, pack, finish) {
    const correct = eventsFor(pack);
    let items = shuffle(correct);
    while (items.length > 1 && items.every((e, i) => e === correct[i])) items = shuffle(correct);
    let tries = 0;
    const list = h('div', { class: 'order' });
    const render = () => {
      list.replaceChildren(...items.map((e, i) => {
        const row = h('div', { class: 'oitem' },
          h('span', { class: 'num' }, i + 1),
          h('span', { class: 'txt' }, e.t),
          h('span', { class: 'handle', 'aria-hidden': 'true' }, '☰'));
        row._ev = e;
        enableDrag(row);
        return row;
      }));
    };
    function enableDrag(row) {
      row.addEventListener('pointerdown', (down) => {
        if (down.button !== 0) return;
        down.preventDefault();
        row.setPointerCapture(down.pointerId);
        row.classList.add('dragging');
        let anchor = down.clientY; // pointer Y that corresponds to the row's resting spot
        const center = (el) => { const b = el.getBoundingClientRect(); return b.top + b.height / 2; };
        const move = (e) => {
          row.style.transform = `translateY(${e.clientY - anchor}px)`;
          // Keep swapping with neighbours until the row sits in the right slot (handles fast drags).
          for (let guard = 0; guard < 20; guard++) {
            const rows = [...list.children];
            const idx = rows.indexOf(row);
            const box = row.getBoundingClientRect();
            const prev = rows[idx - 1], next = rows[idx + 1];
            const oldTop = row.offsetTop;
            // Swap once the dragged row covers half of its neighbour.
            if (prev && box.top < center(prev)) list.insertBefore(row, prev);
            else if (next && box.bottom > center(next)) list.insertBefore(next, row);
            else break;
            anchor += row.offsetTop - oldTop;
            row.style.transform = `translateY(${e.clientY - anchor}px)`;
          }
          [...list.children].forEach((el, i) => { el.querySelector('.num').textContent = i + 1; });
        };
        const up = () => {
          row.removeEventListener('pointermove', move);
          row.removeEventListener('pointerup', up);
          row.removeEventListener('pointercancel', up);
          row.classList.remove('dragging');
          row.style.transform = '';
          items = [...list.children].map((el) => el._ev);
          list.querySelectorAll('.oitem').forEach((el) => el.classList.remove('ok', 'no'));
        };
        row.addEventListener('pointermove', move);
        row.addEventListener('pointerup', up);
        row.addEventListener('pointercancel', up);
      });
    }
    const check = h('button', { class: 'btn', onclick: () => {
      if (check.dataset.done) return finish({ passed: true, score: 1, total: tries, note: tries === 1 ? 'First try!' : `Got it in ${tries} tries.` });
      tries++;
      const rows = [...list.children];
      let allOk = true;
      rows.forEach((r, i) => {
        const ok = r._ev === correct[i];
        allOk &&= ok;
        r.classList.toggle('ok', ok); r.classList.toggle('no', !ok);
      });
      if (allOk) {
        rows.forEach((r) => r.querySelector('.txt').append(' ', refEl(pack, r._ev.r)));
        check.textContent = 'Finish';
        check.dataset.done = '1';
      } else {
        check.textContent = 'Check again';
      }
    } }, 'Check order');
    render();
    add(root, h('p', { class: 'note' }, pack.scope === 'book' ? 'Drag these events from across the book into story order (first at the top).' : 'Drag the ☰ rows into the order they happened (first at the top).'), list, check);
  },
};
