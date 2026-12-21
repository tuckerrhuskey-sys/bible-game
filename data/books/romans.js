// Deep content for Romans. Chapters live in data/books/romans/ (four files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './romans/part1.js';
import part2 from './romans/part2.js';
import part3 from './romans/part3.js';
import part4 from './romans/part4.js';

export default {
  id: 'romans',
  overview: {
    author: 'Paul the apostle (1:1), with Tertius writing the letter down as Paul spoke (16:22).',
    date: 'About AD 57, written from Corinth near the end of Paul\'s third missionary journey, just before he took the gift to Jerusalem (15:25–26).',
    setting: 'A letter to the believers in Rome, a church of Jews and Gentiles that Paul had not yet visited. He hoped to see them on his way to Spain (15:24).',
    purpose: 'To lay out the gospel clearly: all people are sinners, and God makes them right with Him by grace through faith in Jesus Christ. Paul also shows how Jews and Gentiles fit into God\'s plan, how believers live by the Spirit, and how they should love and accept one another.',
    themes: ['The gospel is God\'s power to save', 'All have sinned', 'Justified by faith, not works', 'Grace greater than sin', 'Life in the Spirit', 'God\'s faithfulness to Israel', 'A living sacrifice', 'Love and acceptance in the church'],
    keyPeople: ['Paul', 'Abraham', 'David', 'Adam', 'Isaac and Rebekah', 'Jacob and Esau', 'Moses', 'Pharaoh', 'Elijah', 'Phoebe', 'Prisca and Aquila', 'Tertius'],
    outline: [
      ['1:1–17', 'Greeting and theme: the gospel is God\'s power for salvation'],
      ['1:18–3:20', 'All people, Gentile and Jew, are under sin'],
      ['3:21–5:21', 'Justified by faith: Abraham, peace with God, Adam and Christ'],
      ['6–8', 'New life: dead to sin, the struggle, life in the Spirit'],
      ['9–11', 'God\'s plan for Israel and the Gentiles'],
      ['12–15:13', 'Living it out: a living sacrifice, love, authorities, the weak and the strong'],
      ['15:14–16', 'Paul\'s plans, greetings and final warnings'],
    ],
    fits: 'Romans is the first of Paul\'s letters in the New Testament and the longest. It is placed first not because it was written first, but because it is the fullest explanation of the gospel. It comes right after Acts, which ends with Paul arriving in Rome, the city this letter was written to a few years earlier.',
    keyVerse: '1:16',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
