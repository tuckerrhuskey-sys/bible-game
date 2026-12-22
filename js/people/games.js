// Bible Characters games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, pool (people), person, tree }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, sample, answerMatches } from '../util.js';
import * as pst from './store.js';
import { nameThatPersonSet, optionsFor, bossSet, deedPrompts, familyPrompts, isMajor, profile, plainName, PROFILES } from './data.js';
import { nodesOf } from '../../data/people/trees.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));

// Multiple-choice buttons. onPick(ok, value) runs once.
function choices(root, options, correct, onPick, { show = (x) => x, key = (x) => x } = {}) {
  const wrap = h('div', { class: 'choices' });
  let locked = false;
  for (const opt of options) {
    const b = h('button', { class: 'choice' }, show(opt));
    b.addEventListener('click', () => {
      if (locked) return;
      locked = true;
      const ok = key(opt) === key(correct);
      b.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) [...wrap.children][options.findIndex((o) => key(o) === key(correct))]?.classList.add('correct');
      onPick(ok, opt);
    });
    wrap.append(b);
  }
  add(root, wrap);
  return wrap;
}
// Typed answer box with a Check button. onCheck(text) returns nothing.
function typed(root, placeholder, onCheck) {
  const input = h('input', { class: 'answer', type: 'text', placeholder, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false' });
  const go = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check');
  const submit = () => { if (!input.value.trim()) return; onCheck(input.value); };
  go.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  add(root, input, go);
  setTimeout(() => input.focus(), 50);
  return { input, go };
}

// ---------- 1. Who Am I? ----------
export const whoami = {
  id: 'whoami', name: 'Who Am I?', icon: '🕵️',
  desc: 'Clues from hardest to easiest. Guess early for more points',
  run(root, { pool, level }, finish) {
    const n = lv(level, 5, 6, 8);
    const people = sample(pool.filter((p) => p.clues.length), n);
    let i = 0, points = 0;
    const review = [];
    const round = () => {
      root.replaceChildren();
      const p = people[i];
      let shown = 1, done = false;
      add(root, head(i, people.length, `${points} pts`));
      const card = h('div', { class: 'card who-card' });
      const worth = h('div', { class: 'who-worth' });
      const list = h('ol', { class: 'who-clues' });
      add(card, worth, list);
      add(root, card);
      const area = h('div');
      const after = h('div');
      add(root, area, after);
      const render = () => {
        worth.textContent = done ? '' : `Worth ${6 - shown} point${6 - shown === 1 ? '' : 's'} · clue ${shown} of ${p.clues.length}`;
        list.replaceChildren(...p.clues.slice(0, shown).map(([c, r]) => h('li', {}, c, done ? [' ', refEl(r)] : null)));
      };
      const end = (ok) => {
        done = true;
        const got = ok ? 6 - shown : 0;
        points += got;
        pst.answered(p.id, ok);
        review.push(reviewRow(ok, `${p.name}${ok ? ` (+${got})` : ''}`, p.read));
        shown = p.clues.length;
        render();
        area.replaceChildren();
        add(after, feedback(ok, `It's ${p.name}. Read ${p.read}.`, null),
          nextBtn(i + 1 < people.length ? 'Next person' : 'See score', () => { i++; i < people.length ? round() : finishUp(); }));
      };
      const wrongGuess = () => {
        if (shown >= p.clues.length) return end(false);
        shown++;
        render();
        ask();
      };
      const ask = () => {
        area.replaceChildren();
        if (level === 'hard') {
          const t = typed(area, 'Type the name', (val) => (answerMatches(val, [p.name, ...p.aka]) ? end(true) : (t.input.value = '', t.input.classList.add('shake'), wrongGuess())));
        } else {
          const opts = optionsFor(p, level === 'easy' ? 'easy' : 'medium');
          choices(area, opts, p, (ok) => (ok ? end(true) : setTimeout(wrongGuess, 500)), { show: (q) => q.name, key: (q) => q.id });
        }
        if (shown < p.clues.length) add(area, h('button', { class: 'btn secondary', style: { marginTop: '10px' }, onclick: wrongGuess }, 'Next clue (−1 point)'));
        else add(area, h('button', { class: 'btn secondary', style: { marginTop: '10px' }, onclick: () => end(false) }, 'Show me'));
      };
      render();
      ask();
    };
    const finishUp = () => {
      const total = people.length * 5;
      finish({ passed: points >= total * 0.6, score: points, total, note: `${points} of ${total} points. Get 60% to beat it.`, review });
    };
    round();
  },
};

// ---------- 2. Name That Person ----------
export const ntp = {
  id: 'ntp', name: 'Name That Person', icon: '🙋',
  desc: 'Multiple choice: every answer is a person',
  run(root, { pool, level }, finish) {
    const qs = nameThatPersonSet(pool, level, lv(level, 10, 12, 15));
    if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough people here yet.')); return; }
    let i = 0, score = 0;
    const review = [];
    const step = () => {
      root.replaceChildren();
      const q = qs[i];
      add(root, head(i, qs.length, `${score} right`),
        h('div', { class: 'sub-label' }, q.kind === 'family-of' ? 'Family' : 'Who is it?'),
        h('div', { class: 'question' }, q.prompt));
      const after = h('div');
      choices(root, q.options, q.answer, (ok) => {
        if (ok) score++;
        pst.answered(q.answer.id, ok);
        review.push(reviewRow(ok, `${q.prompt} → ${q.answer.name}`, q.r));
        add(after, feedback(ok, ok ? null : `It was ${q.answer.name}.`, q.r),
          nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : finish({ passed: score >= qs.length * 0.8, score, total: qs.length, review }); }));
      }, { show: (p) => p.name, key: (p) => p.id });
      add(root, after);
    };
    step();
  },
};

