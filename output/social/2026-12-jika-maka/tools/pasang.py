"""IG sekali sehari 17–31 Des: timpa 15 posting, batalkan 15 posting lain (tidak dihapus).
python3 tools/pasang.py --dry-run | --jalan . Cadangan teks + gambar lama masuk ke cadangan/."""
import base64,json,subprocess,sys,urllib.request
from pathlib import Path
R=Path(__file__).resolve().parent.parent; jalan='--jalan' in sys.argv
P=json.loads((R/'plan.json').read_text()); by={p['code'][:10]:p for p in P}
PILIH={17:'1345',18:'1945',19:'1945',20:'1345',21:'1345',22:'1345',23:'1945',24:'1945',25:'1345',26:'1945',27:'1345',28:'1945',29:'1945',30:'1345',31:'1945'}
pasang,batal=[],[]
for d,j in PILIH.items():
    isi=by[f'12-{d}-{j}']; slot='1345' if d in(22,25) else '1945'; t=by[f'12-{d}-{slot}']; b=by[f"12-{d}-{'1945' if slot=='1345' else '1345'}"]
    pasang.append({'id':t['id'],'at':t['scheduled_at'],'code':isi['code'],'caption':isi['caption'],'threads_text':isi['threads_text'],'files':isi['files']}); batal.append({'id':b['id'],'at':b['scheduled_at']})
REMOTE=r'''
import json,base64,sys,time
from datetime import datetime,timedelta,timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from uuid import uuid4
B='http://127.0.0.1:8080'; c={}; tok=None
for l in Path('/home/ubuntu/loka-kasir-service/.env').read_text().splitlines():
    k,s,v=l.partition('=')
    if s and k.strip() in('ADMIN_USERNAME','ADMIN_PASSWORD'): c[k.strip()]=v.strip().strip('"\'')
def api(m,p,b=None,ct='application/json'):
    h={'Accept':'application/json'}
    if isinstance(b,dict): b=json.dumps(b,ensure_ascii=False).encode()
    if b is not None: h['Content-Type']=ct
    if tok: h['Authorization']='Bearer '+tok
    for n in range(8):
        try: return json.load(urlopen(Request(B+p,data=b,method=m,headers=h),timeout=90))['data']
        except HTTPError as e:
            if e.code==429 and n<7: time.sleep(15); continue
            raise RuntimeError(f'{m} {p}: {e.code} {e.read()[:300]}') from None
tok=api('POST','/admin/login',{'username':c['ADMIN_USERNAME'],'password':c['ADMIN_PASSWORD']})['token']
ts=lambda s:datetime.fromisoformat(s.replace('Z','+00:00'))
def kal(): return {p['id']:p for p in api('GET','/admin/social/posts?'+urlencode({'from':'2026-12-16T00:00:00+07:00','to':'2027-01-20T00:00:00+07:00'}))}
awal=kal(); masalah=[]
for r in D['pasang']+D['batal']:
    p=awal.get(r['id'])
    if not p or p['status']!='scheduled' or 'edit' not in p['allowed_actions'] or ts(p['scheduled_at'])!=ts(r['at']) or ts(p['scheduled_at'])<datetime.now(timezone.utc)+timedelta(minutes=30): masalah.append((r['id'],p and p['status'],p and p['scheduled_at']))
    elif p['updated_at']!=D['lama'].get(r['id'],p['updated_at']): masalah.append((r['id'],'berubah sejak dibaca'))
if not D['jalan'] or masalah:
    print(json.dumps({'masalah':masalah,'awal':[awal[r['id']] for r in D['pasang']+D['batal'] if r['id'] in awal]},ensure_ascii=False)); sys.exit()
for r in D['pasang']:
    ids=[]
    for f in r['data']:
        x=uuid4().hex
        g=api('POST','/admin/social/media',(f'--{x}\r\nContent-Disposition: form-data; name="file"; filename="s.jpg"\r\nContent-Type: image/jpeg\r\n\r\n').encode()+base64.b64decode(f)+f'\r\n--{x}--\r\n'.encode(),'multipart/form-data; boundary='+x)
        assert (g['width'],g['height'])==(1080,1350); ids.append(g['id'])
    s=api('PUT','/admin/social/posts/'+r['id'],{'caption':r['caption'],'threads_text':r['threads_text'],'threads_enabled':True,'media_ids':ids,'schedule':True,'scheduled_at':r['at']})
    r['ids']=ids; print('pasang',r['code'],s['status'],file=sys.stderr,flush=True)
for r in D['batal']: print('batal',r['at'],api('POST','/admin/social/posts/'+r['id']+'/cancel',{})['status'],file=sys.stderr,flush=True)
akhir=kal(); salah=[]
for r in D['pasang']:
    p=akhir[r['id']]; m=[x['id'] for x in sorted(p['media'],key=lambda x:x['position'])]
    if not(p['status']=='scheduled' and p['caption']==r['caption'] and p['threads_text']==r['threads_text'] and m==r['ids'] and ts(p['scheduled_at'])==ts(r['at'])): salah.append(r['code'])
salah+=[r['id'] for r in D['batal'] if akhir[r['id']]['status']!='canceled']
T={r['id'] for r in D['pasang']+D['batal']}
luar=[k for k in awal if k not in T and (awal[k]['caption'],awal[k]['scheduled_at'],[m['id'] for m in awal[k]['media']])!=(akhir[k]['caption'],akhir[k]['scheduled_at'],[m['id'] for m in akhir[k]['media']])]
print(json.dumps({'salah':salah,'luar_berubah':luar,'jumlah':[len(awal),len(akhir)],'posting':[{'id':r['id'],'code':r['code'],'at':r['at'],'media':len(r['ids'])} for r in D['pasang']],'dibatalkan':D['batal']}))
'''
C=R/'cadangan'; lama={}
if jalan:
    lama={p['id']:p['updated_at'] for p in json.loads((C/'posting-lama.json').read_text())}; assert len(lama)==30
    for r in pasang: r['data']=[base64.b64encode((R/f).read_bytes()).decode() for f in r['files']]
D={'pasang':pasang,'batal':batal,'jalan':jalan,'lama':lama}
o=subprocess.run(['ssh','-o','BatchMode=yes','-o','ConnectTimeout=10','tencent-lighthouse','python3','-'],input=('import json\nD=json.loads('+repr(json.dumps(D))+')\n'+REMOTE).encode(),stdout=subprocess.PIPE,check=True).stdout
o=json.loads(o)
if 'masalah' in o:
    print('masalah:',o['masalah'])
    if not jalan and not o['masalah']:
        C.mkdir(exist_ok=True); n=0
        for p in o['awal']:
            for m in p['media']:
                f=C/p['id'][:8]/f"{m['position']}{Path(m['url'].split('?')[0]).suffix}"; f.parent.mkdir(exist_ok=True)
                if not f.exists(): f.write_bytes(urllib.request.urlopen(m['url'],timeout=60).read())
                assert f.stat().st_size>5000; n+=1
        (C/'posting-lama.json').write_text(json.dumps(o['awal'],ensure_ascii=False,indent=1)); print('cadangan:',len(o['awal']),'posting',n,'gambar')
else: (R/'verifikasi-pasang.json').write_text(json.dumps(o,indent=1)); print({k:v for k,v in o.items() if k not in('posting','dibatalkan')},len(o['posting']),'dipasang',len(o['dibatalkan']),'dibatalkan')
