// Israel's feasts and holy times, in calendar order (the religious year starts in spring).
//   name      English name          heb      Hebrew or common name
//   month     when in the year      remembers  what it celebrates or remembers
//   nt        how the New Testament connects it ('' when it doesn't directly)
//   pilgrim   one of the three feasts every man went up to the sanctuary for (Deuteronomy 16:16)
//   k         key (used on Easy)
const F = (name, heb, month, remembers, nt, ref, ntref, o = {}) => ({ name, heb, month, remembers, nt, ref, ntref, pilgrim: !!o.pilgrim, k: !!o.k });

export const FEASTS = [
  F('Passover', 'Pesach', '1st month (Nisan), day 14', 'The lamb\'s blood that made death pass over Israel in Egypt', 'Jesus dies at Passover as the true Passover Lamb', 'Exodus 12; Leviticus 23:5', '1 Corinthians 5:7', { pilgrim: true, k: true }),
  F('Unleavened Bread', 'Matzot', '1st month (Nisan), days 15–21', 'Leaving Egypt in a hurry, with no time for bread to rise', 'Paul calls believers to clear out the old yeast of sin', 'Leviticus 23:6–8', '1 Corinthians 5:8', { pilgrim: true, k: true }),
  F('Firstfruits', 'Reshit', '1st month, the day after the Sabbath', 'Waving the first sheaf of barley before the LORD', 'Christ, raised from the dead, is the firstfruits', 'Leviticus 23:9–14', '1 Corinthians 15:20–23'),
  F('Pentecost', 'Shavuot (Weeks)', '3rd month (Sivan), fifty days later', 'The end of the wheat harvest, offering new bread', 'The Holy Spirit is poured out on the church', 'Leviticus 23:15–21', 'Acts 2:1–4', { pilgrim: true, k: true }),
  F('Trumpets', 'Yom Teruah (later Rosh Hashanah)', '7th month (Tishri), day 1', 'A day of rest announced by trumpet blasts', 'Many connect it with the trumpet at Christ\'s return', 'Leviticus 23:23–25', '1 Thessalonians 4:16'),
  F('Day of Atonement', 'Yom Kippur', '7th month (Tishri), day 10', 'The high priest entering the Most Holy Place for the people\'s sins', 'Christ enters heaven itself with His own blood', 'Leviticus 16; 23:26–32', 'Hebrews 9:11–12', { k: true }),
  F('Tabernacles', 'Sukkot (Booths)', '7th month (Tishri), days 15–22', 'Living in tents in the wilderness, and the fall harvest', 'At this feast Jesus offers living water and calls Himself the light', 'Leviticus 23:33–43', 'John 7:37–39', { pilgrim: true, k: true }),
  F('Dedication', 'Hanukkah', '9th month (Kislev), day 25', 'The Maccabees cleansing the Temple after Antiochus defiled it', 'Jesus walks in the Temple at this feast and says He is one with the Father', '1 Maccabees 4 (history, not in most Bibles)', 'John 10:22–30'),
  F('Purim', 'Purim (Lots)', '12th month (Adar), days 14–15', 'God saving the Jews from Haman\'s plot in Persia', '', 'Esther 9:20–32', ''),
];

// Other holy times, used in Feast Calendar questions but not in the calendar order round.
export const HOLY_TIMES = [
  F('Sabbath', 'Shabbat', 'Every seventh day', 'God resting from creation, and freedom from slavery', 'Jesus calls Himself Lord of the Sabbath and offers rest', 'Exodus 20:8–11; Deuteronomy 5:15', 'Mark 2:27–28', { k: true }),
  F('Sabbath Year', 'Shmita', 'Every seventh year', 'Letting the land rest and canceling debts', '', 'Leviticus 25:1–7; Deuteronomy 15:1–2', ''),
  F('Jubilee', 'Yovel', 'Every fiftieth year', 'Freeing slaves and returning land to its families', 'Jesus reads Isaiah 61 and proclaims the year of the Lord\'s favor', 'Leviticus 25:8–17', 'Luke 4:16–21'),
  F('New Moon', 'Rosh Chodesh', 'The start of each month', 'Extra offerings and trumpets at each new month', 'Paul calls such days a shadow of what was to come', 'Numbers 10:10; 28:11–15', 'Colossians 2:16–17'),
];