// ---------- 3. Match Up ----------
const MATCH_FIELD = {
  easy: { label: 'role', get: (p) => p.role },
  medium: { label: 'what they are known for', get: (p) => p.known },
  hard: { label: 'something from their life', get: (p) => p.events.length ? p.events[Math.floor(Math.random() * p.events.length)][0] : null },
};
export const matchup = {
  id: 'matchup', name: 'Match Up', icon: '🔗',
  desc: 'Match each person to their role, fame, or story',
  run(root, { pool, level }, finish) {
    const field = MATCH_FIELD[level] || MATCH_FIELD.medium;
    const boards = lv(level, 1, 2, 2);
    const size = lv(level, 4, 5, 6);
    let board = 0, mistakes = 0, pairsTotal = 0;
    const review = [];
    const used = new Set();
    const pickPairs = () => {
      const out = [];
      const texts = new Set();
      for (const p of shuffle(pool)) {
        if (out.length >= size) break;
        if (used.has(p.id)) continue;
        const t = field.get(p);
        if (!t || texts.has(t.toLowerCase())) continue;
        texts.add(t.toLowerCase());
        used.add(p.id);
        out.push({ p, t });
      }
      return out;
    };
    const play = () => {
      root.replaceChildren();
      const pairs = pickPairs();
      pairsTotal += pairs.length;
      add(root, h('div', { class: 'progress-line' }, h('span', {}, boards > 1 ? `Board ${board + 1} of ${boards}` : ''), h('span', {}, `${mistakes} mistake${mistakes === 1 ? '' : 's'}`)),
        h('p', { class: 'note' }, `Tap a person, then tap ${field.label}.`));
      const left = h('div', { class: 'col' }), right = h('div', { class: 'col' });
      add(root, h('div', { class: 'match' }, left, right));
      let sel = null, matched = 0;
      const mistakeLine = root.querySelector('.progress-line span:last-child');
      const L = shuffle(pairs).map((pr) => { const b = h('button', { class: 'mitem' }, pr.p.name); b._pr = pr; return b; });
      const R = shuffle(pairs).map((pr) => { const b = h('button', { class: 'mitem' }, pr.t); b._pr = pr; return b; });
      L.forEach((b) => b.addEventListener('click', () => { if (b.classList.contains('ok')) return; L.forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); sel = b; }));
      R.forEach((b) => b.addEventListener('click', () => {
        if (!sel || b.classList.contains('ok')) return;
        if (b._pr === sel._pr) {
          [b, sel].forEach((x) => { x.classList.remove('sel', 'no'); x.classList.add('ok'); x.disabled = true; });
          if (!sel._missed) pst.answered(sel._pr.p.id, true);
          review.push(reviewRow(!sel._missed, `${sel._pr.p.name}: ${sel._pr.t}`, sel._pr.p.read));
          sel = null;
          if (++matched === pairs.length) setTimeout(next, 500);
        } else {
          mistakes++;
          mistakeLine.textContent = `${mistakes} mistake${mistakes === 1 ? '' : 's'}`;
          if (!sel._missed) { sel._missed = true; pst.answered(sel._pr.p.id, false); }
          const s = sel;
          [b, s].forEach((x) => x.classList.add('no'));
          setTimeout(() => [b, s].forEach((x) => x.classList.remove('no')), 600);
        }
      }));
      add(left, L); add(right, R);
    };
    const next = () => {
      board++;
      if (board < boards) return play();
      const allowed = Math.floor(pairsTotal / 3);
      finish({ passed: mistakes <= allowed, score: pairsTotal - Math.min(mistakes, pairsTotal), total: pairsTotal, note: `${mistakes} mistake${mistakes === 1 ? '' : 's'}. Beat it with ${allowed} or fewer.`, review });
    };
    play();
  },
};

