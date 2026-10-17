import type {MoisRecord} from './charts'
import type {FlowSheetElement} from './flowSheets'
import {root40CcmKind,root40GivenF4,root40CcmOutcomes} from './cih-root40-handoff-source'
import {ROOT40_DOWNTIME_SYMPTOMS,ROOT40_OLD_ROLES} from './cih-root40-handoff-contract'
import {censusInitialEncounterSession} from './cih-census-encounters'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import {cihOrders} from './cih-order-records'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import {cihWorkspaceSession} from './cih-workspace-session'
import {workspaceStore} from './workspaceStore'
export const ROOT40_HHM_ORDER={code:'PH14',description:'DAILY MONITOR HHM'}
export const ROOT40_HHM_TEMPLATE='HHM REFERRAL NOTES TEMPLATE'
export const ROOT40_HHM_TEMPLATE_DRAFT=ROOT40_HHM_TEMPLATE+'\nINCOMPLETE — only supplied administrative metadata; clinical referral answers are unprovided.'
export const ROOT40_HHM_ENROLLED_NOTE='Client signed up for HHM'
export const ROOT40_HHM_OFFICE_NOTE='Provided fictional administrative follow-up: external enrollment and completed phone confirmation were supplied by the responsible team; no Telus operation was performed in MOIS.'
export const ROOT40_CRF_TASK='COVID-19 CRF'
/**Exact source prose uses a space between COVID and19 here, unlike CRF.*/
export const ROOT40_CLOSED_TASK='COVID 19: CASE CLOSED'
export const ROOT40_EPI_TASK='QUERY EPI-LINKED CASE- REVIEW WITH MHO'
export const ROOT40_VC_TASKS=[{kind:'swab',title:'PPH REQUEST – REQ FOR COVID SWAB + Prince George + OBK'},{kind:'saline',title:'PPH REQUEST – REQ FOR COVID SALINE+ Prince George + OBK'},{kind:'assessment',title:'PPH REQUREST – COVID ASSESSMENT'}] as const
export const root40HhmOrderChoices=(chart:string,request:boolean)=>root40CcmKind(chart)&&request?[ROOT40_HHM_ORDER]:undefined
export function root40FlowMeasures(chart:string):MoisRecord[]{if(!root40CcmKind(chart))return[];const session=censusInitialEncounterSession(chart);return(session?.measureRows??[]).filter(r=>r.chart===chart&&session?.saved.some(e=>e.id===r.encounter)&&r.collectorNote?.startsWith('Source70472831 Case/Contact Wordv5 literal field;')).map(r=>({id_measure:r.id,id_encounter:r.encounter,str_code:r.code,str_description:r.test,str_value:r.value,str_units:r.units,str_abnormal:r.flag==='-'?'':r.flag,dtm_collect_date:r.collected,str_collector_note:r.collectorNote}))}
/**Only dated literal labels, no invented vendor TestIDs or clinical grouping.*/
export const ROOT40_COVID_FLOW_ELEMENTS:FlowSheetElement[]=ROOT40_DOWNTIME_SYMPTOMS.map(label=>({kind:'measure',label,match:new RegExp('^'+[...label].map(char=>char.charCodeAt(0).toString(16).padStart(4,'0')).map(code=>'\\u'+code).join('')+'$','i')}))
export function root40OojOutcomes(chart:string):Record<string,boolean>{if(!root40CcmKind(chart))return{};const rows=cihRows(chart,'connection',[],true),saved=cihGroupSaved(chart,'connection'),record=rows.find(r=>r.str_connection_type==='OOJ'&&r.str_provider_source==='Provider (EXT)'&&r.str_provider==='Public Health'&&r.cih_lookup_selected==='Y'&&r.dtm_start==='2026.09.18');return{cihRoot40OojConnectionSaved:saved&&!!record&&!record.dtm_end&&record.str_include_demo==='Y',cihRoot40OojReturnRetained:saved&&!!record&&record.dtm_end==='2026.09.20'&&record.str_include_demo==='N'}}
export function root40HhmOrder(chart:string){if(!root40CcmKind(chart))return;return cihOrders(null,chart).find(r=>r.id_chart===chart&&r.cih_source_page==='70456564'&&r.str_code==='PH14'&&r.str_description===ROOT40_HHM_ORDER.description&&r.str_performed_by===ROOT40_OLD_ROLES.omt&&r.str_assignedto===ROOT40_OLD_ROLES.admin&&r.cih_workflow_profile==='Y')}
export function root40CcmComplementOutcomes(chart:string):Record<string,boolean|number>{if(!root40CcmKind(chart))return{};const order=root40HhmOrder(chart),session=censusInitialEncounterSession(chart),notes=Object.values(session?.notes??{}).flat(),actualTask=(title:string,team?:string,user?:string,blankDetail=false)=>workspaceStore.get().tasks.some(t=>t.chart===chart&&t.task===title&&(!team||t.team===team)&&(!user||t.user===user)&&(!blankDetail||t.detail==='')&&session?.saved.some(e=>t.linkedTo==='Encounter - record id: '+e.id));return{cihRoot40CapturedWorkflowSaved:root40CapturedSourceWorkflowSaved(chart),...root40OojOutcomes(chart),cihRoot40HhmPh14Saved:!!order&&order.str_status==='IN PROCESS',cihRoot40HhmReferralTitleDraft:!!order&&order.str_note===ROOT40_HHM_TEMPLATE_DRAFT,cihRoot40HhmGivenCompletionSaved:!!order&&order.str_status==='COMPLETED',cihRoot40HhmOfficeNoteSaved:!!order&&cihOrderWorkflowChildren(chart,order.id_order??'').notes.some(n=>n.note===ROOT40_HHM_OFFICE_NOTE),cihRoot40HhmWorkspaceDoneSaved:!!order&&order.str_status==='COMPLETED'&&Object.entries(cihWorkspaceSession.get().baskets).some(([scope,keys])=>scope.startsWith('ws-orders|')&&keys.includes('cih-workflow-order-'+order.id_order)),cihRoot40HhmGivenEnrolledNoteSaved:notes.some(n=>n.complete&&n.text===ROOT40_HHM_ENROLLED_NOTE),cihRoot40ClericalCrfTaskSaved:actualTask(ROOT40_CRF_TASK,'CD UNIT CLERICAL'),cihRoot40ClericalClosureTaskSaved:actualTask(ROOT40_CLOSED_TASK,'CD UNIT CLERICAL'),cihRoot40EpiReviewRequestSaved:actualTask(ROOT40_EPI_TASK,undefined,'INTAKE POD NURSE 1'),cihRoot40VirtualReferralDraftSaved:session?.saved.some(e=>e.reason==='COVID-19: REF TO VIRTUAL CLINIC'&&session.notes[e.id]?.some(n=>!n.complete&&n.text==='VC PPH/MHO REFERRAL TEMPLATE\nINCOMPLETE — dated source title only; clinical assessment answers are unprovided.'))===true,cihRoot40VirtualSwabTaskSaved:actualTask(ROOT40_VC_TASKS[0].title,undefined,'NHVC 1 COORD 1 NHA',true),cihRoot40VirtualAssessmentTaskSaved:actualTask(ROOT40_VC_TASKS[2].title,undefined,'NHVC 1 COORD 1 NHA',true),cihRoot40FlowActualMeasureCount:root40FlowMeasures(chart).length,cihRoot40ExactF4DraftSaved:notes.some(n=>!n.complete&&n.text===root40GivenF4(chart)?.text),cihRoot40OtherApplicationPerformed:false}}

