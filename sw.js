// Offline support. Bump VERSION whenever files change so phones pick up the update.
const VERSION = 'v76';
const CACHE = `bible-game-${VERSION}`;
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/app.js', 'js/util.js', 'js/store.js', 'js/content.js', 'js/balance.js',
  'js/games/index.js', 'js/games/common.js', 'js/games/summary.js', 'js/games/quiz.js', 'js/games/typing.js',
  'js/games/flashcards.js', 'js/games/people.js', 'js/games/order.js', 'js/games/keyverse.js',
  'js/games/truefalse.js', 'js/games/chaptermatch.js',
  'js/combo/data.js', 'js/combo/store.js', 'js/combo/games.js', 'js/combo/screens.js', 'data/combo/clues.js', 'data/combo/links.js',
  'js/people/data.js', 'js/people/store.js', 'js/people/games.js', 'js/people/screens.js',
  'data/people/helpers.js', 'data/people/all.js', 'data/people/index.js', 'data/people/trees.js', 'data/people/beginnings.js', 'data/people/patriarchs.js', 'data/people/exodus.js', 'data/people/judges.js', 'data/people/united.js', 'data/people/divided.js', 'data/people/exile.js', 'data/people/gospels.js', 'data/people/church.js',
  'js/story/data.js', 'js/story/store.js', 'js/story/games.js', 'js/story/screens.js',
  'data/story/helpers.js', 'data/story/all.js', 'data/story/books.js', 'data/story/beginnings.js', 'data/story/patriarchs.js', 'data/story/exodus.js', 'data/story/judges.js', 'data/story/united.js', 'data/story/divided.js', 'data/story/exile.js', 'data/story/jesus.js', 'data/story/church.js',
  'js/map/proj.js', 'js/map/modern.js', 'js/map/view.js', 'js/map/data.js', 'js/map/store.js', 'js/map/games.js', 'js/map/screens.js',
  'data/map/shapes.js', 'data/map/helpers.js', 'data/map/all.js', 'data/map/land.js', 'data/map/world.js', 'data/map/journeys.js',
  'js/prophecy/data.js', 'js/prophecy/store.js', 'js/prophecy/games.js', 'js/prophecy/screens.js',
  'data/prophecy/helpers.js', 'data/prophecy/all.js', 'data/prophecy/chains.js', 'data/prophecy/birth.js', 'data/prophecy/ministry.js', 'data/prophecy/passion.js', 'data/prophecy/risen.js', 'data/prophecy/promises.js', 'data/prophecy/kingdoms.js', 'data/prophecy/nations.js', 'data/prophecy/types.js',
  'js/history/data.js', 'js/history/store.js', 'js/history/games.js', 'js/history/screens.js', 'data/history/helpers.js', 'data/history/all.js', 'data/history/groups.js', 'data/history/feasts.js', 'data/history/measures.js', 'data/history/tabernacle.js', 'data/history/patriarchs.js', 'data/history/egypt.js', 'data/history/worship.js', 'data/history/canaan.js', 'data/history/kingdom.js', 'data/history/assyria.js', 'data/history/babylon.js', 'data/history/persia.js', 'data/history/between.js', 'data/history/rome.js', 'data/history/church.js',
  'js/covenants/data.js', 'js/covenants/store.js', 'js/covenants/games.js', 'js/covenants/screens.js',
  'data/covenants/helpers.js', 'data/covenants/all.js', 'data/covenants/links.js', 'data/covenants/creation.js', 'data/covenants/noah.js', 'data/covenants/abraham.js', 'data/covenants/moses.js', 'data/covenants/phinehas.js', 'data/covenants/david.js', 'data/covenants/new.js',
  'js/themes/data.js', 'js/themes/store.js', 'js/themes/games.js', 'js/themes/screens.js',
  'data/themes/helpers.js', 'data/themes/all.js', 'data/themes/verses.js', 'data/themes/names.js', 'data/themes/character.js', 'data/themes/redemption.js', 'data/themes/kingdom.js', 'data/themes/grace.js', 'data/themes/faith.js', 'data/themes/holiness.js', 'data/themes/presence.js', 'data/themes/lamb.js', 'data/themes/exile.js', 'data/themes/image.js',
  'js/genre/data.js', 'js/genre/store.js', 'js/genre/games.js', 'js/genre/screens.js',
  'data/genre/helpers.js', 'data/genre/all.js', 'data/genre/genres.js', 'data/genre/passages.js', 'data/genre/readright.js', 'data/genre/lines.js', 'data/genre/parables.js', 'data/genre/letters.js', 'data/genre/bookmap.js',
  'js/words/data.js', 'js/words/store.js', 'js/words/games.js', 'js/words/screens.js', 'data/words/helpers.js', 'data/words/all.js', 'data/words/families.js', 'data/words/names.js', 'data/words/heb-names.js', 'data/words/heb-character.js', 'data/words/heb-worship.js', 'data/words/heb-salvation.js', 'data/words/heb-people.js', 'data/words/heb-wisdom.js', 'data/words/heb-promise.js', 'data/words/grk-christ.js', 'data/words/grk-gospel.js', 'data/words/grk-love.js', 'data/words/grk-faith.js', 'data/words/grk-church.js', 'data/words/grk-heart.js', 'data/words/grk-kingdom.js',
  'js/memory/data.js', 'js/memory/store.js', 'js/memory/games.js', 'js/memory/screens.js', 'data/memoryverses.js',
  'data/books.js', 'data/verses.js', 'data/helpers.js', 'data/books/genesis/deep1.js', 'data/books/genesis/deep2.js', 'data/books/genesis/deep3.js', 'data/books/genesis/deep4.js', 'data/books/genesis.js', 'data/books/genesis/part1.js', 'data/books/genesis/part2.js', 'data/books/exodus.js', 'data/books/exodus/part1.js', 'data/books/exodus/part2.js', 'data/books/exodus/part3.js', 'data/books/exodus/part4.js', 'data/books/leviticus.js', 'data/books/leviticus/part1.js', 'data/books/leviticus/part2.js', 'data/books/leviticus/part3.js', 'data/books/numbers.js', 'data/books/numbers/part1.js', 'data/books/numbers/part2.js', 'data/books/numbers/part3.js', 'data/books/numbers/part4.js', 'data/books/deuteronomy.js', 'data/books/deuteronomy/part1.js', 'data/books/deuteronomy/part2.js', 'data/books/deuteronomy/part3.js', 'data/books/deuteronomy/part4.js', 'data/books/joshua.js', 'data/books/joshua/part1.js', 'data/books/joshua/part2.js', 'data/books/joshua/part3.js', 'data/books/judges.js', 'data/books/judges/part1.js', 'data/books/judges/part2.js', 'data/books/judges/part3.js', 'data/books/ruth.js', 'data/books/1samuel.js', 'data/books/1samuel/part1.js', 'data/books/1samuel/part2.js', 'data/books/1samuel/part3.js', 'data/books/1samuel/part4.js', 'data/books/2samuel.js', 'data/books/2samuel/part1.js', 'data/books/2samuel/part2.js', 'data/books/2samuel/part3.js', 'data/books/2samuel/part4.js', 'data/books/1kings.js', 'data/books/1kings/part1.js', 'data/books/1kings/part2.js', 'data/books/1kings/part3.js', 'data/books/2kings.js', 'data/books/2kings/part1.js', 'data/books/2kings/part2.js', 'data/books/2kings/part3.js', 'data/books/1chronicles.js', 'data/books/1chronicles/part1.js', 'data/books/1chronicles/part2.js', 'data/books/1chronicles/part3.js', 'data/books/2chronicles.js', 'data/books/2chronicles/part1.js', 'data/books/2chronicles/part2.js', 'data/books/2chronicles/part3.js', 'data/books/ezra.js', 'data/books/ezra/part1.js', 'data/books/ezra/part2.js', 'data/books/nehemiah.js', 'data/books/nehemiah/part1.js', 'data/books/nehemiah/part2.js', 'data/books/esther.js', 'data/books/esther/part1.js', 'data/books/esther/part2.js', 'data/books/job.js', 'data/books/job/part1.js', 'data/books/job/part2.js', 'data/books/job/part3.js', 'data/books/job/part4.js', 'data/books/job/part5.js', 'data/books/psalms.js', 'data/books/psalms/part1.js', 'data/books/psalms/part2.js', 'data/books/psalms/part3.js', 'data/books/psalms/part4.js', 'data/books/psalms/part5.js', 'data/books/psalms/part6.js', 'data/books/psalms/part7.js', 'data/books/psalms/part8.js', 'data/books/psalms/part9.js', 'data/books/psalms/part10.js', 'data/books/psalms/part11.js', 'data/books/psalms/part12.js', 'data/books/psalms/part13.js', 'data/books/psalms/part14.js', 'data/books/psalms/part15.js', 'data/books/proverbs.js', 'data/books/proverbs/part1.js', 'data/books/proverbs/part2.js', 'data/books/proverbs/part3.js', 'data/books/proverbs/part4.js', 'data/books/proverbs/part5.js', 'data/books/ecclesiastes.js', 'data/books/ecclesiastes/part1.js', 'data/books/ecclesiastes/part2.js', 'data/books/songofsolomon.js', 'data/books/songofsolomon/part1.js', 'data/books/isaiah.js', 'data/books/isaiah/part1.js', 'data/books/isaiah/part2.js', 'data/books/isaiah/part3.js', 'data/books/isaiah/part4.js', 'data/books/isaiah/part5.js', 'data/books/isaiah/part6.js', 'data/books/isaiah/part7.js', 'data/books/jeremiah.js', 'data/books/jeremiah/part1.js', 'data/books/jeremiah/part2.js', 'data/books/jeremiah/part3.js', 'data/books/jeremiah/part4.js', 'data/books/jeremiah/part5.js', 'data/books/jeremiah/part6.js', 'data/books/jeremiah/part7.js', 'data/books/lamentations.js', 'data/books/lamentations/part1.js', 'data/books/ezekiel.js', 'data/books/ezekiel/part1.js', 'data/books/ezekiel/part2.js', 'data/books/ezekiel/part3.js', 'data/books/ezekiel/part4.js', 'data/books/ezekiel/part5.js', 'data/books/ezekiel/part6.js', 'data/books/daniel.js', 'data/books/daniel/part1.js', 'data/books/daniel/part2.js', 'data/books/hosea.js', 'data/books/hosea/part1.js', 'data/books/hosea/part2.js', 'data/books/joel.js', 'data/books/joel/part1.js', 'data/books/amos.js', 'data/books/amos/part1.js', 'data/books/obadiah.js', 'data/books/obadiah/part1.js', 'data/books/jonah.js', 'data/books/jonah/part1.js', 'data/books/micah.js', 'data/books/micah/part1.js', 'data/books/nahum.js', 'data/books/nahum/part1.js', 'data/books/habakkuk.js', 'data/books/habakkuk/part1.js', 'data/books/zephaniah.js', 'data/books/zephaniah/part1.js', 'data/books/haggai.js', 'data/books/haggai/part1.js', 'data/books/zechariah.js', 'data/books/zechariah/part1.js', 'data/books/zechariah/part2.js', 'data/books/malachi.js', 'data/books/malachi/part1.js', 'data/books/matthew.js', 'data/books/matthew/part1.js', 'data/books/matthew/part2.js', 'data/books/matthew/part3.js', 'data/books/matthew/part4.js', 'data/books/matthew/part5.js', 'data/books/matthew/part6.js', 'data/books/matthew/part7.js', 'data/books/mark.js', 'data/books/mark/part1.js', 'data/books/mark/part2.js', 'data/books/mark/part3.js', 'data/books/mark/part4.js', 'data/books/luke.js', 'data/books/luke/part1.js', 'data/books/luke/part2.js', 'data/books/luke/part3.js', 'data/books/luke/part4.js', 'data/books/luke/part5.js', 'data/books/luke/part6.js',
  'data/books/john.js',
  'data/books/john/part1.js',
  'data/books/john/part2.js',
  'data/books/john/part3.js',
  'data/books/john/part4.js',
  'data/books/john/part5.js',
  'data/books/john/part6.js',
  'data/books/john/part7.js',
  'data/books/acts.js',
  'data/books/acts/part1.js',
  'data/books/acts/part2.js',
  'data/books/acts/part3.js',
  'data/books/acts/part4.js',
  'data/books/acts/part5.js',
  'data/books/acts/part6.js',
  'data/books/acts/part7.js',
  'data/books/romans.js',
  'data/books/romans/part1.js',
  'data/books/romans/part2.js',
  'data/books/romans/part3.js',
  'data/books/romans/part4.js',
  'data/books/1corinthians.js',
  'data/books/1corinthians/part1.js',
  'data/books/1corinthians/part2.js',
  'data/books/1corinthians/part3.js',
  'data/books/1corinthians/part4.js',
  'data/books/2corinthians.js',
  'data/books/2corinthians/part1.js',
  'data/books/2corinthians/part2.js',
  'data/books/2corinthians/part3.js',
  'data/books/galatians.js',
  'data/books/galatians/part1.js',
  'data/books/galatians/part2.js',
  'data/books/ephesians.js',
  'data/books/ephesians/part1.js',
  'data/books/ephesians/part2.js',
  'data/books/philippians.js',
  'data/books/philippians/part1.js',
  'data/books/colossians.js',
  'data/books/colossians/part1.js',
  'data/books/1thessalonians.js',
  'data/books/1thessalonians/part1.js',
  'data/books/2thessalonians.js',
  'data/books/2thessalonians/part1.js',
  'data/books/1timothy.js',
  'data/books/1timothy/part1.js',
  'data/books/1timothy/part2.js',
  'data/books/2timothy.js',
  'data/books/2timothy/part1.js',
  'data/books/titus.js',
  'data/books/titus/part1.js',
  'data/books/philemon.js',
  'data/books/philemon/part1.js',
  'data/books/hebrews.js',
  'data/books/hebrews/part1.js',
  'data/books/hebrews/part2.js',
  'data/books/hebrews/part3.js',
  'data/books/james.js',
  'data/books/james/part1.js',
  'data/books/1peter.js',
  'data/books/1peter/part1.js',
  'data/books/2peter.js',
  'data/books/2peter/part1.js',
  'data/books/1john.js',
  'data/books/1john/part1.js',
  'data/books/2john.js',
  'data/books/2john/part1.js',
  'data/books/3john.js',
  'data/books/3john/part1.js',
  'data/books/jude.js',
  'data/books/jude/part1.js',
  'data/books/revelation.js',
  'data/books/revelation/part1.js',
  'data/books/revelation/part2.js',
  'data/books/revelation/part3.js',
  'data/books/revelation/part4.js',
  'data/books/revelation/part5.js',
  'data/books/revelation/part6.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first (so updates show up), falling back to cache when offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))),
  );
});
