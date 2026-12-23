// The Tabernacle, for Build the Tabernacle. The plan is drawn top = west (the Most Holy Place),
// bottom = east (the gate). Standing at the gate facing in, south is on the left.
//   id, name    clue (what it is, without naming it)    made (what it was made of)
//   points      how the New Testament connects it        x, y, w, h: its spot on the plan (viewBox 0 0 200 300)
const P = (id, name, clue, made, use, points, ref, ntref, [x, y, w, h]) => ({ id, name, clue, made, use, points, ref, ntref, x, y, w, h });

// In the order a priest would come to them, from the gate inward.
export const PIECES = [
  P('gate', 'Courtyard gate', 'The only way into the courtyard, on the east side', 'Embroidered blue, purple, and scarlet linen', 'The one entrance for everyone who came to worship', 'Jesus says, "I am the door"', 'Exodus 27:16', 'John 10:9', [70, 268, 60, 14]),
  P('altar', 'Bronze altar', 'The first thing inside the gate, where animals were burned', 'Acacia wood covered with bronze, with a horn at each corner', 'Burnt offerings and sin offerings, with a fire kept burning', 'Christ offered Himself once as the sacrifice for sin', 'Exodus 27:1–8', 'Hebrews 10:10–14', [80, 214, 40, 34]),
  P('laver', 'Bronze basin (laver)', 'Where priests washed their hands and feet before serving', 'Bronze, made from the women\'s mirrors', 'Washing so the priests would not die when they served', 'Believers are washed and made clean', 'Exodus 30:17–21; 38:8', 'Hebrews 10:22; Titus 3:5', [88, 172, 24, 24]),
  P('lampstand', 'Golden lampstand', 'On the south side of the Holy Place, giving the only light', 'One talent of pure hammered gold, with seven lamps', 'Burned every evening to morning with pure olive oil', 'Jesus is the light of the world', 'Exodus 25:31–40; 26:35', 'John 8:12', [64, 96, 20, 30]),
  P('table', 'Table of showbread', 'On the north side of the Holy Place, holding twelve loaves', 'Acacia wood covered with gold', 'Twelve loaves set out each Sabbath, one for each tribe', 'Jesus is the bread of life', 'Exodus 25:23–30; Leviticus 24:5–9', 'John 6:35', [116, 96, 20, 30]),
  P('incense', 'Altar of incense', 'Right in front of the curtain, where sweet smoke rose', 'Acacia wood covered with gold', 'Incense burned morning and evening', 'Prayers rise to God like incense; Jesus lives to intercede', 'Exodus 30:1–10', 'Revelation 8:3–4; Hebrews 7:25', [90, 70, 20, 16]),
  P('veil', 'The veil (curtain)', 'The heavy curtain that closed off the Most Holy Place', 'Blue, purple, and scarlet linen with cherubim woven in', 'Kept everyone but the high priest out, and him except once a year', 'Torn in two when Jesus died, opening the way to God', 'Exodus 26:31–33', 'Matthew 27:51; Hebrews 10:19–20', [50, 54, 100, 8]),
  P('ark', 'Ark of the covenant', 'The only object in the Most Holy Place', 'Acacia wood covered with gold, with a gold lid and two cherubim', 'Held the stone tablets; blood was sprinkled on its lid', 'Christ is the place where sin is atoned for', 'Exodus 25:10–22; Hebrews 9:4–5', 'Romans 3:25', [84, 25, 32, 18]),
];
// The outline, drawn under the spots.
export const PLAN = {
  court: [10, 10, 180, 280],
  tent: [40, 14, 120, 130],
  mostHoly: [40, 14, 120, 44],
};
