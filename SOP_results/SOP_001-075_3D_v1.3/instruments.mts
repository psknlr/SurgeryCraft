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
const catalogs=structuredClone(facility.catalogs.map(id=>content.catalogs.get(id).def));
const adapter=catalogs.flatMap(x=>x.equipment).find(x=>x.id==='sc-endo-dissector');
adapter.behavior.operations.dissect.name={'zh-CN':'模拟腔镜分离动作（无组织反馈）',en:'Generic simulated instrument activation, no tissue effect'};
const settings=mergeSettings([{source:'flag',settings:{locale:'zh-CN',provider:'offline',embodiment:'embodied'}}]);

import {fileURLToPath} from 'node:url';
const profiles=await read(join(out,'program.json'));
const fingerprint=await sha(fileURLToPath(import.meta.url));
const actorId='actor:clinician',prefix='eq:or-7.',patient='patient:or-7.slot';
const logs=join(out,'runs');
await mkdir(logs,{recursive:true});
const idOf=id=>id==='patient'?patient:prefix+id;
async function openWorld(row,trial) {
 const profile=profiles.cases[row.no], spec=profiles.tools[profile.type],t=spec.slot,tool=idOf(t),sessionId='spatial-13-'+row.no+'-'+trial;
 const f=structuredClone(facility);
 function set(slot,type){
  const p=f.placements.find(v=>v.id==='or-7.'+slot);
  if(p.type!==type){
   const e=catalogs.flatMap(c=>c.equipment).find(v=>v.id===type);
   p.type=type;p.label=e.name;
  }
 }
 set(t,profile.type);
 const tower=profile.type==='sc-thoracoscope';
 if(tower){set('lap-tower','sc-thoracoscopy-tower');f.placements.find(p=>p.id==='or-7.lap-tower').state='off'}
 const source=content.cases.get(row.id);
 if(await sha(source.file)!==profile.caseHash)throw Error('Wrong case');
 const s=await createSession({caseDef:source.def,facility:f,catalogs,settings,sessionId,retry:false}),w=s.world();
 if(w.patientPlace().slot!=='or-7.slot'||s.caseDef.id!==row.id)throw Error('binding');
 const readState=()=>{
   const snap=w.snapshot(),obj=snap.entities[tool]??{};
   return {worldHash:hash(snap),revision:snap.version,clock:s.state.clock,pose:structuredClone(w.actor(actorId).pose),holding:[...w.actor(actorId).holding],toolState:obj.state??w.stateOf(tool),heldBy:obj.heldBy??null,tower:tower?w.stateOf(idOf('lap-tower')):null,handCleanUntil:w.actor(actorId).handsCleanUntil};
 };
 const log={sessionId,caseId:row.id,source:row.sha256,caseHash:profile.caseHash,profile,tool,trial,engine:protocol.engine,lock:protocol.lock_sha256,contentDirs:content.dirs,facilityHash:hash(f),catalogs:hash(catalogs),programHash:await sha(join(out,'program.json')),runner:fingerprint,patient,place:w.patientPlace(),started:new Date().toISOString(),initial:readState(),steps:[]};
 async function act(op,target=t,goal=null,id=null){
  const actionId=id||sessionId+'-'+(log.steps.length+1);
  const request={operation:op,actorId,actionId,...(goal?{goal}:{targetId:idOf(target)})};
  const before=readState(),at=new Date().toISOString(),raw=await s.run({type:'world_action',request});
  const result=raw.find(a=>a.msg.type==='world_action_result'&&a.msg.result.actionId===actionId)?.msg.result;
  if(!result)throw Error(op+JSON.stringify(raw).slice(0,270));
  const step={request,at,finished:new Date().toISOString(),before,result:structuredClone(result),after:readState()};
  log.steps.push(step);
  if(process.argv[4]==='debug')console.log(op,result.status,result.errorCode||'',step.after.toolState,result.message.slice(0,42));
  return step;
 }
 const plan=[['approach','sanitizer'],['wash_hands','sanitizer'],...['gown','gloves'].flatMap(id=>[['approach',id],['pick_up',id],['equip',id]]),...(tower?[['approach','lap-tower'],['power_on','lap-tower'],['white_balance','lap-tower']]:[]),['approach',t],['pick_up',t],['approach','patient'],...spec.ops.map(op=>[op,t]),['put_down',t]];
 return {s,w,tool,log,t,act,plan,readState,spec};
}
async function run(row){
 const {s,w,tool,log,t,act,plan,readState,spec}=await openWorld(row,'test');
 try{
  const remote=await act('pick_up');
  const invalid=await act(spec.ops[0]);
  let duplicate=null;
  for(const [op,target] of plan){
   let result=await act(op,target);
   if(result.result.status==='failed'&&result.result.hint&&['NOT_IN_RANGE','NOT_VISIBLE'].includes(result.result.errorCode)){
    await act('navigate',null,result.result.hint.goal);result=await act(op,target);
   }
   if(result.result.status!=='completed')break;
   if(op==='pick_up'&&target===t){
    const again=await act(op,target,null,result.request.actionId);
    duplicate=again.after.worldHash===result.after.worldHash&&again.after.clock===result.after.clock&&again.result.status==='completed'&&again.after.holding.filter(k=>k===tool).length===1;
   }
  }
  const final=readState(),ok=op=>log.steps.some(x=>x.result.status==='completed'&&x.request.operation===op&&x.request.targetId===tool);
  log.final=final;log.finished=new Date().toISOString();
  log.checks={remoteDenied:remote.result.status==='failed'&&remote.result.errorCode==='NOT_IN_RANGE'&&remote.before.toolState===remote.after.toolState&&!remote.after.heldBy&&remote.after.holding.length===0&&remote.after.clock===remote.before.clock,unheldDenied:invalid.result.status==='failed'&&!invalid.after.heldBy&&invalid.before.toolState===invalid.after.toolState,oneHolder:duplicate,usage:spec.ops.every(ok),putDown:ok('put_down')&&!final.holding.includes(tool)&&!final.heldBy,finalState:final.toolState===spec.end};
  log.passed=Object.values(log.checks).every(Boolean);
  await save(join(logs,row.no+'.json'),log);
  if(!log.passed)console.log(row.no,log.checks);
  return log.passed;
 }finally{await s.close()}
}
if(process.argv[4]==='serve'){
 const {createServer}=await import('node:http'),{randomUUID}=await import('node:crypto');
 const token=randomUUID();let current=null,busy=false,revision=0,lastKey='',last=null;
 const logdir=join(out,'..','practice-logs');await mkdir(logdir,{recursive:true});
 const ui=await readFile(join(out,'复核工作台.html'));
 const server=createServer(async(req,res)=>{
  const send=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body))};
  if(req.headers.host!==host||req.headers.origin&&req.headers.origin!=='http://'+host)return send(403,{});
  if(req.method==='GET'&&req.url==='/'){res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});res.end(ui);return}
  if(req.method!=='POST'||req.url!=='/op'||req.headers.authorization!=='Bearer '+token)return send(403,{});
  let acquired=false;
  try{
   let buf='';for await(const b of req){buf+=b;if(buf.length>512)return send(400,{})}
   const q=JSON.parse(buf);
   if(busy)return send(409,{});
   if(typeof q.uid!=='string'||!q.uid)return send(400,{});
   if(q.uid===lastKey)return send(200,last);
   busy=acquired=true;
   const row=index.find(r=>r.no===q.no);
   if(!row)return send(400,{});
   if(q.step==='start'){
    if(current)await current.s.close();
    current=await openWorld(row,'practice-'+randomUUID());revision=0;
   }else{
    if(!current||q.run!==current.log.sessionId||q.revision!==revision||row.id!==current.log.caseId)return send(409,{});
    if(revision>=80)return send(400,{});
    if(q.step==='adjust'){
     const goal=current.log.steps.at(-1)?.result.hint?.goal;if(!goal)return send(400,{});
     await current.act('navigate',null,goal);
    }else{
     if(!Number.isInteger(q.step)||!current.plan[q.step])return send(400,{});
     await current.act(...current.plan[q.step]);
    }
    revision++;
   }
   const {log,plan,readState}=current;
   const step=log.steps.at(-1);
   log.final=readState();
   await save(join(logdir,log.sessionId+'.json'),log);
   last={plan,revision,run:log.sessionId,state:log.final,adjust:!!step?.result.hint?.goal,feedback:step?{status:step.result.status,msg:step.result.message}:null};lastKey=q.uid;send(200,last)
  }catch(error){console.error(error.message);send(500,{})}finally{if(acquired)busy=false}
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const host='127.0.0.1:'+server.address().port;
 console.log('Open http://'+host+'/#'+token);console.log('Logs',logdir);
}else if(process.argv[4]==='live'){
 const row=index[Number(process.argv[5])-1];if(!row)throw Error('Select case number 1 to 75');
 const cli=(await import('node:readline/promises')).createInterface({input:process.stdin,output:process.stdout});
 const {s,w,t,log,plan,act,readState}=await openWorld(row,'practice-'+Date.now());
 const choices=[...plan,['put_down',t]];
 console.log(row.no,row.title,'OR7 · 仅为教学器械状态演练，无患者组织作用');
 console.log(plan.map(([op,id],i)=>(i+1)+' '+op+' '+id).join('\\n'));
 let n=0,last=null;
 try{
  while(log.steps.length<80){
   const text=(await cli.question('Enter 执行下一项 '+(n+1)+' / 输入步骤号尝试其他动作 / q 结束：')).trim();
   if(text==='q')break;
   const k=text===''?n:Number(text)-1;
   if(!plan[k])continue;
   const [op,id]=plan[k];let answer=await act(op,id);
   console.log(answer.result.status,answer.result.message);
   if(answer.result.hint?.goal&&['NOT_IN_RANGE','NOT_VISIBLE'].includes(answer.result.errorCode)){
     const walk=await act('navigate',null,answer.result.hint.goal);
     console.log('按引擎提示调整位置',walk.result.message,'请再次选择该项');
   }
   console.log('器械',readState().toolState,'持有',readState().holding);
   if(answer.result.status==='completed'&&k===n)n++;
   if(n===plan.length)break;
  }
 }finally{
  log.final=readState();log.finished=new Date().toISOString();
  const dir=join(out,'..','practice-logs');await mkdir(dir,{recursive:true});
  const file=join(dir,log.sessionId+'.json');await save(file,log);console.log(file);cli.close();await s.close();
 }
}else{
let fail=0;
for(const row of process.argv[4]==='debug'?index.filter(r=>process.argv.slice(5).includes(r.no)):index.slice(Number(process.argv[4]||0),Number(process.argv[5]||75)))if(!await run(row))fail++;
if(fail)process.exitCode=1;

}
