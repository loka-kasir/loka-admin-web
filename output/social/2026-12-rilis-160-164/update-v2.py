"""Memperbarui media (6 slide Editorial v2), caption IG, dan teks Threads pada posting rilis v1.60-v1.64
(ID: 934ed12a-c287-45f0-8948-0a4a290dfa6a, jadwal tetap 2 Des 2026 19.45 WIB) tanpa mengubah jadwal lain.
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
REMOTE_DIR = '/tmp/loka-social-rilis-160-164-v2-20261202'
RECEIPT_FILE = ROOT / 'verifikasi-jadwal.json'
POST_ID = '934ed12a-c287-45f0-8948-0a4a290dfa6a'

prev_receipt = json.loads(RECEIPT_FILE.read_text(encoding='utf-8'))
plan_raw = json.loads((ROOT / 'plan.json').read_text(encoding='utf-8'))

archive = io.BytesIO()
media_meta = []
with tarfile.open(fileobj=archive, mode='w') as bundle:
    for rel in plan_raw['files']:
        data = (ROOT / rel).read_bytes()
        assert data[:2] == b'\xff\xd8', f'Bukan JPEG valid: {rel}'
        media_meta.append({'path': rel, 'sha256': sha256(data).hexdigest(), 'bytes': len(data)})
        info = tarfile.TarInfo(rel)
        info.size = len(data)
        bundle.addfile(info, io.BytesIO(data))

payload = {
    'post_id': POST_ID,
    'scheduled_at': plan_raw['scheduled_at'],
    'caption': plan_raw['caption'],
    'threads_text': plan_raw['threads_text'],
    'media': media_meta,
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

def available(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, method='HEAD'), timeout=30) as r:
                return r.status == 200
        except OSError:
            if attempt == 2:
                return False
            sleep(2)

with tarfile.open(fileobj=sys.stdin.buffer, mode='r|') as bundle:
    files = {m.name: bundle.extractfile(m).read() for m in bundle if m.isfile()}
assert all(sha256(files[m['path']]).hexdigest() == m['sha256'] for m in PAYLOAD['media'])

login()
cur = api('GET', '/admin/social/posts/' + PAYLOAD['post_id'])
assert cur['status'] == 'scheduled' and 'edit' in cur['allowed_actions'], f"Status tidak bisa diedit: {cur['status']}"
assert ts(cur['scheduled_at']) == ts(PAYLOAD['scheduled_at']), cur['scheduled_at']
assert ts(cur['scheduled_at']) > datetime.now(WIB) + timedelta(minutes=15), 'Terlalu dekat jam tayang'

media_ids = []
for i, m in enumerate(PAYLOAD['media'], 1):
    data = files[m['path']]
    boundary = uuid4().hex
    head = (
        f'--{boundary}\r\n'
        f'Content-Disposition: form-data; name="file"; filename="v2-{Path(m["path"]).name}"\r\n'
        'Content-Type: image/jpeg\r\n\r\n'
    ).encode('ascii')
    got = api(
        'POST',
        '/admin/social/media',
        head + data + f'\r\n--{boundary}--\r\n'.encode('ascii'),
        f'multipart/form-data; boundary={boundary}',
    )
    assert (got['kind'], got['width'], got['height']) == ('image', 1080, 1350), m['path']
    media_ids.append(got['id'])
    print(f"UPLOAD v2 {i}/{len(PAYLOAD['media'])} {m['path']} -> {got['id']}", flush=True)

saved = api('PUT', '/admin/social/posts/' + PAYLOAD['post_id'], {
    'caption': PAYLOAD['caption'],
    'threads_text': PAYLOAD['threads_text'],
    'threads_enabled': True,
    'media_ids': media_ids,
    'schedule': True,
    'scheduled_at': cur['scheduled_at'],
})
med = ordered(saved)
assert saved['status'] == 'scheduled' and saved['threads_enabled'] and saved['threads_status'] == 'waiting'
assert [m['id'] for m in med] == media_ids
assert saved['caption'] == PAYLOAD['caption'] and saved['threads_text'] == PAYLOAD['threads_text']

urls = [m['url'] for m in med]
with ThreadPoolExecutor(max_workers=6) as pool:
    assert all(pool.map(available, urls)), 'Ada URL media v2 gagal diakses'

q = urlencode({'from': '2026-12-02T00:00:00+07:00', 'to': '2027-02-01T00:00:00+07:00'})
cal = api('GET', '/admin/social/posts?' + q) or []
slots = set()
for p in cal:
    if p['status'] == 'scheduled':
        k = ts(p['scheduled_at']).isoformat()
        assert k not in slots, f'Slot ganda: {k}'
        slots.add(k)

print('RECEIPT ' + json.dumps({
    'verified_at': datetime.now(WIB).isoformat(),
    'edition': 'v2-editorial-print',
    'new_post': {
        'id': saved['id'],
        'scheduled_at': ts(saved['scheduled_at']).isoformat(),
        'instagram_status': saved['status'],
        'threads_status': saved['threads_status'],
        'slides': len(med),
        'media_ids': media_ids,
        'media_urls': urls,
    },
    'total_in_calendar': len(cal),
    'scheduled_count': len(slots),
    'duplicate_slots': 0,
}, ensure_ascii=False), flush=True)
'''

header = f'import json as _j\nPAYLOAD = _j.loads({json.dumps(payload, ensure_ascii=False)!r})\n'
ssh = ['ssh', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', '-o', 'ServerAliveInterval=30', HOST]
subprocess.run(
    ssh + [f'umask 077; mkdir -p {shlex.quote(REMOTE_DIR)}; cat > {shlex.quote(REMOTE_DIR)}/update_v2.py'],
    input=(header + remote).encode('utf-8'),
    check=True,
)
proc = subprocess.Popen(
    ssh + [f'python3 {shlex.quote(REMOTE_DIR)}/update_v2.py'],
    stdin=subprocess.PIPE,
    stdout=subprocess.PIPE,
)
proc.stdin.write(archive.getvalue())
proc.stdin.close()
for raw in proc.stdout:
    line = raw.decode('utf-8').rstrip('\n')
    if line.startswith('RECEIPT '):
        upd = json.loads(line[8:])
        prev_receipt['verified_at'] = upd['verified_at']
        prev_receipt['edition'] = upd['edition']
        prev_receipt['new_post'] = upd['new_post']
        prev_receipt['total_in_calendar'] = upd['total_in_calendar']
        prev_receipt['scheduled_count'] = upd['scheduled_count']
        prev_receipt['duplicate_slots'] = upd['duplicate_slots']
        RECEIPT_FILE.write_text(json.dumps(prev_receipt, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(
            f"TERVERIFIKASI v2: posting {upd['new_post']['id']} diperbarui ({upd['new_post']['slides']} slide baru, "
            f"tayang {upd['new_post']['scheduled_at']}, IG={upd['new_post']['instagram_status']}, "
            f"Threads={upd['new_post']['threads_status']}, total kalender {upd['total_in_calendar']}, 0 bentrok).",
            flush=True,
        )
    else:
        print(line, flush=True)
sys.exit(proc.wait())
