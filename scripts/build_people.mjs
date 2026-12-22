// Builds data/people/index.js: every named person in the chapters' Key People,
// linked to the full character profiles in data/people/<era>.js where there is one.
// Run after changing Key People or profiles:  node scripts/build_people.mjs
import { writeFileSync } from 'fs';
import { BOOKS, DEEP_CONTENT } from '../data/books.js';
import { ERAS, eraOf, PROFILES } from '../data/people/all.js';

const ROOT = new URL('..', import.meta.url).pathname;
const testament = Object.fromEntries(BOOKS.map((b) => [b.id, b.testament]));

// ---------- 1. every Key People entry ----------
const entries = [];
for (const b of BOOKS) {
  if (!DEEP_CONTENT.includes(b.id)) continue;
  const m = (await import(`../data/books/${b.id}.js`)).default;
  for (const [n, c] of Object.entries(m.chapters)) for (const [name, did, r] of c.people || []) entries.push({ book: b.id, ch: +n, name: name.trim(), did, r });
}

// ---------- 2. profile matchers ----------
// match.books entries are book ids, optionally with a chapter range: 'acts:5-5'.
function scopeOk(spec, book, ch) {
  if (!spec) return true;
  return spec.some((s) => {
    const [id, range] = s.split(':');
    if (id !== book) return false;
    if (!range) return true;
    const [a, z] = range.split('-').map(Number);
    return ch >= a && ch <= (z || a);
  });
}
const byName = new Map();
for (const p of PROFILES) {
  const names = p.match?.names || [p.name, ...p.aka];
  for (const n of names) {
    if (!byName.has(n)) byName.set(n, []);
    byName.get(n).push(p);
  }
}
function majorFor(name, book, ch) {
  const hits = (byName.get(name) || []).filter((p) => scopeOk(p.match?.books, book, ch));
  if (hits.length <= 1) return hits;
  // Prefer profiles that list this name explicitly with a book scope.
  const scoped = hits.filter((p) => p.match?.books);
  return scoped.length ? scoped : hits;
}

