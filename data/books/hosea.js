// Deep content for Hosea. Chapters live in data/books/hosea/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './hosea/part1.js';
import part2 from './hosea/part2.js';

export default {
  id: 'hosea',
  overview: {
    author: 'Hosea son of Beeri, a prophet to the northern kingdom of Israel (1:1).',
    date: 'Hosea prophesied about 755–715 BC, from Jeroboam II of Israel and Uzziah of Judah until the days of Hezekiah, around the fall of Samaria in 722 BC.',
    setting: 'The northern kingdom of Israel (often called Ephraim) in its last decades: wealthy but idolatrous, with kings murdered one after another, turning to Egypt and Assyria instead of God.',
    purpose: 'To show through Hosea\'s marriage to unfaithful Gomer how Israel had been spiritually unfaithful to God by worshiping Baal, to warn that judgment by Assyria was coming, and to reveal God\'s faithful, steadfast love that would not give his people up and would one day heal and restore them.',
    themes: ['God\'s faithful love for an unfaithful people', 'Spiritual adultery and idolatry', 'Knowledge of God', 'Mercy, not sacrifice', 'Sowing and reaping', 'Judgment through Assyria', 'Return and restoration'],
    keyPeople: ['Hosea', 'Gomer', 'Jezreel', 'Lo-Ruhamah', 'Lo-Ammi', 'Ephraim (Israel)', 'Jacob'],
    outline: [
      ['1–3', 'Hosea\'s marriage: a picture of God and Israel'],
      ['4–7', 'Israel\'s sin: no knowledge of God, idolatry, and foreign alliances'],
      ['8–10', 'Israel\'s judgment: sowing the wind, reaping the whirlwind'],
      ['11–13', 'God\'s love and Israel\'s ingratitude'],
      ['14', 'A call to return and the promise of healing'],
    ],
    fits: 'Hosea is the first of the twelve Minor Prophets ("minor" because the books are shorter). He was a later contemporary of Amos and overlapped with Isaiah and Micah in Judah, and his ministry ran up to Israel\'s fall recorded in 2 Kings 17. Matthew 2:15 applies "Out of Egypt I called my son" to Jesus; Jesus twice quoted "I desire mercy, and not sacrifice" (Matthew 9:13, 12:7); Paul quotes 1:10 and 2:23 in Romans 9 and 13:14 in 1 Corinthians 15.',
    keyVerse: '11:8',
  },
  chapters: { ...part1, ...part2 },
};
