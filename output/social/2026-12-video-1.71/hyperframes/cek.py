"""Ringkas hasil `hyperframes check --json` (argumen: berkas JSON)."""
import json, sys
for p in sys.argv[1:]:
    t = open(p).read(); d = json.loads(t[t.index('{'):]); seen = {}
    def walk(o):
        if isinstance(o, dict):
            if 'severity' in o and ('message' in o or 'code' in o):
                key = (o.get('severity'), o.get('code'), str(o.get('message'))[:170], str(o.get('selector', ''))[:60]); seen[key] = seen.get(key, 0) + 1
            for v in o.values(): walk(v)
        elif isinstance(o, list): [walk(v) for v in o]
    walk(d); print(p.split('/')[-1], 'ok =', d.get('ok'))
    for k, c in sorted(seen.items(), key=str): print('  ', c, *k)
