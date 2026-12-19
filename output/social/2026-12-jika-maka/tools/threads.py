"""Jadwalkan 45 teks Threads saja. python3 tools/threads.py --dry-run | --jalan
Butuh layanan versi instagram_enabled. Aman diulang: jadwal+teks yang sudah ada dilewati, yang lewat waktu dilaporkan."""
import json,subprocess,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent
REMOTE=(R/'tools/pasang.py').read_text().split("REMOTE=r'''")[1].split("awal=kal(); masalah=[]")[0]+r'''
awal=kal(); siap=any('instagram_enabled' in p for p in awal.values()); batas=datetime.now(timezone.utc)+timedelta(minutes=10)
ada={(ts(p['scheduled_at']),p['threads_text']):p for p in awal.values() if p['status'] in('scheduled','published')}
sibuk={ts(p['scheduled_at']) for p in awal.values() if p['status'] in('scheduled','published','publishing')}
lewat=[];bentrok=[];baru=[];sudah=0
for r in D['teks']:
    t=ts(r['scheduled_at'])
    if (t,r['threads_text']) in ada: sudah+=1
    elif t<batas: lewat.append(r['kode'])
    elif t in sibuk: bentrok.append(r['kode'])
    else: baru.append(r)
o={'layanan_siap':siap,'sudah_ada':sudah,'akan_dibuat':len(baru),'lewat_waktu':lewat,'bentrok':bentrok}
if D['jalan'] and siap and not bentrok:
    ids=[]
    for r in baru:
        p=api('POST','/admin/social/posts',{'caption':'','threads_text':r['threads_text'],'threads_enabled':True,'instagram_enabled':False,'media_ids':[],'schedule':True,'scheduled_at':r['scheduled_at']})
        assert p['instagram_enabled'] is False and p['status']=='scheduled',p['id']; ids.append((p['id'],r))
    akhir=kal(); o['dibuat']=[{'id':i,'kode':r['kode']} for i,r in ids]
    o['salah']=[r['kode'] for i,r in ids if not(i in akhir and akhir[i]['threads_text']==r['threads_text'] and ts(akhir[i]['scheduled_at'])==ts(r['scheduled_at']) and akhir[i]['threads_status']=='waiting')]
    n={}
    for p in akhir.values():
        if p['status']=='scheduled' and p['threads_enabled']:
            k=p['scheduled_at'][:10] if '+07' in p['scheduled_at'] else str((ts(p['scheduled_at'])+timedelta(hours=7)).date()); n[k]=n.get(k,0)+1
    o['threads_per_hari']={k:n[k] for k in sorted(n) if '2026-12-17'<=k<='2026-12-31'}
print(json.dumps(o))
'''
D={'teks':json.loads((R/'plan-threads.json').read_text()),'jalan':'--jalan' in sys.argv}
o=json.loads(subprocess.run(['ssh','-o','BatchMode=yes','tencent-lighthouse','python3','-'],input=('import json\nD=json.loads('+repr(json.dumps(D))+')\n'+REMOTE).encode(),stdout=subprocess.PIPE,check=True).stdout)
if 'dibuat' in o: (R/'verifikasi-threads.json').write_text(json.dumps(o,indent=1)); o['dibuat']=len(o['dibuat'])
print(json.dumps(o,indent=1))
