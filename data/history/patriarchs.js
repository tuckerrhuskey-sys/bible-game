// History & Culture: the world of the patriarchs (Genesis, Job).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'World of the Patriarchs', icon: '⛺', span: 'Genesis, Job', see: 'patriarchs',
  intro: 'Abraham grew up in a world of great river cities, stepped temple towers, and clay-tablet writing. He left it to live in tents in Canaan. Knowing that world explains strange moments in Genesis: cut animals, stolen idols, sold birthrights, and oaths with a hand under the thigh.',
  cards: [
    K('Mesopotamia', '"Mesopotamia" means "between the rivers": the land between the Tigris and the Euphrates. Some of the world\'s first cities and first writing (wedge-shaped cuneiform on clay) began here. Abram\'s family came from Ur, a rich city in the south.', 'Genesis 11:27–31', [
      M(1, 'Which two rivers framed Mesopotamia?', 'The Tigris and the Euphrates', ['The Nile and the Jordan', 'The Jordan and the Euphrates', 'The Tigris and the Nile']),
      M(2, 'What does the word "Mesopotamia" mean?', 'Between the rivers', ['Land of the sun', 'The fertile plain', 'Home of the gods']),
      M(1, 'Which city did Abram\'s family leave?', 'Ur of the Chaldeans', ['Nineveh on the Tigris', 'Babylon on the Euphrates', 'Damascus in Syria']),
      M(3, 'How was writing done in Abram\'s homeland?', 'Wedge marks pressed into wet clay', ['Ink brushed onto papyrus rolls', 'Letters carved into wooden boards', 'Pictures painted on animal skins']),
    ]),
    K('Ziggurats and Babel', 'Mesopotamian cities were crowned by ziggurats: huge stepped towers of mud brick with a shrine on top, seen as stairways between heaven and earth. Babel\'s builders used brick and tar, exactly as these towers were built.', 'Genesis 11:1–9', [
      M(1, 'What was a ziggurat?', 'A stepped temple tower', ['A royal burial pyramid', 'A walled city gate', 'A grain storage pit']),
      M(2, 'What did Babel\'s builders use instead of stone?', 'Baked brick, with tar for mortar', ['Cut stone, with lime for mortar', 'Cedar beams, with clay plaster', 'Rough logs, with mud between them']),
      M(3, 'What did people believe a ziggurat\'s top was for?', 'A meeting place between gods and people', ['A lookout to spot raiders far away', 'A tomb for the city\'s first king', 'A platform for reading the stars only']),
    ]),
    K('Tents and flocks', 'Abraham, Isaac, and Jacob lived as herders, moving between pastures and wells with their tents. Wealth was counted in sheep, goats, cattle, camels, and servants. Wells were precious, and fights over them were common.', 'Genesis 13:2–7; 26:17–22', [
      M(1, 'How was a herder\'s wealth mostly counted?', 'In flocks, herds, and servants', ['In land, houses, and fields', 'In gold coins and silver bars', 'In ships and trading goods']),
      M(2, 'Why did Abram and Lot separate?', 'The land could not feed both their flocks', ['They argued over who would lead worship', 'Lot wanted to go back to Ur instead', 'Abram was afraid of Lot\'s herdsmen']),
      M(2, 'What did Isaac\'s servants keep fighting over?', 'Wells of water', ['Grazing rights on a hill', 'Ownership of camels', 'Payment for grain']),
    ]),
    K('Cutting a covenant', 'In the ancient world, a solemn covenant could be made by cutting animals in two and walking between the halves, as if to say, "May this happen to me if I break my word." In Genesis 15 only God passes between the pieces, as a smoking firepot and torch.', 'Genesis 15:9–18; Jeremiah 34:18', [
      M(1, 'In Genesis 15, who passed between the animal pieces?', 'Only God', ['Only Abram', 'Abram and God together', 'Abram\'s servant Eliezer']),
      M(2, 'What did walking between the pieces mean?', 'May I be cut apart if I break this', ['These animals are a gift for you', 'Our families are now one tribe', 'This land now belongs to me']),
      M(3, 'Which prophet mentions this ceremony when Judah broke its word?', 'Jeremiah', ['Isaiah', 'Ezekiel', 'Amos']),
    ]),
    C('Birthright and blessing', 'The firstborn son normally received a double share of the inheritance and led the family after his father. A father\'s spoken blessing was treated as binding: once given, it could not be taken back.', 'Genesis 25:29–34; 27:30–38; Deuteronomy 21:17', [
      M(1, 'What did the firstborn usually inherit?', 'A double share', ['Everything but the house', 'The same share as the rest', 'Only his father\'s flocks']),
      M(2, 'Why couldn\'t Isaac take back Jacob\'s blessing?', 'A spoken blessing was seen as binding', ['Jacob had paid for it with silver', 'Rebekah had already announced it to the whole tribe', 'Esau had signed it away in writing']),
      M(2, 'What did Esau trade his birthright for?', 'A bowl of red stew', ['A flock of goats', 'A silver cup', 'His father\'s bow']),
    ]),
    C('Heirs and surrogates', 'Clay tablets from the region show that a childless couple could adopt a trusted servant as heir, and that a barren wife could give her servant to her husband to bear children counted as hers. Sarai, Rachel, and Leah all followed this custom.', 'Genesis 15:2–3; 16:1–4; 30:1–13', [
      M(2, 'Who was Abram\'s heir before he had a son?', 'Eliezer of Damascus, his servant', ['Lot, his nephew who traveled with him from Haran', 'Melchizedek, king of Salem', 'Laban, his brother\'s grandson']),
      M(1, 'Whom did Sarai give to Abram to have a child?', 'Hagar, her Egyptian servant', ['Keturah, a woman from Canaan', 'Bilhah, Rachel\'s servant', 'Zilpah, Leah\'s servant']),
      M(3, 'Whose children were a servant\'s babies counted as?', 'The wife who gave her servant', ['The servant who gave birth', 'The husband\'s parents', 'The servant\'s former master']),
    ]),
    C('Household gods', 'Many families kept small figurines called teraphim, believed to protect the household. Some scholars think holding them could support a claim to the family estate. Rachel stole her father\'s and hid them in a camel saddle.', 'Genesis 31:19, 30–35', [
      M(2, 'Where did Rachel hide Laban\'s household gods?', 'In her camel\'s saddle', ['Under her tent floor', 'In a water jar', 'Inside a grain sack']),
      M(3, 'What were teraphim?', 'Small family idols', ['Tent poles for a shrine', 'Clay tablets of laws', 'Bronze cooking pots']),
      M(2, 'What did Jacob later do with the foreign gods in his household?', 'Buried them under an oak near Shechem', ['Gave them back to Laban in Haran', 'Burned them on the altar at Bethel', 'Sold them to traders going to Egypt']),
    ]),
    C('Hospitality', 'Welcoming strangers was a sacred duty. A host ran to greet travelers, washed their feet, fed them his best, and protected them while they were under his roof, even at great cost.', 'Genesis 18:1–8; 19:1–8', [
      M(1, 'What did Abraham do when three visitors came?', 'Ran to greet them and prepared a big meal', ['Sent them to the well to find water', 'Asked them to pay for a night\'s lodging', 'Told Sarah to send them on their way']),
      M(2, 'What was usually offered to a guest first?', 'Water to wash their feet', ['A gift of silver', 'A cup of strong wine', 'A place to tie a camel']),
      M(3, 'Which New Testament book recalls entertaining angels unaware?', 'Hebrews', ['Romans', 'James', '1 Peter']),
    ]),
    C('Buying a burial cave', 'When Sarah died, Abraham insisted on paying for the cave of Machpelah. The deal was done at the city gate in front of witnesses, with silver weighed out on scales, because coins had not been invented yet. It was Abraham\'s first piece of the Promised Land.', 'Genesis 23', [
      M(1, 'Whom did Abraham buy the cave of Machpelah from?', 'Ephron the Hittite', ['Abimelech of Gerar', 'Melchizedek of Salem', 'Laban the Aramean']),
      M(2, 'How was the silver paid?', 'Weighed out on scales', ['Counted out as coins', 'Promised for next year', 'Traded for sheep']),
      M(3, 'Why did Abraham refuse the cave as a gift?', 'He wanted it legally his, before witnesses', ['He did not trust Hittite food or customs', 'Gifts of land were against Hittite law', 'Sarah had asked him to pay for it']),
    ]),
    C('Egypt in Joseph\'s day', 'Egypt was rich, ancient, and proud. Pharaoh honored Joseph with a signet ring, fine linen, a gold chain, and a chariot. Egyptians would not eat with Hebrews and saw shepherds as detestable, so Jacob\'s family was settled apart in Goshen.', 'Genesis 41:41–45; 43:32; 46:34', [
      M(1, 'Where did Jacob\'s family settle in Egypt?', 'Goshen', ['Thebes', 'Memphis', 'Sinai']),
      M(2, 'Which work did Egyptians find detestable?', 'Shepherding', ['Pottery', 'Fishing', 'Brick-making']),
      M(2, 'What did Pharaoh give Joseph as a sign of authority?', 'His signet ring', ['A golden crown', 'A royal scepter', 'A jeweled sword']),
      M(3, 'How long did the Egyptians mourn for Jacob?', 'Seventy days', ['Seven days', 'Forty years', 'Thirty days']),
    ]),
    C('Bride price', 'A groom\'s family normally gave a bride price or gifts to the bride\'s family. Abraham\'s servant brought jewelry and gifts for Rebekah. Jacob had nothing, so he worked seven years for Rachel, and Laban tricked him into seven more.', 'Genesis 24:53; 29:15–30', [
      M(1, 'How did Jacob pay for Rachel?', 'Seven years of work, then seven more', ['A flock of sheep from his father', 'With gold and silver jewelry for Laban\'s household', 'A share of his future inheritance']),
      M(2, 'What reason did Laban give for switching Leah?', 'The older daughter had to marry first', ['Rachel was too young to be married', 'Leah had been promised to Jacob first', 'Jacob had not finished his seven years']),
    ]),
    C('Job\'s world', 'Job lived in the land of Uz, probably east or southeast of Canaan. Like the patriarchs, his wealth was counted in livestock and servants, and he offered sacrifices himself as head of the family, with no priests or Temple.', 'Job 1:1–5, 13–19', [
      M(2, 'Who offered sacrifices for Job\'s family?', 'Job himself, as head of the family', ['A priest from the tribe of Levi who lived nearby', 'The elders at the city gate', 'His oldest son, as the heir']),
      M(3, 'Which raiders took Job\'s camels?', 'The Chaldeans', ['The Philistines', 'The Egyptians', 'The Moabites']),
    ]),
  ],
  timeline: [
    LK(-3200, 'Writing on clay tablets begins in Sumer', 'Genesis 11:2'),
    LK(-2560, 'The Great Pyramid of Giza is built', 'Genesis 12:10'),
    L(-2100, 'The great ziggurat of Ur is built', 'Genesis 11:31'),
    LK(-2000, 'Abram leaves Ur for Canaan (traditional date)', 'Genesis 12:1–5'),
    L(-1754, 'Hammurabi writes his law code in Babylon', 'Genesis 14:1'),
    L(-1650, 'The Hyksos, foreign kings, take over northern Egypt', 'Exodus 1:8'),
  ],
  groups: [
    G('egyptians', 'Would not eat at the same table as Hebrews', 'Genesis 43:32'),
    G('egyptians', 'Saw every shepherd as detestable', 'Genesis 46:34'),
    G('egyptians', 'Embalmed Jacob and Joseph when they died', 'Genesis 50:2–3, 26'),
    G('canaanites', 'Already lived in the land when Abram arrived', 'Genesis 12:6'),
    G('midianites', 'Traders who sold Joseph into Egypt', 'Genesis 37:28, 36'),
    G('edomites', 'Descended from Esau, Jacob\'s twin', 'Genesis 36:1, 9'),
    G('moabites', 'Descended from Lot\'s older daughter', 'Genesis 19:36–37'),
    G('ammonites', 'Descended from Lot\'s younger daughter', 'Genesis 19:38'),
  ],
  shock: [
    X('Genesis 18:1–8', 'Why does Abraham, an old man, run to strangers and serve them a feast?', 'Hospitality was a sacred duty and a matter of honor', ['He thought they were tax collectors from Egypt', 'He hoped they would buy some of his cattle and goats before leaving', 'Travelers were expected to pay for their meals']),
    X('Genesis 24:2–3', 'Why does Abraham\'s servant swear with his hand under Abraham\'s thigh?', 'It was a solemn oath tied to Abraham\'s family line', ['It was how servants showed they were sorry', 'It was a sign that the servant was now free', 'It was the usual way of greeting an old and trusted family friend']),
    X('Genesis 15:9–10', 'Why does Abram cut animals in half and lay the pieces in rows?', 'It set up a covenant ceremony of walking between them', ['It was the usual way to roast a large feast', 'It was to count how much meat he had to sell at the market in town', 'It was a sacrifice to scare away the vultures']),
    X('Genesis 25:31–34', 'Why is selling a birthright for stew such a big deal?', 'It meant giving up the double inheritance and leadership', ['It meant Esau could never again go out hunting', 'It meant Jacob had to cook for Esau the rest of his life', 'It meant Esau had to leave his father\'s tents for good']),
    X('Genesis 29:25–26', 'How could Laban defend giving Jacob the wrong bride?', 'Local custom said the older daughter married first', ['Brides wore no veils in Haran, so Jacob should have known better', 'Jacob had agreed to marry whichever came first', 'Leah had been betrothed to Jacob since childhood']),
    X('Genesis 23:10–16', 'Why does Abraham haggle in public at the city gate?', 'The gate was where deals were witnessed and made legal', ['The gate was the only place with shade at noon', 'The Hittites would not let a foreigner like him enter their city', 'Abraham wanted to show off his wealth to all']),
    X('Genesis 31:19, 30', 'Why does Laban chase Jacob for days over some small statues?', 'Household gods stood for the family\'s protection and estate', ['They were made of solid gold and worth a fortune', 'They were gifts Laban had promised to give his sons-in-law someday', 'They were needed to perform Leah\'s wedding feast']),
  ],
  finds: [
    A('The ziggurat of Ur', 'Tell el-Muqayyar, southern Iraq', 'Ur, Abram\'s home city, was a great center of moon-god worship', 'Genesis 11:31; Joshua 24:2', -2100, true),
    A('The Code of Hammurabi', 'Susa, Iran (now in the Louvre)', 'Ancient Babylon had laws like "eye for eye," long before Moses', 'Exodus 21:23–25', -1754, true),
    A('The Nuzi tablets', 'Near Kirkuk, Iraq', 'Customs like adopting heirs and surrogate wives, as in Genesis', 'Genesis 16:1–2', -1450),
    A('The Beni Hasan tomb painting', 'Beni Hasan, Egypt', 'Semitic herders in bright robes coming down into Egypt', 'Genesis 37:3; 46:6', -1890),
  ],
};