// ---------- 3. which leftover names are named individuals ----------
const GROUP = /^(the|a|an|all|any|some|many|every|his|her|their|its|our|your|my|we|us|those|these|this|that|two|three|four|seven|ten|twelve|twenty|thirty|seventy|old|young|younger|older|future|false|true|evil|wicked|deceitful|holy|god's|men|women|man|woman|kings?|princes?|elders?|priests?|levites?|prophets?|servants?|brothers|sons|daughters|children|fathers|husbands|wives|widows|believers|teachers|leaders|strangers|foreigners|sinners|fools|people|officials|singers|gatekeepers|watchmen|swift|uncircumcised|unrighteous|bloodthirsty|idol|mediums|workers|worthless|apostles|deacons|overseers|preachers|peacemakers|babes|backsliding|treacherous|scattered|half|anyone|everyone|everything|one|him|he|she|whoever|certain|four|six|third|captive|couriers|armor|trumpeter|fishermen|would-be|daughter|lords|nineveh's|edom's|moab's|egypt's|israel's|david's|saul's|job's|jeremiah's|pharaoh's|jesus'|abraham's|aaron's|lot's|joseph's|ahab's|haman's|elisha's|paul's|cornelius's|stephanas's|chloe's|caesar's|herodias'|herodias's|heman's|hezekiah's|ephraim's|jabez's|jairus's|jephthah's|jeroboam's|lemuel's|micah's|manoah's|peter's|pilate's|potiphar's|publius's|sisera's|simon's|solomon's|ulam's|ezekiel's|hosea's|john's|pashhur's|balaam's|abraham|prophet's|shunammite's|widow's|lot's|tyre|sidon)\b/i;
const NOT_PEOPLE = new Set(`God;God Most High;God our Savior;God the Father;Yahweh;Christ;Our Redeemer;Your Creator;Your Maker;Our Father in heaven;Wisdom;Sin;Death and Hades;Wickedness;Fortune and Destiny;Behemoth;Leviathan;Belial;Cherubim;Abaddon (Apollyon);Bel;Bel and Merodach;Nebo;Dagon;Chemosh;Molech;Other lords;Babylon the great;Egypt;Assyria;Edom;Moab;Ammon;Midian;Elam;Kedar;Teman;Bozrah;Lachish;Sidon;Tyre;Zion;Jerusalem;Samaria;Sodom;Damascus;Capernaum;Nineveh;Ariel;Arabians;Amalek;Canaan;Cushan and Midian;Magog;Gog and Magog;Israel;Judah and Israel;Israel and Judah;Jacob / Jeshurun;Jeshurun;Gadites;Kohathites;Levites;Tekoites;Man;Mankind (male and female);Immanuel;Rahab (Egypt) and Babylon;Rahab who sits still;No-Amon (Thebes);Amon of No;Oholah;Oholibah;Lo-Ammi;Lo-Ruhamah;Jezreel;Gaza and Ashkelon;Ashdod and Egypt;Shalman;So;Angel of the LORD;Immanuel;Brothers;Children;Fathers;Believers;Leaders;Priests;Princes;Servants;Teachers;Wives;Husbands;Fools;Sinners;Strangers;Foreigners;Watchmen;Overseers;Ephraim and Judah;Zion / Jerusalem;Jerusalem (daughter of Zion);Daughter of Babylon;Daughters of Shiloh;Israel (the mother);Israel's mother;Israel's first father;Edom (Esau);Edom / Esau;Mount Seir (Edom);Moab and Seir;Moab and Ammon;Kedar and Sela;Chorazin and Bethsaida;Sheba, Dedan and Tarshish;Meshech and Tubal;Meshech, Tubal and Edom;Assyria and Elam;Elam and Media;Egypt and Assyria;Egypt and Edom;Egypt and Ethiopia;Egypt, Assyria and Chaldea;Egypt, Assyria and Israel;Egypt, Ethiopia and Seba;Ethiopia, Put and Lud;Persia, Cush and Put;Cush, Egypt, Put and Libya;Tyre and Sidon;Tyre, Sidon and Philistia;Sailors of Sidon and Arvad;Man of God;Man of God from Judah;Old prophet of Bethel;Young prophet;Israelite priest;Gentiles without the law;Jews and Greeks;Jews from every nation;Jews from Antioch and Iconium;Anyone in Christ;Paul and his companions;Paul and his coworkers;He whose right it is;Him who hates peace;One slow to anger;My beloved;My messenger;My son;My teachers;Man (the son of man);Man from Baal Shalishah;Man of Benjamin;Cush the Benjamite;Armor bearer;Captive Israelite girl;Four lepers;Prophet's widow;Widow of Zarephath;Widow's son;Shunammite woman;Shunammite's son;Queen of Sheba;King of Israel;King of Syria;Couriers;Trumpeter;Third captain;Thirty companions;Twenty-five men;Six men with weapons;Babes and infants;Death;Sheba;Caesar;Achaia;Bethel;Father;Judge;Overseer;Little children;Mount Seir;Tahpanhes;Envoys of Babylon;Yahweh's priests;Youths of Bethel;Israel at Horeb;Philistine commanders;Philistine priests and diviners;Seba;Jacob my servant;Israel (Ephraim);Israel (house of Jacob)`.split(';'));

const PAREN = /\s*\(([^)]+)\)\s*/;
function baseName(raw) {
  let name = raw, aka = [];
  const m = raw.match(PAREN);
  if (m) { name = raw.replace(PAREN, ' ').trim(); aka = m[1].split(/,|\//).map((s) => s.trim()).filter((s) => /^[A-Z]/.test(s)); }
  let note = '';
  const q = name.match(/^(.*?)\s+((?:son|daughter|wife|king|queen|father|mother|brother|sister) of .+|the [a-z].+|of [A-Z].+)$/);
  if (q) { name = q[1]; note = q[2]; }
  name = name.replace(/^(King|Queen|Pharaoh) (?=[A-Z])/, (s) => (s.startsWith('Pharaoh') ? 'Pharaoh ' : ''));
  return { name: name.trim(), aka, note };
}
// Tribe and nation names (Judah, Ephraim, Jacob...) outside a profile's own books mean the tribe or nation.
const TRIBES = new Set('Reuben Simeon Levi Judah Dan Naphtali Gad Asher Issachar Zebulun Joseph Benjamin Ephraim Manasseh Israel Jacob Edom Moab Ammon'.split(' '));
const isIndividual = (n) => n && /^[A-Z]/.test(n) && !GROUP.test(n) && !NOT_PEOPLE.has(n) && !TRIBES.has(n)
  && !/["“”]|'s\b|s'(\s|$)|\//.test(n) && !/(ites|ians|ees)$/.test(n) && n.split(' ').length <= 3;

// ---------- 4. assign every entry ----------
const majorApps = {};
const minors = new Map();
const unplaced = new Map();
const ambiguous = [];
const addMajor = (p, e) => { (majorApps[p.id] ||= []).push(e); };

for (const e of entries) {
  if (NOT_PEOPLE.has(e.name)) continue;
  let hits = majorFor(e.name, e.book, e.ch);
  if (hits.length > 1) ambiguous.push(`${e.book} ${e.ch} "${e.name}" -> ${hits.map((p) => p.id).join(', ')}`);
  if (hits.length) { hits.forEach((p) => addMajor(p, e)); continue; }
  // Lists like "Paul and Barnabas" or "Shem, Ham, and Japheth": place each part.
  const parts = e.name.split(/,\s*(?:and\s+)?|\s+and\s+/).map((s) => s.trim()).filter(Boolean);
  const list = parts.length > 1 ? parts : [e.name];
  for (const part of list) {
    hits = majorFor(part, e.book, e.ch);
    if (hits.length) { hits.forEach((p) => addMajor(p, e)); continue; }
    const b = baseName(part);
    if (!isIndividual(b.name) || (parts.length > 1 && !isIndividual(part.split(' ')[0]))) { unplaced.set(e.name, (unplaced.get(e.name) || 0) + 1); continue; }
    // A minor name that is also a profile's name, outside that profile's books, is a different person with the same name.
    const t = testament[e.book];
    const key = `${b.name}|${t}`;
    if (!minors.has(key)) minors.set(key, { name: b.name, aka: new Set(), notes: new Set(), t, apps: [] });
    const mm = minors.get(key);
    b.aka.forEach((a) => mm.aka.add(a));
    if (b.note) mm.notes.add(b.note);
    mm.apps.push(e);
  }
}

// ---------- 5. write ----------
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const takenIds = new Set(PROFILES.map((p) => p.id));
const app = (e) => [e.book, e.ch, e.did, e.r];
const guessG = (apps) => {
  const t = apps.map((a) => ` ${a.did} `).join(' ').toLowerCase();
  const f = (t.match(/\b(she|her|hers|herself|wife|mother|daughter|queen|widow|woman|sister|prophetess)\b/g) || []).length;
  const m = (t.match(/\b(he|him|his|himself|husband|father|son|king|man|brother|prophet)\b/g) || []).length;
  return f > m ? 'f' : 'm';
};
const minorList = [...minors.values()].map((m) => {
  let id = slug(m.name) + (m.t === 'NT' ? '-nt' : '');
  while (takenIds.has(id)) id += '-2';
  takenIds.add(id);
  const first = m.apps[0];
  return { id, name: m.name, aka: [...m.aka].filter((a) => a !== m.name), note: [...m.notes][0] || '', g: guessG(m.apps), era: eraOf(first.book, first.ch), apps: m.apps.map(app) };
}).sort((a, b) => a.name.localeCompare(b.name));

const major = Object.fromEntries(PROFILES.map((p) => [p.id, (majorApps[p.id] || []).map(app)]));
const out = `// GENERATED by scripts/build_people.mjs from each chapter's Key People. Do not edit by hand.
// APPEARS: profile id -> [[book, chapter, what they did, reference], ...]
// MINOR: everyone else named in Key People, with the same appearance lists.
export const APPEARS = ${JSON.stringify(major)};
export const MINOR = ${JSON.stringify(minorList)};
`;
writeFileSync(ROOT + 'data/people/index.js', out);

const noApps = PROFILES.filter((p) => !major[p.id].length).map((p) => p.id);
console.log(`entries ${entries.length} · profiles ${PROFILES.length} (${noApps.length} with no Key People: ${noApps.join(', ')})`);
console.log(`minor people ${minorList.length} · unplaced names ${unplaced.size} · ambiguous ${ambiguous.length}`);
if (process.argv.includes('-v')) {
  console.log('\nAMBIGUOUS\n' + ambiguous.join('\n'));
  console.log('\nMINOR\n' + minorList.map((m) => `${m.name}${m.note ? ` (${m.note})` : ''} [${m.era}] ${m.apps.length}`).join(' | '));
  console.log('\nUNPLACED\n' + [...unplaced.keys()].sort().join(' | '));
}
console.log(`wrote data/people/index.js (${Math.round(out.length / 1024)} KB)`);
