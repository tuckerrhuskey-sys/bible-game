// Deep content for 1 Thessalonians. Chapters live in data/books/1thessalonians/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1thessalonians/part1.js';

export default {
  id: '1thessalonians',
  overview: {
    author: 'Paul the apostle, with Silvanus (Silas) and Timothy (1:1).',
    date: 'About AD 50–51, from Corinth, shortly after Timothy returned with news (3:6; Acts 18:5). It is one of Paul\'s earliest letters.',
    setting: 'Paul founded the church in Thessalonica, a major city of Macedonia, but was driven out after a few weeks by opposition (Acts 17:1–10). Worried, he sent Timothy back from Athens. Timothy returned with good news of their faith and love (3:1–6).',
    purpose: 'To thank God for their faith, to remind them of Paul\'s sincere ministry among them, to encourage them in suffering, to urge holy living and brotherly love, and to comfort them about believers who had died by teaching about the Lord\'s return.',
    themes: ['Faith, love and hope', 'Turning from idols to the living God', 'Sincere, gentle ministry', 'Standing firm in affliction', 'Holiness and purity', 'Brotherly love and a quiet life', 'The Lord\'s return', 'Hope for those who have died', 'Rejoice, pray, give thanks'],
    keyPeople: ['Paul', 'Silvanus (Silas)', 'Timothy'],
    outline: [
      ['1', 'Thanks for their faith; an example to all believers'],
      ['2', 'Paul\'s ministry among them; their suffering; his longing to return'],
      ['3', 'Timothy\'s visit and good report; Paul\'s prayer'],
      ['4', 'Living to please God; the coming of the Lord'],
      ['5', 'The day of the Lord; final instructions'],
    ],
    fits: 'First Thessalonians follows Colossians and begins a pair of letters to the same church. Every chapter ends by looking toward Jesus\' coming. Acts 17 tells how the church in Thessalonica began.',
    keyVerse: '4:16',
  },
  chapters: { ...part1 },
};
