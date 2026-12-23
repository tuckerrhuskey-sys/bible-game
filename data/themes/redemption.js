// Theme: Sin and Redemption.
import { S, E } from './helpers.js';

export default {
  name: 'Sin and Redemption', icon: '🔓',
  idea: 'People fall into sin, and God pays to buy them back.',
  intro: 'Sin enters the world in Genesis 3 and spreads to every human heart. But God is a Redeemer: he buys back what was lost. He rescues Israel from Egypt, gives sacrifices to cover sin, and promises new hearts. In the end he pays the price himself, in Jesus.',
  stops: [
    S('Genesis 3:6', 'The first sin', 'Eve, and then Adam, take the forbidden fruit, and sin enters the world.', { k: true }),
    S('Genesis 4:7', 'Sin at the door', 'God warns Cain that sin is crouching at the door, wanting to master him.', { w: 'door' }),
    S('Genesis 6:5', 'Only evil, all the time', 'Before the flood, God sees that every thought of the human heart is only evil, all the time.'),
    S('Exodus 6:6', 'I will redeem you', 'God promises to bring Israel out of slavery in Egypt and redeem them with an outstretched arm.', { k: true, w: 'redeem' }),
    S('Leviticus 17:11', 'The life is in the blood', 'God gives blood on the altar to make atonement, because the life is in the blood.', { w: 'atonement' }),
    S('Ruth 4:10', 'A kinsman-redeemer', 'Boaz buys back Naomi\'s family land and marries Ruth, so the family name lives on.'),
    S('2 Samuel 12:13', 'David confesses', 'Confronted by Nathan, David admits his sin, and Nathan says the LORD has put it away.'),
    S('Psalms 51:10', 'A clean heart', 'After his sin with Bathsheba, David begs God to create a clean heart in him.', { k: true, w: 'clean' }),
    S('Isaiah 1:18', 'White as snow', 'God invites Judah to reason with him: sins red like scarlet can become white as snow.', { w: 'snow' }),
    S('Jeremiah 17:9', 'A deceitful heart', 'The heart is deceitful above all things and desperately sick. Who can understand it?', { w: 'deceitful' }),
    S('Ezekiel 36:26', 'A new heart', 'God promises to take out the heart of stone and give a heart of flesh and a new spirit.', { k: true }),
    S('Mark 10:45', 'A ransom for many', 'Jesus came not to be served but to serve, and to give his life as a ransom for many.', { k: true, w: 'ransom' }),
    S('Luke 15:24', 'Lost and found', 'In Jesus\' parable the father celebrates: my son was dead and is alive, was lost and is found.'),
    S('Romans 3:23', 'All have sinned', 'Everyone has sinned and falls short of the glory of God.', { k: true, w: 'sinned' }),
    S('Romans 6:23', 'Wages and a gift', 'Sin pays out death, but God\'s free gift is eternal life in Christ Jesus.', { w: 'wages' }),
    S('2 Corinthians 5:17', 'A new creation', 'Anyone who is in Christ is a new creation. The old has gone; the new has come.'),
    S('Galatians 3:13', 'Redeemed from the curse', 'Christ bought us out from under the law\'s curse by becoming a curse for us on the cross.'),
    S('1 John 1:9', 'Faithful to forgive', 'If we confess our sins, God is faithful and just to forgive us and make us clean.', { w: 'confess' }),
  ],
  echoes: [
    E('Genesis 3:15', 'The woman\'s offspring will crush the serpent\'s head', 'Romans 16:20', 'The God of peace will soon crush Satan under your feet'),
    E('Genesis 3:6', 'Through one man, Adam, sin comes into the world', 'Romans 5:19', 'Through one man\'s obedience, many are made righteous'),
    E('Leviticus 16:21', 'The high priest confesses Israel\'s sins over a goat sent far away', 'Hebrews 9:26', 'Christ appeared once to put away sin by sacrificing himself'),
    E('Ezekiel 36:26', 'God will replace hearts of stone with hearts of flesh', '2 Corinthians 3:3', 'A letter written by the Spirit on human hearts, not stone'),
    E('Isaiah 1:18', 'Scarlet sins made white as snow', 'Revelation 7:14', 'Robes washed and made white in the blood of the Lamb'),
    E('Numbers 21:9', 'Whoever looks at the bronze serpent lives', 'John 3:14', 'The Son of Man must be lifted up like the serpent'),
    E('Hosea 3:2', 'Hosea buys back his unfaithful wife', '1 Peter 1:18', 'You were redeemed not with silver or gold, but with Christ\'s blood'),
  ],
  reflect: [
    'Psalm 51 is David\'s prayer after his worst sin. Which line of it could you pray today?',
    'A redeemer pays to get something back. What did it cost God to redeem you?',
    'Is there a sin you keep at the door, like Cain? What would it look like to master it?',
  ],
  see: [['Prophecy: The Suffering Servant', '#/prophecy/c/passion']],
};
