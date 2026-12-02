"""Menggeser 19 posting 19.45 WIB (mulai 2 Des 2026 19.45 ke hari berikutnya tanpa mengganggu
hari besar / tanggal terkunci), lalu mengunggah & menjadwalkan carousel rilis Loka Kasir v1.60-v1.64
ke slot 2 Des 2026 19.45 WIB di @lokakasir.id (Instagram + Threads).

Pemakaian:
  python3 deploy.py --dry-run
  python3 deploy.py
"""
from hashlib import sha256
from pathlib import Path
import io
import json
import shlex
import subprocess
import sys
import tarfile

ROOT = Path(__file__).resolve().parent
HOST = 'tencent-lighthouse'
REMOTE_DIR = '/tmp/loka-social-rilis-160-164-20261202'
RECEIPT_FILE = ROOT / 'verifikasi-jadwal.json'
dry_run = '--dry-run' in sys.argv

# Urutan mundur (akhir ke awal) agar tidak pernah ada tabrakan slot selama pemindahan.
# Seluruh posting hari besar / tanggal terkunci (7 Des Hari ke-7, 9/11/12/13 Des 12.12,
# 15 Des lanjutan siang, 16-17 Des pasca 12.12/Natal, 22 Des Hari Ibu, 23-25 Des Natal,
# 29 Des Geng Loka Eps. 7, 31 Des & 1 Jan Tahun Baru) tetap di tanggal aslinya.
MOVES = [
    ('14e0f559-f8fb-445b-bd45-9dd3c1add59c', '2027-01-02T19:45:00+07:00', '2027-01-17T19:45:00+07:00', 'Jan2-1945'),
    ('d4e2b204-b86f-4ee1-9187-1f79b0574837', '2026-12-30T19:45:00+07:00', '2027-01-02T19:45:00+07:00', 'W4-16'),
    ('cfed12d2-2af1-45fd-9225-a80c4b09d3ab', '2026-12-28T19:45:00+07:00', '2026-12-30T19:45:00+07:00', 'W4-12'),
    ('6100b2b3-23bc-4ed7-933d-d1777d8ed98e', '2026-12-27T19:45:00+07:00', '2026-12-28T19:45:00+07:00', 'W4-10'),
    ('5a8ee9ea-16ac-401f-9769-ca2dfbf7bdcf', '2026-12-26T19:45:00+07:00', '2026-12-27T19:45:00+07:00', 'W4-08'),
    ('629c3b00-9774-482f-8947-dc951dac1c89', '2026-12-25T19:45:00+07:00', '2026-12-26T19:45:00+07:00', 'W4-06'),
    ('3e5521db-02d0-48e0-b3e4-4e05dedc6fca', '2026-12-22T19:45:00+07:00', '2026-12-25T19:45:00+07:00', 'W3-14'),
    ('0cbeb356-6550-4bd8-95e8-2140d148c269', '2026-12-21T19:45:00+07:00', '2026-12-22T19:45:00+07:00', 'W3-12'),
    ('a6d8b1aa-6bf4-4c64-a5a5-058fe80dd775', '2026-12-20T19:45:00+07:00', '2026-12-21T19:45:00+07:00', 'W3-10'),
    ('86ce7104-96f0-40b0-a7a1-d3fc196d66c4', '2026-12-19T19:45:00+07:00', '2026-12-20T19:45:00+07:00', 'W3-08'),
    ('156d2c70-9856-437b-8b32-1f2669997631', '2026-12-18T19:45:00+07:00', '2026-12-19T19:45:00+07:00', 'W3-06'),
    ('20f72a65-00fa-469e-8abb-b1587b389d80', '2026-12-14T19:45:00+07:00', '2026-12-18T19:45:00+07:00', 'W2-12'),
    ('fe0a0b12-7d59-4179-acce-1035520570af', '2026-12-10T19:45:00+07:00', '2026-12-14T19:45:00+07:00', 'W2-04'),
    ('7ad08f48-0f85-4164-951e-74f2f5743088', '2026-12-08T19:45:00+07:00', '2026-12-10T19:45:00+07:00', 'W1-14'),
    ('ee6118d2-befb-4a60-a101-b6dc1e0fa5d1', '2026-12-06T19:45:00+07:00', '2026-12-08T19:45:00+07:00', 'W1-10'),
    ('3cdfc2a8-db02-4c4e-b5bf-7b70588ba4f2', '2026-12-05T19:45:00+07:00', '2026-12-06T19:45:00+07:00', 'W1-08'),
    ('a1e58882-855e-4a03-a172-0241b505b467', '2026-12-04T19:45:00+07:00', '2026-12-05T19:45:00+07:00', 'W1-06'),
    ('b404bdb0-0d0e-4cf1-8cec-dd86c2b1b5d3', '2026-12-03T19:45:00+07:00', '2026-12-04T19:45:00+07:00', 'W1-04'),
    ('0b2c46a6-6e22-408a-ad70-c9de7bbb99a4', '2026-12-02T19:45:00+07:00', '2026-12-03T19:45:00+07:00', 'W1-02'),
]

