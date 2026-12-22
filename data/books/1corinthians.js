// Deep content for 1 Corinthians. Chapters live in data/books/1corinthians/ (four files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1corinthians/part1.js';
import part2 from './1corinthians/part2.js';
import part3 from './1corinthians/part3.js';
import part4 from './1corinthians/part4.js';

export default {
  id: '1corinthians',
  overview: {
    author: 'Paul the apostle, with Sosthenes joining in the greeting (1:1). Paul wrote the final greeting with his own hand (16:21).',
    date: 'About AD 54–55, written from Ephesus during Paul\'s third missionary journey (16:8).',
    setting: 'A letter to the church Paul planted in Corinth, a busy, wealthy and immoral Greek port city (Acts 18). Reports from Chloe\'s household and a letter from the church raised many problems Paul answers (1:11, 7:1).',
    purpose: 'To correct divisions, immorality, lawsuits and disorder in worship, and to answer the church\'s questions about marriage, food offered to idols, spiritual gifts and the resurrection. Paul points them back to Christ crucified, to love above every gift, and to the hope of the resurrection.',
    themes: ['Unity in Christ, not in leaders', 'The message of the cross', 'Holiness in body and life', 'Marriage and singleness', 'Freedom limited by love', 'The Lord\'s Supper', 'Spiritual gifts and one body', 'Love is the greatest', 'The resurrection of Christ and believers'],
    keyPeople: ['Paul', 'Sosthenes', 'Apollos', 'Cephas (Peter)', 'Chloe\'s household', 'Crispus and Gaius', 'Stephanas', 'Timothy', 'Aquila and Priscilla'],
    outline: [
      ['1–4', 'Divisions in the church and the wisdom of the cross'],
      ['5–6', 'Immorality, lawsuits and the body as God\'s temple'],
      ['7', 'Marriage, singleness and contentment'],
      ['8–10', 'Food offered to idols, Paul\'s rights, and warnings from Israel'],
      ['11', 'Head coverings and the Lord\'s Supper'],
      ['12–14', 'Spiritual gifts, the body, love, and orderly worship'],
      ['15', 'The resurrection'],
      ['16', 'The collection, travel plans and greetings'],
    ],
    fits: 'First Corinthians follows Romans among Paul\'s letters. Where Romans explains the gospel, 1 Corinthians shows the gospel applied to a messy, real church. Acts 18 tells how Paul started this church with Aquila and Priscilla.',
    keyVerse: '15:3',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
