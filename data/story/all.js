// The whole Bible story in order: 9 eras (the same as Bible Characters), each with its events.
import { ERAS as PEOPLE_ERAS } from '../people/all.js';
import beginnings from './beginnings.js';
import patriarchs from './patriarchs.js';
import exodus from './exodus.js';
import judges from './judges.js';
import united from './united.js';
import divided from './divided.js';
import exile from './exile.js';
import jesus from './jesus.js';
import church from './church.js';

const FILES = { beginnings, patriarchs, exodus, judges, united, divided, exile, jesus, church };

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

let n = 0;
export const ERAS = PEOPLE_ERAS.map((pe, i) => {
  const f = FILES[pe.id];
  const used = new Set();
  const events = f.events.map((e, j) => {
    let id = `${pe.id}:${slug(e.t)}`;
    while (used.has(id)) id += '-2';
    used.add(id);
    return { ...e, id, era: pe.id, eraIndex: i, i: j, n: n++ };
  });
  return { id: pe.id, name: pe.name, icon: pe.icon, span: pe.span, index: i, intro: f.intro, read: f.read, events };
});
export const EVENTS = ERAS.flatMap((e) => e.events);
const byId = new Map(EVENTS.map((e) => [e.id, e]));
export const eventById = (id) => byId.get(id) || null;
export const eraById = (id) => ERAS.find((e) => e.id === id) || null;
