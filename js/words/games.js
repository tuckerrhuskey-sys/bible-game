// Hebrew & Greek games. Each: { id, name, icon, desc, run(root, ctx, finish) }
//   ctx: { level, sets, fams, groups, items (Daily Review ids), reviewing }
//   finish({ passed, score, total, note, review })
import { h, add, shuffle, pick, answerMatches } from '../util.js';
import * as pst from './store.js';
import {
  LANGS, SETS, FAMILIES, NAME_GROUPS, wordById, nameById, partnerOf, poolOf, splitPhrase, siblingsOf,
  meaningQuestions, underQuestions, familyQuestions, pairQuestions, nameQuestions, chapterHref,
} from './data.js';

// ---------- shared bits ----------
const lv = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, `${i + 1} of ${total}`), h('span', {}, right ?? ''));
const refEl = (r) => (r ? h('span', { class: 'ref' }, r) : null);
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);
const feedback = (ok, text, r) => h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Correct' : '✗ Not quite', text ? h('div', {}, text) : null, r ? h('div', {}, 'Look it up: ', refEl(r)) : null);
const reviewRow = (ok, text) => h('div', { class: 'mem-review' }, ok ? '✓ ' : '✗ ', text);
const card = (label, ...body) => h('div', { class: 'card st-prompt' }, h('div', { class: 'sub-label' }, label), body);
const question = (text) => h('div', { class: 'question', style: { margin: 0 } }, text);

// The word in its own letters, then English letters. Hebrew reads right to left.
export function scriptEl(w, big = false) {
  return h('span', { class: `hg-script ${w.lang} ${big ? 'big' : ''}`, lang: w.lang === 'heb' ? 'he' : 'grc', dir: w.lang === 'heb' ? 'rtl' : 'ltr' }, w.script);
}
export function wordFace(w, { gloss = false, pron = false, big = false } = {}) {
  return h('span', { class: `hg-word ${big ? 'big' : ''}` }, scriptEl(w, big), h('span', { class: 'hg-tr' }, w.tr),
    pron ? h('span', { class: 'hg-pron' }, `say it: ${w.pron}`) : null,
    gloss ? h('span', { class: 'hg-gloss' }, w.gloss) : null);
}
// 'God is [love]' with the English word highlighted.
export function phraseEl(use) {
  const [a, b, c] = splitPhrase(use.t);
  return h('div', { class: 'hg-phrase' }, '“', a, h('mark', {}, b), c, '”');
}
const langName = (w) => LANGS[w.lang].name;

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
// Typed answer: forgiving of case, small typos, and "the/a/an".
function typed(root, answers, onDone, placeholder) {
  const input = h('input', { class: 'answer', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder });
  const btn = h('button', { class: 'btn', style: { marginTop: '10px' } }, 'Check');
  let done = false;
  const check = () => {
    if (done || !input.value.trim()) return;
    done = true;
    input.disabled = true;
    btn.disabled = true;
    onDone(answerMatches(input.value, answers), input.value);
  };
  btn.addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  add(root, input, btn);
  setTimeout(() => input.focus(), 50);
}

