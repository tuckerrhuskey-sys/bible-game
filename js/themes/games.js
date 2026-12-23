// Themes games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, themes (the themes in play), items (Daily Review), reviewing }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, answerMatches } from '../util.js';
import { dragList } from '../people/games.js';
import * as tst from './store.js';
import {
  THEMES, threadStops, threadSet, echoQuestions, whichQuestions, fillQuestions, fillPool, nameQuestions,
  bookNameOf, themeById, VERSE_TRANSLATION,
} from './data.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, refs) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite',
  text ? h('div', {}, text) : null, refs?.length ? h('div', {}, 'Look it up: ', refs.map((r, i) => [i ? ' → ' : null, refEl(r)])) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const card = (label, ...body) => h('div', { class: 'card st-prompt' }, h('div', { class: 'sub-label' }, label), body);
const big = (text) => h('div', { class: 'question', style: { margin: 0 } }, text);
const themeLabel = (t) => `${t.icon} ${t.name}`;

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
}

function typed(root, answer, onDone) {
  const input = h('input', { class: 'answer', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Type the missing word' });
  const go = h('button', { class: 'btn', style: { marginTop: '8px' } }, 'Check');
  let locked = false;
  const submit = () => {
    if (locked || !input.value.trim()) return;
    locked = true;
    input.disabled = true; go.disabled = true;
    onDone(answerMatches(input.value, [answer]));
  };
  go.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  add(root, input, go);
  setTimeout(() => input.focus(), 50);
}

// ---------- question makers (shared by the games, the Bosses, and Daily Review) ----------
// Each q: { label, prompt, options, answer, show, key, explain, refs, summary, ids, reviewing }
//   or a Thread It round: { thread: theme, level, summary }
//   or typed: { typed: answer, ... }
const optLine = (text, r, refsOnly) => (refsOnly ? h('span', {}, h('b', {}, r)) : h('span', {}, text, h('br'), h('span', { class: 'ref' }, r)));

function echoQ({ e, dir, options }, level, extra = {}) {
  const fwd = dir === 'fwd';
  const refsOnly = level === 'hard' && Math.random() < 0.5;
  return {
    label: fwd ? 'Which New Testament passage echoes this?' : 'Which Old Testament passage does this echo?',
    prompt: fwd ? card('Old Testament', big(e.o), refEl(e.ot)) : card('New Testament', big(e.n), refEl(e.nt)),
    options, answer: e, key: (x) => x.id,
    show: (x) => (fwd ? optLine(x.n, x.nt, refsOnly) : optLine(x.o, x.ot, refsOnly)),
    explain: `${e.o} → ${e.n}.`, refs: [e.ot, e.nt],
    ids: [e.id], summary: `${e.ot} → ${e.nt}`, ...extra,
  };
}

function whichQ({ s, answer, options }, level, extra = {}) {
  const body = level === 'easy' ? [h('div', { style: { fontWeight: 600 } }, s.t), big(s.p), refEl(s.r)]
    : level === 'medium' ? [big(s.p), refEl(s.r)]
      : [big(s.t), refEl(s.r)];
  return {
    label: 'Which theme does this stop belong to?',
    prompt: card('The stop', body),
    options, answer, key: (t) => t.id, show: themeLabel,
    explain: `${s.t}: ${s.p}`, refs: [s.r],
    ids: [s.id], summary: `${s.r}: ${answer.name}`, ...extra,
  };
}

function fillQ({ s, blank, answer, options }, extra = {}) {
  const t = themeById(s.theme);
  return {
    label: `Fill the gap · ${t.icon} ${t.name}`,
    prompt: card(`${s.r} (${VERSE_TRANSLATION})`, h('div', { class: 'question', style: { margin: 0, fontWeight: 400 } }, blank.before, h('b', {}, '_____'), blank.after)),
    options, answer, typed: options ? null : answer,
    explain: `The missing word is "${answer}". ${s.t}: ${s.p}`, refs: [s.r],
    ids: [s.id], summary: `${s.r}: ${answer}`, ...extra,
  };
}

function nameQ({ n, dir, options }, extra = {}) {
  const base = { options, answer: n, key: (x) => x.id, explain: `${n.name} means "${n.meaning}." ${n.note} (${n.r}).`, refs: [n.r], ids: [n.id], summary: `${n.name}: ${n.meaning}`, ...extra };
  if (dir === 'name') return { ...base, label: 'Which name of God means this?', prompt: card('Meaning', big(n.meaning)), show: (x) => x.name };
  if (dir === 'ref') return { ...base, label: 'Where does this name show up?', prompt: card('Name of God', big(n.name), h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, n.meaning)), show: (x) => x.r };
  return { ...base, label: 'What does this name of God mean?', prompt: card('Name of God', big(n.name), n.lang ? h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, n.lang) : null), show: (x) => x.meaning };
}

