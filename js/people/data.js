// Bible Characters data: profiles + every other named person, and the question builders the games share.
import { shuffle, sample, pick } from '../util.js';
import { bookById, BOOKS } from '../../data/books.js';
import { ERAS, PROFILES, profile, familyOf, nameOf, eraById } from '../../data/people/all.js';

export { ERAS, PROFILES, profile, familyOf, nameOf, eraById };
// 'Lamech (father of Noah)' -> 'Lamech'
export const plainName = (s) => String(s).replace(/\s*\([^)]*\)/g, '').trim();

// ---------- loading the big appearance index (only when the mode opens) ----------
let index = null;
export async function loadIndex() {
  if (!index) {
    const m = await import('../../data/people/index.js');
    const minor = m.MINOR.map((p) => ({ ...p, major: false, events: [], clues: [], places: [], spouse: [], kids: [] }));
    index = { appears: m.APPEARS, minor, byId: new Map(minor.map((p) => [p.id, p])) };
  }
  return index;
}
const idx = () => {
  if (!index) throw new Error('People index not loaded');
  return index;
};

// Any person, profiled or not.
export const person = (id) => profile(id) || idx().byId.get(id) || null;
export const isMajor = (p) => p && p.major !== false;
export const everyone = () => [...PROFILES, ...idx().minor];
export const minorsIn = (era) => idx().minor.filter((p) => p.era === era);

// [{ book, ch, did, r }] for a person.
export function appearances(p) {
  const raw = isMajor(p) ? idx().appears[p.id] || [] : p.apps;
  return raw.map(([book, ch, did, r]) => ({ book, ch, did, r }));
}
// "Genesis 37:3" from a Key People entry (its refs are written without the book).
export function appRef(a) {
  const b = bookById(a.book);
  if (!a.r) return `${b.name} ${a.ch}`;
  return /^[1-3]?\s?[A-Za-z]/.test(a.r) ? a.r : `${b.name} ${a.r}`;
}
// Books where a person shows up, in Bible order.
export function booksOf(p) {
  const seen = new Set();
  return appearances(p).map((a) => a.book).filter((b) => (seen.has(b) ? false : seen.add(b)));
}

// People to play with in an era ('all' = every era). Only profiled people unless includeMinor.
export function poolOf(era, { includeMinor = false } = {}) {
  const majors = era === 'all' ? PROFILES : PROFILES.filter((p) => p.era === era);
  if (!includeMinor) return majors;
  const minors = (era === 'all' ? idx().minor : minorsIn(era)).filter((p) => p.apps.length);
  return [...majors, ...minors];
}
export const eraLabel = (era) => (era === 'all' ? 'All eras' : eraById(era)?.name || era);

// ---------- answer options ----------
const allNames = (p) => [p.name, ...(p.aka || [])].map((s) => s.toLowerCase());
const sameAs = (a, b) => a.id === b.id || allNames(a).some((n) => allNames(b).includes(n));
// Short display name for answer buttons: "Joseph of Nazareth" stays, "Mary, mother of Jesus" stays.
export const label = (p) => p.name;

// Three wrong people for a question about `right`. Harder levels pick from the same era and gender.
export function decoys(right, level, n = 3, { exclude = [], pool = null } = {}) {
  const ex = [right, ...exclude];
  const ok = (q) => !ex.some((e) => sameAs(e, q));
  let tiers;
  if (pool) tiers = [pool];
  else if (level === 'easy') tiers = [PROFILES.filter((q) => q.era !== right.era), PROFILES];
  else {
    const era = PROFILES.filter((q) => q.era === right.era);
    const eraAll = level === 'hard' ? [...era, ...minorsIn(right.era)] : era;
    tiers = [eraAll.filter((q) => q.g === right.g), eraAll, PROFILES.filter((q) => q.g === right.g), PROFILES];
  }
  const out = [];
  for (const tier of tiers) {
    for (const q of shuffle(tier)) {
      if (out.length >= n) break;
      if (ok(q) && !out.some((o) => sameAs(o, q))) out.push(q);
    }
    if (out.length >= n) break;
  }
  return out;
}
export const optionsFor = (right, level, opts) => shuffle([right, ...decoys(right, level, 3, opts)]);

