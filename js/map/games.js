// Geography / Map games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, scope (an era id or 'all'), modern, places (Daily Review), journey (Trace) }
//   finish({ passed, score, total, note, review })
import { h, add, answerMatches } from '../util.js';
import * as mst from './store.js';
import { MapView, VIEWS, viewFor, boundsOf, pin, dash, route, blob, ring, stop } from './view.js';
import { dist } from './proj.js';
import { pinQuestions, nameQuestions, whatQuestions, whoQuestions, bossQuestions, reviewQuestion, journeyDecoys, nameIn, allNames, eraById } from './data.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text, r) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text, ' ', refEl(r));
const nm = (p, scope) => nameIn(p, scope === 'all' ? null : scope);
const km = (n) => (n < 10 ? `${n.toFixed(1)} km` : `${Math.round(n)} km`);
const firstWhat = (p, scope) => p.what.find((w) => scope === 'all' || w.era === scope) || p.what[0];
const unsure = (p) => (p.u ? h('div', { class: 'mp-unsure' }, '📍 ', p.u) : null);

// A view that shows a place with some room around it.
function viewAround(p) {
  if (p.kind === 'region' && p.r) return boundsOf([p.xy], { minKm: p.r * 4, pad: 0.2 });
  return VIEWS[viewFor(p.xy)];
}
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
function typedAnswer(root, answers, onDone) {
  const input = h('input', { class: 'answer', type: 'text', placeholder: 'Type the name', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false' });
  const go = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check');
  let done = false;
  const check = () => {
    if (done || !input.value.trim()) return;
    done = true;
    input.disabled = true; go.disabled = true;
    onDone(answerMatches(input.value, answers), input.value.trim());
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  go.addEventListener('click', check);
  add(root, input, go);
  setTimeout(() => input.focus({ preventScroll: true }), 50);
}

// ---------- one question of any kind ----------
// Draws the prompt, sets up the map, and calls done(ok, explain) once answered.
function ask(q, { prompt, map, below, level, done }) {
  const p = q.place, s = q.scope;
  map.overlay([]);
  map.setMarks([]);
  map.onTap = null;
  const mark = () => map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, ring(p.xy)]);

  if (q.kind === 'pin') {
    add(prompt, h('div', { class: 'sub-label' }, 'Tap where it is'), h('div', { class: 'question mp-q' }, nm(p, s)),
      level === 'easy' ? h('div', { class: 'levels-hint', style: { margin: 0 } }, 'Tap one of the dots') : null);
    map.fit(VIEWS[q.view]);
    if (q.dots) map.setMarks([...q.dots, p].filter((x) => { const b = VIEWS[q.view]; return x.xy[0] > b[0] && x.xy[0] < b[2] && x.xy[1] > b[1] && x.xy[1] < b[3]; }).map((x) => ({ id: x.id, xy: x.xy })));
    map.onTap = ({ xy, mark: m }) => {
      if (q.dots && !m) return; // on Easy, only a dot counts as an answer
      map.onTap = null;
      const at = q.dots ? m.xy : xy;
      const d = Math.max(0, dist(at, p.xy) - (p.r || 0));
      const ok = q.dots ? m.id === p.id : d <= q.reach;
      map.setMarks([]);
      map.overlay([p.r ? blob(p.xy, p.r, 'good') : null, dash(at, p.xy, ok ? 'good' : 'bad'), pin(at, null, ok ? 'good' : 'bad'), pin(p.xy, nm(p, s), 'good')]);
      const w = firstWhat(p, s);
      done(ok, [ok ? (d < 1 ? 'Right on it!' : `${km(d)} away.`) : `You were ${km(d)} away.`, ' ', w.t, '.'], w.r);
    };
    return;
  }

  if (q.kind === 'name') {
    add(prompt, h('div', { class: 'sub-label' }, p.kind === 'region' ? 'Name this region' : p.kind === 'water' ? 'Name this body of water' : p.kind === 'mount' ? 'Name this mountain' : 'Name this place'));
    map.fit(viewAround(p));
    mark();
    const reveal = () => map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, pin(p.xy, nm(p, s), 'good')]);
    const w = firstWhat(p, s);
    if (q.typed) {
      typedAnswer(below, allNames(p), (ok) => { reveal(); done(ok, [`It's ${nm(p, s)}. `, w.t, '.'], w.r); });
    } else {
      choices(below, q.options, p, (ok) => { reveal(); done(ok, [w.t, '.'], w.r); }, { show: (x) => nm(x, s), key: (x) => x.id });
    }
    return;
  }

  if (q.kind === 'what') {
    add(prompt, h('div', { class: 'sub-label' }, 'What happened here?'), h('div', { class: 'question mp-q' }, nm(p, s)));
    map.fit(viewAround(p));
    map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, pin(p.xy, nm(p, s), 'good')]);
    choices(below, q.options, q.answer, (ok, chosen) => {
      done(ok, ok ? null : [`${q.answer.t}.`, chosen.place ? ` (That one was at ${nm(chosen.place, s)}.)` : ''], q.answer.r);
    }, { show: (l) => l.t, key: (l) => l.t });
    return;
  }

  if (q.kind === 'who') {
    add(prompt, h('div', { class: 'sub-label' }, 'Who is linked to this place?'), h('div', { class: 'question mp-q' }, nm(p, s)));
    map.fit(viewAround(p));
    map.overlay([p.kind === 'region' && p.r ? blob(p.xy, p.r) : null, pin(p.xy, nm(p, s), 'good')]);
    choices(below, q.options, q.person, (ok) => {
      done(ok, [`${q.person.name}: ${q.person.known || q.person.role}.`], q.person.read);
    }, { show: (x) => x.name, key: (x) => x.id });
    return;
  }

  if (q.kind === 'where') {
    add(prompt, h('div', { class: 'sub-label' }, 'Which place goes with this person?'), h('div', { class: 'question mp-q' }, q.person.name),
      h('div', { class: 'levels-hint', style: { margin: 0 } }, q.person.role));
    const pts = q.options.map((x) => x.xy);
    map.fit(boundsOf(pts, { minKm: 80 }));
    map.setMarks(q.options.map((x) => ({ id: x.id, xy: x.xy, label: nm(x, s), always: true, noTap: true, region: x.kind === 'region' })));
    choices(below, q.options, p, (ok) => {
      map.overlay([pin(p.xy, null, 'good')]);
      done(ok, [`${q.person.name}: ${q.person.known || q.person.role}.`], q.person.read);
    }, { show: (x) => nm(x, s), key: (x) => x.id });
  }
}

