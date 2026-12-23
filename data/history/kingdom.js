// History & Culture: Israel's first kings and Solomon's Temple (1 Samuel 8 – 1 Kings 11, 1 Chronicles, Psalms).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'Kings & Solomon\'s Temple', icon: '👑', span: 'Saul, David, Solomon', see: 'united',
  intro: 'Israel asked for a king "like all the nations," and got one, with everything that came with kings: armies, taxes, forced labor, palaces, and royal marriages. David made Jerusalem his capital, and Solomon built the Temple there with cedar and craftsmen from Phoenicia. It was Israel\'s golden age, and the seeds of its split.',
  cards: [
    K('Anointing', 'To anoint was to pour olive oil on someone\'s head to set them apart for God\'s service, especially kings and priests. The Hebrew word for "anointed one" is mashiach, Messiah; in Greek it is Christos. Samuel anointed both Saul and David.', '1 Samuel 10:1; 16:13; Psalms 2:2', [
      M(1, 'What did "anointing" a king involve?', 'Pouring oil on his head', ['Placing a crown on his head', 'Washing his feet with water', 'Giving him a sword and shield']),
      M(1, 'What does "Messiah" mean?', 'Anointed one', ['Son of David', 'Mighty warrior', 'Holy prophet']),
      M(2, 'Who anointed both Saul and David?', 'Samuel', ['Nathan', 'Eli', 'Zadok']),
      M(3, 'What is the Greek word for "anointed one"?', 'Christos', ['Kyrios', 'Logos', 'Soter']),
    ]),
    K('The City of David', 'Jerusalem was a Jebusite fortress that no tribe had taken. David captured it, possibly by sending men up the water shaft, and made it his capital. It sat on the border between Judah and the northern tribes, so it belonged to neither, like a neutral capital.', '2 Samuel 5:6–10; Joshua 15:63', [
      M(1, 'Who held Jerusalem before David took it?', 'The Jebusites', ['The Philistines', 'The Amorites', 'The Hittites']),
      M(2, 'Why was Jerusalem a smart choice of capital?', 'It sat between the tribes and belonged to none', ['It was by far the largest city in all of Canaan', 'It was the only city with a river', 'It was where Abraham was buried']),
      M(3, 'How might David\'s men have gotten into the city?', 'Up the water shaft', ['Through a gate left open', 'By tunneling under the wall', 'Over a bridge of cedar logs']),
    ]),
    K('Solomon\'s Temple', 'Solomon built the Temple in seven years with cedar from Lebanon and craftsmen sent by Hiram of Tyre. Stones were cut at the quarry so no hammer was heard at the site. It had the same plan as the Tabernacle, twice as large, with two bronze pillars at the front named Jachin and Boaz.', '1 Kings 5–8', [
      M(1, 'Which king helped Solomon with cedar and craftsmen?', 'Hiram of Tyre', ['Pharaoh of Egypt', 'Hadad of Edom', 'Ben-Hadad of Damascus']),
      M(2, 'How long did it take to build the Temple?', 'Seven years', ['Forty years', 'Three years', 'Twenty years']),
      M(2, 'Why was no hammer heard at the Temple site?', 'The stones were cut at the quarry first', ['The workers were allowed to use only wooden tools', 'It was built entirely of cedar', 'The work was done at night']),
      M(3, 'What were the two bronze pillars called?', 'Jachin and Boaz', ['Urim and Thummim', 'Hophni and Phinehas', 'Ebal and Gerizim']),
    ]),
    K('The Phoenicians', 'The Phoenicians of Tyre and Sidon were the great sailors and traders of the age. They sold cedar, famous purple dye, and fine crafts, and spread the alphabet around the Mediterranean. Hiram\'s sailors manned Solomon\'s ships to Ophir for gold.', '1 Kings 5:1–12; 9:26–28; Ezekiel 27', [
      M(1, 'What were the Phoenicians best known for?', 'Sailing and trade', ['Farming and herding', 'Building pyramids', 'Horse breeding']),
      M(2, 'What valuable dye did Phoenicia produce?', 'Purple', ['Indigo blue', 'Bright yellow', 'Scarlet red']),
      M(3, 'Where did Solomon\'s ships sail for gold?', 'Ophir', ['Tarshish', 'Sheba', 'Cush']),
    ]),
    C('What kings cost', 'Samuel warned that a king would take sons for his chariots, daughters for his kitchens, the best fields, and a tenth of everything. Solomon\'s 1,400 chariots and 12,000 horses, bought from Egypt and Kue, proved him right, and the Law had warned kings not to multiply horses.', '1 Samuel 8:10–18; 1 Kings 10:26–29; Deuteronomy 17:16–17', [
      M(1, 'Who warned Israel about what a king would take?', 'Samuel', ['Nathan', 'Moses', 'Elijah']),
      M(2, 'What did Deuteronomy warn kings not to multiply?', 'Horses, wives, and gold', ['Priests, temples, and feasts', 'Cities, walls, and towers', 'Sons, servants, and flocks']),
      M(3, 'How many chariots did Solomon have?', '1,400', ['300', '40,000', '12']),
    ]),
    C('Marriage alliances', 'Kings sealed treaties by marrying each other\'s daughters. Solomon married Pharaoh\'s daughter and hundreds of foreign princesses. Pharaoh even gave him the city of Gezer as a wedding gift. But his wives turned his heart to their gods.', '1 Kings 3:1; 9:16; 11:1–8', [
      M(1, 'Why did kings marry foreign princesses?', 'To seal treaties with other nations', ['Because the Law commanded it', 'To learn the languages of foreign lands', 'Because Israelite women refused']),
      M(2, 'What did Pharaoh give Solomon as his daughter\'s dowry?', 'The city of Gezer', ['A fleet of ships', 'The land of Goshen', 'A golden throne']),
      M(2, 'What did Solomon\'s foreign wives lead him to do?', 'Build shrines for their gods', ['Move his capital to Egypt', 'Break his treaty with Tyre', 'Give away half his kingdom']),
    ]),
    C('Music and singers', 'David played the lyre (kinnor) and his music calmed Saul. As king he organized Levite singers and musicians in shifts for worship, with leaders like Asaph, Heman, and Jeduthun. Many psalm titles name them, and give tune or instrument notes.', '1 Samuel 16:23; 1 Chronicles 25:1–8', [
      M(1, 'What instrument did David play for Saul?', 'The lyre', ['The trumpet', 'The flute', 'The drum']),
      M(2, 'Who led the Temple singers with Heman and Jeduthun?', 'Asaph', ['Nathan', 'Gad', 'Abiathar']),
      M(3, 'Which tribe provided the Temple musicians?', 'Levi', ['Judah', 'Benjamin', 'Ephraim']),
    ]),
    C('The Queen of Sheba', 'Sheba was a kingdom in southern Arabia (modern Yemen) that grew rich from the incense and spice trade. Its queen traveled about 1,400 miles by camel caravan with gold, spices, and gems to test Solomon\'s wisdom. Jesus said she would rise up in judgment on his generation.', '1 Kings 10:1–13; Matthew 12:42', [
      M(1, 'Why did the Queen of Sheba visit Solomon?', 'To test his wisdom with hard questions', ['To ask for help against Egypt', 'To arrange a royal marriage for her son', 'To collect a debt from David']),
      M(2, 'What made Sheba rich?', 'The incense and spice trade', ['Silver mines and copper smelting', 'Horses and chariots', 'Fishing and pearls']),
      M(3, 'Where was Sheba?', 'Southern Arabia', ['Northern Egypt', 'Eastern Persia', 'Western Greece']),
    ]),
    C('Forced labor', 'Solomon drafted Israelites in shifts to cut timber in Lebanon and quarry stone, and made the remaining Canaanites permanent laborers. They built the Temple, his palace, and fortified cities like Hazor, Megiddo, and Gezer. After he died, the people begged his son for a lighter yoke.', '1 Kings 5:13–18; 9:15–22; 12:4', [
      M(2, 'Which three cities did Solomon fortify with forced labor?', 'Hazor, Megiddo, and Gezer', ['Dan, Bethel, and Samaria', 'Hebron, Bethlehem, and Tekoa', 'Tyre, Sidon, and Byblos']),
      M(2, 'What did the people ask Solomon\'s son to lighten?', 'The heavy yoke of labor and taxes', ['The number of feasts each year', 'The rules for Temple worship', 'The price of grain sold in the city']),
    ]),
    C('Mourning', 'When someone died, people tore their clothes, put on sackcloth (rough goat-hair cloth), threw dust on their heads, fasted, and wailed loudly. Professional mourners were sometimes hired. David led the mourning for Saul, Jonathan, and Abner.', '2 Samuel 1:11–12; 3:31–35; Jeremiah 9:17', [
      M(1, 'Which was a common sign of mourning?', 'Tearing your clothes', ['Wearing white linen', 'Shaving off your eyebrows', 'Painting your face red']),
      M(2, 'What was sackcloth?', 'Rough cloth made of goat hair', ['Fine linen dyed purple', 'Leather from a sacrificed lamb', 'Silk brought from far lands']),
      M(3, 'Whom did Jeremiah say to call in a time of disaster?', 'The professional mourning women', ['The king\'s royal musicians', 'The Levites with trumpets', 'The elders sitting at every town\'s gate']),
    ]),
    C('Slings and giants', 'A sling was a real weapon of war, not a toy: a skilled slinger could hurl a smooth stone very fast and very accurately. Judges mentions 700 left-handed Benjamites who could sling a stone at a hair. Goliath wore bronze armor and carried a spear like a weaver\'s beam.', '1 Samuel 17:4–7, 40–50; Judges 20:16', [
      M(1, 'What was the sling in David\'s day?', 'A serious weapon used by armies', ['A child\'s toy for scaring birds', 'A tool for throwing seed', 'A strap for carrying water jars']),
      M(2, 'What was special about the Benjamite slingers in Judges?', 'They were left-handed and never missed', ['They used iron balls instead of stones', 'They fought only from horseback', 'They were all over seven feet tall']),
      M(3, 'What was Goliath\'s spear shaft compared to?', 'A weaver\'s beam', ['A ship\'s mast', 'A cedar tree', 'A tent pole']),
    ]),
    C('Moving the ark', 'David first moved the ark to Jerusalem on a new ox cart, the way the Philistines had. When the oxen stumbled, Uzzah touched it and died. The second time, Levites carried it on poles on their shoulders, as the Law said, and David danced before it.', '2 Samuel 6:1–15; 1 Chronicles 15:13–15', [
      M(1, 'What happened when Uzzah touched the ark?', 'He died', ['The ark split in two', 'He was made a priest', 'The oxen ran away']),
      M(2, 'How was the ark supposed to be carried?', 'On poles on the Levites\' shoulders', ['On a new cart pulled by oxen', 'On a golden chariot pulled by white horses', 'On the high priest\'s back alone']),
      M(2, 'What did David do as the ark came into Jerusalem?', 'Danced before the LORD with all his might', ['Sat silently on his throne all day', 'Fasted and wept for seven days', 'Sent it back to Shiloh with the priests']),
    ]),
  ],
  timeline: [
    LK(-1050, 'Saul becomes Israel\'s first king', '1 Samuel 10'),
    LK(-1010, 'David becomes king in Hebron', '2 Samuel 2:1–4'),
    L(-1003, 'David captures Jerusalem and makes it his capital', '2 Samuel 5:6–10'),
    LK(-970, 'Solomon becomes king', '1 Kings 1–2'),
    LK(-966, 'Solomon begins building the Temple', '1 Kings 6:1'),
    L(-959, 'The Temple is finished and dedicated', '1 Kings 6:38; 8'),
    LK(-930, 'The kingdom splits into Israel and Judah', '1 Kings 12'),
  ],
  groups: [
    G('kings', 'Samuel warned they would take a tenth of the flocks and the best fields', '1 Samuel 8:14–17'),
    G('phoenicians', 'Floated cedar logs down the coast for Solomon\'s Temple', '1 Kings 5:8–9'),
    G('philistines', 'Killed Saul and his sons on Mount Gilboa', '1 Samuel 31:1–6'),
    G('ammonites', 'Shaved off half the beards of David\'s messengers', '2 Samuel 10:1–4'),
    G('edomites', 'Hadad, of their royal family, rose up against Solomon', '1 Kings 11:14'),
    G('egyptians', 'Their king gave his daughter and a city to Solomon', '1 Kings 3:1; 9:16'),
    G('prophets', 'Nathan confronted David with a story about a poor man\'s lamb', '2 Samuel 12:1–7'),
    G('amalekites', 'Saul spared their king Agag against God\'s command', '1 Samuel 15:8–9'),
    G('levites', 'Carried the ark on poles when it finally came to Jerusalem', '1 Chronicles 15:15'),
  ],
  shock: [
    X('2 Samuel 10:4–5', 'Why is shaving half a man\'s beard such an outrage?', 'A beard meant honor and manhood; this was public humiliation', ['Beards were needed to keep the messengers warm on long winter journeys', 'It marked the messengers as slaves of the Ammonite king', 'Shaving was allowed only for the priests of Egypt']),
    X('1 Samuel 24:4–6', 'Why does David feel guilty just for cutting Saul\'s robe?', 'The robe stood for the authority of God\'s anointed king', ['The robe was a costly gift Samuel had given to Saul', 'Cutting any cloth on the Sabbath was forbidden by law', 'It meant David would now be forced to marry one of Saul\'s daughters']),
    X('2 Samuel 6:6–7', 'Why does Uzzah die for steadying the ark?', 'It was never to be touched or carted, only carried on poles', ['He had secretly stolen gold from the ark the night before it moved', 'He was a Philistine who had entered the city', 'The oxen trampled him when they stumbled']),
    X('1 Kings 1:33–35', 'Why does it matter that Solomon rides on David\'s own mule?', 'It showed publicly that David had chosen him to be king', ['Mules were the only animals that were allowed inside Jerusalem\'s walls', 'It meant Solomon was going out to war that same day', 'It was a gift Solomon had been promised at his birth']),
    X('1 Kings 2:13–22', 'Why is Solomon furious when Adonijah asks to marry Abishag?', 'Taking the old king\'s woman was a claim to his throne', ['Abishag was already promised to Solomon\'s son', 'Adonijah was a priest and could not marry', 'It broke a peace treaty Solomon had made with the king of Egypt']),
    X('2 Samuel 11:1', 'Why does it say spring is "when kings go out to battle"?', 'The rains had ended, roads were dry, and harvest was near', ['Spring was the only season of the year when the Law allowed war', 'Soldiers were paid only once a year, in the spring', 'Kings had to stay home for feasts all through winter']),
  ],
  finds: [
    A('The Tel Dan Stele', 'Tel Dan, northern Israel', 'An Aramean king boasting of beating "the House of David"', '2 Samuel 7:16; 2 Kings 8:28–29', -840, true),
    A('The Khirbet Qeiyafa fortress', 'Above the Valley of Elah, Israel', 'A walled Judean town from David\'s time, overlooking where he fought Goliath', '1 Samuel 17:1–3', -1000),
    A('The six-chambered gates', 'Hazor, Megiddo, and Gezer', 'Matching city gates at the three cities Solomon fortified (their date is debated)', '1 Kings 9:15', -950),
    A('The Gezer calendar', 'Gezer, Israel', 'A student\'s list of the farming year in early Hebrew letters', 'Ruth 2:23', -925),
  ],
};
