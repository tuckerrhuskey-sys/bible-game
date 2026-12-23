// Money, weights, and measures for the Money & Measures game.
//   unit   the Bible's word        kind   money | length | volume | weight | time
//   is     what it was, in a short line     modern  a modern equivalent (all approximate)
//   k      key (used on Easy)
const U = (unit, kind, is, modern, ref, k = false) => ({ unit, kind, is, modern, ref, k });

export const MEASURES = [
  // money
  U('Denarius', 'money', 'A Roman silver coin', 'About a day\'s pay for a laborer', 'Matthew 20:2', true),
  U('Talent (money)', 'money', 'The largest sum, about 6,000 denarii', 'About twenty years of a laborer\'s pay', 'Matthew 18:24; 25:15', true),
  U('Mina', 'money', 'About 100 denarii', 'About four months of a laborer\'s pay', 'Luke 19:13'),
  U('Shekel', 'money', 'The standard silver weight used as money', 'About 2/5 of an ounce (11 grams) of silver', 'Genesis 23:15–16', true),
  U('Drachma', 'money', 'A Greek silver coin', 'About a day\'s pay, like a denarius', 'Luke 15:8–9'),
  U('Lepton (widow\'s mite)', 'money', 'The smallest copper coin', 'About 1/128 of a day\'s pay', 'Mark 12:42', true),
  U('Two-drachma tax', 'money', 'The yearly Temple tax for each man', 'About two days\' pay', 'Matthew 17:24'),
  U('Stater', 'money', 'A four-drachma silver coin', 'Enough Temple tax for two men', 'Matthew 17:27'),
  U('Assarion (penny)', 'money', 'A small copper coin', 'About 1/16 of a day\'s pay', 'Matthew 10:29'),
  U('Thirty pieces of silver', 'money', 'Thirty silver shekels', 'The price set for a slave', 'Exodus 21:32; Matthew 26:15'),
  // length
  U('Cubit', 'length', 'Elbow to fingertip', 'About 18 inches (45 cm)', 'Genesis 6:15', true),
  U('Span', 'length', 'Thumb to little finger, spread out', 'About 9 inches (23 cm)', 'Exodus 28:16; 1 Samuel 17:4'),
  U('Handbreadth', 'length', 'The width of four fingers', 'About 3 inches (7.5 cm)', 'Exodus 25:25'),
  U('Reed (measuring rod)', 'length', 'Six long cubits', 'About 10 feet (3 m)', 'Ezekiel 40:5'),
  U('Stadion (furlong)', 'length', 'A Greek race-course length', 'About 600 feet (185 m)', 'John 6:19; Luke 24:13'),
  U('Sabbath day\'s journey', 'length', 'How far one could walk on the Sabbath', 'About 2/3 of a mile (1 km)', 'Acts 1:12', true),
  U('Mile (Roman)', 'length', 'A thousand Roman paces', 'About 9/10 of a modern mile', 'Matthew 5:41'),
  U('Fathom', 'length', 'Arms stretched out wide', 'About 6 feet (1.8 m) of water depth', 'Acts 27:28'),
  // volume
  U('Ephah', 'volume', 'A dry measure for grain', 'About 3/5 of a bushel (22 liters)', 'Ruth 2:17', true),
  U('Omer', 'volume', 'A tenth of an ephah', 'One person\'s daily share of manna', 'Exodus 16:16, 36', true),
  U('Homer', 'volume', 'Ten ephahs, a donkey\'s load', 'About 6 bushels (220 liters)', 'Ezekiel 45:11'),
  U('Seah (measure)', 'volume', 'A third of an ephah', 'About 7 liters of flour', 'Matthew 13:33; 1 Kings 18:32'),
  U('Hin', 'volume', 'A liquid measure for oil and wine', 'About a gallon (3.7 liters)', 'Exodus 29:40'),
  U('Bath', 'volume', 'A liquid measure equal to an ephah', 'About 6 gallons (22 liters)', '1 Kings 7:26; Luke 16:6'),
  U('Log', 'volume', 'The smallest liquid measure', 'About 1/3 of a quart (0.3 liter)', 'Leviticus 14:10'),
  // weight
  U('Talent (weight)', 'weight', 'Sixty minas, the heaviest weight', 'About 75 pounds (34 kg)', 'Exodus 38:25–27; Revelation 16:21', true),
  U('Beka', 'weight', 'Half a shekel', 'Each man\'s gift counted at the census', 'Exodus 38:26'),
  U('Gerah', 'weight', 'One twentieth of a shekel', 'The smallest weight, about half a gram', 'Exodus 30:13'),
  U('Pound (litra)', 'weight', 'A Roman pound', 'About 12 ounces (330 grams)', 'John 12:3; 19:39'),
  // time
  U('The third hour', 'time', 'Hours were counted from sunrise', 'About 9 in the morning', 'Acts 2:15; Mark 15:25', true),
  U('The sixth hour', 'time', 'Halfway through the daylight', 'About noon', 'John 4:6; Matthew 27:45', true),
  U('The ninth hour', 'time', 'The hour of afternoon prayer and sacrifice', 'About 3 in the afternoon', 'Acts 3:1; Mark 15:34'),
  U('Fourth watch of the night', 'time', 'The Romans split the night into four watches', 'About 3 to 6 in the morning', 'Matthew 14:25; Mark 13:35'),
  U('Evening (start of the day)', 'time', 'A Jewish day began at sunset', 'Sabbath ran from Friday sunset to Saturday sunset', 'Genesis 1:5; Leviticus 23:32'),
];
export const KIND_NAMES = { money: 'Money', length: 'Length', volume: 'Volume', weight: 'Weight', time: 'Time' };
