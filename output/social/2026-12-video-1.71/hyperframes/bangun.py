"""Menulis proyek HyperFrames `struk` dan `rekap` dari narasi (meta.json ElevenLabs).
Jalankan: python3 bangun.py   lalu cek/render dengan CLI HyperFrames di tiap folder."""
import json, math, re, shutil, subprocess
from pathlib import Path

DI = Path(__file__).resolve().parent
WEB = DI.parents[4] / 'loka-landing-web'
PUB = WEB / 'remotion/public'
FONT = next((WEB / '.vinext/fonts').glob('plus-jakarta-sans-*/plus-jakarta-sans-be25729b.woff2'), None)
GAP, TAIL = 0.3, 0.9
SAID = [(['pe', 'es'], 'PS'), (['pe', 'de', 'ef'], 'PDF'), (['loka', 'kasir'], 'Loka Kasir')]
BLUE, YEL, INK = '#1B5AE8', '#FFC933', '#0B1026'
bare = lambda s: re.sub(r'[.,?!]', '', s.lower())
n = lambda x: f'{x:.3f}'.rstrip('0').rstrip('.')

BASE = '''@font-face{font-family:"Jakarta";src:url("assets/fonts/jakarta.woff2") format("woff2");font-weight:200 800}
*{margin:0;padding:0;box-sizing:border-box}
#root{position:absolute;inset:0;overflow:hidden;font-family:"Jakarta";color:#fff}
.abs{position:absolute}.t{position:absolute;left:120px;width:768px;font-weight:800;letter-spacing:-.04em;line-height:1.08}
'''

def scenes(k):
    m = json.loads((PUB / f'audio/vo/Update171/{k}/meta.json').read_text())['scenes']
    t, out = 0.0, []
    for i, s in enumerate(m):
        d = round(s['dur'] + (TAIL if i == len(m) - 1 else GAP), 3)
        out.append({'i': i, 'start': round(t, 3), 'dur': d, 'words': s['words'], 'vo': s['dur']})
        t = round(t + d, 3)
    return out, t

def at(s, w, k=0):
    return [x for x in s['words'] if x[0].lower().startswith(w.lower())][k][1]

def pages(words):
    ws, i = [], 0
    while i < len(words):
        r = next((r for r in SAID if [bare(x[0]) for x in words[i:i + len(r[0])]] == r[0]), None)
        c = len(r[0]) if r else 1
        e = words[i + c - 1]
        ws.append([(r[1] + ''.join(re.findall(r'[.,?!]+$', e[0]))) if r else e[0], words[i][1], e[2]])
        i += c
    out, ph = [], []
    ln = lambda p: len(' '.join(x[0] for x in p))
    for j, x in enumerate(ws):
        ph.append(x)
        if not re.search(r'[.,?!]$', x[0]) and j < len(ws) - 1: continue
        left = math.ceil(ln(ph) / 24); goal = ln(ph) / left; cur = []
        for y in ph:
            if cur and left > 1 and ln(cur + [y]) > goal + 2: out.append(cur); cur = []; left -= 1
            cur.append(y)
        out.append(cur); ph = []
    return out

def scene(cid, body, js, css=''):
    return f'''<template>
<style>{BASE}{css}</style>
<div id="root" data-composition-id="{cid}" data-width="1080" data-height="1920">
{body}
</div>
<script>
(() => {{
const tl = gsap.timeline({{ paused: true }});
const naik = (el, t) => tl.fromTo(el, {{ opacity: 0, y: 30 }}, {{ opacity: 1, y: 0, duration: .35, ease: "power3.out" }}, t);
const pop = (el, t) => tl.fromTo(el, {{ opacity: 0, scale: .7 }}, {{ opacity: 1, scale: 1, duration: .4, ease: "back.out(1.8)" }}, t);
{js}
window.__timelines["{cid}"] = tl;
}})();
</script>
</template>
'''

