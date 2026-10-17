import {MAR_DRUG_CODES,marDrugName} from './marDrugCodes'
import type {HistoricalMarComplementKind} from './cih-historical-mar-contract'
export {HISTORICAL_MAR_COMPLEMENT_FIXTURES} from './cih-historical-mar-contract'
import {createStore} from './sessionStore'
import {SESSION_USER} from './session'
import {MOIS_TODAY} from './clock'
import type {MarEvent,MarOrder} from './marOrders'
import type {MarSession} from '../screens/MarView'
import {carePlanRecords} from './carePlanRecords'
/** Actual independently captured Historical TETANUS row uses Friendly Agent Name T; no numeric product ID is inferred. */
export const HISTORICAL_TETANUS_AGENT=marDrugName(MAR_DRUG_CODES.find(row=>row.generic==='TETANUS'&&row.system==='HISTORICAL')!)
type Audit={chart:string;event:string;action:'edit'|'delete';actor:string;date:string;originalCreator:string;originalCreated:string;priorComment:string;comment:string}
export const historicalMarComplements=createStore<{enabled:boolean;chart:string;kind:HistoricalMarComplementKind|null;audit:Audit[]}>(()=>({enabled:false,chart:'',kind:null,audit:[]}))
export const historicalMarComplementsEnabled=(chart:string)=>historicalMarComplements.get().enabled&&historicalMarComplements.get().chart===chart
export function historicalMarCanModify(chart:string,event:MarEvent|undefined){return !historicalMarComplementsEnabled(chart)||!event||event.record?.stp_user_create===SESSION_USER}
export function historicalMarCorrection(chart:string,original:MarEvent,next:MarEvent):MarEvent|undefined{
 if(!historicalMarComplementsEnabled(chart))return next
 if(!historicalMarCanModify(chart,original)||!next.record?.str_comment?.trim()||next.record.str_comment===original.record?.str_comment)return
 const audit:Audit={chart,event:original.id,action:'edit',actor:SESSION_USER,date:MOIS_TODAY,originalCreator:original.record?.stp_user_create??'',originalCreated:original.record?.stp_date_create??'',priorComment:original.record?.str_comment??'',comment:next.record.str_comment}
 historicalMarComplements.set(s=>({...s,audit:[...s.audit,audit]}))
 return {...next,id:original.id,record:{...next.record,stp_user_create:original.record?.stp_user_create??'',stp_date_create:original.record?.stp_date_create??'',stp_user_modify:SESSION_USER,stp_date_modify:MOIS_TODAY,'cih:source-creator-policy':'18285187'}}
}
export function historicalMarDeletion(chart:string,original:MarEvent|undefined,reason:string,note:string){
 if(!historicalMarComplementsEnabled(chart))return true
 if(!original||!historicalMarCanModify(chart,original)||!reason.trim())return false
 historicalMarComplements.set(s=>({...s,audit:[...s.audit,{chart,event:original.id,action:'delete',actor:SESSION_USER,date:MOIS_TODAY,originalCreator:original.record?.stp_user_create??'',originalCreated:original.record?.stp_date_create??'',priorComment:original.record?.str_comment??'',comment:reason+' | '+note}]}));return true
}
export function historicalMarForeignSeed(chart:string,encounter:string):MarSession|undefined{
 const p=historicalMarComplements.get();if(!historicalMarComplementsEnabled(chart)||p.kind!=='foreign')return
 const e:MarEvent={id:'TRAINING-HISTORICAL-MAR-FOREIGN',status:'OTHER PROVIDER',date:'2026.09.17',time:'',med:HISTORICAL_TETANUS_AGENT,generic:HISTORICAL_TETANUS_AGENT,dose:'',units:'',series:'1',site:'',lot:'',by:'TRAINING, OUTSIDE PROVIDER',record:{id_encounter:encounter,stp_user_create:'TRAINING, OTHER IMMUNIZER',stp_date_create:'2026.09.17',str_date_accuracy:'Day',str_location:'TRAINING OUTSIDE CLINIC',str_informed_consent:'UNKNOWN',str_comment:'Supplied completed historical record by another fictional clinician; original must remain unchanged.','ui:coded-medication-name':HISTORICAL_TETANUS_AGENT,'cih:source-creator-policy':'18285187'}}
 const order:MarOrder={id:'TRAINING-HISTORICAL-MAR-ORDER',orderDate:'',orderTime:'',med:e.med,orderBy:'Unknown',detail:'Provided historical documentary record',dosage:'',dosageUnit:'',frequency:'',duration:'',durationUnit:'',route:'',signed:{action:'',note:'',on:''},created:'2026.09.17 TRAINING, OTHER IMMUNIZER',modified:'',events:[e],practice:true}
 return {added:[order],deleted:[],cancelled:[]}
}
export function historicalMarComplementSnapshot(chart:string,events:MarEvent[],session:MarSession):Record<string,string|number|boolean>{
 const p=historicalMarComplements.get();if(!historicalMarComplementsEnabled(chart))return{}
 const edit=p.audit.find(a=>a.action==='edit'&&a.chart===chart),deleted=p.audit.find(a=>a.action==='delete'&&a.chart===chart),corrected=edit&&events.find(e=>e.id===edit.event),foreign=events.find(e=>e.id==='TRAINING-HISTORICAL-MAR-FOREIGN')
 const ownEdited=!!edit&&!!corrected&&corrected.series==='2'&&corrected.record?.stp_user_create===edit.originalCreator&&corrected.record.stp_date_create===edit.originalCreated&&corrected.record.stp_user_modify===SESSION_USER&&corrected.record.stp_date_modify===MOIS_TODAY&&corrected.record.str_comment===edit.comment
 const ownDeleted=!!deleted&&deleted.originalCreator===SESSION_USER&&session.deleted.includes(deleted.event)&&!!session.deletionReasons?.[deleted.event]?.reason.trim()&&!events.some(e=>e.id===deleted.event)&&!!edit&&edit.event===deleted.event
 const both=events.filter(e=>e.status==='OTHER PROVIDER'&&e.date==='2026.09.17'&&e.record?.id_encounter&&e.record['ui:coded-medication-name']===e.med&&e.record.str_location==='TRAINING OUTSIDE CLINIC'&&e.by==='Unknown'&&e.record.str_informed_consent==='UNKNOWN')
 const duplicate=both.length===2&&new Set(both.map(e=>e.id)).size===2&&both.some(e=>e.generic===HISTORICAL_TETANUS_AGENT)&&both.some(e=>e.record?.str_medication_code==='1025'&&e.record.str_medication_code_provenance?.includes('canonicalSNOMEDidentityunverified'))
 const pref=carePlanRecords(chart).preferences.find(r=>r.subject==='MEDICATION'&&r.concept==='TETANUS VACCINE'&&r.identifiedBy==='Concept'&&r.end===MOIS_TODAY&&r.showOnDemo)
 const after=!!pref&&events.some(e=>e.generic===HISTORICAL_TETANUS_AGENT&&e.date===MOIS_TODAY&&e.record?.id_encounter&&e.record['ui:coded-medication-name']===e.med&&e.record.str_informed_consent==='UNKNOWN')
 return{cihHistoricalMarOwnCreatorCorrected:ownEdited,cihHistoricalMarOwnCreatorDeleted:ownDeleted,cihHistoricalMarForeignRetained:!!foreign&&foreign.record?.stp_user_create==='TRAINING, OTHER IMMUNIZER'&&foreign.series==='1'&&foreign.record.str_comment==='Supplied completed historical record by another fictional clinician; original must remain unchanged.'&&p.audit.length===0&&!session.deleted.includes(foreign.id),cihHistoricalMarAuditCount:p.audit.length,cihHistoricalMarHistoryDuplicateSaved:duplicate,cihHistoricalMarEndedPreferenceNewMar:after,cihHistoricalMarRetainedPreference:!!pref,cihHistoricalMarInvalidZeroSaved:events.some(e=>e.series==='0'&&e.record?.str_comment==='Supplied clinician determination: invalid dose; Series0. No validity decision is made in this task.'),cihHistoricalMarCommittedCount:events.length}
}
export function historicalMarDetailSnapshot(chart:string,event:MarEvent|undefined):Record<string,string|boolean>{if(!historicalMarComplementsEnabled(chart))return{};return{cihHistoricalMarDetailOwned:historicalMarCanModify(chart,event),cihHistoricalMarCreatorVisible:!!event?.record?.stp_user_create,cihHistoricalMarModifiedVisible:!!event?.record?.stp_user_modify&&!!event.record.stp_date_modify}}

/** Exact MEDICATION concept label in training-concepts.xml7858–7861. The displayed label is a structural local lookup key, not an asserted canonical concept identifier or an MMR/TD product equivalence. */
export function historicalMarPreferenceTerms<T extends {code:string;description:string}>(chart:string,subject:string,by:string,rows:T[]):(T|{code:string;description:string})[]{return historicalMarComplementsEnabled(chart)&&historicalMarComplements.get().kind==='ended-preference'&&subject==='MEDICATION'&&by==='Concept'?[{code:'TETANUS VACCINE',description:'TETANUS VACCINE'},...rows]:rows}
