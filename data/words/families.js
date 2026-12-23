// Same Word, Different Original: one English word, several Hebrew or Greek words behind it.
// F(english, lang, note, [ [word id, what sets it apart], ... ])
// Word ids are 'h-' or 'g-' plus the transliteration (see all.js).
const F = (en, lang, note, items) => ({ en, lang, note, items: items.map(([id, d]) => ({ id, d })) });

export default [
  // ---------- Greek ----------
  F('love', 'grk', 'In John 21:15–17 Jesus asks Peter twice with agapaō and the third time with phileō, and Peter answers every time with phileō.', [
    ['g-agapao', 'Self-giving love that chooses the other\'s good'],
    ['g-phileo', 'Warm affection between friends'],
    ['g-philadelphia', 'Love among brothers and sisters in the faith'],
  ]),
  F('word', 'grk', 'Both can mean "word." Logos leans toward the message and its meaning; rhēma toward the words actually spoken.', [
    ['g-logos', 'A message or the reason behind it; John\'s name for Jesus'],
    ['g-rhema', 'A word actually spoken, a saying'],
  ]),
  F('life', 'grk', 'Jesus lays down His psychē (John 10:11) so that we can have zōē (John 10:10).', [
    ['g-zoe', 'True life, the life God gives'],
    ['g-psyche', 'Your own soul, life, or self'],
    ['g-bios', 'Everyday living and the means to live'],
  ]),
  F('time', 'grk', 'Acts 1:7 uses two of them side by side: "times (chronoi) or seasons (kairoi)."', [
    ['g-chronos', 'A length of clock time'],
    ['g-kairos', 'The right moment, a season of opportunity'],
    ['g-aion', 'An age or era'],
  ]),
  F('world', 'grk', 'Romans 12:2\'s "do not be conformed to this world" uses aiōn: this present age.', [
    ['g-kosmos', 'The world as creation, people, or a system against God'],
    ['g-aion', 'This present age'],
  ]),
  F('new', 'grk', 'Mark 2:22 uses both: neos wine goes into kainos wineskins.', [
    ['g-kainos', 'New in kind or quality, fresh'],
    ['g-neos', 'New in time, young, recent'],
  ]),
  F('servant', 'grk', 'Jesus said whoever wants to be great must be a diakonos, and whoever wants to be first must be a doulos (Mark 10:43–44).', [
    ['g-doulos', 'A slave who belongs to a master'],
    ['g-diakonos', 'One who serves others, like a waiter at tables'],
  ]),
  F('sin', 'grk', 'Ephesians 2:1 puts two of them together: "dead in the trespasses and sins."', [
    ['g-hamartia', 'Missing the mark'],
    ['g-paraptoma', 'A false step off the path'],
    ['g-anomia', 'Living as if there were no law'],
  ]),
  F('hell', 'grk', 'Older Bibles often use "hell" for both. Hadēs is the place of the dead; geenna is the fire of final judgment.', [
    ['g-hades', 'The realm of the dead, like Hebrew Sheol'],
    ['g-geenna', 'The fire of final judgment, named for a valley'],
  ]),
  // ---------- Hebrew ----------
  F('God', 'heb', 'English Bibles show the difference with capitals: God (Elohim), LORD (YHWH), Lord (Adonai).', [
    ['h-elohim', 'The mighty Creator; plural in form'],
    ['h-el', 'A short, ancient word for God found inside many names'],
    ['h-yhwh', 'His personal covenant name, printed LORD'],
    ['h-adonai', 'Lord or master'],
  ]),
  F('love', 'heb', 'Lamentations 3:22 puts two side by side: His hesed never ceases, His rachamim never end.', [
    ['h-hesed', 'Loyal love that keeps covenant promises'],
    ['h-ahavah', 'Love in general, God\'s or ours'],
    ['h-rachamim', 'Tender, motherly compassion'],
  ]),
  F('praise', 'heb', 'Psalms is called Tehillim in Hebrew, "praises," from halal.', [
    ['h-halal', 'To praise or boast in (as in hallelujah)'],
    ['h-yadah', 'To give thanks and openly confess what God did'],
    ['h-barak', 'To bless; also to kneel'],
  ]),
  F('sin', 'heb', 'Psalm 51:1–2 uses all three: transgressions (pesha), iniquity (avon), and sin (chata).', [
    ['h-chata', 'Missing the mark'],
    ['h-avon', 'Crookedness and the guilt it brings'],
    ['h-pesha', 'Rebellion, crossing a line on purpose'],
  ]),
  F('soul, spirit, and breath', 'heb', 'Genesis 2:7 uses two of them: God breathed the neshamah of life into Adam, and he became a living nephesh.', [
    ['h-nephesh', 'Your whole living self'],
    ['h-ruach', 'Spirit, and also wind and breath'],
    ['h-neshamah', 'The breath of life God breathed into Adam'],
  ]),
  F('man', 'heb', 'Genesis 2 moves from adam (a human) to ish and ishah (man and woman).', [
    ['h-adam', 'A human being, or mankind'],
    ['h-ish', 'A man or husband'],
  ]),
  F('redeem', 'heb', 'Both mean setting someone free, from different angles: family duty and price paid.', [
    ['h-gaal', 'To buy back as a close family redeemer'],
    ['h-padah', 'To pay a ransom to set someone free'],
  ]),
  F('fool', 'heb', 'Proverbs and Psalms have several words for fool, each a different kind of folly.', [
    ['h-kesil', 'A stubborn fool who won\'t learn'],
    ['h-naval', 'A godless fool who lives as if there\'s no God'],
  ]),
  F('forgive', 'heb', 'Each word shows forgiveness differently: pardoned, carried away, or covered over.', [
    ['h-salach', 'To pardon; only God does it'],
    ['h-nasa', 'To lift sin and carry it away'],
    ['h-kipper', 'To cover over sin and make atonement'],
  ]),
  F('faithfulness', 'heb', 'Both come from the same root as amen: something firm you can lean on.', [
    ['h-emet', 'Truth and reliability'],
    ['h-emunah', 'Steadiness and steady trust'],
  ]),
  F('turn back', 'heb', 'Jonah 3:9–10 uses both: if the people turn (shuv), maybe God will relent (nacham).', [
    ['h-shuv', 'To turn around and return'],
    ['h-nacham', 'To change feeling: relent, grieve, or comfort'],
  ]),
];

// The same idea in both languages: the Greek word that most often stands for the Hebrew one.
export const PAIRS = [
  ['h-ruach', 'g-pneuma'], ['h-mashiach', 'g-christos'], ['h-nephesh', 'g-psyche'], ['h-qahal', 'g-ekklesia'],
  ['h-tsedaqah', 'g-dikaiosyne'], ['h-shalom', 'g-eirene'], ['h-yeshuah', 'g-soteria'], ['h-satan', 'g-diabolos'],
  ['h-sheol', 'g-hades'], ['h-chen', 'g-charis'], ['h-kavod', 'g-doxa'], ['h-qadosh', 'g-hagios'],
  ['h-emet', 'g-aletheia'], ['h-lev', 'g-kardia'], ['h-basar', 'g-sarx'], ['h-chata', 'g-hamartia'],
  ['h-yhwh', 'g-kyrios'], ['h-elohim', 'g-theos'], ['h-immanu-el', 'g-emmanouel'], ['h-eved', 'g-doulos'],
  ['h-emunah', 'g-pistis'], ['h-erekh-appayim', 'g-makrothymia'], ['h-dam', 'g-haima'], ['h-ben', 'g-huios'],
  ['h-av', 'g-pater'], ['h-ashrei', 'g-makarios'],
];
