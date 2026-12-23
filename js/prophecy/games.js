// Prophecy & Fulfillment games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, cols (the collections in play), items (Daily Review), reviewing }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, pick } from '../util.js';
import { dragList } from '../people/games.js';
import * as pst from './store.js';
import {
  matchQuestions, whoQuestions, gapQuestions, chainSet, chainSteps, chainsOf, poolOf,
  speakerName, gapOf, gapLabel, fmtYear, askable, collectionById,
} from './data.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const lookUp = (p) => h('div', {}, 'Look them up: ', refEl(p.ot), ' → ', refEl(p.nt));
const feedback = (ok, text, p) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, p ? lookUp(p) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const card = (label, ...body) => h('div', { class: 'card st-prompt' }, h('div', { class: 'sub-label' }, label), body);
const typeNote = (p) => (collectionById(p.c).types ? h('div', { class: 'levels-hint', style: { margin: '6px 0 0' } }, '🖼️ A picture, not a prediction') : null);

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

// ---------- question makers (shared by the games, the Bosses, and Daily Review) ----------
// Each q: { label, prompt, options, answer, show, key, explain, p, summary, ids, reviewing }
const optLine = (text, r, refsOnly) => (refsOnly ? h('span', {}, h('b', {}, r)) : h('span', {}, text, h('br'), h('span', { class: 'ref' }, r)));
function matchQ({ p, dir, options }, level, extra = {}) {
  const refsOnly = level === 'hard';
  const fwd = dir === 'fwd';
  return {
    label: fwd ? 'Where does this come true?' : 'Which prophecy does this fulfill?',
    prompt: fwd
      ? card(collectionById(p.c).types ? 'The picture' : 'The prophecy', h('div', { class: 'question', style: { margin: 0 } }, p.o), refEl(p.ot), typeNote(p))
      : card('The fulfillment', h('div', { class: 'question', style: { margin: 0 } }, p.f), refEl(p.nt)),
    options, answer: p, key: (x) => x.id,
    show: (x) => (fwd ? optLine(x.f, x.nt, refsOnly) : optLine(x.o, x.ot, refsOnly)),
    explain: `${p.o} (${p.ot}) → ${p.f} (${p.nt}).`,
    p, ids: [p.id], summary: `${p.ot} → ${p.nt}`, ...extra,
  };
}
const whoQ = ({ p, answer, options }, extra = {}) => ({
  label: 'Who spoke or wrote this?',
  prompt: card('The prophecy', h('div', { class: 'question', style: { margin: 0 } }, p.o)),
  options, answer, show: speakerName,
  explain: `${speakerName(p.by)}, in ${p.ot}. It came true: ${p.f}.`,
  p, ids: [p.id], summary: `${p.o}: ${speakerName(p.by)}`, ...extra,
});
const gapQ = ({ p, answer, options }, extra = {}) => ({
  label: 'About how long before it came true?',
  prompt: card('From prophecy to fulfillment', h('div', { class: 'question', style: { margin: 0 } }, p.o), refEl(p.ot),
    h('div', { style: { margin: '8px 0 2px' } }, '→ ', p.f), refEl(p.nt)),
  options, answer, show: gapLabel,
  explain: `Spoken ${fmtYear(p.y)}, fulfilled ${fmtYear(p.fy)}. Dates are approximate.`,
  p, ids: [p.id], summary: `${p.ot} → ${p.nt}: ${gapLabel(answer)}`, ...extra,
});

// A run of questions. A q with chain: true is a Promise Chain round instead of multiple choice.
function quizRun(root, qs, finish, { pass = 0.8, note } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough prophecies here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), q.label ? h('div', { class: 'sub-label' }, q.label) : null, q.prompt);
    const after = h('div');
    const done = (ok) => {
      if (ok) score++;
      for (const id of q.ids || []) pst.answered(id, ok, { reviewing: q.reviewing });
      review.push(reviewRow(ok, q.summary, q.p ? null : q.r));
      add(after, q.chain ? null : feedback(ok, q.explain, q.p),
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.chain) chainRound(root, q.chain, q.level, (ok) => done(ok));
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

// One round of dragging a promise chain into order. done(ok) gets ok = solved within two checks.
function chainRound(root, chain, level, done) {
  const steps = chainSteps(chain, level);
  let items = shuffle(steps.map((s) => [s.t, s]));
  while (items.length > 1 && items.every((x, i) => x[1] === steps[i])) items = shuffle(items);
  let tries = 0;
  const list = h('div', { class: 'order' });
  dragList(list, () => items, (v) => { items = v; });
  const check = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check order');
  check.addEventListener('click', () => {
    if (check.dataset.done) return;
    tries++;
    const rows = [...list.children];
    let allOk = true;
    rows.forEach((r, i) => { const ok = r._ev[1] === steps[i]; allOk &&= ok; r.classList.toggle('ok', ok); r.classList.toggle('no', !ok); });
    const giveUp = !allOk && tries >= 3;
    if (allOk || giveUp) {
      check.dataset.done = '1';
      check.disabled = true;
      list.replaceChildren(...steps.map((s, i) => h('div', { class: 'oitem ok' }, h('span', { class: 'num' }, i + 1), h('span', { class: 'txt' }, s.t, ' ', refEl(s.r)))));
      check.textContent = allOk ? (tries === 1 ? '✓ First try!' : `✓ Got it in ${tries} tries`) : 'Here\'s the right order';
      done(allOk && tries <= 2, tries);
    } else check.textContent = tries === 1 ? 'Check again (1 more try to count it)' : 'Check again';
  });
  add(root, card('Promise chain', h('div', { class: 'question', style: { margin: 0 } }, chain.name),
    h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, 'Drag the ☰ rows into the order they come in the Bible\'s story, first at the top.')), list, check);
}

