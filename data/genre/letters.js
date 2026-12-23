// Letter Detective: the 21 New Testament letters. All in our own words.
// LT(bookId, author, to, problem, [clues], key)
//   author   traditional author (Hebrews: unknown)
//   to       who received it
//   problem  the main situation it speaks to, in a short line
//   clues    short facts about its situation, used for "Which letter?" questions.
//            A clue must fit only this letter.
import { LT } from './helpers.js';

export default [
  LT('romans', 'Paul', 'The church in Rome, which Paul hadn\'t visited yet', 'Jews and Gentiles learning they are saved the same way, by faith', [
    'Paul writes ahead of a visit, hoping they\'ll send him on to Spain',
    'The longest explanation of the gospel: all have sinned, and all are justified by faith',
    'Phoebe, a servant of the church at Cenchreae, likely carried it',
    'Chapters 9–11 wrestle with why most of Israel hasn\'t believed',
  ], true),
  LT('1corinthians', 'Paul', 'The church in Corinth', 'Division, immorality, and confusion in a gifted but immature church', [
    'Members were taking each other to court before unbelievers',
    'Some said "I follow Paul," others "I follow Apollos"',
    'Paul answers questions they wrote about marriage and food offered to idols',
    'Some were getting drunk at the Lord\'s Supper while others went hungry',
  ], true),
  LT('2corinthians', 'Paul', 'The church in Corinth, after a painful visit', 'Defending Paul\'s ministry against "super-apostles" who criticized him', [
    'Paul mentions a "thorn in the flesh" he begged God to remove',
    'He lists his beatings, shipwrecks, and sleepless nights to answer his critics',
    'He urges them to finish their collection for the poor believers in Jerusalem',
    'He was once let down in a basket through a window in a wall',
  ]),
  LT('galatians', 'Paul', 'The churches in the region of Galatia', 'Teachers insisting Gentile believers must be circumcised and keep the law', [
    'Paul skips his usual thanksgiving and says he is astonished at them',
    'He tells how he opposed Peter to his face in Antioch',
    'He contrasts the works of the flesh with the fruit of the Spirit',
    'He wrote the closing lines himself in large letters',
  ], true),
  LT('ephesians', 'Paul', 'The church in Ephesus (and likely nearby churches)', 'Gentile and Jewish believers made one new people in Christ', [
    'It says the wall of hostility between Jew and Gentile has been torn down',
    'It ends with putting on the full armor of God',
    'Tychicus carried it, and it has no personal greetings to named people',
    'It describes the church as Christ\'s body and His bride',
  ]),
  LT('philippians', 'Paul', 'The church in Philippi', 'A thank-you from prison, urging joy and unity', [
    'Paul thanks them for a gift brought by Epaphroditus, who nearly died',
    'He asks two women, Euodia and Syntyche, to agree in the Lord',
    'He says that to live is Christ and to die is gain',
    'It includes a hymn about Christ emptying Himself and being exalted',
  ], true),
  LT('colossians', 'Paul', 'The church in Colossae, which Paul hadn\'t visited', 'A false teaching mixing special rules, angel worship, and "deeper" wisdom', [
    'It calls Christ the image of the invisible God, in whom all things hold together',
    'It warns against rules like "don\'t handle, don\'t taste, don\'t touch"',
    'Epaphras, who founded the church, was with Paul as he wrote',
    'Paul asks them to swap letters with the church in Laodicea',
  ]),
  LT('1thessalonians', 'Paul', 'The young church in Thessalonica', 'New believers facing persecution and grieving those who had died', [
    'Paul had to leave the city quickly and sent Timothy back to check on them',
    'He describes the dead in Christ rising first when the Lord returns',
    'He says he cared for them like a nursing mother',
    'He urges them to rejoice always and pray without ceasing',
  ], true),
  LT('2thessalonians', 'Paul', 'The church in Thessalonica, a second time', 'Confusion that the Day of the Lord had already come', [
    'Someone had sent a letter, falsely in Paul\'s name, about the Day of the Lord',
    'It speaks of a "man of lawlessness" who must come first',
    'It says anyone unwilling to work shouldn\'t eat',
  ]),
  LT('1timothy', 'Paul', 'Timothy, leading the church in Ephesus', 'Silencing false teachers and setting the church in order', [
    'It lists qualifications for overseers and deacons',
    'It tells a young leader not to let anyone look down on his youth',
    'It says the love of money is a root of all kinds of evil',
    'It advises a little wine for frequent stomach trouble',
  ], true),
  LT('2timothy', 'Paul', 'Timothy, his "dear son"', 'Passing on the faith as Paul faces death', [
    'Paul says he has finished the race and kept the faith',
    'He asks for his cloak and scrolls, left at Troas',
    'He says all Scripture is God-breathed',
    'He mentions the faith of a grandmother Lois and a mother Eunice',
  ], true),
  LT('titus', 'Paul', 'Titus, left on the island of Crete', 'Appointing elders and teaching good works in a rough culture', [
    'It quotes a local poet: islanders are always liars, evil beasts, lazy gluttons',
    'Paul left him behind to appoint elders in every town',
    'Paul plans to spend the winter in Nicopolis',
  ]),
  LT('philemon', 'Paul', 'Philemon, a believer with a church in his house', 'Welcoming back a runaway slave as a brother in Christ', [
    'Paul plays on a name that means "useful"',
    'He offers to pay back anything the runaway owes',
    'It\'s one short chapter, a personal appeal from prison',
  ], true),
  LT('hebrews', 'Unknown', 'Jewish Christians tempted to drift back', 'Showing that Jesus is greater than angels, Moses, priests, and sacrifices', [
    'It calls Jesus a high priest in the order of Melchizedek',
    'It lists heroes of faith from Abel to Rahab',
    'It gives warnings not to drift away or fall away',
    'It never names its writer, and says "those from Italy greet you"',
  ], true),
  LT('james', 'James, the brother of Jesus', 'The twelve tribes scattered abroad', 'Faith that is real must show up in how you live', [
    'It says faith without works is dead',
    'It warns that the tongue is a small fire that sets a forest ablaze',
    'It scolds believers for giving the best seat to a rich visitor',
    'It reads much like Proverbs, packed with short commands',
  ], true),
  LT('1peter', 'Peter', 'Believers scattered across five provinces of Asia Minor', 'Living with hope while suffering for being Christian', [
    'It calls believers exiles and foreigners in the world',
    'It says not to be surprised at the fiery trial',
    'It describes believers as living stones and a royal priesthood',
    'It sends greetings from "she who is in Babylon" and from Mark',
  ], true),
  LT('2peter', 'Peter', 'Believers who had received the same faith', 'False teachers, and scoffers asking where Jesus\' promised return is', [
    'It says with the Lord a day is like a thousand years',
    'It mentions being on the holy mountain when the Father spoke',
    'It calls some of Paul\'s letters hard to understand',
  ]),
  LT('1john', 'John', 'Churches he calls "my little children"', 'Teachers who denied Jesus came in the flesh had left the church', [
    'It says God is light and God is love',
    'It warns about antichrists who went out from among them',
    'It says it was written so that you may know you have eternal life',
  ], true),
  LT('2john', 'John ("the elder")', 'The "chosen lady and her children"', 'Not welcoming traveling teachers who deny Christ', [
    'It is addressed to a chosen lady and her children',
    'It says not to welcome deceivers into your house',
    'The writer says he hopes to talk face to face rather than with paper and ink',
  ]),
  LT('3john', 'John ("the elder")', 'Gaius, a dear friend', 'Hospitality for traveling missionaries, and a leader who refused it', [
    'It praises Gaius for welcoming traveling believers',
    'It warns about Diotrephes, who loves to be first',
    'It speaks well of a man named Demetrius',
  ]),
  LT('jude', 'Jude, brother of James', 'Those called and kept by God', 'Ungodly people slipping into the church and twisting grace', [
    'It urges readers to contend for the faith once delivered to the saints',
    'It mentions Michael the archangel disputing about Moses\' body',
    'It ends with "Now to Him who is able to keep you from stumbling"',
  ]),
];
