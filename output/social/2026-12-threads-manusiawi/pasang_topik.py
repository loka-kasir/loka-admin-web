"""Pasang topik Threads dan buang tanda # di teks pada posting terjadwal (plan-topik.json). --dry-run | --jalan. Caption IG, media, dan jadwal tidak berubah."""
import json,subprocess,sys
from pathlib import Path
R=Path(__file__).resolve().parent
REMOTE=(R.parent/'2026-12-jika-maka/tools/pasang.py').read_text().split("REMOTE=r'''")[1].split("awal=kal(); masalah=[]")[0].replace('2027-01-20','2027-02-20')+r'''
inti=lambda p:(p['status'],p['caption'],ts(p['scheduled_at']),p['instagram_enabled'],p['threads_enabled'],[m['id'] for m in sorted(p['media'],key=lambda m:m['position'])])
awal=kal(); o={'ubah':0,'sama':0,'lewati':[]}
for r in D['teks']:
    p=awal.get(r['id']); r['aksi']='lewati'
    if p and p['status']=='scheduled' and 'edit' in p['allowed_actions'] and ts(p['scheduled_at'])==ts(r['scheduled_at']) and ts(p['scheduled_at'])>datetime.now(timezone.utc)+timedelta(minutes=6):
        if p['threads_text']==r['baru'] and p['threads_topic']==r['topik']: r['aksi']='sama'
        elif p['threads_text']==r['lama']: r['aksi']='ubah'
    if r['aksi']=='lewati': o['lewati'].append(r['id'][:8])
    else: o[r['aksi']]+=1
if D['jalan']:
    for r in D['teks']:
        if r['aksi']!='ubah': continue
        p=awal[r['id']]
        api('PUT','/admin/social/posts/'+r['id'],{'caption':p['caption'],'threads_text':r['baru'],'threads_topic':r['topik'],'threads_enabled':True,'instagram_enabled':p['instagram_enabled'],'media_ids':[m['id'] for m in sorted(p['media'],key=lambda m:m['position'])],'schedule':True,'scheduled_at':p['scheduled_at']})
    akhir=kal(); T={r['id']:r for r in D['teks'] if r['aksi']!='lewati'}
    o['salah']=[k[:8] for k,r in T.items() if akhir[k]['threads_text']!=r['baru'] or akhir[k]['threads_topic']!=r['topik'] or akhir[k]['threads_status']!='waiting' or inti(akhir[k])!=inti(awal[k])]
    o['luar_berubah']=[k[:8] for k in awal if k not in T and (inti(akhir[k]),akhir[k]['threads_text'],akhir[k]['threads_topic'])!=(inti(awal[k]),awal[k]['threads_text'],awal[k]['threads_topic'])]
    o['terverifikasi']=len(T)-len(o['salah'])
print(json.dumps(o))
'''
D={'teks':json.loads((R/'plan-topik.json').read_text()),'jalan':'--jalan' in sys.argv}
o=json.loads(subprocess.run(['ssh','-o','BatchMode=yes','tencent-lighthouse','python3','-'],input=('import json\nD=json.loads('+repr(json.dumps(D))+')\n'+REMOTE).encode(),stdout=subprocess.PIPE,check=True).stdout)
if D['jalan']: (R/'verifikasi-topik.json').write_text(json.dumps(o,indent=1))
print(json.dumps(o))
