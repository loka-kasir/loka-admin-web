"""Mengunggah 7 Reels pembaruan 1.71 dan menjadwalkannya KHUSUS Instagram, 23–29 Des 2026 19.45 WIB.

  python3 jadwalkan.py --dry-run   hanya membaca server, tidak mengubah apa pun
  python3 jadwalkan.py             unggah + buat posting, lalu verifikasi (aman diulang)

`ganti` di posting.json = id posting terjadwal yang isinya ditimpa (jam tetap).

Posting Threads yang sudah ada di jam yang sama tidak disentuh; isinya dibandingkan sebelum dan sesudah."""
from datetime import datetime, timedelta
from hashlib import sha256
from pathlib import Path
import base64, json, re, subprocess, sys

ROOT = Path(__file__).resolve().parent
HOST, DIR = 'tencent-lighthouse', '/tmp/loka-video-171'
DRY = '--dry-run' in sys.argv
rencana = []
for p in json.loads((ROOT / 'posting.json').read_text()):
    f = ROOT / f"video/{p['tanggal']}-{p['kunci']}.mp4"
    b = f.read_bytes(); jam = p['tanggal'] + 'T19:45:00+07:00'
    assert 0 < len(p['caption']) <= 2200 and len(re.findall(r'#\w+', p['caption'])) <= 5, p['kunci']
    assert len(b) <= 100 * 1048576
    assert datetime.fromisoformat(jam) > datetime.now().astimezone() + timedelta(minutes=10), jam
    rencana.append({**p, 'jam': jam, 'berkas': f.name, 'sha': sha256(b).hexdigest()})
assert len(rencana) == 7

