// Parallelism Puzzles: single verses split into their two parallel lines.
// Quoted exactly from the World English Bible (public domain). L(ref, lineA, lineB, type, key)
//   type 'same'  = says it again    (line 2 repeats line 1's idea in new words)
//        'flip'  = flips it         (line 2 shows the opposite side)
//        'build' = takes it further (line 2 adds, explains, finishes, or compares)
import { L } from './helpers.js';

export default [
  // ---------- Says it again ----------
  L('Psalm 2:1', 'Why do the nations rage,', 'and the peoples plot a vain thing?', 'same', true),
  L('Psalm 19:1', 'The heavens declare the glory of God.', 'The expanse shows his handiwork.', 'same', true),
  L('Psalm 24:1', 'The earth is Yahweh’s, with its fullness;', 'the world, and those who dwell in it.', 'same'),
  L('Psalm 51:2', 'Wash me thoroughly from my iniquity.', 'Cleanse me from my sin.', 'same', true),
  L('Psalm 95:1', 'Oh come, let’s sing to Yahweh.', 'Let’s shout aloud to the rock of our salvation!', 'same'),
  L('Psalm 103:1', 'Praise Yahweh, my soul!', 'All that is within me, praise his holy name!', 'same', true),
  L('Psalm 119:105', 'Your word is a lamp to my feet,', 'and a light for my path.', 'same', true),
  L('Psalm 139:7', 'Where could I go from your Spirit?', 'Or where could I flee from your presence?', 'same'),
  L('Psalm 13:1', 'How long, Yahweh? Will you forget me forever?', 'How long will you hide your face from me?', 'same'),
  L('Psalm 8:4', 'what is man, that you think of him?', 'What is the son of man, that you care for him?', 'same'),
  L('Proverbs 16:18', 'Pride goes before destruction,', 'and an arrogant spirit before a fall.', 'same', true),
  L('Proverbs 22:1', 'A good name is more desirable than great riches,', 'and loving favor is better than silver and gold.', 'same'),
  L('Proverbs 9:10', 'The fear of Yahweh is the beginning of wisdom.', 'The knowledge of the Holy One is understanding.', 'same'),
  L('Isaiah 1:18', 'Though your sins are as scarlet, they shall be as white as snow.', 'Though they are red like crimson, they shall be as wool.', 'same'),
  L('Isaiah 40:31', 'They will run, and not be weary.', 'They will walk, and not faint.', 'same'),
  L('Isaiah 53:5', 'But he was pierced for our transgressions.', 'He was crushed for our iniquities.', 'same', true),
  L('Isaiah 55:8', '“For my thoughts are not your thoughts,', 'and your ways are not my ways,”', 'same'),
  L('Amos 5:24', 'But let justice roll on like rivers,', 'and righteousness like a mighty stream.', 'same', true),
  L('Lamentations 3:22', 'It is because of Yahweh’s loving kindnesses that we are not consumed,', 'because his compassion doesn’t fail.', 'same'),

  // ---------- Flips it ----------
  L('Proverbs 10:1', 'A wise son makes a glad father;', 'but a foolish son brings grief to his mother.', 'flip', true),
  L('Proverbs 15:1', 'A gentle answer turns away wrath,', 'but a harsh word stirs up anger.', 'flip', true),
  L('Proverbs 14:12', 'There is a way which seems right to a man,', 'but in the end it leads to death.', 'flip'),
  L('Proverbs 12:4', 'A worthy woman is the crown of her husband,', 'but a disgraceful wife is as rottenness in his bones.', 'flip'),
  L('Proverbs 13:20', 'One who walks with wise men grows wise,', 'but a companion of fools suffers harm.', 'flip', true),
  L('Proverbs 16:9', 'A man’s heart plans his course,', 'but Yahweh directs his steps.', 'flip', true),
  L('Proverbs 17:22', 'A cheerful heart makes good medicine,', 'but a crushed spirit dries up the bones.', 'flip'),
  L('Proverbs 28:1', 'The wicked flee when no one pursues;', 'but the righteous are as bold as a lion.', 'flip'),
  L('Proverbs 14:34', 'Righteousness exalts a nation,', 'but sin is a disgrace to any people.', 'flip', true),
  L('Proverbs 10:7', 'The memory of the righteous is blessed,', 'but the name of the wicked will rot.', 'flip'),
  L('Proverbs 19:21', 'There are many plans in a man’s heart,', 'but Yahweh’s counsel will prevail.', 'flip'),
  L('Proverbs 15:22', 'Where there is no counsel, plans fail;', 'but in a multitude of counselors they are established.', 'flip'),
  L('Proverbs 29:25', 'The fear of man proves to be a snare,', 'but whoever puts his trust in Yahweh is kept safe.', 'flip'),
  L('Psalm 1:6', 'For Yahweh knows the way of the righteous,', 'but the way of the wicked shall perish.', 'flip', true),
  L('Psalm 20:7', 'Some trust in chariots, and some in horses,', 'but we trust in the name of Yahweh our God.', 'flip', true),
  L('Psalm 30:5', 'Weeping may stay for the night,', 'but joy comes in the morning.', 'flip', true),
  L('Psalm 34:10', 'The young lions do lack, and suffer hunger,', 'but those who seek Yahweh shall not lack any good thing.', 'flip'),
  L('Psalm 37:21', 'The wicked borrow, and don’t pay back,', 'but the righteous give generously.', 'flip'),
  L('Isaiah 40:8', 'The grass withers, the flower fades;', 'but the word of our God stands forever.', 'flip', true),
  L('Ecclesiastes 1:4', 'One generation goes, and another generation comes;', 'but the earth remains forever.', 'flip'),

  // ---------- Takes it further ----------
  L('Psalm 23:1', 'Yahweh is my shepherd:', 'I shall lack nothing.', 'build', true),
  L('Psalm 42:1', 'As the deer pants for the water brooks,', 'so my soul pants after you, God.', 'build', true),
  L('Psalm 103:12', 'As far as the east is from the west,', 'so far has he removed our transgressions from us.', 'build', true),
  L('Psalm 121:1', 'I will lift up my eyes to the hills.', 'Where does my help come from?', 'build'),
  L('Psalm 145:3', 'Great is Yahweh, and greatly to be praised!', 'His greatness is unsearchable.', 'build'),
  L('Proverbs 27:17', 'Iron sharpens iron;', 'so a man sharpens his friend’s countenance.', 'build', true),
  L('Proverbs 4:23', 'Keep your heart with all diligence,', 'for out of it is the wellspring of life.', 'build', true),
  L('Proverbs 18:10', 'Yahweh’s name is a strong tower:', 'the righteous run to him, and are safe.', 'build'),
  L('Proverbs 26:4', 'Don’t answer a fool according to his folly,', 'lest you also be like him.', 'build'),
  L('Job 38:4', '“Where were you when I laid the foundations of the earth?', 'Declare, if you have understanding.', 'build'),
  L('Lamentations 3:23', 'They are new every morning.', 'Great is your faithfulness.', 'build'),
];