// ---------- "Name That Person" questions ----------
// Each: { prompt, kind, answer: person, r (full reference), options: [people] }
const POETRY = new Set(['psalms', 'proverbs', 'ecclesiastes', 'songofsolomon', 'lamentations']);
const mentionsName = (text, p) => allNames(p).some((n) => n.split(/[\s,]+/).filter((w) => w.length > 3).some((w) => new RegExp(`\\b${w.replace(/[^a-z]/g, '')}\\b`, 'i').test(text)));

export function deedPrompts(p, level) {
  const out = [];
  for (const [t, r] of p.events || []) out.push({ prompt: t, r, kind: 'deed' });
  if (level !== 'easy') {
    for (const a of appearances(p)) {
      if (!a.did || a.did.length < 18) continue;
      if (POETRY.has(a.book) && level !== 'hard') continue;
      out.push({ prompt: a.did, r: appRef(a), kind: 'deed', at: [a.book, a.ch] });
    }
  }
  return out.filter((q) => !mentionsName(q.prompt, p));
}

// Who else is in a chapter, so a co-star never shows up as a "wrong" answer.
let CAST = null;
function castOf(book, ch) {
  if (!CAST) {
    CAST = new Map();
    const add = (b, c, id) => { const k = `${b}:${c}`; if (!CAST.has(k)) CAST.set(k, new Set()); CAST.get(k).add(id); };
    for (const [id, apps] of Object.entries(idx().appears)) for (const [b, c] of apps) add(b, c, id);
    for (const m of idx().minor) for (const [b, c] of m.apps) add(b, c, m.id);
  }
  return CAST.get(`${book}:${ch}`) || new Set();
}
const BOOK_NAMES = BOOKS.map((b) => [b.name, b.id]).sort((a, b) => b[0].length - a[0].length);
// "Genesis 19:1" -> ['genesis', 19]
function chapterOfRef(r) {
  for (const [name, id] of BOOK_NAMES) {
    if (r.startsWith(name + ' ')) { const ch = parseInt(r.slice(name.length + 1), 10); return ch ? [id, ch] : null; }
  }
  return null;
}
function coStars(q) {
  const at = q.at || (q.r && chapterOfRef(q.r));
  if (!at) return [];
  return [...castOf(at[0], at[1])].map((id) => person(id)).filter(Boolean);
}

const REL = { father: 'father', mother: 'mother' };
export function familyPrompts(p) {
  if (!isMajor(p)) return [];
  const f = familyOf(p);
  const out = [];
  for (const k of ['father', 'mother']) {
    if (f[k]) out.push({ prompt: `Who was ${p.name}'s ${REL[k]}?`, kind: 'family', answerName: plainName(nameOf(f[k])), answerId: profile(f[k]) ? f[k] : null, r: p.read });
  }
  const sp = f.spouses.filter((s) => profile(s));
  if (sp.length === 1) out.push({ prompt: `Who was ${p.name}'s ${p.g === 'f' ? 'husband' : 'wife'}?`, kind: 'family', answerName: nameOf(sp[0]), answerId: sp[0], r: p.read });
  // Reverse: "Whose son was X?" asked about a child who has a profile.
  for (const c of f.children.filter((c) => profile(c))) {
    const child = profile(c);
    out.push({ prompt: `${child.name} was the ${child.g === 'f' ? 'daughter' : 'son'} of…`, kind: 'family-of', answerId: p.id, answerName: p.name, r: child.read });
  }
  return out;
}

// Builds a set of multiple-choice questions whose answers are all people.
export function nameThatPersonSet(pool, level, n) {
  const qs = [];
  const people = shuffle(pool);
  for (const p of people) {
    const deeds = deedPrompts(p, level);
    const fam = level === 'easy' ? [] : familyPrompts(p).filter((q) => q.kind === 'family-of');
    const choices = [...deeds, ...fam];
    if (!choices.length) continue;
    const q = pick(choices);
    qs.push({ ...q, answer: p });
    if (qs.length >= n) break;
  }
  return qs.map((q) => ({ ...q, options: optionsFor(q.answer, level, { exclude: [...familyExclusions(q), ...(q.kind === 'deed' ? coStars(q) : [])] }) }));
}
// For "X was the son of…", don't offer X's other parent as a wrong answer.
function familyExclusions(q) {
  if (q.kind !== 'family-of') return [];
  const child = PROFILES.find((c) => q.prompt.startsWith(c.name + ' was'));
  if (!child) return [];
  return [child, child.father, child.mother].map((v) => (typeof v === 'string' ? profile(v) : v)).filter(Boolean);
}

