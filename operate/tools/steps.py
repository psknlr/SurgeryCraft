import json,sys
b=json.load(open('/home/claude/psknlr/surgerycraft/operate/src/cases/book.json'))
for k in sys.argv[1:]:
    e=b[k]; print('##',k,e['full']['en'],'|',e['patient']['age'],e['patient']['ageUnit'],e['patient']['sex'],'|',e['mode'],'|',e['position']['en'],e['baseline'])
    for s in e['steps']: print('-',s['id'],'|',s['name']['en'],'|',s['told']['en'])
    for s in e['hazards']: print('  H',s['id'],'|',s['name']['en'],'|',s['why']['en'])