def captions(sc, total):
    b, js = [], []
    flat = [(s['start'] + p[0][1], s['start'] + s['dur'], p) for s in sc for p in pages(s['words'])]
    for i, (a, lim, p) in enumerate(flat):
        a = max(.05, a - .05)
        z = min(lim, flat[i + 1][0] - .05 if i + 1 < len(flat) else total)
        base = next(s['start'] for s in reversed(sc) if s['start'] <= flat[i][0])
        sp = ' '.join(f'<span id="c{i}-{j}">{w[0]}</span>' for j, w in enumerate(p))
        b.append(f'<div id="c{i}" class="clip g" data-start="{n(a)}" data-duration="{n(z - a)}" data-track-index="0"><div class="p">{sp}</div></div>')
        for j, w in enumerate(p):
            js.append(f'tl.set("#c{i}-{j}",{{color:"{YEL}"}},{n(max(a, base + w[1]))});')
            if j + 1 < len(p): js.append(f'tl.set("#c{i}-{j}",{{color:"#fff"}},{n(base + p[j + 1][1])});')
    css = f'.g{{position:absolute;left:120px;width:768px;top:1172px;text-align:center}}.p{{display:inline-block;background:{INK};border-radius:22px;padding:8px 26px 12px;font-size:48px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}}'
    return scene('captions', '\n'.join(b), '\n'.join(js), css)

def write(k, sc, total, bodies, bg, sfx):
    d = DI / k
    (d / 'compositions').mkdir(exist_ok=True); (d / 'assets/fonts').mkdir(parents=True, exist_ok=True)
    if FONT: shutil.copy(FONT, d / 'assets/fonts/jakarta.woff2')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '1', '-i', PUB / 'audio/loka-beat.m4a', '-t', n(total), '-af', f'afade=t=in:d=0.25,afade=t=out:st={n(total - 1)}:d=1', '-c:a', 'aac', '-b:a', '160k', d / 'assets/musik.m4a'], check=True)
    hosts, aud = [], []
    for s, body in zip(sc, bodies):
        cid = f's{s["i"]}'
        (d / f'compositions/{cid}.html').write_text(scene(cid, *body))
        hosts.append(f'<div id="{cid}" data-composition-id="{cid}" data-composition-src="compositions/{cid}.html" data-start="{n(s["start"])}" data-duration="{n(s["dur"])}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>')
        shutil.copy(PUB / f'audio/vo/Update171/{k}/{s["i"]}.mp3', d / f'assets/vo{s["i"]}.mp3')
        aud.append(f'<audio id="vo{s["i"]}" class="clip" src="assets/vo{s["i"]}.mp3" data-start="{n(s["start"])}" data-duration="{n(s["vo"])}" data-track-index="3" data-volume="1"></audio>')
    (d / 'compositions/captions.html').write_text(captions(sc, total))
    hosts.append(f'<div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{n(total)}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:5"></div>')
    aud.append(f'<audio id="musik" class="clip" src="assets/musik.m4a" data-start="0" data-duration="{n(total)}" data-track-index="4" data-volume="0.13"></audio>')
    for j, (t, f, v) in enumerate(sfx):
        src = PUB / f'audio/{f}'; shutil.copy(src, d / f'assets/{src.name}')
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
        aud.append(f'<audio id="sfx{j}" class="clip" src="assets/{src.name}" data-start="{n(t)}" data-duration="{n(min(dur, total - t))}" data-track-index="{5 + j % 2}" data-volume="{v}"></audio>')
    nl = '\n'
    (d / 'index.html').write_text(f'''<!doctype html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:{bg}}}#latar{{position:absolute;inset:0;background:{bg}}}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{n(total)}" data-width="1080" data-height="1920">
<div id="latar"></div>
{nl.join(hosts)}
{nl.join(aud)}
</div>
<script>window.__timelines = window.__timelines || {{}}; window.__timelines["main"] = gsap.timeline({{ paused: true }});</script>
</body>
</html>
''')

def crop(k, src, name, w, h, x, y, out=900):
    p = DI / k / 'assets'; p.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'crop={w}:{h}:{x}:{y},scale={out}:-2', '-q:v', '2', '-frames:v', '1', '-update', '1', p / name], check=True)

