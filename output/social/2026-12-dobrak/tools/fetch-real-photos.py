"""Mengunduh foto editorial asli (F1, MotoGP, sepak bola, basket, gaming, hampers/kafe)
dari Wikimedia Commons (lisensi terbuka) ke assets/photos/ beserta metadata atribusinya.
"""
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)

HEADERS = {'User-Agent': 'LokaKasirEditorialBot/1.0 (https://lokakasir.id; admin@lokakasir.id)'}

QUERIES = {
    'football-stadium': 'football stadium night match floodlights',
    'football-pitch': 'football match players action stadium pitch',
    'football-referee': 'football referee match card pitch',
    'f1-pitstop': 'Formula 1 pit stop crew race car',
    'f1-racecar': 'Formula One race car Monza Silverstone',
    'f1-pitwall': 'Formula 1 pit lane garage',
    'motogp-corner': 'MotoGP race Ducati Yamaha',
    'motogp-grid': 'MotoGP starting grid circuit',
    'basketball-dunk': 'basketball game slam dunk',
    'basketball-court': 'basketball arena game court',
    'ps5-controller': 'PlayStation 5 DualSense controller',
    'gaming-room': 'esports tournament stage',
    'hampers-pastry': 'gift box ribbon christmas present',
    'cafe-counter': 'coffee shop barista espresso counter',
}


def api_get(params):
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode(params)
    req = Request(url, headers=HEADERS)
    with urlopen(req, timeout=25) as r:
        return json.load(r)


def pick_best(query):
    data = api_get({
        'action': 'query',
        'format': 'json',
        'generator': 'search',
        'gsrsearch': f'{query} filetype:bitmap',
        'gsrnamespace': 6,
        'gsrlimit': 12,
        'prop': 'imageinfo',
        'iiprop': 'url|size|mime|extmetadata',
        'iiurlwidth': 1400,
    })
    pages = list((data.get('query') or {}).get('pages', {}).values())
    candidates = []
    for p in pages:
        infos = p.get('imageinfo') or []
        if not infos:
            continue
        info = infos[0]
        if info.get('mime') not in ('image/jpeg', 'image/png'):
            continue
        w, h = info.get('width', 0), info.get('height', 0)
        if w < 1000 or h < 700:
            continue
        title = p.get('title', '').lower()
        if any(bad in title for bad in ('logo', 'map', 'diagram', 'svg', 'icon', 'flag', 'stamp', 'poster', 'screenshot')):
            continue
        meta = info.get('extmetadata') or {}
        lic = (meta.get('LicenseShortName') or {}).get('value', '')
        artist = (meta.get('Artist') or {}).get('value', '')
        url = info.get('thumburl') or info.get('url')
        candidates.append((w * h, {
            'title': p.get('title'),
            'url': url,
            'width': w,
            'height': h,
            'license': lic,
            'artist': artist[:140],
        }))
    if not candidates:
        return None
    candidates.sort(key=lambda x: x[0], reverse=True)
    return candidates[0][1]


credits = {}
for slug, q in QUERIES.items():
    dest = OUT / f'{slug}.jpg'
    if dest.exists() and dest.stat().st_size > 20000:
        print(f'[skip] {slug}')
        continue
    best = pick_best(q)
    if not best:
        print(f'[miss] {slug} ({q})')
        continue
    try:
        with urlopen(Request(best['url'], headers=HEADERS), timeout=30) as r:
            blob = r.read()
        dest.write_bytes(blob)
        credits[slug] = best
        print(f"[ok]   {slug} <- {best['title']} ({best['license']}, {len(blob)//1024} KB)")
    except Exception as exc:
        print(f'[err]  {slug}: {exc}')

(OUT / 'credits.json').write_text(json.dumps(credits, ensure_ascii=False, indent=2) + '\n')
print(f'Done: {len(credits)} photos downloaded.')
