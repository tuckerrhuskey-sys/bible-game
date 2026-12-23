// Genre Map: every book's main genre family, plus other families with a big share of it.
// BK(bookId, family, [also]). Easy only asks about books with no "also".
// In questions, families listed in "also" are never offered as wrong answers.
import { BK } from './helpers.js';

export default [
  BK('genesis', 'narrative'), BK('exodus', 'narrative', ['law']), BK('leviticus', 'law'),
  BK('numbers', 'narrative', ['law']), BK('deuteronomy', 'law', ['narrative']),
  BK('joshua', 'narrative'), BK('judges', 'narrative'), BK('ruth', 'narrative'),
  BK('1samuel', 'narrative'), BK('2samuel', 'narrative'), BK('1kings', 'narrative'), BK('2kings', 'narrative'),
  BK('1chronicles', 'narrative'), BK('2chronicles', 'narrative'), BK('ezra', 'narrative'), BK('nehemiah', 'narrative'), BK('esther', 'narrative'),
  BK('job', 'wisdom', ['poetry']), BK('psalms', 'poetry'), BK('proverbs', 'wisdom', ['poetry']),
  BK('ecclesiastes', 'wisdom'), BK('songofsolomon', 'poetry'),
  BK('isaiah', 'prophecy', ['poetry']), BK('jeremiah', 'prophecy', ['narrative']), BK('lamentations', 'poetry', ['prophecy']),
  BK('ezekiel', 'prophecy', ['apocalyptic']), BK('daniel', 'apocalyptic', ['narrative', 'prophecy']),
  BK('hosea', 'prophecy'), BK('joel', 'prophecy'), BK('amos', 'prophecy'), BK('obadiah', 'prophecy'),
  BK('jonah', 'narrative', ['prophecy']), BK('micah', 'prophecy'), BK('nahum', 'prophecy'), BK('habakkuk', 'prophecy', ['poetry']),
  BK('zephaniah', 'prophecy'), BK('haggai', 'prophecy'), BK('zechariah', 'prophecy', ['apocalyptic']), BK('malachi', 'prophecy'),
  BK('matthew', 'gospel'), BK('mark', 'gospel'), BK('luke', 'gospel'), BK('john', 'gospel'), BK('acts', 'narrative'),
  BK('romans', 'letter'), BK('1corinthians', 'letter'), BK('2corinthians', 'letter'), BK('galatians', 'letter'),
  BK('ephesians', 'letter'), BK('philippians', 'letter'), BK('colossians', 'letter'), BK('1thessalonians', 'letter'),
  BK('2thessalonians', 'letter'), BK('1timothy', 'letter'), BK('2timothy', 'letter'), BK('titus', 'letter'), BK('philemon', 'letter'),
  BK('hebrews', 'letter'), BK('james', 'letter'), BK('1peter', 'letter'), BK('2peter', 'letter'),
  BK('1john', 'letter'), BK('2john', 'letter'), BK('3john', 'letter'), BK('jude', 'letter'),
  BK('revelation', 'apocalyptic', ['prophecy', 'letter']),
];
