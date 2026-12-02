"""Memasang konten baru Batch Minggu 1 (2026-12-dobrak) ke 14 posting terjadwal (2–8 Des 2026) di Loka Admin.

Mengganti media (4 slide JPEG 1080×1350), caption Instagram, dan teks Threads pada 14 posting target
sambil mempertahankan ID posting dan jadwal tayang (scheduled_at) persis seperti di kalender.
Posting di luar 14 target tidak disentuh sama sekali.

Pemakaian:
    python3 tools/apply.py --dry-run   (cek keadaan antrean live, tanpa mengunggah/mengubah)
    python3 tools/apply.py             (unggah media baru, pasang, dan verifikasi)
"""
from hashlib import sha256
from pathlib import Path
import io
import json
import shlex
import subprocess
import sys
import tarfile

ROOT = Path(__file__).resolve().parent.parent
HOST = 'tencent-lighthouse'
dry_run = '--dry-run' in sys.argv
ready_only = '--ready-only' in sys.argv
plan_arg = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--plan=')), '')
only_arg = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--only=')), '')
only_codes = {c.strip() for c in only_arg.split(',') if c.strip()}

plan_name = plan_arg or ('plan-w1-ready.json' if ready_only else 'plan-w1.json')
plan_stem = Path(plan_name).stem.replace('plan-', '')
REMOTE_DIR = f'/tmp/loka-social-dobrak-{plan_stem}-20261201'
RECEIPT_FILE = ROOT / f'release-verification-{plan_stem}.json'

plan_file = ROOT / plan_name
plan_raw = json.loads(plan_file.read_text())
if only_codes:
    plan_raw = [p for p in plan_raw if p['code'] in only_codes]
plan = []
archive = io.BytesIO()
with tarfile.open(fileobj=archive, mode='w') as bundle:
    for post in plan_raw:
        media = []
        for name in post['files']:
            data = (ROOT / name).read_bytes()
            assert data[:2] == b'\xff\xd8', f'Bukan JPEG valid: {name}'
            media.append({'path': name, 'sha256': sha256(data).hexdigest()})
            if not dry_run:
                info = tarfile.TarInfo(name)
                info.size = len(data)
                bundle.addfile(info, io.BytesIO(data))
        plan.append({
            'id': post['id'],
            'code': post['code'],
            'title': post['title'],
            'scheduled_at': post['scheduled_at'],
            'caption': post['caption'],
            'threads_enabled': post['threads_enabled'],
            'threads_text': post['threads_text'],
            'media': media,
        })

assert len(plan) > 0 and len({row['id'] for row in plan}) == len(plan)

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
            with urlopen(Request(BASE + path, data=body, method=method, headers=headers), timeout=timeout) as response:
                result = json.load(response)
            break
        except HTTPError as error:
            if error.code == 429 and attempt < 5:
                sleep(15)
                continue
            try:
                message = json.load(error).get('message', '')
            except ValueError:
                message = ''
            raise RuntimeError(f'{method} {path}: HTTP {error.code}. {message}') from None
    if not result.get('status') or 'data' not in result:
        raise RuntimeError(f'{method} {path}: respons API tidak sesuai')
    return result['data']

def login():
    global token
    config = {}
    for line in Path('/home/ubuntu/loka-kasir-service/.env').read_text().splitlines():
        key, sep, value = line.partition('=')
        if sep and key.strip() in ('ADMIN_USERNAME', 'ADMIN_PASSWORD'):
            value = value.strip()
            if len(value) >= 2 and value[0] in ('"', "'") and value[0] == value[-1]:
                value = value[1:-1]
            config[key.strip()] = value
    token = api('POST', '/admin/login', {
        'username': config['ADMIN_USERNAME'],
        'password': config['ADMIN_PASSWORD'],
    })['token']

def ts(raw):
    return datetime.fromisoformat(raw.replace('Z', '+00:00')).astimezone(WIB) if raw else None

def calendar():
    query = urlencode({'from': '2026-12-01T00:00:00+07:00', 'to': '2027-01-20T00:00:00+07:00'})
    return {p['id']: p for p in (api('GET', '/admin/social/posts?' + query) or [])}

def save(path, value):
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2))
    tmp.replace(path)

def ordered(post):
    return sorted(post['media'], key=lambda m: m['position'])

def available(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, method='HEAD'), timeout=30) as response:
                return response.status == 200
        except OSError:
            if attempt == 2:
                return False
            sleep(2)

progress_path = root / 'progress.json'
progress = json.loads(progress_path.read_text()) if progress_path.exists() else {}
files = {}
if not DRY_RUN:
    with tarfile.open(fileobj=sys.stdin.buffer, mode='r|') as bundle:
        files = {m.name: bundle.extractfile(m).read() for m in bundle if m.isfile()}
    assert all(sha256(files[m['path']]).hexdigest() == m['sha256'] for row in PLAN for m in row['media'])

login()
start = calendar()
if not (root / 'before-live.json').exists():
    save(root / 'before-live.json', list(start.values()))

