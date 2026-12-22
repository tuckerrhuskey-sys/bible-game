// Verse Memory games. Each game: { id, name, icon, desc, kind, run(root, ctx, finish) }
//   kind 'verse'   - plays one verse (ctx.item); also usable as a learning step
//   kind 'pool'    - plays many verses (ctx.items)
//   kind 'passage' - plays a multi-verse passage (ctx.item with 3+ lines)
// ctx.level is 'easy' | 'medium' | 'hard'. finish({ passed, score, total, note, review })
import { h, add, shuffle, sample } from '../util.js';
import { loadBook } from '../content.js';
import { BOOKS } from '../../data/books.js';
import { tokenize, wordsOf, bare, splitHalf, typedAccuracy, allItems, ALL_KEY, keyVersesFor, PACKS, VERSE_TRANSLATION } from './data.js';

// ---------- shared bits ----------
const timers = (root) => {
  const list = [];
  const prev = root._cleanup;
  root._cleanup = () => { list.forEach((t) => { clearInterval(t); clearTimeout(t); }); prev?.(); };
  return { every: (fn, ms) => { const t = setInterval(fn, ms); list.push(t); return t; }, after: (fn, ms) => { const t = setTimeout(fn, ms); list.push(t); return t; }, stop: (t) => { clearInterval(t); clearTimeout(t); } };
};
const lvlPick = (level, easy, medium, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : medium);
const refLine = (item) => h('div', { class: 'mem-ref' }, item.label, h('span', { class: 'translation' }, ` · ${VERSE_TRANSLATION}`));
const head = (i, total, right) => h('div', { class: 'progress-line' }, h('span', {}, total ? `${i + 1} of ${total}` : ''), h('span', {}, right ?? ''));
const STOP = new Set('the and of to a in that for is was he i it his with you be as by not on are this but they all your have from my me so shall unto will him who which them we our has had were their there an or at said do if no than up out into its'.split(' '));

// Words from other verses, used as decoys. Prefer words of similar length.
function decoyWords(exclude, n, like = null) {
  const ex = new Set(exclude.map(bare));
  const pool = shuffle(sample(ALL_KEY, 40).flatMap((it) => wordsOf(it.text))).filter((w) => !ex.has(bare(w)) && !STOP.has(bare(w)) && w.length >= 3);
  const out = [];
  for (const w of like ? pool.sort((a, b) => Math.abs(a.length - like.length) - Math.abs(b.length - like.length)) : pool) {
    if (out.length >= n) break;
    if (out.some((o) => bare(o) === bare(w))) continue;
    out.push(w);
  }
  return out;
}

function choices(root, options, correct, onPick) {
  const wrap = h('div', { class: 'choices' });
  let locked = false;
  for (const opt of options) {
    const b = h('button', { class: 'choice' }, opt);
    b.addEventListener('click', () => {
      if (locked) return;
      locked = true;
      const ok = opt === correct;
      b.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) [...wrap.children].find((c) => c.textContent === correct)?.classList.add('correct');
      onPick(ok, opt);
    });
    wrap.append(b);
  }
  add(root, wrap);
  return wrap;
}
// Each button works once, so a double tap can't skip ahead or count an answer twice.
const nextBtn = (label, fn) => h('button', { class: 'btn', style: { marginTop: '12px' }, onclick: (e) => { e.currentTarget.disabled = true; fn(); } }, label);

function verseBox(children) { return h('div', { class: 'verse' }, children); }
function marksBox(marks) {
  return verseBox(marks.map((m, i) => [i ? ' ' : '', h('span', { class: m.ok ? 'mk-ok' : 'mk-miss' }, m.word)]));
}
export function firstLetters(text) {
  return tokenize(text).map((t) => (t.word ? t.word[0] : t.raw)).join('');
}

