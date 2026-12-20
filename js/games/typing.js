import { h, add, shuffle, sample, answerMatches } from '../util.js';
import { progressLine, feedback } from './common.js';

const typeable = (p) => p.quiz.filter((q) => !q.noType && q.a.length <= 30);

export const typing = {
  id: 'typing',
  name: 'Typing Game',
  icon: '⌨️',
  desc: 'Type the answer from memory (typos forgiven)',
  scopes: ['chapter', 'book'],
  available: (p) => typeable(p).length >= 3,
  run(root, pack, finish) {
    const all = typeable(pack);
    const qs = pack.scope === 'book' ? sample(all, 12) : shuffle(all);
    let i = 0, score = 0;
    const step = () => {
      root.replaceChildren();
      const q = qs[i];
      let answered = false;
      const input = h('input', { class: 'answer', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Type your answer' });
      const fb = h('div');
      const go = h('button', { class: 'btn' }, 'Check');
      const reveal = h('button', { class: 'btn secondary' }, 'I don\'t know');
      const advance = () => (++i < qs.length ? step() : finish({ score, total: qs.length, passed: score / qs.length >= 0.8 }));
      const check = (giveUp) => {
        if (answered) return advance();
        if (!giveUp && !input.value.trim()) return input.focus();
        answered = true;
        const ok = !giveUp && answerMatches(input.value, [q.a, ...q.alt]);
        if (ok) score++;
        input.disabled = true;
        fb.replaceChildren(feedback(ok, pack, q.r, `Answer: ${q.a}`));
        go.textContent = i + 1 < qs.length ? 'Next' : 'See results';
        reveal.hidden = true;
        go.focus();
      };
      go.addEventListener('click', () => check(false));
      reveal.addEventListener('click', () => check(true));
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(false); } });
      add(root, 
        progressLine(i, qs.length, `Score ${score}`),
        h('div', { class: 'question' }, q.q),
        input, fb, go, reveal);
      setTimeout(() => input.focus(), 50);
    };
    step();
  },
};
