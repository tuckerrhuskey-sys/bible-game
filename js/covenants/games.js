// Covenants games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, covs (the covenants in play), items (Daily Review), reviewing }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, answerMatches } from '../util.js';
import { dragList } from '../people/games.js';
import * as cst from './store.js';
import {
  COVENANTS, lv, inPlay, covenantById, quizPool, fulfillPool, cluePool,
  quizQuestions, whichQuestions, fulfillQuestions, builderRound, linkQuestions, nextQuestions, linkName,
} from './data.js';

// ---------- shared bits ----------
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const card = (label, ...body) => h('div', { class: 'card st-prompt' }, h('div', { class: 'sub-label' }, label), body);
const big = (text) => h('div', { class: 'question', style: { margin: 0 } }, text);
const covLabel = (c) => `${c.icon} ${c.short === 'New' ? 'New Covenant' : c.short}`;
const KIND = { who: 'Made with…', sign: 'Its sign', promise: 'A promise or command', place: 'Where or when', event: 'What happened', nt: 'Later in the Bible' };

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
function typedBox(root, onCheck) {
  const input = h('input', { class: 'answer', type: 'text', placeholder: 'Type your answer', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });
  const go = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check');
  let used = false;
  const submit = () => { if (used || !input.value.trim()) return; used = true; input.disabled = true; go.disabled = true; onCheck(input.value); };
  go.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  add(root, input, go);
  setTimeout(() => input.focus(), 50);
}

// ---------- question makers (shared by the games, the Bosses, and Daily Review) ----------
// Each q: { label, prompt, options, answer, show, key, typed, accept, explain, r, ids, summary, reviewing }
function quizQ({ item, typed, options }, extra = {}) {
  const c = covenantById(item.cov);
  return {
    label: `${covLabel(c)} · Question`, prompt: card('Question', big(item.q)),
    options, answer: item.a, typed, accept: [item.a, ...item.alt],
    explain: typed ? `Answer: ${item.a}` : '', r: item.r, ids: [item.id], summary: `${item.q} ${item.a}`, ...extra,
  };
}
function whichQ({ clue, answer, options }, extra = {}) {
  return {
    label: 'Which covenant is this?', prompt: card(KIND[clue.kind] || 'Clue', big(clue.t)),
    options, answer, show: covLabel, key: (c) => c.id,
    explain: `${answer.name}.`, r: clue.r, ids: [clue.id], summary: `${clue.t}: ${answer.short}`, ...extra,
  };
}
const optLine = (text, r, refsOnly) => (refsOnly ? h('span', {}, h('b', {}, r)) : h('span', {}, text, h('br'), h('span', { class: 'ref' }, r)));
function fulfillQ({ f, dir, options }, level, extra = {}) {
  const fwd = dir === 'fwd';
  const refsOnly = level === 'hard';
  return {
    label: fwd ? 'Where does this promise come true?' : 'Which promise does this fulfill?',
    prompt: fwd ? card(`The promise · ${covLabel(covenantById(f.cov))}`, big(f.o), refEl(f.ot)) : card('In the New Testament (or later)', big(f.f), refEl(f.nt)),
    options, answer: f, key: (x) => x.id,
    show: (x) => (fwd ? optLine(x.f, x.nt, refsOnly) : optLine(x.o, x.ot, refsOnly)),
    explain: `${f.o} (${f.ot}) → ${f.f} (${f.nt}).`, r: null, ids: [f.id], summary: `${f.ot} → ${f.nt}`, ...extra,
  };
}
function linkQ({ link, answer, options }) {
  return {
    label: 'What links these two?', prompt: card('From one covenant to the next', big(`${linkName(link.from)} → ${linkName(link.to)}`)),
    options, answer, show: (l) => l.t, key: (l) => l.from,
    explain: '', r: link.r, ids: [], summary: `${linkName(link.from)} → ${linkName(link.to)}`,
  };
}
function nextQ({ from, answer, options }) {
  return {
    label: 'Which covenant comes right after this one?', prompt: card('In Bible order', big(covLabel(from))),
    options, answer, show: covLabel, key: (c) => c.id,
    explain: `${from.short} → ${answer.short}.`, r: answer.key, ids: [], summary: `After ${from.short}: ${answer.short}`,
  };
}