now = datetime.now(WIB)
todo, skipped, done = [], [], []
for row in PLAN:
    post = start.get(row['id'])
    new_ids = progress.get(row['id'], [])
    if not post:
        skipped.append((row['code'], 'tidak ada di kalender'))
        continue
    media = ordered(post)
    if (
        len(new_ids) == len(row['media'])
        and [m['id'] for m in media] == new_ids
        and post['caption'] == row['caption']
        and post['threads_text'] == row['threads_text']
    ):
        done.append(row['code'])
        continue
    reason = None
    if post['status'] != 'scheduled' or 'edit' not in post['allowed_actions']:
        reason = 'status ' + post['status']
    elif ts(post['scheduled_at']) < now + timedelta(minutes=20):
        reason = 'tayang kurang dari 20 menit lagi'
    elif ts(post['scheduled_at']) != ts(row['scheduled_at']):
        reason = f"jadwal berbeda ({post['scheduled_at']} vs {row['scheduled_at']})"
    if reason:
        skipped.append((row['code'], reason))
    else:
        todo.append(row)

print(json.dumps({
    'now_wib': now.isoformat(),
    'in_calendar': len(start),
    'to_update': len(todo),
    'already_done': len(done),
    'skipped': skipped,
}, ensure_ascii=False), flush=True)

if DRY_RUN:
    sys.exit(0)

def upload(media):
    data = files[media['path']]
    boundary = uuid4().hex
    head = (
        f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="{Path(media["path"]).name}"\r\n'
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

changed = set(row['id'] for row in PLAN if row['code'] in done)
for count, row in enumerate(todo, 1):
    ids = progress.setdefault(row['id'], [])
    for offset, media in enumerate(row['media']):
        if offset == len(ids):
            ids.append(upload(media))
            save(progress_path, progress)
    path = '/admin/social/posts/' + row['id']
    post = api('GET', path)
    if post['status'] != 'scheduled' or 'edit' not in post['allowed_actions']:
        skipped.append((row['code'], 'berubah status saat proses'))
        continue
    saved = api('PUT', path, {
        'caption': row['caption'],
        'threads_text': row['threads_text'],
        'threads_enabled': row['threads_enabled'],
        'media_ids': ids,
        'schedule': True,
        'scheduled_at': post['scheduled_at'],
    })
    assert [m['id'] for m in ordered(saved)] == ids and saved['status'] == 'scheduled', row['code']
    changed.add(row['id'])
    print(f"{count}/{len(todo)} {row['code']} · {row['title'][:60]}", flush=True)

final = calendar()
assert final.keys() == start.keys(), 'Jumlah posting di kalender berubah.'
targets = {row['id']: row for row in PLAN}
for key, post in start.items():
    if key not in changed:
        assert final[key] == post or final[key]['status'] != post['status'], f'Posting luar target {key} berubah.'

verified, urls = [], []
for key in changed:
    row, post = targets[key], final[key]
    media = ordered(post)
    assert post['status'] == 'scheduled' and ts(post['scheduled_at']) == ts(row['scheduled_at']), row['code']
    assert post['caption'] == row['caption'] and post['threads_text'] == row['threads_text'], row['code']
    assert len(media) == len(row['media']) and all(m['kind'] == 'image' and (m['width'], m['height']) == (1080, 1350) for m in media), row['code']
    assert [m['id'] for m in media] == progress[key], row['code']
    urls += [m['url'] for m in media]
    verified.append({
        'id': key,
        'code': row['code'],
        'title': row['title'],
        'scheduled_at': row['scheduled_at'],
        'media_ids': [m['id'] for m in media],
    })

with ThreadPoolExecutor(max_workers=6) as pool:
    assert all(pool.map(available, urls)), 'Ada media yang tidak dapat diakses.'

verified.sort(key=lambda v: v['scheduled_at'])
print('RECEIPT ' + json.dumps({
    'account': '@lokakasir.id',
    'verified_at': datetime.now(WIB).isoformat(),
    'updated_posts': len(verified),
    'new_slides': sum(len(targets[v['id']]['media']) for v in verified),
    'media_reachable': len(urls),
    'other_posts_unchanged': len(final) - len(verified),
    'total_in_calendar': len(final),
    'skipped': skipped,
    'posts': verified,
}, ensure_ascii=False), flush=True)
'''

header = f'REMOTE_DIR = {REMOTE_DIR!r}\nDRY_RUN = {dry_run!r}\nimport json as _j\nPLAN = _j.loads({json.dumps(plan, ensure_ascii=False)!r})\n'
ssh = ['ssh', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', '-o', 'ServerAliveInterval=30', HOST]
subprocess.run(
    ssh + [f'umask 077; mkdir -p {shlex.quote(REMOTE_DIR)}; cat > {shlex.quote(REMOTE_DIR)}/apply.py'],
    input=(header + remote).encode('utf-8'),
    check=True,
)
process = subprocess.Popen(
    ssh + [f'python3 {shlex.quote(REMOTE_DIR)}/apply.py'],
    stdin=subprocess.PIPE,
    stdout=subprocess.PIPE,
)
process.stdin.write(archive.getvalue() if not dry_run else b'')
process.stdin.close()
for raw in process.stdout:
    line = raw.decode('utf-8').rstrip('\n')
    if line.startswith('RECEIPT '):
        receipt = json.loads(line[8:])
        RECEIPT_FILE.write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + '\n')
        print(
            f"Terverifikasi: {receipt['updated_posts']} posting, {receipt['new_slides']} slide baru, "
            f"{receipt['media_reachable']} media dapat diakses, {receipt['other_posts_unchanged']} posting lain tidak berubah, "
            f"{len(receipt['skipped'])} dilewati.",
            flush=True,
        )
    else:
        print(line, flush=True)
sys.exit(process.wait())