// A run of questions. A q with thread is a Thread It round; a q with typed is a typed answer.
function quizRun(root, qs, finish, { pass = 0.8, note } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), q.label ? h('div', { class: 'sub-label' }, q.label) : null, q.prompt);
    const after = h('div');
    const done = (ok) => {
      if (ok) score++;
      for (const id of q.ids || []) tst.answered(id, ok, { reviewing: q.reviewing });
      review.push(reviewRow(ok, q.summary, q.refs ? q.refs[q.refs.length - 1] : null));
      add(after, q.thread ? null : feedback(ok, q.explain, q.refs),
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.thread) threadRound(root, q.thread, q.level, (ok) => done(ok));
    else if (q.typed) typed(root, q.typed, (ok) => done(ok));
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

// One round of dragging a theme's stops into Bible order. done(ok): solved within two checks.
// Every stop counts as learned when the round is solved.
function threadRound(root, theme, level, done) {
  const steps = threadStops(theme, level);
  const label = (s) => (level === 'easy' ? `${s.t} (${bookNameOf(s.r)})` : s.t);
  let items = shuffle(steps.map((s) => [label(s), s]));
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
      const ok = allOk && tries <= 2;
      if (ok) for (const s of steps) tst.answered(s.id, true);
      done(ok);
    } else check.textContent = tries === 1 ? 'Check again (1 more try to count it)' : 'Check again';
  });
  add(root, card(`Thread It · ${theme.icon} ${theme.name}`, big('Put these stops in the order they appear in the Bible'),
    h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, 'Drag the ☰ rows so the earliest is at the top. Watch how the theme grows.')), list, check);
}
const threadQs = (themes, level, rounds) => threadSet(themes, rounds).map((t) => ({ thread: t, level, summary: `Thread It: ${t.name}` }));

// ---------- 1. Thread It ----------
export const thread = {
  id: 'thread', name: 'Thread It', icon: '🧵',
  desc: 'Put a theme\'s stops in Bible order and watch it grow',
  run(root, { themes, level }, finish) {
    const rounds = themes.length > 1 ? lv(level, 3, 4, 4) : lv(level, 2, 3, 3);
    quizRun(root, threadQs(themes, level, rounds), finish, { pass: 0.66, note: `Solve ${Math.ceil(rounds * 0.66)} of ${rounds} within two checks to beat it.` });
  },
};

// ---------- 2. Echo Match ----------
export const echo = {
  id: 'echo', name: 'Echo Match', icon: '🔔',
  desc: 'Match Old Testament passages with the New Testament ones that echo them',
  run(root, { themes, level }, finish) {
    const n = themes.length > 1 ? lv(level, 8, 10, 12) : lv(level, 5, 6, 6);
    quizRun(root, echoQuestions(themes, level, n).map((q) => echoQ(q, level)), finish);
  },
};

// ---------- 3. Fill the Gap ----------
export const fill = {
  id: 'fill', name: 'Fill the Gap', icon: '✏️',
  desc: 'A key verse with one theme word missing. Hard: type it',
  available: (themes) => fillPool(themes, 'easy').length >= 3,
  run(root, { themes, level }, finish) {
    const n = themes.length > 1 ? lv(level, 8, 10, 12) : lv(level, 5, 7, 8);
    quizRun(root, fillQuestions(themes, level, n).map((q) => fillQ(q)), finish);
  },
};

// ---------- 4. Which Theme? (across every theme) ----------
export const which = {
  id: 'which', name: 'Which Theme?', icon: '🎯',
  desc: 'See a stop and name the theme it belongs to',
  run(root, { level }, finish) {
    quizRun(root, whichQuestions(level, lv(level, 8, 10, 12)).map((q) => whichQ(q, level)), finish);
  },
};

// ---------- 5. Names of God ----------
export const names = {
  id: 'names', name: 'Names of God', icon: '📛',
  desc: 'Learn what each name of God means and where it shows up',
  run(root, { level }, finish) {
    quizRun(root, nameQuestions(level, lv(level, 8, 10, 12)).map((q) => nameQ(q)), finish);
  },
};

// ---------- 6. Bosses ----------
function bossQuestions(themes, level, whole = false) {
  const plus = whole ? 3 : 0;
  const qs = [
    ...echoQuestions(themes, level, lv(level, 3, 4, 4) + plus).map((q) => echoQ(q, level)),
    ...(fill.available(themes) ? fillQuestions(themes, level, lv(level, 3, 4, 5) + plus).map((q) => fillQ(q)) : []),
    ...(whole ? whichQuestions(level, lv(level, 5, 6, 7)).map((q) => whichQ(q, level)) : []),
    ...(whole ? nameQuestions(level, lv(level, 2, 3, 4)).map((q) => nameQ(q)) : []),
  ];
  return [...shuffle(qs), ...threadQs(themes, level, whole ? 2 : 1)];
}
export const boss = {
  id: 'boss', name: 'Theme Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the theme',
  run(root, { themes, level }, finish) {
    const t = themes[0];
    quizRun(root, bossQuestions(themes, level), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${t.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${t.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Themes Boss', icon: '👑',
  desc: 'Every theme and the Names of God, all mixed together',
  run(root, { level }, finish) {
    quizRun(root, bossQuestions(THEMES, level, true), finish, {
      note: (passed) => (passed ? '👑 You can trace the Bible\'s big themes from Genesis to Revelation!' : 'Get 80% to beat the Whole Themes Boss.'),
    });
  },
};

// ---------- 7. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Things you missed come back on a growing schedule',
  run(root, { items, level, reviewing = true }, finish) {
    const extra = { reviewing };
    const qs = items.map((x) => {
      const t = x.theme ? [themeById(x.theme)] : THEMES;
      if (x.kind === 'name') return nameQ(nameQuestions(level, 1, { from: [x] })[0], extra);
      if (x.kind === 'echo') return echoQ(echoQuestions(t, level, 1, { from: [x] })[0], level, extra);
      const fq = x.w ? fillQuestions(t, level, 1, { from: [x] })[0] : null;
      if (fq && Math.random() < 0.5) return fillQ(fq, extra);
      return whichQ(whichQuestions(level, 1, { from: [x] })[0], level, extra);
    });
    quizRun(root, qs, finish);
  },
};

export const THEME_GAMES = [thread, echo, fill];
export const ALL_GAMES = [which, thread, echo, fill];
export const GAMES = [thread, echo, fill, which, names, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