// ---------- 1. Verse Builder ----------
export const builder = {
  id: 'builder', name: 'Verse Builder', icon: '🧱', kind: 'verse',
  desc: 'Tap the next word before the timer runs out',
  run(root, { item, level }, finish) {
    const T = timers(root);
    const toks = tokenize(item.text);
    const wIdx = toks.map((t, i) => (t.word ? i : -1)).filter((i) => i >= 0);
    const secs = lvlPick(level, 10, 6, 4);
    const allWords = wordsOf(item.text);
    let k = 0, wrong = 0, tick = null;
    const missed = [];
    add(root, refLine(item));
    const shown = verseBox([]);
    const bar = h('div', { class: 'bar timer' }, h('i'));
    const bank = h('div', { class: 'bank big' });
    add(root, shown, bar, bank);
    const paint = () => {
      const upto = k < wIdx.length ? wIdx[k] : toks.length;
      shown.replaceChildren(...toks.slice(0, upto).map((t) => t.raw), k < wIdx.length ? h('span', { class: 'blank active' }, '\u00a0') : '');
    };
    const step = () => {
      T.stop(tick);
      if (k >= wIdx.length) return done();
      paint();
      const want = toks[wIdx[k]].word;
      const others = shuffle(allWords.filter((w) => bare(w) !== bare(want)));
      const decoys = [];
      for (const w of [...others, ...decoyWords([want, ...allWords], 6, want)]) {
        if (decoys.length >= 3) break;
        if (!decoys.some((d) => bare(d) === bare(w))) decoys.push(w);
      }
      bank.replaceChildren(...shuffle([want, ...decoys]).map((w) => h('button', { class: 'word', onclick: (e) => answer(w === want, e.currentTarget) }, w)));
      let left = secs * 10;
      bar.firstChild.style.width = '100%';
      tick = T.every(() => {
        left--;
        bar.firstChild.style.width = `${(left / (secs * 10)) * 100}%`;
        if (left <= 0) answer(false, null);
      }, 100);
    };
    const answer = (ok, btn) => {
      T.stop(tick);
      if (!ok) { wrong++; missed.push(toks[wIdx[k]].word); btn?.classList.add('no'); }
      k++;
      if (!ok) T.after(step, 450); else step();
    };
    const done = () => {
      bank.replaceChildren();
      bar.remove();
      paint();
      const total = wIdx.length, score = total - wrong;
      finish({ passed: score / total >= lvlPick(level, 0.75, 0.85, 0.9), score, total, note: missed.length ? `Missed: ${[...new Set(missed)].slice(0, 8).join(', ')}` : 'Every word, nice!' });
    };
    step();
  },
};

// ---------- 2. Missing Link ----------
export const missing = {
  id: 'missing', name: 'Missing Link', icon: '🔗', kind: 'verse',
  desc: 'One word is wrong. Spot it and fix it',
  run(root, { item, level }, finish) {
    const toks = tokenize(item.text);
    const cands = toks.map((t, i) => (t.word && t.word.length >= 4 && !STOP.has(bare(t.word)) ? i : -1)).filter((i) => i >= 0);
    const want = Math.min(cands.length, lvlPick(level, 1, 2, 3));
    const swapIdx = sample(cands, want).sort((a, b) => a - b);
    const fake = {};
    for (const i of swapIdx) fake[i] = decoyWords(wordsOf(item.text), 1, toks[i].word)[0] || 'stone';
    const fixed = new Set();
    let score = 0, total = swapIdx.length * 2, misses = 0;
    add(root, refLine(item), h('div', { class: 'question' }, swapIdx.length === 1 ? 'Tap the word that\'s wrong.' : `${swapIdx.length} words are wrong. Tap one.`));
    const box = verseBox([]);
    const area = h('div');
    add(root, box, area);
    const paint = (locked) => box.replaceChildren(...toks.map((t, i) => {
      if (!t.word) return t.raw;
      const isFake = fake[i] && !fixed.has(i);
      const word = isFake ? fake[i] : t.word;
      return h('span', { class: `tapword ${fixed.has(i) ? 'fixed' : ''}`, onclick: locked || fixed.has(i) ? null : () => tap(i) }, word);
    }));
    let firstTry = true;
    const tap = (i) => {
      if (!(i in fake) || fixed.has(i)) {
        misses++; firstTry = false;
        box.querySelectorAll('.tapword').forEach((el, j) => { if (j === toks.slice(0, i + 1).filter((t) => t.word).length - 1) { el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 500); } });
        return;
      }
      if (firstTry) score++;
      firstTry = true;
      paint(true);
      area.replaceChildren(h('div', { class: 'question' }, `"${fake[i]}" is wrong. What should it be?`));
      const right = toks[i].word;
      const opts = shuffle([right, fake[i], ...decoyWords([right, fake[i]], 2, right)]);
      if (level === 'hard') {
        const inp = h('input', { class: 'answer', placeholder: 'Type the right word', autocapitalize: 'off', autocomplete: 'off' });
        const go = () => fix(i, bare(inp.value) === bare(right));
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
        add(area, inp, nextBtn('Check', go));
        inp.focus();
      } else choices(area, opts, right, (ok) => setTimeout(() => fix(i, ok), ok ? 350 : 900));
    };
    const fix = (i, ok) => {
      if (ok) score++;
      fixed.add(i);
      area.replaceChildren(ok ? h('div', { class: 'feedback good' }, `✓ "${toks[i].word}"`) : h('div', { class: 'feedback bad' }, `✗ It's "${toks[i].word}"`));
      if (fixed.size === swapIdx.length) {
        paint(true);
        return setTimeout(() => finish({ passed: score / total >= 0.75, score, total, note: misses ? `${misses} wrong tap${misses > 1 ? 's' : ''}` : null }), 700);
      }
      paint(false);
      add(area, h('div', { class: 'question' }, `${swapIdx.length - fixed.size} more to find.`));
    };
    paint(false);
  },
};

