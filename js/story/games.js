// Story / Timeline games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, eras (the eras in play), people (profiles, for Which Era?), events (Daily Review) }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, sample, pick } from '../util.js';
import { dragList } from '../people/games.js';
import * as sst from './store.js';
import { poolOf, orderSet, pairSet, nextQuestions, dateQuestions, eraQuestions, bookQuestions, comparable, eventById } from './data.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const dateEl = (e) => (e.d ? h('span', { class: 'badge st-date' }, e.d) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const eraName = (e) => `${e.icon} ${e.name}`;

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

// A run of multiple-choice questions. Each q: { label, prompt (node or text), options, answer, show, key, explain, r, ids }
function quizRun(root, qs, finish, { pass = 0.8, note } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough events here yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), q.label ? h('div', { class: 'sub-label' }, q.label) : null,
      typeof q.prompt === 'string' ? h('div', { class: 'question' }, q.prompt) : q.prompt);
    const after = h('div');
    const done = (ok) => {
      if (ok) score++;
      for (const id of q.ids || []) sst.answered(id, ok, { reviewing: q.reviewing });
      review.push(reviewRow(ok, q.summary, q.r));
      add(after, feedback(ok, q.explain, q.r),
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.sort) sortRound(root, q.events, q.level, (ok) => done(ok), { inline: true });
    else choices(root, q.options, q.answer, (ok) => done(ok), { show: q.show, key: q.key });
    add(root, after);
  };
  const end = () => finish({ passed: score >= qs.length * pass, score, total: qs.length, review, note: typeof note === 'function' ? note(score >= qs.length * pass) : note });
  step();
}

// ---------- question makers (shared by the games, the Boss, and Daily Review) ----------
const pairQ = ([a, b], extra = {}) => {
  const first = a.n < b.n ? a : b;
  const second = first === a ? b : a;
  return {
    label: 'Which happened first?',
    prompt: null,
    options: [a, b], answer: first, show: (e) => e.t, key: (e) => e.id,
    explain: `First: ${first.t}${first.d ? ` (${first.d})` : ''}. Then: ${second.t}${second.d ? ` (${second.d})` : ''}.`,
    r: `${first.r} · ${second.r}`, ids: [a.id, b.id], summary: `${first.t} → ${second.t}`, ...extra,
  };
};
const nextQ = (q, extra = {}) => ({
  label: 'What happens next?',
  prompt: h('div', { class: 'card st-prompt' }, h('div', { class: 'sub-label' }, 'Right after this…'), h('div', { class: 'question', style: { margin: 0 } }, q.prompt.t), refEl(q.prompt.r)),
  options: q.options, answer: q.answer, show: (e) => e.t, key: (e) => e.id,
  explain: `Next: ${q.answer.t}.`, r: q.answer.r, ids: [q.prompt.id, q.answer.id], summary: `${q.prompt.t} → ${q.answer.t}`, ...extra,
});
const dateQ = (q, extra = {}) => ({
  label: 'About when?',
  prompt: q.prompt.t, options: q.options, answer: q.answer,
  explain: `${q.answer}. Dates this early are approximate.`, r: q.prompt.r, ids: [q.prompt.id], summary: `${q.prompt.t}: ${q.answer}`, ...extra,
});
const eraQ = (q, extra = {}) => ({
  label: { event: 'Which era?', person: 'Which era is this person from?', book: 'Which era does this book belong to?' }[q.kind],
  prompt: q.text, options: q.options, answer: q.answer, show: eraName, key: (e) => e.id,
  explain: `${q.answer.icon} ${q.answer.name} (${q.answer.span}).`, r: q.r, ids: q.ev ? [q.ev.id] : [], summary: `${q.text} → ${q.answer.name}`, ...extra,
});
const bookQ = (q, extra = {}) => (q.kind === 'era' ? {
  label: 'Which era does this book fit in?', prompt: q.book.name, options: q.options, answer: q.answer, show: eraName, key: (e) => e.id,
  explain: `${q.answer.name}: ${q.when}.`, r: null, summary: `${q.book.name} → ${q.answer.name}`, ...extra,
} : {
  label: 'When does this book fit?', prompt: q.book.name, options: q.options, answer: q.answer,
  explain: `${q.answer} (${q.era.name}).`, r: null, summary: `${q.book.name} → ${q.answer}`, ...extra,
});