// A run of questions. A q with order: true is a Timeline order round; build: a Covenant Builder round.
function quizRun(root, qs, finish, { pass = 0.8, note } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), q.label ? h('div', { class: 'sub-label' }, q.label) : null, q.prompt || null);
    const after = h('div');
    const done = (ok, shown = true) => {
      if (ok) score++;
      for (const id of q.ids || []) cst.answered(id, ok, { reviewing: q.reviewing });
      review.push(reviewRow(ok, q.summary, q.r));
      add(after, shown ? feedback(ok, q.explain, q.r) : null,
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.order) orderRound(root, q.covs, (ok) => done(ok, false));
    else if (q.build) buildRound(root, q.build, (ok) => done(ok, false));
    else if (q.typed) typedBox(root, (val) => done(answerMatches(val, q.accept)));
    else choices(root, q.options, q.answer, (ok) => done(ok), { show: q.show, key: q.key });
    add(root, after);
    window.scrollTo(0, 0);
  };
  const end = () => {
    const passed = score >= qs.length * pass;
    finish({ passed, score, total: qs.length, review, note: typeof note === 'function' ? note(passed) : note });
  };
  step();
}

// Drag the covenants into Bible order. done(ok) gets ok = solved within two checks.
function orderRound(root, covs, done) {
  let items = shuffle(covs.map((c) => [covLabel(c), c]));
  while (items.length > 1 && items.every((x, i) => x[1] === covs[i])) items = shuffle(items);
  let tries = 0;
  const list = h('div', { class: 'order' });
  dragList(list, () => items, (v) => { items = v; });
  const check = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check order');
  check.addEventListener('click', () => {
    if (check.dataset.done) return;
    tries++;
    let allOk = true;
    [...list.children].forEach((r, i) => { const ok = r._ev[1] === covs[i]; allOk &&= ok; r.classList.toggle('ok', ok); r.classList.toggle('no', !ok); });
    if (allOk || tries >= 3) {
      check.dataset.done = '1';
      check.disabled = true;
      list.replaceChildren(...covs.map((c, i) => h('div', { class: 'oitem ok' }, h('span', { class: 'num' }, i + 1), h('span', { class: 'txt' }, covLabel(c), ' ', refEl(c.key)))));
      check.textContent = allOk ? (tries === 1 ? '✓ First try!' : `✓ Got it in ${tries} tries`) : 'Here\'s the right order';
      done(allOk && tries <= 2);
    } else check.textContent = tries === 1 ? 'Check again (1 more try to count it)' : 'Check again';
  });
  add(root, card('Timeline', big('Put the covenants in Bible order'),
    h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, 'Drag the ☰ rows, first at the top.')), list, check);
}

// Sort the pieces into their covenants: tap a covenant under each piece, then Check.
// done(ok) gets ok = at least 80% of pieces right.
function buildRound(root, { covs, pieces }, done) {
  const picked = new Map();
  const rows = pieces.map((p) => {
    const btns = covs.map((c) => {
      const b = h('button', { class: 'cv-chip', type: 'button' }, covLabel(c));
      b.addEventListener('click', () => {
        if (check.dataset.done) return;
        picked.set(p, c.id);
        for (const x of btns) x.classList.toggle('on', x === b);
        check.disabled = picked.size < pieces.length;
      });
      return b;
    });
    const row = h('div', { class: 'cv-piece' }, h('div', { class: 'cv-piece-t' }, h('span', { class: 'cv-kind' }, KIND[p.kind] || ''), p.t), h('div', { class: 'cv-chips' }, btns));
    row._p = p;
    return row;
  });
  const check = h('button', { class: 'btn', style: { marginTop: '10px' }, disabled: true }, 'Check');
  check.addEventListener('click', () => {
    if (check.dataset.done) return;
    check.dataset.done = '1';
    check.disabled = true;
    let right = 0;
    for (const row of rows) {
      const ok = picked.get(row._p) === row._p.cov;
      if (ok) right++;
      row.classList.add(ok ? 'ok' : 'no');
      if (!ok) add(row, h('div', { class: 'cv-fix' }, `→ ${covenantById(row._p.cov).name} `, refEl(row._p.r)));
    }
    const ok = right >= pieces.length * 0.8;
    check.textContent = `${right} of ${pieces.length} in the right place`;
    done(ok);
  });
  add(root, card('Covenant Builder', big('Put each piece with its covenant'),
    h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, `Tap a covenant under every piece, then Check. Get 80% to count the round.`)),
  h('div', { class: 'cv-pieces' }, rows), check);
}

// ---------- 1. Covenant Quiz (one covenant) ----------
export const quiz = {
  id: 'quiz', name: 'Covenant Quiz', icon: '❓',
  desc: 'Questions on the people, promises, and passages',
  run(root, { covs, level }, finish) {
    quizRun(root, quizQuestions(covs, level, lv(level, 7, 10, 14)).map((q) => quizQ(q)), finish);
  },
};

