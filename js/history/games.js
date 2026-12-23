// History & Culture games. Each: { id, name, icon, desc, available(eras), run(root, ctx, finish) }
//   ctx: { level, eras (the eras in play), items (Daily Review ids), reviewing }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, sample } from '../util.js';
import { dragList } from '../people/games.js';
import * as hst from './store.js';
import {
  lv, fmtYear, cardsOf, questionsOf, cardQ, cardQuestions, groupQuestions, shockQuestions, findQuestions, findsOf,
  feastQuestions, calendarRound, measureQuestions, pieceQuestions, timelineRound, timelineSize, canTimeline, timelineOf,
  statementsOf, shocksOf, hasTopic, reviewQ, PIECE_LIST, PLAN, ERAS,
} from './data.js';

// ---------- shared bits ----------
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text && !ok ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const card = (label, ...body) => h('div', { class: 'card st-prompt' }, label ? h('div', { class: 'sub-label' }, label) : null, body);

function choices(root, options, correct, onPick) {
  const wrap = h('div', { class: 'choices' });
  let locked = false;
  options.forEach((opt) => {
    const b = h('button', { class: 'choice' }, opt);
    b.addEventListener('click', () => {
      if (locked) return;
      locked = true;
      const ok = opt === correct;
      b.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) [...wrap.children][options.indexOf(correct)]?.classList.add('correct');
      onPick(ok);
    });
    wrap.append(b);
  });
  add(root, wrap);
}

// ---------- one order round (Empire Timeline, feast calendar, the way into the Tabernacle) ----------
// done(ok) with ok = solved within two checks. Items placed wrong on the first check go to review.
function orderRound(root, round, done) {
  const right = round.items;
  let items = shuffle(right.map((s) => [s.t, s]));
  while (items.length > 1 && items.every((x, i) => x[1] === right[i])) items = shuffle(items);
  let tries = 0;
  const list = h('div', { class: 'order' });
  dragList(list, () => items, (v) => { items = v; });
  const check = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check order');
  check.addEventListener('click', () => {
    if (check.dataset.done) return;
    tries++;
    let allOk = true;
    [...list.children].forEach((r, i) => {
      const ok = r._ev[1] === right[i];
      allOk &&= ok;
      r.classList.toggle('ok', ok); r.classList.toggle('no', !ok);
      if (tries === 1 && !ok) hst.answered(r._ev[1].id, false);
    });
    if (allOk || tries >= 3) {
      check.dataset.done = '1';
      check.disabled = true;
      if (allOk) for (const s of right) if (s.id) hst.answered(s.id, true);
      list.replaceChildren(...right.map((s, i) => h('div', { class: 'oitem ok' }, h('span', { class: 'num' }, i + 1),
        h('span', { class: 'txt' }, s.t, h('br'), h('span', { class: 'st-meta' }, typeof s.y === 'number' && round.title === 'Empire Timeline' ? `${fmtYear(s.y)} · ` : '', s.r)))));
      check.textContent = allOk ? (tries === 1 ? '✓ First try!' : `✓ Got it in ${tries} tries`) : 'Here\'s the right order';
      done(allOk && tries <= 2);
    } else check.textContent = tries === 1 ? 'Check again (1 more try to count it)' : 'Check again';
  });
  add(root, card(round.title, h('div', { class: 'question', style: { margin: 0 } }, round.label),
    h('div', { class: 'levels-hint', style: { margin: '4px 0 0' } }, 'Drag the ☰ rows into order, first at the top.')), list, check);
}

