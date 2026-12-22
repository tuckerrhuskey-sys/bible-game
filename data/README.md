# Content data

Everything the games show comes from these files. No game code needs to change to add content.

## Files

- `books.js` — all 66 books (name, testament, section, chapter count, author, date, one-line summary). Add a book id to `DEEP_CONTENT` once it has a content file.
- `books/<id>.js` — deep content for one book. Big books can split chapters into `books/<id>/*.js` and merge them (see `genesis.js`).
- `verses.js` — **generated**. Only the one key verse per chapter, World English Bible (public domain). Rebuild with `python3 scripts/build_verses.py <folder of WEB json>` after adding or changing a `keyVerse`.

## Book file shape

```js
export default {
  id: 'ruth',
  overview: { author, date, setting, purpose, themes: [], keyPeople: [], outline: [['1', 'label']], fits, keyVerse: '1:16' },
  bookQuiz: [ /* optional extra whole-book quiz questions, same shape as quiz */ ],
  chapters: {
    1: {
      title: 'Short chapter title',
      summary: 'Recap paragraph (our words, not Bible text).',
      keyInfo: ['bullet', 'bullet'],
      keyVerse: '1:16',                       // reference only; text comes from verses.js
      events: [['What happened', '1:1'], ...],  // in story order (Put It in Order, Chapter Match)
      people: [['Name', 'What they did', '1:3'], ...],
      quiz: [{ q: 'Question?', a: 'Right answer', w: ['wrong', 'wrong', 'wrong'], r: '1:4', alt: ['other accepted typed answers'], noType: true /* skip in Typing Game */ }],
      tf: [['Statement', true, '1:4'], ...],
    },
  },
};
```

Every game reads these same fields, for a single chapter or the whole book:

| Game | Uses |
| --- | --- |
| Summary & Key Info | summary, keyInfo, people, events, keyVerse |
| Quiz / Book Quiz | quiz |
| Typing Game | quiz items with short answers (not `noType`), plus `alt` spellings |
| Flashcards | quiz + people |
| Key People | people |
| Put It in Order | events |
| Key Verse | keyVerse (+ verses.js) |
| True/False Speed Run | tf, plus statements generated from quiz and people |
| Chapter Match | events across chapters |

## Geography / Map (`map/`)

- `map/land.js`, `map/world.js` — every place, written with `L()` from `map/helpers.js` (see the comments there). Each place lists what happened there with a reference; its eras come from those references.
- `map/journeys.js` — journeys for Trace the Journey, written with `J()`. Each stop is a place id.
- `map/shapes.js` — **generated** coastlines, lakes, rivers, and modern borders from Natural Earth (public domain). Rebuild with `node scripts/build_map.mjs <folder of Natural Earth 10m geojson>`.
- Run `node scripts/check_map.mjs` after any edit.