REMOTE = r'''
import json, sys
from datetime import datetime
from hashlib import sha256
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from uuid import uuid4
from zoneinfo import ZoneInfo
WIB = ZoneInfo('Asia/Jakarta'); token = None
def api(method, path, body=None, ct=None, timeout=60):
    h = {'Accept': 'application/json'}
    if isinstance(body, dict): body = json.dumps(body, ensure_ascii=False).encode(); ct = 'application/json'
    if ct: h['Content-Type'] = ct
    if token: h['Authorization'] = 'Bearer ' + token
    try:
        with urlopen(Request('http://127.0.0.1:8080' + path, data=body, method=method, headers=h), timeout=timeout) as r: d = json.load(r)
    except HTTPError as e:
        try: m = json.load(e).get('message', '')
        except ValueError: m = ''
        raise RuntimeError(f'{method} {path}: HTTP {e.code}. {m}') from None
    if not d.get('status') or 'data' not in d: raise RuntimeError(f'{method} {path}: respons tidak sesuai')
    return d['data']
c = {}
for l in Path('/home/ubuntu/loka-kasir-service/.env').read_text().splitlines():
    k, s, v = l.partition('=')
    if s and k.strip() in ('ADMIN_USERNAME', 'ADMIN_PASSWORD'): c[k.strip()] = v.strip().strip('"\'')
token = api('POST', '/admin/login', {'username': c['ADMIN_USERNAME'], 'password': c['ADMIN_PASSWORD']})['token']
ts = lambda r: datetime.fromisoformat(r.replace('Z', '+00:00')).astimezone(WIB) if r else None
def kal():
    return {p['id']: p for p in api('GET', '/admin/social/posts?' + urlencode({'from': '2026-12-23T00:00:00+07:00', 'to': '2026-12-30T00:00:00+07:00'})) or []}
ig = api('GET', '/admin/social/status')['instagram']
assert ig['connected'] and ig.get('username') == 'lokakasir.id', 'Instagram tidak terhubung'
awal = kal(); aktif = ('scheduled', 'publishing', 'published')
sidik = lambda p: json.dumps({k: p.get(k) for k in ('status', 'scheduled_at', 'caption', 'threads_text', 'threads_status', 'threads_enabled', 'instagram_enabled', 'threads_topic')} | {'media': [m['id'] for m in p['media']]}, sort_keys=True)
hasil = []; milik = set()
for r in RENCANA:
    slot = datetime.fromisoformat(r['jam'])
    dekat = [p for p in awal.values() if p['status'] in aktif and p['instagram_enabled'] and ts(p['scheduled_at']) and abs((ts(p['scheduled_at']) - slot).total_seconds()) < 7200]
    ada = next((p for p in dekat if p['caption'] == r['caption'] and ts(p['scheduled_at']) == slot), None)
    lama = next((p for p in dekat if p['id'] == r.get('ganti') and p is not ada and p['status'] == 'scheduled' and ts(p['scheduled_at']) == slot), None)
    if [p for p in dekat if p is not ada and p is not lama]: sys.exit(f"{r['jam']}: sudah ada posting Instagram lain")
    th = [p['id'][:8] for p in awal.values() if p['status'] in aktif and not p['instagram_enabled'] and ts(p['scheduled_at']) == slot]
    print(r['jam'], r['kunci'], 'SUDAH ADA' if ada else f"MENGGANTI isi {lama['id'][:8]}" if lama else 'akan dibuat', '| Threads tetap:', th, flush=True)
    if DRY: continue
    if ada: pid = ada['id']
    else:
        data = Path(DIR, r['berkas']).read_bytes(); assert sha256(data).hexdigest() == r['sha'], 'sha tidak cocok'
        b = uuid4().hex
        m = api('POST', '/admin/social/media', f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="{r["berkas"]}"\r\nContent-Type: video/mp4\r\n\r\n'.encode() + data + f'\r\n--{b}--\r\n'.encode(), 'multipart/form-data; boundary=' + b, 300)
        assert (m['kind'], m['width'], m['height']) == ('video', 1080, 1920), m
        isi = {'caption': r['caption'], 'instagram_enabled': True, 'threads_enabled': False, 'threads_topic': '', 'media_ids': [m['id']], 'schedule': True, 'scheduled_at': r['jam']}
        pid = api('PUT', '/admin/social/posts/' + lama['id'], isi)['id'] if lama else api('POST', '/admin/social/posts', isi)['id']
        assert [x['id'] for x in api('GET', '/admin/social/posts/' + pid)['media']] == [m['id']], 'media belum terganti'
    milik.add(pid); v = api('GET', '/admin/social/posts/' + pid)
    assert v['status'] == 'scheduled' and v['instagram_enabled'] and not v['threads_enabled'], v
    assert ts(v['scheduled_at']) == slot and v['caption'] == r['caption'] and [x['kind'] for x in v['media']] == ['video']
    with urlopen(Request(v['media'][0]['url'], method='HEAD'), timeout=30) as h: assert h.status == 200
    hasil.append({'id': pid, 'kunci': r['kunci'], 'jam': r['jam'], 'status': v['status'], 'instagram': v['instagram_enabled'], 'threads': v['threads_enabled'], 'durasi': v['media'][0].get('duration_seconds'), 'media_url': v['media'][0]['url']})
if not DRY:
    akhir = kal(); lain = [i for i in awal if i not in milik]
    ubah = [i for i in lain if i not in akhir or sidik(akhir[i]) != sidik(awal[i])]
    print('HASIL ' + json.dumps({'akun': '@lokakasir.id', 'diverifikasi': datetime.now(WIB).isoformat(), 'posting': hasil, 'posting_lain_diperiksa': len(lain), 'posting_lain_berubah': ubah}, ensure_ascii=False))
'''
ssh = ['ssh', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', HOST]
if not DRY:
    subprocess.run(ssh + [f'umask 077; mkdir -p {DIR}'], check=True)
    subprocess.run(['scp', '-q', '-o', 'BatchMode=yes', *[str(ROOT / 'video' / r['berkas']) for r in rencana], f'{HOST}:{DIR}/'], check=True)
kode = f'import base64, json\nDRY = {DRY}\nDIR = {DIR!r}\nRENCANA = json.loads(base64.b64decode({base64.b64encode(json.dumps(rencana).encode()).decode()!r}))\n' + REMOTE
o = subprocess.run(ssh + ['python3 -'], input=kode.encode(), stdout=subprocess.PIPE).stdout.decode()
for l in o.splitlines():
    if l.startswith('HASIL '):
        d = json.loads(l[6:]); (ROOT / 'verifikasi-jadwal.json').write_text(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
        print(len(d['posting']), 'posting terverifikasi; posting lain diperiksa', d['posting_lain_diperiksa'], '; berubah:', d['posting_lain_berubah'])
        subprocess.run(ssh + [f"rm -f {' '.join(DIR + '/' + r['berkas'] for r in rencana)}; rmdir {DIR}"], check=False)
    else: print(l)
sys.exit(0 if DRY or 'HASIL ' in o else 1)