// One round of dragging events into order. done(ok) gets ok = solved within two checks.
function sortRound(root, events, level, done, { inline = false } = {}) {
  let items = shuffle(events.map((e) => [e.t, e]));
  while (items.length > 1 && items.every((x, i) => x[1] === events[i])) items = shuffle(items);
  let tries = 0;
  const list = h('div', { class: 'order' });
  dragList(list, () => items, (v) => { items = v; });
  const check = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check order');
  check.addEventListener('click', () => {
    if (check.dataset.done) return;
    tries++;
    const rows = [...list.children];
    let allOk = true;
    rows.forEach((r, i) => { const ok = r._ev[1] === events[i]; allOk &&= ok; r.classList.toggle('ok', ok); r.classList.toggle('no', !ok); if (!ok && tries === 1) sst.answered(r._ev[1].id, false); });
    const giveUp = !allOk && tries >= 3;
    if (allOk || giveUp) {
      check.dataset.done = '1';
      check.disabled = true;
      if (giveUp) list.replaceChildren(...events.map((e, i) => h('div', { class: 'oitem ok' }, h('span', { class: 'num' }, i + 1), h('span', { class: 'txt' }, e.t, ' ', dateEl(e), ' ', refEl(e.r)))));
      else rows.forEach((r) => r.querySelector('.txt').append(' ', dateEl(r._ev[1]) || '', ' ', refEl(r._ev[1].r)));
      if (allOk && tries <= 2) events.forEach((e) => sst.answered(e.id, true));
      check.textContent = allOk ? (tries === 1 ? '✓ First try!' : `✓ Got it in ${tries} tries`) : 'Here\'s the right order';
      done(allOk && tries <= 2, tries);
    } else check.textContent = tries === 1 ? 'Check again (1 more try to count it)' : 'Check again';
  });
  add(root, inline ? h('div', { class: 'sub-label' }, 'Put these in order, first at the top') : null, list, check);
}

// ---------- 1. Timeline Sort ----------
export const sort = {
  id: 'sort', name: 'Timeline Sort', icon: '🔢',
  desc: 'Drag events into the order they happened',
  run(root, { eras, level }, finish) {
    const rounds = lv(level, 2, 3, 3);
    const pool = poolOf(eras, level);
    let r = 0, score = 0;
    const review = [];
    const round = () => {
      root.replaceChildren();
      const events = orderSet(pool, level);
      add(root, head(r, rounds, `${score} solved`), h('p', { class: 'note' }, 'Drag the ☰ rows into the order they happened, first at the top. Solve it within two checks to count it.'));
      const after = h('div');
      sortRound(root, events, level, (ok, tries) => {
        if (ok) score++;
        review.push(reviewRow(ok, `Round ${r + 1}: ${ok ? `solved in ${tries}` : 'not solved in 2 checks'}`, null));
        add(after, nextBtn(r + 1 < rounds ? 'Next round' : 'See score', () => { r++; r < rounds ? round() : finish({ passed: score >= Math.ceil(rounds * 0.66), score, total: rounds, review, note: `Solve ${Math.ceil(rounds * 0.66)} of ${rounds} rounds to beat it.` }); }));
      });
      add(root, after);
    };
    round();
  },
};

// ---------- 2. Before or After? ----------
export const ba = {
  id: 'ba', name: 'Before or After?', icon: '⚖️',
  desc: 'Two events. Tap the one that came first',
  run(root, { eras, level }, finish) {
    quizRun(root, pairSet(poolOf(eras, level), level, lv(level, 10, 12, 15)).map((p) => pairQ(p)), finish);
  },
};

// ---------- 3. What Happens Next? ----------
export const next = {
  id: 'next', name: 'What Happens Next?', icon: '⏭️',
  desc: 'Pick the event that comes right after',
  run(root, { eras, level }, finish) {
    quizRun(root, nextQuestions(eras, level, lv(level, 8, 10, 12)).map((q) => nextQ(q)), finish);
  },
};