# ---------- struk ----------
def struk():
    k = 'struk'; sc, total = scenes(k)
    crop(k, PUB / 'store/ip/struk.png', 'struk.jpg', 1072, 1768, 68, 710, 720)
    crop(k, PUB / 'store/ip/struk.png', 'layar.jpg', 1206, 2622, 0, 0, 640)
    shutil.copy(PUB / 'store/app-icon.png', DI / k / 'assets/ikon.png')
    def printer(x, y, w):  # y = garis celah kertas
        r = int(w * .78); h = round(r * 1768 / 1072)
        return f'''<div class="abs" style="left:{x + (w - r) // 2}px;top:{y - h}px;width:{r}px;height:{h}px;overflow:hidden"><img id="kertas" src="assets/struk.jpg" style="position:absolute;left:0;top:0;width:{r}px;height:{h}px" data-layout-allow-overflow /></div>
<div class="abs" style="left:{x}px;top:{y - 14}px;width:{w}px;height:{round(w * .36)}px;border-radius:34px;background:{INK}"><div class="abs" style="left:7%;right:7%;top:10px;height:12px;border-radius:9px;background:#3A4568"></div><div id="lampu" class="abs" style="right:34px;bottom:30px;width:22px;height:22px;border-radius:20px;background:#38D07F"></div><div class="abs" style="left:34px;bottom:24px;width:96px;height:32px;border-radius:12px;background:#26304F"></div></div>''', h
    phone = f'<div class="abs" style="left:120px;top:560px;width:270px;height:560px;border-radius:44px;background:{INK};padding:10px"><img src="assets/layar.jpg" style="width:250px;height:540px;border-radius:34px;display:block;object-fit:cover" /></div>'
    link = '<div class="abs" style="left:408px;top:1060px;width:104px;height:10px;border-radius:9px;background:rgba(255,255,255,.35)"></div>'
    def paket(m): return ''.join(f'<div id="k{i}" class="abs" style="left:404px;top:1040px;width:44px;height:50px;border-radius:10px;background:{YEL};opacity:0"></div>' for i in range(m))
    B = []
    s = sc[0]; p, h = printer(210, 960, 588)
    B.append((f'<div class="t" style="top:300px;font-size:92px">Sudah bayar.</div><div id="b" class="t" style="top:404px;font-size:92px;color:{YEL}">Struknya mana?</div>{p}',
              f'tl.set("#kertas",{{y:{h - 90}}},0);tl.to("#kertas",{{y:{h - 130},duration:.25,ease:"steps(3)"}},.7);tl.to("#kertas",{{y:{h - 165},duration:.25,ease:"steps(3)"}},{n(at(s, "belum"))});tl.fromTo("#lampu",{{opacity:1}},{{opacity:.15,duration:.3,repeat:7,yoyo:true}},.2);naik("#b",{n(at(s, "struknya"))});'))
    s = sc[1]; p, h = printer(530, 1000, 358)
    B.append((f'<div class="t" style="top:300px;font-size:76px">Cetak Bluetooth<br />dari iPhone</div><div id="b" class="t" style="top:470px;font-size:56px;color:{YEL}">dulu memang lama</div>{phone}{link}{paket(1)}{p}',
              f'tl.set("#kertas",{{y:{h - 40}}},0);naik("#b",{n(at(s, "memang"))});tl.set("#k0",{{opacity:1}},{n(at(s, "Bluetooth"))});tl.fromTo("#k0",{{x:0}},{{x:76,duration:1.1,ease:"none"}},{n(at(s, "Bluetooth"))});'))
    s = sc[2]; js = f'tl.set("#kertas",{{y:{h - 40}}},0);naik("#b",{n(at(s, "tiap"))});'
    for i in range(4):
        t = .15 + i * 1.02
        js += f'tl.set("#k{i}",{{opacity:1}},{n(t)});tl.fromTo("#k{i}",{{x:0}},{{x:76,duration:.3,ease:"power2.inOut"}},{n(t)});tl.set("#k{i}",{{opacity:0}},{n(t + .32)});tl.to("#kertas",{{y:{h - 40 - (i + 1) * 38},duration:.12,ease:"none"}},{n(t + .32)});tl.set("#tunggu",{{opacity:1}},{n(t + .42)});tl.set("#tunggu",{{opacity:0}},{n(t + 1.0)});'
    B.append((f'<div class="t" style="top:300px;font-size:76px">Datanya dikirim<br />sepotong-sepotong</div><div id="b" class="t" style="top:470px;font-size:56px;color:{YEL}">tiap potong harus menunggu</div>{phone}{link}{paket(4)}{p}<div id="tunggu" class="abs" style="left:560px;top:640px;width:300px;text-align:center;padding:16px 0;border-radius:40px;background:#fff;color:{INK};font-size:44px;font-weight:800;opacity:0">tunggu…</div>', js))
    s = sc[3]; g = at(s, 'hilangkan'); js = f'tl.set("#kertas",{{y:{h - 192}}},0);naik("#b",{n(at(s, "Datanya"))});tl.to("#kertas",{{y:0,duration:1.5,ease:"none"}},{n(g)});'
    for i in range(8):
        t = g - .3 + i * .2
        js += f'tl.set("#k{i}",{{opacity:1}},{n(t)});tl.fromTo("#k{i}",{{x:0}},{{x:76,duration:.34,ease:"none"}},{n(t)});tl.set("#k{i}",{{opacity:0}},{n(t + .34)});'
    B.append((f'<div class="t" style="top:300px;font-size:76px">Sekarang jedanya<br />dihilangkan</div><div id="b" class="t" style="top:470px;font-size:56px;color:{YEL}">datanya jalan terus</div>{phone}{link}{paket(8)}{p}<div class="abs" style="left:120px;top:1126px;width:768px;text-align:center;font-size:28px">Ilustrasi cara kerja, bukan ukuran waktu.</div>', js))
    s = sc[4]
    B.append((f'<img id="ik" class="abs" src="assets/ikon.png" style="left:120px;top:330px;width:200px;height:200px;border-radius:46px;border:5px solid #fff" /><div class="t" style="top:570px;font-size:112px">Loka Kasir</div><div class="t" style="top:710px;font-size:50px;font-weight:600;letter-spacing:-.02em">Versi 1.71.2 untuk iPhone dan Mac</div><div id="b" class="abs" style="left:120px;top:850px;padding:26px 50px 30px;border-radius:70px;background:{YEL};color:{INK};font-size:52px;font-weight:800">Perbarui di App Store</div><div id="c" class="t" style="top:1010px;font-size:52px">lalu coba cetak satu struk</div>',
              f'pop("#ik",0);pop("#b",{n(at(s, "App"))});naik("#c",{n(at(s, "lalu"))});'))
    x = lambda i, w, k=0: sc[i]['start'] + at(sc[i], w, k)
    write(k, sc, total, B, BLUE, [(x(0, 'belum'), 'mixkit/tick.mp3', .45), (sc[2]['start'] + .47, 'mixkit/tick.mp3', .4), (sc[2]['start'] + 1.49, 'mixkit/tick.mp3', .4), (sc[2]['start'] + 2.51, 'mixkit/tick.mp3', .4), (sc[2]['start'] + 3.53, 'mixkit/tick.mp3', .4), (x(3, 'hilangkan'), 'mixkit/whoosh.mp3', .25), (x(3, 'hilangkan') + 1.5, 'mixkit/ding.mp3', .3), (x(4, 'App'), 'mixkit/pop.mp3', .35)])

