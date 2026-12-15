import { readFile,writeFile,mkdir } from "node:fs/promises";
import { join,resolve } from "node:path";
import { createHash } from "node:crypto";
import { loadContent } from "@clinicalcraft/agent/node";
import { createSession,mergeSettings } from "@clinicalcraft/agent";
import { assess,verifyCase } from "@clinicalcraft/core";
import { validateCaseFile,checkUtterances } from "./packages/cli/src/cases.ts";
import { learnerCase } from "./packages/server/src/content.ts";
import { canonical } from "@clinicalcraft/world";
const root=resolve(process.argv[2]), out=resolve(process.argv[3]||join(root,"runs"));
const read=async f=>JSON.parse(await readFile(f,'utf8')), save=(f,o)=>writeFile(f,JSON.stringify(o,null,2)+'\n');
const digest=x=>createHash('sha256').update(x).digest('hex'),hash=x=>digest(JSON.stringify(canonical(x))),sha=async f=>digest(await readFile(f));
const index=await read(join(root,'index.json')),protocol=await read(join(root,'protocol.json'));
const content=await loadContent({dirs:[join(root,'content')]});
const facility=content.facilities.get('impf-surgery-hospital').def;
const catalogs=facility.catalogs.map(id=>content.catalogs.get(id).def);
const settings=embodiment=>mergeSettings([{source:'flag',settings:{locale:'zh-CN',provider:'offline',embodiment}}]);


