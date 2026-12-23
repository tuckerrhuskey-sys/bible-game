// History & Culture: between the Testaments (about 430 BC to 4 BC). Mostly outside the Bible's own story,
// but it explains why the New Testament world looks so different from the Old. Daniel 8 and 11 look ahead to it.
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Between the Testaments', icon: '🏛️', span: 'About 430 BC – 4 BC · Daniel 8, 11', see: '',
  intro: 'Between Malachi and Matthew lie about four hundred years with no new prophet, but plenty of history. Alexander the Great spread Greek language and culture everywhere, his successors fought over Judea, a Greek king tried to wipe out Jewish worship, the Maccabees fought back, and finally Rome took over. The parties, language, and rulers of the Gospels all come from these years.',
  cards: [
    K('Alexander the Great', 'Alexander of Macedon conquered the Persian Empire in just a few years (334–331 BC) and spread Greek language and culture across the East. He died in 323 BC at about 32, and his empire split among his generals. Daniel pictures him as a goat with one great horn that is suddenly broken and replaced by four.', 'Daniel 8:5–8, 21–22; 11:3–4', [
      M(1, 'Whose empire did Alexander conquer?', 'Persia\'s', ['Egypt\'s', 'Rome\'s', 'Assyria\'s']),
      M(2, 'What animal stands for Alexander\'s kingdom in Daniel 8?', 'A goat with one great horn', ['A lion with eagle\'s wings', 'A ram with two horns', 'A bear with three ribs']),
      M(2, 'What happened to his empire after Alexander died?', 'It was split among his generals', ['It passed whole to his son', 'It was taken over by Persia again', 'It became part of Egypt']),
      M(3, 'About how old was Alexander when he died?', 'About 32', ['About 60', 'About 18', 'About 45']),
    ]),
    K('Kings of the north and south', 'Two of the kingdoms that came from Alexander\'s empire fought over Judea for over a century: the Ptolemies in Egypt and the Seleucids in Syria. Judea was ruled by Egypt until about 198 BC, then by Syria. Daniel 11 describes their wars as the "king of the south" and the "king of the north."', 'Daniel 11:5–20', [
      M(1, 'Which two Greek kingdoms fought over Judea?', 'The Ptolemies and the Seleucids', ['The Persians and the Medes', 'The Romans and the Gauls', 'The Hittites and the Assyrians']),
      M(2, 'Where did the Ptolemies rule from?', 'Egypt', ['Syria', 'Greece', 'Babylon']),
      M(3, 'In Daniel 11, who is the "king of the north"?', 'The Seleucid king, in Syria', ['The emperor, in Rome', 'The king of Assyria, in Nineveh', 'The king of Persia, in Susa']),
    ]),
    K('Antiochus IV Epiphanes', 'The Seleucid king Antiochus IV tried to force Greek ways on the Jews. In 167 BC he banned circumcision and the Sabbath, burned Scripture scrolls, and set up an altar to Zeus in the Temple where pigs were sacrificed. Daniel calls it the "abomination that makes desolate," and Jesus uses the same words.', 'Daniel 11:31; Mark 13:14', [
      M(1, 'What did Antiochus IV set up in the Temple?', 'An altar to Zeus', ['A statue of Alexander', 'A Roman eagle', 'A golden calf']),
      M(2, 'What did Daniel call what Antiochus did?', 'The abomination of desolation', ['The great day of the LORD', 'The time of Jacob\'s trouble', 'The valley of final decision']),
      M(3, 'Which practices did Antiochus ban?', 'Circumcision and the Sabbath', ['Fasting and public prayer', 'Marriage and Jewish burial rites', 'Trade and foreign travel']),
    ]),
    K('The Maccabees and Hanukkah', 'An old priest, Mattathias, refused to sacrifice to Greek gods and fled to the hills with his sons. His son Judas, nicknamed Maccabeus, "the hammer," led a revolt that took back Jerusalem. In 164 BC they cleansed and rededicated the Temple, remembered every winter at Hanukkah, the Feast of Dedication.', 'John 10:22–23', [
      M(1, 'What festival remembers the Temple being rededicated?', 'Hanukkah', ['Purim', 'Pentecost', 'Passover']),
      M(2, 'What does "Maccabeus" mean?', 'The hammer', ['The lion', 'The faithful', 'The anointed']),
      M(2, 'At which feast did Jesus walk in Solomon\'s Colonnade?', 'The Feast of Dedication', ['The Feast of Booths', 'The Feast of Weeks', 'The Feast of Trumpets']),
      M(3, 'Who began the revolt?', 'Mattathias, an old priest', ['Judas, a Galilean fisherman', 'Herod, a Roman officer', 'Ezra, a scribe from Babylon']),
    ]),
    C('The Septuagint', 'So many Jews spoke Greek that the Hebrew Scriptures were translated into Greek in Alexandria, Egypt, starting around 250 BC. A legend says seventy-two scholars did it, so it is called the Septuagint ("seventy," LXX). The New Testament writers often quote it.', 'Hebrews 10:5–7; Acts 8:30–33', [
      M(1, 'What is the Septuagint?', 'A Greek translation of the Old Testament', ['A Latin copy of the four Gospels', 'A Hebrew prayer book used in the synagogues', 'A Greek history of the Roman wars']),
      M(2, 'Where was it translated?', 'Alexandria, Egypt', ['Jerusalem, Judea', 'Athens, Greece', 'Rome, Italy']),
      M(3, 'What does "Septuagint" mean?', 'Seventy', ['Twelve', 'Greek book', 'Holy writing']),
    ]),
    C('Greek everywhere', 'Greek became the common language of the eastern Mediterranean. Jerusalem even had a Greek gymnasium for a time. Many Jews took Greek names, like Andrew and Philip, two of Jesus\'s disciples. That is why the whole New Testament was written in everyday Greek.', 'John 12:20–22; 19:19–20', [
      M(1, 'In what language was the New Testament written?', 'Greek', ['Hebrew', 'Latin', 'Aramaic only']),
      M(2, 'Which two disciples had Greek names?', 'Andrew and Philip', ['Peter and John', 'James and Matthew', 'Thomas and Judas']),
      M(3, 'In which three languages was the sign on Jesus\'s cross written?', 'Aramaic, Latin, and Greek', ['Hebrew, Persian, and Egyptian', 'Greek, Coptic, and Syriac', 'Latin, Arabic, and Hebrew']),
    ]),
    C('Priest-kings', 'After the revolt, the Maccabees\' family, the Hasmoneans, ruled Judea as both high priests and kings for about a century. They grew worldly and fought among themselves. Two brothers fighting for the throne invited Rome in to settle it.', 'Hebrews 7:13–14', [
      M(2, 'What were the Hasmoneans?', 'The Maccabees\' family, ruling as priest-kings', ['Greek generals who ruled Egypt', 'Roman governors placed over the province of Syria', 'Persian satraps placed over Judea']),
      M(3, 'What led to Rome taking over Judea?', 'Two Hasmonean brothers fighting for the throne', ['A Jewish attack on the city of Rome', 'A famine that forced Judea to beg Rome for food', 'A treaty signed by Alexander the Great']),
    ]),
    C('Rome arrives', 'In 63 BC the Roman general Pompey captured Jerusalem and walked into the Most Holy Place, shocked to find it empty of any image. From then on Judea was under Rome, ruled through local kings and later Roman governors.', 'Luke 2:1; John 11:48', [
      M(1, 'Which Roman general captured Jerusalem in 63 BC?', 'Pompey', ['Julius Caesar', 'Mark Antony', 'Titus']),
      M(2, 'What surprised Pompey in the Most Holy Place?', 'It had no statue or image at all', ['It was full of gold and silver', 'It held the ark of the covenant', 'It was guarded by armed priests']),
    ]),
    C('Herod the Great', 'Herod was an Idumean, from Edomite stock, whom Rome named king of the Jews. He ruled from 37 to 4 BC and was a brilliant builder: the Temple\'s expansion, Caesarea\'s harbor, Masada, and the Herodium. He was also ruthless, killing a wife and three of his own sons.', 'Matthew 2:1–18; Luke 1:5', [
      M(1, 'Who made Herod king of the Jews?', 'Rome', ['The high priest', 'The Pharisees', 'The people of Judea']),
      M(2, 'Which people was Herod\'s family from?', 'The Idumeans (Edomites)', ['The Samaritans (Shechem)', 'The Greeks (Macedonia)', 'The Egyptians (Alexandria)']),
      M(2, 'Which of these did Herod build?', 'The harbor city of Caesarea', ['The Ishtar Gate of Babylon', 'The great tower of Babel', 'Hezekiah\'s water tunnel']),
      M(3, 'When did Herod the Great die?', 'About 4 BC', ['About 63 BC', 'About AD 30', 'About AD 70']),
    ]),
    C('Where the parties came from', 'The Pharisees, Sadducees, and Essenes all took shape in the two centuries before Jesus, partly in reaction to Greek culture. Pharisees came from the "pious" who resisted Greek ways. Sadducees were tied to the priestly elite. Essenes withdrew to the desert, likely writing the Dead Sea Scrolls.', 'Acts 23:6–8', [
      M(2, 'When did the Pharisees and Sadducees take shape?', 'In the two centuries before Jesus', ['In the days of Moses', 'During the exile in Babylon, under Daniel', 'After the Temple fell in AD 70']),
      M(3, 'Which group likely wrote the Dead Sea Scrolls?', 'The Essenes', ['The Sadducees', 'The Zealots', 'The Herodians']),
    ]),
    C('Jews across the world', 'By Jesus\'s day more Jews lived outside Judea than in it, from Babylon to Egypt to Rome. This was called the Diaspora, "scattering." They built synagogues everywhere, and Gentiles who admired their faith, called God-fearers, often joined them. At Pentecost Jews came from all over the world.', 'Acts 2:5–11; James 1:1; 1 Peter 1:1', [
      M(1, 'What does "Diaspora" mean?', 'Scattering', ['Homecoming', 'Captivity', 'Worship']),
      M(2, 'Who were "God-fearers"?', 'Gentiles who worshiped Israel\'s God', ['Priests who guarded the Temple gates', 'Jews who refused to speak any Greek', 'Prophets who lived out in the desert']),
    ]),
    C('Books from this era', 'Several Jewish books were written in these centuries, including 1 and 2 Maccabees, Tobit, Judith, and the Wisdom of Sirach. Catholic and Orthodox Bibles include them, often called the Deuterocanonical books; Protestant Bibles and the Hebrew Bible do not. Either way, 1 Maccabees is a key source for this history.', 'John 10:22', [
      M(2, 'Which book is the main source for the Maccabean revolt?', '1 Maccabees', ['Esther', 'Daniel', 'Acts']),
      M(3, 'Which Bibles include books like Tobit and 1 Maccabees?', 'Catholic and Orthodox Bibles', ['Only the Hebrew Bible', 'Only Protestant Bibles', 'Only the Greek New Testament']),
    ]),
  ],
  timeline: [
    LK(-331, 'Alexander the Great conquers the Persian Empire', 'Daniel 8:5–7'),
    L(-323, 'Alexander dies and his generals split his empire', 'Daniel 8:8, 22'),
    L(-250, 'Jews in Alexandria translate the Scriptures into Greek', 'Acts 8:30–33'),
    L(-198, 'The Seleucids of Syria take Judea from Egypt', 'Daniel 11:15–16'),
    LK(-167, 'Antiochus IV sets up a pagan altar in the Temple', 'Daniel 11:31'),
    LK(-164, 'Judas Maccabeus rededicates the Temple', 'John 10:22'),
    LK(-63, 'Pompey captures Jerusalem for Rome', 'Luke 2:1'),
    L(-37, 'Herod takes Jerusalem as Rome\'s king of the Jews', 'Matthew 2:1'),
  ],
  groups: [
    G('greeks', 'Their language became the common tongue of the eastern Mediterranean', 'John 19:20'),
    G('greeks', 'Daniel pictures their first great king as a goat with one horn', 'Daniel 8:5, 21'),
    G('persians', 'Daniel pictures them, with the Medes, as a ram with two horns', 'Daniel 8:20'),
    G('edomites', 'Called Idumeans by now; Herod the Great came from them', 'Mark 3:8'),
    G('essenes', 'Withdrew to the desert by the Dead Sea to prepare the way of the Lord', 'Isaiah 40:3'),
    G('sadducees', 'Came mostly from wealthy priestly families tied to the Temple', 'Acts 5:17'),
    G('pharisees', 'Grew from the "pious" Jews who resisted Greek ways', 'Acts 26:5'),
  ],
  shock: [
    X('John 10:22', 'What is the "Feast of Dedication," which isn\'t in the Law of Moses?', 'Hanukkah, remembering the Temple cleansed by the Maccabees', ['The day Solomon first dedicated his Temple to the LORD', 'A Roman holiday held each year to honor the emperor', 'The feast held when the first exiles came home from Babylon']),
    X('Mark 13:14', 'Why would "the abomination of desolation" alarm Jesus\'s hearers?', 'They remembered Antiochus putting a pagan altar in the Temple', ['It was the name of a feared Roman legion stationed in Jerusalem\'s fort', 'It described a terrible famine from Elijah\'s days', 'It was what the Pharisees called all the Samaritans']),
    X('Acts 6:1', 'Why are there "Hellenists" and "Hebrews" in the first church?', 'Greek-speaking Jews from abroad and Aramaic-speaking locals', ['Gentile believers and Jewish believers side by side', 'Followers of Peter and followers of Paul', 'Rich landowners from the city and the poor farm workers from villages']),
    X('Matthew 2:3, 16', 'Why is King Herod so threatened by a baby "king of the Jews"?', 'Rome made him king; he was not of David\'s line, and was ruthless', ['The baby\'s family owed Herod a very large debt', 'Herod had been told by a prophet that he would die before the year ended', 'The Magi had insulted Herod in front of his whole court']),
    X('1 Corinthians 1:22', 'Why does Paul say "Greeks seek wisdom"?', 'Greek culture prized philosophy and clever reasoning', ['The Greeks had lost their own holy books', 'Greek law required every man to study for ten years in Athens', 'The Greeks worshiped a goddess of wisdom only']),
  ],
  finds: [
    A('The Dead Sea Scrolls', 'Caves at Qumran, near the Dead Sea', 'Bible manuscripts about a thousand years older than any known before, including all of Isaiah', 'Isaiah 40:8', -125, true),
    A('The Alexander Mosaic', 'Pompeii, Italy', 'Alexander charging Darius III of Persia in battle', 'Daniel 8:5–7', -100),
    A('Hasmonean coins', 'Judea, Israel', 'Coins of the priest-kings with Hebrew and Greek writing side by side', 'Daniel 11:32', -100),
  ],
};
