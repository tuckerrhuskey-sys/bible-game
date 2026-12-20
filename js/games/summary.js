import { h, add } from '../util.js';
import { refEl } from './common.js';

export const summary = {
  id: 'summary',
  name: 'Summary & Key Info',
  icon: '📜',
  desc: 'Recap of the chapter after you read it',
  scopes: ['chapter'],
  available: (p) => !!p.summary,
  run(root, pack, finish) {
    add(root, 
      h('div', { class: 'note' }, h('strong', {}, `Read ${pack.label} in your Bible first.`), ' This is a recap to help it stick, not a replacement.'),
      h('div', { class: 'card' },
        h('h3', {}, pack.title),
        h('p', {}, pack.summary)),
      pack.keyInfo.length ? h('div', { class: 'card' }, h('h3', {}, 'Key info'), h('ul', { class: 'tight' }, pack.keyInfo.map((k) => h('li', {}, k)))) : null,
      pack.people.length ? h('div', { class: 'card' }, h('h3', {}, 'Key people'),
        h('ul', { class: 'tight' }, pack.people.map((p) => h('li', {}, h('b', {}, p.name), ` – ${p.did} `, refEl(pack, p.r))))) : null,
      pack.events.length ? h('div', { class: 'card' }, h('h3', {}, 'What happens'),
        h('ol', { class: 'tight' }, pack.events.map((e) => h('li', {}, `${e.t} `, refEl(pack, e.r))))) : null,
      pack.keyVerse ? h('div', { class: 'card' }, h('h3', {}, 'Key verse'), refEl(pack, pack.keyVerse.ref)) : null,
      h('button', { class: 'btn', onclick: () => finish({ passed: true }) }, '✓ I\'ve read this chapter and the recap'),
    );
  },
};

export const bookSummary = {
  id: 'booksummary',
  name: 'Book Summary',
  icon: '📖',
  desc: 'Author, purpose, themes, and outline',
  scopes: ['book'],
  available: (p) => !!p.overview,
  run(root, pack, finish) {
    const o = pack.overview, b = pack.book;
    add(root, 
      h('div', { class: 'card' },
        h('h3', {}, b.name),
        h('p', {}, b.summary),
        h('div', { class: 'kv' },
          h('b', {}, 'Author'), h('span', {}, o.author),
          h('b', {}, 'Written'), h('span', {}, o.date),
          o.setting ? [h('b', {}, 'Setting'), h('span', {}, o.setting)] : null,
          h('b', {}, 'Chapters'), h('span', {}, b.chapters),
          h('b', {}, 'Section'), h('span', {}, `${b.testament === 'OT' ? 'Old' : 'New'} Testament · ${b.section}`))),
      h('div', { class: 'card' }, h('h3', {}, 'Why it was written'), h('p', {}, o.purpose)),
      h('div', { class: 'card' }, h('h3', {}, 'Big themes'), h('ul', { class: 'tight' }, o.themes.map((t) => h('li', {}, t)))),
      h('div', { class: 'card' }, h('h3', {}, 'Key people'), h('p', {}, o.keyPeople.join(', '))),
      h('div', { class: 'card' }, h('h3', {}, 'Outline'),
        h('ul', { class: 'tight' }, o.outline.map(([r, t]) => h('li', {}, h('b', {}, `Ch. ${r}: `), t)))),
      o.fits ? h('div', { class: 'card' }, h('h3', {}, 'Where it fits'), h('p', {}, o.fits)) : null,
      o.keyVerse ? h('div', { class: 'card' }, h('h3', {}, 'Key verse'), refEl(pack, o.keyVerse)) : null,
      h('button', { class: 'btn', onclick: () => finish({ passed: true }) }, '✓ Got it'),
    );
  },
};
