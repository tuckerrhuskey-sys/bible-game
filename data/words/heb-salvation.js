// Hebrew: sin, forgiveness, and salvation.
import { K, W, U } from './helpers.js';

export default {
  name: 'Sin & Salvation', icon: '🕊️', lang: 'heb',
  intro: 'Hebrew has several words for sin, each showing a different side of it: missing the mark, being bent, rebelling. It has just as many words for what God does about it: forgive, redeem, ransom, save. Psalm 51 and Isaiah 53 use many of them side by side.',
  words: [
    K('חָטָא', 'chata', 'khah-TAH', 'to sin, miss the mark', ['sin', 'sinned', 'miss'], 'A picture of missing a target. The same verb is used for slingers who could hit a hair and not miss.', [U('Psalms 51:4', 'Against you, you only, have I [sinned]'), U('Judges 20:16', 'could sling a stone at a hair and not [miss]')]),
    K('עָוֹן', 'avon', 'ah-VOHN', 'iniquity, guilt (bent, twisted)', ['iniquity', 'guilt'], 'Sin as crookedness, and the guilt that comes with it.', [U('Isaiah 53:6', 'the LORD has laid on him the [iniquity] of us all'), U('Psalms 51:2', 'Wash me thoroughly from my [iniquity]')]),
    K('פֶּשַׁע', 'pesha', 'PEH-shah', 'transgression, rebellion', ['transgression', 'transgressions', 'rebellion'], 'Sin as rebellion: deliberately crossing a line against the one in charge.', [U('Isaiah 53:5', 'he was pierced for our [transgressions]'), U('Psalms 51:1', 'blot out my [transgressions]')]),
    K('שׁוּב', 'shuv', 'SHOOV', 'to turn, return, repent', ['return', 'turn', 'repent'], 'To turn around and come back. It is the prophets\' main word for repentance.', [U('Joel 2:12', '[return] to me with all your heart'), U('Ezekiel 18:32', 'so [turn], and live')]),
    W('נָחַם', 'nacham', 'nah-KHAM', 'to be sorry, relent, comfort', ['relent', 'relented', 'comfort'], 'A deep change of feeling. It can mean grieving, comforting, or changing course.', [U('Jonah 3:10', 'God [relented] of the disaster'), U('Isaiah 40:1', '[Comfort], comfort my people')]),
    K('יְשׁוּעָה', 'yeshuah', 'yeh-shoo-AH', 'salvation, rescue', ['salvation'], 'Rescue, deliverance, victory. Jesus\' Hebrew name, Yeshua, comes from the same root.', [U('Exodus 15:2', 'he has become my [salvation]'), U('Psalms 62:1', 'from him comes my [salvation]')]),
    W('יָשַׁע', 'yasha', 'yah-SHAH', 'to save, deliver', ['save', 'saved', 'deliver'], 'To rescue from danger. Joshua, Isaiah, Hosea, and Jesus are all named from it.', [U('Psalms 34:6', 'the LORD heard him and [saved] him')]),
    K('גָּאַל', 'ga\'al', 'gah-AHL', 'to redeem (as a family redeemer)', ['redeem', 'redeemer'], 'A go\'el was the close relative who bought back land or freed family members. Boaz did this for Ruth.', [U('Job 19:25', 'I know that my [Redeemer] lives'), U('Ruth 4:14', 'who has not left you this day without a [redeemer]')]),
    W('פָּדָה', 'padah', 'pah-DAH', 'to ransom, buy free', ['ransom', 'redeemed'], 'To pay a price to set someone free. It is used for redeeming firstborn sons and for God freeing Israel.', [U('Deuteronomy 7:8', '[redeemed] you from the house of slavery'), U('Psalms 49:15', 'God will [ransom] my soul')]),
    K('מָשִׁיחַ', 'mashiach', 'mah-SHEE-akh', 'anointed one, Messiah', ['anointed', 'Anointed'], 'Someone anointed with oil for a task: a priest, prophet, or king. It points to the coming King. In Greek it is Christos.', [U('Psalms 2:2', 'against the LORD and against his [Anointed]'), U('1 Samuel 24:6', 'he is the LORD\'s [anointed]')]),
    K('סָלַח', 'salach', 'sah-LAKH', 'to forgive, pardon', ['forgive', 'pardon'], 'In the Old Testament only God is ever the one who does this verb.', [U('Jeremiah 31:34', 'I will [forgive] their iniquity'), U('2 Chronicles 7:14', 'then I will hear from heaven and will [forgive] their sin')]),
    W('נָשָׂא', 'nasa', 'nah-SAH', 'to lift, carry, forgive', ['bore', 'forgave', 'lift'], 'Forgiveness pictured as lifting a heavy load and carrying it away.', [U('Isaiah 53:12', 'he [bore] the sin of many'), U('Psalms 32:5', 'you [forgave] the iniquity of my sin')]),
    W('טָהוֹר', 'tahor', 'tah-HOHR', 'clean, pure', ['clean', 'pure'], 'Fit to come near God. Leviticus uses clean and unclean as a picture of holiness.', [U('Psalms 51:10', 'Create in me a [clean] heart, O God')]),
    W('טָמֵא', 'tame', 'tah-MAY', 'unclean, defiled', ['unclean'], 'Not fit to come near God\'s presence until cleansed. Isaiah felt it standing before God\'s throne.', [U('Isaiah 6:5', 'for I am a man of [unclean] lips')]),
    W('רָשָׁע', 'rasha', 'rah-SHAH', 'wicked, guilty', ['wicked'], 'The opposite of tsaddiq, righteous. Psalms and Proverbs set the two side by side again and again.', [U('Psalms 1:1', 'who walks not in the counsel of the [wicked]')]),
    W('צַדִּיק', 'tsaddiq', 'tsah-DEEK', 'righteous (person)', ['righteous'], 'Someone in right standing who lives rightly. From the same root as tsedaqah.', [U('Psalms 1:6', 'the LORD knows the way of the [righteous]'), U('Habakkuk 2:4', 'but the [righteous] shall live by his faith')]),
  ],
};
