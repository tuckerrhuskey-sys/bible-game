// Groups for Which Group? Each statement in an era file names one of these ids.
// fam keeps choices fair: wrong answers come from the same family first.
//   sects    Jewish parties and groups in Jesus's day
//   roles    offices and callings in Israel
//   nations  Israel's neighbors
//   empires  the great powers
export const GROUPS = {
  // sects
  pharisees: { name: 'Pharisees', fam: 'sects', blurb: 'Lay teachers who kept the Law and the oral traditions strictly' },
  sadducees: { name: 'Sadducees', fam: 'sects', blurb: 'Wealthy priestly party that ran the Temple and denied the resurrection' },
  essenes: { name: 'Essenes', fam: 'sects', blurb: 'Separatist community, likely behind the Dead Sea Scrolls' },
  zealots: { name: 'Zealots', fam: 'sects', blurb: 'Jewish nationalists who wanted Rome thrown out by force' },
  herodians: { name: 'Herodians', fam: 'sects', blurb: 'Jews who backed the rule of Herod\'s family' },
  scribes: { name: 'Scribes', fam: 'sects', blurb: 'Experts who copied, taught, and applied the Law' },
  samaritans: { name: 'Samaritans', fam: 'sects', blurb: 'People of Samaria with their own temple and only the five books of Moses' },
  taxcollectors: { name: 'Tax collectors', fam: 'sects', blurb: 'Jews who collected taxes for Rome and were seen as traitors' },
  sanhedrin: { name: 'Sanhedrin', fam: 'sects', blurb: 'The Jewish high council in Jerusalem, led by the high priest' },
  // roles
  priests: { name: 'Priests', fam: 'roles', blurb: 'Descendants of Aaron who offered sacrifices' },
  levites: { name: 'Levites', fam: 'roles', blurb: 'The tribe of Levi, who served at the sanctuary' },
  prophets: { name: 'Prophets', fam: 'roles', blurb: 'Messengers who spoke God\'s word to the people' },
  kings: { name: 'Kings', fam: 'roles', blurb: 'Rulers of Israel and Judah' },
  judges: { name: 'Judges', fam: 'roles', blurb: 'Leaders God raised up to rescue Israel before the kings' },
  elders: { name: 'Elders', fam: 'roles', blurb: 'Older heads of families who led towns and settled disputes' },
  nazirites: { name: 'Nazirites', fam: 'roles', blurb: 'People under a special vow of separation to God' },
  // nations
  canaanites: { name: 'Canaanites', fam: 'nations', blurb: 'The peoples of the land before Israel, who worshiped Baal' },
  philistines: { name: 'Philistines', fam: 'nations', blurb: 'Sea peoples on the southern coast with five cities' },
  moabites: { name: 'Moabites', fam: 'nations', blurb: 'Descendants of Lot east of the Dead Sea' },
  ammonites: { name: 'Ammonites', fam: 'nations', blurb: 'Descendants of Lot northeast of the Dead Sea' },
  edomites: { name: 'Edomites', fam: 'nations', blurb: 'Descendants of Esau south of the Dead Sea' },
  phoenicians: { name: 'Phoenicians', fam: 'nations', blurb: 'Sea traders of Tyre and Sidon' },
  arameans: { name: 'Arameans', fam: 'nations', blurb: 'The kingdom of Syria, ruled from Damascus' },
  amalekites: { name: 'Amalekites', fam: 'nations', blurb: 'Desert raiders who attacked Israel after the Exodus' },
  midianites: { name: 'Midianites', fam: 'nations', blurb: 'Desert people descended from Abraham and Keturah' },
  // empires
  egyptians: { name: 'Egyptians', fam: 'empires', blurb: 'The kingdom of the Nile ruled by pharaohs' },
  assyrians: { name: 'Assyrians', fam: 'empires', blurb: 'The empire of Nineveh that destroyed Israel' },
  babylonians: { name: 'Babylonians', fam: 'empires', blurb: 'The empire of Nebuchadnezzar that destroyed Jerusalem' },
  persians: { name: 'Persians', fam: 'empires', blurb: 'The empire of Cyrus that let the exiles go home' },
  greeks: { name: 'Greeks', fam: 'empires', blurb: 'Alexander\'s empire and the kingdoms that followed it' },
  romans: { name: 'Romans', fam: 'empires', blurb: 'The empire ruling the world of the New Testament' },
};
export const groupName = (id) => GROUPS[id]?.name || id;
