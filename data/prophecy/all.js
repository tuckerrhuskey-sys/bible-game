// Every collection and promise chain, with ids worked out. No DOM in here
// (scripts/check_prophecy.mjs imports it too).
import birth from './birth.js';
import ministry from './ministry.js';
import passion from './passion.js';
import risen from './risen.js';
import promises from './promises.js';
import kingdoms from './kingdoms.js';
import nations from './nations.js';
import types from './types.js';
import CHAINS from './chains.js';

const RAW = { birth, ministry, passion, risen, promises, kingdoms, nations, types };

// Ids come from the two references, so they stay the same when items are added or moved.
const slug = (s) => s.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const COLLECTIONS = Object.entries(RAW).map(([id, c], index) => ({
  id, index, name: c.name, icon: c.icon, intro: c.intro, types: !!c.types,
  items: c.items.map((p, i) => ({ ...p, id: `${slug(p.ot)}~${slug(p.nt)}`, c: id, i })),
  chains: CHAINS.filter((ch) => ch.c === id),
}));
export const PROPHECIES = COLLECTIONS.flatMap((c) => c.items);
export { CHAINS };
const byId = new Map(PROPHECIES.map((p) => [p.id, p]));
export const prophecyById = (id) => byId.get(id) || null;
export const collectionById = (id) => COLLECTIONS.find((c) => c.id === id) || null;
