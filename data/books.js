// All 66 books with basic info.
// To add deep content for a book: create data/books/<id>.js and add the id to DEEP_CONTENT below.
// Fields: id, name, testament (OT/NT), section, chapters, author (traditional), written (approx.), summary.

export const SECTIONS = {
  OT: ['Law', 'History', 'Poetry & Wisdom', 'Major Prophets', 'Minor Prophets'],
  NT: ['Gospels', 'History', 'Letters of Paul', 'General Letters', 'Prophecy'],
};

// Books that have full chapter content (games). Add more ids here as content is written.
export const DEEP_CONTENT = ['genesis', 'exodus', 'leviticus', 'numbers', 'deuteronomy', 'joshua', 'judges', 'ruth', '1samuel', '2samuel', '1kings', '2kings', '1chronicles', '2chronicles', 'ezra', 'nehemiah', 'esther', 'job', 'psalms', 'proverbs', 'ecclesiastes', 'songofsolomon', 'isaiah', 'jeremiah', 'lamentations', 'ezekiel', 'daniel', 'hosea', 'joel', 'amos', 'obadiah', 'jonah', 'micah', 'nahum', 'habakkuk', 'zephaniah', 'haggai', 'zechariah', 'malachi', 'matthew', 'mark', 'luke', 'john', 'acts', 'romans', '1corinthians', '2corinthians', 'galatians', 'ephesians', 'philippians', 'colossians', '1thessalonians', '2thessalonians', '1timothy', '2timothy', 'titus', 'philemon', 'hebrews', 'james', '1peter', '2peter', '1john', '2john', '3john', 'jude', 'revelation'];

const B = (id, name, testament, section, chapters, author, written, summary) =>
  ({ id, name, testament, section, chapters, author, written, summary });

