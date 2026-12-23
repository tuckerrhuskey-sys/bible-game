// Theme: Faith.
import { S, E } from './helpers.js';

export default {
  name: 'Faith', icon: '🛡️',
  idea: 'Trusting God\'s word and acting on it, even before you see.',
  intro: 'Faith runs from Abraham, who believed God\'s promise, through Israel\'s failures of unbelief in the desert, to David facing Goliath and three friends facing a furnace. Habakkuk says the righteous live by faith, and the New Testament builds on that line. Real faith trusts God without seeing, and it shows up in what we do.',
  stops: [
    S('Genesis 15:6', 'Abram believed', 'Abram believes God\'s promise of countless offspring, and God counts it as righteousness.', { k: true, w: 'believed' }),
    S('Genesis 22:12', 'Abraham\'s test', 'Abraham is ready to offer Isaac, and God stops him: now I know you fear God.', { w: 'fear' }),
    S('Exodus 14:31', 'They believed after the sea', 'After crossing the Red Sea, Israel feared the LORD and believed in him and in Moses.'),
    S('Numbers 14:11', 'How long will they not believe?', 'At Kadesh, Israel refuses to enter Canaan, and God asks how long they will refuse to trust him.', { k: true }),
    S('Joshua 2:11', 'Rahab\'s confession', 'Rahab tells the spies that the LORD is God in heaven above and on the earth below.'),
    S('1 Samuel 17:45', 'In the name of the LORD', 'David faces Goliath not with sword and spear but in the name of the LORD of Armies.', { k: true, w: 'name' }),
    S('2 Chronicles 20:20', 'Believe and be established', 'Before battle, King Jehoshaphat tells Judah to believe the LORD and his prophets.', { w: 'established' }),
    S('Psalms 56:3', 'When I am afraid', 'When David is afraid, he chooses to put his trust in God.', { w: 'afraid' }),
    S('Proverbs 3:5', 'Trust with all your heart', 'Trust the LORD with all your heart, and don\'t lean on your own understanding.', { k: true, w: 'understanding' }),
    S('Daniel 3:17', 'Even if he doesn\'t', 'Shadrach, Meshach, and Abednego say God can save them, and they won\'t bow even if he doesn\'t.'),
    S('Habakkuk 2:4', 'The righteous live by faith', 'God tells Habakkuk that the proud are puffed up, but the righteous will live by faith.', { k: true, w: 'faith' }),
    S('Matthew 8:10', 'Such great faith', 'Jesus marvels at a Roman centurion and says he hasn\'t found such faith in Israel.'),
    S('Matthew 14:31', 'Why did you doubt?', 'Peter walks on the water, sinks when he looks at the wind, and Jesus catches him.'),
    S('Mark 9:24', 'Help my unbelief', 'A desperate father cries out: I believe; help my unbelief!', { w: 'unbelief' }),
    S('John 20:29', 'Not seen, yet believed', 'Jesus tells Thomas that those who believe without seeing are blessed.', { k: true, w: 'seen' }),
    S('Romans 10:17', 'Faith comes by hearing', 'Faith comes from hearing, and hearing through the word of Christ.', { w: 'hearing' }),
    S('Hebrews 11:1', 'Assurance of things hoped for', 'Faith is being sure of what we hope for and certain of what we can\'t see.', { k: true, w: 'assurance' }),
    S('James 2:17', 'Faith without works', 'Faith on its own, if it has no works, is dead.', { w: 'dead' }),
  ],
  echoes: [
    E('Genesis 15:6', 'Abram believed and it was counted as righteousness', 'Romans 4:3', 'Paul: Abraham was made right with God by faith, not works'),
    E('Habakkuk 2:4', 'The righteous will live by faith', 'Romans 1:17', 'Paul makes this line the heart of the gospel'),
    E('Genesis 22:12', 'Abraham offers Isaac on the altar', 'Hebrews 11:17–19', 'Abraham reasoned that God could raise Isaac from the dead'),
    E('Numbers 14:11', 'Israel\'s unbelief keeps them out of Canaan', 'Hebrews 3:19', 'They could not enter because of unbelief'),
    E('Joshua 2:11', 'Rahab hides the spies and trusts Israel\'s God', 'Hebrews 11:31', 'By faith Rahab did not die with the disobedient'),
    E('Daniel 6:23', 'Daniel is unharmed in the lions\' den, because he trusted God', 'Hebrews 11:33', 'By faith some shut the mouths of lions'),
  ],
  reflect: [
    'Faith is trusting before you see. What are you waiting on God for right now?',
    '"I believe; help my unbelief." Where do both of those feel true for you?',
    'James says real faith shows up in what we do. What is one thing your faith should change this week?',
  ],
  see: [['Bible Characters', '#/people']],
};
