import {CIH_CTB_F4_TITLES} from './cih-ctb-final-contract'
import {CIH_CCM_RISK_CODE} from './cih-ccm-risk-contract'
import {CIH_CCM_CTA_VISIBLE_TEMPLATE} from './cih-ccm-captured-templates'
import {createStore} from './sessionStore'
import {workspaceStore} from './workspaceStore'
import {workspaceExtras} from './workspaceExtras'
import {cihTaskMarks,cihTaskRowKey} from './cih-workspace-session'
import {censusInitialEncounterSession,seedCensusEncounter} from './cih-census-encounters'
import {cihEncounterProcedureProfile,cihEncounterMetadata} from './cihEncounterMetadata'
import {cihRows,cihGroupSaved} from '../screens/cih-demographics-session'
import type {TaskRow} from './tasks'

/** Archived02.26.25 procedures84877316/84884985/83263934. Identifiers below
 * are source-captured labels/codes; all people, dates and findings are supplied
 * fictional administrative facts. This does not connect to the CCM App. */
export type CihCcmKind='cta'|'quick-call'|'intake'|'intake-empty'|'cii'|'cn'|'ctb'
export const CIH_CCM_CHARTS={cta:'900181','quick-call':'900182',intake:'900183','intake-empty':'900184',cii:'900207',cn:'900208',ctb:'900209'} as const
export const CIH_CCM_ROLES=['UCDR CTA','UCDR QC','UCDR INTAKE ADMIN','UCDR CII','UCDR CN','UCDR CTB','UCDR CD TEAM'] as const
export const CIH_CCM_SNIPPETS:Record<string,string>={C15:'C19 NEW CASE',C99:'COVID 19 QUICK CALL',C8:'COVID INFORMATION ONLY',C17:'Epi-Linked - C19 NEW CASE',C4:'COVID-19: REF TO VIRTUAL CLINIC',C1:'C19 NEW CONTACT',C12:'C19 RISK REFERRAL'}
export function cihCcmVisitReason(chart:string,value:string){return isCihCcmSource(chart)&&value.startsWith('`')?CIH_CCM_SNIPPETS[value.slice(1).toUpperCase()]??value:value}
export const CIH_CCM_ACK_TEXT='TASK ACKNOWLEGED'
export const CIH_CCM_VARIANTS=[
 {value:'B.1.1.7 - ALPHA',quick:'A'}, {value:'B.1.351 - BETA',quick:'B'},
 {value:'B.1.617.2 - DELTA',quick:'D'}, {value:'P.1 - GAMMA',quick:'G'},
 {value:'B.1.1.529 - OMICRON',quick:'O'},
] as const
export const CIH_CCM_ORGANIZATIONS={FNRESERVE:[{code:'TRAINING FIRST NATIONS COMMUNITY',description:'Explicit fictional community affiliation supplied for this administrative case'}],ABORG:[{code:'TRAINING COMMUNITY HEALTH CENTRE',description:'Explicit fictional community health centre supplied for this administrative case'}]}
export const CIH_CCM_HEALTH_ISSUES=[{code:'840539006',description:'COVID-19'},{code:'840544004',description:'Suspected COVID-19'},{code:'840546002',description:'Exposure to SARS-COV-2'}]
export const CIH_CCM_MEASURE_CODES=[CIH_CCM_RISK_CODE,{code:'84762',quick:'COVID19V',name:'COVID-19 Coronavirus (SARS-CoV-2) Variant',category:'XXX',lower:'',upper:'',loinc:'96741-4'}]
export const cihCcmSource=createStore<{kind:CihCcmKind|null;chart:string;role:string;refreshes:number;taskDrafts:Record<string,{due?:string;task?:string;user?:string;detail?:string;p?:string}>}>({kind:null,chart:'',role:'',refreshes:0,taskDrafts:{}})
export const isCihCcmSource=(chart?:string)=>!!cihCcmSource.get().kind&&(!chart||cihCcmSource.get().chart===chart)
export function configureCihCcmSource(kind:CihCcmKind){
 const chart=CIH_CCM_CHARTS[kind],role=kind==='cta'?'UCDR CTA':kind==='quick-call'?'UCDR QC':kind==='cii'?'UCDR CII':kind==='cn'?'UCDR CN':kind==='ctb'?'UCDR CTB':'UCDR INTAKE ADMIN'
 cihCcmSource.set({kind,chart,role,refreshes:0,taskDrafts:{}});cihEncounterProcedureProfile.set(true)
 seedCensusEncounter(chart,'source','SUPPLIED EXISTING ADMINISTRATIVE RECORD — NO CLIENT CONTACT')
 if(kind==='intake-empty')return
 workspaceStore.addTask({cihKey:'ccm-source-incoming-1',chart,patient:'TRAINING, CCM SOURCE',p:'M',due:'2026.09.18',created:'2026.09.16',createdAt:'2026.09.16 10:00',createdBy:'TRAINING INTAKE ADMIN',user:kind==='intake'?'UCDR CTA':role,assignee:kind==='intake'?'UCDR CTA':role,task:kind==='quick-call'?'CMM C-19 NEW CASE':kind==='cii'?'COVID-19 NEW CASE FOR INTERVIEW':kind==='cn'?'Contact Notification & Assessment Required':kind==='ctb'?'REF NC (TRAINING COMMUNITY)':'C-19 NEW CASE',detail:'Supplied fictional team notification. No real case, phone call, assessment or classification is performed.'},true)
}
export function cihCcmRole(role:string){if(!CIH_CCM_ROLES.some(value=>value===role))return false;cihCcmSource.set(s=>({...s,role}));return true}
export function cihCcmTaskDraft(key:string,patch:{due?:string;task?:string;user?:string;detail?:string;p?:string}){const source=cihCcmSource.get();if(!source.kind||!workspaceStore.get().tasks.some(t=>t.cihKey===key&&t.chart===source.chart))return false;cihCcmSource.set({...source,taskDrafts:{...source.taskDrafts,[key]:{...source.taskDrafts[key],...patch}}});return true}
const validCcmDate=(value:string)=>{const parts=/^(2026)\.(\d{2})\.(\d{2})$/.exec(value);if(!parts)return false;const year=Number(parts[1]),month=Number(parts[2]),day=Number(parts[3]),date=new Date(Date.UTC(year,month-1,day));return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day}
export function saveCihCcmTaskDrafts(){const source=cihCcmSource.get();for(const [key,patch] of Object.entries(source.taskDrafts)){const task=workspaceStore.get().tasks.find(t=>t.cihKey===key&&t.chart===source.chart);if(!task||patch.due!==undefined&&!validCcmDate(patch.due)||patch.task!==undefined&&!patch.task.trim()||patch.user!==undefined&&!CIH_CCM_ROLES.some(role=>role===patch.user)||patch.p!==undefined&&!['L','M','H','V'].includes(patch.p))return false}for(const [key,patch] of Object.entries(source.taskDrafts))workspaceStore.updateTask(key,{...patch,...(patch.user?{assignee:patch.user}:{})});cihCcmSource.set({...source,taskDrafts:{}});return true}
export function cihCcmRefresh(){if(isCihCcmSource())cihCcmSource.set(s=>({...s,refreshes:s.refreshes+1}))}
export function cihCcmTaskRows(node:string,rows:TaskRow[]):TaskRow[]|null{const source=cihCcmSource.get();if(!source.kind)return null;return rows.filter(row=>row.cihArchived!==true&&row.chart===source.chart&&(node==='ws-task-inbox'?row.user===source.role:node==='ws-task-sent'?row.createdBy==='ADMINISTRATOR':false)).map(row=>({...row,...cihTaskMarks(node,row)}))}
export function cihCtbF4Templates(chart:string){return isCihCcmSource(chart)&&cihCcmSource.get().kind==='ctb'?CIH_CTB_F4_TITLES.map(name=>({name,text:name})):null}
export function cihCcmNoteTemplate(chart:string){if(!isCihCcmSource(chart))return null;const kind=cihCcmSource.get().kind;return{name:kind==='cii'?'COVID CASE NOTIFICATION AND RISK':kind==='cn'?'CONTACT FOLLOW UP ASSESSMENT':kind==='ctb'?'COVID CASE FOLLOW UP':kind==='quick-call'?'COVID-19 QUICK CALL':'COVID-19 CASE ASSESSMENT',text:['cii','cn','ctb','quick-call'].includes(kind??'')?'SUPPLIED FICTIONAL ADMINISTRATIVE DOCUMENTATION:\nNo clinical interview answers, findings or classification are inferred.\n':CIH_CCM_CTA_VISIBLE_TEMPLATE.text} }
export function cihCcmOutcomes(chart=cihCcmSource.get().chart):Record<string,string|boolean|number>{
 const source=cihCcmSource.get();if(!source.kind||chart!==source.chart)return{}
 const tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart),incoming=tasks.find(t=>t.cihKey==='ccm-source-incoming-1'),marks=incoming?cihTaskMarks('ws-task-inbox',incoming):{},notes=incoming?workspaceExtras.get().followUps[cihTaskRowKey(incoming)]??[]:[]
 const session=censusInitialEncounterSession(chart),calls=session?.saved.filter(r=>['C19 NEW CASE','COVID 19 QUICK CALL','COVID INFORMATION ONLY','Epi-Linked - C19 NEW CASE','C19 NEW CONTACT','C19 RISK REFERRAL'].includes(r.reason??''))??[]
 const actualNotes=Object.entries(session?.notes??{}).filter(([id])=>calls.some(r=>r.id===id)).flatMap(([id,rows])=>rows.map(n=>({...n,encounter:id})))
 const connections=cihRows(chart,'connection',[],true)
 const services=cihRows(chart,'service_event',[],true),episodes=cihRows(chart,'chart_service',[],true)
 const measures=session?.measureRows??[]
 return{cihCtbF4QuickDraftSaved:source.kind==='ctb'&&(session?.notes['500001']??[]).some(n=>n.text===CIH_CTB_F4_TITLES[0]&&n.complete===false&&!!n.author),cihCtbF4DetailedDraftSaved:source.kind==='ctb'&&(session?.notes['500001']??[]).some(n=>n.text===CIH_CTB_F4_TITLES[1]&&n.complete===false&&!!n.author),cihCcmVisibleTemplateDraftSaved:(session?.notes['500001']??[]).some(n=>n.text===CIH_CCM_CTA_VISIBLE_TEMPLATE.text&&n.complete===false),cihCcmRole:source.role,cihCcmRefreshes:source.refreshes,cihCcmTaskCount:tasks.length,
 cihCcmIncomingAcknowledged:!!incoming&&marks.ack===true,cihCcmIncomingCompleted:!!incoming&&marks.ack===true&&marks.comp===true,
 cihCcmRnReviewSaved:!!incoming&&incoming.task==='RN REVIEW C-19 NEW CASE'&&marks.ack!==true&&marks.comp!==true&&notes.some(n=>n.note==='Supplied clinician request: RN review required; prior administrative work retained.'),
 cihCcmNoRepeatCallSaved:calls.length===1&&calls[0].hr==='09'&&calls[0].code==='N'&&actualNotes.some(n=>n.text==='Unable to contact; supplied earlier same-day attempt at09:00, message left.')&&notes.some(n=>n.note==='Same-day previous attempt reviewed; no updated contact information supplied, no additional call made.'&&!!n.author&&!!n.date)&&services.length===0,
 cihCcmUpdatedCallbackAttemptSaved:calls.length===2&&calls.some(r=>r.hr==='09'&&r.code==='N')&&calls.some(r=>r.hr==='10'&&r.code==='R'&&cihEncounterMetadata(chart,r.id)?.num_seen_hr==='10'&&cihEncounterMetadata(chart,r.id)?.num_discharge_hr==='10')&&actualNotes.some(n=>n.text==='Unable to contact; supplied earlier same-day attempt at09:00, message left.')&&actualNotes.some(n=>n.text==='Supplied completed fictional updated-callback phone conversation at10:00; investigation remains incomplete.')&&notes.some(n=>n.note==='Supplied PPH phoneline updated callback202-555-0100; distinct10:00 attempt documented.'&&!!n.author&&!!n.date)&&marks.comp!==true&&services.length===0,
 cihCcmLocalTransferSaved:calls.length===1&&calls[0].hr==='09'&&calls[0].code==='N'&&actualNotes.some(n=>n.text==='Unable to contact; supplied earlier same-day attempt at09:00, message left.\nTransferred to local team (TRAINING LOCAL TEAM) for follow-up. No call required by Contact Tracing A')&&services.length===0&&episodes.length===0,
 cihCcmFutureCallbackSaved:!!incoming&&incoming.task==='C-19 NEW CASE'&&incoming.due==='2026.09.18'&&marks.ack===true&&marks.comp===true&&notes.some(n=>n.note==='Client due on2026.09.23, client instructed to call back'&&!!n.author&&!!n.date)&&actualNotes.some(n=>n.text==='Supplied completed fictional phone conversation: client instructed to call back on2026.09.23. No future Medical Clearance letter was issued.'&&calls.some(r=>r.id===n.encounter&&r.reason==='COVID INFORMATION ONLY'&&r.code==='R'&&r.mode==='TL'&&cihEncounterMetadata(chart,r.id)?.num_seen_hr==='10'&&cihEncounterMetadata(chart,r.id)?.num_seen_min==='00'&&cihEncounterMetadata(chart,r.id)?.num_discharge_hr==='10'&&cihEncounterMetadata(chart,r.id)?.num_discharge_min==='05'))&&services.length===0&&episodes.length===0,
 cihCcmFutureDueSaved:!!incoming&&incoming.due==='2026.09.20'&&incoming.task==='C-19 NEW CASE'&&marks.ack!==true&&marks.comp!==true&&notes.some(n=>n.note==='Client due on2026.09.20 for medical clearance letter; date explicitly supplied by the responsible clinician.'),
 cihCcmIncomingPending:!!incoming&&marks.ack!==true&&marks.comp!==true,
 cihCcmAckNoteSaved:notes.some(n=>n.note===CIH_CCM_ACK_TEXT&&!!n.author&&!!n.date),
 cihCcmFirstAttemptSaved:actualNotes.some(n=>n.text==='Unable to contact; fictional supplied attempt1, message left.')&&calls.some(r=>r.code==='N'&&!cihEncounterMetadata(chart,r.id)?.num_seen_hr),
 cihCcmFinalAttemptSaved:actualNotes.some(n=>n.text==='Unable to contact; fictional supplied final attempt2, no message left.')&&notes.some(n=>n.note==='unable to contact x2'),
 cihCcmAttemptCount:calls.length,
 cihCcmNewCaseTaskSaved:tasks.some(t=>t.cihKey!=='ccm-source-incoming-1'&&['UCDR CTA','UCDR QC'].includes(String(t.user))&&t.p==='M'&&t.task==='C-19 NEW CASE'),
 cihCcmReinfectionTaskSaved:tasks.some(t=>t.cihKey!=='ccm-source-incoming-1'&&t.user==='UCDR CTA'&&t.task==='2nd TEST FOLLOW UP'),
 cihCcmExistingTaskFollowupSaved:tasks.length===1&&notes.some(n=>n.note==='Supplied additional contact information: training callback number202-555-0100. No new task required.'),
 cihCcmServiceSaved:cihGroupSaved(chart,'service_event')&&services.some(event=>calls.some(r=>r.id===event.id_encounter)&&event.str_phase==='One Time'&&['ACT121','ACT133','ACT134'].includes(event.cih_event_code??'')&&episodes.some(ep=>ep.id_chart_service===event.id_chart_service&&ep.cih_episode_code==='PH13')),
 cihCcmConnectionsSaved:cihGroupSaved(chart,'connection')&&(['FNRESERVE','ABORG'] as const).every(role=>connections.some(row=>row.str_connection_type===role&&row.str_provider_source==='Organization (EXT)'&&row.str_provider===CIH_CCM_ORGANIZATIONS[role][0].code&&row.cih_lookup_selected==='Y'&&row.dtm_start==='2026.09.18')),
 cihCcmVariantSaved:measures.some(row=>!!row.id&&row.code==='84762'&&row.value==='B.1.1.7 - ALPHA'&&row.collected?.startsWith('2026.09.16')),
 }
}