// ---------- 2. Which Covenant? ----------
export const which = {
  id: 'which', name: 'Which Covenant?', icon: '🤔',
  desc: 'A promise, sign, or event pops up. Name the covenant',
  run(root, { level }, finish) {
    quizRun(root, whichQuestions(inPlay(level), level, lv(level, 8, 10, 14)).map((q) => whichQ(q)), finish);
  },
};

// ---------- 3. Covenant Builder ----------
export const builder = {
  id: 'builder', name: 'Covenant Builder', icon: '🧱',
  desc: 'Sort people, signs, and promises into the right covenant',
  run(root, { level }, finish) {
    const rounds = lv(level, 3, 3, 4);
    const qs = Array.from({ length: rounds }, () => ({ build: builderRound(level), summary: 'Builder round', ids: [] }));
    quizRun(root, qs, finish, { pass: 0.66, note: `Get 80% of the pieces right in ${Math.ceil(rounds * 0.66)} of ${rounds} rounds to beat it.` });
  },
};

// ---------- 4. Timeline Chain ----------
export const timeline = {
  id: 'timeline', name: 'Timeline Chain', icon: '⛓️',
  desc: 'Put the covenants in order and name what links each one to the next',
  run(root, { level }, finish) {
    const qs = [
      { order: true, covs: inPlay(level), summary: 'Covenants in order', ids: [] },
      ...linkQuestions(level, lv(level, 4, 6, 7)).map(linkQ),
      ...(level === 'hard' ? nextQuestions(level, 3).map(nextQ) : []),
    ];
    quizRun(root, qs, finish);
  },
};

// ---------- 5. Promise to Fulfillment ----------
export const fulfill = {
  id: 'fulfill', name: 'Promise to Fulfillment', icon: '🔗',
  desc: 'Match each covenant promise to where it comes true',
  available: (covs) => fulfillPool(covs, 'medium').length >= 4,
  run(root, { covs, level }, finish) {
    const n = Math.min(lv(level, 6, 8, 10), fulfillPool(covs, level).length);
    quizRun(root, fulfillQuestions(covs, level, n).map((q) => fulfillQ(q, level)), finish);
  },
};

// ---------- 6. Bosses ----------
function bossQuestions(covs, level, whole = false) {
  const others = (n) => whichQuestions(covs, level, n);
  const qs = [
    ...quizQuestions(covs, level, lv(level, 5, 6, 8) + (whole ? 4 : 0)).map((q) => quizQ(q)),
    ...fulfillQuestions(covs, level, Math.min(fulfillPool(covs, level).length, lv(level, 2, 3, 4) + (whole ? 2 : 0))).map((q) => fulfillQ(q, level)),
    ...others(lv(level, 2, 3, 4) + (whole ? 3 : 0)).map((q) => whichQ(q)),
  ];
  const mixed = shuffle(qs);
  if (whole) mixed.push({ order: true, covs: inPlay(level), summary: 'Covenants in order', ids: [] });
  else mixed.push({ build: builderRound(level, { covs: [covs[0], ...shuffle(inPlay(level).filter((c) => c !== covs[0])).slice(0, lv(level, 1, 2, 3))] }), summary: 'Builder round', ids: [] });
  return mixed;
}
export const boss = {
  id: 'boss', name: 'Covenant Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the covenant',
  run(root, { covs, level }, finish) {
    const c = covs[0];
    quizRun(root, bossQuestions(covs, level), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${c.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${c.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Covenant Boss', icon: '👑',
  desc: 'Every covenant, from Eden to the upper room',
  run(root, { level }, finish) {
    quizRun(root, bossQuestions(inPlay(level), level, true), finish, {
      note: (passed) => (passed ? '👑 You can trace God\'s covenants from Eden to Jesus!' : 'Get 80% to beat the Whole Covenant Boss.'),
    });
  },
};

// ---------- 7. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Anything you missed comes back on a growing schedule',
  run(root, { items, level, reviewing = true }, finish) {
    const extra = { reviewing };
    const qs = items.map((x) => {
      if (x.q) return quizQ(quizQuestions([], level === 'hard' ? 'medium' : level, 1, { from: [x] })[0], extra);
      if (x.ot) return fulfillQ(fulfillQuestions(COVENANTS, level, 1, { from: [x] })[0], level, extra);
      return whichQ(whichQuestions(COVENANTS, 'hard', 1, { from: [x] })[0], extra);
    });
    quizRun(root, qs, finish);
  },
};

export const COV_GAMES = [quiz, fulfill];
export const ALL_GAMES = [which, builder, timeline, fulfill];
export const GAMES = [quiz, which, builder, timeline, fulfill, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
export { quizPool, cluePool };