// ---------- 3. Reference Rush ----------
function fakeRefs(item, n, level) {
  const out = new Set();
  const others = allItems().filter((x) => x.id !== item.id);
  const sameBook = [...keyVersesFor(item.bookId), ...others.filter((x) => x.bookId === item.bookId)].filter((x) => x.id !== item.id).map((x) => x.label);
  if (level !== 'easy') shuffle(sameBook).slice(0, level === 'hard' ? n : 1).forEach((l) => out.add(l));
  // Nearby made-up references in the same book make Hard tricky.
  if (level === 'hard') for (let t = 0; out.size < n && t < 20; t++) {
    const ch = Math.max(1, item.ch + Math.round((Math.random() - 0.5) * 6));
    const v = Math.max(1, Number(item.ref.split(':')[1]) + Math.round((Math.random() - 0.5) * 10));
    if (ch <= item.book.chapters) out.add(`${item.book.name} ${ch}:${v}`);
  }
  for (const x of shuffle(others)) { if (out.size >= n) break; out.add(x.label); }
  out.delete(item.label);
  return [...out].slice(0, n);
}

export const rush = {
  id: 'rush', name: 'Reference Rush', icon: '⏱️', kind: 'pool',
  desc: '60 seconds: which reference is this verse?',
  run(root, { items, level }, finish) {
    const T = timers(root);
    let left = 60, score = 0, wrongs = 0, i = 0;
    const order = shuffle(items);
    const missed = [];
    const clock = h('div', { class: 'tf-timer' }, '60');
    const scoreEl = h('div', { class: 'progress-line' }, h('span', {}, 'Score: 0'), h('span', {}, lvlPick(level, 'Wrong answers cost 2s', 'Wrong answers cost 3s', 'Wrong answers cost 5s')));
    const area = h('div');
    add(root, clock, scoreEl, area);
    const penalty = lvlPick(level, 2, 3, 5);
    const end = () => {
      T.stop(tick);
      const need = lvlPick(level, 5, 7, 9);
      finish({ passed: score >= need, score, total: score + wrongs, rush: true,
        note: `${score} right in 60 seconds. ${score >= need ? '' : `Get ${need} to beat it on this level.`}`,
        review: missed.slice(0, 6).map((m) => h('div', { class: 'mem-review' }, h('b', {}, m.label), ' ', m.text)) });
    };
    const tick = T.every(() => { left--; clock.textContent = Math.max(0, left); if (left <= 0) end(); }, 1000);
    const next = () => {
      if (left <= 0) return;
      const item = order[i++ % order.length];
      area.replaceChildren(verseBox(item.text.length > 260 ? item.text.slice(0, 250) + '…' : item.text));
      choices(area, shuffle([item.label, ...fakeRefs(item, 3, level)]), item.label, (ok) => {
        if (ok) score++; else { wrongs++; left -= penalty; missed.push(item); }
        scoreEl.firstChild.textContent = `Score: ${score}`;
        T.after(next, ok ? 250 : 900);
      });
    };
    next();
  },
};

