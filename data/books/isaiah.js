// Deep content for Isaiah. Chapters live in data/books/isaiah/ (seven files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './isaiah/part1.js';
import part2 from './isaiah/part2.js';
import part3 from './isaiah/part3.js';
import part4 from './isaiah/part4.js';
import part5 from './isaiah/part5.js';
import part6 from './isaiah/part6.js';
import part7 from './isaiah/part7.js';

export default {
  id: 'isaiah',
  overview: {
    author: 'Isaiah son of Amoz, a prophet in Jerusalem (1:1).',
    date: 'Isaiah prophesied about 740–680 BC, in the days of Uzziah, Jotham, Ahaz and Hezekiah, kings of Judah (1:1).',
    setting: 'Judah and Jerusalem while the Assyrian empire rose and swallowed the northern kingdom of Israel (722 BC), with long looks ahead to the exile in Babylon, the return under Cyrus, and the coming of God\'s Servant and King.',
    purpose: 'To call Judah to trust the Holy One of Israel instead of idols and foreign alliances, to warn that judgment would come, and to comfort God\'s people with the promise of a coming King, a suffering Servant who bears their sins, and new heavens and a new earth.',
    themes: ['"The Holy One of Israel"', 'Trusting God instead of Egypt, Assyria or idols', 'Judgment and a faithful remnant', 'The coming King from David\'s line (Immanuel, the Branch)', 'The suffering Servant who bears our sins', 'Comfort and return from exile', 'Salvation for all nations', 'New heavens and a new earth'],
    keyPeople: ['Isaiah', 'King Uzziah', 'King Ahaz', 'King Hezekiah', 'Sennacherib', 'The Rabshakeh', 'Eliakim and Shebna', 'Cyrus', 'The Servant of the LORD', 'Immanuel'],
    outline: [
      ['1–12', 'Judah judged; Isaiah\'s call; Immanuel and the coming King'],
      ['13–23', 'Burdens (oracles) against the nations'],
      ['24–27', 'The "Isaiah apocalypse": the whole earth judged, death swallowed up'],
      ['28–35', 'Woes on Jerusalem and the hope of a righteous King'],
      ['36–39', 'History: Hezekiah, Sennacherib and the envoys from Babylon'],
      ['40–48', 'Comfort my people: God alone, Cyrus and the fall of Babylon'],
      ['49–55', 'The Servant of the LORD who suffers and saves'],
      ['56–66', 'Future glory: a house of prayer for all, new heavens and a new earth'],
    ],
    fits: 'Isaiah is the first of the Major Prophets, right after the poetry books. It is the New Testament\'s most quoted prophet: John the Baptist is "the voice in the wilderness" (40:3), Jesus read Isaiah 61 in Nazareth, and Isaiah 53 was being read by the Ethiopian official in Acts 8. Its story fits alongside 2 Kings 15–20 and 2 Chronicles 26–32.',
    keyVerse: '53:5',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7 },
};