// ---------- question makers (shared by the games, the Bosses, and Daily Review) ----------
// Each q: { label, prompt, options, answer, show, key } or { typed: answers, placeholder },
//          plus { explain, r, ids, summary, reviewing }
const byId = (x) => x.id;
function meaningQ({ w, dir, options, answers }, level, extra = {}) {
  const base = { explain: `${w.tr} means “${w.gloss}.” Bibles translate it: ${w.eng.slice(0, 4).join(', ')}.`, r: w.uses[0]?.r, ids: [w.id], summary: `${w.tr}: ${w.gloss}`, ...extra };
  if (dir === 'type') {
    return { ...base, label: 'Type what it means', prompt: card(`${langName(w)} word`, wordFace(w, { big: true, pron: true })), typed: answers, placeholder: 'Meaning in English' };
  }
  if (dir === 'back') {
    return { ...base, label: `Which ${langName(w)} word means this?`, prompt: card('Meaning', question(w.gloss)), options, answer: w, key: byId, show: (x) => wordFace(x) };
  }
  return { ...base, label: 'What does it mean?', prompt: card(`${langName(w)} word`, wordFace(w, { big: true, pron: true })), options, answer: w, key: byId, show: (x) => x.gloss };
}
function underQ({ w, use, options }, level, extra = {}) {
  return {
    label: `Which ${langName(w)} word is behind the highlighted English?`,
    prompt: card('Under the English', phraseEl(use), refEl(use.r)),
    options, answer: w, key: byId, show: (x) => wordFace(x, { gloss: level === 'easy' }),
    explain: `${w.tr} (“${w.gloss}”). ${w.note}`, r: use.r, ids: [w.id], summary: `${use.r}: ${w.tr}`, ...extra,
  };
}
function familyQ({ f, it, w, mode, use, options }, level, extra = {}) {
  const lang = LANGS[f.lang].name;
  return {
    label: `One English word, different ${lang} words`,
    prompt: mode === 'use'
      ? card(`Which word for “${f.en}” is used here?`, phraseEl(use), refEl(use.r))
      : card(`${lang} words for “${f.en}”`, question(`Which one means: ${it.d}?`)),
    options, answer: w, key: byId, show: (x) => wordFace(x),
    explain: `${w.tr}: ${it.d}. ${f.note}`, r: mode === 'use' ? use.r : null, ids: [w.id], summary: `“${f.en}”: ${w.tr} = ${it.d}`, ...extra,
  };
}
function pairQ({ w, answer, options }, level, extra = {}) {
  return {
    label: 'Hebrew meets Greek',
    prompt: card(`The ${langName(w)} word`, wordFace(w, { gloss: true }), h('div', { style: { marginTop: '8px' } }, `Which ${langName(answer)} word stands for the same idea?`)),
    options, answer, key: byId, show: (x) => wordFace(x, { gloss: level !== 'hard' }),
    explain: `${w.tr} (${langName(w)}) and ${answer.tr} (${langName(answer)}) both mean “${answer.gloss}.”`, ids: [answer.id], summary: `${w.tr} = ${answer.tr}`, ...extra,
  };
}
function nameQ({ n, dir, options, answers }, level, extra = {}) {
  const base = { explain: `${n.name} means “${n.meaning}.” ${n.note}`, r: n.r, ids: [n.id], summary: `${n.name}: ${n.meaning}`, ...extra };
  if (dir === 'type') return { ...base, label: 'Type the name that means this', prompt: card('Meaning', question(`“${n.meaning}”`)), typed: answers, placeholder: 'Name' };
  if (dir === 'back') return { ...base, label: 'Which name means this?', prompt: card('Meaning', question(`“${n.meaning}”`)), options, answer: n, key: byId, show: (x) => x.name };
  return { ...base, label: 'What does this name mean?', prompt: card('Name', question(n.name), refEl(n.r)), options, answer: n, key: byId, show: (x) => x.meaning };
}