export const BOOKS = [
  // ---------- Old Testament ----------
  B('genesis', 'Genesis', 'OT', 'Law', 50, 'Moses (traditional)', 'c. 1440–1400 BC', 'Beginnings: creation, the fall, the flood, and God\'s covenant with Abraham, Isaac, Jacob, and Joseph\'s family.'),
  B('exodus', 'Exodus', 'OT', 'Law', 40, 'Moses (traditional)', 'c. 1440–1400 BC', 'God rescues Israel from slavery in Egypt, gives the Law at Sinai, and comes to dwell among them in the tabernacle.'),
  B('leviticus', 'Leviticus', 'OT', 'Law', 27, 'Moses (traditional)', 'c. 1440–1400 BC', 'Laws for sacrifice, priesthood, and holy living so a holy God can live among His people.'),
  B('numbers', 'Numbers', 'OT', 'Law', 36, 'Moses (traditional)', 'c. 1440–1400 BC', 'Israel\'s 40 years in the wilderness: censuses, rebellion, and God\'s faithfulness to a new generation.'),
  B('deuteronomy', 'Deuteronomy', 'OT', 'Law', 34, 'Moses (traditional)', 'c. 1400 BC', 'Moses\' farewell sermons renewing the covenant before Israel enters the Promised Land.'),
  B('joshua', 'Joshua', 'OT', 'History', 24, 'Joshua (traditional)', 'c. 1400–1370 BC', 'Israel enters, conquers, and divides the land of Canaan under Joshua.'),
  B('judges', 'Judges', 'OT', 'History', 21, 'Unknown (Samuel traditional)', 'c. 1050–1000 BC', 'A repeating cycle of sin, oppression, crying out, and deliverance through judges like Deborah, Gideon, and Samson.'),
  B('ruth', 'Ruth', 'OT', 'History', 4, 'Unknown (Samuel traditional)', 'c. 1000 BC or later', 'A Moabite widow\'s loyalty and Boaz\'s kindness as kinsman-redeemer lead to the family line of King David.'),
  B('1samuel', '1 Samuel', 'OT', 'History', 31, 'Unknown (Samuel, Nathan, Gad traditional)', 'c. 930 BC or later', 'Israel moves from judges to kings: Samuel, the rise and fall of Saul, and the rise of David.'),
  B('2samuel', '2 Samuel', 'OT', 'History', 24, 'Unknown', 'c. 930 BC or later', 'David\'s reign: his victories, God\'s covenant with him, his sin with Bathsheba, and its consequences.'),
  B('1kings', '1 Kings', 'OT', 'History', 22, 'Unknown (Jeremiah traditional)', 'c. 560–540 BC', 'Solomon\'s wisdom and temple, the kingdom splitting in two, and Elijah\'s ministry.'),
  B('2kings', '2 Kings', 'OT', 'History', 25, 'Unknown (Jeremiah traditional)', 'c. 560–540 BC', 'Elisha, the kings of Israel and Judah, and the falls of Israel to Assyria and Judah to Babylon.'),
  B('1chronicles', '1 Chronicles', 'OT', 'History', 29, 'Ezra (traditional)', 'c. 450–400 BC', 'Genealogies from Adam and the reign of David, retold with focus on worship and the temple.'),
  B('2chronicles', '2 Chronicles', 'OT', 'History', 36, 'Ezra (traditional)', 'c. 450–400 BC', 'Solomon and the kings of Judah through the exile, highlighting faithfulness and revival.'),
  B('ezra', 'Ezra', 'OT', 'History', 10, 'Ezra', 'c. 450 BC', 'Exiles return from Babylon, rebuild the temple, and are called back to God\'s Law.'),
  B('nehemiah', 'Nehemiah', 'OT', 'History', 13, 'Nehemiah', 'c. 430 BC', 'Nehemiah leads the rebuilding of Jerusalem\'s walls and the renewal of the people.'),
  B('esther', 'Esther', 'OT', 'History', 10, 'Unknown', 'c. 460–350 BC', 'A Jewish queen in Persia risks her life to save her people; God\'s hidden providence.'),
  B('job', 'Job', 'OT', 'Poetry & Wisdom', 42, 'Unknown', 'Uncertain', 'A righteous man suffers terribly, wrestles with why, and meets God in the whirlwind.'),
  B('psalms', 'Psalms', 'OT', 'Poetry & Wisdom', 150, 'David and others', 'c. 1440–450 BC', 'Israel\'s songbook of praise, lament, thanks, and trust.'),
  B('proverbs', 'Proverbs', 'OT', 'Poetry & Wisdom', 31, 'Solomon and others', 'c. 950–700 BC', 'Short sayings of practical wisdom, rooted in the fear of the Lord.'),
  B('ecclesiastes', 'Ecclesiastes', 'OT', 'Poetry & Wisdom', 12, 'The Teacher (Solomon traditional)', 'c. 935 BC (traditional)', 'Life "under the sun" is fleeting; fear God and keep His commandments.'),
  B('songofsolomon', 'Song of Solomon', 'OT', 'Poetry & Wisdom', 8, 'Solomon (traditional)', 'c. 950 BC', 'A poetic celebration of love between a bride and her beloved.'),
  B('isaiah', 'Isaiah', 'OT', 'Major Prophets', 66, 'Isaiah', 'c. 740–680 BC', 'Judgment and comfort: the Holy One of Israel, the Suffering Servant, and a new creation.'),
  B('jeremiah', 'Jeremiah', 'OT', 'Major Prophets', 52, 'Jeremiah', 'c. 627–580 BC', 'The weeping prophet warns Judah before Babylon\'s conquest and promises a new covenant.'),
  B('lamentations', 'Lamentations', 'OT', 'Major Prophets', 5, 'Jeremiah (traditional)', 'c. 586 BC', 'Poems of grief over Jerusalem\'s destruction, with hope in God\'s faithful mercies.'),
  B('ezekiel', 'Ezekiel', 'OT', 'Major Prophets', 48, 'Ezekiel', 'c. 593–570 BC', 'A priest-prophet in exile sees God\'s glory leave and promises a new heart and a restored temple.'),
  B('daniel', 'Daniel', 'OT', 'Major Prophets', 12, 'Daniel', 'c. 530 BC', 'Faithfulness in Babylon (the fiery furnace, the lions\' den) and visions of God\'s coming kingdom.'),
  B('hosea', 'Hosea', 'OT', 'Minor Prophets', 14, 'Hosea', 'c. 750–715 BC', 'Hosea\'s marriage to an unfaithful wife pictures God\'s faithful love for unfaithful Israel.'),
  B('joel', 'Joel', 'OT', 'Minor Prophets', 3, 'Joel', 'Uncertain', 'A locust plague points to the Day of the Lord and the promised outpouring of the Spirit.'),
  B('amos', 'Amos', 'OT', 'Minor Prophets', 9, 'Amos', 'c. 760 BC', 'A shepherd-prophet calls Israel to justice: "let justice roll down like waters."'),
  B('obadiah', 'Obadiah', 'OT', 'Minor Prophets', 1, 'Obadiah', 'c. 586 BC (likely)', 'Judgment on Edom for its pride and violence against Judah.'),
  B('jonah', 'Jonah', 'OT', 'Minor Prophets', 4, 'Jonah (traditional)', 'c. 760 BC (setting)', 'A runaway prophet, a great fish, and God\'s mercy toward Nineveh.'),
  B('micah', 'Micah', 'OT', 'Minor Prophets', 7, 'Micah', 'c. 735–700 BC', 'Judgment and hope; a ruler from Bethlehem; "do justly, love mercy, walk humbly."'),
  B('nahum', 'Nahum', 'OT', 'Minor Prophets', 3, 'Nahum', 'c. 660–612 BC', 'The coming fall of Nineveh, capital of cruel Assyria.'),
  B('habakkuk', 'Habakkuk', 'OT', 'Minor Prophets', 3, 'Habakkuk', 'c. 605 BC', 'A prophet questions God about evil and learns "the righteous will live by faith."'),
  B('zephaniah', 'Zephaniah', 'OT', 'Minor Prophets', 3, 'Zephaniah', 'c. 630 BC', 'The Day of the Lord brings judgment, then joy as God rejoices over His people.'),
  B('haggai', 'Haggai', 'OT', 'Minor Prophets', 2, 'Haggai', '520 BC', 'Returned exiles are urged to finish rebuilding the temple.'),
  B('zechariah', 'Zechariah', 'OT', 'Minor Prophets', 14, 'Zechariah', 'c. 520–480 BC', 'Visions encouraging the rebuilders, and prophecies of the coming humble King.'),
  B('malachi', 'Malachi', 'OT', 'Minor Prophets', 4, 'Malachi', 'c. 430 BC', 'God confronts careless worship and promises a messenger before the Day of the Lord.'),
  // ---------- New Testament ----------
  B('matthew', 'Matthew', 'NT', 'Gospels', 28, 'Matthew (Levi)', 'c. AD 50–70', 'Jesus is the promised King and Messiah, fulfilling the Old Testament; includes the Sermon on the Mount.'),
  B('mark', 'Mark', 'NT', 'Gospels', 16, 'John Mark', 'c. AD 55–65', 'A fast-paced Gospel of Jesus the Son of God and suffering Servant who came to give His life as a ransom.'),
  B('luke', 'Luke', 'NT', 'Gospels', 24, 'Luke the physician', 'c. AD 60–62', 'An orderly account of Jesus, the Savior who seeks and saves the lost.'),
  B('john', 'John', 'NT', 'Gospels', 21, 'John the apostle', 'c. AD 85–95', 'Signs and "I am" sayings written so you may believe Jesus is the Christ, the Son of God.'),
  B('acts', 'Acts', 'NT', 'History', 28, 'Luke', 'c. AD 62', 'The Spirit empowers the church to spread the gospel from Jerusalem to Rome.'),
  B('romans', 'Romans', 'NT', 'Letters of Paul', 16, 'Paul', 'c. AD 57', 'The gospel explained: all have sinned, and are justified by grace through faith in Christ.'),
  B('1corinthians', '1 Corinthians', 'NT', 'Letters of Paul', 16, 'Paul', 'c. AD 55', 'Correcting a divided church: unity, purity, spiritual gifts, love, and the resurrection.'),
  B('2corinthians', '2 Corinthians', 'NT', 'Letters of Paul', 13, 'Paul', 'c. AD 56', 'Paul defends his ministry: God\'s power made perfect in weakness.'),
  B('galatians', 'Galatians', 'NT', 'Letters of Paul', 6, 'Paul', 'c. AD 48–55', 'Freedom in Christ: justified by faith, not by works of the Law.'),
  B('ephesians', 'Ephesians', 'NT', 'Letters of Paul', 6, 'Paul', 'c. AD 60–62', 'Our riches in Christ, one new people in Him, and how to walk worthy of that calling.'),
  B('philippians', 'Philippians', 'NT', 'Letters of Paul', 4, 'Paul', 'c. AD 61', 'Joy in Christ in every circumstance, written from prison.'),
  B('colossians', 'Colossians', 'NT', 'Letters of Paul', 4, 'Paul', 'c. AD 60–62', 'Christ is supreme over all, and fully sufficient for believers.'),
  B('1thessalonians', '1 Thessalonians', 'NT', 'Letters of Paul', 5, 'Paul', 'c. AD 50–51', 'Encouragement for a young church and hope in Christ\'s return.'),
  B('2thessalonians', '2 Thessalonians', 'NT', 'Letters of Paul', 3, 'Paul', 'c. AD 51', 'Clarifying the Day of the Lord and urging faithful work while waiting.'),
  B('1timothy', '1 Timothy', 'NT', 'Letters of Paul', 6, 'Paul', 'c. AD 62–64', 'Instructions to a young pastor on sound teaching, worship, and church leaders.'),
  B('2timothy', '2 Timothy', 'NT', 'Letters of Paul', 4, 'Paul', 'c. AD 64–67', 'Paul\'s final letter: guard the gospel, endure hardship, preach the Word.'),
  B('titus', 'Titus', 'NT', 'Letters of Paul', 3, 'Paul', 'c. AD 62–64', 'Setting churches in order in Crete; grace that teaches godly living.'),
  B('philemon', 'Philemon', 'NT', 'Letters of Paul', 1, 'Paul', 'c. AD 60–62', 'A plea for a runaway slave, Onesimus, to be welcomed back as a brother.'),
  B('hebrews', 'Hebrews', 'NT', 'General Letters', 13, 'Unknown', 'c. AD 60–69', 'Jesus is greater than angels, Moses, and the old priesthood; hold fast in faith.'),
  B('james', 'James', 'NT', 'General Letters', 5, 'James, brother of Jesus', 'c. AD 45–50', 'Practical faith: faith without works is dead.'),
  B('1peter', '1 Peter', 'NT', 'General Letters', 5, 'Peter', 'c. AD 62–64', 'Hope and holiness for Christians suffering as exiles.'),
  B('2peter', '2 Peter', 'NT', 'General Letters', 3, 'Peter', 'c. AD 64–68', 'Grow in grace, beware false teachers, and look for the Lord\'s return.'),
  B('1john', '1 John', 'NT', 'General Letters', 5, 'John the apostle', 'c. AD 85–95', 'Assurance of eternal life: walk in the light, love one another, believe in the Son.'),
  B('2john', '2 John', 'NT', 'General Letters', 1, 'John the apostle', 'c. AD 85–95', 'Walk in truth and love; don\'t welcome deceivers.'),
  B('3john', '3 John', 'NT', 'General Letters', 1, 'John the apostle', 'c. AD 85–95', 'Praise for Gaius\'s hospitality; a warning about Diotrephes.'),
  B('jude', 'Jude', 'NT', 'General Letters', 1, 'Jude, brother of James', 'c. AD 65–80', 'Contend for the faith once for all delivered to the saints.'),
  B('revelation', 'Revelation', 'NT', 'Prophecy', 22, 'John the apostle', 'c. AD 95', 'Visions of the risen Christ, judgment, and the new heaven and new earth.'),
];

export const bookById = (id) => BOOKS.find((b) => b.id === id);
