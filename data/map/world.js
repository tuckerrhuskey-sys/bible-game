// Geography: places beyond the Holy Land: Egypt and Sinai, Syria and Mesopotamia, Persia,
// and the Roman world of Acts and the letters.
import { L } from './helpers.js';

export default [
  // ---------- the two kingdoms ----------
  L('israel-kingdom', 'Israel (northern kingdom)', 32.450, 35.300, [
    ['Ten tribes break away and make Jeroboam king', '1 Kings 12:19–20'],
    ['Hosea warns Israel, "They sow the wind and reap the whirlwind"', 'Hosea 8:7'],
    ['Assyria carries Israel into exile', '2 Kings 17:6, 23'],
  ], { kind: 'region', r: 40, aka: ['Israel', 'Ephraim', 'northern kingdom'], modern: 'Israel / West Bank', p: ['jeroboam'], nopin: true }),
  L('judah-kingdom', 'Judah (southern kingdom)', 31.550, 35.050, [
    ['Judah stays loyal to David\'s line under Rehoboam', '1 Kings 12:17, 20'],
    ['Hezekiah trusts the LORD when Assyria invades', '2 Kings 18:5, 13'],
    ['Babylon carries Judah into exile', '2 Kings 25:21'],
  ], { kind: 'region', r: 35, aka: ['Judah', 'southern kingdom'], modern: 'Israel / West Bank', p: ['rehoboam', 'hezekiah'], nopin: true }),

  // ---------- Egypt and Sinai ----------
  L('egypt', 'Egypt', 28.000, 30.800, [
    ['Abram goes down to Egypt in a famine', 'Genesis 12:10'],
    ['Joseph is sold as a slave in Egypt', 'Genesis 39:1'],
    ['Joseph rules Egypt and stores grain for the famine', 'Genesis 41:41–49'],
    ['A new Pharaoh makes Israel slaves', 'Exodus 1:8–11'],
    ['Ten plagues strike the land', 'Exodus 7–12'],
    ['Solomon marries Pharaoh\'s daughter', '1 Kings 3:1'],
    ['Pharaoh Neco takes King Jehoahaz captive to Egypt', '2 Kings 23:34'],
    ['Jeremiah is taken to Egypt against his will', 'Jeremiah 43:6–7'],
    ['Joseph takes Mary and Jesus to Egypt to escape Herod', 'Matthew 2:13–15'],
  ], { k: true, kind: 'region', r: 180, aka: ['Mizraim'], modern: 'Egypt', p: ['joseph', 'potiphar', 'pharaoh', 'moses'], nopin: true }),
  L('goshen', 'Goshen', 30.750, 31.750, [
    ['Jacob\'s family settles in the land of Goshen', 'Genesis 47:5–6'],
    ['The flies and the hail do not touch Goshen', 'Exodus 8:22; 9:26'],
  ], { k: true, kind: 'region', r: 30, modern: 'Egypt', p: ['jacob', 'joseph'] }),
  L('rameses', 'Rameses', 30.800, 31.830, [
    ['The Israelites build the store city of Rameses', 'Exodus 1:11'],
    ['Israel sets out from Rameses on the night of the Passover', 'Exodus 12:37'],
  ], { aka: ['Raamses'], modern: 'Egypt', u: 'Usually identified with Pi-Ramesses near Qantir.', p: ['moses'] }),
  L('succoth-egypt', 'Succoth', 30.550, 32.100, [
    ['Israel\'s first stop after leaving Rameses', 'Exodus 12:37'],
    ['Pithom, the other store city, may be at this site', 'Exodus 1:11'],
  ], { aka: ['Pithom'], modern: 'Egypt', u: 'Possibly Tell el-Maskhuta; not the Succoth in Gilead.' }),
  L('zoan', 'Zoan', 30.977, 31.880, [
    ['God did wonders "in the field of Zoan"', 'Psalms 78:12, 43', 'exodus'],
    ['Isaiah mocks the "fools" who are officials of Zoan', 'Isaiah 19:11'],
  ], { aka: ['Tanis'], modern: 'Egypt' }),
  L('on', 'On', 30.130, 31.310, [
    ['Joseph marries Asenath, daughter of the priest of On', 'Genesis 41:45'],
    ['Jeremiah says Babylon will break the pillars of Heliopolis', 'Jeremiah 43:13'],
  ], { aka: ['Heliopolis', 'Beth Shemesh (Egypt)'], modern: 'Egypt (Cairo)', p: ['joseph'] }),
  L('memphis', 'Memphis', 29.850, 31.250, [
    ['Judah\'s refugees settle in Memphis', 'Jeremiah 44:1'],
    ['Hosea: "Egypt will gather them, Memphis will bury them"', 'Hosea 9:6'],
  ], { aka: ['Noph'], modern: 'Egypt' }),
  L('tahpanhes', 'Tahpanhes', 30.860, 32.170, [
    ['Jeremiah buries stones at Pharaoh\'s palace door here', 'Jeremiah 43:8–10'],
  ], { aka: ['Daphne'], modern: 'Egypt', p: ['jeremiah', 'baruch'] }),
  L('thebes', 'Thebes', 25.700, 32.640, [
    ['Nahum: Nineveh is no better than Thebes, which fell', 'Nahum 3:8–10'],
  ], { aka: ['No-Amon', 'No'], modern: 'Egypt (Luxor)' }),
  L('nile', 'Nile River', 27.600, 30.900, [
    ['Pharaoh dreams of seven cows coming up from the Nile', 'Genesis 41:1–2'],
    ['Baby Moses is hidden in a basket by the river', 'Exodus 2:3'],
    ['Moses strikes the Nile and it turns to blood', 'Exodus 7:20'],
  ], { k: true, kind: 'water', aka: ['the river of Egypt', 'Nile'], modern: 'Egypt', p: ['moses', 'jochebed', 'miriam'], nopin: true }),
  L('alexandria', 'Alexandria', 31.200, 29.920, [
    ['Apollos, a Jew born in Alexandria, comes to Ephesus', 'Acts 18:24'],
    ['Paul sails for Rome on a ship from Alexandria', 'Acts 27:6'],
  ], { modern: 'Egypt', p: ['apollos'] }),
  L('cyrene', 'Cyrene', 32.820, 21.860, [
    ['Simon of Cyrene carries Jesus\' cross', 'Mark 15:21'],
    ['Men from Cyrene first preach to Greeks in Antioch', 'Acts 11:20'],
  ], { modern: 'Libya', p: ['simon-cyrene'] }),
  L('red-sea', 'Red Sea', 28.900, 32.900, [
    ['God parts the sea and Israel crosses on dry ground', 'Exodus 14:21–22'],
    ['Miriam leads the women in song', 'Exodus 15:20–21'],
    ['Solomon builds ships near Elath on the Red Sea', '1 Kings 9:26'],
  ], { k: true, kind: 'water', r: 60, aka: ['Sea of Reeds', 'Yam Suph'], modern: 'Egypt', u: 'Where Israel crossed is debated; the name covers the Gulf of Suez, the Gulf of Aqaba, and lakes near them.', p: ['moses', 'miriam'], nopin: true }),
  L('marah', 'Marah', 29.600, 32.800, [
    ['Moses throws a log in and the bitter water turns sweet', 'Exodus 15:23–25'],
  ], { modern: 'Egypt', u: 'Its site in the wilderness of Shur is unknown.', nopin: true }),
  L('sinai', 'Mount Sinai', 28.539, 33.975, [
    ['God speaks to Moses from the burning bush', 'Exodus 3:1–4'],
    ['God gives the Ten Commandments', 'Exodus 20:1–17'],
    ['Israel worships a golden calf below the mountain', 'Exodus 32:1–6'],
    ['Elijah hears a gentle whisper at Horeb', '1 Kings 19:8–12'],
  ], { k: true, kind: 'mount', aka: ['Horeb', 'Mount Horeb', 'mountain of God'], modern: 'Egypt (Sinai)', u: 'Its true site is debated; this is the traditional Jebel Musa.', p: ['moses', 'aaron', 'elijah'] }),
  L('rephidim', 'Rephidim', 28.700, 33.650, [
    ['Water flows from the rock when Moses strikes it', 'Exodus 17:1–6'],
    ['Israel defeats Amalek while Aaron and Hur hold up Moses\' hands', 'Exodus 17:8–13'],
  ], { aka: ['Massah', 'Meribah'], modern: 'Egypt (Sinai)', u: 'Its site is unknown.', p: ['moses', 'aaron', 'hur', 'joshua'], nopin: true }),
  L('kadesh', 'Kadesh Barnea', 30.687, 34.494, [
    ['The spies return with a bad report and Israel refuses to go in', 'Numbers 13:26–14:4'],
    ['Miriam dies here', 'Numbers 20:1'],
    ['Moses strikes the rock instead of speaking to it', 'Numbers 20:7–12'],
  ], { k: true, aka: ['Kadesh'], modern: 'Egypt (Sinai)', u: 'Usually identified with Ein el-Qudeirat.', p: ['moses', 'miriam', 'caleb', 'joshua'] }),
  L('paran', 'Wilderness of Paran', 30.200, 34.300, [
    ['Hagar and Ishmael live in the wilderness of Paran', 'Genesis 21:21'],
    ['Israel camps here after leaving Sinai', 'Numbers 10:12'],
  ], { kind: 'region', r: 60, aka: ['Paran'], modern: 'Egypt (Sinai) / Israel', p: ['ishmael'], nopin: true }),
  L('hor', 'Mount Hor', 30.317, 35.407, [
    ['Aaron dies on Mount Hor and Eleazar takes his place', 'Numbers 20:25–28'],
  ], { kind: 'mount', modern: 'Jordan', u: 'Tradition puts it near Petra; others suggest a site near Kadesh.', p: ['aaron', 'eleazar'] }),
  L('ezion-geber', 'Ezion Geber', 29.530, 34.980, [
    ['Israel camps here in its wilderness journey', 'Numbers 33:35'],
    ['Solomon\'s fleet sails from here to Ophir', '1 Kings 9:26–28'],
    ['Jehoshaphat\'s ships are wrecked here', '1 Kings 22:48'],
  ], { aka: ['Elath', 'Eilat'], modern: 'Israel / Jordan (Eilat, Aqaba)', p: ['solomon', 'jehoshaphat'] }),
  L('midian', 'Midian', 28.400, 35.300, [
    ['Moses flees to Midian and marries Zipporah', 'Exodus 2:15–21'],
    ['Midianites raid Israel until Gideon defeats them', 'Judges 6:1–6'],
  ], { k: true, kind: 'region', r: 70, aka: ['Midianites'], modern: 'Saudi Arabia', p: ['moses', 'jethro', 'zipporah'], nopin: true }),

  // ---------- Syria and Phoenicia ----------
  L('damascus', 'Damascus', 33.513, 36.292, [
    ['Abram\'s servant Eliezer is from Damascus', 'Genesis 15:2'],
    ['Naaman, commander of Aram, is healed of leprosy', '2 Kings 5:1, 14'],
    ['Ahaz copies an altar he saw in Damascus', '2 Kings 16:10–11'],
    ['Saul meets the risen Jesus on the road to Damascus', 'Acts 9:3–6'],
    ['Ananias lays hands on Saul and he sees again', 'Acts 9:17–18'],
    ['Paul escapes over the wall in a basket', 'Acts 9:24–25'],
  ], { k: true, aka: ['Aram', 'Syria'], modern: 'Syria', p: ['naaman', 'paul', 'ananias-damascus'] }),
  L('hamath', 'Hamath', 35.135, 36.750, [
    ['The northern border of the land runs to Lebo Hamath', 'Numbers 34:8'],
    ['Its king sends gifts to David', '2 Samuel 8:9–10'],
  ], { modern: 'Syria (Hama)' }),
  L('riblah', 'Riblah', 34.450, 36.550, [
    ['Pharaoh Neco puts King Jehoahaz in chains here', '2 Kings 23:33'],
    ['Nebuchadnezzar blinds Zedekiah after killing his sons', '2 Kings 25:6–7'],
  ], { modern: 'Syria', p: ['zedekiah', 'nebuchadnezzar'] }),
  L('lebanon', 'Lebanon', 34.000, 35.900, [
    ['Solomon gets cedars of Lebanon for the temple', '1 Kings 5:6'],
    ['"The righteous grow like a cedar in Lebanon"', 'Psalms 92:12'],
  ], { kind: 'region', r: 40, modern: 'Lebanon', p: ['hiram'], nopin: true }),
  L('carchemish', 'Carchemish', 36.830, 38.020, [
    ['Nebuchadnezzar defeats Pharaoh Neco here', 'Jeremiah 46:2'],
  ], { modern: 'Turkey / Syria', p: ['nebuchadnezzar'] }),
  L('haran', 'Haran', 36.860, 39.030, [
    ['Terah\'s family stops and settles in Haran', 'Genesis 11:31'],
    ['Abram leaves Haran at 75', 'Genesis 12:4'],
    ['Abraham\'s servant finds Rebekah near here', 'Genesis 24:10, 15'],
    ['Jacob works 20 years for Laban', 'Genesis 29:4; 31:41'],
  ], { k: true, aka: ['Paddan Aram', 'Aram Naharaim'], modern: 'Turkey', p: ['terah', 'abraham', 'laban', 'rebekah', 'jacob', 'rachel', 'leah'] }),
  L('euphrates', 'Euphrates River', 34.900, 40.500, [
    ['One of the four rivers flowing from Eden', 'Genesis 2:14'],
    ['God promises Abram land as far as the Euphrates', 'Genesis 15:18'],
    ['The river dries up for the kings of the east', 'Revelation 16:12'],
  ], { k: true, kind: 'water', aka: ['the River', 'the great river'], modern: 'Syria / Iraq', nopin: true }),
  L('tigris', 'Tigris River', 34.600, 43.700, [
    ['One of the four rivers flowing from Eden', 'Genesis 2:14'],
    ['Daniel sees a vision by the great river Tigris', 'Daniel 10:4–6'],
  ], { kind: 'water', aka: ['Hiddekel'], modern: 'Iraq', p: ['daniel'], nopin: true }),

  // ---------- Mesopotamia and Persia ----------
  L('eden', 'Garden of Eden', 31.000, 47.000, [
    ['God plants a garden in the east and puts the man there', 'Genesis 2:8'],
    ['Adam and Eve eat the fruit and are sent out', 'Genesis 3:6, 23–24'],
  ], { k: true, kind: 'region', r: 120, aka: ['Eden'], modern: 'Unknown', u: 'Its location is unknown. Genesis names the Tigris and Euphrates, so it is shown near them.', p: ['adam', 'eve'], nopin: true }),
  L('ararat', 'Mountains of Ararat', 39.700, 44.300, [
    ['Noah\'s ark comes to rest on the mountains of Ararat', 'Genesis 8:4'],
    ['Sennacherib\'s sons escape to the land of Ararat', '2 Kings 19:37'],
  ], { k: true, kind: 'mount', aka: ['Ararat', 'Mount Ararat', 'Urartu'], modern: 'Turkey', u: 'Genesis says the "mountains" of Ararat, a region; the exact peak is unknown.', p: ['noah'] }),
  L('babel', 'Babylon', 32.540, 44.420, [
    ['People build a tower and God confuses their language', 'Genesis 11:4–9'],
    ['Nebuchadnezzar takes Daniel and his friends to Babylon', 'Daniel 1:1–6'],
    ['Three friends are thrown into the fiery furnace', 'Daniel 3:19–25'],
    ['Writing appears on the wall at Belshazzar\'s feast', 'Daniel 5:5, 25–28'],
    ['"By the rivers of Babylon we sat and wept"', 'Psalms 137:1', 'exile'],
    ['Jehoiachin is freed from prison here', '2 Kings 25:27–29'],
  ], { k: true, aka: ['Babel', 'Shinar', 'Chaldea'], names: { beginnings: 'Babel (Shinar)' }, modern: 'Iraq', p: ['nebuchadnezzar', 'daniel', 'shadrach', 'meshach', 'abednego', 'belshazzar', 'jehoiachin'] }),
  L('ur', 'Ur', 30.963, 46.103, [
    ['Haran dies in Ur of the Chaldeans', 'Genesis 11:28'],
    ['God brings Abram out of Ur to give him the land', 'Genesis 15:7'],
  ], { k: true, aka: ['Ur of the Chaldeans'], modern: 'Iraq', u: 'Usually identified with Tell el-Muqayyar.', p: ['terah', 'abraham'] }),
  L('erech', 'Erech', 31.320, 45.640, [
    ['One of the first cities of Nimrod\'s kingdom', 'Genesis 10:10'],
  ], { aka: ['Uruk'], modern: 'Iraq', p: ['nimrod'] }),
  L('nineveh', 'Nineveh', 36.360, 43.150, [
    ['Nimrod builds Nineveh', 'Genesis 10:11'],
    ['Sennacherib goes home to Nineveh and is killed', '2 Kings 19:36–37'],
    ['Jonah preaches and the whole city repents', 'Jonah 3:4–10'],
    ['Nahum announces Nineveh\'s fall', 'Nahum 1:1; 3:7'],
  ], { k: true, modern: 'Iraq (Mosul)', p: ['jonah', 'nahum', 'sennacherib', 'nimrod'] }),
  L('calah', 'Calah', 36.100, 43.330, [
    ['Nimrod builds Calah, "the great city"', 'Genesis 10:11–12'],
  ], { aka: ['Nimrud'], modern: 'Iraq', p: ['nimrod'] }),
  L('assyria', 'Assyria', 36.000, 43.500, [
    ['Tiglath-Pileser takes the northern tribes captive', '2 Kings 15:29'],
    ['Assyria settles Israel\'s exiles in Halah and Gozan', '2 Kings 17:6'],
    ['Isaiah: Assyria is the rod of God\'s anger', 'Isaiah 10:5'],
  ], { kind: 'region', r: 120, modern: 'Iraq', p: ['sennacherib'], nopin: true }),
  L('kebar', 'Kebar River', 32.130, 45.230, [
    ['Ezekiel sees visions of God among the exiles', 'Ezekiel 1:1–3'],
    ['Ezekiel sits stunned for seven days at Tel Abib', 'Ezekiel 3:15'],
  ], { kind: 'water', aka: ['Chebar'], modern: 'Iraq', u: 'A canal near Nippur.', p: ['ezekiel'] }),
  L('susa', 'Susa', 32.190, 48.250, [
    ['Daniel sees a ram and a goat in a vision at Susa', 'Daniel 8:2'],
    ['Esther becomes queen and saves her people', 'Esther 2:17; 8:3–8'],
    ['Nehemiah serves as cupbearer to King Artaxerxes', 'Nehemiah 1:1, 11'],
  ], { k: true, aka: ['Shushan'], modern: 'Iran', p: ['esther', 'mordecai', 'haman', 'ahasuerus', 'vashti', 'nehemiah', 'artaxerxes'] }),
  L('ecbatana', 'Ecbatana', 34.800, 48.520, [
    ['Cyrus\'s decree to rebuild the temple is found here', 'Ezra 6:1–3'],
  ], { aka: ['Achmetha'], modern: 'Iran (Hamadan)', p: ['cyrus', 'darius-mede'] }),
  L('persia', 'Persia', 31.500, 49.000, [
    ['Cyrus, king of Persia, lets the exiles go home', 'Ezra 1:1–3'],
    ['Daniel prospers under Cyrus the Persian', 'Daniel 6:28'],
  ], { k: true, kind: 'region', r: 120, aka: ['Elam', 'Medes and Persians'], modern: 'Iran', p: ['cyrus', 'ahasuerus', 'artaxerxes'], nopin: true }),

  // ---------- Paul's world: Syria, Cyprus, and Asia Minor ----------
  L('antioch', 'Antioch (Syria)', 36.202, 36.160, [
    ['The disciples are first called Christians here', 'Acts 11:26'],
    ['The church sends off Barnabas and Saul', 'Acts 13:1–3'],
    ['Paul confronts Peter face to face', 'Galatians 2:11'],
    ['Paul and Barnabas report what God did among the Gentiles', 'Acts 14:26–27'],
  ], { k: true, aka: ['Antioch', 'Syrian Antioch'], modern: 'Turkey (Antakya)', p: ['barnabas', 'paul'] }),
  L('seleucia', 'Seleucia', 36.120, 35.930, [
    ['Barnabas and Saul set sail from here for Cyprus', 'Acts 13:4'],
  ], { modern: 'Turkey' }),
  L('tarsus', 'Tarsus', 36.917, 34.893, [
    ['Paul\'s hometown, "no ordinary city"', 'Acts 21:39'],
    ['The believers send Saul home to Tarsus', 'Acts 9:30'],
    ['Barnabas goes to Tarsus to find Saul', 'Acts 11:25'],
  ], { k: true, modern: 'Turkey', p: ['paul'] }),
  L('salamis', 'Salamis', 35.180, 33.900, [
    ['Paul and Barnabas preach in its synagogues', 'Acts 13:5'],
  ], { modern: 'Cyprus' }),
  L('paphos', 'Paphos', 34.760, 32.410, [
    ['Elymas the sorcerer is struck blind', 'Acts 13:6–11'],
    ['The proconsul Sergius Paulus believes', 'Acts 13:12'],
  ], { modern: 'Cyprus' }),
  L('cyprus', 'Cyprus', 35.050, 33.300, [
    ['Barnabas is a Levite from Cyprus', 'Acts 4:36'],
    ['Barnabas takes Mark and sails to Cyprus', 'Acts 15:39'],
  ], { kind: 'region', r: 60, aka: ['Kittim'], modern: 'Cyprus', p: ['barnabas', 'john-mark'], nopin: true }),
  L('perga', 'Perga', 36.960, 30.850, [
    ['John Mark leaves Paul and Barnabas and goes home', 'Acts 13:13'],
  ], { modern: 'Turkey', p: ['john-mark'] }),
  L('attalia', 'Attalia', 36.890, 30.700, [
    ['Paul and Barnabas sail home from here', 'Acts 14:25–26'],
  ], { modern: 'Turkey (Antalya)' }),
  L('pisidian-antioch', 'Pisidian Antioch', 38.300, 31.190, [
    ['Paul preaches in the synagogue and the whole city gathers', 'Acts 13:14, 44'],
    ['Paul and Barnabas turn to the Gentiles', 'Acts 13:46–48'],
  ], { aka: ['Antioch in Pisidia'], modern: 'Turkey' }),
  L('iconium', 'Iconium', 37.870, 32.480, [
    ['A great number believe, but a plot forms to stone them', 'Acts 14:1–5'],
  ], { modern: 'Turkey (Konya)' }),
  L('lystra', 'Lystra', 37.580, 32.450, [
    ['Paul heals a lame man and the crowd calls them gods', 'Acts 14:8–12'],
    ['Paul is stoned and left for dead, then gets up', 'Acts 14:19–20'],
    ['Paul takes Timothy along', 'Acts 16:1–3'],
  ], { k: true, modern: 'Turkey', p: ['timothy', 'paul'] }),
  L('derbe', 'Derbe', 37.350, 33.360, [
    ['Paul and Barnabas make many disciples here', 'Acts 14:20–21'],
  ], { modern: 'Turkey' }),
  L('galatia', 'Galatia', 39.300, 32.500, [
    ['Paul travels through Galatia strengthening the disciples', 'Acts 18:23'],
    ['Paul writes: "You foolish Galatians!"', 'Galatians 3:1'],
  ], { kind: 'region', r: 110, aka: ['Galatians'], modern: 'Turkey', nopin: true }),
  L('troas', 'Troas', 39.750, 26.160, [
    ['Paul sees a man of Macedonia calling for help', 'Acts 16:8–10'],
    ['Eutychus falls from a window during Paul\'s long talk', 'Acts 20:9–12'],
    ['Paul left his cloak and scrolls here with Carpus', '2 Timothy 4:13'],
  ], { k: true, modern: 'Turkey', p: ['eutychus'] }),
  L('ephesus', 'Ephesus', 37.940, 27.340, [
    ['Priscilla and Aquila explain the way of God to Apollos', 'Acts 18:24–26'],
    ['Paul teaches daily in the hall of Tyrannus for two years', 'Acts 19:9–10'],
    ['Magic books worth 50,000 coins are burned', 'Acts 19:19'],
    ['A riot breaks out over the goddess Artemis', 'Acts 19:28–34'],
    ['The church that left its first love', 'Revelation 2:1–4'],
  ], { k: true, modern: 'Turkey', p: ['paul', 'priscilla', 'aquila', 'apollos', 'timothy'] }),
  L('miletus', 'Miletus', 37.530, 27.280, [
    ['Paul says goodbye to the Ephesian elders, who weep', 'Acts 20:17, 36–38'],
  ], { modern: 'Turkey' }),
  L('colossae', 'Colossae', 37.790, 29.260, [
    ['Paul writes to the believers here about Christ, the head', 'Colossians 1:2, 18'],
    ['Paul sends Onesimus home to Philemon', 'Colossians 4:9'],
  ], { modern: 'Turkey', p: ['philemon', 'onesimus'] }),
  L('laodicea', 'Laodicea', 37.840, 29.110, [
    ['Paul asks for his letter to be read in Laodicea too', 'Colossians 4:16'],
    ['The lukewarm church, neither hot nor cold', 'Revelation 3:14–16'],
  ], { modern: 'Turkey' }),
  L('smyrna', 'Smyrna', 38.420, 27.140, [
    ['"Be faithful unto death, and I will give you the crown of life"', 'Revelation 2:8–10'],
  ], { modern: 'Turkey (Izmir)' }),
  L('pergamum', 'Pergamum', 39.120, 27.180, [
    ['The church that lives "where Satan\'s throne is"', 'Revelation 2:12–13'],
  ], { aka: ['Pergamos'], modern: 'Turkey' }),
  L('thyatira', 'Thyatira', 38.920, 27.840, [
    ['Lydia, a seller of purple, comes from here', 'Acts 16:14'],
    ['The church that tolerates "Jezebel"', 'Revelation 2:18–20'],
  ], { modern: 'Turkey', p: ['lydia'] }),
  L('sardis', 'Sardis', 38.490, 28.040, [
    ['"You have a name that you are alive, but you are dead"', 'Revelation 3:1'],
  ], { modern: 'Turkey' }),
  L('philadelphia', 'Philadelphia', 38.350, 28.520, [
    ['"I have set before you an open door"', 'Revelation 3:7–8'],
  ], { modern: 'Turkey' }),
  L('patmos', 'Patmos', 37.320, 26.550, [
    ['John receives the Revelation while exiled on the island', 'Revelation 1:9–11'],
  ], { k: true, modern: 'Greece', p: ['john-apostle'] }),
  L('myra', 'Myra', 36.260, 29.980, [
    ['Paul\'s guard puts him on a ship from Alexandria', 'Acts 27:5–6'],
  ], { modern: 'Turkey' }),
  L('asia', 'Asia (province)', 38.600, 28.200, [
    ['The Spirit keeps Paul from preaching in Asia for a time', 'Acts 16:6'],
    ['All Asia hears the word of the Lord', 'Acts 19:10'],
    ['John writes to the seven churches in Asia', 'Revelation 1:4, 11'],
  ], { kind: 'region', r: 110, modern: 'Turkey', nopin: true }),

  // ---------- Greece ----------
  L('macedonia', 'Macedonia', 40.800, 22.800, [
    ['"Come over to Macedonia and help us"', 'Acts 16:9'],
    ['The Macedonian churches give generously out of poverty', '2 Corinthians 8:1–2'],
  ], { kind: 'region', r: 90, modern: 'Greece / North Macedonia', nopin: true }),
  L('neapolis', 'Neapolis', 40.940, 24.410, [
    ['Paul lands in Europe for the first time', 'Acts 16:11'],
  ], { modern: 'Greece (Kavala)' }),
  L('philippi', 'Philippi', 41.013, 24.287, [
    ['Lydia believes by the river and opens her home', 'Acts 16:13–15'],
    ['Paul and Silas sing in prison and an earthquake opens the doors', 'Acts 16:25–26'],
    ['The jailer and his family are baptized', 'Acts 16:30–33'],
    ['Paul writes, "Rejoice in the Lord always"', 'Philippians 4:4'],
  ], { k: true, modern: 'Greece', p: ['lydia', 'silas', 'paul', 'epaphroditus'] }),
  L('amphipolis', 'Amphipolis', 40.820, 23.850, [
    ['Paul and Silas pass through on the way to Thessalonica', 'Acts 17:1'],
  ], { modern: 'Greece' }),
  L('thessalonica', 'Thessalonica', 40.640, 22.940, [
    ['Paul reasons from the Scriptures for three Sabbaths', 'Acts 17:1–4'],
    ['A mob says these men "have turned the world upside down"', 'Acts 17:5–6'],
    ['Paul writes about the Lord\'s coming', '1 Thessalonians 4:16–17'],
  ], { k: true, modern: 'Greece', p: ['silas', 'timothy'] }),
  L('berea', 'Berea', 40.520, 22.200, [
    ['The Bereans examine the Scriptures daily', 'Acts 17:10–11'],
  ], { aka: ['Beroea'], modern: 'Greece (Veria)', p: ['silas', 'timothy'] }),
  L('athens', 'Athens', 37.970, 23.720, [
    ['Paul sees an altar "to an unknown god"', 'Acts 17:22–23'],
    ['Paul speaks at the Areopagus about the risen Christ', 'Acts 17:22, 31'],
  ], { k: true, modern: 'Greece', p: ['paul'] }),
  L('corinth', 'Corinth', 37.906, 22.880, [
    ['Paul makes tents with Aquila and Priscilla', 'Acts 18:1–3'],
    ['The Lord tells Paul, "I have many people in this city"', 'Acts 18:9–11'],
    ['Paul writes to the church about love', '1 Corinthians 13:4–7'],
  ], { k: true, modern: 'Greece', p: ['aquila', 'priscilla', 'apollos', 'paul'] }),
  L('achaia', 'Achaia', 38.000, 22.300, [
    ['Gallio is proconsul of Achaia when Paul is accused', 'Acts 18:12'],
    ['Achaia is ready to give for the poor in Jerusalem', '2 Corinthians 9:2'],
  ], { kind: 'region', r: 80, aka: ['Greece'], modern: 'Greece', nopin: true }),
  L('crete', 'Crete', 35.200, 24.900, [
    ['Paul\'s ship anchors at Fair Havens on Crete', 'Acts 27:7–8'],
    ['Paul leaves Titus on Crete to appoint elders', 'Titus 1:5'],
  ], { k: true, kind: 'region', r: 70, aka: ['Fair Havens', 'Cretans', 'Caphtor'], modern: 'Greece', p: ['titus'] }),

  // ---------- Italy ----------
  L('malta', 'Malta', 35.900, 14.450, [
    ['Paul is shipwrecked and the islanders welcome everyone', 'Acts 28:1–2'],
    ['A viper bites Paul and he shakes it off unharmed', 'Acts 28:3–6'],
  ], { k: true, aka: ['Melita'], modern: 'Malta', p: ['paul'] }),
  L('syracuse', 'Syracuse', 37.070, 15.290, [
    ['Paul\'s ship stays here three days', 'Acts 28:12'],
  ], { modern: 'Italy (Sicily)' }),
  L('rhegium', 'Rhegium', 38.110, 15.650, [
    ['Paul\'s ship reaches the toe of Italy', 'Acts 28:13'],
  ], { modern: 'Italy' }),
  L('puteoli', 'Puteoli', 40.820, 14.120, [
    ['Paul finds believers and stays a week', 'Acts 28:13–14'],
  ], { modern: 'Italy (Pozzuoli)' }),
  L('rome', 'Rome', 41.890, 12.490, [
    ['Claudius orders all Jews to leave Rome', 'Acts 18:2'],
    ['Paul writes to the church in Rome', 'Romans 1:7'],
    ['Paul lives two years under guard, preaching boldly', 'Acts 28:16, 30–31'],
  ], { k: true, modern: 'Italy', p: ['paul', 'priscilla', 'aquila'] }),
];
