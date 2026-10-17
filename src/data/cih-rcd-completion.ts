import {cihHealthIssueRecords} from './cih-health-issues'
import {cihEncounterMetadata} from './cihEncounterMetadata'
import {cihRcdSource,RCD_ORDER,RCD_MEASURE} from './cih-rcd-source'
import {workspaceStore} from './workspaceStore'
import {cihRows} from '../screens/cih-demographics-session'
import {localMeasureRecords} from './cih-moved-measures'
import {cihOrders} from './cih-order-records'
import {cihOrderWorkflowChildren} from './cih-order-workflow'
import type {EncounterSession} from '../host/encounterArea'
export const RCD_COMPLETE_DETAIL='Supplied case closed 2026.09.18; supplied staging resolved. No removal, case-not-a-case change or Health Authority forwarding is requested in this fictional packet.'
export const RCD_MAIL_DETAIL='Mail the supplied neutral training information sheet to the fictional client. No live address, delivery or outside notification is performed.'
export const RCD_POC_DETAIL='Supplied clinician requests documented point-of-care follow-up; this local message records the supplied request only. No treatment, routing or appointment is inferred.'
export function cihRcdCompletionOutcomes(chart:string,session?:EncounterSession):Record<string,boolean|number|string>{
 if(!cihRcdSource.get()[chart])return {}
 const tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart),messages=workspaceStore.get().messages.filter(m=>m.chart===chart)
 const linkedTask=(subject:string,parent:string,priority:string,group:string,detail?:string)=>tasks.some(t=>t.linkedTo===parent&&t.team==='CD UNIT CLERICAL'&&t.p===priority&&t.task===subject&&(t.group??'')===group&&(!detail||t.detail===detail))
 const conditions=cihHealthIssueRecords(null,chart),staging=conditions.find(r=>r.id_health_issue==='cih-health-issue-1'),events=cihRows(chart,'service_event',[],true),episodes=cihRows(chart,'chart_service',[],true)
 const rcdEpisode=episodes.find(ep=>ep.cih_episode_code==='PH01'),rcdEvents=events.filter(event=>event.id_chart_service===rcdEpisode?.id_chart_service)
 const order=cihOrders(null,chart).find(r=>r.id_order===RCD_ORDER),notes=cihOrderWorkflowChildren(chart,RCD_ORDER).notes
 return {
 cihRcdStagingCodeRetained:staging?.str_problem_code==='50711007'&&staging.str_problem_name==='HEPATITIS C - STAGING'&&staging.cih_rcd_modified_code==='RETAINED',
 cihRcdStagingUncoded:staging?.str_problem_name==='HEPATITIS C - STAGING'&&!staging.str_problem_code&&!staging.str_icd&&staging.cih_rcd_modified_code==='UNCODED',
 cihRcdStagingOriginalPreserved:staging?.str_problem_code==='50711007'&&staging.str_problem_name==='Hepatitis C'&&!staging.cih_rcd_modified_code,
 cihRcdInitialLinked:rcdEvents.some(e=>e.str_phase==='Initial'&&e.cih_event_code==='ACT83'&&JSON.parse(e.cih_linked_orders??'[]').some((o:{id?:string})=>o.id===RCD_ORDER)),
 cihRcdFollowupInherited:rcdEvents.some(e=>e.str_phase==='Follow Up'&&e.cih_event_code==='ACT62'&&JSON.parse(e.cih_health_issues??'[]').some((i:{code?:string})=>i.code==='105629000')&&JSON.parse(e.cih_linked_orders??'[]').some((o:{id?:string})=>o.id===RCD_ORDER)),
 cihRcdDischargeLifecycleSaved:rcdEvents.length===3&&new Set(rcdEvents.map(e=>e.str_phase)).size===3&&rcdEpisode?.dtm_end==='2026.09.18'&&rcdEpisode.str_stop_code_term==='COMPLETED TREATMENT'&&rcdEvents.some(e=>e.str_phase==='Discharge'&&e.cih_event_code==='ACT62'&&JSON.parse(e.cih_health_issues??'[]').some((i:{code?:string;certainty?:string})=>i.code==='105629000'&&i.certainty==='Confirmed')),
 cihRcdCaseReportTaskSaved:linkedTask('CASE REPORT FORM',`Order - record id: ${RCD_ORDER}`,'V','CD FOLLOW UP'),
 cihRcdMailTaskSaved:linkedTask('CLIENT INFO FOR MAIL',`Order - record id: ${RCD_ORDER}`,'M','',RCD_MAIL_DETAIL),
 cihRcdCompleteTaskSaved:linkedTask('RCD COMPLETE',`Measure - record id: ${RCD_MEASURE}`,'V','CD FOLLOW UP',RCD_COMPLETE_DETAIL),
 cihRcdPocMessageSaved:messages.some(m=>m.sentTo==='(MD) STRANGE, STEVEN'&&m.p==='V'&&m.subject==='POC Required'&&m.detail===RCD_POC_DETAIL&&m.linkedTo===`Measure - record id: ${RCD_MEASURE}`),
 cihRcdProviderConsultSaved:Boolean(session?.saved.some(e=>e.code==='N'&&e.reason==='RCD'&&e.mode===''&&!cihEncounterMetadata(chart,e.id)?.num_seen_hr&&!cihEncounterMetadata(chart,e.id)?.num_discharge_hr )&&!cihRows(chart,'service_event',[],true).length),
 cihRcdContactAttemptedNoteSaved:order?.str_status==='CONTACT ATTEMPTED'&&notes.some(n=>n.note==='Supplied call attempt: left voicemail; client requested a call back.'),
 cihRcdScheduledNoteSaved:['SC','SCHEDULED'].includes(order?.str_status??'')&&notes.some(n=>n.note==='symptom monitoring required'),
 cihRcdSymptomMonitoringTaskSaved:tasks.some(t=>t.linkedTo===`Order - record id: ${RCD_ORDER}`&&t.task==='symptom monitoring required'&&t.user==='ADMINISTRATOR'&&!t.team),
 cihRcdUnclearFaxMessageSaved:messages.some(m=>m.sentTo==='REGIONAL CD HUB'&&m.subject==='Supplied fax result unclear — review before Measure entry'&&m.detail==='The supplied fax packet is unclear. Review requested before any Measure or provincial investigation is created.')&&!(session?.measureRows??[]).length&&!localMeasureRecords(chart).length,
 }
}
