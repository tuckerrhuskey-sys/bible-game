// History & Culture: Babylon and the exile (2 Kings 24–25, Jeremiah, Lamentations, Ezekiel, Daniel 1–5).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Babylon & the Exile', icon: '🦁', span: 'Jeremiah, Ezekiel, Daniel, Lamentations', see: 'exile',
  intro: 'Babylon replaced Assyria as the great power. Nebuchadnezzar took Judah\'s people away in waves and finally burned Jerusalem and the Temple. In exile, with no Temple, no king, and no land, the Jews had to learn how to stay faithful in a foreign city, and many scholars think the synagogue began there.',
  cards: [
    K('Nebuchadnezzar\'s Babylon', 'Nebuchadnezzar II ruled the Babylonian empire at its height. He rebuilt Babylon on the Euphrates into one of the wonders of the world, with huge walls, temples, and the blue-glazed Ishtar Gate. Daniel records his boast: "Is not this great Babylon, which I have built?"', 'Daniel 4:29–30; 2 Kings 24:1', [
      M(1, 'Which river ran through Babylon?', 'The Euphrates', ['The Nile', 'The Jordan', 'The Tigris only']),
      M(2, 'What was Babylon\'s famous gate decorated with?', 'Blue glazed bricks with lions and dragons', ['Gold plates carved with kings\' faces', 'Cedar panels inlaid with ivory and gold', 'Plain stone painted bright red']),
      M(2, 'What happened right after Nebuchadnezzar boasted about Babylon?', 'He lost his mind and lived like an animal', ['The city was captured by the Persians', 'He built a huge golden statue out on the plain', 'He freed all the Jewish captives']),
    ]),
    K('Three waves of exile', 'Babylon took Judah\'s people in stages. In 605 BC Daniel and other young nobles were taken. In 597 BC King Jehoiachin, Ezekiel, and thousands of skilled workers followed. In 586 BC Jerusalem was burned, the Temple destroyed, and most of the rest carried off.', 'Daniel 1:1–6; 2 Kings 24:10–16; 25:8–11', [
      M(1, 'When were Jerusalem and the Temple destroyed?', '586 BC', ['722 BC', '539 BC', 'AD 70']),
      M(2, 'Who was taken in the first wave in 605 BC?', 'Daniel and other young nobles', ['King Zedekiah and his sons', 'Ezekiel and the Temple priests', 'Jeremiah and Baruch']),
      M(3, 'Which king was taken to Babylon in 597 BC?', 'Jehoiachin', ['Josiah', 'Hezekiah', 'Manasseh']),
    ]),
    K('Settling in a foreign land', 'Many exiles lived together in communities, like the one by the Chebar canal where Ezekiel lived. Jeremiah wrote telling them to build houses, plant gardens, marry, and pray for Babylon\'s peace, because the exile would last seventy years.', 'Jeremiah 29:4–10; Ezekiel 1:1–3; 3:15', [
      M(1, 'What did Jeremiah tell the exiles to do?', 'Build houses and pray for Babylon\'s peace', ['Escape back to Jerusalem quickly', 'Refuse to do any work for the Babylonians', 'Fight Babylon from inside the city']),
      M(2, 'How long did Jeremiah say the exile would last?', 'Seventy years', ['Seven years', 'Forty years', 'Four hundred years']),
      M(2, 'Where did Ezekiel live in exile?', 'By the Chebar canal', ['In Nebuchadnezzar\'s palace', 'In the city of Susa', 'In a cave near Babylon']),
    ]),
    K('Where synagogues came from', 'With the Temple gone, Jews in exile met to pray, read the Law, and hear it explained. Many scholars think this is how the synagogue began, though the Bible does not say exactly. By Jesus\'s day every town had one, and Paul usually started at the synagogue in each new city.', 'Ezekiel 8:1; Luke 4:16; Acts 17:1–2', [
      M(1, 'What happened at a synagogue?', 'Prayer, and reading and teaching Scripture', ['Animal sacrifices offered by the priests', 'Trials held by the Roman judges', 'Grain stored for the whole town\'s use']),
      M(2, 'Why might synagogues have begun in the exile?', 'The Temple was gone, so people met to pray and read', ['The Babylonians required weekly meetings', 'The priests wanted a way to collect more tithes from people', 'The prophets refused to speak outdoors']),
      M(3, 'Where did Paul usually begin in a new city?', 'The synagogue', ['The marketplace', 'The city gate', 'The Roman fort']),
    ]),
    C('New names, new schooling', 'Daniel and his friends were trained for three years in the language and literature of the Chaldeans. They were given Babylonian names honoring Babylon\'s gods: Belteshazzar, Shadrach, Meshach, and Abednego. Their Hebrew names honored the LORD.', 'Daniel 1:3–7', [
      M(1, 'What was Daniel\'s Babylonian name?', 'Belteshazzar', ['Abednego', 'Belshazzar', 'Zerubbabel']),
      M(2, 'How long were Daniel and his friends trained?', 'Three years', ['Seven years', 'Ten days', 'Forty days']),
      M(3, 'Why were their names changed?', 'To honor Babylon\'s gods and make them Babylonian', ['Because Hebrew names were too hard for Babylonians to say', 'To hide them from Jewish rebels', 'Because they had become Babylonian priests']),
    ]),
    C('Chaldean wise men', 'Babylon was famous for its wise men: astrologers, magicians, enchanters, and dream interpreters who read omens in the stars and in animals\' livers. Daniel was placed over them, and none of them could tell the king his dream.', 'Daniel 2:1–12, 48; Isaiah 47:13', [
      M(1, 'What did Babylon\'s wise men claim to read?', 'Omens in the stars and in dreams', ['The Law of Moses in Hebrew', 'Maps of trade routes to India', 'Letters from the king of Egypt']),
      M(2, 'What could none of the wise men do for Nebuchadnezzar?', 'Tell him what his dream was', ['Read the writing on his tablets', 'Find water in the desert', 'Count the stars in the sky']),
    ]),
    C('Bel and Nebo', 'Babylon\'s chief god was Marduk, also called Bel ("lord"), and his son Nabu, called Nebo, was god of writing. Their statues were carried in great processions. Isaiah mocks them: "Bel bows down, Nebo stoops," loaded onto tired animals, while the LORD carries His people.', 'Isaiah 46:1–4; Jeremiah 50:2', [
      M(2, 'What was another name for Marduk, Babylon\'s chief god?', 'Bel', ['Baal', 'Dagon', 'Chemosh']),
      M(2, 'What does Isaiah say about Bel and Nebo?', 'Their statues must be carried, but God carries His people', ['They were stronger than any of the gods of Egypt', 'They had been made of pure gold by order of Nebuchadnezzar', 'They had once spoken to Abraham back in Ur']),
      M(3, 'Which king\'s name contains the god Nebo (Nabu)?', 'Nebuchadnezzar', ['Cyrus', 'Darius', 'Hezekiah']),
    ]),
    C('Signals at Lachish', 'Jeremiah says that near the end only Lachish and Azekah were still holding out. Letters found at Lachish include an officer writing that he is watching for Lachish\'s fire signals, "for we cannot see Azekah." Azekah had likely just fallen.', 'Jeremiah 34:6–7', [
      M(2, 'Which two Judean cities were the last to hold out besides Jerusalem?', 'Lachish and Azekah', ['Bethel and Dan', 'Hebron and Gaza', 'Samaria and Megiddo']),
      M(3, 'How did Judean forts signal each other?', 'With fire signals', ['With trumpets only', 'With carrier pigeons', 'With mirrors in the sun']),
    ]),
    C('Belshazzar, the third ruler', 'For a long time Belshazzar was known only from Daniel. Then tablets showed he was the son of King Nabonidus and ruled Babylon while his father lived away in Arabia. That is why he could offer Daniel only the third place in the kingdom.', 'Daniel 5:1, 7, 16, 29', [
      M(1, 'What appeared on the wall at Belshazzar\'s feast?', 'Writing by a man\'s hand', ['A shadow of a lion', 'A painting of the Temple', 'Fire from heaven']),
      M(2, 'Why could Belshazzar offer Daniel only third place?', 'His father Nabonidus was still king', ['Daniel was not a Babylonian', 'The queen held second place by law', 'Darius had already taken the city']),
      M(3, 'Which Temple items did Belshazzar drink from?', 'Gold and silver cups from Jerusalem\'s Temple', ['Bronze bowls taken from the Tabernacle', 'Clay jars brought from the Dead Sea caves', 'Ivory cups from King Solomon\'s royal palace']),
    ]),
    C('The golden image and the furnace', 'Kings of the time set up giant images and demanded loyalty. Nebuchadnezzar\'s gold image on the plain of Dura was sixty cubits high. Furnaces like the one Daniel\'s friends were thrown into were used to fire bricks for Babylon\'s buildings.', 'Daniel 3', [
      M(1, 'What were people ordered to do when the music played?', 'Bow down to the golden image', ['Bring gifts to the king\'s palace', 'March to the walls of the city', 'Stop work and go home']),
      M(2, 'How tall was the golden image?', 'Sixty cubits', ['Ten cubits', 'Six hundred cubits', 'Seven cubits']),
      M(3, 'What were big furnaces normally used for in Babylon?', 'Firing bricks for buildings', ['Smelting gold for coins', 'Baking bread for the army', 'Burning offerings to Marduk']),
    ]),
    C('Aramaic, the empire\'s language', 'Aramaic became the common language of trade and government from Assyria\'s time on. Parts of Daniel (2:4–7:28) and Ezra (4:8–6:18) are written in Aramaic, not Hebrew. By Jesus\'s day it was the everyday language of Jews in Israel.', 'Daniel 2:4; Ezra 4:7–8; Mark 5:41', [
      M(1, 'Which language did Jesus\'s neighbors speak every day?', 'Aramaic', ['Latin', 'Egyptian', 'Persian']),
      M(2, 'Which two Old Testament books have long Aramaic sections?', 'Daniel and Ezra', ['Isaiah and Jeremiah', 'Ruth and Esther', 'Psalms and Proverbs']),
      M(3, 'What does Jesus say in Aramaic to the little girl in Mark 5?', '"Talitha koum"', ['"Ephphatha"', '"Abba"', '"Maranatha"']),
    ]),
    C('Jehoiachin set free', 'After 37 years in prison, King Jehoiachin was released by Nebuchadnezzar\'s son Evil-Merodach. He was given a seat above other captive kings and ate at the king\'s table for the rest of his life. Kings ends on this small sign of hope for David\'s line.', '2 Kings 25:27–30', [
      M(2, 'How long was Jehoiachin in prison?', 'Thirty-seven years', ['Seven years', 'Seventy years', 'Three years']),
      M(2, 'Who released Jehoiachin?', 'Evil-Merodach', ['Cyrus', 'Belshazzar', 'Darius']),
      M(3, 'Why does Kings end with Jehoiachin\'s release?', 'It hints that David\'s line is not finished', ['It shows Babylon had become friendly', 'It explains exactly why the exile ended early', 'It proves Jehoiachin had repented']),
    ]),
  ],
  timeline: [
    L(-626, 'Nabopolassar founds the new Babylonian empire', '2 Kings 20:12'),
    LK(-605, 'Babylon defeats Egypt at Carchemish; Daniel is taken', 'Jeremiah 46:2; Daniel 1:1'),
    LK(-597, 'Jehoiachin and Ezekiel are taken to Babylon', '2 Kings 24:10–16'),
    L(-593, 'Ezekiel sees his first vision by the Chebar canal', 'Ezekiel 1:1–3'),
    LK(-586, 'Jerusalem and the Temple are burned', '2 Kings 25:8–10'),
    L(-561, 'Jehoiachin is released from prison', '2 Kings 25:27'),
    LK(-539, 'Babylon falls to Cyrus of Persia', 'Daniel 5:30–31'),
  ],
  groups: [
    G('babylonians', 'Burned the Temple and broke down Jerusalem\'s walls', '2 Kings 25:9–10'),
    G('babylonians', 'Gave Daniel and his friends new names', 'Daniel 1:7'),
    G('egyptians', 'Lost to Nebuchadnezzar at Carchemish', 'Jeremiah 46:2'),
    G('edomites', 'Cheered and looted when Jerusalem fell', 'Obadiah 10–14; Psalms 137:7'),
    G('ammonites', 'Their king sent a man to murder governor Gedaliah', 'Jeremiah 40:14'),
    G('prophets', 'Jeremiah told the exiles to settle down and seek Babylon\'s peace', 'Jeremiah 29:4–7'),
    G('kings', 'Zedekiah watched his sons killed, then was blinded', '2 Kings 25:7'),
  ],
  shock: [
    X('Daniel 1:7', 'Why give the young captives brand-new names?', 'To make them Babylonian, with names honoring Babylon\'s gods', ['Hebrew names were banned everywhere by Babylonian law', 'Their own names were the same as members of the royal family', 'It meant the king had legally adopted them as his sons']),
    X('Daniel 1:8', 'Why won\'t Daniel eat food from the king\'s table?', 'It was likely unclean or offered to idols, and he stayed faithful', ['He had vowed to fast for the whole three years of his Babylonian training', 'The food was too rich and had already made him sick', 'He was secretly saving it to give to the poor exiles']),
    X('Jeremiah 29:7', 'Why should exiles pray for the city that conquered them?', 'The exile would be long, and their peace was tied to it', ['Babylon was about to become a Jewish city', 'Praying for the city was required of all captives by Babylonian law', 'They hoped the king would quickly send them home']),
    X('Psalms 137:1–4', 'Why can\'t the exiles sing when their captors ask for a song?', 'Songs of Zion belonged to the Temple and land they had lost', ['Their harps had all been broken on the long journey from Jerusalem', 'Singing was forbidden by law along the riverbank', 'They had forgotten all the words during the exile']),
    X('Jeremiah 32:9–15', 'Why does Jeremiah buy a field while Babylon is about to take the land?', 'It was a sign that fields would be bought again after exile', ['He hoped to sell it to the Babylonians at a good profit after the war', 'He needed a piece of land to bury his family in', 'It was the only way to buy his way out of prison']),
    X('Ezekiel 4:1–3', 'Why does Ezekiel draw Jerusalem on a brick and lay siege to it?', 'Prophets often acted out their messages as signs', ['He was training the exiles as soldiers to go back and defend the city', 'It was a toy for the children in exile', 'He was planning the city\'s rebuilding']),
  ],
  finds: [
    A('The Babylonian Chronicles', 'Babylon, Iraq (now in the British Museum)', 'Nebuchadnezzar capturing Jerusalem and replacing its king in 597 BC', '2 Kings 24:10–17', -597, true),
    A('Jehoiachin\'s ration tablets', 'Babylon, Iraq', 'Oil rations listed for "Jehoiachin, king of Judah" and his sons', '2 Kings 25:27–30', -592),
    A('The Ishtar Gate', 'Babylon (rebuilt in Berlin)', 'The blue-glazed gate of Nebuchadnezzar\'s Babylon, with lions and dragons', 'Daniel 4:29–30', -575, true),
    A('The Lachish letters', 'Lachish, Israel', 'An officer watching for fire signals because Azekah could no longer be seen', 'Jeremiah 34:7', -588),
    A('The Nabonidus Cylinder', 'Ur, Iraq', 'King Nabonidus praying for his eldest son, Belshazzar', 'Daniel 5:1', -540),
  ],
};
