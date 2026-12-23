// Every History & Culture era, with ids worked out, plus the cross-era topics (feasts, measures,
// the Tabernacle). No DOM in here (scripts/check_history.mjs imports it too).
import patriarchs from './patriarchs.js';
import egypt from './egypt.js';
import worship from './worship.js';
import canaan from './canaan.js';
import kingdom from './kingdom.js';
import assyria from './assyria.js';
import babylon from './babylon.js';
import persia from './persia.js';
import between from './between.js';
import rome from './rome.js';
import church from './church.js';
import { FEASTS, HOLY_TIMES } from './feasts.js';
import { MEASURES, KIND_NAMES } from './measures.js';
import { PIECES, PLAN } from './tabernacle.js';
import { GROUPS, groupName } from './groups.js';

const RAW = { patriarchs, egypt, worship, canaan, kingdom, assyria, babylon, persia, between, rome, church };

// Ids come from the text, so they stay the same when items are added or moved.
export const slug = (s) => String(s).toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export const ERAS = Object.entries(RAW).map(([id, e], index) => ({
  id, index, name: e.name, icon: e.icon, span: e.span, see: e.see || '', intro: e.intro,
  topics: e.topics || [],
  cards: e.cards.map((c) => ({ ...c, id: `c:${id}:${slug(c.t)}`, era: id, qs: c.qs.map((q) => ({ ...q, id: `q:${id}:${slug(q.q)}`, era: id, card: c.t, r: c.r, ck: c.k })) })),
  timeline: (e.timeline || []).map((t) => ({ ...t, id: `t:${slug(t.t)}`, era: id })),
  groups: (e.groups || []).map((g) => ({ ...g, id: `g:${slug(g.s)}`, era: id })),
  shock: (e.shock || []).map((x) => ({ ...x, id: `x:${slug(x.p)}`, era: id })),
  finds: (e.finds || []).map((a) => ({ ...a, id: `a:${slug(a.name)}`, era: id })),
}));
export const eraById = (id) => ERAS.find((e) => e.id === id) || null;

export const FEAST_LIST = [...FEASTS, ...HOLY_TIMES].map((f, i) => ({ ...f, id: `f:${slug(f.name)}`, cal: i < FEASTS.length ? i : null }));
export const CALENDAR = FEAST_LIST.filter((f) => f.cal != null);
export const MEASURE_LIST = MEASURES.map((m) => ({ ...m, id: `m:${slug(m.unit)}` }));
export const PIECE_LIST = PIECES.map((p, i) => ({ ...p, id: `p:${p.id}`, slot: p.id, i }));
export { PLAN, GROUPS, groupName, KIND_NAMES };

export const CARDS = ERAS.flatMap((e) => e.cards);
export const QUESTIONS = CARDS.flatMap((c) => c.qs);
export const TIMELINE = ERAS.flatMap((e) => e.timeline);
export const STATEMENTS = ERAS.flatMap((e) => e.groups);
export const SHOCKS = ERAS.flatMap((e) => e.shock);
export const FINDS = ERAS.flatMap((e) => e.finds);

// Everything that can be missed and come back in Daily Review, by id.
const ATOMS = new Map();
for (const q of QUESTIONS) ATOMS.set(q.id, { kind: 'q', item: q });
for (const t of TIMELINE) ATOMS.set(t.id, { kind: 't', item: t });
for (const g of STATEMENTS) ATOMS.set(g.id, { kind: 'g', item: g });
for (const x of SHOCKS) ATOMS.set(x.id, { kind: 'x', item: x });
for (const a of FINDS) ATOMS.set(a.id, { kind: 'a', item: a });
for (const f of FEAST_LIST) ATOMS.set(f.id, { kind: 'f', item: f });
for (const m of MEASURE_LIST) ATOMS.set(m.id, { kind: 'm', item: m });
for (const p of PIECE_LIST) ATOMS.set(p.id, { kind: 'p', item: p });
export const atomById = (id) => ATOMS.get(id) || null;
export const ATOM_COUNT = ATOMS.size;
