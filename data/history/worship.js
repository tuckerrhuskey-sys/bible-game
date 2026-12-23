// History & Culture: the Tabernacle, priests, sacrifices, purity, and holy days (Exodus 25–40, Leviticus, Numbers).
// The Tabernacle pieces and the feasts are in tabernacle.js and feasts.js; this era plays them.
import { K, C, M, G, X, A } from './helpers.js';

export default {
  name: 'Tabernacle, Priests & Sacrifices', icon: '🔥', span: 'Exodus 25–40, Leviticus, Numbers', see: 'exodus',
  topics: ['tabernacle', 'feasts'],
  intro: 'At Sinai God gave Israel a portable sanctuary, a priesthood, five kinds of offerings, laws of clean and unclean, and a calendar of holy days. Leviticus can feel strange today, but it was all about one question: how can a holy God live among His people? Hebrews answers by showing how every part points to Jesus.',
  cards: [
    K('The Tabernacle', 'The Tabernacle was a tent sanctuary that could be taken down and carried. Its courtyard was about 100 by 50 cubits, and inside the tent were the Holy Place and the Most Holy Place. Bezalel and Oholiab led the craftsmen, and God\'s glory filled it when it was finished.', 'Exodus 25:8–9; 31:1–6; 40:34–38', [
      M(1, 'Why did God tell Israel to build the Tabernacle?', 'So He could dwell among them', ['So Moses would have a place to judge', 'To store the spoils from Egypt', 'To show other nations their wealth']),
      M(2, 'Who led the craftsmen who built it?', 'Bezalel and Oholiab', ['Aaron the priest and Hur of Judah', 'Nadab and Abihu', 'Joshua and Caleb']),
      M(2, 'What were the two rooms of the tent?', 'The Holy Place and the Most Holy Place', ['The Outer Court and the Inner Court', 'The Court of Women and of Priests', 'The Treasury Room and the Room of the Ark']),
      M(3, 'About how big was the courtyard?', '100 by 50 cubits', ['30 by 10 cubits', '300 by 50 cubits', '40 by 40 cubits']),
    ]),
    K('Burnt offering', 'The burnt offering was burned completely on the altar, except the skin, which went to the priest. It had to be a male without defect. It stood for atonement and total dedication. A poor family could bring two doves or pigeons instead of a bull or lamb.', 'Leviticus 1; 7:8', [
      M(1, 'What made the burnt offering different?', 'The whole animal was burned on the altar', ['The worshiper\'s family ate most of the meat', 'Only grain and oil were offered', 'It was offered only once a year']),
      M(2, 'What could a poor person bring as a burnt offering?', 'Doves or young pigeons', ['A small jar of olive oil', 'A tenth of a shekel', 'A basket of figs']),
      M(3, 'What part of the burnt offering went to the priest?', 'The skin', ['The right thigh', 'The breast', 'The head']),
    ]),
    K('Grain offering', 'The grain offering was fine flour with oil and frankincense, sometimes baked into cakes. Salt was always added; yeast and honey never were. A handful was burned as a memorial portion, and the rest belonged to the priests.', 'Leviticus 2; 6:14–18', [
      M(1, 'What was a grain offering made of?', 'Fine flour with oil and frankincense', ['Barley mixed with honey and wine', 'Bread baked with yeast and salt', 'Wheat stalks tied with scarlet thread']),
      M(2, 'Which two things could never go in a grain offering?', 'Yeast and honey', ['Salt and oil', 'Oil and incense', 'Flour and salt']),
      M(3, 'What was always added to every grain offering?', 'Salt', ['Wine', 'Blood', 'Myrrh']),
    ]),
    K('Peace offering', 'The peace (or fellowship) offering was a shared meal. The fat was burned for God, the priest received the breast and the right thigh, and the worshiper\'s family ate the rest. It was brought to give thanks, to keep a vow, or simply as a freewill gift.', 'Leviticus 3; 7:11–34', [
      M(1, 'What made the peace offering special?', 'The worshiper shared in eating it', ['It was burned up completely', 'Only the priests themselves could bring it', 'It had to be a red heifer']),
      M(2, 'Which parts went to the priest?', 'The breast and the right thigh', ['The head and the skin of the animal', 'The liver and the two kidneys', 'The front legs and the fat tail']),
      M(2, 'What part of every peace offering belonged to God alone?', 'The fat', ['The skin', 'The bones', 'The heart']),
      M(3, 'Which three reasons could someone bring a peace offering?', 'Thanksgiving, a vow, or a freewill gift', ['A birth, a marriage, or a funeral', 'Sin, guilt, or ritual uncleanness', 'A harvest, the rains, or a new moon feast']),
    ]),
    K('Sin offering', 'The sin offering (also called the purification offering) dealt with unintentional sins and cleansed the sanctuary. The animal depended on who sinned: a bull for the high priest or the whole nation, a male goat for a leader, a female goat or lamb for anyone else, and birds or even flour for the poor.', 'Leviticus 4; 5:7–13', [
      M(1, 'What kind of sins did the sin offering cover?', 'Unintentional sins', ['Only sins of the king', 'Murder and adultery', 'Sins of a whole lifetime']),
      M(2, 'What did a leader bring as a sin offering?', 'A male goat', ['A bull', 'Two doves', 'A ram']),
      M(2, 'What could the very poorest bring as a sin offering?', 'A tenth of an ephah of flour', ['A small bag of salt', 'A jar of wine', 'A handful of barley straw from the field']),
      M(3, 'Where was some of the sin offering\'s blood put?', 'On the horns of the altar', ['On the worshiper\'s doorposts', 'On the high priest\'s turban', 'On the Tabernacle\'s gate']),
    ]),
    K('Guilt offering', 'The guilt offering (or reparation offering) was for wrongs that could be paid back, like cheating someone or misusing holy things. The guilty person repaid what was owed, plus a fifth more, and brought a ram. Isaiah says the Servant\'s life would be made a guilt offering.', 'Leviticus 5:14–6:7; Isaiah 53:10', [
      M(1, 'What animal was brought for a guilt offering?', 'A ram', ['A dove', 'A bull', 'A lamb']),
      M(2, 'How much extra did someone repay with a guilt offering?', 'A fifth (20 percent)', ['Double the amount', 'A tenth (10 percent)', 'Seven times over']),
      M(3, 'Which prophet says the Servant would be a guilt offering?', 'Isaiah', ['Jeremiah', 'Micah', 'Zechariah']),
    ]),
    K('Day of Atonement', 'Once a year, on the tenth day of the seventh month, the high priest entered the Most Holy Place. He wore plain linen, offered a bull for himself, and sprinkled blood on the mercy seat in a cloud of incense. One goat was sacrificed; the other, the scapegoat, carried the people\'s sins into the wilderness.', 'Leviticus 16; Hebrews 9:6–12', [
      M(1, 'How often did the high priest enter the Most Holy Place?', 'Once a year', ['Every Sabbath', 'Every morning', 'Every new moon']),
      M(1, 'What happened to the second goat?', 'It was sent into the wilderness carrying the sins', ['It was given to the high priest\'s family as food', 'It was kept as a sacred animal in the courtyard', 'It was sold to buy olive oil for the lampstand']),
      M(2, 'What did the high priest wear on this day?', 'Plain linen garments', ['His gold and jeweled robes', 'Sackcloth and ashes', 'A purple royal robe']),
      M(3, 'Why did the high priest bring incense into the Most Holy Place?', 'So its cloud covered the mercy seat', ['To cover the smell of the sacrifices', 'Because the lamps had gone out', 'To scare away anything unclean']),
    ]),
    K('Priests and the high priest', 'Only Aaron\'s descendants could be priests. The high priest wore an ephod, a breastpiece with twelve stones for the twelve tribes, the Urim and Thummim for seeking God\'s will, and a gold plate on his turban engraved "Holy to the LORD."', 'Exodus 28; Leviticus 8', [
      M(1, 'Who could serve as priests?', 'Descendants of Aaron', ['Any man from Judah', 'Firstborn sons of every tribe', 'Anyone Moses chose']),
      M(2, 'How many stones were on the high priest\'s breastpiece?', 'Twelve, one for each tribe', ['Seven, one for each day', 'Ten, one per commandment', 'Four, one for each corner']),
      M(2, 'What words were on the gold plate on his turban?', 'Holy to the LORD', ['Son of Aaron', 'Priest forever', 'God is with us']),
      M(3, 'What were the Urim and Thummim used for?', 'Seeking God\'s answer to questions', ['Lighting the lampstand each night', 'Weighing the Temple tax', 'Carrying the ark on a journey']),
    ]),
    C('The Levites', 'The whole tribe of Levi was set apart to serve at the sanctuary instead of Israel\'s firstborn. They received no tribal land, only 48 towns, and lived on the tithes. Kohath\'s clan carried the holy objects, Gershon\'s the curtains, and Merari\'s the frames and posts.', 'Numbers 3–4; 18:21–24; 35:7', [
      M(1, 'What did the Levites get instead of a share of land?', 'The tithes, and towns to live in', ['A share of every army\'s spoils', 'Double portions of manna', 'Gold from the Tabernacle']),
      M(2, 'Which Levite clan carried the ark and holy objects?', 'The Kohathites', ['The Merarites', 'The Gershonites', 'The Korahites']),
      M(3, 'How many towns were given to the Levites?', 'Forty-eight', ['Twelve', 'Six', 'Seventy']),
      M(3, 'Whom were the Levites taken in place of?', 'Israel\'s firstborn sons', ['The elders of each tribe', 'Pharaoh\'s former slaves', 'The twelve spies']),
    ]),
    C('Hands and blood', 'The worshiper pressed a hand on the animal\'s head before it was killed, showing it stood in his place. Leviticus says the life of a creature is in its blood, and God gave blood on the altar to make atonement. That is why Israel must never eat blood.', 'Leviticus 1:4; 17:11–14; Hebrews 9:22', [
      M(1, 'Why did the worshiper lay a hand on the animal?', 'To show it stood in his place', ['To check it had no defects', 'To keep it from running away', 'To bless it before dinner']),
      M(2, 'Why was Israel forbidden to eat blood?', 'The life is in the blood, given for atonement', ['Blood carried disease quickly in the desert heat', 'It was sacred to the gods of Egypt', 'It was saved for dyeing priestly robes']),
      M(3, 'Which New Testament book says without shedding of blood there is no forgiveness?', 'Hebrews', ['Romans', 'Galatians', '1 John']),
    ]),
    C('Clean and unclean', 'Leviticus 11 lists clean animals: land animals that chew the cud and have split hooves, and fish with fins and scales. People also became unclean through childbirth, skin disease, bodily discharges, or touching a dead body. Unclean did not mean sinful; it meant not fit to come near the sanctuary until washed or purified.', 'Leviticus 11–15; Mark 7:18–19', [
      M(1, 'Which land animals were clean to eat?', 'Those that chew the cud and have split hooves', ['Those that eat only grass and leaves', 'Any animal that had been raised on an Israelite farm', 'Animals with four legs and a tail']),
      M(2, 'Which sea creatures were clean?', 'Those with fins and scales', ['Anything caught in a net', 'Only those from fresh water', 'Those with shells']),
      M(2, 'What did being unclean usually mean?', 'Not fit to come near the sanctuary for a time', ['Guilty of a sin that needed to be punished by the elders', 'Sent away from Israel for good', 'Banned from eating any meat at all']),
      M(3, 'In which Gospel does Jesus declare all foods clean?', 'Mark', ['Luke', 'John', 'Matthew']),
    ]),
    C('Skin disease', 'The Hebrew word often translated "leprosy" covered many skin conditions, and even mold in cloth or walls. A priest examined it. A person with it lived outside the camp, tore their clothes, and called out "Unclean!" Cleansing used two birds, cedar, scarlet yarn, and hyssop.', 'Leviticus 13–14; Mark 1:40–44', [
      M(1, 'Who examined skin diseases?', 'A priest', ['A doctor', 'An elder', 'A prophet']),
      M(2, 'What did a person with the disease have to call out?', '"Unclean! Unclean!"', ['"Have mercy on me!"', '"Stay back, Israel!"', '"Holy to the LORD!"']),
      M(2, 'After healing a man, where did Jesus send him?', 'To show himself to the priest', ['To wash in the Pool of Siloam', 'To tell the elders of his village', 'To offer thanks at the Jordan']),
      M(3, 'What was used, along with two birds, in the cleansing ritual?', 'Cedar wood, scarlet yarn, and hyssop', ['Olive oil, salt, and frankincense', 'Myrrh, aloes, and a strip of fine linen', 'Gold, silver, and bronze']),
    ]),
    C('Be holy', 'Leviticus keeps repeating "Be holy, because I am holy." Holiness reached daily life: leaving the edges of fields for the poor and foreigners, giving a tenth of crops and herds, paying workers the same day, and loving your neighbor as yourself.', 'Leviticus 19; 27:30–32; 1 Peter 1:15–16', [
      M(1, 'What does God say again and again in Leviticus?', 'Be holy, because I am holy', ['Fear not, for I am with you', 'Remember the day you left Egypt', 'Choose this day whom you will serve']),
      M(2, 'What were farmers to leave at the edges of their fields?', 'Grain for the poor and the foreigner', ['Stones marking the edges of their family land', 'Ashes from the evening offering', 'A tenth for the king\'s army']),
      M(2, 'Which famous command comes from Leviticus 19?', 'Love your neighbor as yourself', ['Honor your father and mother', 'Love the LORD with all your heart', 'Do not covet your neighbor\'s house']),
      M(3, 'When were hired workers to be paid?', 'The same day, before nightfall', ['At the end of each month, after counting', 'Only after the harvest', 'At the next Sabbath']),
    ]),
    C('The Nazirite vow', 'Any man or woman could take a Nazirite vow, setting themselves apart to God. They drank no wine and ate nothing from grapes, did not cut their hair, and never went near a dead body. Samson and Samuel were set apart from birth; Paul once took a vow and cut his hair at the end.', 'Numbers 6; Judges 13:5; Acts 18:18', [
      M(1, 'What did a Nazirite never cut?', 'Their hair', ['Their nails', 'Their beard only', 'Their robe']),
      M(2, 'Which drink and food did a Nazirite avoid?', 'Wine and anything from grapes', ['Milk and anything from goats', 'Beer and anything from barley', 'Water from any well']),
      M(2, 'Who was a Nazirite from birth?', 'Samson', ['Elijah', 'David', 'Gideon']),
      M(3, 'What did a Nazirite do with their hair when the vow ended?', 'Shaved it and burned it in the offering fire', ['Braided it into a rope for the priests', 'Buried it in a field outside the camp at sunset', 'Gave it to the high priest to keep safe']),
    ]),
    C('Morning and evening', 'Every day a lamb was offered in the morning and another at twilight, with grain and wine, and incense burned at the same times. In the Temple in Jesus\'s day, priests were chosen by lot to burn the incense, which is how Zechariah came to be in the Holy Place.', 'Exodus 29:38–42; 30:7–8; Luke 1:8–11', [
      M(1, 'How often was a lamb offered for the whole nation?', 'Every morning and every evening', ['Once a week, on the Sabbath', 'Only at the three great feasts', 'Whenever the king asked for one']),
      M(2, 'How was Zechariah chosen to burn incense?', 'By lot', ['By the king', 'By his age', 'By a vote']),
      M(3, 'What was offered with the daily lamb?', 'Grain mixed with oil, and wine', ['Honey and milk', 'Salt, and bread baked with yeast', 'Figs and dates']),
    ]),
    C('Strange fire', 'Aaron\'s sons Nadab and Abihu offered unauthorized fire, and fire came out from the LORD and consumed them. God said, "Among those who approach me I will be treated as holy." Right after, priests were forbidden to drink wine or strong drink before serving.', 'Leviticus 10:1–11', [
      M(1, 'Who offered the "strange fire"?', 'Nadab and Abihu', ['Eleazar and Ithamar', 'Hophni and Phinehas', 'Korah and Dathan']),
      M(2, 'What were priests forbidden to do right before serving?', 'Drink wine or strong drink', ['Eat bread or meat', 'Speak to their own families', 'Wash their hands']),
    ]),
    C('Firstborn and the poor family\'s offering', 'Every firstborn son belonged to God and was bought back for five shekels. After a birth the mother brought a lamb and a bird, or two birds if she could not afford a lamb. When Mary and Joseph presented Jesus, they offered two birds.', 'Numbers 18:15–16; Leviticus 12:6–8; Luke 2:22–24', [
      M(2, 'How much was paid to buy back a firstborn son?', 'Five shekels', ['Thirty shekels', 'One talent', 'A tenth of an ephah']),
      M(2, 'What did Mary and Joseph offer when Jesus was presented?', 'Two birds', ['A lamb and a bird', 'A young bull', 'A ram and grain']),
      M(3, 'What does their offering tell us about Mary and Joseph?', 'They were poor', ['They were priests', 'They were Romans', 'They were rich']),
    ]),
    C('The red heifer', 'Touching a dead body made a person unclean for seven days. The ashes of a red heifer burned outside the camp were mixed with water and sprinkled on the third and seventh days to cleanse them. Hebrews points to it as a picture of Christ\'s greater cleansing.', 'Numbers 19; Hebrews 9:13–14', [
      M(2, 'What were the red heifer\'s ashes used for?', 'Cleansing people who had touched a dead body', ['Marking the doorposts at the Passover meal', 'Seasoning the grain offering with salt', 'Dyeing the Tabernacle curtains scarlet']),
      M(3, 'How long did touching a dead body make someone unclean?', 'Seven days', ['One day', 'Forty days', 'Three days']),
    ]),
  ],
  groups: [
    G('priests', 'Ate the breast and right thigh of the peace offerings', 'Leviticus 7:31–34'),
    G('priests', 'Examined skin diseases and declared people clean', 'Leviticus 13:2–3'),
    G('priests', 'Were forbidden to drink wine before going into the Tent', 'Leviticus 10:8–9'),
    G('levites', 'Carried the Tabernacle\'s frames and curtains on the march', 'Numbers 4:24–33'),
    G('levites', 'Received no land, but lived on Israel\'s tithes', 'Numbers 18:21–24'),
    G('levites', 'Were taken in place of Israel\'s firstborn sons', 'Numbers 3:11–13'),
    G('nazirites', 'Let their hair grow and touched nothing from the grapevine', 'Numbers 6:3–5'),
    G('nazirites', 'Must not go near a dead body, even a parent\'s', 'Numbers 6:6–7'),
  ],
  shock: [
    X('Leviticus 1:4', 'Why does the worshiper press a hand on the animal\'s head?', 'It showed the animal stood in his place', ['It calmed the animal before the sacrifice', 'It counted the animal for the priest\'s tax', 'It checked that the animal was healthy']),
    X('Leviticus 16:21–22', 'Why send a perfectly good goat off into the desert?', 'It acted out the people\'s sins being carried far away', ['Goats were sacred and could not be killed', 'It was an offering to the desert tribes', 'It was trained to lead the herds to fresh water in the dry season']),
    X('Leviticus 11:44–45', 'Why would God care whether Israel ate pork or shellfish?', 'The food laws marked Israel as set apart from the nations', ['Pigs and shellfish were far too expensive to buy out in the Sinai desert', 'Egypt had banned those foods for slaves', 'They were saved for the priests alone']),
    X('Leviticus 13:45–46', 'Why must a person with a skin disease cry out "Unclean!"?', 'Uncleanness spread by contact, so others were warned', ['It was a public punishment for a hidden sin they had committed', 'It let the priest find them for treatment', 'It was the only word they were allowed to say']),
    X('Leviticus 12:2–4', 'Why is a new mother called unclean? Did she sin?', 'No: blood and birth made her ritually unclean for a time', ['Yes: having any child required a sin offering', 'No: it was only to give her a long rest from cooking and work', 'Yes: she had broken the law by leaving the camp']),
    X('Luke 2:24', 'Why do Mary and Joseph bring birds instead of a lamb?', 'The Law allowed birds for families too poor for a lamb', ['Lambs were never allowed inside the Temple courts', 'Birds were the offering required for every firstborn boy', 'A lamb was brought only for the birth of a daughter']),
    X('Mark 1:40–42', 'Why are people amazed that Jesus touches a man with leprosy?', 'Touching him should have made Jesus unclean; instead the man was healed', ['Lepers were forbidden by law to speak to any teacher', 'It was the Sabbath, and touching the sick counted as forbidden work under the Law', 'The man was a hated Samaritan as well as a leper']),
  ],
  finds: [
    A('The Ketef Hinnom silver scrolls', 'A burial cave in Jerusalem', 'Tiny silver amulets with the priestly blessing, the oldest Bible text found', 'Numbers 6:24–26', -600, true),
    A('The horned altar of Beersheba', 'Tel Beersheba, Israel', 'A large stone altar with four horns, like the altar\'s design in Exodus', 'Exodus 27:2', -750),
    A('The shrine at Arad', 'Tel Arad, Israel', 'A small Judean shrine with an altar and incense altars, later closed', '2 Kings 18:4', -800),
  ],
};
