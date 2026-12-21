// Deep content for Ecclesiastes. Chapters live in data/books/ecclesiastes/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './ecclesiastes/part1.js';
import part2 from './ecclesiastes/part2.js';

export default {
  id: 'ecclesiastes',
  overview: {
    author: 'The Preacher (Hebrew "Qoheleth"), "the son of David, king in Jerusalem" (1:1). Traditionally Solomon.',
    date: 'Traditionally about 935 BC, near the end of Solomon\'s life.',
    setting: 'A wise, wealthy king looks back on everything he tried "under the sun": pleasure, building, riches, wisdom and work.',
    purpose: 'To show that life lived only "under the sun," without God at the center, is fleeting and cannot satisfy, and to point to the answer: enjoy God\'s gifts, and "fear God and keep his commandments" (12:13).',
    themes: ['Vanity: life as a fleeting breath', 'Life "under the sun"', 'The limits of wisdom, pleasure and riches', 'Death comes to all', 'Enjoying life as God\'s gift', 'God\'s timing ("a time for everything")', 'Fear God; he will judge every work'],
    keyPeople: ['The Preacher (Qoheleth)', 'David', 'The poor wise man', 'The young man'],
    outline: [
      ['1–2', 'All is vanity; testing pleasure, work and wisdom'],
      ['3–5', 'A time for everything; oppression, companionship, worship'],
      ['6–8', 'Riches without enjoyment; better-than sayings; fear God'],
      ['9–10', 'One fate for all; time and chance; wisdom and folly'],
      ['11–12', 'Sow and give; remember your Creator; the whole duty of man'],
    ],
    fits: 'Ecclesiastes follows Proverbs among the books of wisdom. Proverbs gives the rules of a wise life; Ecclesiastes honestly faces life\'s puzzles and death, and lands on the fear of God. In the New Testament, Paul says creation was "subjected to futility" in hope of being set free in Christ (Romans 8:20–21).',
    keyVerse: '12:13',
  },
  chapters: { ...part1, ...part2 },
};