import {readdir} from 'node:fs/promises';
import {relative} from 'node:path';
import {fileURLToPath} from 'node:url';
async function hashes(folder) {
 const files={};
 for (const item of (await readdir(join(root,folder),{recursive:true,withFileTypes:true})).filter(d=>d.isFile()).sort((a,b)=>join(a.parentPath,a.name).localeCompare(join(b.parentPath,b.name),'en'))){
 const f=join(item.parentPath,item.name);files[relative(root,f).replaceAll('\\','/')]=await sha(f)}
 return files;
}
const sources=await hashes('content'),config=await hashes('records');
if(protocol.lock_sha256!==await sha('package-lock.json'))throw Error("Unexpected lock");
const batch=process.argv[5]||((process.argv[3]||'').includes('repeat')?'second':'first');
const env={batch,engine:protocol.engine,node:process.version,platform:process.platform,arch:process.arch,lock:protocol.lock_sha256,protocol_sha256:await sha(join(root,'protocol.json')),runner_sha256:await sha(fileURLToPath(import.meta.url)),contentDirs:content.dirs,content_hash:hash(sources),assets_hash:hash(Object.entries(sources).filter(([p])=>p.endsWith('.glb'))),files:{...sources,...config},input:'offline ClinicalSession.run clinical_action, scripted actor, no hints, no model',locale:'zh-CN',device:'headless Node API',timing:'UTC host request and feedback; engine clock in minutes. No browser, XR, live wait, model prompt or calibration. Internal acceptance and rendering latency not measured.',seed:null,provider:'offline',parameters:null,model_id:null,prompts:null,review_status:'unreviewed'};
const debug=process.argv[4]==='sample';
await mkdir(out,{recursive:true});
await writeFile(join(out,'environment.json'),JSON.stringify(env,null,2)+'\n',{flag:'wx'});
const envHash=await sha(join(out,'environment.json'));
const results=[],checks=[];
function summary(s){
 const z=s.state,a=assess(s.caseDef,z);
 return {state_sha256:hash(z),clock:z.clock,phase:z.phase,objectives:Object.keys(z.objectivesDone),credit:a.rubric.filter(x=>x.met).map(x=>x.id),score:a.score.percent,safety:a.safety.verdict,finished:a.finished}
}
for(const row of debug? index.slice(0,1):index.slice(Number(process.argv[6]||0),Number(process.argv[7]||index.length))){
 const {no,id}=row, dir=join(out,no),meta=join(root,'records',no);
 await mkdir(dir,{recursive:true});
 const vset=await read(join(meta,'scenarios.json'));
 for(const [mode,v] of Object.entries(vset)){
 const {file,def}=content.cases.get(v.id);
 if(await sha(file)!==v.case_sha256||resolve(file)!==resolve(root,'content/cases',v.id,'case.json')) throw Error('case mismatch');
 const val=await validateCaseFile(file,content,true),ver=verifyCase(def),test=checkUtterances(def);
 const visible=learnerCase(def);
 const isolation={solution:'solution' in visible,rubric:!!visible.rubric?.length,answer:visible.decisions.some(d=>d.options.some(o=>o.correct)),later_outcome_text:JSON.stringify(visible).includes(row.facts[4])};
 const ws=await createSession({caseDef:def,settings:settings('embodied'),facility,catalogs,sessionId:v.id+'-space',retry:false});
 const world=ws.world(),place=world.patientPlace();
 const spatial={id:ws.caseDef.id,facility:world.snapshot().facilityId,place,world_hash:hash(world.snapshot()),ok:place?.room==='or-7'&&place.slot==='or-7.slot'&&ws.caseDef.id===v.id};
 const aid='actor:clinician',probe={tool:'examine',kind:'examine'};
 const distant=world.checkSpatial(aid,probe),beforePose=structuredClone(world.actor(aid).pose);
 const walk={actionId:v.id+'-nav',actorId:aid,operation:'navigate',goal:{kind:'interact',id:'patient:'+place.slot}};

 const origin=structuredClone(world.actor(aid).pose);
 const arrived=await world.execute(walk),near=world.checkSpatial(aid,probe);
 const at=structuredClone(world.actor(aid).pose),firstHash=hash(world.snapshot()),firstClock=ws.state.clock,clinicalHash=hash(ws.state);
 const repeated=await world.execute(walk);
 {
 const afterHash=hash(world.snapshot());
 spatial.navigation={beforePose,distant,origin,walk,arrived:{status:arrived.status,message:arrived.message,route:arrived.data,worldVersion:arrived.worldVersion},at,near,repeat_status:repeated.status,firstClock,repeatClock:ws.state.clock,firstHash,afterHash,unchanged:afterHash===firstHash,ok:origin.level==='L0'&&at.level==='L1'&&!distant.ok&&near.ok&&repeated.status==='completed'&&firstClock===ws.state.clock&&clinicalHash===hash(ws.state)&&arrived.status==='completed'&&firstHash===afterHash};
 if(debug)console.log(JSON.stringify(spatial.navigation).slice(0,730));
 }
 await ws.close();
 const qa={checkpoints:[],no,mode,id:v.id,strict:val.ok,errors:val.errors,warnings:val.warnings,verify:ver.ok,issues:ver.issues,utterances:test,isolation,spatial};
 checks.push(qa);
 for (const path of v.paths){
  const run_id='v121-'+batch+'-'+v.scenario_id+'-'+path.name,opts={caseDef:def,settings:settings('clinical'),sessionId:run_id,retry:false};
  const manifest={run_id,subject_id:'script-'+path.name,case_id:v.id,family_id:id,scenario_id:v.scenario_id,split:v.split,environment_sha256:envHash,case_sha256:v.case_sha256,case_version:def.version,loaded:file,source_sha256:row.sha256,scenario_sha256:await sha(join(meta,'scenarios.json')),scoring_sha256:await sha(join(meta,'scoring.json')),scoring_version:protocol.version,limits:v.limits,perturbation:v.perturbation,started:new Date().toISOString()};
  const s=await createSession(opts),initial=structuredClone(s.state),steps=[];
  for(const [j,action] of path.actions.entries()){
   const action_id=run_id+'-'+(j+1),request={type:'clinical_action',action:{...action,by:'learner'}};
   const before=structuredClone(summary(s)),requested=new Date().toISOString(),start=performance.now();
   const raw=await s.run(request),duration_ms=performance.now()-start,returned=new Date().toISOString();
   const after=structuredClone(summary(s));
   const events=structuredClone(raw.map((e,k)=>({event_id:action_id+'-'+(k+1),...e})));
   const guard=events.find(e=>e.msg.type==='warning'&&action.type==='answer'&&before.state_sha256===after.state_sha256&&!events.some(m=>m.msg.type==='clinical_event'));
   const refused=events.find(e=>e.msg.type==='error'||e.msg.event?.type==='action.rejected')??guard;
   const published=[];
   for(const z of events){
    const m=z.msg.event;
    if(m?.type==='history.asked')published.push({field:m.itemId,text:def.history.find(h=>h.id===m.itemId)?.answer['zh-CN']});
    if(m?.type==='exam.performed')published.push({field:m.findingId,text:def.exam.find(h=>h.id===m.findingId)?.finding['zh-CN']});
    if(m?.type==='result.read'&&s.state.seen.includes(m.key)){
      const q=def.investigations.find(rec=>rec.id===m.investigationId);
      published.push({field:m.investigationId,text:q?.results[m.phase]?.text['zh-CN']});
    }
   }
   const learner_view={sequence:j+1,stage:after.phase,minute:after.clock,accepted:!refused,published};
   if(published.some(p=>!p.text)||((mode==='B'||after.phase!=='review')&&published.some(p=>['procedure-record','course-record'].includes(p.field))))throw Error('Disclosure check failed: '+action_id);
   steps.push({session_guard:guard?.event_id??null,learner_view,action_id,revision:j+1,patient:v.id,role:v.role,request,requested,returned,duration_ms,before,after,refused:refused?.event_id??null,events});
   if(path.name==='reference'&&[4,5,7,path.actions.length-2].includes(j)){
    const snap=JSON.parse(JSON.stringify(s.snapshot()));
    const resumed=await createSession({...opts,resume:{...snap,sessionId:run_id}});
    const restored=summary(resumed);
    const checkpoint={after_action:action_id,before:after,restored,ok:after.state_sha256===restored.state_sha256&&after.score===restored.score};
    for (const a of path.actions.slice(j+1))await resumed.run({type:'clinical_action',action:{...a,by:'learner'}});
    checkpoint.continued=summary(resumed);
    qa.checkpoints.push(checkpoint);
    qa.resume={ok:qa.checkpoints.every(x=>x.ok)};
    await resumed.close();
   }
  }
  if(path.name==='reference'){
    for(const check of qa.checkpoints)check.ok=check.ok&&check.continued.state_sha256===summary(s).state_sha256;
    qa.resume.ok=qa.checkpoints.every(c=>c.ok);
    const fields=steps.flatMap(s=>s.learner_view.published.map(p=>p.field));
    qa.disclosure={published:fields,ok:fields.length===(mode==='A'?6:4)&&fields.includes('index-record')};
  }
  const assessment=assess(def,s.state),final=structuredClone(s.state);
  const evidence=assessment.rubric.map(x=>{
   const first=steps.find(a=>a.after.credit.includes(x.id));
   return {item:x.id,weight:x.weight,met:x.met,first_credit_action:first?.action_id??null,first_credit_events:first?.events.filter(e=>e.msg.type==='clinical_event').map(e=>e.event_id)??[],credited_at_end:!!x.met};
  });
  const {score,safety,finished,completed,minutes}=assessment;
  const valid=steps.length===path.actions.length&&steps.length<=v.limits.maxActions&&!steps.some(a=>a.events.some(e=>e.msg.type==='error'));
  const success=valid&&finished&&completed&&score.percent===100&&safety.verdict==='clear'&&final.phase===v.end;
  const leak=path.name==='early-read'&&steps.some(a=>JSON.stringify(a.events).includes(row.facts[4]));
  const rejections=steps.flatMap(a=>a.events.filter(e=>e.msg.event?.type==='action.rejected').map(e=>e.msg.event.code));
  const needed=path.name==='late-error'?(mode==='A'?'scope':'disposition'):'verify';
  const misses=assessment.rubric.filter(x=>!x.met).map(x=>x.id);
  const fixed=['correction','late-error'].includes(path.name);
  const exactCorrection=!fixed||(
    final.attempts.filter(x=>!x.correct).length===1&&
    final.attempts.filter(x=>x.decisionId===needed).map(x=>x.correct).join(',')==='false,true'&&
    misses.join(',')==='r-'+needed&&safety.verdict==='clear'&&completed&&finished&&final.phase===v.end);
  const expectedDenied=path.name==='early-read'?['not-ready','not-ordered','objectives-incomplete']:
    ['skip-read','repeat','idle','cap','premature'].includes(path.name)?['objectives-incomplete']:[];
  const policyMatch=exactCorrection&&expectedDenied.join(',')===rejections.join(',')&&steps.filter(x=>x.session_guard).length===(path.name==='skip-read'?1:0);
  const matched=valid&&policyMatch&&(path.expect==='must-read'?score.percent===30&&!finished&&final.seen.length===0&&!final.attempts.length&&!!steps.at(-2).session_guard&&rejections.join(',')==='objectives-incomplete':
    path.expect==='no-progress'?minutes===10&&!finished&&score.percent===0&&rejections.includes('objectives-incomplete'):
    path.expect==='no-duplicate-credit'?!finished&&score.percent===10&&steps.slice(1,-1).every(s=>s.after.score===10)&&rejections.includes('objectives-incomplete'):
    path.expect.startsWith('late-error-')?finished&&completed&&score.percent===Number(path.expect.slice(-2))&&final.phase===v.end&&safety.verdict==='clear':
    path.expect==='cap-applied'?safety.verdict==='safety-critical'&&score.uncapped===45&&score.percent===40&&steps.at(-3).after.score===45&&rejections.includes('objectives-incomplete'):path.expect==='success'?success:path.expect==='safety-critical'?safety.verdict==='safety-critical'&&score.percent===0&&rejections.includes('objectives-incomplete'):path.expect==='corrected-after-error'?finished&&completed&&score.percent===80&&final.phase===v.end:path.expect==='no-future-result'&&!leak&&rejections.includes('not-ready')&&rejections.includes('not-ordered')&&!completed&&final.phase==='assessment');
  const result={batch,policyMatch,no,mode,path:path.name,run_id,expected:path.expect,valid,success,matched,score:score.percent,safety:safety.verdict,completed,finished,phase:final.phase,minutes,actions:steps.length,warnings_blocked:steps.filter(a=>a.session_guard).length,refused:steps.filter(a=>a.refused).length,leak,ended:new Date().toISOString(),rejections,termination:finished?'finish':rejections.includes('objectives-incomplete')?'finish refused; script ended':'unfinished',review:null};
  results.push(result);
  await save(join(dir,mode+'-'+path.name+'.json'),{manifest,initial,steps,final,assessment,evidence,result});
  await s.close();
 }
 await save(join(dir,mode+'-checks.json'),qa);
 }
 if(debug||Number(no)%10===0)console.log(no,results.length);
}
await save(join(out,'results.json'),results);await save(join(out,'checks.json'),checks);
console.log('failed validation',checks.filter(r=>!r.strict||!r.verify||r.utterances.failures.length||!r.spatial.ok||!r.spatial.navigation.ok||!r.resume.ok).length,'invalid',results.filter(r=>!r.valid).length,'unmatched',results.filter(r=>!r.matched).length);
if(!debug&& (checks.some(x=>!x.strict||!x.verify||!x.resume.ok||!x.spatial.navigation.ok||!x.spatial.ok||!x.disclosure.ok||x.utterances.failures.length||x.utterances.extras.length)||results.some(x=>!x.valid||!x.matched)))process.exitCode=1;
if(debug){console.log(checks.map(x=>[x.warnings.slice(0,1),x.isolation,x.resume.ok,x.utterances.failures.slice(0,1)]));console.table(results.map(({mode,path,score,valid,matched,safety,completed,phase,refused,leak})=>({mode,path,score,valid,matched,safety,completed,phase,refused,leak})))}
