// Theme: The Lamb and Sacrifice.
import { S, E } from './helpers.js';

export default {
  name: 'The Lamb', icon: '🐑',
  idea: 'A substitute dies so sinners can live, until the true Lamb comes.',
  intro: 'From the skins God made for Adam and Eve to Abel\'s lamb, Isaac on the mountain, and the Passover blood on the doors, the Bible keeps showing a substitute dying in someone\'s place. The daily sacrifices could never take sin away for good. John the Baptist points to Jesus as the Lamb of God, and Revelation ends with the slain Lamb on the throne.',
  stops: [
    S('Genesis 3:21', 'Garments of skin', 'After their sin, God makes garments of skin to clothe Adam and Eve.'),
    S('Genesis 4:4', 'Abel\'s offering', 'Abel brings the firstborn of his flock, and God accepts his offering.', { w: 'firstborn' }),
    S('Genesis 22:8', 'God will provide the lamb', 'Abraham tells Isaac that God himself will provide the lamb for the offering.', { k: true, w: 'lamb' }),
    S('Exodus 12:13', 'When I see the blood', 'The Passover lamb\'s blood on the doors means the plague passes over that house.', { k: true, w: 'blood' }),
    S('Leviticus 16:21', 'The scapegoat', 'On the Day of Atonement, Aaron confesses Israel\'s sins over a goat that is sent into the wilderness.', { w: 'goat' }),
    S('Numbers 28:3', 'Every morning and evening', 'Two lambs are offered every single day, one in the morning and one at evening.'),
    S('Isaiah 53:7', 'Like a lamb to the slaughter', 'The Servant is oppressed and stays silent, like a lamb led to the slaughter.', { k: true, w: 'slaughter' }),
    S('John 1:29', 'Behold, the Lamb of God', 'John the Baptist sees Jesus and calls him the Lamb of God who takes away the sin of the world.', { k: true, w: 'world' }),
    S('John 19:36', 'Not one bone broken', 'The soldiers don\'t break Jesus\' legs, matching the Passover rule that no bone be broken.'),
    S('Acts 8:32', 'The Ethiopian reads Isaiah', 'Philip explains to an Ethiopian official that Isaiah\'s silent lamb is Jesus.'),
    S('1 Corinthians 5:7', 'Christ our Passover', 'Paul says Christ, our Passover lamb, has been sacrificed.', { k: true, w: 'Passover' }),
    S('Hebrews 9:22', 'No forgiveness without blood', 'Under the law almost everything is cleansed with blood, and without shedding blood there is no forgiveness.', { w: 'remission' }),
    S('Hebrews 10:4', 'Bulls and goats can\'t do it', 'The blood of bulls and goats could never truly take away sins.'),
    S('1 Peter 1:19', 'Without blemish', 'We were bought back with Christ\'s precious blood, like a lamb without blemish or spot.', { w: 'blemish' }),
    S('Revelation 5:6', 'A Lamb that was slain', 'In heaven John sees a Lamb standing as though it had been slain, the only one worthy to open the scroll.', { k: true }),
    S('Revelation 19:9', 'The wedding supper', 'Blessed are those invited to the wedding supper of the Lamb.', { w: 'wedding' }),
  ],
  echoes: [
    E('Genesis 22:8', 'God will provide the lamb', 'John 1:29', 'Behold the Lamb of God'),
    E('Exodus 12:5', 'The Passover lamb must be without blemish', '1 Peter 1:19', 'Redeemed by the blood of a lamb without blemish'),
    E('Isaiah 53:7', 'Silent like a lamb before its shearers', 'Mark 15:4–5', 'Jesus gives Pilate no answer, and Pilate is amazed'),
    E('Leviticus 16:15', 'Once a year the high priest takes blood into the Most Holy Place', 'Hebrews 9:12', 'Christ entered once for all with his own blood'),
    E('Exodus 29:38', 'Two lambs are offered day after day', 'Hebrews 10:11–12', 'Christ offered one sacrifice for sins for all time'),
    E('Exodus 24:8', 'Moses sprinkles the blood of the covenant', 'Matthew 26:28', 'Jesus: this is my blood of the covenant, poured out for many'),
  ],
  reflect: [
    'Isaac carried the wood up the mountain, but God provided the lamb. What does that picture show you about the cross?',
    'Every Passover family had to put the blood on their own door. What does it mean to trust Jesus\' sacrifice personally?',
    'Revelation shows the Lamb on the throne, still bearing his wounds. How does that shape the way you worship?',
  ],
  see: [['Prophecy: Pictures of Christ', '#/prophecy/c/types'], ['Prophecy: The Suffering Servant', '#/prophecy/c/passion']],
};
