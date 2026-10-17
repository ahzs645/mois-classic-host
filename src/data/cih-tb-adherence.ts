import {TB2017_RX_CHANGE_OLD_LTM} from './cih-tb2017-rx-change-contract'
import {TB2017_COMM_MED_ID} from './cih-tb2017-communication-contract'
import {TB2017_DOT_ITEMS} from './cih-tb2017-dot-contract'
import {TB2017_TREATMENT_MED_ID} from './cih-tb2017-treatment-contract'
import {workspaceStore} from './workspaceStore'
import {createStore} from './sessionStore'
import {cppSourceDate} from './cih-cpp-contract'
import {trainingTextPdf} from './cih-patient-prescription-report'
import {TB_LTM_ID} from './cih-tb-oat-medication'
import type {Med} from '../screens/medication-model'
export type TbDispensingRow={lot:string;date:string}
export type TbAdherenceRow={start:string;end:string;taken:string}
export type TbAdherencePaper={chart:string;medicationId:string;filename:string;values:Record<string,string>;dispensing:TbDispensingRow[];adherence:TbAdherenceRow[];pdf:string;saves:number}
export const cihTbAdherencePapers=createStore<TbAdherencePaper[]>([])
export function seedTbAdherence(chart:string){if(chart!=='900173')return;cihTbAdherencePapers.set([{chart,medicationId:TB_LTM_ID,filename:'TB-ADHERENCE-TRAINING.pdf',values:{},dispensing:[],adherence:[],pdf:'',saves:0}])}
export const tbAdherenceFor=(chart:string,medicationId:string)=>cihTbAdherencePapers.get().find(p=>p.chart===chart&&p.medicationId===medicationId)
export function tbAdherenceRows(values:Record<string,string>){return {dispensing:Array.from({length:14},(_,i)=>({lot:values['dispense-lot-'+i]??'',date:values['dispense-date-'+i]??''})).filter(r=>r.lot||r.date),adherence:Array.from({length:14},(_,i)=>({start:values['adherence-start-'+i]??'',end:values['adherence-end-'+i]??'',taken:values['adherence-taken-'+i]??''})).filter(r=>r.start||r.end||r.taken)}}
/** Validates supplied transcription and the source's explicit nonoverlap rule.
 * No dose, adherence conclusion, missed dose count or schedule is generated. */
export function validateTbAdherence(values:Record<string,string>){
 const {dispensing,adherence}=tbAdherenceRows(values)
 if(dispensing.some(r=>!r.lot.trim()||!cppSourceDate(r.date)))return 'Enter the supplied lot/Rx number and dispensing date for each documented row.'
 if(adherence.some(r=>!cppSourceDate(r.start)||(r.end&&(!cppSourceDate(r.end)||r.end<r.start))||(!r.end&&!!r.taken)||(!!r.end&&!/^\d+(?: \(weekly DOT\))?$/.test(r.taken))))return 'Enter the supplied start/end dates and number of days taken. An ongoing period may retain a blank end and count.'
 const ranges=[...adherence].sort((a,b)=>a.start.localeCompare(b.start))
 if(ranges.some((r,i)=>i>0&&(!ranges[i-1].end||r.start<=ranges[i-1].end)))return 'Do not document overlapping dates. One medication type per form.'
 return ''
}
export function saveTbAdherence(chart:string,medicationId:string,values:Record<string,string>,actualMeds:Med[]):boolean{
 const prior=tbAdherenceFor(chart,medicationId),med=actualMeds.find(m=>m.id===medicationId)
 if(!prior||!med||!(chart==='900173'&&med.id===TB_LTM_ID||chart==='900249'&&(med.record?.str_tb2017_rx_change==='Y'&&(med.id!==TB2017_RX_CHANGE_OLD_LTM||med.record?.str_tb2017_source==='179799026')||med.id===TB2017_COMM_MED_ID&&med.record?.str_tb2017_communication==='Y'||med.id===TB2017_TREATMENT_MED_ID&&med.record?.str_tb2017_treatment==='Y'||TB2017_DOT_ITEMS.some(item=>item.id===med.id)&&med.record?.str_tb2017_dot==='Y'))||validateTbAdherence(values))return false
 const rows=tbAdherenceRows(values)
 const page=['TUBERCULOSIS MEDICATION ADHERENCE FORM','LOCAL TRAINING TRANSCRIPTION',chart,med.id,med.med,...(med.record?.str_tb2017_rx_change==='Y'?['Given revised documentary directions: '+med.dose]:[]),'Lot Number | Date Dispensed',...rows.dispensing.map(r=>r.lot+' | '+r.date),'Adherence Start date * | Adherence End Date * | Number of Days Taken',...rows.adherence.map(r=>r.start+' | '+r.end+' | '+r.taken),'Do not document overlapping dates. One medication type per form.'].join('\n')
 cihTbAdherencePapers.set(all=>all.map(p=>p===prior?{...p,values:{...values},...rows,pdf:trainingTextPdf(page),saves:p.saves+1}:p));return true
}
export function tbAdherenceOutcomes(chart:string,meds:Med[]){
 const p=tbAdherenceFor(chart,TB_LTM_ID),actual=chart==='900173'&&meds.some(m=>m.id===TB_LTM_ID),retained=!!p&&actual&&p.saves>0&&p.pdf.startsWith('%PDF-1.4')
 const matches=(taken:string[])=>retained&&p!.adherence.length===2&&p!.adherence[0].start==='2026.09.01'&&p!.adherence[0].end==='2026.09.07'&&p!.adherence[1].start==='2026.09.08'&&p!.adherence[1].end==='2026.09.14'&&p!.adherence.every((r,i)=>r.taken===taken[i])
 return {cihTbAdherenceBound:actual&&!!p,cihTbDispensingSaved:retained&&p!.dispensing.length===2&&p!.dispensing.every((r,i)=>r.lot==='RX TRAINING 1'&&r.date===['2026.09.01','2026.09.08'][i]),cihTbPeriodicAdherenceSaved:matches(['6','5']),cihTbDotAdherenceSaved:matches(['1 (weekly DOT)','1']),cihTbAdherencePdfSaved:retained,cihTbAdherenceMedicationRetained:actual,cihTbAdherenceSavedCount:retained?1:0}
}

export const TB_ADHERENCE_TASK_SUBJECT='Enter Adherence Information'
export const TB_ADHERENCE_TASK_DETAIL='Enter Adherence Information for: Date:2026.09.01–2026.09.14; Medication:TB TRAINING — PROVIDED MEDICATION. Transcribe the two saved supplied periods and their independent counts from the original medication adherence form. No clinical conclusion or calculated count is requested.'
export function tbAdherenceTaskOutcome(chart:string,meds:Med[]):Record<string,boolean>{
 if(chart!=='900173')return {}
 const table=tbAdherenceOutcomes(chart,meds),tasks=workspaceStore.get().tasks.filter(t=>t.chart===chart)
 return {cihTbNoDataEntryTask:tasks.length===0,cihTbAdherenceDataEntryTaskSaved:(table.cihTbPeriodicAdherenceSaved||table.cihTbDotAdherenceSaved)&&tasks.length===1&&tasks.some(t=>t.linkedTo===`LONG TERM MEDICATION - record id: ${TB_LTM_ID}`&&!t.user&&t.team==='REGIONAL DATA ENTRY CD'&&t.group==='MED ADHERENCE'&&t.task===TB_ADHERENCE_TASK_SUBJECT&&t.detail===TB_ADHERENCE_TASK_DETAIL&&t.p==='V'&&t.due==='2026.09.18')}
}
