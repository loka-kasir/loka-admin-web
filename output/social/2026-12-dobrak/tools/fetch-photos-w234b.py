from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'photos'
HEADERS = {'User-Agent': 'LokaKasirEditorialBot/1.0 (https://lokakasir.id)'}
EXTRA = {
    'motogp-rain': 'MotoGP Misano',
    'football-goal': 'Soccer goalkeeper save',
    'badminton-smash': 'Badminton match court',
    'boxing-modern': 'Boxing match ring',
    'christmas-warm': 'Christmas tree lights ornaments',
    'iced-coffee': 'Iced latte coffee cup',
    'kitchen-chef': 'Chef cooking kitchen',
}
credits_path = OUT / 'credits.json'
credits = json.loads(credits_path.read_text()) if credits_path.exists() else {}

for slug, q in EXTRA.items():
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search',
        'gsrsearch': f'{q} filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 12,
        'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1400,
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
        if any(b in t for b in ('logo', 'map', 'svg', 'icon', '1810', 'painting', 'engraving', 'drawing', 'soldier')): continue
        meta = info.get('extmetadata') or {}
        lic = (meta.get('LicenseShortName') or {}).get('value', '')
        cands.append((w * h, p.get('title'), info.get('thumburl') or info.get('url'), lic))
    if not cands:
        print(f'[miss] {slug}')
        continue
    cands.sort(reverse=True)
    _, title, img_url, lic = cands[0]
    blob = urlopen(Request(img_url, headers=HEADERS), timeout=30).read()
    (OUT / f'{slug}.jpg').write_bytes(blob)
    credits[slug] = {'title': title, 'url': img_url, 'license': lic}
    print(f'[ok]   {slug} <- {title} ({lic}, {len(blob)//1024} KB)')

credits_path.write_text(json.dumps(credits, ensure_ascii=False, indent=2) + '\n')
