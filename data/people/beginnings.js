// Beginnings: Genesis 1–11.
import { P } from './helpers.js';

export default [
  P('adam', 'Adam', 'm', {
    role: 'First man', known: 'First man, made from the dust', places: ['Garden of Eden'],
    spouse: ['eve'], read: 'Genesis 1–5',
    summary: 'The first man, formed by God from the dust and placed in the garden of Eden to work it and keep it. He and Eve ate from the forbidden tree, bringing sin and death into the world. Paul calls Jesus the "last Adam" who undoes what the first Adam did.',
    events: [['Formed from the dust; God breathed life into him', 'Genesis 2:7'], ['Put in Eden to work it and keep it', 'Genesis 2:15'], ['Named the animals', 'Genesis 2:19–20'], ['Received Eve, made from his rib', 'Genesis 2:21–23'], ['Ate the forbidden fruit and hid from God', 'Genesis 3:6–8'], ['Sent out of the garden', 'Genesis 3:23–24'], ['Fathered Seth and died at 930', 'Genesis 5:3–5']],
    clues: [['I lived 930 years', 'Genesis 5:5'], ['Paul says death came through me, and life through Christ', 'Romans 5:12–17'], ['When God called "Where are you?", I was hiding', 'Genesis 3:9–10'], ['I named every animal', 'Genesis 2:19–20'], ['God formed me from the dust as the first man', 'Genesis 2:7']],
  }),
  P('eve', 'Eve', 'f', {
    role: 'First woman', known: 'First woman, "mother of all living"', places: ['Garden of Eden'],
    spouse: ['adam'], read: 'Genesis 2–4',
    summary: 'The first woman, made from Adam\'s rib as a helper fit for him. The serpent deceived her into eating the forbidden fruit. God promised that her offspring would crush the serpent\'s head, the first hint of the gospel.',
    events: [['Made from Adam\'s rib', 'Genesis 2:21–22'], ['Spoke with the serpent', 'Genesis 3:1–5'], ['Ate the fruit and gave some to Adam', 'Genesis 3:6'], ['Heard the promise about her offspring and the serpent', 'Genesis 3:15'], ['Named "Eve" by Adam', 'Genesis 3:20'], ['Gave birth to Cain and Abel', 'Genesis 4:1–2'], ['Gave birth to Seth', 'Genesis 4:25']],
    clues: [['My name sounds like the Hebrew word for "living"', 'Genesis 3:20'], ['I said, "I have gotten a man with the LORD\'s help"', 'Genesis 4:1'], ['I said, "The serpent deceived me, and I ate"', 'Genesis 3:13'], ['I was made from a man\'s rib', 'Genesis 2:22'], ['I was the first woman', 'Genesis 2:22']],
  }),
  P('cain', 'Cain', 'm', {
    role: 'Farmer; first murderer', known: 'Killed his brother Abel', places: ['Land of Nod'],
    father: 'adam', mother: 'eve', kids: ['Enoch (son of Cain)'], read: 'Genesis 4',
    summary: 'The firstborn son of Adam and Eve, a farmer. Angry that God did not accept his offering, he killed his brother Abel. God sent him away as a wanderer but put a mark on him to protect him.',
    events: [['Born to Adam and Eve', 'Genesis 4:1'], ['Worked the ground as a farmer', 'Genesis 4:2'], ['Brought an offering God did not accept', 'Genesis 4:3–5'], ['Warned that sin was crouching at the door', 'Genesis 4:6–7'], ['Killed Abel in the field', 'Genesis 4:8'], ['Asked, "Am I my brother\'s keeper?"', 'Genesis 4:9'], ['Marked by God and sent to the land of Nod', 'Genesis 4:15–16']],
    clues: [['I built a city and named it after my son Enoch', 'Genesis 4:17'], ['I settled in the land of Nod, east of Eden', 'Genesis 4:16'], ['God put a mark on me so no one would kill me', 'Genesis 4:15'], ['I asked, "Am I my brother\'s keeper?"', 'Genesis 4:9'], ['I killed my brother Abel', 'Genesis 4:8']],
  }),
  P('abel', 'Abel', 'm', {
    role: 'Shepherd', known: 'Offered a pleasing sacrifice; killed by Cain', places: [],
    father: 'adam', mother: 'eve', read: 'Genesis 4; Hebrews 11:4',
    summary: 'The second son of Adam and Eve, a keeper of sheep. God accepted his offering of the firstborn of his flock. His brother Cain killed him out of jealousy, and Hebrews says that by faith he still speaks.',
    events: [['Born to Adam and Eve', 'Genesis 4:2'], ['Kept sheep', 'Genesis 4:2'], ['Offered the firstborn of his flock', 'Genesis 4:4'], ['Killed by his brother in the field', 'Genesis 4:8'], ['His blood cried out from the ground', 'Genesis 4:10']],
    clues: [['Jesus called me righteous', 'Matthew 23:35'], ['Hebrews says that by faith I still speak, though I died', 'Hebrews 11:4'], ['My blood cried to God from the ground', 'Genesis 4:10'], ['I offered the firstborn of my flock and God accepted it', 'Genesis 4:4'], ['My brother Cain killed me', 'Genesis 4:8']],
  }),
  P('seth', 'Seth', 'm', {
    role: 'Son of Adam', known: 'Son given in place of Abel', places: [],
    father: 'adam', mother: 'eve', kids: ['Enosh'], read: 'Genesis 4:25–5:8',
    summary: 'The third son of Adam and Eve named in Genesis, given in place of Abel. In his son Enosh\'s day people began to call on the name of the LORD. Noah, Abraham, and Jesus all come from his line.',
    events: [['Born to Adam and Eve in place of Abel', 'Genesis 4:25'], ['Fathered Enosh', 'Genesis 4:26'], ['People began to call on the LORD in his son\'s day', 'Genesis 4:26'], ['Died at 912', 'Genesis 5:8']],
    clues: [['Luke traces Jesus\' line back through me to Adam', 'Luke 3:38'], ['I lived 912 years', 'Genesis 5:8'], ['In my son Enosh\'s time, people began to call on the LORD', 'Genesis 4:26'], ['My mother said God gave me in place of Abel', 'Genesis 4:25'], ['I was the son born to Adam and Eve after Abel died', 'Genesis 4:25']],
  }),
  P('enoch', 'Enoch', 'm', {
    role: 'Man who walked with God', known: 'Walked with God and was taken', places: [],
    father: 'Jared', read: 'Genesis 5:18–24; Hebrews 11:5',
    summary: 'A descendant of Seth who "walked with God" for 300 years. He did not die; God took him. Jude quotes his prophecy about the Lord coming with His holy ones.',
    events: [['Fathered Methuselah at 65', 'Genesis 5:21'], ['Walked with God for 300 years', 'Genesis 5:22'], ['Taken by God without dying', 'Genesis 5:24']],
    clues: [['Jude quotes my prophecy of the Lord coming with thousands of His holy ones', 'Jude 1:14–15'], ['I was the seventh from Adam', 'Jude 1:14'], ['My son lived longer than anyone else in the Bible', 'Genesis 5:27'], ['Hebrews says I pleased God and did not see death', 'Hebrews 11:5'], ['I walked with God, and then I was not, for God took me', 'Genesis 5:24']],
  }),
  P('methuselah', 'Methuselah', 'm', {
    role: 'Oldest man', known: 'Lived 969 years, the longest in the Bible', places: [],
    father: 'enoch', kids: ['Lamech (father of Noah)'], read: 'Genesis 5:21–27',
    summary: 'Son of Enoch and grandfather of Noah. He lived 969 years, longer than anyone else recorded in Scripture.',
    events: [['Born to Enoch', 'Genesis 5:21'], ['Fathered Lamech at 187', 'Genesis 5:25'], ['Died at 969', 'Genesis 5:27']],
    clues: [['My grandson built the ark', 'Genesis 5:28–29'], ['My son was Lamech', 'Genesis 5:25'], ['My father walked with God and was taken', 'Genesis 5:24'], ['I am the son of Enoch', 'Genesis 5:21'], ['I lived 969 years, longer than anyone in the Bible', 'Genesis 5:27']],
  }),
  P('noah', 'Noah', 'm', {
    role: 'Ark builder', known: 'Built the ark; survived the flood', places: ['Mount Ararat'],
    father: 'Lamech (father of Noah)', read: 'Genesis 6–9',
    summary: 'A righteous man who walked with God in a violent, corrupt world. God told him to build an ark, and he, his family, and the animals were saved through the flood. Afterward God made a covenant with him, with the rainbow as its sign.',
    events: [['Found favor in the eyes of the LORD', 'Genesis 6:8'], ['Told to build an ark of gopher wood', 'Genesis 6:14'], ['Entered the ark with his family and the animals', 'Genesis 7:7–9'], ['Sent out a raven and then a dove', 'Genesis 8:6–12'], ['Built an altar after the flood', 'Genesis 8:20'], ['Received the covenant of the rainbow', 'Genesis 9:12–13'], ['Planted a vineyard and got drunk', 'Genesis 9:20–21'], ['Died at 950', 'Genesis 9:29']],
    clues: [['Peter calls me a preacher of righteousness', '2 Peter 2:5'], ['I planted a vineyard and got drunk from its wine', 'Genesis 9:20–21'], ['A dove came back to me with an olive leaf', 'Genesis 8:11'], ['God set a rainbow as the sign of His covenant with me', 'Genesis 9:13'], ['I built the ark', 'Genesis 6:14–22']],
  }),
  P('shem', 'Shem', 'm', {
    role: 'Son of Noah', known: 'Son of Noah; ancestor of Abraham', places: [],
    father: 'noah', read: 'Genesis 9–11',
    summary: 'One of Noah\'s three sons, saved on the ark. He and Japheth covered their father\'s nakedness and were blessed. Abraham, Israel, and Jesus come from his line (the word "Semite" comes from his name).',
    events: [['Entered the ark with his father', 'Genesis 7:13'], ['Covered his father\'s nakedness, walking backward', 'Genesis 9:23'], ['Blessed by Noah', 'Genesis 9:26'], ['Fathered Arpachshad after the flood', 'Genesis 11:10']],
    clues: [['The word "Semite" comes from my name', 'Genesis 10:21–31'], ['Abram descends from my son Arpachshad', 'Genesis 11:10–26'], ['Noah said, "Blessed be the LORD, the God of" me', 'Genesis 9:26'], ['With Japheth, I walked backward to cover our father', 'Genesis 9:23'], ['I was one of Noah\'s three sons, the ancestor of Abraham', 'Genesis 11:10–26']],
  }),
  P('ham', 'Ham', 'm', {
    role: 'Son of Noah', known: 'Saw his father\'s nakedness', places: [],
    father: 'noah', kids: ['Canaan', 'Cush', 'Mizraim'], read: 'Genesis 9–10',
    summary: 'One of Noah\'s three sons. He saw his drunken father\'s nakedness and told his brothers, and Noah cursed Ham\'s son Canaan. His descendants include Egypt, Cush, and the Canaanites.',
    events: [['Entered the ark with his father', 'Genesis 7:13'], ['Saw his father\'s nakedness and told his brothers', 'Genesis 9:22'], ['His son Canaan was cursed', 'Genesis 9:25'], ['Became the father of Cush, Egypt, Put, and Canaan', 'Genesis 10:6']],
    clues: [['Nimrod was my grandson', 'Genesis 10:6–8'], ['My sons included Cush, Mizraim (Egypt), Put, and Canaan', 'Genesis 10:6'], ['My son Canaan was cursed because of what I did', 'Genesis 9:25'], ['I saw my father lying uncovered and told my brothers', 'Genesis 9:22'], ['I was one of Noah\'s three sons, the father of Canaan', 'Genesis 9:18']],
  }),
  P('japheth', 'Japheth', 'm', {
    role: 'Son of Noah', known: 'Son of Noah; father of the coastland peoples', places: [],
    father: 'noah', read: 'Genesis 9–10',
    summary: 'One of Noah\'s three sons. With Shem he covered their father. Noah prayed that God would enlarge him; his descendants spread out to the coastlands.',
    events: [['Entered the ark with his father', 'Genesis 7:13'], ['Covered his father with Shem', 'Genesis 9:23'], ['Blessed: "May God enlarge" him', 'Genesis 9:27'], ['His sons spread to the coastlands', 'Genesis 10:2–5']],
    clues: [['My sons include Gomer, Magog, and Javan', 'Genesis 10:2'], ['From my line the coastland peoples spread out', 'Genesis 10:5'], ['Noah prayed, "May God enlarge" me', 'Genesis 9:27'], ['I helped Shem cover our father', 'Genesis 9:23'], ['I was one of Noah\'s three sons, along with Shem and Ham', 'Genesis 9:18']],
  }),
  P('nimrod', 'Nimrod', 'm', {
    role: 'Mighty hunter and king', known: 'A mighty hunter before the LORD', places: ['Babel', 'Nineveh'],
    father: 'Cush', read: 'Genesis 10:8–12',
    summary: 'A descendant of Ham through Cush, called the first mighty man on earth and a mighty hunter before the LORD. His kingdom began at Babel, and he built Nineveh.',
    events: [['Born to Cush', 'Genesis 10:8'], ['Became a mighty one on the earth', 'Genesis 10:8'], ['Began his kingdom at Babel in Shinar', 'Genesis 10:10'], ['Built Nineveh and other cities', 'Genesis 10:11–12']],
    clues: [['Micah calls Assyria "the land of" me', 'Micah 5:6'], ['I built Nineveh', 'Genesis 10:11'], ['My kingdom began in Babel, Erech, and Accad', 'Genesis 10:10'], ['I was the son of Cush, grandson of Ham', 'Genesis 10:8'], ['I was a mighty hunter before the LORD', 'Genesis 10:9']],
  }),
];
