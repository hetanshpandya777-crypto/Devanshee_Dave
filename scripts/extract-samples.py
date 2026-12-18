"""Copies the full text of each portfolio sample from her own sample docs (source/samples/*.txt) into
src/data/work/<slug>.json as `body` (a list of blocks: "## subhead", "- list item" or a paragraph)."""
import json, re, sys
SAMPLES = {
  'gift-nifty':          ('newsletter.txt', 'GIFT NIFTY: The 24-Hour Window', 'How Do IPL Companies Make Money'),
  'stock-market-ballad': ('newsletter.txt', 'The Stock Market Ballad of Passion', 'Newsletter 1'),
  'bonds-vs-fds':        ('debt-market.txt', 'Bonds vs. FDs', 'What do you need to know about tax implications'),
  'january-effect':      ('stock-fintech.txt', 'Topic 1: Decoding January effect', 'Topic 2:'),
  'crypto-airdrops':     ('crypto.txt', 'Article 3:', 'Article 4:'),
  'crypto-in-india':     ('crypto.txt', 'Article 5:', 'Article 6:'),
  'fire-volatility':     ('personal-finance.txt', 'Topic 1:', 'Topic 2:'),
  'april-tax-planning':  ('finance-script-1.txt', 'Script 2:', 'Script 3:'),
  'airline-economics':   ('youtube-scripts.txt', None, None),
  'musk-payday':         ('reel-scripts.txt', 'Elon Musk', 'Why Wall Street'),
  'trump-tariffs-thread':('thread.txt', '0/13', 'Algorithmic trading is transforming'),
  'strait-of-hormuz':    ('carousel.txt', 'Detailed Impact of Strait of Hormuz', 'Global Stock Market Crashes'),
  'qatar-pe-vc':         ('uae.txt', 'Unlocking Qatar', 'Cross-Border Financial Due Diligence'),
}
def blocks(text):
    out = []
    for raw in re.split(r'\n\s*\n|\r\n\s*\r\n', text):
        for line in raw.replace('\r', '').split('\n'):
            t = re.sub(r'[  ]+', ' ', line.replace('\t', ' · ')).strip(' ·').strip()
            if not t or set(t) <= set('_-–— '): continue
            if re.match(r'^[*•●▪○\-]\s+', t): out.append('- ' + re.sub(r'^[*•●▪○\-]\s+', '', t)); continue
            if len(t) < 90 and not re.search(r'[.!?:,;"”)\]]$', t) and '[' not in t and not re.match(r'^\d+/\d+', t) and len(t.split()) <= 12: out.append('## ' + t); continue
            out.append(t)
    return out
for slug, (f, start, end) in SAMPLES.items():
    src = open(f'source/samples/{f}', encoding='utf-8-sig').read()
    a = 0 if start is None else src.find(start)
    if a < 0: print('START NOT FOUND', slug); continue
    a = src.rfind('\n', 0, a) + 1
    b = len(src) if end is None else src.find(end, a + 10)
    if b < 0: b = len(src)
    else: b = src.rfind('\n', 0, b)
    body = blocks(src[a:b])
    # The piece's own title is already the page headline.
    while body and (body[0].startswith('## ') or (start and start.lower()[:12] in body[0].lower()[:80]) or body[0].lower().startswith(('topic ', 'script ', 'video script', '1. gift', 'market insight carousel'))): body = body[1:]
    p = f'src/data/work/{slug}.json'; d = json.load(open(p, encoding='utf-8'))
    d['body'] = body; json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2); open(p, 'a').write('\n')
    words = sum(len(x.split()) for x in body)
    print(f'{slug:22} {words:5} words  first: {body[0][:60]!r}  last: {body[-1][:50]!r}')