// A run of map questions with one map shared between them.
function mapRun(root, qs, finish, { pass = 0.8, note, ctx } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough places here yet.')); return; }
  const map = new MapView({ modern: ctx.modern });
  root._cleanup = () => map.destroy();
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    const prompt = h('div', { class: 'mp-prompt' });
    const below = h('div');
    const after = h('div');
    add(root, head(i, qs.length, `${score} right`), prompt, map.el, below, after);
    ask(q, {
      prompt, map, below, level: ctx.level,
      done: (ok, explain, r) => {
        if (ok) score++;
        mst.answered(q.place.id, ok, { reviewing: ctx.reviewing });
        review.push(reviewRow(ok, q.kind === 'who' || q.kind === 'where' ? `${q.person.name} · ${nm(q.place, q.scope)}` : q.kind === 'what' ? `${nm(q.place, q.scope)}: ${q.answer.t}` : nm(q.place, q.scope), r));
        add(after, feedback(ok, explain, r), unsure(q.place),
          nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
        after.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      },
    });
  };
  const end = () => {
    map.destroy();
    const passed = score >= qs.length * pass;
    finish({ passed, score, total: qs.length, review, note: typeof note === 'function' ? note(passed) : note });
  };
  step();
}

// ---------- 1. Pin the Place ----------
export const pinGame = {
  id: 'pin', name: 'Pin the Place', icon: '📍',
  desc: 'Tap where it is. Closer counts',
  run(root, ctx, finish) {
    mapRun(root, pinQuestions(ctx.scope, ctx.level, lv(ctx.level, 8, 10, 12)), finish, { ctx, pass: 0.7, note: 'Get 70% to beat it.' });
  },
};
// ---------- 2. What Happened Here? ----------
export const whatGame = {
  id: 'what', name: 'What Happened Here?', icon: '❓',
  desc: 'Match the place to what happened there',
  run(root, ctx, finish) { mapRun(root, whatQuestions(ctx.scope, ctx.level, lv(ctx.level, 8, 10, 12)), finish, { ctx }); },
};
// ---------- 3. Who Was Here? ----------
export const whoGame = {
  id: 'who', name: 'Who Was Here?', icon: '👤',
  desc: 'Match people and places',
  run(root, ctx, finish) { mapRun(root, whoQuestions(ctx.scope, ctx.level, lv(ctx.level, 8, 10, 12)), finish, { ctx }); },
};
// ---------- 4. Name It ----------
export const nameGame = {
  id: 'name', name: 'Name It', icon: '🏷️',
  desc: 'A place or region lights up. What is it?',
  run(root, ctx, finish) { mapRun(root, nameQuestions(ctx.scope, ctx.level, lv(ctx.level, 8, 10, 12)), finish, { ctx }); },
};
// ---------- 5. Map Boss ----------
export const bossGame = {
  id: 'boss', name: 'Map Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the era',
  run(root, ctx, finish) {
    const era = eraById(ctx.scope);
    mapRun(root, bossQuestions(ctx.scope, ctx.level), finish, {
      ctx,
      note: (passed) => (passed ? (ctx.level === 'easy' ? `${era ? era.name : 'The map'} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${era ? era.name : 'The whole map'} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
// ---------- 6. Daily Review ----------
export const reviewGame = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Places you missed come back on a growing schedule',
  run(root, ctx, finish) { mapRun(root, ctx.places.map(reviewQuestion).filter(Boolean), finish, { ctx }); },
};

// ---------- 7. Trace the Journey ----------
// Tap each stop in order. Easy: dots are labeled and the next name is given.
// Medium: labeled dots, only what happened next. Hard: no labels at all.
export const traceGame = {
  id: 'trace', name: 'Trace the Journey', icon: '🧭',
  desc: 'Tap each stop of the journey in order',
  run(root, { journey: j, level, modern }, finish) {
    const map = new MapView({ modern });
    root._cleanup = () => map.destroy();
    const decoys = journeyDecoys(j, level);
    const places = [...new Map([...j.stops.map((s) => s.place), ...decoys].map((p) => [p.id, p])).values()];
    const stops = j.stops;
    const era = j.era;
    const label = (p) => nameIn(p, era);
    let at = 0, score = 0, misses = 0;
    const review = [];
    const prompt = h('div', { class: 'mp-prompt' });
    const after = h('div');
    const line = h('div', { class: 'progress-line' });
    add(root, line, prompt, map.el, after);
    map.fit(boundsOf(places.map((p) => p.xy), { minKm: 100, pad: 0.22 }));
    map.setMarks(places.map((p) => ({ id: p.id, xy: p.xy, label: level === 'hard' ? null : label(p), pri: stops.some((s) => s.id === p.id) ? 1 : 0 })));
    const draw = (extra = []) => {
      const done = stops.slice(0, at + 1);
      map.overlay([route(done.map((s) => s.place.xy), 'trace'), done.map((s) => stop(s.place.xy)), ring(stops[at].place.xy), ...extra]);
    };
    const show = () => {
      prompt.replaceChildren();
      line.replaceChildren(h('span', {}, `Stop ${at + 1} of ${stops.length - 1}`), h('span', {}, `${score} first try`));
      const nx = stops[at + 1];
      const here = stops[at];
      add(prompt,
        h('div', { class: 'mp-here' }, '📍 ', h('b', {}, label(here.place)), at === 0 ? ` · ${here.t}` : ''),
        h('div', { class: 'sub-label' }, level === 'easy' ? 'Tap the next stop' : 'Where next?'),
        h('div', { class: 'question mp-q' }, level === 'easy' ? [label(nx.place), h('div', { class: 'mp-qsub' }, nx.t)] : nx.t),
        h('div', { class: 'levels-hint', style: { margin: 0 } }, refEl(nx.r)));
      draw();
    };
    const placesById = new Map(places.map((p) => [p.id, p]));
    const handle = ({ mark: m }) => {
      if (!m || at >= stops.length - 1) return;
      if (after.querySelector('.feedback.bad')) after.replaceChildren();
      const nx = stops[at + 1];
      if (m.id === nx.id) {
        if (!misses) score++;
        mst.answered(nx.id, !misses);
        review.push(reviewRow(!misses, `${label(nx.place)}: ${nx.t}`, nx.r));
        at++; misses = 0;
        if (at >= stops.length - 1) return end();
        show();
        return;
      }
      misses++;
      if (misses >= 2) {
        // Show the right stop and move on.
        mst.answered(nx.id, false);
        review.push(reviewRow(false, `${label(nx.place)}: ${nx.t}`, nx.r));
        draw([pin(m.xy, null, 'bad'), pin(nx.place.xy, label(nx.place), 'good')]);
        map.onTap = null;
        after.replaceChildren(feedback(false, `It was ${label(nx.place)}.`, nx.r), nextBtn('Keep going', () => {
          after.replaceChildren();
          at++; misses = 0;
          map.onTap = handle;
          if (at >= stops.length - 1) end(); else show();
        }));
        return;
      }
      draw([pin(m.xy, null, 'bad')]);
      after.replaceChildren(h('div', { class: 'feedback bad' }, `✗ Not ${level === 'hard' ? 'that one' : label(placesById.get(m.id))}. One more try.`));
    };
    const end = () => {
      map.onTap = null;
      prompt.replaceChildren(h('div', { class: 'question mp-q' }, `${j.name} complete!`));
      line.replaceChildren(h('span', {}, 'Done'), h('span', {}, `${score} of ${stops.length - 1} first try`));
      map.setMarks(places.filter((p) => stops.some((s) => s.id === p.id)).map((p) => ({ id: p.id, xy: p.xy, label: label(p) })));
      map.overlay([route(stops.map((s) => s.place.xy), 'trace'), stops.map((s) => stop(s.place.xy))]);
      after.replaceChildren();
      const total = stops.length - 1;
      add(after, nextBtn('See score', () => {
        map.destroy();
        finish({ passed: score >= Math.ceil(total * 0.75), score, total, review, note: `Get ${Math.ceil(total * 0.75)} of ${total} stops on the first try to beat it.` });
      }));
    };
    map.onTap = handle;
    show();
  },
};

export const ERA_GAMES = [pinGame, whatGame, whoGame, nameGame];
export const GAMES = [pinGame, whatGame, whoGame, nameGame, bossGame, reviewGame, traceGame];
export const gameById = (id) => GAMES.find((g) => g.id === id);
