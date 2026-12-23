// Every Hebrew & Greek set, word, family, and name, with ids worked out. No DOM in here
// (scripts/check_words.mjs imports it too).
import hebNames from './heb-names.js';
import hebCharacter from './heb-character.js';
import hebWorship from './heb-worship.js';
import hebSalvation from './heb-salvation.js';
import hebPeople from './heb-people.js';
import hebWisdom from './heb-wisdom.js';
import hebPromise from './heb-promise.js';
import grkChrist from './grk-christ.js';
import grkGospel from './grk-gospel.js';
import grkLove from './grk-love.js';
import grkFaith from './grk-faith.js';
import grkChurch from './grk-church.js';
import grkHeart from './grk-heart.js';
import grkKingdom from './grk-kingdom.js';
import RAW_FAMILIES, { PAIRS as RAW_PAIRS } from './families.js';
import { NAME_GROUPS as RAW_GROUPS } from './names.js';

const RAW = {
  'h-names': hebNames, 'h-character': hebCharacter, 'h-worship': hebWorship, 'h-salvation': hebSalvation,
  'h-people': hebPeople, 'h-wisdom': hebWisdom, 'h-promise': hebPromise,
  'g-christ': grkChrist, 'g-gospel': grkGospel, 'g-love': grkLove, 'g-faith': grkFaith,
  'g-church': grkChurch, 'g-heart': grkHeart, 'g-kingdom': grkKingdom,
};

export const LANGS = {
  heb: { name: 'Hebrew', testament: 'Old Testament', icon: 'א' },
  grk: { name: 'Greek', testament: 'New Testament', icon: 'Ω' },
};

// 'YHWH (Yahweh)' -> 'yhwh', 'ga\'al' -> 'gaal', 'Immanu El (Immanuel)' -> 'immanu-el'
export const slug = (s) => s.split(' (')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9 -]+/g, '').trim().replace(/[ ]+/g, '-');

export const SETS = Object.entries(RAW).map(([id, s], index) => ({
  id, index, name: s.name, icon: s.icon, lang: s.lang, intro: s.intro,
  words: s.words.map((w, i) => ({ ...w, id: `${s.lang === 'heb' ? 'h' : 'g'}-${slug(w.tr)}`, set: id, lang: s.lang, i })),
}));
export const WORDS = SETS.flatMap((s) => s.words);
const byId = new Map(WORDS.map((w) => [w.id, w]));
export const wordById = (id) => byId.get(id) || null;
export const setById = (id) => SETS.find((s) => s.id === id) || null;

export const FAMILIES = RAW_FAMILIES.map((f, i) => ({ ...f, id: `${f.lang}-${slug(f.en)}`, i }));
export const familyById = (id) => FAMILIES.find((f) => f.id === id) || null;
export const PAIRS = RAW_PAIRS;
const pairOf = new Map(RAW_PAIRS.flatMap(([a, b]) => [[a, b], [b, a]]));
export const partnerOf = (id) => byId.get(pairOf.get(id)) || null;

export const NAME_GROUPS = RAW_GROUPS.map((g) => ({
  ...g, names: g.names.map((n, i) => ({ ...n, id: `n-${slug(n.name)}`, group: g.id, i })),
}));
export const NAMES = NAME_GROUPS.flatMap((g) => g.names);
const nameMap = new Map(NAMES.map((n) => [n.id, n]));
export const nameById = (id) => nameMap.get(id) || null;
export const groupById = (id) => NAME_GROUPS.find((g) => g.id === id) || null;