// ---------- 4. Life in Order ----------
export function dragList(list, getItems, setItems) {
  const enable = (row) => {
    row.addEventListener('pointerdown', (down) => {
      if (down.button !== 0) return;
      down.preventDefault();
      row.setPointerCapture(down.pointerId);
      row.classList.add('dragging');
      let anchor = down.clientY;
      const center = (el) => { const b = el.getBoundingClientRect(); return b.top + b.height / 2; };
      const move = (e) => {
        row.style.transform = `translateY(${e.clientY - anchor}px)`;
        for (let guard = 0; guard < 20; guard++) {
          const rows = [...list.children];
          const idx = rows.indexOf(row);
          const box = row.getBoundingClientRect();
          const prev = rows[idx - 1], next = rows[idx + 1];
          const oldTop = row.offsetTop;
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
        setItems([...list.children].map((el) => el._ev));
        list.querySelectorAll('.oitem').forEach((el) => el.classList.remove('ok', 'no'));
      };
      row.addEventListener('pointermove', move);
      row.addEventListener('pointerup', up);
      row.addEventListener('pointercancel', up);
    });
  };
  list.replaceChildren(...getItems().map((e, i) => {
    const row = h('div', { class: 'oitem' }, h('span', { class: 'num' }, i + 1), h('span', { class: 'txt' }, e[0]), h('span', { class: 'handle', 'aria-hidden': 'true' }, '☰'));
    row._ev = e;
    enable(row);
    return row;
  }));
}
export const order = {
  id: 'order', name: 'Life in Order', icon: '🔢',
  desc: 'Drag the events of their life into order',
  run(root, { person: p, level }, finish) {
    const n = lv(level, 4, 6, 99);
    const keep = new Set(sample(p.events.map((_, i) => i), Math.min(n, p.events.length)));
    const correct = p.events.filter((_, i) => keep.has(i));
    let items = shuffle(correct);
    while (items.length > 1 && items.every((e, i) => e === correct[i])) items = shuffle(correct);
    let tries = 0;
    const list = h('div', { class: 'order' });
    dragList(list, () => items, (v) => { items = v; });
    const check = h('button', { class: 'btn', onclick: () => {
      if (check.dataset.done) return finish({ passed: true, score: 1, total: tries, note: tries === 1 ? 'First try!' : `Got it in ${tries} tries.`, review: correct.map(([t, r]) => reviewRow(true, t, r)) });
      tries++;
      const rows = [...list.children];
      let allOk = true;
      rows.forEach((r, i) => { const ok = r._ev === correct[i]; allOk &&= ok; r.classList.toggle('ok', ok); r.classList.toggle('no', !ok); });
      if (allOk) {
        pst.answered(p.id, tries <= 2);
        rows.forEach((r) => r.querySelector('.txt').append(' ', refEl(r._ev[1])));
        check.textContent = 'Finish';
        check.dataset.done = '1';
      } else check.textContent = 'Check again';
    } }, 'Check order');
    add(root, h('p', { class: 'note' }, `Drag the ☰ rows into the order they happened in ${p.name}'s life (first at the top).`), list, check);
  },
};

// ---------- 5. Family Tree ----------
const baseOf = (name) => plainName(name);
const hintOf = (name) => (name.match(/\(([^)]*)\)/) || [])[1] || '';
export const tree = {
  id: 'tree', name: 'Family Tree', icon: '🌳',
  desc: 'Fill in the missing people',
  run(root, { tree: t, level }, finish) {
    const nodes = nodesOf(t);
    // Don't blank the very top person (they anchor the tree); everyone else can be blanked.
    const blankable = nodes.filter((x, i) => i !== 0);
    const count = Math.min(lv(level, 3, 5, 8), blankable.length);
    const blanks = shuffle(blankable).slice(0, count);
    const blankSet = new Set(blanks.map((b) => b.n));
    const order = nodes.filter((x) => blankSet.has(x.n)); // fill top to bottom
    const filled = new Set();
    let cur = 0, mistakes = 0;
    const review = [];
    const extraNames = level === 'easy' ? [] : sample(PROFILES.filter((p) => p.era === t.era && !nodes.some((x) => baseOf(x.n.name) === p.name)).map((p) => p.name), lv(level, 0, 2, 4));
    const bank = shuffle([...new Set([...order.map((x) => baseOf(x.n.name)), ...extraNames])]);
    const treeEl = h('div', { class: 'ftree' });
    const bankEl = h('div', { class: 'bank big' });
    const status = h('div', { class: 'progress-line' });
    const msg = h('div');
    const render = () => {
      status.replaceChildren(h('span', {}, `${filled.size} of ${order.length} filled`), h('span', {}, `${mistakes} mistake${mistakes === 1 ? '' : 's'}`));
      treeEl.replaceChildren(...nodes.map((x) => {
        const isBlank = blankSet.has(x.n) && !filled.has(x.n);
        const active = isBlank && order[cur] === x;
        const hint = hintOf(x.n.name);
        return h('div', { class: `fnode ${x.root === 'extra' && x.depth === 0 ? 'fsep' : ''}`, style: { paddingLeft: `${x.depth * 16}px` } },
          x.depth ? h('span', { class: 'fline' }, '└ ') : null,
          isBlank ? h('span', { class: `blank ${active ? 'active' : ''}` }, active ? '?' : '   ') : h('span', { class: `fname ${filled.has(x.n) ? 'ok' : ''}` }, baseOf(x.n.name)),
          hint ? h('span', { class: 'fhint' }, ` (${hint})`) : null,
          x.n.sp ? h('span', { class: 'fsp' }, ` + ${x.n.sp}`) : null);
      }));
      bankEl.replaceChildren(...bank.map((name) => {
        const usedUp = order.filter((x) => baseOf(x.n.name) === name).every((x) => filled.has(x.n)) && order.some((x) => baseOf(x.n.name) === name);
        const b = h('button', { class: `word ${usedUp ? 'used' : ''}` }, name);
        b.addEventListener('click', () => pickName(name, b));
        return b;
      }));
    };
    const pickName = (name, b) => {
      const x = order[cur];
      if (!x) return;
      if (baseOf(x.n.name) === name) {
        filled.add(x.n);
        review.push(reviewRow(!x._missed, baseOf(x.n.name), x.n.r));
        if (x.n.id) pst.answered(x.n.id, !x._missed);
        cur++;
        render();
        if (cur >= order.length) done();
      } else {
        mistakes++;
        x._missed = true;
        b.classList.add('no');
        setTimeout(() => b.classList.remove('no'), 500);
        status.lastChild.textContent = `${mistakes} mistake${mistakes === 1 ? '' : 's'}`;
      }
    };
    const done = () => {
      const allowed = Math.floor(order.length / 3);
      bankEl.replaceChildren();
      add(msg, h('div', { class: 'note' }, '📖 Read ', h('strong', {}, t.read), ' to see this family in the text.'));
      setTimeout(() => finish({ passed: mistakes <= allowed, score: order.filter((x) => !x._missed).length, total: order.length, note: `${mistakes} mistake${mistakes === 1 ? '' : 's'}. Beat it with ${allowed} or fewer.`, review }), 900);
    };
    add(root, status, h('p', { class: 'note' }, 'Tap the name that belongs in the highlighted ? spot.'), treeEl, bankEl, msg);
    render();
  },
};

