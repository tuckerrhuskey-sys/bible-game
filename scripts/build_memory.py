#!/usr/bin/env python3
"""Builds data/memoryverses.js: the verse packs for the Verse Memory mode.

Like build_verses.py, this pulls ONLY the verses listed below (World English Bible,
public domain), so the app still doesn't contain the Bible. Edit PACKS, then rerun.

Usage: python3 scripts/build_memory.py <dir with WEB json files, e.g. john.json>
WEB JSON source: https://github.com/TehShrike/world-english-bible (json/<book>.json)

Each item: (book id, 'ch:v' or 'ch:v1-v2', who is speaking, to whom)
'who' / 'to' feed the Context Check game; leave '' when it doesn't apply.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]

PACKS = [
    {
        'id': 'famous', 'name': 'Famous Verses', 'icon': '⭐',
        'desc': 'The verses every Christian should know',
        'items': [
            ('genesis', '1:1', 'Moses (narrator)', 'Readers'),
            ('deuteronomy', '31:6', 'Moses', 'Israel'),
            ('joshua', '1:9', 'God', 'Joshua'),
            ('psalms', '46:10', 'God (in a psalm of the sons of Korah)', 'His people'),
            ('psalms', '119:105', 'The psalmist', 'God'),
            ('proverbs', '3:5-6', 'Solomon', 'His son'),
            ('isaiah', '40:31', 'Isaiah', 'Israel'),
            ('jeremiah', '29:11', 'God, through Jeremiah', 'The exiles in Babylon'),
            ('lamentations', '3:22-23', 'Jeremiah (traditional)', 'God and his people'),
            ('micah', '6:8', 'Micah', 'Israel'),
            ('matthew', '6:33', 'Jesus', 'The crowds on the mountain'),
            ('matthew', '11:28', 'Jesus', 'The crowds'),
            ('john', '3:16', 'Jesus (or John, commenting)', 'Nicodemus'),
            ('john', '14:6', 'Jesus', 'Thomas'),
            ('romans', '8:28', 'Paul', 'The church in Rome'),
            ('romans', '12:2', 'Paul', 'The church in Rome'),
            ('1corinthians', '10:13', 'Paul', 'The church in Corinth'),
            ('2corinthians', '5:17', 'Paul', 'The church in Corinth'),
            ('galatians', '2:20', 'Paul', 'The churches of Galatia'),
            ('ephesians', '2:8-9', 'Paul', 'The church in Ephesus'),
            ('philippians', '4:13', 'Paul', 'The church in Philippi'),
            ('2timothy', '3:16', 'Paul', 'Timothy'),
            ('hebrews', '11:1', 'The writer of Hebrews', 'Jewish Christians'),
            ('james', '1:5', 'James', 'The twelve tribes scattered abroad'),
            ('1peter', '5:7', 'Peter', 'Believers scattered abroad'),
            ('1john', '1:9', 'John', 'Believers'),
            ('revelation', '21:4', 'A loud voice from the throne', 'John'),
        ],
    },
    {
        'id': 'romansroad', 'name': 'Romans Road', 'icon': '🛣️',
        'desc': 'The gospel explained, step by step, from Romans',
        'items': [
            ('romans', '3:23', 'Paul', 'The church in Rome'),
            ('romans', '6:23', 'Paul', 'The church in Rome'),
            ('romans', '5:8', 'Paul', 'The church in Rome'),
            ('romans', '10:9-10', 'Paul', 'The church in Rome'),
            ('romans', '10:13', 'Paul', 'The church in Rome'),
            ('romans', '5:1', 'Paul', 'The church in Rome'),
            ('romans', '8:1', 'Paul', 'The church in Rome'),
        ],
    },
    {
        'id': 'jesus', 'name': 'Words of Jesus', 'icon': '✝️',
        'desc': 'Things Jesus said that are worth carrying with you',
        'items': [
            ('matthew', '5:16', 'Jesus', 'His disciples on the mountain'),
            ('matthew', '7:7', 'Jesus', 'His disciples on the mountain'),
            ('matthew', '22:37-39', 'Jesus', 'A Pharisee lawyer'),
            ('matthew', '28:19-20', 'Jesus', 'The eleven disciples'),
            ('mark', '10:45', 'Jesus', 'The twelve'),
            ('luke', '9:23', 'Jesus', 'Everyone'),
            ('john', '8:32', 'Jesus', 'Jews who believed him'),
            ('john', '11:25', 'Jesus', 'Martha'),
            ('john', '13:34-35', 'Jesus', 'His disciples at the Last Supper'),
            ('john', '15:5', 'Jesus', 'His disciples'),
            ('john', '16:33', 'Jesus', 'His disciples'),
        ],
    },
    {
        'id': 'comfort', 'name': 'Comfort & Trust', 'icon': '🕊️',
        'desc': 'For hard days and anxious nights',
        'items': [
            ('psalms', '27:1', 'David', 'God and his people'),
            ('psalms', '34:18', 'David', 'Those who fear God'),
            ('psalms', '55:22', 'David', 'Whoever is burdened'),
            ('isaiah', '26:3', 'Isaiah', 'God'),
            ('isaiah', '41:10', 'God, through Isaiah', 'Israel'),
            ('matthew', '6:34', 'Jesus', 'The crowds on the mountain'),
            ('2corinthians', '12:9', 'Jesus, quoted by Paul', 'Paul'),
            ('philippians', '4:6-7', 'Paul', 'The church in Philippi'),
            ('romans', '8:38-39', 'Paul', 'The church in Rome'),
        ],
    },
    {
        'id': 'passages', 'name': 'Passages', 'icon': '📜',
        'desc': 'Longer passages to learn verse by verse (Verse Chain & Boss Recall)',
        'items': [
            ('psalms', '23:1-6', 'David', 'God and his people'),
            ('matthew', '6:9-13', 'Jesus', 'His disciples (the Lord\'s Prayer)'),
            ('john', '1:1-5', 'John', 'Readers of his Gospel'),
            ('matthew', '5:3-10', 'Jesus', 'His disciples on the mountain'),
            ('1corinthians', '13:4-8', 'Paul', 'The church in Corinth'),
            ('galatians', '5:22-23', 'Paul', 'The churches of Galatia'),
            ('psalms', '1:1-6', 'The psalmist', 'Whoever will listen'),
            ('deuteronomy', '6:4-9', 'Moses', 'Israel'),
            ('proverbs', '3:5-8', 'Solomon', 'His son'),
            ('isaiah', '53:4-6', 'Isaiah', 'Israel'),
            ('philippians', '2:5-11', 'Paul', 'The church in Philippi'),
            ('hebrews', '12:1-2', 'The writer of Hebrews', 'Jewish Christians'),
            ('ephesians', '6:10-17', 'Paul', 'The church in Ephesus'),
            ('romans', '8:31-39', 'Paul', 'The church in Rome'),
        ],
    },
]

def load_web(book_id):
    verses = {}
    for item in json.load(open(os.path.join(SRC, f'{book_id}.json'), encoding='utf-8')):
        if 'verseNumber' in item and 'value' in item:
            k = (item['chapterNumber'], item['verseNumber'])
            verses[k] = verses.get(k, '') + item['value']
    return {k: re.sub(r'\s+', ' ', v).strip() for k, v in verses.items()}

def main():
    cache = {}
    out = []
    for p in PACKS:
        items = []
        for book, ref, who, to in p['items']:
            web = cache.setdefault(book, load_web(book))
            ch, vs = ref.split(':')
            a, b = (vs.split('-') + [vs])[:2]
            lines = []
            for v in range(int(a), int(b) + 1):
                t = web.get((int(ch), v))
                if not t:
                    sys.exit(f'missing {book} {ch}:{v}')
                lines.append({'v': v, 't': t})
            items.append({'id': f'{book}:{ref}', 'bookId': book, 'ref': ref, 'ch': int(ch),
                          'lines': lines, 'who': who, 'to': to})
        out.append({k: p[k] for k in ('id', 'name', 'icon', 'desc')} | {'items': items})
    with open(os.path.join(ROOT, 'data', 'memoryverses.js'), 'w', encoding='utf-8') as f:
        f.write('// GENERATED by scripts/build_memory.py. Only the verses in the memory packs.\n')
        f.write('// World English Bible (WEB), public domain.\n')
        f.write('export const MEMORY_PACKS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    print('wrote', sum(len(p['items']) for p in out), 'items')

main()
