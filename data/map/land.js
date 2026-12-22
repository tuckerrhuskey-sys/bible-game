// Geography: places in the Holy Land (Canaan / Israel and Judah / Judea, Samaria, Galilee),
// and the lands just east of the Jordan.
import { L } from './helpers.js';

const WB = 'West Bank';

export default [
  // ---------- Judah and Jerusalem ----------
  L('jerusalem', 'Jerusalem', 31.778, 35.235, [
    ['Melchizedek, king of Salem, blesses Abram', 'Genesis 14:18–20'],
    ['Abraham offers Isaac on a mountain in the land of Moriah', 'Genesis 22:2'],
    ['David captures the stronghold of Zion from the Jebusites', '2 Samuel 5:6–7'],
    ['David brings the ark up to the city with dancing', '2 Samuel 6:12–15'],
    ['Solomon builds the temple on Mount Moriah', '2 Chronicles 3:1'],
    ['The angel of the LORD strikes the Assyrian camp outside the city', '2 Kings 19:35'],
    ['Babylon burns the temple and the city walls', '2 Kings 25:8–10'],
    ['The returned exiles rebuild the altar and the temple', 'Ezra 3:2–3'],
    ['Nehemiah rebuilds the walls in 52 days', 'Nehemiah 6:15'],
    ['Simeon and Anna meet baby Jesus at the temple', 'Luke 2:25–38'],
    ['Jesus, age 12, stays behind in the temple', 'Luke 2:41–47'],
    ['Jesus rides in on a donkey as crowds shout Hosanna', 'Matthew 21:8–10'],
    ['Jesus is crucified outside the city and rises again', 'John 19:17–18'],
    ['The Spirit comes at Pentecost and 3,000 believe', 'Acts 2:1–4, 41'],
    ['Stephen is stoned outside the city', 'Acts 7:58'],
    ['The apostles and elders meet about the Gentiles', 'Acts 15:6'],
    ['Paul is arrested at the temple', 'Acts 21:30–33'],
  ], { k: true, aka: ['Salem', 'Jebus', 'Zion', 'Moriah'], m: ['Jerusalem temple', 'Jerusalem (in visions)'], names: { patriarchs: 'Salem (Moriah)', judges: 'Jebus' }, modern: 'Jerusalem', p: ['melchizedek', 'david', 'solomon', 'nehemiah', 'jesus', 'stephen'] }),
  L('mount-of-olives', 'Mount of Olives', 31.778, 35.244, [
    ['David climbs it weeping as he flees from Absalom', '2 Samuel 15:30'],
    ['Zechariah sees the LORD\'s feet stand on it', 'Zechariah 14:4'],
    ['Jesus teaches about the end of the age', 'Matthew 24:3'],
    ['Jesus prays in Gethsemane at its foot', 'Matthew 26:30, 36'],
    ['Jesus ascends into heaven from here', 'Acts 1:9–12'],
  ], { kind: 'mount', aka: ['Olivet', 'Gethsemane'], modern: 'Jerusalem', nopin: true }),
  L('bethany', 'Bethany', 31.771, 35.261, [
    ['Jesus raises Lazarus from the dead', 'John 11:43–44'],
    ['Mary anoints Jesus\' feet with costly perfume', 'John 12:1–3'],
    ['Jesus stays here during his last week', 'Mark 11:11'],
  ], { aka: ['Bethany (near Jerusalem)'], modern: WB, p: ['lazarus', 'martha', 'mary-bethany'] }),
  L('bethlehem', 'Bethlehem', 31.705, 35.200, [
    ['Rachel dies giving birth to Benjamin on the way', 'Genesis 35:19'],
    ['Naomi and Ruth return here at the barley harvest', 'Ruth 1:19–22'],
    ['Boaz marries Ruth at the town gate', 'Ruth 4:9–13'],
    ['Samuel anoints David, Jesse\'s youngest son', '1 Samuel 16:1, 13'],
    ['Micah foretells a ruler coming from this little town', 'Micah 5:2'],
    ['Jesus is born and laid in a manger', 'Luke 2:4–7'],
    ['Magi from the east come to worship the child', 'Matthew 2:1–11'],
    ['Herod kills the boys two years old and under', 'Matthew 2:16'],
  ], { k: true, aka: ['Ephrath', 'Ephrathah', 'Bethlehem Ephrathah'], names: { patriarchs: 'Ephrath (Bethlehem)' }, modern: WB, p: ['ruth', 'boaz', 'naomi', 'jesse'] }),
  L('hebron', 'Hebron', 31.530, 35.095, [
    ['Abram settles by the oaks of Mamre', 'Genesis 13:18'],
    ['Abraham buys the cave of Machpelah to bury Sarah', 'Genesis 23:17–19'],
    ['The twelve spies see giants and huge grapes nearby', 'Numbers 13:22–23'],
    ['Caleb is given Hebron for following the LORD fully', 'Joshua 14:13–14'],
    ['David is anointed king of Judah and reigns here', '2 Samuel 2:1–4'],
    ['Absalom starts his revolt here', '2 Samuel 15:10'],
  ], { k: true, aka: ['Mamre', 'Kiriath Arba', 'Machpelah'], modern: WB, p: ['abraham', 'sarah', 'caleb'] }),
  L('beersheba', 'Beersheba', 31.245, 34.840, [
    ['Hagar and Ishmael wander in its wilderness', 'Genesis 21:14'],
    ['Abraham and Abimelech swear an oath over a well', 'Genesis 21:31'],
    ['God appears to Isaac and he builds an altar', 'Genesis 26:23–25'],
    ['Jacob offers sacrifices here on his way to Egypt', 'Genesis 46:1'],
    ['Elijah flees here from Jezebel', '1 Kings 19:3'],
  ], { k: true, modern: 'Israel', p: ['abraham', 'isaac'] }),
  L('tekoa', 'Tekoa', 31.635, 35.240, [
    ['Joab brings a wise woman from Tekoa to David', '2 Samuel 14:2'],
    ['Amos the shepherd prophet comes from here', 'Amos 1:1'],
  ], { modern: WB, p: ['amos'] }),
  L('engedi', 'En Gedi', 31.461, 35.389, [
    ['David hides in its caves and spares Saul', '1 Samuel 24:1–4'],
    ['The beloved is like henna blossoms from its vineyards', 'Song of Solomon 1:14'],
    ['Ezekiel sees fishermen here by a healed Dead Sea', 'Ezekiel 47:10'],
  ], { modern: 'Israel' }),
  L('lachish', 'Lachish', 31.565, 34.849, [
    ['Joshua captures it in the southern campaign', 'Joshua 10:31–32'],
    ['Sennacherib besieges it and sends threats to Hezekiah', '2 Kings 18:14, 17'],
    ['It is one of the last cities to hold out against Babylon', 'Jeremiah 34:7'],
  ], { modern: 'Israel', p: ['sennacherib'] }),
  L('gath', 'Gath', 31.700, 34.848, [
    ['The ark is moved here and plague breaks out', '1 Samuel 5:8–9'],
    ['Goliath comes from Gath', '1 Samuel 17:4'],
    ['David pretends to be mad before King Achish', '1 Samuel 21:10–13'],
  ], { k: true, modern: 'Israel', u: 'Usually identified with Tell es-Safi.', p: ['goliath'] }),
  L('elah', 'Valley of Elah', 31.690, 34.960, [
    ['David kills Goliath with a sling and a stone', '1 Samuel 17:2, 49'],
  ], { k: true, kind: 'site', modern: 'Israel', p: ['david', 'goliath'] }),
  L('adullam', 'Cave of Adullam', 31.650, 34.990, [
    ['Judah goes down and stays with a man of Adullam', 'Genesis 38:1'],
    ['David hides in a cave here with 400 men', '1 Samuel 22:1–2'],
  ], { kind: 'site', aka: ['Adullam'], modern: 'Israel' }),
  L('ziklag', 'Ziklag', 31.370, 34.670, [
    ['Achish gives David this town while he hides from Saul', '1 Samuel 27:6'],
    ['Amalekites burn it and David strengthens himself in God', '1 Samuel 30:1–6'],
  ], { modern: 'Israel', u: 'Its exact site is debated.' }),
  L('gaza', 'Gaza', 31.505, 34.463, [
    ['Samson carries off the city gate', 'Judges 16:1–3'],
    ['Samson, blinded, pulls down the temple of Dagon', 'Judges 16:21, 29–30'],
    ['Philip meets the Ethiopian on the desert road toward Gaza', 'Acts 8:26–27'],
  ], { k: true, modern: 'Gaza Strip', p: ['samson', 'philip-evangelist'] }),
  L('ashdod', 'Ashdod', 31.755, 34.665, [
    ['The captured ark makes Dagon fall on his face', '1 Samuel 5:1–4'],
    ['Nehemiah rebukes Jews who married women of Ashdod', 'Nehemiah 13:23–24'],
    ['Philip preaches here after meeting the Ethiopian', 'Acts 8:40'],
  ], { aka: ['Azotus'], modern: 'Israel' }),
  L('ashkelon', 'Ashkelon', 31.665, 34.550, [
    ['Samson kills 30 men here to pay a bet', 'Judges 14:19'],
    ['David says, "Do not proclaim it in Ashkelon"', '2 Samuel 1:20'],
  ], { modern: 'Israel' }),
  L('ekron', 'Ekron', 31.778, 34.851, [
    ['The ark is sent here and the city cries out in panic', '1 Samuel 5:10'],
    ['King Ahaziah asks Baal-Zebub, god of Ekron, if he will live', '2 Kings 1:2'],
  ], { modern: 'Israel' }),
  L('timnah', 'Timnah', 31.785, 34.920, [
    ['Judah goes up to shear sheep and meets Tamar', 'Genesis 38:12–14'],
    ['Samson kills a lion on the way to marry a Philistine', 'Judges 14:5–6'],
  ], { modern: 'Israel', p: ['samson'] }),
  L('zorah', 'Zorah', 31.772, 34.985, [
    ['An angel announces Samson\'s birth to Manoah\'s wife', 'Judges 13:2–3'],
    ['Samson is buried between Zorah and Eshtaol', 'Judges 16:31'],
  ], { modern: 'Israel', p: ['samson', 'manoah'] }),
  L('bethshemesh', 'Beth Shemesh', 31.750, 34.976, [
    ['Cows pull the ark back from the Philistines to here', '1 Samuel 6:12–14'],
    ['Jehoash of Israel defeats and captures Amaziah', '2 Kings 14:11–13'],
  ], { modern: 'Israel' }),
  L('kiriathjearim', 'Kiriath Jearim', 31.807, 35.103, [
    ['The ark stays at Abinadab\'s house for 20 years', '1 Samuel 7:1–2'],
    ['David brings the ark up from here', '1 Chronicles 13:5–6'],
  ], { aka: ['Baalah'], modern: 'Israel' }),
  L('emmaus', 'Emmaus', 31.840, 34.990, [
    ['The risen Jesus walks with two disciples and breaks bread', 'Luke 24:13–31'],
  ], { modern: 'Israel', u: 'Several sites are suggested; this is Emmaus Nicopolis.', p: ['cleopas'], nopin: true }),
  L('arad', 'Arad', 31.280, 35.125, [
    ['The king of Arad attacks Israel and is destroyed', 'Numbers 21:1–3'],
  ], { modern: 'Israel' }),

  // ---------- Benjamin and the hill country ----------
  L('jericho', 'Jericho', 31.871, 35.444, [
    ['Rahab hides the two spies on her roof', 'Joshua 2:1–6'],
    ['The walls fall after Israel marches around seven days', 'Joshua 6:15–20'],
    ['Eglon of Moab takes the City of Palms', 'Judges 3:13'],
    ['Elisha heals the city\'s spring with salt', '2 Kings 2:19–22'],
    ['Zedekiah is captured on its plains as he flees', '2 Kings 25:5'],
    ['The good Samaritan story is set on the road down here', 'Luke 10:30'],
    ['Jesus heals blind Bartimaeus', 'Mark 10:46–52'],
    ['Zacchaeus climbs a tree to see Jesus', 'Luke 19:1–5'],
  ], { k: true, aka: ['City of Palms'], modern: WB, p: ['rahab', 'joshua', 'zacchaeus', 'bartimaeus'] }),
  L('gilgal', 'Gilgal', 31.860, 35.500, [
    ['Israel sets up twelve stones from the Jordan', 'Joshua 4:19–20'],
    ['The manna stops after the first Passover in Canaan', 'Joshua 5:10–12'],
    ['Saul is made king before the LORD', '1 Samuel 11:15'],
    ['Saul offers the sacrifice himself instead of waiting', '1 Samuel 13:8–9'],
  ], { modern: WB, u: 'Its exact site near Jericho is unknown.' }),
  L('ai', 'Ai', 31.917, 35.261, [
    ['Abram pitches his tent between Bethel and Ai', 'Genesis 12:8'],
    ['Israel is beaten here because of Achan\'s sin', 'Joshua 7:4–5'],
    ['Joshua takes the city with an ambush', 'Joshua 8:18–19'],
  ], { modern: WB, u: 'Usually identified with et-Tell.', p: ['achan'] }),
  L('bethel', 'Bethel', 31.927, 35.238, [
    ['Abram builds an altar near Bethel', 'Genesis 12:8'],
    ['Jacob dreams of a stairway to heaven', 'Genesis 28:11–19'],
    ['Jacob returns, and God renames him Israel here', 'Genesis 35:6–10'],
    ['Deborah judges under a palm between Ramah and Bethel', 'Judges 4:5'],
    ['Jeroboam sets up a golden calf here', '1 Kings 12:28–29'],
    ['Young men mock Elisha on the road from here', '2 Kings 2:23'],
    ['Amos preaches against its altar', 'Amos 7:10–13'],
    ['Josiah tears down its altar', '2 Kings 23:15'],
  ], { k: true, aka: ['Luz'], names: { patriarchs: 'Bethel (Luz)' }, modern: WB, p: ['jacob', 'jeroboam'] }),
  L('gibeon', 'Gibeon', 31.847, 35.183, [
    ['The Gibeonites trick Joshua into a treaty', 'Joshua 9:3–15'],
    ['The sun stands still while Joshua defends Gibeon', 'Joshua 10:12–13'],
    ['Solomon asks God for wisdom in a dream here', '1 Kings 3:4–9'],
  ], { modern: WB }),
  L('gibeah', 'Gibeah', 31.823, 35.231, [
    ['A Levite\'s concubine is abused here, starting a civil war', 'Judges 19:14, 25'],
    ['Saul\'s hometown and first capital', '1 Samuel 10:26'],
  ], { aka: ['Gibeah of Saul'], modern: 'Jerusalem', p: ['saul'] }),
  L('ramah', 'Ramah', 31.850, 35.230, [
    ['Samuel is born here and later judges from his home', '1 Samuel 1:19–20; 7:17'],
    ['Israel demands a king from Samuel here', '1 Samuel 8:4–5'],
    ['Rachel weeps for her children in Ramah', 'Jeremiah 31:15'],
  ], { aka: ['Ramathaim'], modern: WB, u: 'Samuel\'s Ramah may be a different site from the Ramah of Benjamin.', p: ['samuel', 'hannah', 'elkanah'] }),
  L('mizpah', 'Mizpah', 31.885, 35.217, [
    ['Israel repents and the LORD thunders against the Philistines', '1 Samuel 7:5–10'],
    ['Saul is chosen by lot as king', '1 Samuel 10:17–24'],
    ['Gedaliah governs the survivors after Jerusalem falls', 'Jeremiah 40:6'],
  ], { modern: WB, u: 'Usually identified with Tell en-Nasbeh.' }),
  L('anathoth', 'Anathoth', 31.810, 35.262, [
    ['Solomon sends Abiathar home to his fields here', '1 Kings 2:26'],
    ['Jeremiah\'s hometown, where he buys a field', 'Jeremiah 1:1; 32:7–9'],
  ], { modern: WB, p: ['jeremiah', 'abiathar'] }),
  L('michmash', 'Michmash', 31.873, 35.280, [
    ['Jonathan and his armor-bearer climb up and rout the Philistines', '1 Samuel 14:4–14'],
  ], { modern: WB, p: ['jonathan'] }),
  L('nob', 'Nob', 31.795, 35.238, [
    ['David eats the holy bread and takes Goliath\'s sword', '1 Samuel 21:1–9'],
    ['Saul has the priests of Nob killed', '1 Samuel 22:18–19'],
  ], { modern: 'Jerusalem', u: 'Its exact site is unknown.', p: ['ahimelech'], nopin: true }),
  L('shiloh', 'Shiloh', 32.055, 35.290, [
    ['Israel sets up the tabernacle here', 'Joshua 18:1'],
    ['Hannah prays for a son and Eli blesses her', '1 Samuel 1:9–17'],
    ['The LORD calls the boy Samuel in the night', '1 Samuel 3:3–10'],
    ['The ark is taken from here into battle and lost', '1 Samuel 4:3–11'],
  ], { k: true, modern: WB, p: ['eli', 'hannah', 'samuel'] }),
  L('aphek', 'Aphek', 32.105, 34.930, [
    ['The Philistines capture the ark after the battle at Ebenezer', '1 Samuel 4:1–11'],
    ['The Philistines gather here before Saul\'s last battle', '1 Samuel 29:1'],
  ], { aka: ['Ebenezer', 'Antipatris'], modern: 'Israel' }),

  // ---------- Samaria and the north ----------
  L('shechem', 'Shechem', 32.213, 35.282, [
    ['God promises the land to Abram at the oak of Moreh', 'Genesis 12:6–7'],
    ['Simeon and Levi attack the city after Dinah is wronged', 'Genesis 34:25'],
    ['Joseph goes looking for his brothers near Shechem', 'Genesis 37:12–14'],
    ['Joshua renews the covenant: "As for me and my house…"', 'Joshua 24:1, 15'],
    ['Abimelech is made king here', 'Judges 9:6'],
    ['The northern tribes reject Rehoboam here', '1 Kings 12:1, 16'],
    ['Jesus talks with a Samaritan woman at Jacob\'s well', 'John 4:5–7'],
  ], { k: true, aka: ['Sychar'], names: { jesus: 'Sychar (Shechem)' }, modern: WB, p: ['dinah', 'simeon', 'levi', 'rehoboam'] }),
  L('gerizim', 'Mount Gerizim', 32.200, 35.272, [
    ['The blessings are spoken from Gerizim, the curses from Ebal', 'Deuteronomy 11:29'],
    ['Jotham shouts his parable of the trees from its top', 'Judges 9:7'],
    ['The Samaritan woman says, "Our fathers worshiped on this mountain"', 'John 4:20'],
  ], { kind: 'mount', aka: ['Ebal', 'Mount Ebal'], modern: WB, nopin: true }),
  L('samaria', 'Samaria', 32.276, 35.190, [
    ['Omri buys the hill and builds Samaria', '1 Kings 16:24'],
    ['Ahab builds a temple to Baal in the city', '1 Kings 16:32'],
    ['Four lepers find the Aramean camp empty in a famine', '2 Kings 7:3–8'],
    ['Assyria captures Samaria and exiles Israel', '2 Kings 17:5–6'],
    ['Philip preaches Christ in the city and many believe', 'Acts 8:5–8'],
  ], { k: true, modern: WB, p: ['omri', 'ahab', 'jezebel', 'philip-evangelist'] }),
  L('tirzah', 'Tirzah', 32.287, 35.345, [
    ['Capital of Israel\'s early northern kings', '1 Kings 15:33'],
    ['Zimri burns the palace over himself after seven days', '1 Kings 16:15–18'],
  ], { modern: WB }),
  L('dothan', 'Dothan', 32.410, 35.240, [
    ['Joseph\'s brothers throw him in a pit and sell him', 'Genesis 37:17–28'],
    ['Elisha\'s servant sees hills full of horses and chariots of fire', '2 Kings 6:13–17'],
  ], { modern: WB, p: ['joseph', 'elisha', 'gehazi'] }),
  L('jezreel', 'Jezreel', 32.557, 35.330, [
    ['Gideon\'s enemies camp in the Valley of Jezreel', 'Judges 6:33'],
    ['Ahab and Jezebel take Naboth\'s vineyard', '1 Kings 21:1–16'],
    ['Elijah runs ahead of Ahab\'s chariot to Jezreel', '1 Kings 18:46'],
    ['Jehu has Jezebel thrown from a window', '2 Kings 9:30–33'],
  ], { k: true, modern: 'Israel', p: ['naboth', 'ahab', 'jezebel', 'jehu'] }),
  L('harod', 'Spring of Harod', 32.550, 35.357, [
    ['God cuts Gideon\'s army down to 300 by how they drink', 'Judges 7:1–7'],
  ], { kind: 'site', modern: 'Israel', p: ['gideon'], nopin: true }),
  L('gilboa', 'Mount Gilboa', 32.470, 35.420, [
    ['Saul and Jonathan die in battle on its slopes', '1 Samuel 31:1–6'],
    ['David\'s lament: "Mountains of Gilboa, let there be no dew"', '2 Samuel 1:21'],
  ], { k: true, kind: 'mount', modern: WB, p: ['saul', 'jonathan'] }),
  L('endor', 'Endor', 32.640, 35.380, [
    ['Saul consults a medium the night before his death', '1 Samuel 28:7–19'],
  ], { modern: 'Israel', p: ['saul'] }),
  L('shunem', 'Shunem', 32.605, 35.330, [
    ['The Philistines camp here before the battle of Gilboa', '1 Samuel 28:4'],
    ['Abishag the Shunammite cares for old King David', '1 Kings 1:3–4'],
    ['Elisha raises the Shunammite woman\'s son', '2 Kings 4:8, 32–36'],
  ], { modern: 'Israel', p: ['elisha'] }),
  L('nain', 'Nain', 32.632, 35.350, [
    ['Jesus raises a widow\'s only son at the town gate', 'Luke 7:11–15'],
  ], { modern: 'Israel' }),
  L('megiddo', 'Megiddo', 32.585, 35.185, [
    ['Deborah\'s song: the kings fought "by the waters of Megiddo"', 'Judges 5:19'],
    ['Solomon fortifies the city', '1 Kings 9:15'],
    ['King Josiah is killed here by Pharaoh Neco', '2 Kings 23:29'],
    ['The kings gather at the place called Armageddon', 'Revelation 16:16'],
  ], { k: true, aka: ['Armageddon'], modern: 'Israel', p: ['josiah'] }),
  L('carmel', 'Mount Carmel', 32.670, 35.080, [
    ['Elijah faces the prophets of Baal and fire falls', '1 Kings 18:19–39'],
    ['Elijah prays and sees a small cloud from the sea', '1 Kings 18:42–44'],
    ['The Shunammite woman finds Elisha here', '2 Kings 4:25'],
  ], { k: true, kind: 'mount', aka: ['Carmel'], modern: 'Israel', p: ['elijah'] }),
  L('kishon', 'Kishon River', 32.680, 35.150, [
    ['The river sweeps away Sisera\'s army', 'Judges 5:21'],
    ['Elijah has the prophets of Baal killed by the Kishon', '1 Kings 18:40'],
  ], { kind: 'water', modern: 'Israel', p: ['sisera'], nopin: true }),
  L('tabor', 'Mount Tabor', 32.687, 35.390, [
    ['Barak gathers 10,000 men here at Deborah\'s word', 'Judges 4:6, 14'],
  ], { kind: 'mount', modern: 'Israel', p: ['barak', 'deborah'] }),
  L('nazareth', 'Nazareth', 32.700, 35.300, [
    ['Gabriel tells Mary she will bear the Son of God', 'Luke 1:26–31'],
    ['Joseph settles the family here after Egypt', 'Matthew 2:23'],
    ['Jesus reads from Isaiah and is driven out of town', 'Luke 4:16–29'],
  ], { k: true, modern: 'Israel', p: ['mary', 'joseph-nazareth', 'jesus', 'gabriel'] }),
  L('gathhepher', 'Gath Hepher', 32.740, 35.325, [
    ['Hometown of Jonah the prophet', '2 Kings 14:25'],
  ], { modern: 'Israel', p: ['jonah'] }),
  L('cana', 'Cana', 32.770, 35.320, [
    ['Jesus turns water into wine at a wedding', 'John 2:1–11'],
    ['Jesus heals an official\'s son from a distance', 'John 4:46–53'],
  ], { k: true, aka: ['Cana in Galilee'], modern: 'Israel', u: 'Kafr Kanna and Khirbet Qana are both suggested.', p: ['nathanael'] }),
  L('hazor', 'Hazor', 33.017, 35.568, [
    ['Joshua defeats the northern kings and burns Hazor', 'Joshua 11:10–11'],
    ['Jabin, king of Hazor, oppresses Israel', 'Judges 4:2'],
    ['Solomon rebuilds it as a fortress', '1 Kings 9:15'],
  ], { modern: 'Israel' }),
  L('dan', 'Dan', 33.249, 35.652, [
    ['Abram chases the captors of Lot as far as Dan', 'Genesis 14:14'],
    ['The tribe of Dan captures Laish and renames it', 'Judges 18:27–29'],
    ['Jeroboam sets up the second golden calf here', '1 Kings 12:29'],
  ], { aka: ['Laish'], names: { patriarchs: 'Laish (Dan)' }, modern: 'Israel', p: ['jeroboam'] }),

  // ---------- Galilee in Jesus' day ----------
  L('capernaum', 'Capernaum', 32.881, 35.575, [
    ['Jesus makes the town his home base', 'Matthew 4:13'],
    ['Friends lower a paralyzed man through the roof', 'Mark 2:1–5'],
    ['Jesus heals a centurion\'s servant', 'Luke 7:1–10'],
    ['Jesus calls Matthew from his tax booth', 'Matthew 9:1, 9'],
    ['Jesus says, "I am the bread of life" in the synagogue', 'John 6:35, 59'],
  ], { k: true, modern: 'Israel', p: ['peter', 'andrew', 'matthew', 'jairus'] }),
  L('bethsaida', 'Bethsaida', 32.910, 35.630, [
    ['Hometown of Peter, Andrew, and Philip', 'John 1:44'],
    ['Jesus heals a blind man in two stages', 'Mark 8:22–25'],
    ['Jesus feeds the 5,000 near Bethsaida', 'Luke 9:10–17'],
  ], { modern: 'Israel', u: 'Its exact site is debated.', p: ['philip'] }),
  L('chorazin', 'Chorazin', 32.912, 35.563, [
    ['Jesus says, "Woe to you, Chorazin!" for not repenting', 'Matthew 11:21'],
  ], { aka: ['Korazin'], modern: 'Israel' }),
  L('magdala', 'Magdala', 32.825, 35.515, [
    ['Home of Mary Magdalene, freed from seven demons', 'Luke 8:2'],
    ['Jesus crosses by boat to the region of Magadan', 'Matthew 15:39'],
  ], { aka: ['Magadan'], modern: 'Israel', p: ['mary-magdalene'] }),
  L('galilee-sea', 'Sea of Galilee', 32.820, 35.590, [
    ['Jesus calls fishermen to follow him', 'Matthew 4:18–22'],
    ['Jesus calms a storm with a word', 'Mark 4:37–39'],
    ['Jesus walks on the water and Peter steps out', 'Matthew 14:25–29'],
    ['The risen Jesus cooks breakfast on the shore', 'John 21:1–13'],
  ], { k: true, kind: 'water', r: 10, aka: ['Lake of Gennesaret', 'Sea of Tiberias', 'Sea of Kinnereth', 'Chinnereth'], modern: 'Israel', p: ['peter', 'andrew', 'james-zebedee', 'john-apostle'] }),
  L('gerasenes', 'Region of the Gerasenes', 32.820, 35.650, [
    ['Jesus sends a legion of demons into a herd of pigs', 'Mark 5:1–13'],
  ], { kind: 'region', r: 8, aka: ['Gadarenes', 'Gergesenes'], modern: 'Israel', u: 'The gospels give different place names; the site is on the east shore.', nopin: true }),
  L('caesarea-philippi', 'Caesarea Philippi', 33.248, 35.694, [
    ['Peter says, "You are the Christ, the Son of the living God"', 'Matthew 16:13–16'],
  ], { k: true, modern: 'Golan Heights', p: ['peter'] }),
  L('hermon', 'Mount Hermon', 33.416, 35.857, [
    ['The northern edge of the land Joshua took', 'Joshua 11:17'],
    ['Unity is like the dew of Hermon', 'Psalms 133:3'],
  ], { kind: 'mount', modern: 'Lebanon / Syria' }),

  // ---------- The coast ----------
  L('joppa', 'Joppa', 32.054, 34.752, [
    ['Cedar logs for the temple are floated here by sea', '2 Chronicles 2:16'],
    ['Jonah boards a ship here to run from God', 'Jonah 1:3'],
    ['Peter raises Tabitha (Dorcas) from the dead', 'Acts 9:36–41'],
    ['Peter sees a sheet full of animals in a vision', 'Acts 10:9–16'],
  ], { k: true, aka: ['Jaffa', 'Joppa (Jaffa)'], modern: 'Israel', p: ['jonah', 'tabitha', 'peter'] }),
  L('lydda', 'Lydda', 31.951, 34.888, [
    ['Peter heals Aeneas, paralyzed for eight years', 'Acts 9:32–35'],
  ], { aka: ['Lod'], modern: 'Israel' }),
  L('caesarea', 'Caesarea', 32.500, 34.892, [
    ['Philip the evangelist settles here', 'Acts 8:40'],
    ['Peter preaches to Cornelius and the Spirit falls on Gentiles', 'Acts 10:24, 44'],
    ['Herod Agrippa is struck down after accepting praise as a god', 'Acts 12:19–23'],
    ['Paul is held two years and speaks before Felix, Festus, and Agrippa', 'Acts 24:27; 26:1'],
  ], { k: true, aka: ['Caesarea Maritima'], modern: 'Israel', p: ['cornelius', 'philip-evangelist', 'felix', 'festus', 'agrippa', 'herod-agrippa'] }),
  L('ptolemais', 'Ptolemais', 32.923, 35.070, [
    ['Paul greets the believers here for a day', 'Acts 21:7'],
  ], { aka: ['Acco', 'Akko'], modern: 'Israel' }),
  L('tyre', 'Tyre', 33.271, 35.196, [
    ['Hiram of Tyre sends cedar and builders to David and Solomon', '1 Kings 5:1–10'],
    ['Ezekiel foretells Tyre\'s fall', 'Ezekiel 26:3–5'],
    ['A Gentile woman begs Jesus to heal her daughter', 'Mark 7:24–30'],
    ['Disciples kneel on the beach and pray with Paul', 'Acts 21:3–5'],
  ], { k: true, modern: 'Lebanon', p: ['hiram'] }),
  L('sidon', 'Sidon', 33.563, 35.371, [
    ['Jezebel is a princess of the Sidonians', '1 Kings 16:31'],
    ['Paul\'s ship stops here and he visits friends', 'Acts 27:3'],
  ], { modern: 'Lebanon', p: ['jezebel'] }),
  L('zarephath', 'Zarephath', 33.460, 35.300, [
    ['A widow\'s flour and oil don\'t run out', '1 Kings 17:9–16'],
    ['Elijah raises the widow\'s son', '1 Kings 17:17–23'],
  ], { aka: ['Sarepta'], modern: 'Lebanon', p: ['elijah'] }),

  // ---------- The Jordan, the Dead Sea, and the east ----------
  L('jordan', 'Jordan River', 32.300, 35.565, [
    ['Lot chooses the well-watered Jordan valley', 'Genesis 13:10–11'],
    ['The river stops so Israel crosses on dry ground', 'Joshua 3:14–17'],
    ['Elijah and Elisha cross on dry ground before Elijah is taken', '2 Kings 2:7–11'],
    ['Naaman washes seven times and is healed', '2 Kings 5:14'],
    ['John baptizes Jesus and the Spirit descends like a dove', 'Matthew 3:13–17'],
  ], { k: true, kind: 'water', aka: ['the Jordan'], modern: 'Israel / Jordan', p: ['naaman', 'john-baptist'] }),
  L('dead-sea', 'Dead Sea', 31.500, 35.480, [
    ['The kings fight in the Valley of Siddim, the Salt Sea', 'Genesis 14:3'],
    ['The Jordan\'s waters stop flowing toward the Salt Sea', 'Joshua 3:16'],
    ['Ezekiel sees a river from the temple make its waters fresh', 'Ezekiel 47:8–9'],
  ], { k: true, kind: 'water', r: 18, aka: ['Salt Sea', 'Sea of the Arabah', 'Eastern Sea'], modern: 'Israel / Jordan' }),
  L('sodom', 'Sodom and Gomorrah', 31.050, 35.420, [
    ['Lot moves his tents as far as Sodom', 'Genesis 13:12'],
    ['Abraham pleads for the city', 'Genesis 18:23–32'],
    ['God rains down burning sulfur; Lot\'s wife looks back', 'Genesis 19:24–26'],
  ], { k: true, aka: ['Sodom', 'Gomorrah'], modern: 'Israel / Jordan', u: 'Their location near the Dead Sea is unknown; the south end is a common guess.', p: ['lot'], nopin: true }),
  L('judea-wilderness', 'Wilderness of Judea', 31.600, 35.300, [
    ['David hides from Saul in the wilderness strongholds', '1 Samuel 23:14'],
    ['John the Baptist preaches, "Repent"', 'Matthew 3:1–2'],
    ['Jesus is tempted for 40 days', 'Matthew 4:1–2'],
  ], { kind: 'region', r: 18, aka: ['Judean wilderness', 'Wilderness'], modern: WB, p: ['john-baptist'], nopin: true }),
  L('cherith', 'Brook Cherith', 32.150, 35.600, [
    ['Ravens feed Elijah by the brook', '1 Kings 17:3–6'],
  ], { kind: 'water', modern: 'Jordan', u: 'Somewhere east of the Jordan; the exact brook is unknown.', p: ['elijah'], nopin: true }),
  L('abelmeholah', 'Abel Meholah', 32.380, 35.550, [
    ['Gideon chases the Midianites toward here', 'Judges 7:22'],
    ['Elijah throws his cloak on Elisha while he plows', '1 Kings 19:16, 19'],
  ], { modern: WB, u: 'Its exact site is debated.', p: ['elisha'] }),
  L('mahanaim', 'Mahanaim', 32.180, 35.670, [
    ['Jacob meets the angels of God', 'Genesis 32:1–2'],
    ['Ish-bosheth is made king of Israel here', '2 Samuel 2:8–9'],
    ['David waits here while his army fights Absalom', '2 Samuel 17:24, 27'],
  ], { modern: 'Jordan', u: 'Its exact site is debated.', p: ['ishbosheth'] }),
  L('peniel', 'Peniel', 32.190, 35.700, [
    ['Jacob wrestles with God and is renamed Israel', 'Genesis 32:24–30'],
    ['Gideon tears down its tower', 'Judges 8:17'],
  ], { aka: ['Penuel', 'Jabbok'], modern: 'Jordan', u: 'Somewhere by the Jabbok River; its exact site is debated.', p: ['jacob'] }),
  L('ramothgilead', 'Ramoth Gilead', 32.550, 36.000, [
    ['Ahab is killed by a random arrow in battle here', '1 Kings 22:29–37'],
    ['A young prophet anoints Jehu king here', '2 Kings 9:1–6'],
  ], { modern: 'Jordan', u: 'Its exact site is debated.', p: ['ahab', 'micaiah', 'jehu'] }),
  L('jabesh', 'Jabesh Gilead', 32.400, 35.620, [
    ['Saul rescues the town from Nahash the Ammonite', '1 Samuel 11:1–11'],
    ['Its men bring home Saul\'s body and bury it', '1 Samuel 31:11–13'],
  ], { aka: ['Jabesh'], modern: 'Jordan', u: 'Its exact site is debated.' }),
  L('gilead', 'Gilead', 32.250, 35.800, [
    ['Laban catches up with Jacob in the hill country of Gilead', 'Genesis 31:23'],
    ['Jephthah of Gilead makes a rash vow', 'Judges 11:1, 30–31'],
    ['"Is there no balm in Gilead?"', 'Jeremiah 8:22'],
  ], { kind: 'region', r: 30, modern: 'Jordan', p: ['jephthah', 'laban'] }),
  L('bashan', 'Bashan', 32.850, 36.100, [
    ['Israel defeats Og, king of Bashan', 'Numbers 21:33–35'],
    ['Amos calls the rich women "cows of Bashan"', 'Amos 4:1'],
  ], { kind: 'region', r: 30, modern: 'Syria / Golan Heights' }),
  L('decapolis', 'Decapolis', 32.500, 35.950, [
    ['The healed demoniac tells everyone in the Decapolis', 'Mark 5:20'],
    ['Jesus heals a deaf man who could hardly speak', 'Mark 7:31–35'],
  ], { kind: 'region', r: 35, modern: 'Jordan / Syria' }),
  L('ammon', 'Ammon', 31.950, 35.930, [
    ['Jephthah fights the Ammonites', 'Judges 11:32–33'],
    ['Joab besieges Rabbah while David stays home', '2 Samuel 11:1'],
    ['Uriah is put on the front line at Rabbah and dies', '2 Samuel 11:14–17'],
    ['Amos announces fire on the walls of Rabbah', 'Amos 1:13–14'],
  ], { kind: 'region', r: 25, aka: ['Rabbah', 'Ammonites'], modern: 'Jordan (Amman)', p: ['uriah', 'joab'] }),
  L('moab', 'Moab', 31.400, 35.800, [
    ['Balak hires Balaam to curse Israel', 'Numbers 22:4–6'],
    ['Ehud kills Eglon, king of Moab', 'Judges 3:15–22'],
    ['Naomi\'s family moves to Moab in a famine', 'Ruth 1:1–4'],
    ['David leaves his parents with the king of Moab', '1 Samuel 22:3–4'],
    ['Mesha of Moab rebels after Ahab dies', '2 Kings 3:4–5'],
  ], { k: true, kind: 'region', r: 35, aka: ['Moabites', 'plains of Moab'], modern: 'Jordan', p: ['ruth', 'naomi', 'balak', 'balaam', 'eglon'] }),
  L('nebo', 'Mount Nebo', 31.768, 35.725, [
    ['Moses sees the promised land, dies, and is buried nearby', 'Deuteronomy 34:1–6'],
  ], { k: true, kind: 'mount', aka: ['Pisgah'], modern: 'Jordan', p: ['moses'] }),
  L('shittim', 'Shittim', 31.840, 35.640, [
    ['Israel sins with the women of Moab and worships Baal of Peor', 'Numbers 25:1–3'],
    ['Joshua sends two spies from here to Jericho', 'Joshua 2:1'],
  ], { aka: ['Abel Shittim', 'Acacia Grove'], modern: 'Jordan', u: 'Its exact site is debated.', p: ['phinehas'] }),
  L('edom', 'Edom', 30.500, 35.550, [
    ['Esau settles in the hill country of Seir', 'Genesis 36:8'],
    ['Edom refuses to let Israel pass through', 'Numbers 20:14–21'],
    ['Obadiah foretells Edom\'s fall for its pride', 'Obadiah 1:3–4'],
  ], { k: true, kind: 'region', r: 40, aka: ['Seir', 'Mount Seir', 'Idumea'], modern: 'Jordan', p: ['esau', 'obadiah'] }),

  // ---------- regions of the land ----------
  L('canaan', 'Canaan', 31.900, 35.000, [
    ['Abram arrives in the land of Canaan', 'Genesis 12:5'],
    ['God promises the whole land to Abram\'s offspring', 'Genesis 17:8'],
    ['Moses sends twelve spies to explore Canaan', 'Numbers 13:1–2'],
  ], { k: true, kind: 'region', r: 60, aka: ['the promised land'], modern: 'Israel / West Bank', p: ['abraham'], nopin: true }),
  L('philistia', 'Philistia', 31.650, 34.650, [
    ['Isaac lives among the Philistines at Gerar', 'Genesis 26:1'],
    ['The Philistines rule over Israel in Samson\'s day', 'Judges 13:1'],
    ['David fights the Philistines all his life', '2 Samuel 5:17–25'],
  ], { kind: 'region', r: 25, aka: ['land of the Philistines', 'Philistines'], modern: 'Israel / Gaza Strip' }),
  L('gerar', 'Gerar', 31.390, 34.610, [
    ['Abraham calls Sarah his sister before King Abimelech', 'Genesis 20:1–2'],
    ['Isaac reopens his father\'s wells', 'Genesis 26:17–18'],
  ], { modern: 'Israel', u: 'Usually identified with Tel Haror.', p: ['isaac'] }),
  L('galilee', 'Galilee', 32.800, 35.380, [
    ['Isaiah speaks of "Galilee of the nations" seeing a great light', 'Isaiah 9:1–2'],
    ['Jesus goes through all Galilee teaching and healing', 'Matthew 4:23'],
    ['The risen Jesus meets the eleven on a mountain in Galilee', 'Matthew 28:16'],
  ], { k: true, kind: 'region', r: 25, modern: 'Israel', p: ['jesus'], nopin: true }),
  L('samaria-region', 'Samaria (region)', 32.200, 35.200, [
    ['Settlers brought in by Assyria mix their gods with the LORD', '2 Kings 17:24, 33'],
    ['Jesus "had to go through Samaria"', 'John 4:4'],
    ['A Samaritan is the only healed leper who returns to give thanks', 'Luke 17:11–16'],
    ['The gospel spreads to Judea and Samaria', 'Acts 8:1'],
  ], { kind: 'region', r: 22, aka: ['Samaritans'], modern: WB, nopin: true }),
  L('judea', 'Judea', 31.600, 35.050, [
    ['Herod is king of Judea when John is born', 'Luke 1:5'],
    ['Pilate governs Judea', 'Luke 3:1'],
    ['"You will be my witnesses in Jerusalem, all Judea, and Samaria"', 'Acts 1:8'],
  ], { kind: 'region', r: 30, aka: ['Judah'], modern: 'Israel / West Bank', p: ['pilate', 'herod-great'], nopin: true }),
];