plan_raw = json.loads((ROOT / 'plan.json').read_text(encoding='utf-8'))
archive = io.BytesIO()
media_meta = []
with tarfile.open(fileobj=archive, mode='w') as bundle:
    for rel in plan_raw['files']:
        data = (ROOT / rel).read_bytes()
        assert data[:2] == b'\xff\xd8', f'Bukan JPEG valid: {rel}'
        media_meta.append({'path': rel, 'sha256': sha256(data).hexdigest(), 'bytes': len(data)})
        if not dry_run:
            info = tarfile.TarInfo(rel)
            info.size = len(data)
            bundle.addfile(info, io.BytesIO(data))

payload = {
    'moves': [{'id': i, 'from': f, 'to': t, 'code': c} for i, f, t, c in MOVES],
    'new_post': {
        'code': plan_raw['code'],
        'title': plan_raw['title'],
        'scheduled_at': plan_raw['scheduled_at'],
        'caption': plan_raw['caption'],
        'threads_text': plan_raw['threads_text'],
        'threads_enabled': True,
        'media': media_meta,
    },
}

remote = r'''
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from hashlib import sha256
from pathlib import Path
from time import sleep
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from uuid import uuid4
from zoneinfo import ZoneInfo
import json, os, sys, tarfile

os.umask(0o077)
WIB = ZoneInfo('Asia/Jakarta')
BASE = 'http://127.0.0.1:8080'
root = Path(REMOTE_DIR)
root.mkdir(parents=True, exist_ok=True)
token = None

def api(method, path, body=None, content_type=None, timeout=90):
    headers = {'Accept': 'application/json'}
    if isinstance(body, dict):
        body = json.dumps(body, ensure_ascii=False).encode('utf-8')
        content_type = 'application/json'
    if content_type:
        headers['Content-Type'] = content_type
    if token:
        headers['Authorization'] = 'Bearer ' + token
    for attempt in range(6):
        try:
            with urlopen(Request(BASE + path, data=body, method=method, headers=headers), timeout=timeout) as r:
                res = json.load(r)
            break
        except HTTPError as err:
            if err.code == 429 and attempt < 5:
                sleep(15)
                continue
            try:
                msg = json.load(err).get('message', '')
            except ValueError:
                msg = ''
            raise RuntimeError(f'{method} {path}: HTTP {err.code}. {msg}') from None
    if not res.get('status') or 'data' not in res:
        raise RuntimeError(f'{method} {path}: respons tidak sesuai')
    return res['data']

def login():
    global token
    cfg = {}
    for line in Path('/home/ubuntu/loka-kasir-service/.env').read_text().splitlines():
        k, sep, v = line.partition('=')
        if sep and k.strip() in ('ADMIN_USERNAME', 'ADMIN_PASSWORD'):
            v = v.strip()
            if len(v) >= 2 and v[0] in ('"', "'") and v[0] == v[-1]:
                v = v[1:-1]
            cfg[k.strip()] = v
    token = api('POST', '/admin/login', {'username': cfg['ADMIN_USERNAME'], 'password': cfg['ADMIN_PASSWORD']})['token']

def ts(raw):
    return datetime.fromisoformat(raw.replace('Z', '+00:00')).astimezone(WIB) if raw else None

def ordered(post):
    return sorted(post['media'], key=lambda m: m['position'])

def calendar():
    q = urlencode({'from': '2026-12-02T00:00:00+07:00', 'to': '2027-02-01T00:00:00+07:00'})
    return {p['id']: p for p in (api('GET', '/admin/social/posts?' + q) or [])}

def available(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, method='HEAD'), timeout=30) as r:
                return r.status == 200
        except OSError:
            if attempt == 2:
                return False
            sleep(2)

files = {}
if not DRY_RUN:
    with tarfile.open(fileobj=sys.stdin.buffer, mode='r|') as bundle:
        files = {m.name: bundle.extractfile(m).read() for m in bundle if m.isfile()}
    assert all(sha256(files[m['path']]).hexdigest() == m['sha256'] for m in PAYLOAD['new_post']['media'])

login()
accounts = api('GET', '/admin/social/status')
for platform in ('instagram', 'threads'):
    acc = accounts[platform]
    assert acc['connected'] and acc.get('username') == 'lokakasir.id', f'{platform} tidak terhubung'

start = calendar()
if not (root / 'before-live.json').exists():
    (root / 'before-live.json').write_text(json.dumps(list(start.values()), ensure_ascii=False, indent=2))

now = datetime.now(WIB)
target_slot = ts(PAYLOAD['new_post']['scheduled_at'])
assert target_slot > now + timedelta(minutes=15), f'Slot target terlalu dekat: {target_slot}'

# Cek status tiap langkah geser
moves_todo, moves_done = [], []
for mv in PAYLOAD['moves']:
    post = start.get(mv['id'])
    assert post is not None, f"Posting {mv['code']} ({mv['id']}) tidak ditemukan"
    assert post['status'] == 'scheduled' and 'edit' in post['allowed_actions'], f"Status tidak bisa diedit: {mv['code']} ({post['status']})"
    cur_dt = ts(post['scheduled_at'])
    if cur_dt == ts(mv['to']):
        moves_done.append(mv['code'])
    elif cur_dt == ts(mv['from']):
        moves_todo.append(mv)
    else:
        raise RuntimeError(f"Jadwal {mv['code']} tidak sesuai: live={cur_dt.isoformat()}, expected={mv['from']}")

# Cek apakah slot akhir 2027-01-17 19:45 memang kosong bila moves_todo ada
if moves_todo:
    end_slot = ts(PAYLOAD['moves'][0]['to'])
    for p in start.values():
        if p['status'] == 'scheduled' and ts(p['scheduled_at']) == end_slot:
            raise RuntimeError(f"Slot akhir {end_slot.isoformat()} sudah terisi oleh {p['id']}")

existing_new = None
for p in start.values():
    if p['status'] in ('scheduled', 'publishing', 'published') and p['caption'] == PAYLOAD['new_post']['caption']:
        existing_new = p
        break

print(json.dumps({
    'now_wib': now.isoformat(),
    'accounts': {k: accounts[k].get('username') for k in ('instagram', 'threads')},
    'total_in_calendar': len(start),
    'moves_todo': len(moves_todo),
    'moves_already_done': len(moves_done),
    'new_post_already_exists': bool(existing_new),
    'target_slot': PAYLOAD['new_post']['scheduled_at'],
    'slides': len(PAYLOAD['new_post']['media']),
}, ensure_ascii=False), flush=True)

if DRY_RUN:
    sys.exit(0)

# 1. Geser 19 posting dari belakang ke depan
moved_receipt = []
for idx, mv in enumerate(moves_todo, 1):
    cur = api('GET', '/admin/social/posts/' + mv['id'])
    assert cur['status'] == 'scheduled' and 'edit' in cur['allowed_actions'], mv['code']
    mids = [m['id'] for m in ordered(cur)]
    saved = api('PUT', '/admin/social/posts/' + mv['id'], {
        'caption': cur['caption'],
        'threads_text': cur['threads_text'],
        'threads_enabled': cur['threads_enabled'],
        'media_ids': mids,
        'schedule': True,
        'scheduled_at': mv['to'],
    })
    assert ts(saved['scheduled_at']) == ts(mv['to']) and saved['status'] == 'scheduled', mv['code']
    assert [m['id'] for m in ordered(saved)] == mids, mv['code']
    moved_receipt.append({
        'code': mv['code'],
        'id': mv['id'],
        'from': mv['from'],
        'to': mv['to'],
        'first_line': (cur['caption'] or '').splitlines()[0][:70],
    })
    print(f"SHIFT {idx}/{len(moves_todo)} {mv['code']}: {mv['from'][:16]} -> {mv['to'][:16]}", flush=True)

# 2. Unggah 6 slide & buat posting baru di 2026-12-02 19:45 WIB
if existing_new:
    new_id = existing_new['id']
else:
    def upload(media):
        data = files[media['path']]
        boundary = uuid4().hex
        head = (
            f'--{boundary}\r\n'
            f'Content-Disposition: form-data; name="file"; filename="{Path(media["path"]).name}"\r\n'
            'Content-Type: image/jpeg\r\n\r\n'
        ).encode('ascii')
        got = api(
            'POST',
            '/admin/social/media',
            head + data + f'\r\n--{boundary}--\r\n'.encode('ascii'),
            f'multipart/form-data; boundary={boundary}',
        )
        assert (got['kind'], got['width'], got['height']) == ('image', 1080, 1350), media['path']
        return got['id']

    media_ids = []
    for i, m in enumerate(PAYLOAD['new_post']['media'], 1):
        mid = upload(m)
        media_ids.append(mid)
        print(f"UPLOAD {i}/{len(PAYLOAD['new_post']['media'])} {m['path']} -> {mid}", flush=True)

    created = api('POST', '/admin/social/posts', {
        'caption': PAYLOAD['new_post']['caption'],
        'threads_text': PAYLOAD['new_post']['threads_text'],
        'threads_enabled': True,
        'media_ids': media_ids,
        'schedule': True,
        'scheduled_at': PAYLOAD['new_post']['scheduled_at'],
    })
    new_id = created['id']
    print(f"CREATED {new_id} at {PAYLOAD['new_post']['scheduled_at']}", flush=True)

# 3. Verifikasi kalender final end-to-end
final = calendar()
new_post = final[new_id]
new_media = ordered(new_post)
assert new_post['status'] == 'scheduled' and new_post['threads_enabled'] and new_post['threads_status'] == 'waiting'
assert ts(new_post['scheduled_at']) == target_slot
assert new_post['caption'] == PAYLOAD['new_post']['caption']
assert new_post['threads_text'] == PAYLOAD['new_post']['threads_text']
assert len(new_media) == 6 and all(m['kind'] == 'image' and (m['width'], m['height']) == (1080, 1350) for m in new_media)

urls = [m['url'] for m in new_media]
with ThreadPoolExecutor(max_workers=6) as pool:
    assert all(pool.map(available, urls)), 'Ada URL media baru yang gagal diakses'

# Pastikan tidak ada slot bentrok & semua jam terjadwal 13:45 / 19:45
slot_map = {}
for p in final.values():
    if p['status'] == 'scheduled':
        dt = ts(p['scheduled_at'])
        assert (dt.hour, dt.minute) in ((13, 45), (19, 45)), f"Jam non-standar: {p['id']} {dt.isoformat()}"
        key = dt.isoformat()
        assert key not in slot_map, f"Slot ganda: {key} ({slot_map[key]} & {p['id']})"
        slot_map[key] = p['id']

# Cek jumlah total posting (+1 bila baru dibuat)
expected_total = len(start) + (0 if existing_new else 1)
assert len(final) == expected_total, f'Total posting tidak cocok: {len(final)} vs {expected_total}'

print('RECEIPT ' + json.dumps({
    'account': '@lokakasir.id',
    'verified_at': datetime.now(WIB).isoformat(),
    'new_post': {
        'id': new_post['id'],
        'scheduled_at': ts(new_post['scheduled_at']).isoformat(),
        'instagram_status': new_post['status'],
        'threads_status': new_post['threads_status'],
        'slides': len(new_media),
        'media_ids': [m['id'] for m in new_media],
        'media_urls': urls,
    },
    'shifted_count': len(moved_receipt),
    'shifted_posts': list(reversed(moved_receipt)),
    'total_in_calendar': len(final),
    'scheduled_count': len(slot_map),
    'duplicate_slots': 0,
}, ensure_ascii=False), flush=True)
'''

