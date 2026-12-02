"""Mengunduh 22 foto editorial asli tambahan dari Wikimedia Commons untuk Batch Minggu 2–4
(9 Desember 2026 – 1 Januari 2027) beserta metadata atribusinya.
"""
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)
HEADERS = {'User-Agent': 'LokaKasirEditorialBot/1.0 (https://lokakasir.id)'}

QUERIES = {
    'f1-monaco': 'Formula One Monaco Grand Prix car',
    'f1-night': 'Singapore Grand Prix Formula 1 night',
    'f1-flag': 'checkered flag motorsport finish line',
    'motogp-rain': 'MotoGP wet race rain circuit',
    'motogp-lean': 'MotoGP Assen Silverstone racing',
    'football-goal': 'football goalkeeper save penalty goal',
    'football-celebration': 'soccer team celebration stadium',
    'football-kickoff': 'football ball center circle pitch',
    'badminton-smash': 'badminton player match court',
    'boxing-ring': 'boxing match ring fight',
    'marathon-run': 'marathon runners race street',
    'basketball-shot': 'basketball player jump shot game',
    'coffee-cup': 'iced coffee cup cafe table',
    'bakery-shelf': 'bakery pastries counter shop',
    'store-shelf': 'grocery store shelves products aisle',
    'mother-warm': 'mother daughter baking kitchen smiling',
    'christmas-warm': 'christmas lights warm tree bokeh',
    'newyear-fireworks': 'New Year fireworks night city',
    'restaurant-kitchen': 'chef cooking restaurant kitchen flames',
    'console-tv': 'video game console living room controller',
    'notebook-calc': 'accounting desk ledger notebook coffee',
    'delivery-box': 'cardboard shipping boxes warehouse stack',
}

credits_path = OUT / 'credits.json'
credits = json.loads(credits_path.read_text()) if credits_path.exists() else {}

def fetch(slug, query):
    dest = OUT / f'{slug}.jpg'
    if dest.exists() and dest.stat().st_size > 20000:
        print(f'[skip] {slug}')
        return
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search',
        'gsrsearch': f'{query} filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 12,
        'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1400,
    })
    try:
        data = json.load(urlopen(Request(url, headers=HEADERS), timeout=25))
    except Exception as exc:
        print(f'[err]  {slug} query: {exc}')
        return
    pages = list((data.get('query') or {}).get('pages', {}).values())
    cands = []
    for p in pages:
        info = (p.get('imageinfo') or [{}])[0]
        if info.get('mime') not in ('image/jpeg', 'image/png'):
            continue
        w, h = info.get('width', 0), info.get('height', 0)
        if w < 900 or h < 600:
            continue
        t = p.get('title', '').lower()
        if any(b in t for b in ('logo', 'map', 'svg', 'icon', 'poster', 'soldier', 'military', 'war', 'diagram', 'chart')):
            continue
        meta = info.get('extmetadata') or {}
        lic = (meta.get('LicenseShortName') or {}).get('value', '')
        cands.append((w * h, p.get('title'), info.get('thumburl') or info.get('url'), lic))
    if not cands:
        print(f'[miss] {slug}')
        return
    cands.sort(reverse=True)
    _, title, img_url, lic = cands[0]
    try:
        blob = urlopen(Request(img_url, headers=HEADERS), timeout=30).read()
        dest.write_bytes(blob)
        credits[slug] = {'title': title, 'url': img_url, 'license': lic}
        print(f'[ok]   {slug} <- {title} ({lic}, {len(blob)//1024} KB)')
    except Exception as exc:
        print(f'[err]  {slug} dl: {exc}')

for k, q in QUERIES.items():
    fetch(k, q)

credits_path.write_text(json.dumps(credits, ensure_ascii=False, indent=2) + '\n')
print(f'Total credits: {len(credits)}')
