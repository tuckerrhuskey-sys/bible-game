// Deep content for Habakkuk. Chapters live in data/books/habakkuk/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './habakkuk/part1.js';

export default {
  id: 'habakkuk',
  overview: {
    author: 'Habakkuk the prophet. Nothing is known about his family or hometown; chapter 3\'s musical notes suggest he may have served with temple musicians.',
    date: 'About 609–598 BC, as Babylon (the Chaldeans) rose to power, shortly before it invaded Judah.',
    setting: 'Judah in its final years under wicked kings like Jehoiakim, full of violence and injustice, with the Babylonian empire on the horizon.',
    purpose: 'To record a prophet\'s honest questions to God about evil going unpunished and God using a more wicked nation as His tool, and God\'s answer: the proud will fall, the righteous will live by faith, and God\'s people can rejoice in Him even when everything is lost.',
    themes: ['Honest questions to God', 'God\'s justice and timing', 'The righteous will live by faith', 'Woe to the proud and violent', 'The earth filled with God\'s glory', 'Joy in God when all else fails'],
    keyPeople: ['Habakkuk', 'The Chaldeans (Babylonians)', 'The righteous', 'The proud man'],
    outline: [
      ['1', 'Habakkuk\'s complaints and God\'s first answer'],
      ['2', 'God\'s second answer: live by faith; five woes on Babylon'],
      ['3', 'Habakkuk\'s prayer of praise and trust'],
    ],
    fits: 'Habakkuk is the eighth Minor Prophet. Unlike most prophets who speak for God to people, Habakkuk speaks to God for people. Habakkuk 2:4, "the righteous will live by his faith," is quoted in Romans 1:17, Galatians 3:11 and Hebrews 10:38 and was central to the Reformation. Babylon\'s coming is also announced by Jeremiah, his contemporary.',
    keyVerse: '2:4',
  },
  chapters: { ...part1 },
};