header = (
    f'REMOTE_DIR = {REMOTE_DIR!r}\n'
    f'DRY_RUN = {dry_run!r}\n'
    f'import json as _j\n'
    f'PAYLOAD = _j.loads({json.dumps(payload, ensure_ascii=False)!r})\n'
)
ssh = ['ssh', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', '-o', 'ServerAliveInterval=30', HOST]
subprocess.run(
    ssh + [f'umask 077; mkdir -p {shlex.quote(REMOTE_DIR)}; cat > {shlex.quote(REMOTE_DIR)}/deploy.py'],
    input=(header + remote).encode('utf-8'),
    check=True,
)
proc = subprocess.Popen(
    ssh + [f'python3 {shlex.quote(REMOTE_DIR)}/deploy.py'],
    stdin=subprocess.PIPE,
    stdout=subprocess.PIPE,
)
proc.stdin.write(archive.getvalue() if not dry_run else b'')
proc.stdin.close()
for raw in proc.stdout:
    line = raw.decode('utf-8').rstrip('\n')
    if line.startswith('RECEIPT '):
        receipt = json.loads(line[8:])
        RECEIPT_FILE.write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(
            f"TERVERIFIKASI: posting baru {receipt['new_post']['id']} tayang {receipt['new_post']['scheduled_at']} "
            f"({receipt['new_post']['slides']} slide, IG={receipt['new_post']['instagram_status']}, "
            f"Threads={receipt['new_post']['threads_status']}); {receipt['shifted_count']} posting digeser, "
            f"total kalender {receipt['total_in_calendar']}, 0 slot bentrok.",
            flush=True,
        )
    else:
        print(line, flush=True)
sys.exit(proc.wait())