/**Exact70457218 source sequence reads the real same-Encounter records. The
 * tutorial supplies the gesture order; this reader never manufactures a
 * completion event or a vendor Test Code.*/
export function root40CapturedSourceWorkflowSaved(chart:string){
 if(root40CcmKind(chart)!=='contact-phone'||root40CcmOutcomes(chart).cihRoot40OldInitialSaved!==true)return false;
 const session=censusInitialEncounterSession(chart),events=cihRows(chart,'service_event',[],true);
 return session?.saved.some(e=>e.provider==='UCDR CONTACT POD'&&e.reason==='COVID-19: FOLLOW UP'&&session.notes[e.id]?.some(n=>!n.complete&&n.text==='OMT CONTACT Follow Up Assessment\nINCOMPLETE — dated source title only; clinical assessment answers are unprovided.')&&events.some(v=>v.id_encounter===e.id&&v.cih_source_page==='70456564'&&v.cih_event_code==='ACT121')&&session.measureRows.filter(r=>r.chart===chart&&r.encounter===e.id).length===1&&session.measureRows.some(r=>r.chart===chart&&r.encounter===e.id&&r.test==='Asymptomatic'&&r.value==='Y'&&r.code===''&&r.collectorNote?.startsWith('Source70472831 Case/Contact Wordv5 literal field;')))===true
}
