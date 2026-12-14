// Copied temporarily into the pinned engine. No static-file serving.
import {createServer} from 'node:http';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {randomUUID as uid,createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {createSession,mergeSettings} from '@clinicalcraft/agent';
import {assess} from '@clinicalcraft/core';
import {loadContent} from '@clinicalcraft/agent/node';
const root=resolve(process.argv[2]), test=process.argv[3]==='--verify';
const read=async p=>JSON.parse(await readFile(join(root,p),'utf8'));
const rows=await read('index.json'),content=await loadContent({dirs:[join(root,'content')]});
const digest=v=>createHash('sha256').update(v).digest('hex');
const ui=await readFile(join(root,'review/learner.html'),'utf8');
const settings=mergeSettings([{source:'flag',settings:{locale:'zh-CN',provider:'offline',embodiment:'clinical'}}]);
const options=(x)=>x['zh-CN'];
async function prepare(row,mode){
 const conf=(await read('records/'+row.no+'/scenarios.json'))[mode],id=conf.id;
 const {file,def}=content.cases.get(id);
 assert.equal(digest(await readFile(file)),conf.case_sha256);
 const sid=uid(),s=await createSession({caseDef:def,settings,sessionId:sid,retry:false}),secret=uid();
 const log=[],records=[],choices=new Map();let revision=0,previous,screen,notice='',busy=false;
 function render(){
  const z=s.state;
  const add=(label,a)=>choices.set(uid(),{label,a});
  const decide=d=>{const q=def.decisions.find(c=>c.id===d);notice=options(q.prompt);
   for(const o of q.options)add(options(o.text),{type:'answer',decisionId:d,optionIds:[o.id]});};
  const get=(key,title)=>{
   const ordered=z.orders.some(o=>o.investigationId===key);
   if(!z.seen.some(k=>k.startsWith(key+'@')))add((ordered?'阅读':'调取')+title,{type:ordered?'read':'order',investigationId:key});
  };
  choices.clear();notice='';
  if(!z.started)add('开始本次核查',{type:'start'});
  else if(z.finished)notice='本次核查已结束，请听取教师反馈。';
  else if(revision>=20)notice='已达到本轮操作上限，请联系教师。';
  else if(z.phase==='assessment'){
   if(!z.asked.includes('presentation'))add('询问就诊经过',{type:'ask',itemId:'presentation'});
   if(!z.asked.includes('med-list'))add('询问完整用药清单',{type:'ask',itemId:'med-list'});
   if(!z.examined.includes('initial'))add('查看既往背景与初评',{type:'examine',findingId:'initial'});
   get('index-record','交接单');
   if(!choices.size){
    if(!Object.hasOwn(z.decisions,'verify'))decide('verify');
    else add('提交本轮判断',{type:'intervene',interventionId:def.interventions[0].id});
   }
  }else if(z.phase==='review'){
   get('procedure-record','手术记录');get('course-record','术后记录');
   if(!choices.size&&!Object.hasOwn(z.decisions,'scope'))decide('scope');
  }else if(z.phase==='pending'){
   if(!Object.hasOwn(z.decisions,'request'))decide('request');
   else if(!Object.hasOwn(z.decisions,'disposition'))decide('disposition');
  }
  if(!choices.size&&!notice)add('确认结束',{type:'finish'});
  screen={revision,minutes:z.clock,person:row.person,prompt:notice,observations:[...records],buttons:[...choices].map(([key,o])=>({key,label:o.label}))};
 }
 render();
 const service=createServer(async(req,res)=>{
  const send=(code,x)=>{res.writeHead(code,{'Cache-Control':'no-store','Content-Type':'application/json;charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(x))};
  if(req.headers.host!==host||req.headers.origin&&req.headers.origin!=='http://'+host)return send(403,{});
  if(req.url==='/'&&req.method==='GET'){res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'"});res.end(ui);return}
  if(req.url!=='/turn'||req.method!=='POST'||req.headers.authorization!=='Bearer '+secret)return send(403,{});
  let acquired=false;
  try{
   let body='';for await(const chunk of req){body+=chunk;if(body.length>512)return send(400,{})}
   const input=JSON.parse(body);
   if(!input||Array.isArray(input)||typeof input!=='object')return send(400,{});
   if(busy)return send(409,{});
   if(Object.keys(input).length===0)return send(200,screen);
   if(Object.keys(input).sort().join(',')!=='key,revision')return send(400,{});
   if(previous&&input.key===previous.key&&input.revision===previous.revision)return send(200,screen);
   const cmd=choices.get(input.key);
   if(input.revision!==revision||!cmd)return send(409,{});
   busy=acquired=true;
   const request={type:'clinical_action',action:{...cmd.a,by:'learner'}},t=new Date().toISOString();
   const before=digest(JSON.stringify(s.state));
   const events=await s.run(request);
   for(const m of events.map(e=>e.msg.event).filter(Boolean)){
    if(m.type==='history.asked')records.push(options(def.history.find(h=>h.id===m.itemId).answer));
    if(m.type==='exam.performed')records.push(options(def.exam.find(f=>f.id===m.findingId).finding));
    if(m.type==='result.read'&&s.state.seen.includes(m.key))records.push(options(def.investigations.find(x=>x.id===m.investigationId).results[m.phase].text));
   }
   revision++;previous=input;
   const entry={id:sid+'-'+revision,t,returned:new Date().toISOString(),request,before,after:digest(JSON.stringify(s.state)),events,assessment:assess(def,s.state)};
   log.push(entry);render();
   if(!test){await writeFile(join(logdir,String(revision)+'.json'),JSON.stringify(entry,null,2),{flag:'wx'})}
   send(200,screen);
  }catch(err){send(400,{})}finally{if(acquired)busy=false}
 });
 const logdir=join(root,'..','practice-'+sid);
 if(!test){await mkdir(logdir);await writeFile(join(logdir,'session.json'),JSON.stringify({sid,id,mode,case_sha256:conf.case_sha256,role:'teaching practice',protocol:await read('protocol.json')},null,2))}
 await new Promise(ok=>service.listen(0,'127.0.0.1',ok));
 const host='127.0.0.1:'+service.address().port,url='http://'+host+'/';
 if(!test){console.log('Open in a local learner browser: '+url+'#'+secret);console.log('Instructor logs: '+logdir);return}
 const turn=async (data,code=200,token=secret)=>{
  const v=await fetch(url+'turn',{method:'POST',headers:{Authorization:'Bearer '+token},body:JSON.stringify(data)});
  assert.equal(v.status,code);const a=await v.json();
  assert(!/"(rubric|correct|feedback|solution|provenance|score|debrief|safetyGates|caseId|scenario_id|run_id|optionIds|learner_view)"\s*:/.test(JSON.stringify(a)));
  if(code===200){
   assert.deepEqual(Object.keys(a).sort(),['buttons','minutes','observations','person','prompt','revision']);
   for(const button of a.buttons)assert.deepEqual(Object.keys(button).sort(),['key','label']);
   for(const [key,k] of [['index-record',2],['procedure-record',3],['course-record',4]])
    if(mode==='B'||!s.state.seen.some(m=>m.startsWith(key+'@')))assert(!JSON.stringify(a).includes(row.facts[k]),row.no+' early disclosure '+key);
   assert(!JSON.stringify(a).includes(row.title))
  }
  return a;
 };
 try{
  await turn({},403,uid());await turn({caseId:row.id},400);await turn({revision:0,key:uid()},409);
  for(const route of ['case.json','runs','index.json'])assert.equal((await fetch(url+route)).status,403);
  let state=await turn({}),stale;
  for(const action of conf.paths.find(p=>p.name==='reference').actions){
   const label=[...choices.entries()].find(([k,o])=>JSON.stringify(o.a)===JSON.stringify(action));
   assert(label,'Unavailable step '+action.type);
   const payload={key:label[0],revision:state.revision};
   assert(state.buttons.some(z=>z.key===payload.key));
   state=await turn(payload);
   if(!stale)stale=payload;
   if(state.revision===2)await turn(stale,409);
   assert.deepEqual(await turn(payload),state);
   assert.equal(log.length,state.revision);
  }
  assert(s.state.finished&&assess(def,s.state).score.percent===100);
  return {no:row.no,mode,steps:log.length,wrongSessionBlocked:true,rawContentBlocked:true,unknownAndStaleActionsBlocked:true,duplicateResponseStable:true,noFutureFactOrKeyLeak:true,finished:true};
 }finally{service.close();service.closeAllConnections();await s.close()}
}
if(test){
 const report=[];
 for(const row of rows)for(const mode of ['A','B'])report.push(await prepare(row,mode));
 await writeFile(process.argv[4],JSON.stringify({source:digest(await readFile(new URL(import.meta.url))),ui:digest(ui),checks:report},null,2),{flag:'wx'});
 console.log('HTTP checks',report.length)
}else{
 const row=rows.find(x=>x.no===process.argv[3]);assert(row&&['A','B'].includes(process.argv[4]));
 await prepare(row,process.argv[4]);
}
