// Theme: Exile and Return.
import { S, E } from './helpers.js';

export default {
  name: 'Exile and Return', icon: '🧭',
  idea: 'Sin drives people away from home, and God brings them back.',
  intro: 'The Bible\'s story is a long journey home. Adam and Eve are driven out of Eden. Israel is warned that rebellion means scattering, and it happens: Assyria takes the north and Babylon takes Judah. But God promises to gather them, and a remnant returns to rebuild. Jesus proclaims freedom for captives, and the story ends back at the tree of life.',
  stops: [
    S('Genesis 3:24', 'Driven from Eden', 'God drives Adam and Eve out of the garden and places cherubim to guard the way to the tree of life.', { k: true }),
    S('Genesis 12:1', 'Leave your country', 'God calls Abram to leave his country and family for a land God will show him.', { w: 'country' }),
    S('Exodus 2:22', 'A foreigner in a foreign land', 'Moses names his son Gershom, saying he has been a foreigner in a strange land.', { w: 'foreigner' }),
    S('Leviticus 26:33', 'Scattered among the nations', 'God warns that if Israel keeps rebelling, he will scatter them among the nations.', { w: 'scatter' }),
    S('Deuteronomy 30:3', 'He will gather you', 'Even after exile, if Israel turns back, God will gather them again from all the peoples.', { k: true, w: 'gather' }),
    S('2 Kings 17:6', 'Israel taken to Assyria', 'Samaria falls, and the northern kingdom of Israel is carried away to Assyria.'),
    S('2 Kings 25:11', 'Judah taken to Babylon', 'Babylon\'s commander carries the people of Jerusalem away into exile.', { k: true }),
    S('Ezra 1:3', 'Cyrus lets them go', 'Persia\'s King Cyrus announces that the Jews may go home and rebuild the temple.', { k: true, w: 'Jerusalem' }),
    S('Nehemiah 6:15', 'The wall is finished', 'Under Nehemiah, Jerusalem\'s wall is rebuilt in just fifty-two days.'),
    S('Psalms 137:1', 'By the rivers of Babylon', 'The exiles sit by Babylon\'s rivers and weep as they remember Zion.', { k: true, w: 'wept' }),
    S('Isaiah 40:1', 'Comfort my people', 'God tells the prophet to speak comfort: Jerusalem\'s hard service is over.', { w: 'Comfort' }),
    S('Jeremiah 29:10', 'Seventy years', 'God promises that after seventy years in Babylon, he will bring his people home.', { k: true, w: 'seventy' }),
    S('Ezekiel 37:11', 'Dry bones', 'God shows Ezekiel a valley of dry bones: Israel feels hopeless, but God will bring them to life.', { w: 'bones' }),
    S('Luke 4:18', 'Freedom for captives', 'In Nazareth, Jesus reads from Isaiah: he has been sent to proclaim release to the captives.', { w: 'captives' }),
    S('John 14:2', 'A place prepared', 'Jesus promises he is going to prepare a place for his followers in his Father\'s house.'),
    S('Hebrews 11:13', 'Strangers on the earth', 'The people of faith died without receiving the promises, admitting they were strangers on the earth.'),
    S('1 Peter 2:11', 'Foreigners and exiles', 'Peter urges believers, as foreigners and exiles, to stay away from desires that war against the soul.', { w: 'foreigners' }),
    S('Revelation 22:14', 'Back to the tree of life', 'Those who wash their robes have the right to the tree of life and may enter the city.', { k: true, w: 'tree' }),
  ],
  echoes: [
    E('Genesis 3:24', 'Cherubim guard the way to the tree of life', 'Revelation 2:7', 'To the one who overcomes: eat from the tree of life'),
    E('Isaiah 61:1', 'Good news for the poor and liberty for the captives', 'Luke 4:21', 'Jesus: today this Scripture is fulfilled in your hearing'),
    E('Ezekiel 37:9', 'Breath comes into the dry bones', 'John 20:22', 'Jesus breathes on the disciples: receive the Holy Spirit'),
    E('Deuteronomy 30:3', 'God will gather his scattered people', 'John 11:52', 'Jesus would die to gather God\'s scattered children into one'),
    E('Genesis 12:1', 'Abram leaves for a land he doesn\'t know', 'Hebrews 11:8–10', 'He was looking for the city whose builder is God'),
    E('Psalms 137:1', 'The exiles weep by the rivers of Babylon', 'Revelation 18:2', 'Babylon the great has fallen'),
  ],
  reflect: [
    'Peter calls believers exiles. In what ways do you feel like a stranger in the world around you?',
    'The exiles wept by Babylon\'s rivers. What does the Bible give you to hold on to when you feel far from home?',
    'God told the exiles to seek the good of the city they were in (Jeremiah 29). How could you do that where you live?',
  ],
  see: [['Story Mode', '#/story'], ['Geography & Maps', '#/map']],
};