// ---------- 6. Character Boss ----------
export const boss = {
  id: 'boss', name: 'Character Boss', icon: '👑',
  desc: 'A mixed final test. Beat it on Medium or Hard to master them',
  run(root, { person: p, level }, finish) {
    const qs = bossSet(p, level);
    let i = 0, score = 0;
    const review = [];
    const step = () => {
      root.replaceChildren();
      const q = qs[i];
      add(root, head(i, qs.length, `${score} right`), h('div', { class: 'question' }, q.prompt));
      const after = h('div');
      const done = (ok) => {
        if (ok) score++;
        review.push(reviewRow(ok, `${q.prompt.replace(/^Who am I\? /, '')} → ${q.answer}`, q.r));
        add(after, feedback(ok, ok ? null : `Answer: ${q.answer}`, q.r),
          nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
      };
      if (q.typed) {
        const t = typed(root, 'Type the name', (val) => { t.input.disabled = true; t.go.disabled = true; done(answerMatches(val, q.accept || [q.answer])); });
      } else choices(root, q.options, q.answer, (ok) => done(ok));
      add(root, after);
    };
    const end = () => {
      const passed = score >= qs.length * 0.8;
      pst.answered(p.id, passed);
      finish({ passed, score, total: qs.length, review, note: passed && level !== 'easy' ? `👑 ${p.name} mastered!` : passed ? 'Beat it on Medium or Hard to master them.' : 'Get 80% to beat the Boss.' });
    };
    step();
  },
};

// ---------- Daily Review: one question for each person due ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'People you missed come back on a growing schedule',
  run(root, { pool, level, reviewing = true }, finish) {
    const people = pool;
    let i = 0, score = 0;
    const rows = [];
    const step = () => {
      root.replaceChildren();
      const p = people[i];
      const kinds = [];
      if (deedPrompts(p, 'medium').length) kinds.push('deed');
      if (p.clues?.length) kinds.push('who');
      if (isMajor(p) && familyPrompts(p).some((q) => q.kind === 'family-of')) kinds.push('family');
      const kind = kinds[Math.floor(Math.random() * kinds.length)] || 'deed';
      let prompt, r;
      if (kind === 'who') { const cs = p.clues.slice(-2); prompt = h('ol', { class: 'who-clues' }, cs.map(([c]) => h('li', {}, c))); r = p.read; }
      else if (kind === 'family') { const f = sample(familyPrompts(p).filter((q) => q.kind === 'family-of'), 1)[0]; prompt = f.prompt; r = f.r; }
      else { const d = sample(deedPrompts(p, 'medium'), 1)[0] || { prompt: p.name, r: '' }; prompt = d.prompt; r = d.r; }
      add(root, head(i, people.length, `${score} right`), h('div', { class: 'sub-label' }, kind === 'who' ? 'Who am I?' : kind === 'family' ? 'Family' : 'Who is it?'),
        typeof prompt === 'string' ? h('div', { class: 'question' }, prompt) : h('div', { class: 'card' }, prompt));
      const after = h('div');
      choices(root, optionsFor(p, level), p, (ok) => {
        if (ok) score++;
        pst.answered(p.id, ok, { reviewing });
        rows.push(reviewRow(ok, p.name, r));
        add(after, feedback(ok, ok ? null : `It was ${p.name}.`, r),
          nextBtn(i + 1 < people.length ? 'Next' : 'Done', () => { i++; i < people.length ? step() : finish({ passed: score >= people.length * 0.8, score, total: people.length, review: rows }); }));
      }, { show: (q) => q.name, key: (q) => q.id });
      add(root, after);
    };
    step();
  },
};

export const POOL_GAMES = [whoami, ntp, matchup];
export const GAMES = [whoami, ntp, matchup, order, tree, boss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
