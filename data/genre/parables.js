// Parable Decoder. PB(ref, name, audience, main point, twist, key). All in our own words.
//   audience  who heard it (the key to many parables)
//   point     the one main point, in a short line
//   twist     the surprise that catches the listener
// Keep points about the same length so the right one doesn't stand out.
import { PB } from './helpers.js';

export default [
  PB('Matthew 13:1–23', 'The Sower and the Soils', 'Crowds by the lake, explained later to the disciples', 'How people hear God\'s word decides whether it bears fruit', 'Most of the seed fails, yet the good soil yields a huge harvest', true),
  PB('Matthew 13:24–30', 'The Wheat and the Weeds', 'Crowds by the lake, explained later to the disciples', 'God lets good and evil grow together until the final harvest', 'The servants are told not to pull the weeds yet'),
  PB('Matthew 13:31–32', 'The Mustard Seed', 'Crowds by the lake', 'God\'s kingdom starts tiny but grows beyond all expectation', 'The smallest seed becomes a plant birds can nest in', true),
  PB('Matthew 13:33', 'The Yeast', 'Crowds by the lake', 'The kingdom quietly works its way through everything', 'A little yeast hidden in a huge batch of flour raises all of it'),
  PB('Matthew 13:44', 'The Hidden Treasure', 'The disciples, in a house', 'The kingdom is worth giving up everything else to gain', 'The man sells all he has, and does it with joy', true),
  PB('Matthew 13:45–46', 'The Pearl of Great Price', 'The disciples, in a house', 'Nothing compares to the value of God\'s kingdom', 'A merchant trades his whole fortune for a single pearl'),
  PB('Matthew 13:47–50', 'The Net', 'The disciples, in a house', 'At the end, God will separate the wicked from the righteous', 'Every kind of fish is caught, then sorted on the shore'),
  PB('Matthew 18:12–14', 'The Lost Sheep (in Matthew)', 'The disciples, asking who is greatest', 'The Father doesn\'t want even one little one to be lost', 'The shepherd leaves the 99 on the hills for one sheep'),
  PB('Matthew 18:21–35', 'The Unforgiving Servant', 'Peter, asking how many times to forgive', 'Those forgiven so much by God must forgive others', 'A man forgiven millions throttles a friend over pocket change', true),
  PB('Matthew 20:1–16', 'The Workers in the Vineyard', 'The disciples, after Peter asks what they\'ll get', 'God\'s grace is generous and can\'t be earned', 'Those hired at the last hour get a full day\'s wage', true),
  PB('Matthew 21:28–32', 'The Two Sons', 'Chief priests and elders in the temple', 'Doing God\'s will matters more than saying the right words', 'Tax collectors and prostitutes enter the kingdom ahead of leaders'),
  PB('Matthew 21:33–46', 'The Wicked Tenants', 'Chief priests and Pharisees in the temple', 'Leaders who reject God\'s Son will lose the kingdom', 'The tenants kill the owner\'s son, hoping to take his inheritance', true),
  PB('Matthew 22:1–14', 'The Wedding Banquet', 'Chief priests and Pharisees in the temple', 'Those first invited refuse, so God invites everyone else', 'The street people come in, yet one guest lacks wedding clothes'),
  PB('Matthew 25:1–13', 'The Ten Bridesmaids', 'The disciples on the Mount of Olives', 'Be ready for Jesus\' return, since no one knows the hour', 'Half the bridesmaids are shut out because their oil ran out', true),
  PB('Matthew 25:14–30', 'The Talents', 'The disciples on the Mount of Olives', 'Use what God entrusts to you faithfully until He returns', 'The servant who played it safe is the one condemned', true),
  PB('Matthew 7:24–27', 'The Wise and Foolish Builders', 'Crowds at the end of the Sermon on the Mount', 'Hearing Jesus\' words means nothing unless you obey them', 'Both houses looked fine until the same storm hit them', true),
  PB('Mark 4:26–29', 'The Growing Seed', 'Crowds by the lake', 'The kingdom grows by God\'s power, not ours', 'The farmer sleeps, and the seed grows without him knowing how'),
  PB('Luke 7:36–50', 'The Two Debtors', 'Simon the Pharisee, at dinner', 'Whoever is forgiven much loves much', 'A sinful woman shows more love than the respectable host'),
  PB('Luke 10:25–37', 'The Good Samaritan', 'A lawyer asking "Who is my neighbor?"', 'Be a neighbor to anyone in need, even an enemy', 'The hated Samaritan helps, while the priest and Levite pass by', true),
  PB('Luke 11:5–8', 'The Friend at Midnight', 'The disciples, asking how to pray', 'Pray boldly and keep asking, for God gives', 'A neighbor gets up at midnight because his friend won\'t quit'),
  PB('Luke 12:13–21', 'The Rich Fool', 'A man demanding his share of an inheritance', 'Life is not about piling up possessions', 'He plans bigger barns the very night his life is demanded', true),
  PB('Luke 13:6–9', 'The Barren Fig Tree', 'People reporting a tragedy in Jerusalem', 'God is patient, but there is a limit, so repent', 'The gardener begs for one more year for the tree'),
  PB('Luke 14:15–24', 'The Great Banquet', 'Guests at a Pharisee\'s dinner', 'Those who make excuses miss God\'s feast; the outcasts come in', 'The poor, crippled, and blind fill the seats of the invited'),
  PB('Luke 14:28–33', 'Counting the Cost', 'Large crowds following Jesus', 'Following Jesus costs everything, so count it first', 'A half-built tower makes the builder a laughingstock'),
  PB('Luke 15:3–7', 'The Lost Sheep', 'Pharisees grumbling that He eats with sinners', 'Heaven rejoices over one sinner who repents', 'The shepherd throws a party for one found sheep', true),
  PB('Luke 15:8–10', 'The Lost Coin', 'Pharisees grumbling that He eats with sinners', 'God searches for the lost and celebrates finding them', 'A woman calls in the neighbors to celebrate one small coin'),
  PB('Luke 15:11–32', 'The Prodigal Son', 'Pharisees grumbling that He eats with sinners', 'The Father welcomes repentant sinners with joy', 'The father runs to him, and the older brother won\'t come in', true),
  PB('Luke 16:1–13', 'The Shrewd Manager', 'The disciples, with Pharisees listening', 'Use worldly wealth wisely for eternal purposes', 'The master praises a dishonest manager for acting shrewdly'),
  PB('Luke 16:19–31', 'The Rich Man and Lazarus', 'Pharisees who loved money', 'How you treat the poor now has eternal stakes', 'The beggar is comforted while the rich man is in torment', true),
  PB('Luke 18:1–8', 'The Persistent Widow', 'The disciples, to teach them to keep praying', 'Keep praying and don\'t give up, for God will act', 'Even an unjust judge gives in, so how much more will God?', true),
  PB('Luke 18:9–14', 'The Pharisee and the Tax Collector', 'People confident of their own goodness', 'God accepts the humble, not the self-righteous', 'The despised tax collector goes home right with God', true),
  PB('Luke 19:11–27', 'The Ten Minas', 'Crowds who thought the kingdom would come right away', 'Serve the absent King faithfully until He returns', 'The citizens who hated the nobleman face his judgment'),
  PB('2 Samuel 12:1–7', 'The Poor Man\'s Lamb', 'King David, after his sin with Bathsheba', 'God sees hidden sin and calls it out', 'David condemns the rich man and then hears, "You are the man!"'),
];
