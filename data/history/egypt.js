// History & Culture: Egypt, the Exodus, and the wilderness (Exodus, Numbers, Deuteronomy).
// The Tabernacle, priests, sacrifices, and feasts have their own era (worship.js).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Egypt & the Exodus', icon: '🐍', span: 'Exodus, Numbers, Deuteronomy', see: 'exodus',
  intro: 'Egypt was the superpower of the age: god-kings, giant building projects, and a river that meant life. Israel was enslaved there, then brought out through plagues aimed at Egypt\'s gods. In the desert God made a covenant with them shaped like the treaties great kings made with their peoples.',
  cards: [
    K('Pharaoh', '"Pharaoh" comes from an Egyptian phrase meaning "great house," the palace, and came to mean the king himself. Egyptians saw Pharaoh as a god on earth. Exodus never names the Pharaoh of the oppression or the Exodus, and scholars still debate who he was.', 'Exodus 1:8–11; 5:1–2', [
      M(1, 'What does the title "Pharaoh" originally mean?', 'Great house', ['Son of the sun', 'Lord of the Nile', 'King of kings']),
      M(2, 'How did Egyptians think of Pharaoh?', 'As a god living on earth', ['As a priest chosen by the people', 'As a servant of the high priest', 'As one of several equal rulers']),
      M(2, 'Which store cities did the Hebrews build?', 'Pithom and Rameses', ['Memphis and Thebes', 'Goshen and On', 'Zoan and Migdol']),
      M(3, 'Does Exodus give the name of the Pharaoh of the Exodus?', 'No, it leaves him unnamed', ['Yes, it names him Rameses', 'Yes, it names him Thutmose', 'Yes, it names him Shishak']),
    ]),
    K('Bricks and straw', 'Egypt built with sun-dried mud bricks. Chopped straw mixed into the mud held the bricks together and kept them from cracking. When Pharaoh stopped giving straw but kept the same quota, the work became crushing.', 'Exodus 1:11–14; 5:6–19', [
      M(1, 'What did the Hebrew slaves mostly make?', 'Mud bricks', ['Stone statues', 'Linen cloth', 'Clay pots']),
      M(2, 'Why was straw needed for bricks?', 'It held the mud together so it would not crack', ['It made the bricks lighter to carry up ramps', 'It was burned inside the kiln to bake them', 'It colored the bricks for royal buildings']),
      M(2, 'What changed after Moses first asked Pharaoh to let Israel go?', 'They had to find their own straw for the same quota', ['They were given more food but less rest', 'They were forced to build a new temple for Pharaoh\'s gods', 'Their children were taken to work in the fields']),
    ]),
    K('Judgment on Egypt\'s gods', 'Egypt worshiped many gods tied to nature: the Nile, the sun, frogs, cattle, and Pharaoh himself. God said the plagues were judgment on all the gods of Egypt. The Nile turned to blood, the sun went dark, and Pharaoh\'s own heir died.', 'Exodus 12:12; Numbers 33:4', [
      M(1, 'What did God say the plagues were judging?', 'All the gods of Egypt', ['The Egyptian army', 'The pyramids of Giza', 'The magicians only']),
      M(2, 'Which plague struck at Egypt\'s greatest god, the sun?', 'Three days of darkness', ['Hail mixed with fire', 'Swarms of locusts', 'Boils on people and animals']),
      M(3, 'Why did the death of Pharaoh\'s firstborn strike so deeply?', 'The heir was seen as the next god-king', ['He was the leader of the army', 'He had already been named high priest of the sun god', 'He was the only son Pharaoh had']),
    ]),
    K('Egypt\'s magicians', 'Pharaoh\'s court had magicians and wise men who copied the first signs. Paul names two of them, Jannes and Jambres, from Jewish tradition. The cobra was a symbol of Pharaoh\'s power, worn on his crown, so Aaron\'s staff swallowing theirs sent a message.', 'Exodus 7:8–13; 8:18–19; 2 Timothy 3:8', [
      M(2, 'Which two magicians does Paul name?', 'Jannes and Jambres', ['Hophni and Phinehas', 'Korah and Dathan', 'Eldad and Medad']),
      M(1, 'What happened when the magicians\' staffs became snakes?', 'Aaron\'s staff swallowed theirs', ['Moses\' snake bit Pharaoh\'s hand', 'All the snakes turned back to wood', 'The magicians\' snakes ran away']),
      M(2, 'Which plague could the magicians not copy, saying "this is the finger of God"?', 'Gnats', ['Frogs', 'Blood', 'Flies']),
      M(3, 'What animal on Pharaoh\'s crown symbolized his power?', 'A cobra', ['A falcon', 'A lion', 'A bull']),
    ]),
    C('Raised as an Egyptian', 'Moses was put in a papyrus basket coated with tar and set among the reeds. Pharaoh\'s daughter raised him, and Stephen says he was educated in all the wisdom of the Egyptians. "Moses" sounds like an Egyptian word for "son" as well as a Hebrew word for "drawn out."', 'Exodus 2:1–10; Acts 7:22', [
      M(1, 'What was baby Moses\' basket made of?', 'Papyrus, coated with tar', ['Cedar, covered with gold', 'Reeds, tied with linen', 'Leather, sewn with gut']),
      M(2, 'What does Stephen say Moses learned growing up?', 'All the wisdom of the Egyptians', ['The law of the Hebrew elders', 'The trade of brick-making', 'The language of the Midianites']),
      M(3, 'What does the name Moses mean in Hebrew?', 'Drawn out', ['Gift of God', 'Born of water', 'Prince of Egypt']),
    ]),
    C('The Nile', 'Egypt was a strip of green along the Nile, with desert on both sides. Every year the river flooded and left rich soil behind, so the Nile meant food and life. Pharaoh ordered Hebrew boys thrown into it; later it turned to blood.', 'Exodus 1:22; 7:14–24', [
      M(1, 'Why was the Nile so important to Egypt?', 'Its yearly flood watered and fed the land', ['It was the only road to the Red Sea', 'It kept enemies out with its crocodiles', 'It was where Pharaoh\'s tombs were built']),
      M(2, 'What had Pharaoh ordered done to Hebrew boys in the Nile?', 'Thrown into the river', ['Baptized in its waters', 'Sent fishing in boats', 'Made to carry its water']),
    ]),
    C('A covenant like a king\'s treaty', 'Great kings of the time made treaties with lesser kings: a preamble naming the king, a history of what he had done, the laws, witnesses, and blessings and curses. The covenant at Sinai and the book of Deuteronomy follow this same shape, with God as the great King.', 'Exodus 20:1–17; Deuteronomy 28', [
      M(2, 'How do the Ten Commandments begin, like a king\'s treaty?', 'By naming God and what He had done for them', ['With a list of punishments for breaking them', 'With the names of the twelve tribes', 'With a prayer for rain and harvest']),
      M(3, 'Which book follows the full pattern of an ancient treaty?', 'Deuteronomy', ['Leviticus', 'Numbers', 'Joshua']),
      M(3, 'Why might the law come on two stone tablets?', 'Treaties gave each side a copy', ['One tablet was for each brother', 'The first stone was too small', 'One was for Israel and one for Egypt']),
    ]),
    C('Life in the wilderness', 'Israel lived as a tent camp in the Sinai desert for forty years, arranged by tribe around the Tabernacle. Each morning there was manna, which had to be gathered daily except before the Sabbath. Clothes and sandals did not wear out.', 'Exodus 16; Numbers 2; Deuteronomy 8:2–4', [
      M(1, 'How long did Israel live in the wilderness?', 'Forty years', ['Seven years', 'Twelve years', 'Four hundred years']),
      M(2, 'How were the tribes arranged in camp?', 'Around the Tabernacle, three on each side', ['In a long line behind Moses', 'In a circle around the ark', 'Scattered by family wherever they liked']),
      M(2, 'What happened to manna kept until the next day?', 'It bred worms and stank, except on the Sabbath', ['It turned hard and could be ground into flour', 'It melted into honey in the morning sun', 'It doubled so they could share it']),
    ]),
    C('Desert neighbors', 'Israel met several peoples in the desert. Amalekites attacked the weak and tired at the back of the line. Midian, where Moses had lived, gave him a wife and a wise father-in-law, Jethro. Edom, descended from Esau, refused to let Israel pass.', 'Exodus 17:8–16; 18; Numbers 20:14–21; Deuteronomy 25:17–18', [
      M(1, 'Who was Jethro?', 'Moses\' father-in-law, a priest of Midian', ['Pharaoh\'s chief magician in the palace', 'The leader of the tribe of Levi', 'An Amalekite king who fought Israel']),
      M(2, 'Who refused to let Israel pass through their land?', 'Edom', ['Midian', 'Egypt', 'Gilead']),
      M(2, 'What made the Amalekites\' attack so shameful?', 'They struck the weary at the back', ['They broke a peace treaty they had made with Moses', 'They attacked on the Sabbath', 'They used Egyptian chariots']),
    ]),
    C('Calves and bulls', 'In Egypt and Canaan, bulls and calves were symbols of strength and fertility, linked to gods like Apis in Egypt and Baal in Canaan. When Aaron made a golden calf, he called it the god who brought them out of Egypt. Jeroboam later made the same mistake.', 'Exodus 32:1–8; 1 Kings 12:28', [
      M(1, 'What did Aaron make while Moses was on the mountain?', 'A golden calf', ['A bronze serpent', 'A silver altar', 'A wooden pole']),
      M(2, 'What did bull images stand for in that world?', 'Strength and fertility', ['Peace and rest', 'Wealth and long-distance trade', 'Death and mourning']),
      M(3, 'Which later king set up golden calves at Bethel and Dan?', 'Jeroboam', ['Ahab', 'Rehoboam', 'Manasseh']),
    ]),
    C('A hired seer', 'Balaam was a famous seer from the Euphrates, paid to pronounce curses and blessings. Balak of Moab hired him because people believed such words had real power. Instead God put blessings in his mouth. Balaam\'s name has turned up in an inscription found in Jordan.', 'Numbers 22–24', [
      M(1, 'Which king hired Balaam?', 'Balak of Moab', ['Og of Bashan', 'Sihon of Heshbon', 'Agag of Amalek']),
      M(2, 'Why did Balak want Balaam?', 'He believed a seer\'s curse had real power', ['He needed an experienced general to lead his army', 'He wanted to learn Israel\'s laws', 'Balaam owed him a large debt']),
      M(2, 'What did Balaam end up doing over Israel?', 'Blessing them three times', ['Cursing them seven times', 'Leaving without a word', 'Joining their camp']),
    ]),
    C('Holy ground and bare feet', 'At the burning bush God told Moses to take off his sandals because the ground was holy. In that world going barefoot was a sign of respect and humility, as a servant would be before a master.', 'Exodus 3:1–6; Joshua 5:15', [
      M(1, 'Why did Moses take off his sandals at the bush?', 'He was standing on holy ground', ['The ground was too hot', 'Sandals were not allowed in Midian', 'He wanted to run to the bush']),
      M(2, 'Who else was told to remove his sandals before a holy messenger?', 'Joshua near Jericho', ['Gideon at the winepress', 'Elijah at Horeb', 'Samuel at Shiloh']),
    ]),
  ],
  timeline: [
    LK(-1550, 'Egyptians drive out the Hyksos kings', 'Exodus 1:8'),
    L(-1479, 'Hatshepsut, a woman, rules Egypt as Pharaoh', 'Exodus 2:5'),
    LK(-1446, 'The Exodus, by the date in 1 Kings 6:1', 'Exodus 12:40–41; 1 Kings 6:1'),
    L(-1350, 'Canaanite kings write the Amarna letters to Pharaoh', 'Joshua 10:1–5'),
    L(-1332, 'Tutankhamun becomes Pharaoh as a boy', 'Exodus 1:8'),
    LK(-1279, 'Rameses II begins his long reign', 'Exodus 1:11'),
  ],
  groups: [
    G('egyptians', 'Made Israel gather their own straw but keep the same brick quota', 'Exodus 5:7–8'),
    G('egyptians', 'Gave Israel silver, gold, and clothing as they left', 'Exodus 12:35–36'),
    G('amalekites', 'Fought Israel at Rephidim while Moses held up his hands', 'Exodus 17:8–13'),
    G('midianites', 'Jethro\'s people, where Moses lived for forty years', 'Exodus 2:15–21; Acts 7:29–30'),
    G('moabites', 'Their king hired Balaam to curse Israel', 'Numbers 22:1–6'),
    G('edomites', 'Came out with an army to stop Israel crossing their land', 'Numbers 20:18–21'),
    G('levites', 'Rallied to Moses after the golden calf', 'Exodus 32:26'),
  ],
  shock: [
    X('Exodus 3:5', 'Why must Moses take off his sandals before the burning bush?', 'Bare feet showed humble respect, like a servant\'s', ['The bush\'s fire made leather sandals too dangerous', 'Shepherds were never allowed to wear shoes in Midian', 'He needed to feel the ground to find his way up']),
    X('Exodus 7:10–12', 'Why does it matter that Aaron\'s snake swallows the magicians\' snakes?', 'The cobra stood for Pharaoh\'s power, and it was beaten', ['Snakes were the main food of Egyptian priests', 'It proved Aaron was a better snake charmer than anyone in Egypt', 'It meant the magicians had to leave Egypt']),
    X('Exodus 8:25–26', 'Why won\'t Moses sacrifice to God inside Egypt?', 'Egyptians held some of those animals sacred', ['There was no wood in Egypt to burn on altars', 'Egyptian law banned all sacrifices to any god', 'The Nile had turned to blood and was unclean']),
    X('Exodus 12:35–36', 'Why do the Israelites ask their neighbors for silver and gold?', 'It was like back pay for generations of forced labor', ['They planned to buy food from the desert tribes', 'It was a loan they promised to repay once they reached the desert', 'Egyptians always gave gifts to travelers']),
    X('Exodus 32:4', 'Why would Israel picture God as a calf?', 'Bulls were common symbols of divine power around them', ['Calves were the only animals they had left in camp', 'Moses had once described God to them that way on the mountain', 'It was meant as a peace gift to send back to Pharaoh']),
    X('Numbers 22:5–6', 'Why does a king pay a foreign seer just to say some words?', 'People believed a seer\'s curse could really bring disaster', ['Balaam was also a famous general who could be hired with his army', 'Words of a curse were sold as written charms to carry', 'He secretly wanted Balaam to spy on Israel\'s camp']),
  ],
  finds: [
    A('The tomb painting of Rekhmire', 'Thebes (Luxor), Egypt', 'Foreign slaves making mud bricks under taskmasters with rods', 'Exodus 1:13–14; 5:7', -1450, true),
    A('The Amarna letters', 'Tell el-Amarna, Egypt', 'Canaanite kings begging Pharaoh for help against "Habiru" raiders', 'Joshua 10:1–5', -1350),
    A('The Deir Alla inscription', 'Deir Alla, Jordan', 'A seer named "Balaam son of Beor," remembered outside the Bible', 'Numbers 22:5', -800, true),
    A('The Sinai alphabet inscriptions', 'Serabit el-Khadim, Sinai', 'Some of the earliest alphabet letters, written by Semitic workers', 'Exodus 24:4', -1700),
  ],
};
