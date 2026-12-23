// History & Culture: the divided kingdom and Assyria (1 Kings 12 – 2 Kings 23, the prophets of that time).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Assyria & the Divided Kingdom', icon: '🏹', span: '1 Kings 12 – 2 Kings 23, Isaiah, Amos, Hosea, Jonah', see: 'divided',
  intro: 'After Solomon the kingdom split: Israel in the north, with its capital at Samaria, and Judah in the south, at Jerusalem. Small wars with Aram and Moab gave way to the terror of Assyria, an empire famous for cruelty and mass deportations. Assyria wiped out Israel and nearly took Jerusalem. Many prophets spoke into these years.',
  cards: [
    K('The Assyrian Empire', 'Assyria, based on the upper Tigris with capitals like Nineveh, built the largest empire yet. It ruled by fear: brutal sieges, public cruelty, and moving whole conquered peoples to other lands so they could not rebel. Isaiah calls Assyria the rod of God\'s anger.', 'Isaiah 10:5–7; 2 Kings 15:29', [
      M(1, 'What was Assyria\'s most famous capital?', 'Nineveh', ['Babylon', 'Damascus', 'Susa']),
      M(2, 'How did Assyria keep conquered peoples from rebelling?', 'It moved them to other lands', ['It made them all citizens', 'It let them keep their kings', 'It paid them to stay loyal']),
      M(2, 'What does Isaiah call Assyria?', 'The rod of God\'s anger', ['The hammer of the whole earth', 'The lion of the north', 'The cup of God\'s wrath']),
    ]),
    K('The fall of Samaria', 'In 722 BC Assyria captured Samaria after a three-year siege and carried Israel away. Then it moved people from Babylon and other lands into Samaria. They mixed with the Israelites who were left and worshiped the LORD alongside their own gods. Their descendants became the Samaritans.', '2 Kings 17:5–6, 24–41', [
      M(1, 'What was the capital of the northern kingdom when it fell?', 'Samaria', ['Jerusalem', 'Shechem', 'Dan']),
      M(2, 'How long did the siege of Samaria last?', 'Three years', ['Forty days', 'Seven months', 'Ten years']),
      M(2, 'Who were the Samaritans descended from?', 'Remaining Israelites mixed with resettled foreigners', ['Egyptian slaves who stayed behind in Canaan', 'Philistines who had moved inland from the coast long before', 'Levites who had run away from Jerusalem']),
    ]),
    K('Hezekiah and Sennacherib', 'In 701 BC Sennacherib of Assyria swept through Judah and took Lachish. Hezekiah had cut a tunnel through solid rock to bring the Gihon spring\'s water inside Jerusalem. The Assyrians surrounded the city, but the angel of the LORD struck their camp, and Sennacherib went home.', '2 Kings 18–19; 20:20; 2 Chronicles 32:30', [
      M(1, 'Which Assyrian king attacked Hezekiah\'s Jerusalem?', 'Sennacherib', ['Nebuchadnezzar', 'Shalmaneser', 'Cyrus']),
      M(2, 'Why did Hezekiah dig a tunnel?', 'To bring spring water inside the city walls', ['To escape from the city in secret if it fell', 'To hide the Temple treasures', 'To drain floodwater from the Temple']),
      M(2, 'Which strong Judean city did Sennacherib capture first?', 'Lachish', ['Jericho', 'Bethel', 'Samaria']),
      M(3, 'How many Assyrians did the angel strike down?', '185,000', ['10,000', '3,000', '1 million']),
    ]),
    K('Calves at Dan and Bethel', 'Jeroboam, the first king of the north, feared his people would turn back to Judah if they kept going to Jerusalem\'s Temple. So he set up golden calves at Dan and Bethel, appointed priests who were not Levites, and made his own feast a month later than the one at Jerusalem.', '1 Kings 12:26–33', [
      M(1, 'Where did Jeroboam set up golden calves?', 'Dan and Bethel', ['Samaria and Jezreel', 'Shiloh and Gilgal', 'Hebron and Beersheba']),
      M(2, 'Why did Jeroboam make the calves?', 'To keep his people from going to Jerusalem', ['To thank God for making him king', 'To copy a gift he received from the king of Egypt', 'To mark the borders of his kingdom']),
      M(3, 'What was wrong with Jeroboam\'s priests?', 'They were not Levites', ['They were all from Egypt', 'They were too young', 'They could not read']),
    ]),
    C('Ahab, Jezebel, and Baal', 'King Ahab married Jezebel, daughter of the king of Sidon, and she brought the worship of Baal and hundreds of his prophets into Israel. Ahab built a temple for Baal in Samaria. Elijah\'s showdown on Mount Carmel asked a simple question: who really sends fire and rain?', '1 Kings 16:29–33; 18:17–40', [
      M(1, 'Where was Jezebel from?', 'Sidon', ['Egypt', 'Moab', 'Damascus']),
      M(2, 'Where did Elijah face the prophets of Baal?', 'Mount Carmel', ['Mount Sinai', 'Mount Hermon', 'Mount Zion']),
      M(2, 'Why was a drought such a challenge to Baal worship?', 'Baal was believed to send the rain', ['Baal\'s temple needed water for washing', 'Baal\'s priests were all farmers', 'It stopped Baal\'s ships from sailing']),
    ]),
    C('Aram and Damascus', 'Aram (Syria), ruled from Damascus, was Israel\'s neighbor and frequent enemy, under kings like Ben-Hadad and Hazael. Raids, sieges, and short alliances went back and forth. Naaman, the Aramean general healed in the Jordan, came from this world.', '1 Kings 20; 2 Kings 5; 6:24–25; 8:7–15', [
      M(1, 'What city was Aram\'s capital?', 'Damascus', ['Nineveh', 'Tyre', 'Babylon']),
      M(2, 'Which Aramean general was healed in the Jordan?', 'Naaman', ['Hazael', 'Rezin', 'Ben-Hadad']),
      M(3, 'Whom did Elisha weep over, knowing the harm he would do Israel?', 'Hazael', ['Jehu', 'Naaman', 'Mesha']),
    ]),
    C('Tribute', 'Small kingdoms paid tribute to stay alive. Menahem of Israel paid the Assyrian king Pul 1,000 talents of silver. Hezekiah stripped gold from the Temple doors to pay Sennacherib. Moab\'s king paid Israel 100,000 lambs before he rebelled.', '2 Kings 15:19–20; 18:14–16; 3:4–5', [
      M(1, 'What was tribute?', 'Payment a weak kingdom made to a strong one', ['A tax paid on every offering in the Temple', 'A gift given to guests at a royal wedding', 'Wages paid to foreign soldiers for hire']),
      M(2, 'Where did Hezekiah get gold to pay Sennacherib?', 'From the Temple doors and doorposts', ['From the mines of Ophir', 'From Egypt, as a loan to be repaid', 'From the tribes of the north']),
      M(3, 'Who was Pul?', 'Tiglath-pileser III of Assyria', ['A pharaoh of Egypt\'s last dynasty', 'A prophet hired by the king of Moab', 'A general of Aram from Damascus']),
    ]),
    C('Nineveh and Jonah', 'Nineveh was enormous, "a three days\' walk" to cover. Assyria\'s cruelty explains why Jonah ran the other way: he feared God would forgive his enemies. A century later, Nahum announced Nineveh\'s fall, which came in 612 BC.', 'Jonah 1:1–3; 3:3; 4:2; Nahum 3:1–7', [
      M(1, 'Why did Jonah run from going to Nineveh?', 'He feared God would forgive his enemies', ['He was afraid of the long desert road', 'He did not know where Nineveh was', 'He had family in Tarshish to visit']),
      M(2, 'Which prophet announced Nineveh\'s fall?', 'Nahum', ['Hosea', 'Joel', 'Haggai']),
      M(3, 'When did Nineveh fall?', '612 BC', ['722 BC', '586 BC', '539 BC']),
    ]),
    C('Siege warfare', 'Assyria was expert at sieges: earth ramps up to the walls, battering rams on wheels, archers behind shields, and terror tactics. Its officers shouted threats at the people on the walls in their own language. Cities without water inside their walls rarely lasted.', '2 Kings 18:17–35; Isaiah 37:33', [
      M(1, 'What did attackers build up to reach a city\'s walls?', 'Earth siege ramps', ['Wooden ladders only', 'Stone bridges', 'Underground rivers']),
      M(2, 'Why did the Assyrian officer shout in Hebrew?', 'So the people on the wall would hear and be afraid', ['Because he could not speak any other language at all', 'Because Hezekiah had asked him to', 'Because the Law required Hebrew in Jerusalem']),
    ]),
    C('Rich and poor in Samaria', 'Under Jeroboam II, Israel grew wealthy. The rich had winter and summer houses, beds inlaid with ivory, and feasts with wine by the bowlful, while the poor were sold for a pair of sandals. Amos called the wealthy women "cows of Bashan."', 'Amos 2:6; 3:15; 4:1; 6:4–6', [
      M(1, 'Which prophet condemned the luxury of Samaria\'s rich?', 'Amos', ['Jonah', 'Obadiah', 'Nahum']),
      M(2, 'What did the rich lie on, according to Amos?', 'Beds inlaid with ivory', ['Mats woven from reeds', 'Cushions of purple silk', 'Couches of solid gold']),
      M(3, 'What were the poor sold for, according to Amos?', 'A pair of sandals', ['A loaf of bread', 'A jar of wine', 'A single lamb']),
    ]),
    C('Moab rebels', 'Moab, east of the Dead Sea, was a land of sheep. Its king Mesha paid Israel heavy tribute in lambs and wool, then rebelled when Ahab died. When losing, he sacrificed his son on the city wall, and the Israelites withdrew. Mesha\'s own victory stone has been found.', '2 Kings 3:4–27', [
      M(1, 'What did Moab mostly pay Israel in tribute?', 'Lambs and wool', ['Gold and silver', 'Grain and oil', 'Horses and chariots']),
      M(2, 'What did Moab\'s king do when he was losing?', 'Sacrificed his son on the wall', ['Surrendered his crown to Israel', 'Fled across the Dead Sea', 'Asked Elisha to pray for him']),
    ]),
    C('Josiah\'s reform', 'As Assyria weakened, young King Josiah repaired the Temple, where the Book of the Law was found. He tore down high places from Bethel to Beersheba, smashed idols, and held a great Passover. He died at Megiddo trying to stop Pharaoh Neco.', '2 Kings 22–23', [
      M(1, 'What was found while Josiah repaired the Temple?', 'The Book of the Law', ['The ark of the covenant', 'Solomon\'s crown', 'A hidden treasure of gold']),
      M(2, 'How did Josiah die?', 'In battle against Pharaoh Neco at Megiddo', ['Of old age in his palace in Jerusalem', 'As a prisoner carried off to Babylon', 'Murdered in a plot by his own palace servants']),
      M(3, 'Which great feast did Josiah restore?', 'Passover', ['Tabernacles', 'Purim', 'Dedication']),
    ]),
  ],
  timeline: [
    L(-925, 'Pharaoh Shishak raids Judah and takes Temple treasure', '1 Kings 14:25–26'),
    L(-853, 'Ahab joins kings fighting Assyria at Qarqar', '1 Kings 22:1'),
    L(-841, 'Jehu pays tribute to Shalmaneser III', '2 Kings 10'),
    LK(-745, 'Tiglath-pileser III makes Assyria an empire', '2 Kings 15:19, 29'),
    LK(-722, 'Samaria falls and Israel is carried away', '2 Kings 17:5–6'),
    LK(-701, 'Sennacherib attacks Judah and surrounds Jerusalem', '2 Kings 18:13'),
    L(-622, 'The Book of the Law is found under Josiah', '2 Kings 22:8'),
    LK(-612, 'Nineveh falls to the Babylonians and Medes', 'Nahum 3:7'),
    L(-609, 'Josiah is killed at Megiddo by Pharaoh Neco', '2 Kings 23:29'),
  ],
  groups: [
    G('assyrians', 'Moved Israel out and settled foreigners in Samaria', '2 Kings 17:6, 24'),
    G('assyrians', 'Their field commander shouted threats at Jerusalem\'s wall', '2 Kings 18:17–28'),
    G('arameans', 'Their army besieged Samaria until a donkey\'s head cost 80 shekels', '2 Kings 6:24–25'),
    G('arameans', 'Their commander Naaman washed seven times in the Jordan', '2 Kings 5:1, 14'),
    G('moabites', 'Paid Israel 100,000 lambs a year, then rebelled', '2 Kings 3:4–5'),
    G('phoenicians', 'Jezebel was a princess of their city Sidon', '1 Kings 16:31'),
    G('egyptians', 'Their king Shishak carried off Solomon\'s gold shields', '1 Kings 14:25–26'),
    G('edomites', 'Broke away from Judah and set up their own king', '2 Kings 8:20'),
    G('prophets', 'Groups of them lived and ate together under Elisha', '2 Kings 4:38; 6:1–2'),
  ],
  shock: [
    X('2 Kings 18:26–28', 'Why do Hezekiah\'s officials beg the Assyrian to speak Aramaic?', 'Aramaic was for diplomats; Hebrew let the whole wall hear', ['Aramaic was much easier for old men to hear clearly', 'Hebrew was only allowed to be spoken inside the Temple courts', 'They hoped to trick him into signing a new treaty']),
    X('2 Kings 17:24–27', 'Why do the new settlers ask to be taught "the god of the land"?', 'People believed each god ruled his own territory', ['They wanted to become Levites and get tithes', 'The Assyrian king wanted them to rebuild Jerusalem', 'They thought it would bring rain for their crops']),
    X('2 Kings 5:17', 'Why does Naaman carry two mule-loads of dirt home?', 'He thought he needed Israel\'s soil to worship its God', ['He wanted to plant an Israelite garden back home in Damascus', 'The dirt was meant to be a cure for his skin', 'It was the payment that Elisha had asked him for']),
    X('1 Kings 21:1–3', 'Why won\'t Naboth sell his vineyard even to the king?', 'Family land was a God-given inheritance, not to be sold', ['The king had offered him far too low a price', 'The vineyard had been promised to the Temple', 'Naboth was secretly hoping to sell it to Jezebel for more money']),
    X('1 Kings 18:27', 'Why does Elijah joke that Baal might be asleep or traveling?', 'Stories about Baal told of him sleeping, traveling, even dying', ['Baal\'s statue had just been carried off by Assyria', 'The prophets of Baal had all fallen asleep beside the altar by noon', 'Baal\'s yearly feast had ended the day before']),
    X('2 Kings 3:26–27', 'Why does Israel pull back after Moab\'s king sacrifices his son?', 'The horror of it shook the battle, and Israel withdrew', ['Moab had surrendered and agreed to pay all of its debts to Israel', 'Elisha had told them to leave at once', 'Their water supply in the desert had run out']),
  ],
  finds: [
    A('The Black Obelisk of Shalmaneser III', 'Nimrud, Iraq', 'Jehu, king of Israel (or his envoy), bowing to the Assyrian king', '2 Kings 10:30–34', -841, true),
    A('Sennacherib\'s Prism', 'Nineveh, Iraq', 'Sennacherib boasting he shut Hezekiah up "like a bird in a cage," with no claim of taking the city', '2 Kings 18:13; 19:35–36', -690, true),
    A('The Lachish reliefs', 'Sennacherib\'s palace, Nineveh', 'Carved panels of Assyria\'s siege of Lachish, ramps and all', '2 Kings 18:14', -700),
    A('The Siloam inscription', 'Hezekiah\'s Tunnel, Jerusalem', 'Workers\' carving about the moment the two tunnel crews met', '2 Kings 20:20', -701, true),
    A('The Mesha Stele', 'Dhiban, Jordan', 'Moab\'s king boasting of breaking free from Israel, naming Omri', '2 Kings 3:4–5', -840),
    A('The Samaria ivories', 'Samaria, Israel', 'Carved ivory panels from the furniture of Israel\'s capital', '1 Kings 22:39; Amos 6:4', -850),
    A('Hezekiah\'s seal impression', 'The Ophel, Jerusalem', 'A clay seal reading "Hezekiah son of Ahaz, king of Judah"', '2 Kings 18:1', -700),
  ],
};
