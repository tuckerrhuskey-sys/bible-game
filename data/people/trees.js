// Family trees for the Family Tree game.
// A node: [name, { id, sp: 'spouse shown beside them', r: 'reference', k: [child nodes] }]
// id links to a profile (data/people/<era>.js) when there is one.
const N = (name, o = {}) => ({ name, ...o, k: o.k || [] });
// L(a, b, c): a line of descendants, each the child of the one before. Returns a.
const L = (...nodes) => { for (let i = nodes.length - 1; i > 0; i--) nodes[i - 1].k.push(nodes[i]); return nodes[0]; };

export const TREES = [
  {
    id: 'adam-noah', name: 'Adam to Noah', era: 'beginnings', read: 'Genesis 4–5',
    root: N('Adam', { id: 'adam', sp: 'Eve', r: 'Genesis 4:1–2, 25', k: [
      N('Cain', { id: 'cain', r: 'Genesis 4:1', k: [N('Enoch (son of Cain)', { r: 'Genesis 4:17' })] }),
      N('Abel', { id: 'abel', r: 'Genesis 4:2' }),
      L(N('Seth', { id: 'seth', r: 'Genesis 4:25' }), N('Enosh', { r: 'Genesis 5:6' }), N('Kenan', { r: 'Genesis 5:9' }), N('Mahalalel', { r: 'Genesis 5:12' }), N('Jared', { r: 'Genesis 5:15' }),
        N('Enoch', { id: 'enoch', r: 'Genesis 5:18' }), N('Methuselah', { id: 'methuselah', r: 'Genesis 5:21' }), N('Lamech', { r: 'Genesis 5:25' }), N('Noah', { id: 'noah', r: 'Genesis 5:29' })),
    ] }),
  },
  {
    id: 'noah-abram', name: 'Noah\'s sons to Abram', era: 'beginnings', read: 'Genesis 9–11',
    root: N('Noah', { id: 'noah', r: 'Genesis 5:32', k: [
      L(N('Shem', { id: 'shem', r: 'Genesis 10:21' }), N('Arpachshad', { r: 'Genesis 11:10' }), N('Shelah', { r: 'Genesis 11:12' }), N('Eber', { r: 'Genesis 11:14' }), N('Peleg', { r: 'Genesis 11:16' }),
        N('Reu', { r: 'Genesis 11:18' }), N('Serug', { r: 'Genesis 11:20' }), N('Nahor (grandfather of Abram)', { r: 'Genesis 11:22' }),
        N('Terah', { id: 'terah', r: 'Genesis 11:24', k: [N('Abram', { id: 'abraham', r: 'Genesis 11:26' }), N('Nahor', { r: 'Genesis 11:26' }), N('Haran', { r: 'Genesis 11:26', k: [N('Lot', { id: 'lot', r: 'Genesis 11:27' })] })] })),
      N('Ham', { id: 'ham', r: 'Genesis 10:6', k: [N('Cush', { r: 'Genesis 10:6', k: [N('Nimrod', { id: 'nimrod', r: 'Genesis 10:8' })] }), N('Mizraim (Egypt)', { r: 'Genesis 10:6' }), N('Canaan', { r: 'Genesis 10:6' })] }),
      N('Japheth', { id: 'japheth', r: 'Genesis 10:2', k: [N('Gomer', { r: 'Genesis 10:2' }), N('Javan', { r: 'Genesis 10:2' })] }),
    ] }),
  },
  {
    id: 'abraham', name: 'Abraham\'s family', era: 'patriarchs', read: 'Genesis 16; 21; 25',
    root: N('Terah', { id: 'terah', r: 'Genesis 11:27', k: [
      N('Abraham', { id: 'abraham', sp: 'Sarah, Hagar', r: 'Genesis 16:15; 21:3', k: [
        N('Ishmael', { id: 'ishmael', r: 'Genesis 16:15' }),
        N('Isaac', { id: 'isaac', sp: 'Rebekah', r: 'Genesis 21:3; 25:21–26', k: [N('Esau', { id: 'esau', r: 'Genesis 25:25' }), N('Jacob', { id: 'jacob', r: 'Genesis 25:26' })] }),
      ] }),
      L(N('Nahor', { r: 'Genesis 22:20–23' }), N('Bethuel', { r: 'Genesis 22:22–23', k: [N('Rebekah', { id: 'rebekah', r: 'Genesis 24:15' }), N('Laban', { id: 'laban', r: 'Genesis 24:29' })] })),
      N('Haran', { r: 'Genesis 11:27', k: [N('Lot', { id: 'lot', r: 'Genesis 11:27' })] }),
    ] }),
  },
  {
    id: 'rebekah-laban', name: 'Rebekah and Laban\'s family', era: 'patriarchs', read: 'Genesis 24; 29',
    root: N('Bethuel', { r: 'Genesis 24:15, 29', k: [
      N('Rebekah', { id: 'rebekah', sp: 'Isaac', r: 'Genesis 25:24–26', k: [N('Esau', { id: 'esau', r: 'Genesis 25:25' }), N('Jacob', { id: 'jacob', r: 'Genesis 25:26' })] }),
      N('Laban', { id: 'laban', r: 'Genesis 29:16', k: [N('Leah', { id: 'leah', r: 'Genesis 29:16' }), N('Rachel', { id: 'rachel', r: 'Genesis 29:16' })] }),
    ] }),
  },
  {
    id: 'jacob', name: 'Jacob\'s twelve sons (by mother)', era: 'patriarchs', read: 'Genesis 29:31–30:24; 35:16–26',
    root: N('Jacob', { id: 'jacob', r: 'Genesis 35:22–26', k: [
      N('Leah', { id: 'leah', r: 'Genesis 35:23', k: [N('Reuben', { id: 'reuben', r: 'Genesis 29:32' }), N('Simeon', { id: 'simeon', r: 'Genesis 29:33' }), N('Levi', { id: 'levi', r: 'Genesis 29:34' }), N('Judah', { id: 'judah', r: 'Genesis 29:35' }), N('Issachar', { r: 'Genesis 30:18' }), N('Zebulun', { r: 'Genesis 30:20' }), N('Dinah', { id: 'dinah', r: 'Genesis 30:21' })] }),
      N('Rachel', { id: 'rachel', r: 'Genesis 35:24', k: [N('Joseph', { id: 'joseph', r: 'Genesis 30:24', k: [N('Manasseh', { id: 'manasseh', r: 'Genesis 41:51' }), N('Ephraim', { id: 'ephraim', r: 'Genesis 41:52' })] }), N('Benjamin', { id: 'benjamin', r: 'Genesis 35:18' })] }),
      N('Bilhah (Rachel\'s servant)', { r: 'Genesis 35:25', k: [N('Dan', { r: 'Genesis 30:6' }), N('Naphtali', { r: 'Genesis 30:8' })] }),
      N('Zilpah (Leah\'s servant)', { r: 'Genesis 35:26', k: [N('Gad', { r: 'Genesis 30:11' }), N('Asher', { r: 'Genesis 30:13' })] }),
    ] }),
  },
  {
    id: 'levi-moses', name: 'Levi to Moses and Aaron', era: 'exodus', read: 'Exodus 6:16–25',
    root: N('Levi', { id: 'levi', r: 'Exodus 6:16', k: [
      N('Gershon', { r: 'Exodus 6:16' }),
      N('Kohath', { r: 'Exodus 6:16', k: [
        N('Amram', { sp: 'Jochebed', r: 'Exodus 6:18, 20', k: [
          N('Miriam', { id: 'miriam', r: 'Numbers 26:59' }),
          N('Aaron', { id: 'aaron', sp: 'Elisheba', r: 'Exodus 6:20, 23', k: [N('Nadab', { id: 'nadab', r: 'Exodus 6:23' }), N('Abihu', { id: 'abihu', r: 'Exodus 6:23' }), N('Eleazar', { id: 'eleazar', r: 'Exodus 6:23', k: [N('Phinehas', { id: 'phinehas', r: 'Exodus 6:25' })] }), N('Ithamar', { r: 'Exodus 6:23' })] }),
          N('Moses', { id: 'moses', sp: 'Zipporah', r: 'Exodus 6:20; 18:3–4', k: [N('Gershom', { r: 'Exodus 2:22' }), N('Eliezer', { r: 'Exodus 18:4' })] }),
        ] }),
        N('Izhar', { r: 'Exodus 6:18', k: [N('Korah', { id: 'korah', r: 'Exodus 6:21' })] }),
      ] }),
      N('Merari', { r: 'Exodus 6:16' }),
    ] }),
  },
  {
    id: 'judah-david', name: 'Judah to David', era: 'judges', read: 'Ruth 4:18–22; Matthew 1:3–6',
    root: N('Judah', { id: 'judah', sp: 'Tamar', r: 'Genesis 38:29–30', k: [
      L(N('Perez', { r: 'Ruth 4:18' }), N('Hezron', { r: 'Ruth 4:18' }), N('Ram', { r: 'Ruth 4:19' }), N('Amminadab', { r: 'Ruth 4:19' }), N('Nahshon', { r: 'Ruth 4:20' }),
        N('Salmon', { sp: 'Rahab', r: 'Ruth 4:20; Matthew 1:5' }), N('Boaz', { id: 'boaz', sp: 'Ruth', r: 'Ruth 4:21' }), N('Obed', { r: 'Ruth 4:21' }), N('Jesse', { id: 'jesse', r: 'Ruth 4:22' }), N('David', { id: 'david', r: 'Ruth 4:22' })),
      N('Zerah', { r: 'Genesis 38:30' }),
    ] }),
  },
  {
    id: 'ruth', name: 'Naomi and Ruth\'s family', era: 'judges', read: 'Ruth 1; 4',
    root: N('Elimelech', { sp: 'Naomi', r: 'Ruth 1:2', k: [N('Mahlon', { sp: 'Ruth', r: 'Ruth 1:2; 4:10' }), N('Chilion', { sp: 'Orpah', r: 'Ruth 1:2' })] }),
    extra: L(N('Boaz', { id: 'boaz', sp: 'Ruth', r: 'Ruth 4:13' }), N('Obed', { r: 'Ruth 4:17' }), N('Jesse', { id: 'jesse', r: 'Ruth 4:17' }), N('David', { id: 'david', r: 'Ruth 4:17' })),
  },
  {
    id: 'samuel', name: 'Samuel\'s family', era: 'judges', read: '1 Samuel 1–2; 8:1–2',
    root: N('Elkanah', { id: 'elkanah', sp: 'Hannah, Peninnah', r: '1 Samuel 1:2', k: [
      N('Samuel', { id: 'samuel', r: '1 Samuel 1:20', k: [N('Joel', { r: '1 Samuel 8:2' }), N('Abijah', { r: '1 Samuel 8:2' })] }),
    ] }),
    extra: N('Eli', { id: 'eli', r: '1 Samuel 1:3', k: [N('Hophni', { r: '1 Samuel 1:3' }), N('Phinehas', { r: '1 Samuel 1:3', k: [N('Ichabod', { r: '1 Samuel 4:21' })] })] }),
  },
  {
    id: 'saul', name: 'Saul\'s family', era: 'united', read: '1 Samuel 9:1–2; 14:49–51; 2 Samuel 4:4; 9',
    root: N('Kish', { r: '1 Samuel 9:1–2', k: [
      N('Saul', { id: 'saul', sp: 'Ahinoam', r: '1 Samuel 14:49–50', k: [
        L(N('Jonathan', { id: 'jonathan', r: '1 Samuel 14:49' }), N('Mephibosheth', { id: 'mephibosheth', r: '2 Samuel 4:4' }), N('Mica', { r: '2 Samuel 9:12' })),
        N('Ish-bosheth', { id: 'ishbosheth', r: '2 Samuel 2:8' }),
        N('Merab', { r: '1 Samuel 14:49' }),
        N('Michal', { id: 'michal', sp: 'David', r: '1 Samuel 14:49' }),
      ] }),
    ] }),
  },
  {
    id: 'jesse', name: 'Jesse\'s family', era: 'united', read: '1 Samuel 16:6–13; 1 Chronicles 2:13–17',
    root: N('Jesse', { id: 'jesse', r: '1 Chronicles 2:13–16', k: [
      N('Eliab', { r: '1 Samuel 16:6' }), N('Abinadab', { r: '1 Samuel 16:8' }), N('Shammah', { r: '1 Samuel 16:9' }),
      N('David', { id: 'david', r: '1 Samuel 16:13' }),
      N('Zeruiah', { r: '1 Chronicles 2:16', k: [N('Abishai', { id: 'abishai', r: '1 Chronicles 2:16' }), N('Joab', { id: 'joab', r: '1 Chronicles 2:16' }), N('Asahel', { r: '1 Chronicles 2:16' })] }),
    ] }),
  },
  {
    id: 'david', name: 'David\'s children', era: 'united', read: '2 Samuel 3:2–5; 5:14; 12:24; 13:1',
    root: N('David', { id: 'david', r: '2 Samuel 3:2–5', k: [
      N('Amnon (mother: Ahinoam)', { id: 'amnon', r: '2 Samuel 3:2' }),
      N('Absalom (mother: Maacah)', { id: 'absalom', r: '2 Samuel 3:3' }),
      N('Tamar (mother: Maacah)', { id: 'tamar-david', r: '2 Samuel 13:1' }),
      N('Adonijah (mother: Haggith)', { id: 'adonijah', r: '2 Samuel 3:4' }),
      N('Solomon (mother: Bathsheba)', { id: 'solomon', r: '2 Samuel 12:24', k: [N('Rehoboam', { id: 'rehoboam', r: '1 Kings 11:43' })] }),
      N('Nathan (mother: Bathsheba)', { r: '2 Samuel 5:14; Luke 3:31' }),
    ] }),
  },
  {
    id: 'kings-judah', name: 'Kings of Judah (father to son)', era: 'divided', read: '1 Chronicles 3:10–16; Matthew 1:7–11',
    root: L(N('Solomon', { id: 'solomon', r: '1 Chronicles 3:10' }), N('Rehoboam', { id: 'rehoboam', r: '1 Kings 11:43' }), N('Abijah', { id: 'abijah', r: '1 Kings 14:31' }), N('Asa', { id: 'asa', r: '1 Kings 15:8' }),
      N('Jehoshaphat', { id: 'jehoshaphat', r: '1 Kings 15:24' }), N('Jehoram', { sp: 'Athaliah', r: '1 Kings 22:50; 2 Kings 8:18' }), N('Ahaziah', { r: '2 Kings 8:24' }), N('Joash', { id: 'joash', r: '2 Kings 11:2' }),
      N('Amaziah', { r: '2 Kings 12:21' }), N('Uzziah', { id: 'uzziah', r: '2 Kings 14:21' }), N('Jotham', { r: '2 Kings 15:7' }), N('Ahaz', { id: 'ahaz', r: '2 Kings 15:38' }), N('Hezekiah', { id: 'hezekiah', r: '2 Kings 16:20' }),
      N('Manasseh', { id: 'manasseh-king', r: '2 Kings 20:21' }), N('Amon', { r: '2 Kings 21:18' }),
      N('Josiah', { id: 'josiah', r: '2 Kings 21:24', k: [N('Jehoahaz', { r: '2 Kings 23:30' }), N('Jehoiakim', { id: 'jehoiakim', r: '2 Kings 23:34', k: [N('Jehoiachin', { id: 'jehoiachin', r: '2 Kings 24:6' })] }), N('Zedekiah', { id: 'zedekiah', r: '2 Kings 24:17' })] })),
  },
  {
    id: 'omri', name: 'The house of Omri', era: 'divided', read: '1 Kings 16:28–31; 2 Kings 8:16–26',
    root: N('Omri', { id: 'omri', r: '1 Kings 16:28', k: [N('Ahab', { id: 'ahab', sp: 'Jezebel', r: '1 Kings 16:28–31', k: [
      N('Ahaziah (king of Israel)', { r: '1 Kings 22:40' }),
      N('Joram (king of Israel)', { r: '2 Kings 3:1' }),
      L(N('Athaliah', { id: 'athaliah', sp: 'Jehoram of Judah', r: '2 Kings 8:18, 26' }), N('Ahaziah (king of Judah)', { r: '2 Kings 8:26' }), N('Joash', { id: 'joash', r: '2 Kings 11:2' })),
    ] })] }),
  },
  {
    id: 'return', name: 'David\'s line through the exile', era: 'exile', read: '1 Chronicles 3:15–19; Matthew 1:11–13',
    root: L(N('Josiah', { id: 'josiah', r: '1 Chronicles 3:15' }), N('Jehoiakim', { id: 'jehoiakim', r: '1 Chronicles 3:15' }), N('Jehoiachin (Jeconiah)', { id: 'jehoiachin', r: '1 Chronicles 3:16' }), N('Shealtiel', { r: '1 Chronicles 3:17; Matthew 1:12' }), N('Zerubbabel', { id: 'zerubbabel', r: 'Ezra 3:2; Matthew 1:12' })),
    extra: N('Jozadak', { r: 'Ezra 3:2', k: [N('Jeshua', { id: 'jeshua', r: 'Ezra 3:2' })] }),
  },
  {
    id: 'john-jesus', name: 'The families of John and Jesus', era: 'jesus', read: 'Luke 1–2; Mark 6:3',
    root: N('Zechariah', { id: 'zechariah-priest', sp: 'Elizabeth', r: 'Luke 1:5, 13', k: [N('John the Baptist', { id: 'john-baptist', r: 'Luke 1:60–63' })] }),
    extra: N('Joseph', { id: 'joseph-nazareth', sp: 'Mary', r: 'Matthew 1:16', k: [N('Jesus', { id: 'jesus', r: 'Luke 2:7' }), N('James', { id: 'james-brother', r: 'Mark 6:3' }), N('Joses', { r: 'Mark 6:3' }), N('Judas (Jude)', { id: 'jude', r: 'Mark 6:3' }), N('Simon', { r: 'Mark 6:3' })] }),
  },
  {
    id: 'fishermen', name: 'The fishermen brothers', era: 'jesus', read: 'Matthew 4:18–22; John 1:40–42',
    root: N('Jonah (John)', { r: 'Matthew 16:17; John 1:42', k: [N('Simon Peter', { id: 'peter', r: 'Matthew 4:18' }), N('Andrew', { id: 'andrew', r: 'Matthew 4:18' })] }),
    extra: N('Zebedee', { r: 'Matthew 4:21', k: [N('James', { id: 'james-zebedee', r: 'Matthew 4:21' }), N('John', { id: 'john-apostle', r: 'Matthew 4:21' })] }),
  },
  {
    id: 'herods', name: 'The Herods', era: 'jesus', read: 'Matthew 2; 14; Acts 12; 25–26',
    root: N('Herod the Great', { id: 'herod-great', r: 'Matthew 2:1', k: [
      N('Archelaus', { r: 'Matthew 2:22' }),
      N('Herod Antipas', { id: 'herod-antipas', sp: 'Herodias', r: 'Luke 3:1; Mark 6:17' }),
      N('Aristobulus', { k: [N('Herod Agrippa I', { id: 'herod-agrippa', r: 'Acts 12:1', k: [N('Agrippa II', { id: 'agrippa', r: 'Acts 25:13' }), N('Bernice', { r: 'Acts 25:13' }), N('Drusilla', { sp: 'Felix', r: 'Acts 24:24' })] }), N('Herodias', { id: 'herodias', r: 'Mark 6:17' })] }),
    ] }),
  },
  {
    id: 'timothy', name: 'Timothy\'s family of faith', era: 'church', read: '2 Timothy 1:5; Acts 16:1; 12:12',
    root: L(N('Lois', { r: '2 Timothy 1:5' }), N('Eunice', { r: '2 Timothy 1:5; Acts 16:1' }), N('Timothy', { id: 'timothy', r: 'Acts 16:1' })),
    extra: N('Mary (mother of John Mark)', { r: 'Acts 12:12', k: [N('John Mark', { id: 'john-mark', r: 'Acts 12:12' })] }),
  },
];
export const treeById = (id) => TREES.find((t) => t.id === id);

// Every node in a tree, in reading order, with its depth.
export function nodesOf(tree) {
  const out = [];
  const walk = (n, depth, root) => { out.push({ n, depth, root }); n.k.forEach((c) => walk(c, depth + 1, root)); };
  walk(tree.root, 0, 'root');
  if (tree.extra) walk(tree.extra, 0, 'extra');
  return out;
}
export const treesWith = (id) => TREES.filter((t) => nodesOf(t).some((x) => x.n.id === id));
