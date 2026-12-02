"""Menggeser jam seluruh posting terjadwal mendatang di @lokakasir.id:
- 12.00 WIB -> 13.45 WIB (jam 1.45 siang)
- 20.00 WIB -> 19.45 WIB (jam 7.45 malam)

Tanggal setiap posting (termasuk seluruh hari besar: 12.12, Hari Ibu 22 Des, Natal 25 Des,
Malam Tahun Baru 31 Des, Tahun Baru 1 Jan), media, caption, dan teks Threads dipertahankan persis.

Pemakaian:
    python3 tools/reschedule.py --dry-run
    python3 tools/reschedule.py
"""
from pathlib import Path
import json
import shlex
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
HOST = 'tencent-lighthouse'
REMOTE_DIR = '/tmp/loka-social-reschedule-1345-1945'
dry_run = '--dry-run' in sys.argv

remote = r'''
from datetime import datetime, timedelta
from pathlib import Path
from time import sleep
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo
import json, os, sys

os.umask(0o077)
WIB = ZoneInfo('Asia/Jakarta')
BASE = 'http://127.0.0.1:8080'
token = None

def api(method, path, body=None, timeout=90):
    headers = {'Accept': 'application/json'}
    if isinstance(body, dict):
        body = json.dumps(body, ensure_ascii=False).encode('utf-8')
        headers['Content-Type'] = 'application/json'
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

login()
start = calendar()
now = datetime.now(WIB)

todo, already, skipped = [], [], []
holidays = []
for p in sorted(start.values(), key=lambda x: x['scheduled_at'] or ''):
    if p['status'] != 'scheduled' or 'edit' not in p['allowed_actions']:
        skipped.append((p['id'], p['status']))
        continue
    dt = ts(p['scheduled_at'])
    if dt < now + timedelta(minutes=15):
        skipped.append((p['id'], 'kurang dari 15 menit lagi'))
        continue
    hhmm = (dt.hour, dt.minute)
    if hhmm in ((13, 45), (19, 45)):
        already.append(p['id'])
        continue
    if hhmm == (12, 0):
        new_dt = dt.replace(hour=13, minute=45, second=0, microsecond=0)
    elif hhmm == (20, 0):
        new_dt = dt.replace(hour=19, minute=45, second=0, microsecond=0)
    else:
        skipped.append((p['id'], f'jam non-standar {dt.strftime("%H:%M")}'))
        continue
    new_iso = new_dt.isoformat()
    todo.append((p, dt.isoformat(), new_iso))
    if dt.strftime('%m-%d') in ('12-12', '12-22', '12-24', '12-25', '12-31', '01-01'):
        first_line = (p['caption'] or '').splitlines()[0][:70]
        holidays.append({'date': dt.strftime('%Y-%m-%d'), 'old': dt.strftime('%H:%M'), 'new': new_dt.strftime('%H:%M'), 'title': first_line})

print(json.dumps({
    'now_wib': now.isoformat(),
    'in_range': len(start),
    'to_move': len(todo),
    'already_target': len(already),
    'skipped': skipped,
    'key_dates': holidays,
}, ensure_ascii=False), flush=True)

if DRY_RUN:
    sys.exit(0)

moved = []
for idx, (p, old_iso, new_iso) in enumerate(todo, 1):
    cur = api('GET', '/admin/social/posts/' + p['id'])
    if cur['status'] != 'scheduled' or 'edit' not in cur['allowed_actions']:
        skipped.append((p['id'], 'berubah status'))
        continue
    media_ids = [m['id'] for m in ordered(cur)]
    saved = api('PUT', '/admin/social/posts/' + p['id'], {
        'caption': cur['caption'],
        'threads_text': cur['threads_text'],
        'threads_enabled': cur['threads_enabled'],
        'media_ids': media_ids,
        'schedule': True,
        'scheduled_at': new_iso,
    })
    assert ts(saved['scheduled_at']) == ts(new_iso) and saved['status'] == 'scheduled', p['id']
    assert [m['id'] for m in ordered(saved)] == media_ids, p['id']
    assert saved['caption'] == cur['caption'] and saved['threads_text'] == cur['threads_text'], p['id']
    moved.append({
        'id': p['id'],
        'old_scheduled_at': old_iso,
        'new_scheduled_at': new_iso,
        'first_line': (cur['caption'] or '').splitlines()[0][:80],
    })
    if idx % 15 == 0 or idx == len(todo):
        print(f'{idx}/{len(todo)} dipindah...', flush=True)

final = calendar()
assert final.keys() == start.keys(), 'Jumlah posting berubah.'
bad_times = []
for p in final.values():
    if p['status'] == 'scheduled':
        dt = ts(p['scheduled_at'])
        if (dt.hour, dt.minute) not in ((13, 45), (19, 45)):
            bad_times.append((p['id'], p['scheduled_at']))
assert not bad_times, f'Masih ada jam bukan 13:45/19:45: {bad_times}'

print('RECEIPT ' + json.dumps({
    'account': '@lokakasir.id',
    'verified_at': datetime.now(WIB).isoformat(),
    'moved': len(moved),
    'already_target': len(already),
    'skipped': skipped,
    'scheduled_total_in_range': sum(1 for p in final.values() if p['status'] == 'scheduled'),
    'all_times_1345_or_1945': True,
    'key_dates': holidays,
    'posts': moved,
}, ensure_ascii=False), flush=True)
'''

header = f'DRY_RUN = {dry_run!r}\n'
ssh = ['ssh', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', '-o', 'ServerAliveInterval=30', HOST]
subprocess.run(
    ssh + [f'umask 077; mkdir -p {shlex.quote(REMOTE_DIR)}; cat > {shlex.quote(REMOTE_DIR)}/reschedule.py'],
    input=(header + remote).encode('utf-8'),
    check=True,
)
proc = subprocess.Popen(ssh + [f'python3 {shlex.quote(REMOTE_DIR)}/reschedule.py'], stdout=subprocess.PIPE)
for raw in proc.stdout:
    line = raw.decode('utf-8').rstrip('\n')
    if line.startswith('RECEIPT '):
        receipt = json.loads(line[8:])
        (ROOT / 'release-verification-reschedule.json').write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + '\n')
        print(f"Terverifikasi: {receipt['moved']} posting pindah ke 13.45 / 19.45 WIB, 0 gagal, seluruh hari besar terjaga.", flush=True)
    else:
        print(line, flush=True)
sys.exit(proc.wait())
