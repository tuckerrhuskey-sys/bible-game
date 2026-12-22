// All character profiles, grouped by era, plus helpers for family links.
import beginnings from './beginnings.js';
import patriarchs from './patriarchs.js';
import exodus from './exodus.js';
import judges from './judges.js';
import united from './united.js';
import divided from './divided.js';
import exile from './exile.js';
import gospels from './gospels.js';
import church from './church.js';

export const ERAS = [
  { id: 'beginnings', name: 'Beginnings', icon: '🌍', span: 'Genesis 1–11', people: beginnings },
  { id: 'patriarchs', name: 'Patriarchs', icon: '⛺', span: 'Genesis 12–50, Job', people: patriarchs },
  { id: 'exodus', name: 'Exodus & Wilderness', icon: '🔥', span: 'Exodus – Deuteronomy', people: exodus },
  { id: 'judges', name: 'Conquest & Judges', icon: '⚔️', span: 'Joshua, Judges, Ruth, 1 Samuel 1–7', people: judges },
  { id: 'united', name: 'United Kingdom', icon: '👑', span: 'Samuel, Saul, David, Solomon', people: united },
  { id: 'divided', name: 'Divided Kingdom', icon: '💔', span: '1 Kings 12 – 2 Kings, the prophets', people: divided },
  { id: 'exile', name: 'Exile & Return', icon: '🏛️', span: 'Daniel, Ezekiel, Ezra, Nehemiah, Esther', people: exile },
  { id: 'jesus', name: 'Life of Jesus', icon: '✝️', span: 'Matthew, Mark, Luke, John', people: gospels },
  { id: 'church', name: 'Early Church', icon: '🕊️', span: 'Acts – Revelation', people: church },
];
export const eraById = (id) => ERAS.find((e) => e.id === id);

export const PROFILES = ERAS.flatMap((e) => e.people.map((p) => Object.assign(p, { era: e.id })));
const byId = new Map(PROFILES.map((p) => [p.id, p]));
export const profile = (id) => byId.get(id) || null;

// Which era a chapter belongs to (for people with no profile).
const ERA_OF_BOOK = {
  exodus: 'exodus', leviticus: 'exodus', numbers: 'exodus', deuteronomy: 'exodus',
  joshua: 'judges', judges: 'judges', ruth: 'judges',
  '2samuel': 'united', '1chronicles': 'united', psalms: 'united', proverbs: 'united', ecclesiastes: 'united', songofsolomon: 'united',
  '2kings': 'divided', isaiah: 'divided', jeremiah: 'divided', lamentations: 'divided', hosea: 'divided', joel: 'divided', amos: 'divided', obadiah: 'divided', jonah: 'divided', micah: 'divided', nahum: 'divided', habakkuk: 'divided', zephaniah: 'divided',
  ezekiel: 'exile', daniel: 'exile', ezra: 'exile', nehemiah: 'exile', esther: 'exile', haggai: 'exile', zechariah: 'exile', malachi: 'exile',
  job: 'patriarchs', matthew: 'jesus', mark: 'jesus', luke: 'jesus', john: 'jesus',
};
export function eraOf(book, ch) {
  if (book === 'genesis') return ch <= 11 ? 'beginnings' : 'patriarchs';
  if (book === '1samuel') return ch <= 7 ? 'judges' : 'united';
  if (book === '1kings') return ch <= 11 ? 'united' : 'divided';
  if (book === '2chronicles') return ch <= 9 ? 'united' : 'divided';
  return ERA_OF_BOOK[book] || 'church';
}

// ---------- family ----------
// A family value is a profile id, or a plain name for someone without a profile.
const isId = (v) => byId.has(v);
export const nameOf = (v) => (isId(v) ? byId.get(v).name : v);

export function familyOf(p) {
  const parents = [p.father, p.mother].filter(Boolean);
  const children = new Set(p.kids);
  for (const q of PROFILES) if (q.father === p.id || q.mother === p.id) children.add(q.id);
  const spouses = new Set(p.spouse);
  for (const q of PROFILES) if (q.spouse.includes(p.id)) spouses.add(q.id);
  const siblings = new Set();
  for (const q of PROFILES) {
    if (q.id === p.id) continue;
    if ((p.father && q.father === p.father) || (p.mother && q.mother === p.mother)) siblings.add(q.id);
  }
  return { father: p.father || null, mother: p.mother || null, parents, spouses: [...spouses], children: [...children], siblings: [...siblings] };
}