// ---------- 1. Match the Pair ----------
export const match = {
  id: 'match', name: 'Match the Pair', icon: '🔗',
  desc: 'Link each prophecy to where it comes true, and back',
  run(root, { cols, level }, finish) {
    quizRun(root, matchQuestions(cols, level, lv(level, 8, 10, 12)).map((q) => matchQ(q, level)), finish);
  },
};

// ---------- 2. Who Spoke It? ----------
export const who = {
  id: 'who', name: 'Who Spoke It?', icon: '🗣️',
  desc: 'Name the prophet or writer behind each promise',
  available: (cols) => poolOf(cols, 'medium').filter(askable).length >= 4,
  run(root, { cols, level }, finish) {
    quizRun(root, whoQuestions(cols, level, lv(level, 8, 10, 12)).map((q) => whoQ(q)), finish);
  },
};

// ---------- 3. How Long Before? ----------
export const gap = {
  id: 'gap', name: 'How Long Before?', icon: '⏳',
  desc: 'Guess how many years passed before it came true',
  available: (cols) => poolOf(cols, 'medium').filter(gapOf).length >= 4,
  run(root, { cols, level }, finish) {
    quizRun(root, gapQuestions(cols, level, lv(level, 6, 8, 10)).map((q) => gapQ(q)), finish);
  },
};

// ---------- 4. Promise Chain ----------
export const chain = {
  id: 'chain', name: 'Promise Chain', icon: '⛓️',
  desc: 'Put one promise in order as it unfolds through the Bible',
  available: (cols) => chainsOf(cols).length > 0,
  run(root, { cols, level }, finish) {
    const rounds = Math.min(lv(level, 2, 3, 3), Math.max(2, chainsOf(cols).length));
    const qs = chainSet(cols, rounds).map((c) => ({ chain: c, level, summary: c.name, r: null }));
    quizRun(root, qs, finish, { pass: 0.66, note: `Solve ${Math.ceil(rounds * 0.66)} of ${rounds} chains within two checks to beat it.` });
  },
};

// ---------- 5. Bosses ----------
function bossQuestions(cols, level, whole = false) {
  const add2 = whole ? 3 : 0;
  const qs = [
    ...matchQuestions(cols, level, lv(level, 5, 6, 7) + add2).map((q) => matchQ(q, level)),
    ...(who.available(cols) ? whoQuestions(cols, level, lv(level, 2, 3, 4) + add2).map((q) => whoQ(q)) : []),
    ...(level !== 'easy' && gap.available(cols) ? gapQuestions(cols, level, lv(level, 0, 2, 3) + (whole ? 1 : 0)).map((q) => gapQ(q)) : []),
  ];
  const mixed = shuffle(qs);
  const chains = chainSet(cols, whole ? 2 : 1);
  for (const c of chains) mixed.push({ chain: c, level, summary: `Promise Chain: ${c.name}`, r: null });
  return mixed;
}
export const boss = {
  id: 'boss', name: 'Collection Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the collection',
  run(root, { cols, level }, finish) {
    const c = cols[0];
    quizRun(root, bossQuestions(cols, level), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${c.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${c.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Prophecy Boss', icon: '👑',
  desc: 'Every collection, from Genesis to the risen King',
  run(root, { cols, level }, finish) {
    quizRun(root, bossQuestions(cols, level, true), finish, {
      note: (passed) => (passed ? '👑 You can trace God\'s promises from Genesis to Jesus!' : 'Get 80% to beat the Whole Prophecy Boss.'),
    });
  },
};

// ---------- 6. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Prophecies you missed come back on a growing schedule',
  run(root, { items, cols, level, reviewing = true }, finish) {
    const extra = { reviewing };
    const qs = items.map((p) => {
      const kinds = ['match'];
      if (askable(p)) kinds.push('who');
      if (gapOf(p)) kinds.push('gap');
      const kind = pick(kinds);
      if (kind === 'who') return whoQ(whoQuestions(cols, level, 1, { from: [p] })[0], extra);
      if (kind === 'gap') return gapQ(gapQuestions(cols, level, 1, { from: [p] })[0], extra);
      return matchQ(matchQuestions(cols, level, 1, { from: [p] })[0], level, extra);
    });
    quizRun(root, qs, finish);
  },
};

export const COL_GAMES = [match, who, gap, chain];
export const ALL_GAMES = [match, chain];
export const GAMES = [match, who, gap, chain, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