function quizRun(root, qs, finish, { pass = 0.8, note } = {}) {
  if (!qs.length) { add(root, h('div', { class: 'note' }, 'Not enough words here for this game yet.')); return; }
  let i = 0, score = 0;
  const review = [];
  const step = () => {
    root.replaceChildren();
    const q = qs[i];
    add(root, head(i, qs.length, `${score} right`), q.label ? h('div', { class: 'sub-label' }, q.label) : null, q.prompt);
    const after = h('div');
    const done = (ok, given) => {
      if (ok) score++;
      for (const id of q.ids || []) pst.answered(id, ok, { reviewing: q.reviewing });
      review.push(reviewRow(ok, q.summary));
      const text = q.typed && !ok ? `${given ? `You wrote “${given}.” ` : ''}${q.explain}` : q.explain;
      add(after, feedback(ok, text, q.r), nextBtn(i + 1 < qs.length ? 'Next' : 'See score', () => { i++; i < qs.length ? step() : end(); }));
    };
    if (q.typed) typed(root, q.typed, done, q.placeholder);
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

// ---------- 1. Word Flashcards ----------
// Tap to flip. Hard flips them around: see the meaning, recall the word.
export const flash = {
  id: 'flash', name: 'Word Flashcards', icon: '🗂️',
  desc: 'Tap to flip. Keep going until you know them all',
  run(root, { sets, level }, finish) {
    const queue = shuffle(poolOf(sets, level));
    const total = queue.length;
    const missed = new Set();
    let known = 0;
    const reverse = level === 'hard';
    const step = () => {
      root.replaceChildren();
      const w = queue[0];
      const wordSide = h('div', { class: 'hg-card' }, wordFace(w, { big: true, pron: true }));
      const meaningSide = h('div', { class: 'hg-card' }, h('div', { class: 'hg-meaning' }, w.gloss),
        h('div', { class: 'hg-eng' }, 'Translated: ', w.eng.slice(0, 4).join(', ')),
        reverse ? null : h('div', { class: 'hg-note' }, w.note), w.uses[0] ? refEl(w.uses[0].r) : null);
      const front = reverse ? meaningSide : wordSide;
      const back = reverse ? h('div', { class: 'hg-card' }, wordFace(w, { big: true, pron: true }), h('div', { class: 'hg-note' }, w.note)) : meaningSide;
      const flip = h('div', { class: 'flash hg-flash', role: 'button', 'aria-label': 'Flip card' },
        h('div', { class: 'flash-inner' },
          h('div', { class: 'flash-face' }, front, h('span', { class: 'hint' }, reverse ? 'Which word is it? Tap to flip' : 'What does it mean? Tap to flip')),
          h('div', { class: 'flash-face back' }, back)));
      const btns = h('div', { class: 'row', style: { visibility: 'hidden' } },
        h('button', { class: 'btn secondary', onclick: () => { if (!missed.has(w.id)) { missed.add(w.id); pst.answered(w.id, false); } queue.push(queue.shift()); step(); } }, '↺ Again'),
        h('button', { class: 'btn', onclick: () => {
          known++;
          if (!missed.has(w.id)) pst.answered(w.id, true);
          queue.shift();
          if (queue.length) step();
          else finish({ passed: true, score: total - missed.size, total, note: missed.size ? `${missed.size} word${missed.size === 1 ? '' : 's'} went into Daily Review.` : 'Knew them all first try!' });
        } }, '✓ Got it'));
      flip.addEventListener('click', () => { flip.classList.toggle('flipped'); btns.style.visibility = 'visible'; });
      add(root, h('div', { class: 'progress-line' }, h('span', {}, `${known} of ${total} known`), h('span', {}, `${queue.length} left`)), flip, btns);
    };
    if (!total) { add(root, h('div', { class: 'note' }, 'No words here on this level.')); return; }
    step();
  },
};

// ---------- 2. Meaning Match ----------
export const meaning = {
  id: 'meaning', name: 'Meaning Match', icon: '🔤',
  desc: 'Match each word to its meaning, and back. Hard: type it',
  run(root, { sets, level }, finish) {
    quizRun(root, meaningQuestions(sets, level, lv(level, 8, 10, 12)).map((q) => meaningQ(q, level)), finish);
  },
};

// ---------- 3. Under the English ----------
export const under = {
  id: 'under', name: 'Under the English', icon: '🔍',
  desc: 'See a phrase in English and pick the original word behind it',
  run(root, { sets, level }, finish) {
    quizRun(root, underQuestions(sets, level, lv(level, 8, 10, 12)).map((q) => underQ(q, level)), finish);
  },
};

// ---------- 4. Same Word, Different Original ----------
export const family = {
  id: 'family', name: 'Same Word, Different Original', icon: '🧬',
  desc: 'One English word, several originals. Tell them apart',
  run(root, { fams, level }, finish) {
    quizRun(root, familyQuestions(fams, level, lv(level, 8, 10, 12)).map((q) => familyQ(q, level)), finish);
  },
};

// ---------- 5. Name Meanings ----------
export const names = {
  id: 'names', name: 'Name Meanings', icon: '🏷️',
  desc: 'What Bible names mean, and why they were given',
  run(root, { groups, level }, finish) {
    quizRun(root, nameQuestions(groups, level, lv(level, 8, 10, 12)).map((q) => nameQ(q, level)), finish);
  },
};

// ---------- 6. Bosses ----------
const famsFor = (sets) => { const ids = new Set(sets.flatMap((s) => s.words.map((w) => w.id))); return FAMILIES.filter((f) => f.items.some((i) => ids.has(i.id))); };
const pairsFor = (sets) => sets.flatMap((s) => s.words).filter((w) => partnerOf(w)).map((w) => [w, partnerOf(w)]);
export const boss = {
  id: 'boss', name: 'Set Boss', icon: '🏆',
  desc: 'A mixed final test. Beat it on Medium or Hard to master the set',
  run(root, { sets, level }, finish) {
    const s = sets[0];
    const fams = famsFor(sets);
    const pairs = pairsFor(sets);
    const qs = shuffle([
      ...meaningQuestions(sets, level, lv(level, 6, 7, 8)).map((q) => meaningQ(q, level)),
      ...underQuestions(sets, level, lv(level, 3, 4, 5)).map((q) => underQ(q, level)),
      ...(fams.length && level !== 'easy' ? familyQuestions(fams, level, lv(level, 0, 1, 2)).slice(0, lv(level, 0, 1, 2)).map((q) => familyQ(q, level)) : []),
      ...(pairs.length && level !== 'easy' ? pairQuestions(level, 1, { from: [pick(pairs)] }).map((q) => pairQ(q, level)) : []),
    ]);
    quizRun(root, qs, finish, {
      note: (passed) => (passed ? (level === 'easy' ? `${s.name} cleared! Beat it on Medium or Hard to master it.` : `🏆 ${s.name} mastered!`) : 'Get 80% to beat the Boss.'),
    });
  },
};
export const finalBoss = {
  id: 'final', name: 'Whole Hebrew & Greek Boss', icon: '👑',
  desc: 'Every set, word family, and name, mixed together',
  run(root, { level }, finish) {
    const qs = shuffle([
      ...meaningQuestions(SETS, level, lv(level, 6, 8, 10)).map((q) => meaningQ(q, level)),
      ...underQuestions(SETS, level, lv(level, 4, 5, 6)).map((q) => underQ(q, level)),
      ...familyQuestions(FAMILIES, level, lv(level, 2, 3, 4)).map((q) => familyQ(q, level)),
      ...nameQuestions(NAME_GROUPS, level, lv(level, 2, 3, 3)).map((q) => nameQ(q, level)),
      ...(level !== 'easy' ? pairQuestions(level, 2).map((q) => pairQ(q, level)) : []),
    ]);
    quizRun(root, qs, finish, {
      note: (passed) => (passed ? '👑 You can see under the English, from Genesis to Revelation!' : 'Get 80% to beat the Whole Hebrew & Greek Boss.'),
    });
  },
};

// ---------- 7. Daily Review ----------
export const review = {
  id: 'review', name: 'Daily Review', icon: '📅',
  desc: 'Words and names you missed come back on a growing schedule',
  run(root, { items, level, reviewing = true }, finish) {
    const extra = { reviewing };
    const qs = items.map((id) => {
      const n = nameById(id);
      if (n) return nameQ(nameQuestions(NAME_GROUPS, level, 1, { from: [n] })[0], level, extra);
      const w = wordById(id);
      if (!w) return null;
      const sets = SETS.filter((s) => s.id === w.set);
      if (w.uses.length && Math.random() < 0.4) return underQ(underQuestions(sets, level, 1, { from: [w] })[0], level, extra);
      return meaningQ(meaningQuestions(sets, level, 1, { from: [w] })[0], level, extra);
    }).filter(Boolean);
    quizRun(root, qs, finish);
  },
};

export const SET_GAMES = [flash, meaning, under];
export const GAMES = [flash, meaning, under, family, names, boss, finalBoss, review];
export const gameById = (id) => GAMES.find((g) => g.id === id);
export { siblingsOf, chapterHref };
