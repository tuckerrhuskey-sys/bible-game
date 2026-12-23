// History & Culture: the early church's world (Acts, the letters, Revelation).
import { K, C, M, L, LK, G, X, A } from './helpers.js';

export default {
  name: 'The Early Church\'s World', icon: '🕊️', span: 'Acts – Revelation', see: 'church',
  intro: 'The gospel spread through a Greek-speaking Roman world full of roads, ships, temples, and slaves. Paul used his Roman citizenship, worked with his hands, and wrote letters in the standard style of the day. Believers met in homes and wrestled with meat offered to idols, emperor worship, and persecution, while Jerusalem itself fell in AD 70.',
  cards: [
    K('Roads, ships, and peace', 'Rome\'s empire brought the "Roman peace": stone roads, safer sea lanes, one government, and Greek as a shared language from Syria to Italy. Paul traveled thousands of miles by road and ship. The very things that held the empire together carried the gospel across it.', 'Acts 13–28; Galatians 4:4', [
      M(1, 'What helped the gospel spread quickly in the Roman world?', 'Roads, sea routes, and a shared language', ['Printed books and weekly newspapers', 'Horse-drawn mail coaches on every road', 'One religion that everyone already followed']),
      M(2, 'Which language could Paul use almost everywhere he went?', 'Greek', ['Latin', 'Hebrew', 'Persian']),
      M(3, 'What was the "Roman peace" called?', 'Pax Romana', ['Lex Romana', 'Via Appia', 'Senatus Populus']),
    ]),
    K('Roman citizenship', 'Only some people in the empire were Roman citizens. Citizens could not be flogged without a trial or crucified, and they could appeal to Caesar. Paul was born a citizen, unlike the Roman commander who had bought his. Paul used it to protect the church in Philippi and to get to Rome.', 'Acts 16:37–39; 22:25–29; 25:10–12', [
      M(1, 'What right let Paul take his case to Rome?', 'Appealing to Caesar as a citizen', ['Being a member of the Sanhedrin', 'Being a Pharisee from Tarsus', 'Owning land in Jerusalem']),
      M(2, 'Why were the Philippian officials afraid after beating Paul?', 'They had beaten a Roman citizen without a trial', ['Paul\'s friends had threatened to attack them', 'An earthquake had just broken open their jail', 'The emperor himself was visiting the city']),
      M(2, 'How had the Roman commander in Jerusalem become a citizen?', 'He paid a large sum for it', ['He was born in Rome', 'He served twenty years in the army', 'He married a Roman']),
    ]),
    K('Greek and Roman gods', 'Every city had its gods and temples. At Lystra the crowd thought Barnabas and Paul were Zeus and Hermes. Ephesus was famous for its great Temple of Artemis. Athens was so full of idols that it had an altar "to an unknown god," which Paul used to preach.', 'Acts 14:11–13; 17:16–23; 19:23–35', [
      M(1, 'Whom did the people of Lystra think Barnabas and Paul were?', 'Zeus and Hermes', ['Apollo and Ares', 'Jupiter and Mars', 'Artemis and Athena']),
      M(2, 'Which goddess had a world-famous temple in Ephesus?', 'Artemis', ['Aphrodite', 'Athena', 'Hera']),
      M(2, 'What altar did Paul find in Athens?', 'An altar to an unknown god', ['An altar to the God of Israel', 'An altar to Caesar the Lord', 'An altar to all the Muses']),
    ]),
    K('Emperor worship', 'Across the empire, temples honored Rome and its emperors, and some emperors were called "lord" and "son of god." Offering incense to Caesar was a sign of loyalty. Christians who said "Jesus is Lord" and refused could be seen as traitors. Revelation\'s churches lived under this pressure.', 'Revelation 2:13; 13:4, 15; Philippians 2:11', [
      M(1, 'What did Christians confess that clashed with emperor worship?', '"Jesus is Lord"', ['"God is love"', '"Christ is risen"', '"Peace be with you"']),
      M(2, 'What did offering incense to Caesar show?', 'Loyalty to Rome and its emperor', ['Thanks for a good harvest', 'Sorrow for one\'s sins against the gods', 'Membership in a trade guild']),
      M(3, 'Which church lived where "Satan\'s throne" was?', 'Pergamum', ['Smyrna', 'Sardis', 'Philadelphia']),
    ]),
    C('Food offered to idols', 'Much of the meat sold in a city\'s market had first been sacrificed at a pagan temple, and temples had dining rooms where guilds and families feasted. Should Christians eat it? The Jerusalem Council asked Gentiles to avoid it, and Paul taught that idols are nothing, but love for weaker believers comes first.', 'Acts 15:28–29; 1 Corinthians 8; 10:25–31', [
      M(1, 'Where did much of the market meat come from?', 'Sacrifices at pagan temples', ['Farms owned by the church', 'Ships from Egypt', 'The Jewish Temple']),
      M(2, 'What did Paul say should guide whether to eat it?', 'Love for weaker believers', ['The price in the market', 'The day of the week', 'The advice of the priests']),
      M(3, 'What did Paul say to do when buying meat in the market?', 'Eat it without asking questions of conscience', ['Always ask the seller where it came from', 'Never buy meat that was sold on the first day of the week', 'Pray over it seven times first']),
    ]),
    C('Corinth', 'Corinth sat on a narrow isthmus with a harbor on each side, so it was rich, crowded, and famous for loose living. It hosted the Isthmian Games every two years, which helps explain Paul\'s pictures of runners and boxers. Paul stayed there eighteen months.', 'Acts 18:1–18; 1 Corinthians 9:24–27', [
      M(1, 'Why was Corinth so wealthy?', 'It had harbors on two seas and controlled trade', ['It had the largest silver mine in Greece', 'It was the capital city of the whole Roman Empire', 'It was the home of the Olympic Games']),
      M(2, 'Which games, held near Corinth, shape Paul\'s athletic pictures?', 'The Isthmian Games', ['The Olympic Games', 'The Roman Circus', 'The Pythian Games']),
      M(2, 'How long did Paul stay in Corinth?', 'Eighteen months', ['Three weeks', 'Three whole years', 'Seven days']),
    ]),
    C('Philosophers in Athens', 'Athens was still the home of philosophy. Epicureans thought the gods were far off and the goal of life was a calm pleasure. Stoics taught living by reason in line with a divine order. Paul debated both and spoke to the Areopagus, a council named for the hill where it once met.', 'Acts 17:16–34', [
      M(2, 'Which two schools of philosophers debated Paul in Athens?', 'Epicureans and Stoics', ['Pharisees and Sadducees', 'Platonists and Cynics', 'Gnostics and Essenes']),
      M(2, 'What was the Areopagus?', 'A council named for a hill in Athens', ['The marketplace in the middle of Corinth', 'A Roman fort built beside Jerusalem\'s Temple', 'A temple to Zeus on the island of Malta']),
      M(3, 'What made some Athenians sneer at Paul?', 'He spoke of the resurrection of the dead', ['He spoke Greek with an accent', 'He refused to eat with them', 'He had brought no letters of introduction with him']),
    ]),
    C('Slavery in Rome', 'Slaves made up a large share of the people in Roman cities and did everything from farm work to teaching and bookkeeping. Many could hope to be freed. Paul sent the runaway slave Onesimus back to Philemon "no longer as a slave, but as a dear brother," and taught that in Christ there is neither slave nor free.', 'Philemon 10–16; Galatians 3:28; 1 Corinthians 7:21', [
      M(1, 'Who was Onesimus?', 'A runaway slave of Philemon', ['A Roman judge at Caesarea', 'A jailer in Philippi', 'A tentmaker in Corinth']),
      M(2, 'How did Paul ask Philemon to receive Onesimus?', 'As a dear brother', ['As a hired worker', 'As a prisoner', 'As a stranger']),
      M(3, 'What kinds of work did Roman slaves do?', 'Everything from farming to teaching', ['Only mining in faraway provinces', 'Only fighting as gladiators in arenas', 'Only cooking in the houses of the rich']),
    ]),
    C('House churches', 'There were no church buildings for the first two centuries. Believers met in homes, often of wealthier members who acted as patrons, like Lydia in Philippi or Priscilla and Aquila. A large house might hold a few dozen people, so a city\'s church was several house groups.', 'Acts 16:14–15, 40; Romans 16:3–5; Philemon 2', [
      M(1, 'Where did early Christians usually meet?', 'In homes', ['In church buildings', 'In Roman temples', 'In public baths']),
      M(2, 'Who opened her home to Paul in Philippi?', 'Lydia, a seller of purple cloth', ['Phoebe, a deacon from Cenchreae', 'Dorcas, a seamstress in Joppa', 'Rhoda, a servant girl in Jerusalem']),
      M(3, 'Why did a city\'s church meet in several places?', 'A house could hold only a few dozen', ['Rome banned big religious meetings', 'Each group spoke a different language', 'They met in secret caves instead']),
    ]),
    C('Paul the tentmaker', 'Paul supported himself by making tents, probably from leather or woven goat hair, working alongside Priscilla and Aquila in Corinth. Rabbis were expected to learn a trade. He chose not to take pay so no one could say he preached for money.', 'Acts 18:1–3; 20:34; 1 Thessalonians 2:9', [
      M(1, 'What was Paul\'s trade?', 'Tentmaking', ['Fishing', 'Carpentry', 'Pottery']),
      M(2, 'Whom did Paul work with in Corinth?', 'Priscilla and Aquila', ['Barnabas and Mark', 'Silas and Timothy', 'Luke and Titus']),
      M(2, 'Why did Paul work instead of taking pay?', 'So no one could say he preached for money', ['Because the churches were all too poor', 'Because Roman law banned paying any traveling teachers', 'Because Peter had told him to']),
    ]),
    C('How letters worked', 'Ancient letters followed a pattern: sender, recipient, greeting, thanksgiving, the main message, and closing greetings. Paul\'s letters follow it. He usually dictated to a scribe, like Tertius, who wrote Romans, then added a few lines in his own large handwriting. Trusted friends like Phoebe and Tychicus carried them.', 'Romans 16:1–2, 22; Galatians 6:11; Colossians 4:7–8', [
      M(1, 'How did ancient letters begin?', 'With the sender\'s name, then the recipient\'s', ['With the date and the day\'s weather', 'With a long prayer to all of the city\'s gods', 'With the place where it was written']),
      M(2, 'Who wrote down Romans as Paul dictated?', 'Tertius', ['Timothy', 'Titus', 'Tychicus']),
      M(2, 'Why does Paul mention writing in large letters with his own hand?', 'He added his own lines after a scribe wrote the rest', ['His eyes had grown too weak to read anything written small', 'He was writing to a church of young children', 'It was the only scrap of paper he could find']),
      M(3, 'Who probably carried the letter to the Romans?', 'Phoebe', ['Priscilla', 'Lydia', 'Junia']),
    ]),
    C('Sailing season', 'Sailing the Mediterranean was dangerous from about mid-September and closed for winter by November. Luke notes "the Fast," the Day of Atonement in autumn, had already passed when Paul warned against sailing. His ship, an Alexandrian grain ship bound for Rome, was wrecked on Malta.', 'Acts 27:6–12, 39–44; 28:1', [
      M(1, 'Where was Paul shipwrecked?', 'Malta', ['Crete', 'Cyprus', 'Sicily']),
      M(2, 'What does "the Fast" in Acts 27 tell us?', 'It was autumn, when sailing grew dangerous', ['The sailors had run out of food', 'It was the start of the heavy spring rains', 'Paul was refusing to eat on board']),
      M(3, 'What kind of ship was Paul on?', 'An Alexandrian grain ship bound for Rome', ['A Roman warship carrying soldiers', 'A small fishing boat borrowed from Galilee', 'A merchant ship full of purple dye']),
    ]),
    C('Nero and the fire', 'In AD 64 a great fire burned much of Rome. The emperor Nero blamed the Christians and had many executed horribly. Early Christian tradition says Peter and Paul were both martyred in Rome under Nero. Paul\'s last letter, 2 Timothy, was written as he awaited death.', '2 Timothy 4:6–8; 1 Peter 4:12–16', [
      M(1, 'Whom did Nero blame for the great fire of Rome?', 'The Christians', ['The Jews', 'The Greeks', 'The Roman Senate']),
      M(2, 'Which letter did Paul write as he faced death?', '2 Timothy', ['Galatians', 'Philippians', 'Titus']),
      M(3, 'When did the great fire of Rome happen?', 'AD 64', ['AD 30', 'AD 70', 'AD 95']),
    ]),
    C('The fall of Jerusalem', 'The Jews revolted against Rome in AD 66. In AD 70 the Roman general Titus captured Jerusalem and burned the Temple, so that not one stone was left on another, just as Jesus had warned. Temple sacrifices ended, and the Sadducees faded away.', 'Mark 13:1–2; Luke 19:41–44; 21:20–24', [
      M(1, 'When was Herod\'s Temple destroyed?', 'AD 70', ['AD 30', 'AD 135', '586 BC']),
      M(2, 'Which Roman general captured Jerusalem?', 'Titus', ['Pompey', 'Pilate', 'Nero']),
      M(2, 'Which group disappeared with the Temple?', 'The Sadducees', ['The Pharisees', 'The Christians', 'The Samaritans']),
    ]),
    C('The seven churches', 'The seven churches of Revelation were real cities in western Asia Minor, lying in a loop along a Roman road, in the order a messenger would visit them. Jesus\'s words fit each city. Laodicea was rich and proud, made eye salve, and piped in water that arrived lukewarm.', 'Revelation 1:11; 3:14–18', [
      M(1, 'Where were the seven churches of Revelation?', 'Western Asia Minor (modern Turkey)', ['Southern Greece (Achaia)', 'Northern Egypt (along the Nile Delta)', 'Around Jerusalem (Judea)']),
      M(2, 'Which city\'s water was lukewarm?', 'Laodicea', ['Ephesus', 'Smyrna', 'Thyatira']),
      M(3, 'What might explain the order of the seven letters?', 'A messenger\'s route along a Roman road', ['The size of each city\'s population', 'The age of each church, oldest first', 'Each city\'s distance from Rome itself']),
    ]),
    C('Jews and Gentiles together', 'As Gentiles joined, a big question arose: did they need to be circumcised and keep the Law of Moses? The Jerusalem Council said no. Eating together was still hard; Paul confronted Peter in Antioch for pulling back from Gentile tables.', 'Acts 15:1–29; Galatians 2:11–14', [
      M(1, 'What did the Jerusalem Council decide about Gentiles?', 'They did not need to be circumcised', ['They had to keep every one of the food laws', 'They could not join the church', 'They had to move to Jerusalem']),
      M(2, 'Where did Paul confront Peter about eating with Gentiles?', 'Antioch', ['Jerusalem', 'Rome', 'Corinth']),
    ]),
    C('Ephesus', 'Ephesus was the leading city of the province of Asia, with the Temple of Artemis and a theater seating around 25,000. Paul stayed over two years. New believers burned magic books worth 50,000 silver coins, and silversmiths who made Artemis shrines started a riot in the theater.', 'Acts 19', [
      M(1, 'Who started the riot in Ephesus?', 'Silversmiths who made shrines of Artemis', ['Jewish leaders who came from Jerusalem', 'Roman soldiers who were off duty', 'Sailors who had landed at the harbor']),
      M(2, 'What did new believers in Ephesus burn?', 'Their books of magic', ['Their statues of Zeus', 'Their Roman coins', 'Their family records']),
      M(3, 'About how many people could the Ephesus theater hold?', '25,000', ['500', '2,000', '100,000']),
    ]),
  ],
  timeline: [
    LK(30, 'The Holy Spirit comes at Pentecost (about 30)', 'Acts 2'),
    L(34, 'Saul meets the risen Jesus near Damascus', 'Acts 9:1–9'),
    LK(49, 'The Jerusalem Council meets', 'Acts 15'),
    L(51, 'Paul stands before Gallio in Corinth', 'Acts 18:12–17'),
    L(54, 'Nero becomes emperor', 'Acts 25:11'),
    LK(64, 'Great fire of Rome; Nero blames Christians', '1 Peter 4:12'),
    L(66, 'The Jewish revolt against Rome begins', 'Luke 21:20'),
    LK(70, 'Titus destroys Jerusalem and the Temple', 'Mark 13:2'),
    L(73, 'Masada, the last rebel fortress, falls', 'Luke 19:43–44'),
    L(95, 'John\'s Revelation is likely written on Patmos', 'Revelation 1:9'),
  ],
  groups: [
    G('romans', 'Could not legally be flogged without a trial if they were citizens', 'Acts 22:25'),
    G('romans', 'Their emperor Claudius ordered all Jews to leave Rome', 'Acts 18:2'),
    G('greeks', 'In Athens, they loved to spend their time hearing new ideas', 'Acts 17:21'),
    G('greeks', 'At Lystra, they called Barnabas Zeus and Paul Hermes', 'Acts 14:12'),
    G('pharisees', 'Some believers from this party insisted Gentiles be circumcised', 'Acts 15:5'),
    G('sadducees', 'Were annoyed that the apostles preached resurrection in Jesus', 'Acts 4:1–2'),
    G('sanhedrin', 'Stephen stood trial before them, his face like an angel\'s', 'Acts 6:12–15'),
    G('elders', 'Paul and Barnabas appointed them in every church', 'Acts 14:23'),
    G('prophets', 'Agabus, one of them, predicted a famine and Paul\'s arrest', 'Acts 11:28; 21:10–11'),
    G('kings', 'Herod Agrippa, one of them, killed James with the sword', 'Acts 12:1–2'),
  ],
  shock: [
    X('Acts 16:37–38', 'Why do the city officials panic when they hear Paul is a Roman?', 'Beating a citizen without a trial was illegal', ['Paul threatened to call down fire on their city', 'They feared Paul would start a riot in the city', 'Roman citizens were all rich and very powerful']),
    X('Acts 14:11–13', 'Why does Lystra\'s priest of Zeus want to sacrifice to Paul and Barnabas?', 'Local stories told of Zeus and Hermes visiting people in disguise', ['They thought Paul was the new Roman governor of the province, arriving in secret', 'It was the custom for every traveler who healed someone', 'They wanted Paul to pay for the sacrifice and the feast']),
    X('Acts 19:24–27', 'Why do the silversmiths of Ephesus riot?', 'Fewer Artemis worshipers meant fewer shrines sold', ['Paul had stolen silver from the temple treasury', 'The Romans had raised their taxes', 'Christians had refused to buy any of their tools']),
    X('1 Corinthians 8:1–10', 'Why do the Corinthians argue about eating meat?', 'Most market meat came from pagan temple sacrifices', ['Meat had been banned in the city by the Roman governor', 'The Law of Moses was read aloud to them every week', 'Only priests were allowed to eat meat in Corinth']),
    X('Acts 17:23', 'Why would Athens have an altar "to an unknown god"?', 'They wanted to be sure no god was left out and offended', ['A famous god had forgotten his own name', 'It was built long ago by visiting Jewish traders from Alexandria', 'It was the altar for worshiping the emperor alone']),
    X('Revelation 3:15–16', 'Why does Jesus call Laodicea "lukewarm"?', 'Its piped water arrived tepid, not hot or cold like nearby towns\'', ['The city sat high on a mountain where snow fell nearly all year long', 'The people of Laodicea drank warm wine at every meal', 'The church there met only on the hottest summer nights']),
    X('Acts 27:9', 'Why is it a warning that "the Fast was already over"?', 'The autumn Day of Atonement meant safe sailing was ending', ['The sailors had already eaten all the food on board', 'Paul had promised God he would fast and pray until they reached Rome', 'Jewish law banned any sailing in the days after a fast']),
    X('Galatians 6:11', 'Why does Paul point out "large letters" in his own hand?', 'A scribe wrote letters down; the sender wrote the last lines', ['He was writing in Hebrew letters to the Gentile churches of Galatia', 'He had run out of papyrus and had to write bigger', 'He was too angry with them to write neatly anymore']),
    X('Philemon 16', 'Why is it radical to call a slave "a dear brother"?', 'In Roman society slaves were property, not family', ['Slaves were not allowed to have names', 'It meant Onesimus had just become a Roman citizen by law', 'It required Philemon to adopt him legally']),
    X('1 Corinthians 11:20–22', 'Why do some get drunk at the Lord\'s Supper while others go hungry?', 'The wealthy ate first; the poor and slaves came late', ['They had completely run out of bread and wine by the time all arrived', 'The meal was only meant for the church leaders', 'Some were fasting for a festival that week']),
  ],
  finds: [
    A('The Gallio inscription', 'Delphi, Greece', 'A letter of Claudius naming Gallio as proconsul, helping date Paul in Corinth', 'Acts 18:12', 52, true),
    A('The Erastus inscription', 'Corinth, Greece', 'A paving stone naming Erastus, who paid for it as a city official', 'Romans 16:23', 50),
    A('The Arch of Titus', 'The Roman Forum, Rome', 'Soldiers carrying the Temple\'s lampstand away from Jerusalem', 'Luke 21:6', 81, true),
    A('The theater of Ephesus', 'Ephesus, Turkey', 'The huge theater where the crowd rioted for Artemis', 'Acts 19:29', 50),
    A('The politarch inscriptions', 'Thessalonica (Thessaloniki), Greece', 'The title "politarchs" for city officials, the same word Luke uses', 'Acts 17:6', 50),
    A('The John Rylands fragment (P52)', 'Egypt (now in Manchester)', 'A scrap of John 18, the oldest known New Testament fragment', 'John 18:31–33', 125, true),
  ],
};
