"""Pasang teks Threads pola cerita (plan-threads-cerita.json). --dry-run | --jalan. Hanya threads_text yang berubah; 2 posting 16 Des dibuat baru."""
import json,subprocess,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent
REMOTE=(R/'tools/pasang.py').read_text().split("REMOTE=r'''")[1].split("awal=kal(); masalah=[]")[0]+r'''
awal=kal(); batas=datetime.now(timezone.utc)+timedelta(minutes=6); masalah=[]; o={'sama':0,'ubah':0,'buat':0}
inti=lambda p:(p['status'],p['caption'],ts(p['scheduled_at']),p['instagram_enabled'],p['threads_enabled'],[m['id'] for m in sorted(p['media'],key=lambda m:m['position'])])
for r in D['teks']:
    p=awal.get(r.get('id'))
    if not r.get('id'):
        p=next((x for x in awal.values() if x['status'] in('scheduled','published') and not x['instagram_enabled'] and ts(x['scheduled_at'])==ts(r['scheduled_at'])),None)
        if p: r['id']=p['id']
    if p is None and r.get('id') or ts(r['scheduled_at'])<batas or (p and (p['status']!='scheduled' or ts(p['scheduled_at'])!=ts(r['scheduled_at']))): masalah.append(r['kode']); r['aksi']='lewati'; continue
    r['aksi']='buat' if p is None else 'sama' if p['threads_text']==r['threads_text'] else 'ubah'; o[r['aksi']]+=1
o['masalah']=masalah
if D['jalan']:
    for r in D['teks']:
        if r['aksi']=='buat': r['id']=api('POST','/admin/social/posts',{'caption':'','threads_text':r['threads_text'],'threads_enabled':True,'instagram_enabled':False,'media_ids':[],'schedule':True,'scheduled_at':r['scheduled_at']})['id']
        if r['aksi']=='ubah':
            p=awal[r['id']]; api('PUT','/admin/social/posts/'+r['id'],{'caption':p['caption'],'threads_text':r['threads_text'],'threads_enabled':True,'instagram_enabled':p['instagram_enabled'],'media_ids':[m['id'] for m in sorted(p['media'],key=lambda m:m['position'])],'schedule':True,'scheduled_at':p['scheduled_at']})
    akhir=kal(); T={r.get('id') for r in D['teks']}
    o['salah']=[r['kode'] for r in D['teks'] if r['aksi']!='lewati' and not(akhir[r['id']]['threads_text']==r['threads_text'] and akhir[r['id']]['threads_status']=='waiting' and (r['id'] not in awal or inti(akhir[r['id']])==inti(awal[r['id']])))]
    o['luar_berubah']=[k for k in awal if k not in T and (inti(akhir[k]),akhir[k]['threads_text'])!=(inti(awal[k]),awal[k]['threads_text'])]
    n={}
    for p in akhir.values():
        if p['status']=='scheduled' and p['threads_enabled']:
            k=str((ts(p['scheduled_at']).astimezone(timezone(timedelta(hours=7)))).date()); n[k]=n.get(k,0)+1
    o['threads_per_hari']={k[5:]:n[k] for k in sorted(n) if k<='2026-12-31'}; o['ids']={r['kode']:r.get('id') for r in D['teks']}
print(json.dumps(o))
'''
D={'teks':json.loads((R/'plan-threads-cerita.json').read_text()),'jalan':'--jalan' in sys.argv}
o=json.loads(subprocess.run(['ssh','-o','BatchMode=yes','tencent-lighthouse','python3','-'],input=('import json\nD=json.loads('+repr(json.dumps(D))+')\n'+REMOTE).encode(),stdout=subprocess.PIPE,check=True).stdout)
if 'ids' in o: (R/'verifikasi-cerita.json').write_text(json.dumps(o,indent=1)); o.pop('ids')
print(json.dumps(o))
