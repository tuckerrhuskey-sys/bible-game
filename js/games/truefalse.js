import { h, add, shuffle, pick } from '../util.js';
import { refEl } from './common.js';
import { byLevel } from '../content.js';

const SECONDS = 30;

// Authored statements plus some made from the quiz and people lists.
function statements(pack) {
  const out = byLevel(pack.tf, pack.level, 3).map((t) => ({ s: t.s, v: t.v, r: t.r }));
  for (const q of byLevel(pack.quiz, pack.level, 3)) {
    if (!q.w.length) continue;
    const isTrue = Math.random() < 0.5;
    out.push({ s: `${q.q}  →  ${isTrue ? q.a : pick(q.w)}`, v: isTrue, r: q.r });
  }
  const ppl = pack.people;
  for (const p of ppl) {
    const others = ppl.filter((o) => o.name !== p.name && o.did !== p.did);
    const isTrue = !others.length || Math.random() < 0.5;
    out.push({ s: `${p.name}: ${isTrue ? p.did : pick(others).did}`, v: isTrue, r: p.r });
  }
  return shuffle(out);
}

export const truefalse = {
  id: 'truefalse',
  name: 'True or False Speed Run',
  icon: '⚡',
  desc: '30 seconds. Swipe right for true, left for false',
  scopes: ['chapter', 'book'],
  available: (p) => p.tf.length + p.quiz.length >= 5,
  run(root, pack, finish) {
    let deck = statements(pack);
    // Other two-way sorts can reuse this by naming their own sides (Combo's Old or New?).
    const [no, yes] = pack.sides || ['False', 'True'];
    const minAnswers = { easy: 5, medium: 8, hard: 12 }[pack.level] || 8;
    let idx = 0, right = 0, wrong = 0, left = SECONDS, over = false, started = false;
    const missed = [];
    const timer = h('div', { class: 'tf-timer' }, `${SECONDS}s`);
    const scoreEl = h('div', { class: 'progress-line' }, h('span', {}, '✓ 0'), h('span', {}, '✗ 0'));
    const stage = h('div', { class: 'tf-stage' });
    let card;
    const showCard = () => {
      if (idx >= deck.length) { deck = deck.concat(shuffle(deck)); }
      card = h('div', { class: 'tf-card' }, deck[idx].s);
      stage.replaceChildren(card);
      attachSwipe(card);
    };
    const answer = (val) => {
      if (over) return;
      if (!started) start();
      const st = deck[idx];
      const ok = st.v === val;
      if (ok) right++; else { wrong++; missed.push(st); }
      scoreEl.replaceChildren(h('span', {}, `✓ ${right}`), h('span', {}, `✗ ${wrong}`));
      card.classList.add(ok ? 'good' : 'bad');
      card.style.transform = `translateX(${val ? 120 : -120}%) rotate(${val ? 12 : -12}deg)`;
      idx++;
      setTimeout(() => { if (!over) showCard(); }, 180);
    };
    const attachSwipe = (el) => {
      let x0 = null;
      el.addEventListener('pointerdown', (e) => { x0 = e.clientX; el.setPointerCapture(e.pointerId); el.style.transition = 'none'; });
      el.addEventListener('pointermove', (e) => {
        if (x0 == null) return;
        const dx = e.clientX - x0;
        el.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`;
      });
      const end = (e) => {
        if (x0 == null) return;
        const dx = e.clientX - x0;
        x0 = null;
        el.style.transition = '';
        if (Math.abs(dx) > 70) answer(dx > 0);
        else el.style.transform = '';
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    };
    let tick;
    const start = () => {
      started = true;
      tick = setInterval(() => {
        left--;
        timer.textContent = `${left}s`;
        if (left <= 0) stop();
      }, 1000);
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight') answer(true);
      if (e.key === 'ArrowLeft') answer(false);
    };
    document.addEventListener('keydown', onKey);
    const stop = () => {
      over = true;
      clearInterval(tick);
      document.removeEventListener('keydown', onKey);
      const total = right + wrong;
      finish({
        score: right, total,
        passed: total >= minAnswers && right / total >= 0.8,
        note: total < minAnswers ? `Answer at least ${minAnswers} to count on ${pack.level}.` : `${total} answered in ${SECONDS} seconds.`,
        review: missed.slice(0, 8).map((m) => h('div', {}, `${(m.v ? yes : no).toUpperCase()}: ${m.s} `, refEl(pack, m.r))),
      });
    };
    // Stop the timer if the player leaves the screen mid-run.
    root._cleanup = () => { clearInterval(tick); document.removeEventListener('keydown', onKey); over = true; };
    showCard();
    add(root, 
      timer, scoreEl,
      h('div', { class: 'tf-hints' }, h('span', {}, `← ${no}`), h('span', {}, 'Timer starts on first answer'), h('span', {}, `${yes} →`)),
      stage,
      h('div', { class: 'row tf-btns' },
        h('button', { class: 'btn false', onclick: () => answer(false) }, pack.sides ? no : '✗ False'),
        h('button', { class: 'btn true', onclick: () => answer(true) }, pack.sides ? yes : '✓ True')));
  },
};