// ---------- 4. Which Era? (across the eras you've unlocked) ----------
export const whichera = {
  id: 'whichera', name: 'Which Era?', icon: '🗂️',
  desc: 'Drop events, people, and books into their era',
  needsEras: 2,
  run(root, { eras, level, people }, finish) {
    quizRun(root, eraQuestions(eras, level, lv(level, 10, 12, 15), { people }).map((q) => eraQ(q)), finish);
  },
};

// ---------- 5. Where Does This Book Fit? ----------
export const bookfit = {
  id: 'bookfit', name: 'Where Does This Book Fit?', icon: '📚',
  desc: 'Place each book of the Bible in the story',
  needsEras: 2,
  run(root, { eras, level }, finish) {
    quizRun(root, bookQuestions(eras, level, lv(level, 10, 12, 15)).map((q) => bookQ(q)), finish);
  },
};

// ---------- 6. Bosses ----------
function bossQuestions(eras, level, { whole = false, people = [] } = {}) {
  const pool = poolOf(eras, level);
  const qs = [];
  const pairs = pairSet(pool, level, lv(level, 4, 5, 6) + (whole ? 3 : 0)).map((p) => pairQ(p));
  const nexts = nextQuestions(eras, level, lv(level, 3, 4, 5) + (whole ? 2 : 0)).map((q) => nextQ(q));
  const dates = level === 'easy' ? [] : dateQuestions(pool, whole ? 4 : 2).map((q) => dateQ(q));
  qs.push(...pairs, ...nexts, ...dates);
  if (whole) {
    qs.push(...eraQuestions(eras, level, 4, { people }).map((q) => eraQ(q)));
    qs.push(...bookQuestions(eras, level, 3).map((q) => bookQ(q)));
  }
  const mixed = shuffle(qs);
  // Finish with a Timeline Sort round.
  mixed.push({ sort: true, events: orderSet(pool, level), level, summary: 'Final Timeline Sort', r: null, explain: null });
  return mixed;
}
export const boss = {
  id: 'boss', name: 'Era Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it to unlock the next era',
  run(root, { eras, level, people }, finish) {
    const era = eras[0];
    quizRun(root, bossQuestions(eras, level, { people }), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${era.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${era.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Story Boss', icon: '👑',
  desc: 'Everything from Creation to Revelation',
  run(root, { eras, level, people }, finish) {
    quizRun(root, bossQuestions(eras, level, { whole: true, people }), finish, {
      note: (passed) => (passed ? '👑 You know the whole story of the Bible!' : 'Get 80% to beat the Whole Story Boss.'),
    });
  },
};

// ---------- 7. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Events you missed come back on a growing schedule',
  run(root, { events, eras, level, reviewing = true }, finish) {
    const qs = events.map((e) => {
      const era = eras.find((x) => x.id === e.era) || eras[0];
      const extra = { reviewing };
      const mates = era.events.filter((x) => comparable(e, x) && Math.abs(x.i - e.i) >= 1 && Math.abs(x.i - e.i) <= 5);
      const kinds = [];
      if (mates.length) kinds.push('pair');
      if (e.d) kinds.push('date');
      if (eras.length >= 2) kinds.push('era');
      const kind = pick(kinds.length ? kinds : ['pair']);
      if (kind === 'date') { const q = dateQuestions([e], 1)[0]; if (q) return dateQ(q, extra); }
      if (kind === 'era') {
        const q = eraQuestions(eras, 'medium', 400).find((x) => x.ev === e) || null;
        if (q) return eraQ(q, extra);
      }
      const other = pick(mates.length ? mates : era.events.filter((x) => comparable(e, x)));
      return pairQ(Math.random() < 0.5 ? [e, other] : [other, e], { ...extra, ids: [e.id] });
    });
    quizRun(root, qs, finish);
  },
};

export const ERA_GAMES = [sort, ba, next];
export const CROSS_GAMES = [whichera, bookfit];
export const GAMES = [sort, ba, next, whichera, bookfit, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
export { eventById, sample };