# ---------- rekap ----------
def rekap():
    k = 'rekap'; sc, total = scenes(k); U = PUB / 'update171'
    # Tiap potongan 1080x800 → tampil 768x569
    for name, f, w, x, y in [('booking', 'web-book3', 1110, 30, 1600), ('laci', 'd4', 1040, 20, 1390), ('laporan', 'ws3', 880, 50, 1190), ('gelap', 'dk2', 1080, 0, 720), ('tema', 'tm1', 1080, 0, 1600)]:
        crop(k, U / f'{f}.jpg', name + '.jpg', w, round(w * 569 / 768 / 2) * 2, x, y, 1080)
    crop(k, PUB / 'store/ip/struk.png', 'struk.jpg', 1072, 1768, 68, 710, 720)
    shutil.copy(PUB / 'store/app-icon.png', DI / k / 'assets/ikon.png')
    ver = [('1.71.0', 'Booking online, setor uang laci'), ('1.71.1', 'Pengingat versi baru di Windows & Mac'), ('1.71.2', 'Cetak struk dari iPhone lebih cepat'), ('1.71.3', 'Pelunasan kasbon, tema gelap')]
    B = []
    s = sc[0]
    B.append((f'<div class="t" style="top:300px;font-size:176px;line-height:1">4 versi</div><div class="t" style="top:486px;font-size:66px;color:{YEL}">baru di bulan Desember</div>' + ''.join(f'<div id="v{i}" class="abs" style="left:120px;top:{620 + i * 132}px;width:768px;height:116px;border-radius:26px;background:#1A2547"><b class="abs" style="left:28px;top:28px;font-size:44px;color:{YEL}">{a}</b><span class="abs" style="left:216px;top:{36 if len(b) < 34 else 22}px;width:530px;font-size:32px;line-height:1.15;font-weight:600">{b}</span></div>' for i, (a, b) in enumerate(ver)),
              ''.join(f'naik("#v{i}",{n(at(s, "ada") + i * .42)});' for i in range(4))))
    def fitur(v, a, b, tb, img, extra=''):
        return (f'<div class="abs" style="left:120px;top:296px;padding:8px 24px 11px;border-radius:40px;background:{YEL};color:{INK};font-size:36px;font-weight:800">{v}</div><div class="t" style="top:376px;font-size:80px">{a}</div><div id="b" class="t" style="top:464px;font-size:80px;color:{YEL}">{b}</div><div id="l" class="abs" style="left:120px;top:580px;width:768px;height:569px;border-radius:40px;overflow:hidden;background:#fff">{img}</div>',
                f'tl.fromTo("#l",{{y:70,opacity:0}},{{y:0,opacity:1,duration:.4,ease:"power3.out"}},0);naik("#b",{n(tb)});{extra}')
    im = lambda f, i='g': f'<img id="{i}" src="assets/{f}.jpg" class="abs" style="left:0;top:0;width:768px;height:569px" data-layout-allow-overflow />'
    zoom = lambda t, x, y, z=1.18: f'tl.fromTo("#g",{{scale:1,transformOrigin:"{x}% {y}%"}},{{scale:{z},duration:1.3,ease:"power2.inOut"}},{n(t)});'
    s = sc[1]; B.append(fitur('1.71.0', 'Booking unit', 'dari HP', at(s, 'dari'), im('booking'), zoom(.8, 60, 65)))
    s = sc[2]; B.append(fitur('1.71.0', 'Setor uang laci', 'waktu tutup kasir', at(s, 'waktu'), im('laci'), zoom(.8, 20, 55, 1.12)))
    s = sc[3]; B.append(fitur('1.71.2', 'Struk dari iPhone', 'keluar lebih cepat', at(s, 'keluar'), f'<div class="abs" style="inset:0;background:{BLUE}"></div><img id="g" src="assets/struk.jpg" class="abs" style="left:159px;top:0;width:450px;height:742px" data-layout-allow-overflow />', 'tl.fromTo("#g",{y:560},{y:30,duration:1.5,ease:"none"},.35);'))
    s = sc[4]; B.append(fitur('1.71.3 dan dashboard web', 'Unduh laporan', 'Excel dan PDF', at(s, 'Excel'), im('laporan'), zoom(.8, 20, 45, 1.12)))
    s = sc[5]; B.append(fitur('1.71.3', 'Ada tema gelap', 'buat jualan malam', at(s, 'buat'), im('gelap') + im('tema', 'h'), f'tl.fromTo("#h",{{opacity:0}},{{opacity:1,duration:.25}},{n(at(s, "jualan"))});'))
    s = sc[6]
    B.append((f'<img id="ik" class="abs" src="assets/ikon.png" style="left:120px;top:380px;width:200px;height:200px;border-radius:46px" /><div class="t" style="top:620px;font-size:112px">Loka Kasir</div><div id="b" class="abs" style="left:120px;top:800px;padding:26px 50px 30px;border-radius:70px;background:{YEL};color:{INK};font-size:56px;font-weight:800">Perbarui sekarang</div><div class="t" style="top:980px;font-size:56px">lokakasir.id</div>', f'pop("#ik",0);pop("#b",{n(at(s, "aplikasinya"))});'))
    write(k, sc, total, B, INK, [(sc[0]['start'] + at(sc[0], 'ada') + i * .42, 'mixkit/tick.mp3', .35) for i in range(4)] + [(sc[i]['start'], 'mixkit/whoosh.mp3', .14) for i in range(1, 6)] + [(sc[6]['start'] + at(sc[6], 'aplikasinya'), 'mixkit/pop.mp3', .35)])

struk(); rekap()
