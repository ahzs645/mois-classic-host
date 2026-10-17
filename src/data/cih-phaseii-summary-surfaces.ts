import {chartSession} from './chartSession'
import {createStore} from './sessionStore'
import {isPhaseIICompositions} from './cih-phaseii-compositions'
import {carePlanSnapshotText,type CarePlanRow} from './carePlanRows'
import type {ChartPatient} from './patient-context'
import type {PrintContext} from './printPages'
import type {Med} from '../screens/medication-model'
import {clinicalSummaryPage} from './printPagesChart'
import {cihHealthIssueRecords} from './cih-health-issues'

/**17538410 original2016 script: Tear Off is a separate view of the current
 * same-chart Care Plan, never a newly filed clinical snapshot or PDF. */
export const phaseIISummarySurfaces=createStore(()=>({chart:'',text:'',rows:'',closed:false,snapshots:0}))
export function openPhaseIITearOff(patient:ChartPatient,rows:CarePlanRow[]){return isPhaseIICompositions(patient.chart)&&openCurrentCarePlanTearOff(patient,rows)}
/** Actual current Care Plan view, with same-chart provenance; no saved snapshot. */
export function openCurrentCarePlanTearOff(patient:ChartPatient,rows:CarePlanRow[]){
 if(!patient.chart||rows.some(row=>row.sourceChart&&row.sourceChart!==patient.chart))return false
 const text=carePlanSnapshotText(rows,patient,'2026.09.18',[])
 phaseIISummarySurfaces.set({chart:patient.chart,text,rows:JSON.stringify(rows),closed:false,snapshots:chartSession(patient.chart).snapshots.length});return true
}
export function closeCurrentCarePlanTearOff(chart:string){const s=phaseIISummarySurfaces.get();if(!chart||s.chart!==chart||!s.text)return false;phaseIISummarySurfaces.set({...s,closed:true});return true}
export function closePhaseIITearOff(chart:string){return isPhaseIICompositions(chart)&&closeCurrentCarePlanTearOff(chart)}
export function phaseIITearOffOutcomes(chart:string,rows?:CarePlanRow[]):Record<string,boolean>{if(!isPhaseIICompositions(chart))return{};const s=phaseIISummarySurfaces.get(),same=s.chart===chart&&!!s.text&&(!rows||s.rows===JSON.stringify(rows));return {cihPhaseIITearOffActualRows:same,cihPhaseIITearOffClosed:same&&s.closed,cihPhaseIITearOffClinicalSnapshotCreated:same&&chartSession(chart).snapshots.length>s.snapshots}}
/** Preserve the native summary's complete section layout. Replace only its
 * Problem and LTM projections with actual saved same-chart session records;
 * no template/example chart rows or inferred clinical payload is introduced. */
export function phaseIIClinicalSummaryPage(ctx:PrintContext,meds:Med[]):string|null{
 if(!isPhaseIICompositions(ctx.patient.chart))return null
 const base=clinicalSummaryPage(ctx),issues=cihHealthIssueRecords(ctx.data,ctx.patient.chart).filter(r=>r.str_sensitive!=='Y'),ltm=meds.filter(r=>!r.voided&&r.record?.str_sensitive!=='Y')
 const section=(name:string,head:string,rows:string[])=>['%S%'+name,'%U%'+head,...(rows.length?rows:['  (none)'])].join('\n')
 return base.replace(/%S%PROBLEMS\n[\s\S]*?(?=\n%S%|$)/,section('PROBLEMS','START      RESOLVE     PROBLEM',issues.map(r=>[r.dtm_start??'',r.dtm_resolve??'',r.str_problem_name??''].join('    ')))).replace(/%S%LONG TERM MEDICATIONS\n[\s\S]*?(?=\n%S%|$)/,section('LONG TERM MEDICATIONS','START      MEDICATION                                          DOSE / FREQUENCY',ltm.map(r=>[r.order,r.med,r.dose].join('    '))))
}
export function phaseIIClinicalSummaryOutcomes(ctx:PrintContext,meds:Med[],page:string,printAttempted:boolean):Record<string,boolean>{if(!isPhaseIICompositions(ctx.patient.chart))return{};const expected=phaseIIClinicalSummaryPage(ctx,meds);return{cihPhaseIIClinicalSummaryActualRows:!!expected&&page===expected&&page.includes('BREAST CANCER')&&page.includes('RAMIPRIL 5MG CAPSULE')&&page.includes('5 MG ORAL DAILY'),cihPhaseIIClinicalSummaryNotPrinted:!printAttempted}}
