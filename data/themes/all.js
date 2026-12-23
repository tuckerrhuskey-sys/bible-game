// Every theme, Names of God entry, and echo, with ids worked out. No DOM in here
// (scripts/check_themes.mjs and scripts/build_theme_verses.mjs import it too).
import character from './character.js';
import redemption from './redemption.js';
import kingdom from './kingdom.js';
import grace from './grace.js';
import faith from './faith.js';
import holiness from './holiness.js';
import presence from './presence.js';
import lamb from './lamb.js';
import exile from './exile.js';
import image from './image.js';
import names from './names.js';

const RAW = { character, redemption, kingdom, grace, faith, holiness, presence, lamb, exile, image };

// Ids come from the references, so they stay the same when items are added or moved.
const slug = (s) => s.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const THEMES = Object.entries(RAW).map(([id, t], index) => ({
  id, index, name: t.name, icon: t.icon, idea: t.idea, intro: t.intro, reflect: t.reflect || [], see: t.see || [],
  stops: t.stops.map((s, i) => ({ ...s, kind: 'stop', id: `${id}:${slug(s.r)}`, theme: id, i })),
  echoes: t.echoes.map((e, i) => ({ ...e, kind: 'echo', id: `e:${slug(e.ot)}~${slug(e.nt)}`, theme: id, i })),
}));
export const STOPS = THEMES.flatMap((t) => t.stops);
export const ECHOES = THEMES.flatMap((t) => t.echoes);
export const NAMES = names.map((n, i) => ({ ...n, kind: 'name', id: `n:${slug(n.name)}`, i }));

const byId = new Map([...STOPS, ...ECHOES, ...NAMES].map((x) => [x.id, x]));
export const itemById = (id) => byId.get(id) || null;
export const themeById = (id) => THEMES.find((t) => t.id === id) || null;