// ---------- 4. Finish It ----------
function finishRound(root, item, level, pool, done) {
  const [first, second] = splitHalf(item.text);
  add(root, refLine(item), verseBox([first, ' ', h('span', { class: 'blank active' }, ' … ')]));
  if (level === 'hard') {
    const inp = h('textarea', { class: 'answer', rows: 3, placeholder: 'Type the rest of the verse', autocapitalize: 'sentences' });
    const go = () => {
      const acc = typedAccuracy(inp.value, second);
      const ok = acc.right / acc.total >= 0.85;
      inp.disabled = true; btn.remove();
      add(root, h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Got it' : `✗ ${acc.right} of ${acc.total} words`), marksBox(acc.marks));
      done(ok, root);
    };
    const btn = nextBtn('Check', go);
    add(root, inp, btn);
    inp.focus();
    return;
  }
  const others = shuffle(pool.filter((x) => x.id !== item.id && x.text.length > 20)).slice(0, 12).map((x) => splitHalf(x.text)[1]);
  // Medium: decoys of similar length so length doesn't give it away.
  const near = level === 'medium' ? others.sort((a, b) => Math.abs(a.length - second.length) - Math.abs(b.length - second.length)) : others;
  const opts = shuffle([second, ...near.filter((o) => o !== second).slice(0, 3)]);
  choices(root, opts, second, (ok) => done(ok, root));
}

export const finishIt = {
  id: 'finish', name: 'Finish It', icon: '✍️', kind: 'verse',
  desc: 'See the first half, finish the verse',
  run(root, { item, items, level }, finish) {
    const list = item ? [item] : sample(items, Math.min(8, items.length));
    const pool = items?.length > 4 ? items : allItems();
    let i = 0, score = 0;
    const missed = [];
    const round = () => {
      root.replaceChildren(list.length > 1 ? head(i, list.length, `${score} right`) : '');
      const stage = h('div');
      add(root, stage);
      finishRound(stage, list[i], level, pool, (ok, r) => {
        if (ok) score++; else missed.push(list[i]);
        const last = ++i >= list.length;
        const go = () => (last ? finish({ passed: score / list.length >= (list.length > 1 ? 0.75 : 1), score, total: list.length,
          review: missed.map((m) => h('div', { class: 'mem-review' }, h('b', {}, m.label), ' ', m.text)) }) : round());
        if (level === 'hard' || !ok) add(r, nextBtn(last ? 'Finish' : 'Next', go)); else setTimeout(go, 500);
      });
    };
    round();
  },
};

// ---------- 5. Verse Chain ----------
export const chain = {
  id: 'chain', name: 'Verse Chain', icon: '⛓️', kind: 'passage',
  desc: 'Given one verse of a passage, pick the verse that comes next',
  run(root, { item, level }, finish) {
    const lines = item.lines;
    const otherLines = allItems().filter((x) => x.id !== item.id && x.lines.length > 1).flatMap((x) => x.lines.map((l) => l.t));
    let i = 0, score = 0;
    const total = lines.length - 1;
    const round = () => {
      root.replaceChildren(head(i, total, `${score} right`), h('div', { class: 'mem-ref' }, item.label));
      add(root, h('div', { class: 'sub-label' }, `Verse ${lines[i].v}`), verseBox(lines[i].t), h('div', { class: 'question' }, `What comes next (verse ${lines[i + 1].v})?`));
      const right = lines[i + 1].t;
      const after = (ok, extra) => {
        if (ok) score++;
        const go = () => (++i >= total ? finish({ passed: score / total >= 0.8, score, total, note: 'Read the whole passage in your Bible to lock it in.' }) : round());
        if (extra) add(root, extra);
        if (!ok || level === 'hard') add(root, nextBtn(i + 1 >= total ? 'Finish' : 'Next', go)); else setTimeout(go, 600);
      };
      if (level === 'hard') {
        const inp = h('textarea', { class: 'answer', rows: 3, placeholder: 'Type the next verse' });
        const btn = nextBtn('Check', () => {
          const acc = typedAccuracy(inp.value, right);
          inp.disabled = true; btn.remove();
          const ok = acc.right / acc.total >= 0.8;
          after(ok, [h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, ok ? '✓ Yes' : `✗ ${acc.right} of ${acc.total} words`), marksBox(acc.marks)]);
        });
        add(root, inp, btn);
        return;
      }
      const inPassage = lines.filter((l, k) => k !== i + 1 && k !== i).map((l) => l.t);
      const decoys = shuffle(level === 'easy' ? otherLines : [...inPassage, ...inPassage, ...otherLines]).filter((t, k, a) => t !== right && a.indexOf(t) === k).slice(0, 3);
      choices(root, shuffle([right, ...decoys]), right, (ok) => after(ok));
    };
    round();
  },
};

