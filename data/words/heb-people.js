// Hebrew: people, the body, and the inner life.
import { K, W, U } from './helpers.js';

export default {
  name: 'People & the Inner Life', icon: '🫀', lang: 'heb',
  intro: 'Hebrew thinks about people as whole beings. The "soul" is your whole living self, the "heart" is where you think and decide, and the same word means spirit, wind, and breath. This set also covers the words for the roles people play: king, prophet, servant, and the people of God.',
  words: [
    K('אָדָם', 'adam', 'ah-DAHM', 'human being, mankind', ['man', 'mankind'], 'Sounds like adamah, "ground": humans are made from the earth. It is also the first man\'s name.', [U('Genesis 1:27', 'So God created [man] in his own image'), U('Genesis 2:7', 'formed the [man] of dust from the ground')]),
    W('אִישׁ', 'ish', 'EESH', 'man, husband', ['man', 'Man', 'husband'], 'A man or husband. Adam makes a wordplay: ishah (woman) was taken out of ish (man).', [U('Genesis 2:23', 'because she was taken out of [Man]'), U('Psalms 1:1', 'Blessed is the [man] who walks not in the counsel of the wicked')]),
    W('אִשָּׁה', 'ishah', 'ee-SHAH', 'woman, wife', ['woman', 'Woman', 'wife'], 'Adam named her ishah because she came from ish, man.', [U('Genesis 2:23', 'she shall be called [Woman]'), U('Proverbs 31:10', 'An excellent [wife] who can find?')]),
    K('נֶפֶשׁ', 'nephesh', 'NEH-fesh', 'soul, life, the whole living person', ['soul', 'life', 'creature'], 'Not a ghostly part inside you, but your whole living self: throat, breath, appetite, and all.', [U('Genesis 2:7', 'the man became a living [creature]'), U('Deuteronomy 6:5', 'with all your heart and with all your [soul]'), U('Psalms 103:1', 'Bless the LORD, O my [soul]')]),
    K('רוּחַ', 'ruach', 'ROO-akh', 'spirit, wind, breath', ['Spirit', 'spirit', 'wind', 'winds', 'breath'], 'One word for wind, breath, and spirit. Ezekiel\'s valley of dry bones plays on all three.', [U('Genesis 1:2', 'the [Spirit] of God was hovering over the face of the waters'), U('Ezekiel 37:9', 'Come from the four [winds], O breath')]),
    W('נְשָׁמָה', 'neshamah', 'neh-shah-MAH', 'breath (of life)', ['breath'], 'The breath God breathed into Adam\'s nostrils.', [U('Genesis 2:7', 'breathed into his nostrils the [breath] of life')]),
    K('לֵב', 'lev', 'LAYV', 'heart (mind, will, inner self)', ['heart'], 'In Hebrew thinking, the heart is where you think and decide, not only where you feel.', [U('Deuteronomy 6:5', 'love the LORD your God with all your [heart]'), U('1 Samuel 16:7', 'the LORD looks on the [heart]')]),
    W('בָּשָׂר', 'basar', 'bah-SAHR', 'flesh, body, mankind', ['flesh'], 'Flesh, the body, or humanity in its weakness.', [U('Genesis 2:24', 'they shall become one [flesh]'), U('Isaiah 40:6', 'All [flesh] is grass')]),
    W('דָּם', 'dam', 'DAHM', 'blood', ['blood'], 'Blood stands for life, which is why it was used to make atonement.', [U('Leviticus 17:11', 'the life of the flesh is in the [blood]'), U('Exodus 12:13', 'when I see the [blood], I will pass over you')]),
    W('בֵּן', 'ben', 'BAYN', 'son', ['Son', 'son'], 'Son, or any descendant or member of a group. It shows up in names like Benjamin and Reuben.', [U('Psalms 2:7', 'You are my [Son]; today I have begotten you')]),
    W('אָב', 'av', 'AHV', 'father', ['Father', 'father'], 'Father or ancestor. Abraham means "father of many."', [U('Psalms 68:5', '[Father] of the fatherless')]),
    K('עַם', 'am', 'AHM', 'people (often God\'s own people)', ['people'], 'A people bound together, especially Israel as God\'s people.', [U('Exodus 6:7', 'I will take you to be my [people]'), U('Ruth 1:16', 'Your [people] shall be my people')]),
    W('גּוֹי', 'goy', 'GOY', 'nation (often the Gentile nations)', ['nation', 'nations'], 'A nation. In the plural, goyim, it usually means the nations other than Israel.', [U('Genesis 12:2', 'I will make of you a great [nation]'), U('Isaiah 49:6', 'I will make you as a light for the [nations]')]),
    W('גֵּר', 'ger', 'GAYR', 'foreigner living in Israel, sojourner', ['stranger', 'sojourner', 'foreigner'], 'An outsider living in the land. God told Israel to love them, since Israel had been foreigners in Egypt.', [U('Leviticus 19:34', 'You shall love the [stranger] as yourself')]),
    K('נָבִיא', 'navi', 'nah-VEE', 'prophet', ['prophet'], 'Someone called by God to speak His word to the people.', [U('Deuteronomy 18:15', 'God will raise up for you a [prophet] like me'), U('Jeremiah 1:5', 'I appointed you a [prophet] to the nations')]),
    K('מֶלֶךְ', 'melekh', 'MEH-lekh', 'king', ['King', 'king'], 'King. Israel asked for one in 1 Samuel 8, though God was always their true King.', [U('Psalms 24:7', 'that the [King] of glory may come in'), U('1 Samuel 8:5', 'Now appoint for us a [king]')]),
    K('עֶבֶד', 'eved', 'EH-ved', 'servant, slave', ['servant'], 'A servant or slave, and also an honored title: "my servant Moses," "my servant David," and the Servant in Isaiah.', [U('Isaiah 53:11', 'my righteous [servant] will make many to be accounted righteous'), U('Joshua 1:2', 'Moses my [servant] is dead')]),
  ],
};
