import type {ScreenReport} from '../host/screen-state'
import {createStore} from './sessionStore'
import {saveLocalMeasureRecord,localMeasureRecords} from './cih-moved-measures'
import {HCC_PROVIDED_ANSWER_PACKET} from './cih-hcc-provided-answer-packet'
import {HCC_LOCAL_SUBMIT_FIXTURE,HCC_LOCAL_SUBMIT_CHART as CHART,HCC_LOCAL_EXPECTED_OBSERVATIONS as EXPECTED,type HccObservationSubmission} from './cih-hcc-local-submit-contract'
/** Local adaptation consumes the actual generated current1.2.0 submit payload.
 * It does not convert field answers into observations and never runs on Draft. */
export const hccLocalSubmit=createStore<{enabled:boolean;activeChart:string;formId:string;encounter:string;commits:{formId:string;encounter:string;ids:string[];payload:HccObservationSubmission}[]}>(()=>({enabled:false,activeChart:'',formId:'',encounter:'',commits:[]}))
export function enableHccLocalSubmit(fixture:string){hccLocalSubmit.set({enabled:fixture===HCC_LOCAL_SUBMIT_FIXTURE,activeChart:'',formId:'',encounter:'',commits:[]})}
export function ownHccLocalSubmit(chart:string,formId:string,encounter:string){hccLocalSubmit.set(s=>s.enabled?{...s,activeChart:chart,formId:chart===CHART?formId:'',encounter:chart===CHART?encounter:''}:s)}
const scalar=(v:unknown)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&'code'in v?v.code:v
const record=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==='object'&&!Array.isArray(v)
export function commitHccLocalSubmit(chart:string,encounter:string,formId:string,payload:HccObservationSubmission){
 const owner=hccLocalSubmit.get();if(!owner.enabled||owner.activeChart!==chart||chart!==CHART||owner.formId!==formId||!formId||owner.encounter!==encounter||encounter!=='500001'||payload.action!=='saveSubmit'||!record(payload.formData)||!Array.isArray(payload.DCOUpdates))return false
 const values=payload.formData;if(values.createdBy!=='TRAINING CLINICIAN'||String(scalar(values.dateCreated)).replaceAll('.','-')!=='2026-09-18'||!Object.entries(HCC_PROVIDED_ANSWER_PACKET).every(([key,given])=>String(scalar(values[key])).replaceAll('.','-')===given))return false
 if([values.veteranServiceCategory,values.referralSource].some(v=>String(scalar(v)??'').trim()!==''))return false
 const updates=payload.DCOUpdates;if(updates.length!==EXPECTED.length||!updates.every(record))return false
 for(const e of EXPECTED){const rows=updates.filter(r=>r.observationCode===e.code),r=rows[0];if(rows.length!==1||r.value!==e.value||r.valueType!==e.valueType||r.description!==e.description||r.report!==e.display||r.observationClass!=='DCOBS'||r.units||r.observationId!==0||r.status!=='F'||r.orderedBy!=='TRAINING CLINICIAN'||r.collectedBy!=='TRAINING CLINICIAN'||typeof r.collectedDateTime!=='string'||!Number.isFinite(Date.parse(r.collectedDateTime.replace(' ','T'))))return false}
 const ids:string[]=[]
 for(const r of updates){const id='hcc-local-'+formId+'-'+r.observationCode;ids.push(id);saveLocalMeasureRecord(chart,{id_measure:id,id_chart:chart,id_encounter:encounter,str_code:String(r.observationCode),str_description:String(r.description),str_value:String(r.value),str_report:String(r.report),dtm_collect_date:String(r.collectedDateTime).slice(0,10).replaceAll('-','/'),str_order_by:String(r.orderedBy),str_collect_by:String(r.collectedBy),str_class:String(r.observationClass),str_result_status:String(r.status),str_interface:'LOCAL-WEBFORM-SUBMIT',str_source:'LOCAL',cih_hcc_form_id:formId,cih_hcc_builder_version:'1.2.0',cih_hcc_source_action:'saveSubmit',cih_hcc_collected_datetime:String(r.collectedDateTime)})}
 hccLocalSubmit.set(s=>({...s,commits:[...s.commits.filter(c=>c.formId!==formId),{formId,encounter,ids,payload:structuredClone(payload)}]}));return true
}
export function hccLocalSubmitOutcomes(chart:string):ScreenReport{const s=hccLocalSubmit.get();if(!s.enabled||chart!==CHART)return{};const own=localMeasureRecords(chart).filter(r=>r.cih_hcc_builder_version==='1.2.0'&&r.str_interface==='LOCAL-WEBFORM-SUBMIT'),c=s.commits[0],exact=s.commits.length===1&&!!c&&own.length===EXPECTED.length&&c.ids.length===EXPECTED.length&&EXPECTED.every(e=>own.some(r=>r.id_measure==='hcc-local-'+c.formId+'-'+e.code&&r.id_encounter===c.encounter&&r.cih_hcc_form_id===c.formId&&r.str_code===e.code&&r.str_value===e.value&&r.str_report===e.display));return{hccLocalObservationCount:own.length,hccLocalObservationsSaved:exact,hccLocalDraftHasNoObservations:s.commits.length===0&&own.length===0,hccLocalObservationIdsRetained:exact,hccLocalProjectionExternalSent:false,hccLocalProjectionClinicalAssessment:false,hccLocalProjectionSigned:false}}