// ---------- 6. Blackout ----------
export const blackout = {
  id: 'blackout', name: 'Blackout', icon: '🌑', kind: 'verse',
  desc: 'Study it for a few seconds, then rebuild it from tiles',
  run(root, { item, level }, finish) {
    const T = timers(root);
    const words = item.text.split(' ');
    const size = words.length > 40 ? lvlPick(level, 4, 3, 2) : words.length > 16 ? lvlPick(level, 3, 2, 1) : lvlPick(level, 2, 1, 1);
    const chunks = [];
    for (let i = 0; i < words.length; i += size) chunks.push(words.slice(i, i + size).join(' '));
    const secs = Math.round(lvlPick(level, 15, 10, 6) + words.length * lvlPick(level, 0.5, 0.3, 0.15));
    add(root, refLine(item), h('div', { class: 'question' }, 'Memorize it. It disappears soon.'));
    const box = verseBox(item.text);
    const clock = h('div', { class: 'tf-timer' }, secs);
    let left = secs;
    const ready = nextBtn('I\'m ready', () => start());
    add(root, box, clock, ready);
    const tick = T.every(() => { left--; clock.textContent = left; if (left <= 0) start(); }, 1000);
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      T.stop(tick);
      clock.remove(); ready.remove();
      root.querySelector('.question').textContent = 'Rebuild it. Tap the pieces in order.';
      let k = 0, mistakes = 0;
      const paint = () => box.replaceChildren(chunks.slice(0, k).join(' '), ...(k < chunks.length ? [' ', h('span', { class: 'blank active' }, '\u00a0')] : []));
      paint();
      const decoys = level === 'hard' ? decoyWords(words, 3) : [];
      const bank = h('div', { class: 'bank' }, shuffle([...chunks.map((c, i) => ({ c, i })), ...decoys.map((c) => ({ c, i: -1 }))]).map(({ c }) => {
        const b = h('button', { class: 'word' }, c);
        b.addEventListener('click', () => {
          if (c === chunks[k]) {
            b.classList.add('used'); k++; paint();
            if (k === chunks.length) {
              const total = chunks.length, score = Math.max(0, total - mistakes);
              finish({ passed: mistakes <= Math.max(1, Math.floor(total * lvlPick(level, 0.3, 0.2, 0.1))), score, total, note: mistakes ? `${mistakes} wrong tap${mistakes > 1 ? 's' : ''}` : 'Perfect rebuild!' });
            }
          } else { mistakes++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); }
        });
        return b;
      }));
      add(root, bank);
    };
  },
};

// ---------- 7. Context Check ----------
async function chapterTitle(bookId, ch) {
  try { const c = await loadBook(bookId); return c?.chapters?.[ch]?.title || null; } catch { return null; }
}
async function contextQuestions(item, level) {
  const qs = [];
  const sec = item.book.section;
  const sameSec = BOOKS.filter((b) => b.section === sec && b.id !== item.bookId);
  const elsewhere = BOOKS.filter((b) => b.id !== item.bookId && b.testament === item.book.testament);
  const bookDecoys = level === 'easy' ? sample(BOOKS.filter((b) => b.section !== sec), 3) : sample(sameSec.length >= 3 ? sameSec : [...sameSec, ...elsewhere], 3);
  qs.push({ q: 'Which book is this verse in?', a: item.book.name, opts: shuffle([item.book.name, ...new Set(bookDecoys.map((b) => b.name))].slice(0, 4)) });
  const t = await chapterTitle(item.bookId, item.ch);
  if (t) {
    const nums = shuffle(Array.from({ length: item.book.chapters }, (_, i) => i + 1).filter((n) => n !== item.ch)).slice(0, 6);
    const titles = [];
    for (const n of nums) { if (titles.length >= 3) break; const tt = await chapterTitle(item.bookId, n); if (tt && tt !== t && !titles.some((x) => x.t === tt)) titles.push({ n, t: tt }); }
    if (titles.length >= 2) {
      const fmt = (n, tt) => (level === 'hard' ? tt : `Ch. ${n}: ${tt}`);
      const a = fmt(item.ch, t);
      qs.push({ q: `What's happening in the chapter around it?`, a, opts: shuffle([a, ...titles.map((x) => fmt(x.n, x.t))]) });
    }
  }
  const packItems = PACKS.flatMap((p) => p.items);
  if (item.who) {
    const whos = shuffle([...new Set(packItems.map((x) => x.who).filter((w) => w && w !== item.who))]).slice(0, 3);
    qs.push({ q: 'Who is speaking or writing?', a: item.who, opts: shuffle([item.who, ...whos]) });
  }
  if (item.to && level !== 'easy') {
    const tos = shuffle([...new Set(packItems.map((x) => x.to).filter((w) => w && w !== item.to))]).slice(0, 3);
    qs.push({ q: 'Who was it said or written to?', a: item.to, opts: shuffle([item.to, ...tos]) });
  }
  return qs;
}

