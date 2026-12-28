"""Gathers the ratings and what has to be reviewed: python3 tools/manifest.py → page/manifest.json"""
import json, glob, re, os
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
notes = {json.load(open(f))['num']: json.load(open(f)) for f in glob.glob('src/cases/notes/*.json')}
ready = sorted(int(re.search(r'c(\d+)\.ts', f)[1]) for f in glob.glob('src/cases/c*.ts'))
miss = [n for n in ready if n not in notes]
if miss: raise SystemExit(f'no notes for {miss}')
json.dump({'ready': ready, 'bar': {'hands': 10, 'look': 10, 'body': 10}, 'ratings': [{k: notes[n][k] for k in ('num', 'hands', 'look', 'body', 'why')} for n in ready]}, open('page/manifest.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(ready), 'ready')
import subprocess
syn = json.loads(subprocess.run(['node', '--experimental-transform-types', '--no-warnings', 'tools/synthetic.ts'], capture_output=True, text=True, check=True).stdout)
json.dump({n: {'synthetic': syn[str(n)], 'basis': notes[n].get('basis', [])} for n in ready}, open('page/review.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(sum(len(v) for v in syn.values()), 'things to review;', len([n for n in ready if not notes[n].get('basis')]), 'without a source')
