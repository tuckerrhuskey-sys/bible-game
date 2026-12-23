// Every covenant, in Bible order, with ids worked out. No DOM in here
// (scripts/check_covenants.mjs imports it too).
import creation from './creation.js';
import noah from './noah.js';
import abraham from './abraham.js';
import moses from './moses.js';
import phinehas from './phinehas.js';
import david from './david.js';
import fresh from './new.js';
import LINKS from './links.js';

const RAW = { creation, noah, abraham, moses, phinehas, david, new: fresh };

// Ids come from the text, so they stay the same when items are added or moved.
const slug = (s) => s.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

export const COVENANTS = Object.entries(RAW).map(([id, c], index) => ({
  ...c, id, index,
  clues: c.clues.map((x) => ({ ...x, id: `${id}~c~${slug(x.t)}`, cov: id })),
  quiz: c.quiz.map((x) => ({ ...x, id: `${id}~q~${slug(x.q)}`, cov: id })),
  fulfill: c.fulfill.map((x) => ({ ...x, id: `${id}~f~${slug(x.ot)}~${slug(x.nt)}`, cov: id })),
}));
export { LINKS };
export const covenantById = (id) => COVENANTS.find((c) => c.id === id) || null;
// Every item that can come back in Daily Review.
export const ITEMS = COVENANTS.flatMap((c) => [...c.clues, ...c.quiz, ...c.fulfill]);
const byId = new Map(ITEMS.map((x) => [x.id, x]));
export const itemById = (id) => byId.get(id) || null;
