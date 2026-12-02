from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'photos'
HEADERS = {'User-Agent': 'LokaKasirEditorialBot/1.0 (https://lokakasir.id)'}

EXTRA = {
    'f1-racecar': 'F1 Ferrari Silverstone',
    'f1-pitwall': 'Formula One pit lane',
    'motogp-grid': 'MotoGP Valencia',
    'hampers-pastry': 'macarons gift box bakery',
    'football-var': 'football referee yellow card',
}

def fetch(slug, query):
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search',
        'gsrsearch': f'{query} filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 12,
        'prop': 'imageinfo', 'iiprop': 'url|size|mime', 'iiurlwidth': 1400,
    })
    data = json.load(urlopen(Request(url, headers=HEADERS), timeout=25))
    pages = list((data.get('query') or {}).get('pages', {}).values())
    cands = []
    for p in pages:
        info = (p.get('imageinfo') or [{}])[0]
        if info.get('mime') not in ('image/jpeg', 'image/png'): continue
        w, h = info.get('width', 0), info.get('height', 0)
        if w < 900 or h < 600: continue
        t = p.get('title', '').lower()
        if any(b in t for b in ('logo', 'map', 'svg', 'icon', 'flag', 'poster', 'soldier', 'military')): continue
        cands.append((w * h, p.get('title'), info.get('thumburl') or info.get('url')))
    if not cands:
        print(f'[miss] {slug}')
        return
    cands.sort(reverse=True)
    _, title, img_url = cands[0]
    blob = urlopen(Request(img_url, headers=HEADERS), timeout=30).read()
    (OUT / f'{slug}.jpg').write_bytes(blob)
    print(f'[ok]   {slug} <- {title} ({len(blob)//1024} KB)')

for k, q in EXTRA.items():
    fetch(k, q)
