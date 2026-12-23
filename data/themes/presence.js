// Theme: God With Us (his presence).
import { S, E } from './helpers.js';

export default {
  name: 'God With Us', icon: '⛺',
  idea: 'God wants to live with his people, and he keeps making a way.',
  intro: 'In Eden God walked with people. After the fall, his presence came back step by step: a tent in the desert, a temple in Jerusalem, his glory leaving and promised to return. Then Jesus came as God in the flesh, the Spirit made the church God\'s temple, and at the end God lives with his people forever.',
  stops: [
    S('Genesis 3:8', 'Walking in the garden', 'God walks in Eden in the cool of the day, and Adam and Eve hide from him.', { k: true }),
    S('Genesis 28:16', 'God is in this place', 'Jacob wakes from his dream of a stairway at Bethel and says the LORD is surely here.', { w: 'Surely' }),
    S('Exodus 25:8', 'That I may dwell among them', 'God tells Moses to build a sanctuary so he can live among his people.', { k: true, w: 'sanctuary' }),
    S('Exodus 33:15', 'Don\'t send us without you', 'Moses tells God that if his presence won\'t go with them, don\'t send them on.', { w: 'presence' }),
    S('Exodus 40:34', 'Glory fills the tabernacle', 'The cloud covers the tent of meeting, and the LORD\'s glory fills the tabernacle.', { w: 'glory' }),
    S('1 Kings 8:10', 'Glory fills the temple', 'At the temple\'s dedication, a cloud fills the house of the LORD.', { k: true, w: 'cloud' }),
    S('Psalms 16:11', 'Fullness of joy', 'In God\'s presence there is fullness of joy, and pleasures forever at his right hand.', { w: 'joy' }),
    S('Ezekiel 10:18', 'The glory leaves', 'Ezekiel sees the glory of the LORD leave the temple before Jerusalem falls.', { k: true }),
    S('Ezekiel 43:4', 'The glory comes back', 'In Ezekiel\'s vision of a new temple, God\'s glory returns through the east gate.'),
    S('Haggai 2:9', 'Greater glory', 'God promises the glory of the rebuilt temple will be greater than the first one.'),
    S('Matthew 1:23', 'Immanuel', 'Jesus is called Immanuel, which means God with us.', { k: true, w: 'Immanuel' }),
    S('Matthew 27:51', 'The curtain torn', 'When Jesus dies, the temple curtain tears in two from top to bottom.'),
    S('John 1:14', 'The Word lived among us', 'The Word became flesh and pitched his tent among us, and we saw his glory.', { k: true, w: 'flesh' }),
    S('John 2:19', 'Destroy this temple', 'Jesus says to destroy this temple and he will raise it in three days. He means his body.'),
    S('Acts 2:3', 'Tongues of fire', 'At Pentecost, the Holy Spirit comes on the believers like tongues of fire.'),
    S('1 Corinthians 3:16', 'You are God\'s temple', 'Paul tells the church they are God\'s temple, and God\'s Spirit lives in them.', { k: true, w: 'temple' }),
    S('Revelation 21:3', 'God lives with his people', 'A loud voice says God\'s dwelling is with people. He will live with them, and they will be his.', { k: true, w: 'dwell' }),
  ],
  echoes: [
    E('Exodus 25:8', 'Build a tent so God can live among his people', 'John 1:14', 'The Word became flesh and dwelt (tented) among us'),
    E('Exodus 40:34', 'God\'s glory fills the tabernacle', 'Acts 2:3–4', 'The Spirit fills the believers at Pentecost'),
    E('Genesis 28:12', 'Jacob dreams of a stairway with angels going up and down', 'John 1:51', 'Angels ascending and descending on the Son of Man'),
    E('Leviticus 26:12', 'I will walk among you and be your God', '2 Corinthians 6:16', 'We are the temple of the living God'),
    E('Ezekiel 47:1', 'Water flows out from under the temple', 'John 7:38', 'Rivers of living water will flow from within the believer'),
    E('Genesis 2:10', 'A river flows out of Eden to water the garden', 'Revelation 22:1–2', 'The river of the water of life, and the tree of life'),
  ],
  reflect: [
    'Moses didn\'t want to go anywhere without God\'s presence. Where do you need to know God is with you this week?',
    'Your body is called God\'s temple. How should that change the way you treat it?',
    'Revelation ends with God living with his people. How does that hope change how you see today?',
  ],
  see: [['Geography & Maps', '#/map']],
};
