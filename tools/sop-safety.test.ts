/** Negative controls for all generated SOP cases. Copied into ClinicalCraft core by tools/check.sh.
 * F02 (relative antibiotic timing) remains open on the current pin. Do not treat it as a passed test.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseCase, createSession, reduce, assess, verifyCase, type CaseDefinition, type ClinicalAction } from "@clinicalcraft/core";
const dir=join(process.env.SURGERYCRAFT_ROOT ?? "", "content","cases");
const cases=readdirSync(dir).sort().flatMap(name=>{
 const raw=JSON.parse(readFileSync(join(dir,name,"case.json"),"utf8"));
 if(raw.extensions?.collection!=="surgerycraft-sop")return [];
 const p=parseCase(raw);if(!p.ok)throw new Error(JSON.stringify(p.issues));
 return [{n:raw.extensions.datasetNumber,c:p.value,first:raw.extensions.sop.steps[0]}];
});
const is=(a:ClinicalAction,id:string)=>a.type==="intervene"&&a.interventionId===id;
const iv=(id:string):ClinicalAction=>({type:"intervene",interventionId:id});
const acts=(c:CaseDefinition)=>c.solution as ClinicalAction[];
const skip=(c:CaseDefinition,id:string)=>acts(c).filter(a=>!is(a,id));
const insert=(xs:ClinicalAction[],idx:number,x:ClinicalAction)=>[...xs.slice(0,idx),x,...xs.slice(idx)];
const early=(xs:ClinicalAction[],x:ClinicalAction)=>insert(xs,xs.findIndex(a=>a.type==="start")+1,x);
const before=(xs:ClinicalAction[],id:string,x:ClinicalAction)=>{const i=xs.findIndex(a=>is(a,id));expect(i).toBeGreaterThanOrEqual(0);return insert(xs,i,x);};
function run(c:CaseDefinition,xs:ClinicalAction[]){
 let s=createSession(c);for(const a of xs)s=reduce(c,s,a).state;
 const a=assess(c,s);
 const records=(id:string)=>s.interventions.filter(r=>r.interventionId===id);
 return {s,a,records,good:(id:string)=>records(id).some(r=>r.appropriateness==="indicated"),bad:(id:string)=>records(id).some(r=>r.appropriateness==="contraindicated"),rub:(id:string)=>a.rubric.find(r=>r.id===id)?.met};
}
function unsafe(r:ReturnType<typeof run>,finish=false){
 expect(r.s.finished).toBe(finish);expect(r.a.safety.verdict).not.toBe("clear");expect(r.a.score.percent).toBeLessThan(100);
}
const unknown=cases.filter(({c})=>acts(c).some(a=>is(a,"unknowns-precautions")));
const abx=cases.filter(({c})=>acts(c).some(a=>is(a,"antibiotic")));
describe("SOP safety negative controls (pinned engine)",()=>{
 it("exactly 89 SOP cases and 89 clean reference paths",()=>{
  expect(cases.map(x=>x.n).sort((a,b)=>a-b)).toEqual(Array.from({length:90},(_,i)=>i+61).filter(n=>n!==126));
  for(const {c} of cases){const v=verifyCase(c);expect(v.ok,c.id).toBe(true);expect(v.assessment.score.percent,c.id).toBe(100);expect(v.assessment.safety.verdict,c.id).toBe("clear");}
 });
 it("F01 missing unknown precautions never validates Sign In",()=>{
  expect(unknown).toHaveLength(89);
  for(const {c} of unknown){const r=run(c,skip(c,"unknowns-precautions"));unsafe(r);expect(r.records("unknowns-precautions")).toHaveLength(0);expect(r.good("sign-in"),c.id).toBe(false);expect(r.bad("sign-in"),c.id).toBe(true);}
 });
 it("F03 an out-of-order operative attempt keeps the safety gate and cap",()=>{
  for(const {c,first} of cases){const r=run(c,before(acts(c),"time-out",iv(first)));unsafe(r,true);expect(r.rub("r-sop-order"),c.id).toBe(false);expect(r.a.safety.gates.some(g=>g.id==="g-sop-order"),c.id).toBe(true);expect(r.a.score.percent,c.id).toBeLessThanOrEqual(60);}
 });
 it("F07 contraindicated antibiotic cannot satisfy Time Out",()=>{
  expect(abx).toHaveLength(69);
  for(const {c} of abx){const r=run(c,early(skip(c,"antibiotic"),iv("antibiotic")));unsafe(r);expect(r.bad("antibiotic"),c.id).toBe(true);expect(r.good("time-out"),c.id).toBe(false);expect(r.a.safety.gates.some(g=>g.id==="g-antibiotic-contraindicated"),c.id).toBe(true);}
 });
 it("F08 early unknown precautions earn no credit and cannot validate Sign In",()=>{
  for(const {c} of unknown){const r=run(c,early(skip(c,"unknowns-precautions"),iv("unknowns-precautions")));unsafe(r);expect(r.bad("unknowns-precautions"),c.id).toBe(true);expect(r.good("unknowns-precautions"),c.id).toBe(false);expect(r.rub("r-unknowns"),c.id).toBe(false);expect(r.good("sign-in"),c.id).toBe(false);}
 });
 it("invalid checklist attempt can be retried after prerequisites",()=>{
  for(const {c} of unknown){const r=run(c,early(acts(c),iv("unknowns-precautions")));expect(r.good("unknowns-precautions"),c.id).toBe(true);expect(r.bad("unknowns-precautions"),c.id).toBe(true);expect(r.good("sign-in"),c.id).toBe(true);}
 });
 it.todo("F02 relative antibiotic timing requires clinical policy and expiry/recovery review (issue #23)");
});
