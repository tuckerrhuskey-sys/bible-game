// Deep content for 2 Samuel. Chapters live in data/books/2samuel/ (four files of six chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2samuel/part1.js';
import part2 from './2samuel/part2.js';
import part3 from './2samuel/part3.js';
import part4 from './2samuel/part4.js';

export default {
  id: '2samuel',
  overview: {
    author: 'Unnamed. Tradition points to the prophets Nathan and Gad, who recorded David\'s reign (1 Chronicles 29:29).',
    date: 'Events c. 1010–970 BC (traditional dating), the forty-year reign of David. Written down after the kingdom split (c. 930 BC) or later; it was one book with 1 Samuel.',
    setting: 'Hebron, then Jerusalem, with wars against the Philistines, Ammon, and Syria, and flight across the Jordan to Mahanaim during Absalom\'s revolt.',
    purpose: 'To tell the story of David\'s reign: how God established him as king, made an everlasting covenant with his house, and stayed faithful even when David sinned and faced its painful consequences.',
    themes: ['God\'s covenant with David: a house and throne forever', 'Sin has consequences, even for God\'s chosen king', 'Real confession and forgiveness ("I have sinned against Yahweh")', 'Kindness and loyalty (Mephibosheth, Ittai, Hushai, Barzillai)', 'Family troubles and the cost of not dealing with sin', 'Worship that costs something'],
    keyPeople: ['David', 'Joab', 'Abner', 'Ishbosheth', 'Nathan', 'Bathsheba', 'Uriah', 'Mephibosheth', 'Absalom', 'Ahithophel', 'Hushai', 'Shimei'],
    outline: [['1–4', 'David king over Judah; war with Saul\'s house'], ['5–10', 'David king over all Israel: Jerusalem, the ark, God\'s covenant, victories'], ['11–12', 'David\'s sin with Bathsheba and Nathan\'s rebuke'], ['13–20', 'Trouble in David\'s house: Amnon, Absalom\'s revolt, Sheba'], ['21–24', 'Appendix: famine, giants, songs, mighty men, the census']],
    fits: 'Continues straight from 1 Samuel and leads into 1 Kings, where Solomon becomes king. God\'s promise in chapter 7 runs through the rest of the Bible; Jesus is called the Son of David, and Psalm 51 is David\'s prayer after chapter 12.',
    keyVerse: '7:16',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
