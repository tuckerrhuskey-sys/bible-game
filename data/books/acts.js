// Deep content for Acts. Chapters live in data/books/acts/ (seven files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './acts/part1.js';
import part2 from './acts/part2.js';
import part3 from './acts/part3.js';
import part4 from './acts/part4.js';
import part5 from './acts/part5.js';
import part6 from './acts/part6.js';
import part7 from './acts/part7.js';

export default {
  id: 'acts',
  overview: {
    author: 'Luke, the doctor and companion of Paul who wrote the Gospel of Luke. Both books are addressed to Theophilus (1:1), and the "we" passages (starting at 16:10) show Luke traveling with Paul.',
    date: 'Probably about AD 62, since it ends with Paul still under house arrest in Rome.',
    setting: 'About thirty years, from Jesus\' ascension near Jerusalem to Paul preaching in Rome, moving through Judea, Samaria, Syria, Cyprus, Asia Minor, Greece and across the Mediterranean.',
    purpose: 'To show how the risen Jesus, through the Holy Spirit, spread the good news "in Jerusalem, in all Judea and Samaria, and to the uttermost parts of the earth" (1:8), and that the gospel is for Jews and Gentiles alike.',
    themes: ['The Holy Spirit empowers witnesses', 'The gospel spreads from Jerusalem to Rome', 'Gentiles welcomed by grace', 'Bold preaching in the face of persecution', 'The resurrection of Jesus', 'Prayer and the life of the church', 'God\'s plan cannot be stopped'],
    keyPeople: ['Peter', 'John', 'Stephen', 'Philip', 'Saul (Paul)', 'Barnabas', 'Cornelius', 'James', 'Silas', 'Timothy', 'Lydia', 'Aquila and Priscilla', 'Apollos', 'Felix', 'Festus', 'King Agrippa'],
    outline: [
      ['1–2', 'Ascension and Pentecost'],
      ['3–7', 'The church in Jerusalem: healing, persecution, Stephen'],
      ['8–12', 'The gospel to Samaria and the Gentiles; Saul converted; Peter and Cornelius'],
      ['13–14', 'Paul\'s first missionary journey'],
      ['15', 'The Jerusalem council'],
      ['16–18:22', 'Paul\'s second missionary journey'],
      ['18:23–21:16', 'Paul\'s third missionary journey'],
      ['21:17–26', 'Paul arrested and on trial'],
      ['27–28', 'Voyage, shipwreck and Rome'],
    ],
    fits: 'Acts is the only history book in the New Testament and the bridge between the Gospels and the letters. It is the second volume of Luke\'s work, continuing what Jesus "began both to do and to teach" (1:1). It gives the background for many of Paul\'s letters, showing how churches in places like Philippi, Thessalonica, Corinth and Ephesus began.',
    keyVerse: '1:8',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7 },
};
