// Short-hand for Themes files (data/themes/<theme>.js).
//
// Each theme file exports { name, icon, idea, intro, stops, echoes, reflect, see }:
//   idea     the theme in one line
//   intro    2–4 sentences on how the theme runs through the Bible (our own words, no Bible text)
//   stops    the theme's path through the Bible, written with S(), in Bible order, one per chapter:
//     S(ref, title, point, { k, w })
//       ref    where to read it, e.g. 'Genesis 1:27' (a single verse if it has w)
//       title  a short name for the stop (under ~45 characters)
//       point  what happens or what it says, in a short line of our own words (under ~120 characters)
//       k      true = key stop (used on Easy)
//       w      a word from that verse (World English Bible) to blank out in Fill the Gap
//   echoes   an Old Testament passage and the New Testament passage that picks up the same idea,
//            written with E(otRef, otLine, ntRef, ntLine). These are echoes, not predictions.
//   reflect  questions to think about (never scored)
//   see      optional links to other modes: [label, href]
export const S = (r, t, p, x = {}) => ({ r, t, p, k: !!x.k, w: x.w || '' });
export const E = (ot, o, nt, n) => ({ ot, o, nt, n });

// A name or title of God (data/themes/names.js). N(name, meaning, ref, note, { lang })
export const N = (name, meaning, r, note, x = {}) => ({ name, meaning, r, note, lang: x.lang || '' });
