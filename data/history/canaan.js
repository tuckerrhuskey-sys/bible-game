// History & Culture: Canaan, the conquest, and the judges (Joshua, Judges, Ruth, 1 Samuel 1–7).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Canaan & the Judges', icon: '🌾', span: 'Joshua, Judges, Ruth, 1 Samuel 1–7', see: 'judges',
  intro: 'Canaan was a patchwork of small walled city-states, each with its own king and its own gods, above all Baal the storm god. Israel settled as farming tribes with no king, while Philistines from across the sea held the coast and the iron. Village life ran on harvests, family land, and justice at the town gate.',
  cards: [
    K('Baal and Asherah', 'Baal was the Canaanite storm god, believed to bring the rain that crops depended on. Asherah was a mother goddess, worshiped at wooden poles. Farmers worried about rain were tempted to worship them on hilltop "high places," and Israel kept falling into it.', 'Judges 2:11–13; 6:25–32', [
      M(1, 'What was Baal believed to control?', 'Storms and rain', ['The sea and ships', 'War and death', 'The sun and moon']),
      M(2, 'What did Gideon tear down at his father\'s house?', 'An altar to Baal and an Asherah pole', ['A golden calf and a tent shrine', 'A statue of Dagon and its temple', 'A Philistine watchtower and its gate']),
      M(2, 'Why was Baal worship so tempting to Israelite farmers?', 'They depended on rain for their crops', ['Baal\'s priests handed out free grain each week', 'It was required by Egyptian law', 'It let them skip the Sabbath']),
      M(3, 'What were "high places"?', 'Hilltop worship sites', ['Watchtowers on city walls', 'Thrones in a king\'s palace', 'Caves where prophets hid']),
    ]),
    K('City-states and tells', 'Canaan had no single ruler. It was dozens of small kingdoms, each a walled town with fields around it. Joshua 12 lists 31 kings defeated. Towns were rebuilt on the same spot for centuries, making mounds called tells that archaeologists dig through layer by layer.', 'Joshua 12:7–24; 11:13', [
      M(1, 'How was Canaan ruled before Israel came?', 'By many small city-kings', ['By one king in Jerusalem', 'By Egyptian generals alone', 'By wandering tribal chiefs']),
      M(2, 'How many kings does Joshua 12 list as defeated?', 'Thirty-one', ['Seven', 'Twelve', 'Seventy']),
      M(3, 'What is a "tell"?', 'A mound built up by layers of old towns', ['A stone marker set up to show a tribe\'s border', 'A tower for spotting enemy armies', 'A cave used to store grain']),
    ]),
    K('The Philistines', 'The Philistines were "Sea Peoples" who came from the Aegean area (the Bible says Caphtor, likely Crete) and settled the southern coast. They had five cities, Gaza, Ashkelon, Ashdod, Gath, and Ekron, worshiped Dagon, and kept Israel from making iron weapons.', 'Judges 16:23; 1 Samuel 13:19–22; Amos 9:7', [
      M(1, 'Which god did the Philistines worship?', 'Dagon', ['Chemosh', 'Molech', 'Marduk']),
      M(2, 'Which list gives the five Philistine cities?', 'Gaza, Ashkelon, Ashdod, Gath, Ekron', ['Tyre, Sidon, Byblos, Arvad, Sarepta', 'Jericho, Ai, Hazor, Lachish, Gezer', 'Dan, Bethel, Shechem, Hebron, Gibeah']),
      M(2, 'Why did Israelites go to the Philistines to sharpen tools?', 'The Philistines kept all the blacksmiths', ['Israel\'s law banned working with iron', 'The Philistines were famous for honesty', 'Israel had no grinding stones of its own']),
      M(3, 'Where does Amos say the Philistines came from?', 'Caphtor', ['Ur', 'Kittim', 'Ophir']),
    ]),
    K('Justice at the gate', 'A town\'s gate was its courtroom, market, and meeting place. The elders sat there to hear cases and witness deals. Boaz went to the gate to settle who would redeem Naomi\'s land, with ten elders as witnesses.', 'Ruth 4:1–11; Deuteronomy 21:18–21', [
      M(1, 'Where did Boaz go to settle the matter of Ruth?', 'The town gate', ['The threshing floor', 'The Tabernacle', 'Naomi\'s house']),
      M(2, 'How many elders witnessed Boaz\'s deal?', 'Ten', ['Two', 'Twelve', 'Seventy']),
      M(2, 'Who sat at the gate to judge cases?', 'The town elders', ['The priests from Shiloh', 'The local king\'s soldiers', 'Traveling prophets']),
    ]),
    C('The kinsman-redeemer', 'A close male relative, the go\'el, had the duty to buy back family land that had been sold, to redeem a relative sold into slavery, and to avenge a murdered family member. Boaz acted as redeemer for Naomi and Ruth.', 'Leviticus 25:25, 47–49; Ruth 3:9–13; 4:1–10', [
      M(1, 'Who acted as kinsman-redeemer in Ruth?', 'Boaz', ['Elimelech', 'Obed', 'Mahlon']),
      M(2, 'Which was NOT a duty of the kinsman-redeemer?', 'Serving as priest for the family', ['Buying back family land', 'Redeeming a relative from slavery', 'Avenging a family member\'s death']),
      M(3, 'Why did the nearer relative refuse to redeem?', 'Marrying Ruth would endanger his own inheritance', ['He was too poor to buy the field from Naomi', 'Ruth was a Moabite, and he served as a priest', 'He was already promised to marry Ruth\'s sister']),
    ]),
    C('Levirate marriage', 'If a man died childless, his brother was to marry the widow so the first son would carry on the dead man\'s name and land. A brother who refused had his sandal pulled off in front of the elders. The same idea lies behind Tamar\'s story and the marriage of Ruth.', 'Deuteronomy 25:5–10; Genesis 38; Ruth 4:5', [
      M(2, 'What was the purpose of levirate marriage?', 'To give a dead man an heir to carry his name', ['To join two tribes together in peace', 'To find a husband for every older widow', 'To keep a family\'s land out of the king\'s hands']),
      M(2, 'What happened to a brother who refused?', 'His sandal was pulled off before the elders', ['He was fined thirty shekels of silver at the gate', 'He was sent out of the camp for a week', 'He lost his share of the family flocks']),
      M(3, 'Which Sadducee question to Jesus was about this law?', 'Whose wife a widow of seven brothers would be', ['Whether it was right to pay taxes to Caesar', 'Which commandment in the Law was the greatest', 'Who exactly counted as his neighbor in the Law']),
    ]),
    C('Gleaning', 'Harvesters were to leave the edges of the field and anything they dropped, so the poor, the foreigner, the widow, and the orphan could glean. Ruth gleaned in Boaz\'s field from the barley harvest through the wheat harvest, roughly April to June.', 'Leviticus 19:9–10; Deuteronomy 24:19–22; Ruth 2', [
      M(1, 'What was gleaning?', 'Gathering leftover grain after harvesters', ['Measuring grain at the city gate', 'Separating the wheat from the chaff in the wind', 'Planting seed in the autumn rains']),
      M(2, 'Who were gleanings left for?', 'The poor, foreigners, widows, and orphans', ['The priests and the Levites alone', 'The king\'s soldiers out on the march', 'Travelers who were on their way to the feasts']),
      M(3, 'Which harvests did Ruth glean through?', 'Barley and then wheat', ['Olives and then grapes', 'Figs and then dates', 'Wheat and then flax']),
    ]),
    C('The threshing floor', 'Grain was threshed on a flat, hard place, often on a hill. In the evening breeze it was tossed in the air so the wind blew the chaff away, and owners slept beside the pile to guard it. That is where Ruth went to Boaz. Gideon, hiding from raiders, threshed in a winepress.', 'Ruth 3:2–7; Judges 6:11', [
      M(2, 'Why was winnowing done in the evening?', 'The breeze blew the chaff away', ['It was too hot to work at noon', 'The Law said grain was holy at night', 'Workers needed lamps to see it']),
      M(2, 'Why did Gideon thresh wheat in a winepress?', 'To hide it from the Midianites', ['Because his threshing floor had flooded', 'Because his father was a winemaker', 'Because an angel told him to']),
      M(3, 'Why did Boaz sleep at the threshing floor?', 'To guard his grain', ['To keep a vow he had made', 'Because his house was full', 'To avoid the city gate']),
    ]),
    C('Cities of refuge', 'Six towns were cities of refuge, three on each side of the Jordan. Someone who killed a person by accident could flee there from the "avenger of blood," a relative bound to take revenge. He stayed safe until the high priest died.', 'Numbers 35:9–28; Joshua 20', [
      M(1, 'Who could flee to a city of refuge?', 'Someone who killed a person by accident', ['A slave who had escaped his master', 'Anyone who owed a large debt they could not pay', 'A soldier who had deserted the army']),
      M(2, 'How many cities of refuge were there?', 'Six', ['Three', 'Twelve', 'Forty-eight']),
      M(3, 'When could the person safely go home?', 'After the high priest died', ['After seven years had passed', 'After paying the family silver', 'After the next Jubilee year']),
    ]),
    C('The family\'s land', 'Joshua divided Canaan among the tribes by lot, and each family\'s land was meant to stay with it for good. God said the land was His and Israel were tenants. Land could be sold only until the Jubilee, when it went back to the family.', 'Joshua 14:1–2; Leviticus 25:23–28; 1 Kings 21:3', [
      M(1, 'How was the land divided among the tribes?', 'By casting lots', ['By the size of each army', 'By who arrived first', 'By the elders\' vote']),
      M(2, 'What did God say about the land?', 'It was His; Israel were like tenants', ['It belonged to whoever farmed it', 'It belonged to the high priest', 'It could be sold to anyone forever']),
      M(3, 'Which man later refused to sell his family vineyard to a king?', 'Naboth', ['Nabal', 'Boaz', 'Achan']),
    ]),
    C('Houses and roofs', 'A typical Israelite house had a courtyard and pillared rooms, animals on the ground floor, and the family sleeping upstairs. Flat roofs were used for drying crops, sleeping in summer, and even prayer. Rahab hid the spies under stalks of flax drying on her roof.', 'Joshua 2:6; Deuteronomy 22:8; Acts 10:9', [
      M(1, 'Where did Rahab hide the spies?', 'Under flax on her roof', ['In a well behind her house', 'Inside a large clay jar', 'In a cave outside the city']),
      M(2, 'Why did the Law require a railing around a roof?', 'People used flat roofs, so they might fall', ['To keep birds off the drying grain', 'To mark the house as Israelite', 'To hold up a family\'s tent there in summer']),
      M(2, 'Where did Peter pray when he saw the vision of the sheet?', 'On a flat roof', ['In a synagogue', 'By the sea', 'In the Temple']),
    ]),
    C('What a judge was', 'The judges were mostly deliverers, tribal leaders God raised up to rescue Israel from enemies, not mainly courtroom judges. The book repeats a cycle: Israel sins, is oppressed, cries out, and God sends a deliverer. It ends, "In those days there was no king; everyone did what was right in his own eyes."', 'Judges 2:16–19; 21:25', [
      M(1, 'What was the main job of most judges?', 'Rescuing Israel from enemies', ['Running the Temple in Jerusalem', 'Writing down the Law of Moses', 'Collecting taxes for the king']),
      M(2, 'What repeating cycle does Judges show?', 'Sin, oppression, crying out, rescue', ['War, victory, feast, rest', 'Famine, travel, return, harvest', 'Birth, blessing, marriage, death']),
      M(2, 'How does the book of Judges end?', 'Everyone did what was right in his own eyes', ['Israel finally drove out every last one of its enemies', 'Samuel anointed David as king', 'The Tabernacle moved to Jerusalem']),
    ]),
    C('Shiloh and the ark', 'Once Israel settled, the Tabernacle was set up at Shiloh, where Eli served as priest and Samuel grew up. Israel carried the ark into battle like a good-luck charm, and the Philistines captured it. Plagues followed it from town to town until it was sent back.', 'Joshua 18:1; 1 Samuel 1–6', [
      M(1, 'Where did the Tabernacle stand in Eli\'s day?', 'Shiloh', ['Jerusalem', 'Bethel', 'Gilgal']),
      M(2, 'What happened when Israel took the ark into battle?', 'The Philistines captured it', ['The Philistines fled in terror', 'The walls of the city fell', 'The sun stood still all day']),
      M(3, 'What happened to Dagon\'s statue beside the ark?', 'It fell face down and broke', ['It began to glow with fire', 'It turned to face the wall', 'It was carried off by birds']),
    ]),
  ],
  timeline: [
    LK(-1406, 'Joshua leads Israel into Canaan (early date)', 'Joshua 3–4'),
    LK(-1208, 'Pharaoh Merneptah boasts of defeating "Israel"', 'Judges 1:1'),
    L(-1177, 'Rameses III fights off the Sea Peoples', 'Amos 9:7'),
    L(-1150, 'The Philistines settle on Canaan\'s southern coast', 'Judges 13:1'),
    L(-1050, 'The Philistines capture the ark at Ebenezer', '1 Samuel 4'),
  ],
  groups: [
    G('canaanites', 'Worshiped Baal and Asherah at high places', 'Judges 2:11–13'),
    G('philistines', 'Celebrated Samson\'s capture in the temple of Dagon', 'Judges 16:23'),
    G('philistines', 'Let no blacksmith work in Israel', '1 Samuel 13:19'),
    G('moabites', 'Their king Eglon ruled Israel for eighteen years', 'Judges 3:12–14'),
    G('ammonites', 'Fought Jephthah over land east of the Jordan', 'Judges 11:4–13'),
    G('midianites', 'Swarmed in with camels like locusts at harvest time', 'Judges 6:1–5'),
    G('judges', 'Were raised up by God to save Israel from raiders', 'Judges 2:16'),
    G('elders', 'Sat at the gate as witnesses when Boaz redeemed Naomi\'s land', 'Ruth 4:2, 9'),
  ],
  shock: [
    X('Ruth 4:7–8', 'Why does the relative take off his sandal and give it to Boaz?', 'It was the custom for sealing a transfer of property', ['It meant he was too poor to buy Naomi\'s field', 'It was meant as an insult to Ruth for being a foreign Moabite', 'It meant he was leaving Bethlehem for good']),
    X('Ruth 3:7–9', 'What is Ruth asking when she says "Spread your garment over me"?', 'For Boaz to marry and protect her as redeemer', ['For a blanket against the cold night air', 'For a share of his barley harvest to take home to Naomi', 'For permission to glean in his field again']),
    X('Judges 6:11', 'Why is Gideon threshing wheat inside a winepress?', 'To hide his grain from raiders instead of using an open hill', ['Winepresses had the smoothest floors for threshing grain', 'The Law said that wheat must always be threshed below ground level', 'His family had no oxen left to pull a threshing sledge']),
    X('Joshua 2:6', 'Why is there flax piled on Rahab\'s roof?', 'Flat roofs were used for drying crops', ['Flax was used to fireproof the roof', 'It was stored there to sell to soldiers', 'It was a signal to the spies']),
    X('1 Samuel 4:3', 'Why does Israel bring the ark onto the battlefield?', 'They treated it like a charm to force God to help', ['The priests needed it for a battle sacrifice', 'The Law of Moses said the ark must lead the army into every war', 'They planned to hand it over for peace']),
    X('Joshua 20:3', 'Why does someone who killed by accident need a special city to run to?', 'A relative was bound by custom to avenge the death', ['Accidents were punished by the city king', 'Only those cities had doctors and priests', 'He had to pay a large fine there to the Levites who ran the city']),
  ],
  finds: [
    A('The Merneptah Stele', 'Thebes (Luxor), Egypt', 'The oldest mention of "Israel" outside the Bible, as a people in Canaan', 'Judges 1:1', -1208, true),
    A('The Ugarit tablets', 'Ras Shamra, Syria', 'Canaanite stories of Baal and El, the gods Israel was tempted to serve', 'Judges 2:11–13', -1300, true),
    A('The Philistine temple at Tell Qasile', 'Tel Aviv, Israel', 'A Philistine temple whose roof rested on two central pillars', 'Judges 16:25–30', -1100),
    A('The Ekron inscription', 'Tel Miqne, Israel', 'A temple dedication naming Ekron and its kings, one of the Philistine five cities', '1 Samuel 5:10', -675),
  ],
};
