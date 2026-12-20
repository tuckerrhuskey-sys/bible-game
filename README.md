# Bible Study Game

A phone-friendly study game for **after** you read the Bible. It doesn't contain the Bible: it recaps, quizzes, and points you back to the references so you read Scripture itself.

**Play:** https://tuckerrhuskey-sys.github.io/bible-game/

On iPhone: open the link in Safari → Share → **Add to Home Screen**. It then opens like an app, works offline, and saves progress on the phone.

## What's in it

Home → **Books of the Bible** → Old / New Testament (Combo coming later) → book → chapter.

- All 66 books with basic info.
- Full chapter games for **Genesis, Ruth, and Mark** (more books get added as data).
- Each chapter: Summary & Key Info, Quiz, Typing Game, Flashcards, Key People, Put It in Order, Key Verse, True/False Speed Run.
- Each book: Book Summary, Book Quiz, Chapter Match, plus whole-book versions of the chapter games.
- Checkmarks per game; chapters turn green when every game is done; books fill in as chapters complete.

## How it's built

Plain HTML/CSS/JavaScript, no build step. Hosted on GitHub Pages.

- `js/app.js` — screens and navigation. New game **modes** go in the `MODES` list on the home hub.
- `js/games/` — one file per game type, registered in `js/games/index.js`.
- `data/` — all content. See [data/README.md](data/README.md) for how to add a book.
- `sw.js` — offline cache. Bump `VERSION` when files change.

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

The only Scripture text included is one key verse per chapter from the World English Bible (public domain).