// ---------- a run of questions (multiple choice and order rounds mixed) ----------
function quizRun(root, qs, finish, { pass = 0.8, note, reviewing = false } = {}) {
  qs = qs.filter(Boolean);
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`));
    const after = h('div');
    const done = (ok) => {
      if (ok) score++;
      if (!q.order) hst.answered(q.id, ok, { reviewing });
      review.push(reviewRow(ok, q.summary, q.order ? null : q.r));
      add(after, q.order ? null : feedback(ok, q.explain, q.r),
        nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.order) orderRound(root, q, done);
    else {
      add(root, card(q.label, h('div', { class: 'question', style: { margin: 0 } }, q.prompt), q.sub ? h('div', { class: 'st-meta' }, q.sub) : null));
      choices(root, q.options, q.answer, done);
    }
    add(root, after);
    window.scrollTo(0, 0);
  };
  const end = () => {
    const passed = score >= qs.length * pass;
    finish({ passed, score, total: qs.length, review, note: typeof note === 'function' ? note(passed) : note });
  };
  step();
}

// ---------- 1. Learn the Background ----------
// Read an explainer card, then answer its questions. Cards you haven't read come first.
const cardQsFor = (c, level) => {
  const max = lv(level, 1, 2, 3);
  const qs = c.qs.filter((q) => q.d <= lv(level, 1, 2, 3));
  return shuffle(qs.length ? qs : c.qs).slice(0, max);
};
export const learn = {
  id: 'learn', name: 'Learn the Background', icon: '📜',
  desc: 'Read a short explainer, then answer a question or two on it',
  run(root, { eras, level }, finish) {
    const all = cardsOf(eras, level);
    const unread = shuffle(all.filter((c) => !hst.isRead(c.id)));
    const n = lv(level, 3, 4, 4);
    const picked = [...unread, ...shuffle(all.filter((c) => hst.isRead(c.id)))].slice(0, n);
    let ci = 0, score = 0, total = 0;
    const review = [];
    const showCard = () => {
      root.replaceChildren();
      const c = picked[ci];
      add(root, head(ci, picked.length, `${score} right`),
        h('div', { class: 'card hc-card' }, h('div', { class: 'sub-label' }, hst.isRead(c.id) ? 'Review' : 'New'), h('h3', {}, c.t), h('p', {}, c.x), h('div', {}, '📖 ', refEl(c.r))),
        nextBtn('Quiz me', () => askCard(c, cardQsFor(c, level), 0)));
      window.scrollTo(0, 0);
    };
    const askCard = (c, qs, qi) => {
      root.replaceChildren();
      const q = cardQ(qs[qi], level);
      total++;
      add(root, head(ci, picked.length, `${score} right`), card(c.t, h('div', { class: 'question', style: { margin: 0 } }, q.prompt)));
      const after = h('div');
      choices(root, q.options, q.answer, (ok) => {
        if (ok) score++;
        hst.answered(q.id, ok);
        review.push(reviewRow(ok, q.summary, q.r));
        add(after, feedback(ok, q.explain, null), nextBtn('Next', () => {
          if (qi + 1 < qs.length) return askCard(c, qs, qi + 1);
          hst.markRead(c.id);
          ci++;
          ci < picked.length ? showCard() : finish({ passed: score >= total * 0.8, score, total, review });
        }));
      });
      add(root, after);
    };
    if (!picked.length) { add(root, h('div', { class: 'note' }, 'No cards here yet.')); return; }
    showCard();
  },
};

// ---------- 2. Background Quiz ----------
export const quiz = {
  id: 'quiz', name: 'Background Quiz', icon: '❓',
  desc: 'Questions from the background explainer cards',
  available: (eras) => questionsOf(eras, 'hard').length >= 6,
  run(root, { eras, level }, finish) { quizRun(root, cardQuestions(eras, level, lv(level, 8, 10, 12)), finish); },
};

// ---------- 3. Empire Timeline ----------
export const timeline = {
  id: 'timeline', name: 'Empire Timeline', icon: '⏳',
  desc: 'Drag empires, kings, and events into the order they happened',
  available: canTimeline,
  run(root, { eras, level }, finish) {
    const rounds = lv(level, 2, 3, 3);
    const qs = Array.from({ length: rounds }, () => timelineRound(timelineOf(eras), level, timelineSize(level)));
    quizRun(root, qs, finish, { pass: 0.66, note: `Solve ${Math.ceil(rounds * 0.66)} of ${rounds} within two checks to beat it. Dates are approximate.` });
  },
};

// ---------- 4. Which Group? ----------
export const group = {
  id: 'group', name: 'Which Group?', icon: '👥',
  desc: 'Pharisee or Sadducee? Philistine or Moabite? Tag who it describes',
  available: (eras) => statementsOf(eras).length >= 5,
  run(root, { eras, level }, finish) { quizRun(root, groupQuestions(eras, level, lv(level, 8, 10, 12)), finish); },
};

// ---------- 5. Culture Shock ----------
export const shock = {
  id: 'shock', name: 'Culture Shock', icon: '😮',
  desc: 'Moments that read strangely today, and the custom behind them',
  available: (eras) => shocksOf(eras).length >= 4,
  run(root, { eras, level }, finish) { quizRun(root, shockQuestions(eras, level, lv(level, 5, 7, 9)), finish); },
};

// ---------- 6. Dig Site ----------
export const dig = {
  id: 'dig', name: 'Dig Site', icon: '🏺',
  desc: 'Archaeology finds. Get one right to add it to your collection',
  available: (eras) => findsOf(eras).length >= 3,
  run(root, { eras, level }, finish) {
    const finds = findsOf(eras);
    quizRun(root, findQuestions(eras, level, Math.min(finds.length, lv(level, 5, 7, 9))), finish);
  },
};

// ---------- 7. Feast Calendar ----------
export const feasts = {
  id: 'feasts', name: 'Feast Calendar', icon: '🗓️',
  desc: 'When each feast fell, what it remembered, and how it points to Christ',
  available: (eras) => hasTopic(eras, 'feasts'),
  run(root, { level }, finish) {
    quizRun(root, [...feastQuestions(level, lv(level, 6, 8, 10)), calendarRound(level)], finish);
  },
};

// ---------- 8. Money & Measures ----------
export const measures = {
  id: 'measures', name: 'Money & Measures', icon: '⚖️',
  desc: 'Talents, denarii, cubits, and hours, in modern terms',
  available: (eras) => hasTopic(eras, 'measures'),
  run(root, { level }, finish) { quizRun(root, measureQuestions(level, lv(level, 8, 10, 12)), finish); },
};

// ---------- 9. Build the Tabernacle ----------
const SVG = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}, text) => {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text != null) el.textContent = text;
  return el;
};
const SHORT = { gate: 'Gate', altar: 'Altar', laver: 'Basin', lampstand: 'Lamp', table: 'Table', incense: 'Incense', veil: 'Veil', ark: 'Ark' };
function buildRound(root, level, done) {
  const order = shuffle(PIECE_LIST);
  let idx = 0, misses = 0, firstTry = 0;
  const svg = s('svg', { viewBox: '0 -2 200 304', class: 'tab-plan', role: 'img', 'aria-label': 'Plan of the Tabernacle' });
  const rect = ([x, y, w, hh], cls) => s('rect', { x, y, width: w, height: hh, class: cls, rx: 2 });
  svg.append(rect(PLAN.court, 'tab-court'), rect(PLAN.tent, 'tab-tent'), rect(PLAN.mostHoly, 'tab-holy'),
    s('text', { x: 100, y: 22, class: 'tab-lbl' }, 'Most Holy Place'),
    s('text', { x: 100, y: 140, class: 'tab-lbl' }, 'Holy Place'),
    s('text', { x: 100, y: 160, class: 'tab-lbl' }, 'Courtyard'),
    s('text', { x: 100, y: 8, class: 'tab-lbl' }, 'West'),
    s('text', { x: 100, y: 299, class: 'tab-lbl' }, 'East (entrance)'),
    s('text', { x: 6, y: 150, class: 'tab-lbl', transform: 'rotate(-90 6 150)' }, 'South'),
    s('text', { x: 196, y: 150, class: 'tab-lbl', transform: 'rotate(90 196 150)' }, 'North'));
  const slots = new Map();
  for (const p of PIECE_LIST) {
    const g = s('g', { class: 'tab-slot', tabindex: 0, role: 'button', 'aria-label': 'Empty spot' });
    g.append(s('rect', { x: p.x, y: p.y, width: p.w, height: p.h, rx: 3 }), s('text', { x: p.x + p.w / 2, y: p.y + p.h / 2 + 3 }, '?'));
    g.addEventListener('click', () => tap(p, g));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(p, g); } });
    slots.set(p.slot, g);
    svg.append(g);
  }
  const prompt = h('div');
  const msg = h('div', { class: 'levels-hint', style: { minHeight: '20px', margin: '6px 0 0' } });
  const showPrompt = () => {
    const p = order[idx];
    prompt.replaceChildren(card(`Piece ${idx + 1} of ${order.length} · tap its spot on the plan`,
      h('div', { class: 'question', style: { margin: 0 } }, p.name),
      level !== 'hard' ? h('div', { class: 'st-meta' }, p.clue) : null));
  };
  function tap(p, g) {
    if (idx >= order.length || g.classList.contains('placed')) return;
    const want = order[idx];
    if (p.slot === want.slot) {
      if (!misses) firstTry++;
      hst.answered(want.id, !misses);
      g.classList.add('placed');
      g.querySelector('text').textContent = SHORT[want.slot];
      g.setAttribute('aria-label', want.name);
      msg.textContent = `✓ ${want.name}: ${want.use}.`;
      misses = 0;
      idx++;
      if (idx < order.length) showPrompt();
      else { prompt.replaceChildren(card('Built!', h('div', { class: 'question', style: { margin: 0 } }, `${firstTry} of ${order.length} placed on the first try`))); done(firstTry, order.length); }
    } else {
      misses++;
      g.classList.add('miss');
      setTimeout(() => g.classList.remove('miss'), 450);
      if (misses >= 2) { slots.get(want.slot).classList.add('hint'); msg.textContent = `It goes here: ${want.clue.toLowerCase()}.`; }
      else msg.textContent = 'Not there. Try again.';
    }
  }
  showPrompt();
  add(root, prompt, h('div', { class: 'tab-wrap' }, svg), msg);
}
export const build = {
  id: 'build', name: 'Build the Tabernacle', icon: '⛺',
  desc: 'Place each piece on the plan, then learn what it pointed to',
  available: (eras) => hasTopic(eras, 'tabernacle'),
  run(root, { level }, finish) {
    root.replaceChildren();
    buildRound(root, level, (placed, total) => {
      const rest = [
        ...(level !== 'easy' ? pieceQuestions(level, lv(level, 0, 4, 6)) : []),
        ...(level === 'hard' ? [{ order: true, id: null, label: 'From the gate to the Most Holy Place', title: 'The way in', summary: 'The way in, in order',
          items: PIECE_LIST.filter((p) => p.slot !== 'table').map((p) => ({ t: p.name, r: p.ref, id: p.id })) }] : []),
      ];
      const next = h('div');
      add(root, h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => {
        e.currentTarget.disabled = true;
        if (!rest.length) return finish({ passed: placed >= total * 0.75, score: placed, total, review: [], note: 'Place 6 of 8 on the first try to beat it.' });
        root.replaceChildren(next);
        quizRun(next, rest, (res) => finish({ ...res, score: res.score + placed, total: res.total + total, passed: res.score + placed >= (res.total + total) * 0.75 }),
          {});
      } }, rest.length ? 'Next: questions on the pieces' : 'See score'));
    });
  },
};

// ---------- 10. Bosses ----------
function mixFor(eras, level, whole = false) {
  const m = whole ? 1 : 0;
  const qs = [...cardQuestions(eras, level, lv(level, 5, 6, 7) + m * 4)];
  if (group.available(eras)) qs.push(...groupQuestions(eras, level, lv(level, 2, 2, 3) + m));
  if (shock.available(eras)) qs.push(...shockQuestions(eras, level, lv(level, 1, 2, 2) + m));
  if (dig.available(eras)) qs.push(...findQuestions(eras, level, lv(level, 1, 1, 2) + m));
  if (feasts.available(eras)) qs.push(...feastQuestions(level, lv(level, 1, 2, 2)));
  if (build.available(eras)) qs.push(...pieceQuestions(level, lv(level, 1, 2, 2)));
  if (whole) qs.push(...measureQuestions(level, lv(level, 1, 2, 2)));
  const mixed = shuffle(qs);
  if (canTimeline(eras)) mixed.push(timelineRound(timelineOf(eras), level, timelineSize(level) + (whole ? 1 : 0)));
  if (whole && level !== 'easy') mixed.push(calendarRound(level));
  return mixed;
}
export const boss = {
  id: 'boss', name: 'Era Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the era',
  run(root, { eras, level }, finish) {
    const e = eras[0];
    quizRun(root, mixFor(eras, level), finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${e.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${e.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole History Boss', icon: '👑',
  desc: 'Every era, from Ur to Rome, plus feasts and measures',
  run(root, { eras, level }, finish) {
    quizRun(root, mixFor(eras, level, true), finish, {
      note: (passed) => (passed ? '👑 You know the world the Bible was written in!' : 'Get 80% to beat the Whole History Boss.'),
    });
  },
};

// ---------- 11. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Things you missed come back on a growing schedule',
  run(root, { items, level, reviewing = true }, finish) {
    quizRun(root, items.map((id) => reviewQ(id, level)), finish, { reviewing });
  },
};

export const ERA_GAMES = [learn, quiz, timeline, group, shock, dig, build, feasts];
export const TOPIC_GAMES = [feasts, measures, build];
export const ALL_GAMES = [quiz, timeline, group, shock, dig];
export const GAMES = [learn, quiz, timeline, group, shock, dig, build, feasts, measures, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
export { ERAS, sample };
