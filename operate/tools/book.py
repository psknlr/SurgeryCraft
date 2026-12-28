"""Pulls what the operations need from the recorded cases (briefs and generated case files) into one data file."""
import json, glob, os, re
root = os.path.join(os.path.dirname(__file__), '..', '..')
both = lambda x: x if isinstance(x, dict) and 'en' in x else ({'en': x, 'zh': x} if isinstance(x, str) else {'en': '', 'zh': ''})
out = {}
for f in sorted(glob.glob(root + '/tools/case-gen/sop/briefs/*.json')):
    b = json.load(open(f)); cid = 'cmcr-' + b['articleId']
    c = json.load(open(f'{root}/content/cases/{cid}/case.json'))
    o = b['operation']; p = b['patient']
    pick = lambda s: {'id': s['id'], 'name': both(s['name']), 'told': both(s.get('response'))}
    out[b['num']] = {
        'id': cid, 'num': b['num'], 'module': b['module'], 'title': both(b['meta'].get('title')), 'operation': both(o.get('short') or o['name']), 'full': both(o['name']),
        'patient': {'age': p['age'], 'ageUnit': p.get('ageUnit', 'years'), 'sex': p['sex'], 'name': both(p['name'])},
        'mode': (o.get('anaesthesia') or {}).get('mode', 'general'), 'position': both((o.get('position') or {}).get('name')), 'baseline': c['physiology']['baseline'],
        'steps': [pick(s) for s in b['steps']],
        'hazards': [{'id': h['id'], 'name': both(h['name']), 'why': both(h.get('harm') or h.get('response'))} for h in b['hazards']],
        'source': {k: b['source'].get(k) for k in ('titleEn', 'titleZh', 'journalEn', 'year', 'doi')},
    }
open(os.path.join(os.path.dirname(__file__), '..', 'src', 'cases', 'book.json'), 'w').write(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
import collections
print(len(out), collections.Counter(v['mode'] for v in out.values()), collections.Counter(v['patient']['ageUnit'] for v in out.values()), os.path.getsize(os.path.join(os.path.dirname(__file__), '..', 'src', 'cases', 'book.json')))
print({k: sorted(v['baseline']) for k, v in list(out.items())[:2]})