// ---------- Boss questions about one person ----------
// Each: { prompt, options: [strings], answer: string, r, typed?: bool }
export function bossSet(p, level) {
  const n = { easy: 6, medium: 9, hard: 12 }[level] || 9;
  const sameEra = PROFILES.filter((q) => q.era === p.era && q.id !== p.id);
  const others = shuffle(sameEra.length >= 6 ? sameEra : PROFILES.filter((q) => q.id !== p.id));
  const qs = [];
  const evts = shuffle(p.events);

  // Which of these did they do?
  const mine = new Set(p.events.map((e) => e[0]));
  const wrongDeeds = [...new Set(others.flatMap((q) => q.events.map((e) => e[0])))].filter((x) => !mine.has(x));
  const deedQ = ([t, r]) => ({ prompt: `Which of these did ${p.name} do?`, answer: t, options: shuffle([t, ...sample(wrongDeeds, 3)]), r });
  const firstDeeds = level === 'easy' ? 2 : 3;
  for (const e of evts.slice(0, firstDeeds)) qs.push(deedQ(e));
  // Which happened first?
  if (p.events.length >= 3) {
    for (let k = 0; k < (level === 'hard' ? 2 : 1); k++) {
      const [i, j] = sample(p.events.map((_, x) => x), 2).sort((a, b) => a - b);
      qs.push({ prompt: `In ${p.name}'s life, which happened first?`, answer: p.events[i][0], options: shuffle([p.events[i][0], p.events[j][0]]), r: p.events[i][1] });
    }
  }
  // Family
  for (const fq of familyPrompts(p).filter((q) => q.kind === 'family')) {
    const right = fq.answerId ? profile(fq.answerId) : { id: fq.answerName, name: fq.answerName, g: /mother|wife/.test(fq.prompt) ? 'f' : 'm', era: p.era, aka: [] };
    const wrong = decoys(right, level === 'easy' ? 'medium' : level, 3, { exclude: [p] }).map((q) => q.name);
    qs.push({ prompt: fq.prompt, answer: right.name, options: shuffle([right.name, ...wrong]), r: fq.r, typed: level === 'hard', accept: [right.name, ...(right.aka || [])] });
  }
  // Role and known-for
  const roles = [...new Set(others.map((q) => q.role).filter((x) => x && x !== p.role))];
  if (p.role && roles.length >= 3) qs.push({ prompt: `What was ${p.name}'s role?`, answer: p.role, options: shuffle([p.role, ...sample(roles, 3)]), r: p.read });
  const known = [...new Set(others.map((q) => q.known).filter((x) => x && x !== p.known))];
  if (p.known) qs.push({ prompt: `What is ${p.name} best known for?`, answer: p.known, options: shuffle([p.known, ...sample(known, 3)]), r: p.read });
  // Who am I: from a clue, pick this person among others
  const clues = shuffle(p.clues);
  const clueQ = ([c, r]) => ({ prompt: `Who am I? "${c}"`, answer: p.name, options: optionsFor(p, level === 'easy' ? 'medium' : level).map((q) => q.name), r });
  const firstClues = level === 'hard' ? 3 : 2;
  for (const c of clues.slice(0, firstClues)) qs.push(clueQ(c));
  // Places
  if (p.places.length && level !== 'easy') {
    const place = pick(p.places);
    const wrongP = [...new Set(others.flatMap((q) => q.places).filter((x) => !p.places.includes(x)))];
    if (wrongP.length >= 3) qs.push({ prompt: `Which place is part of ${p.name}'s story?`, answer: place, options: shuffle([place, ...sample(wrongP, 3)]), r: p.read });
  }
  // Top up with more deeds and clues for people with short family/place info
  const extra = [...evts.slice(firstDeeds).map(deedQ), ...clues.slice(firstClues).map(clueQ)];
  while (qs.length < n && extra.length) qs.push(extra.shift());
  return shuffle(qs).slice(0, n);
}
