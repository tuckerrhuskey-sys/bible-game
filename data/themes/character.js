// Theme: Who God Is (his character).
import { S, E } from './helpers.js';

export default {
  name: 'Who God Is', icon: '✨',
  idea: 'The whole Bible is God showing us what he is like.',
  intro: 'From the first verse to the last, the Bible is God revealing himself: eternal, unchanging, everywhere present, just, faithful, merciful, and love itself. Exodus 34 is the hub of this theme. God describes himself there, and later writers quote it again and again. In the New Testament, Jesus is the clearest picture of God there is.',
  stops: [
    S('Genesis 1:1', 'God creates everything', 'Before anything else existed, God was there, and he made the heavens and the earth.', { k: true, w: 'created' }),
    S('Genesis 18:25', 'The Judge of all the earth', 'Pleading for Sodom, Abraham appeals to God\'s justice: will the Judge of all the earth not do right?', { w: 'Judge' }),
    S('Exodus 3:14', 'I AM WHO I AM', 'At the burning bush God gives his name: he simply is, and depends on no one.', { k: true }),
    S('Exodus 34:6', 'Merciful and gracious', 'God passes by Moses and announces his own character: merciful, gracious, slow to anger, full of love.', { k: true, w: 'merciful' }),
    S('Numbers 23:19', 'God does not lie', 'Balaam has to admit that God is not a man who lies or changes his mind.', { w: 'lie' }),
    S('Deuteronomy 32:4', 'The Rock', 'Moses\' song calls God the Rock: his work is perfect and all his ways are just.', { w: 'Rock' }),
    S('1 Kings 8:27', 'Heaven can\'t hold him', 'Solomon admits that even the highest heaven can\'t contain God, let alone the temple he built.'),
    S('Psalms 90:2', 'From everlasting to everlasting', 'Before the mountains were born, God already was. He has no beginning and no end.', { w: 'everlasting' }),
    S('Psalms 139:7', 'Nowhere to hide', 'David asks where he could ever run from God. God is everywhere, in the heights and the depths.', { k: true, w: 'flee' }),
    S('Isaiah 40:28', 'He never grows tired', 'The everlasting God, Creator of the ends of the earth, never faints or grows weary.', { w: 'weary' }),
    S('Lamentations 3:22', 'New every morning', 'Sitting in Jerusalem\'s ruins, the writer holds on to God\'s steadfast love and mercies that never end.', { k: true, w: 'compassion' }),
    S('Malachi 3:6', 'I do not change', 'God says that because he does not change, Jacob\'s children have not been wiped out.', { w: 'change' }),
    S('John 14:9', 'Seen me, seen the Father', 'Jesus tells Philip that anyone who has seen him has seen the Father.', { k: true, w: 'Father' }),
    S('Romans 11:33', 'Unsearchable wisdom', 'Paul bursts into praise at the depth of God\'s riches, wisdom, and knowledge.'),
    S('James 1:17', 'The Father of lights', 'Every good gift comes from the Father, who never shifts like a moving shadow.'),
    S('1 John 4:8', 'God is love', 'John says that anyone who doesn\'t love doesn\'t know God, because God is love.', { k: true, w: 'love' }),
    S('Revelation 4:11', 'Worthy of glory', 'The elders worship God as worthy, because he created all things and by his will they exist.'),
  ],
  echoes: [
    E('Exodus 34:6', 'God proclaims he is full of steadfast love and faithfulness', 'John 1:14', 'The Word comes full of grace and truth'),
    E('Exodus 3:14', 'God gives his name at the bush: I AM', 'John 8:58', 'Jesus says: before Abraham was, I am'),
    E('Malachi 3:6', 'The LORD says: I do not change', 'Hebrews 13:8', 'Jesus Christ is the same yesterday, today, and forever'),
    E('Psalms 90:2', 'From everlasting to everlasting, you are God', 'Revelation 1:8', 'The Alpha and Omega, who is, who was, and who is to come'),
    E('Deuteronomy 32:4', 'Moses sings of God as the Rock', '1 Corinthians 10:4', 'The rock that went with Israel in the desert was Christ'),
    E('Numbers 23:19', 'God is not a man, that he should lie', 'Titus 1:2', 'God, who cannot lie, promised eternal life long ago'),
  ],
  reflect: [
    'Which part of Exodus 34:6–7 is hardest for you to believe about God right now? Why?',
    'Where have you seen God stay the same when your life was changing?',
    'Jesus said seeing him is seeing the Father. What does a Gospel story you read recently show you about God?',
  ],
  see: [['Names of God', '#/themes/names']],
};