export const context = {
  id: 'context', name: 'Context Check', icon: '🧭', kind: 'verse',
  desc: 'Which book, what\'s going on, who said it, and to whom',
  async run(root, { item, items, level }, finish) {
    const list = item ? [item] : sample(items, Math.min(5, items.length));
    root.replaceChildren(h('div', { class: 'note' }, 'Loading…'));
    const rounds = [];
    for (const it of list) for (const q of await contextQuestions(it, level)) rounds.push({ it, ...q });
    let i = 0, score = 0;
    const missed = [];
    const round = () => {
      const r = rounds[i];
      root.replaceChildren(head(i, rounds.length, `${score} right`), verseBox(r.it.text), h('div', { class: 'question' }, r.q));
      choices(root, r.opts, r.a, (ok) => {
        if (ok) score++; else missed.push(`${r.it.label}: ${r.a}`);
        if (r.q.startsWith('Which book')) add(root, h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, `It's ${r.it.label}.`));
        const go = () => (++i >= rounds.length ? finish({ passed: score / rounds.length >= 0.75, score, total: rounds.length, review: missed.map((m) => h('div', { class: 'mem-review' }, m)) }) : round());
        if (ok) setTimeout(go, 700); else add(root, nextBtn('Next', go));
      });
    };
    round();
  },
};

// ---------- 9. Boss Recall ----------
export const boss = {
  id: 'recall', name: 'Boss Recall', icon: '👑', kind: 'verse',
  desc: 'Type the whole thing from memory to master it',
  run(root, { item, level }, finish) {
    const hints = level !== 'hard';
    const need = lvlPick(level, 0.9, 0.95, 1);
    let usedHint = level === 'easy';
    add(root, refLine(item), h('div', { class: 'question' }, `Type ${item.lines.length > 1 ? `all ${item.lines.length} verses` : 'the verse'} from memory.`),
      h('div', { class: 'levels-hint', style: { textAlign: 'left', marginTop: 0 } }, `Need ${Math.round(need * 100)}% of words right. Small typos and punctuation don't count against you.`));
    const hintBox = h('div', { class: 'verse hint' }, firstLetters(item.text));
    if (!usedHint) hintBox.hidden = true;
    const inp = h('textarea', { class: 'answer', rows: Math.min(10, 3 + item.lines.length), placeholder: 'Start typing…', autocapitalize: 'sentences' });
    const hintBtn = hints && level !== 'easy' ? h('button', { class: 'btn secondary', onclick: (e) => { usedHint = true; hintBox.hidden = false; e.currentTarget.remove(); } }, 'Show first letters (hint)') : null;
    const check = nextBtn('Check', () => {
      const acc = typedAccuracy(inp.value, item.text);
      const pct = acc.right / acc.total;
      const ok = pct >= need - 1e-9;
      inp.disabled = true; check.remove(); hintBtn?.remove();
      add(root, h('div', { class: `feedback ${ok ? 'good' : 'bad'}` }, `${ok ? '✓' : '✗'} ${acc.right} of ${acc.total} words (${Math.round(pct * 100)}%)`), marksBox(acc.marks));
      finish({ passed: ok, score: acc.right, total: acc.total, usedHint, keep: true,
        note: ok ? (level === 'easy' ? 'Passed with first-letter help. Try Medium or Hard with no help to master it.' : usedHint ? 'Passed, but you used a hint. Beat it without one to master it.' : '👑 Mastered!') : 'Green words were right, red ones were missed.' });
    });
    add(root, hintBox, inp, hintBtn, check);
  },
};

export const GAMES = [builder, missing, rush, finishIt, chain, blackout, context, boss];
export const gameById = (id) => GAMES.find((g) => g.id === id);
export const VERSE_GAMES = [blackout, builder, missing, finishIt, context, boss];
export const POOL_GAMES = [rush, finishIt, context];
