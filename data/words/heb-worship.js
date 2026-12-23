// Hebrew: covenant, law, and worship.
import { K, W, U } from './helpers.js';

export default {
  name: 'Covenant & Worship', icon: '🕍', lang: 'heb',
  intro: 'God bound Himself to His people by covenant, gave them His Torah, and showed them how to draw near through the tabernacle, its priests, and its sacrifices. These are the words of that life of worship, from "covenant" to "hallelujah."',
  words: [
    K('בְּרִית', 'berit', 'beh-REET', 'covenant', ['covenant'], 'A binding agreement, often sealed with a sacrifice or a sign. God\'s covenants with Noah, Abraham, Moses, and David shape the whole story.', [U('Genesis 9:11', 'I establish my [covenant] with you'), U('Jeremiah 31:31', 'I will make a new [covenant]')]),
    K('תּוֹרָה', 'torah', 'toh-RAH', 'instruction, law', ['law', 'instruction'], 'More than rules: God\'s teaching and direction for life. It is also the name for the five books of Moses.', [U('Psalms 1:2', 'his delight is in the [law] of the LORD'), U('Psalms 19:7', 'The [law] of the LORD is perfect')]),
    W('מִצְוָה', 'mitsvah', 'mits-VAH', 'commandment', ['commandment', 'commandments'], 'A specific command. Jewish tradition counts 613 mitsvot in the Law of Moses.', [U('Psalms 119:10', 'let me not wander from your [commandments]')]),
    K('שַׁבָּת', 'shabbat', 'shah-BAHT', 'Sabbath, rest (literally "stop")', ['Sabbath'], 'From the verb "to stop." The seventh day of rest, remembering creation and the rescue from Egypt.', [U('Exodus 20:8', 'Remember the [Sabbath] day, to keep it holy')]),
    W('מִשְׁכָּן', 'mishkan', 'mish-KAHN', 'tabernacle, dwelling place', ['tabernacle'], 'From the verb "to dwell." The tent where God lived among His people in the wilderness.', [U('Exodus 40:34', 'the glory of the LORD filled the [tabernacle]')]),
    W('כֹּהֵן', 'kohen', 'koh-HAYN', 'priest', ['priest', 'priests'], 'A priest served at the altar and stood between the people and God. Aaron was the first high priest.', [U('Exodus 19:6', 'you shall be to me a kingdom of [priests]'), U('Genesis 14:18', 'he was [priest] of God Most High')]),
    W('מִזְבֵּחַ', 'mizbeach', 'miz-BAY-akh', 'altar (place of sacrifice)', ['altar'], 'From the word "to slaughter." Noah, Abraham, Gideon, and Elijah all built one.', [U('Genesis 8:20', 'Noah built an [altar] to the LORD'), U('1 Kings 18:30', 'he repaired the [altar] of the LORD')]),
    W('קָרְבָּן', 'qorban', 'kor-BAHN', 'offering (something brought near)', ['offering'], 'From the verb "to come near." A sacrifice was a way of drawing near to God. Jesus mentions the word in Mark 7.', [U('Leviticus 1:2', 'When any one of you brings an [offering] to the LORD')]),
    K('כִּפֶּר', 'kipper', 'kip-PER', 'to atone, cover, make amends', ['make atonement', 'atonement'], 'To cover over sin and restore the relationship. Yom Kippur is the Day of Atonement.', [U('Leviticus 16:30', 'on this day shall [atonement] be made for you'), U('Leviticus 17:11', 'it is the blood that makes [atonement]')]),
    W('כַּפֹּרֶת', 'kapporet', 'kah-POH-ret', 'mercy seat, atonement cover', ['mercy seat'], 'The gold lid of the ark of the covenant, where blood was sprinkled on the Day of Atonement.', [U('Exodus 25:17', 'You shall make a [mercy seat] of pure gold')]),
    K('הָלַל', 'halal', 'hah-LAHL', 'to praise, boast in', ['praise'], 'The root of hallelujah. The Psalms end with five psalms bursting with it.', [U('Psalms 150:6', 'Let everything that has breath [praise] the LORD')]),
    W('הַלְלוּיָהּ', 'hallelu-yah', 'hah-leh-loo-YAH', 'praise the LORD (praise Yah)', ['Praise the LORD'], 'A command to a whole group: "All of you, praise Yah!" Yah is a short form of YHWH.', [U('Psalms 150:1', '[Praise the LORD]! Praise God in his sanctuary')]),
    W('יָדָה', 'yadah', 'yah-DAH', 'to give thanks, praise openly', ['give thanks', 'praise'], 'Praise that openly confesses what God has done. Leah named Judah from it.', [U('Psalms 136:1', '[Give thanks] to the LORD, for he is good'), U('Genesis 29:35', 'This time I will [praise] the LORD')]),
    W('תּוֹדָה', 'todah', 'toh-DAH', 'thanksgiving, thank offering', ['thanksgiving'], 'Thanks, or a thank offering. Israelis still say todah for "thank you."', [U('Psalms 100:4', 'Enter his gates with [thanksgiving]')]),
    K('בָּרַךְ', 'barak', 'bah-RAKH', 'to bless (also, to kneel)', ['bless'], 'To speak good over someone and give good to them. People "bless the LORD" by praising Him.', [U('Genesis 12:2', 'I will [bless] you and make your name great'), U('Psalms 103:1', '[Bless] the LORD, O my soul')]),
    W('שָׁחָה', 'shachah', 'shah-KHAH', 'to bow down, worship', ['worship'], 'To bow low with your face to the ground: the basic Old Testament picture of worship.', [U('Psalms 95:6', 'Oh come, let us [worship] and bow down')]),
    K('אָמֵן', 'amen', 'ah-MAYN', 'truly, so be it', ['Amen'], 'Means firm or true. Saying amen agrees that something is true and reliable.', [U('Deuteronomy 27:15', 'all the people shall answer and say, [Amen]'), U('Psalms 41:13', 'from everlasting to everlasting! [Amen] and Amen')]),
    W('סֶלָה', 'selah', 'SEH-lah', 'pause (exact meaning unknown)', ['Selah'], 'A musical marker in the Psalms and Habakkuk, probably a pause to stop and think.', [U('Psalms 46:3', 'though the mountains tremble at its swelling. [Selah]')]),
  ],
};
