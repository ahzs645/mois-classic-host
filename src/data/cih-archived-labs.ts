import {cihReportMove} from './cih-report-move'
import type {BasketRow} from './basket'
import {CURRENT_USER} from './tasks'
import type {Patient} from './patients'
import {createStore} from './sessionStore'
import {isPatientSaved, patientEdits} from './patient-edits'
import {cihRegistrationStore} from './cih-registration-session'
import {localMeasureRecord,saveLocalMeasureRecord} from './cih-moved-measures'
import {cihQualityReview} from './cihQualityReview'
import {trainingTextPdf} from './cih-patient-prescription-report'
import {ARCHIVED_LAB_AUTHOR,ARCHIVED_LAB_BATCH,ARCHIVED_LAB_DATE,ARCHIVED_LAB_RECORD,ARCHIVED_LAB_REPORT,ARCHIVED_LAB_TEST,archivedLabGivenPatient,type ArchivedLabCase} from './cih-archived-labs-contract'

type ArchivedLabState = {
 enabled:boolean; kind:ArchivedLabCase; selectedInterfaces:string[];
 phase:'ready'|'loading'|'received'; printed:boolean; receiptPdf:string;
 status:'UNMATCHED'|'PROCESSED'|'IGNORED'; candidate?:Patient;
 checked:boolean; target:string; error:string; refreshes:number;
}
const empty = ():ArchivedLabState => ({enabled:false,kind:'existing',selectedInterfaces:[],phase:'ready',printed:false,receiptPdf:'',status:'UNMATCHED',checked:false,target:'',error:'',refreshes:0})
export const cihArchivedLabs=createStore<ArchivedLabState>(empty)
export function seedCihArchivedLabs(kind:ArchivedLabCase) {
 cihArchivedLabs.set({...empty(),enabled:true,kind})
}
export function archivedLabSelectInterface(code:string,selected:boolean) {
 if(!['NHA','EXC'].includes(code))return
 cihArchivedLabs.set(s=>({...s,selectedInterfaces:selected?[...new Set([...s.selectedInterfaces,code])]:s.selectedInterfaces.filter(value=>value!==code)}))
}
/** A provided local packet, never a real network download. Arrival does not file
 * the unmatched packet into a chart before an actual selected patient is saved. */
export function archivedLabBeginReceipt():boolean {
 const s=cihArchivedLabs.get();if(!s.enabled||s.phase!=='ready'||!s.selectedInterfaces.length||s.selectedInterfaces.some(code=>!['NHA','EXC'].includes(code)))return false
 cihArchivedLabs.set({...s,phase:'loading',error:''});return true
}
export function archivedLabFinishReceipt():boolean {
 const s=cihArchivedLabs.get();if(!s.enabled||s.phase!=='loading')return false
 cihArchivedLabs.set({...s,phase:'received'});return true
}
export function archivedLabPrintReceipt():boolean {
 const s=cihArchivedLabs.get();if(!s.enabled||s.phase!=='received')return false
 const text=['SUMMARY OF RECEIVED ITEMS',ARCHIVED_LAB_DATE,ARCHIVED_LAB_BATCH,'USER: TRAINING','TOTAL RECEIVED: 1','PROCESSED: '+(s.status==='PROCESSED'?'1':'0'),'UNPROCESSED: '+(s.status==='UNMATCHED'?'1':'0'),'One explicitly provided fictional packet. No external interface was contacted.'].join('\n')
 cihArchivedLabs.set({...s,printed:true,receiptPdf:trainingTextPdf(text)});return true
}
export function archivedLabChooseCandidate(candidate:Patient|undefined) {
 cihArchivedLabs.set(s=>({...s,candidate,checked:false,error:''}))
}
export function archivedLabCheckCandidate(checked:boolean) {
 cihArchivedLabs.set(s=>({...s,checked:!!s.candidate&&checked,error:''}))
}
const compact=(value?:string)=>(value??'').replace(/[^A-Z0-9]/gi,'').toUpperCase()
export function archivedLabCandidateMatches(candidate:Partial<Patient>|undefined,kind:ArchivedLabCase):boolean {
 if(!candidate)return false
 const given=archivedLabGivenPatient(kind)
 return candidate.chart===given.chart&&compact(candidate.first)===compact(given.first)&&compact(candidate.last)===compact(given.last)&&compact(candidate.dob)===compact(given.dob)&&candidate.gender===given.gender&&compact(candidate.insurance)===compact(given.insurance)
}
/** The identity decision is supplied by the case; the learner still selects the
 * actual registered chart and checks the source patient-name checkbox. */
export function archivedLabProcess(roster:Patient[]=[]):boolean {
 const s=cihArchivedLabs.get(),candidate=s.candidate
 const present=!!candidate&&roster.some(p=>p.chart===candidate.chart&&archivedLabCandidateMatches(p,s.kind))
 const registered=present&&(s.kind==='existing'||!!candidate&&isPatientSaved(candidate.chart)&&cihRegistrationStore.get().some(p=>p.chart===candidate.chart))
 if(!s.enabled||s.phase!=='received'||s.status!=='UNMATCHED'||!s.checked||!registered||!archivedLabCandidateMatches(candidate,s.kind)) {
  cihArchivedLabs.set({...s,error:'Select and check the actual registered chart matching the supplied fictional report identity before processing.'});return false
 }
 const chart=candidate!.chart
 saveLocalMeasureRecord(chart,{id_measure:ARCHIVED_LAB_RECORD,id_chart:chart,dtm_collect_date:ARCHIVED_LAB_DATE,str_code:'TRAIN-QUALITY-1',str_description:'',str_order_by:'',str_value:'TRAINING RESULT',str_report:ARCHIVED_LAB_REPORT,str_source:'TRAINING RECEIVED',str_archived_lab_batch:ARCHIVED_LAB_BATCH,str_archived_received_description:'',num_attachments:'0'})
 cihQualityReview.set({enabled:true,chart,kind:'measure',from:ARCHIVED_LAB_DATE,to:ARCHIVED_LAB_DATE,errors:1,warnings:1,refreshes:0})
 cihArchivedLabs.set({...s,status:'PROCESSED',target:chart,error:''});return true
}
export function archivedLabIgnore():boolean {
 const s=cihArchivedLabs.get();if(!s.enabled||s.phase!=='received'||s.status!=='UNMATCHED')return false
 cihArchivedLabs.set({...s,status:'IGNORED',candidate:undefined,checked:false,error:''});return true
}
export function archivedLabSnapshot():Record<string,boolean|number|string> {
 const s=cihArchivedLabs.get();if(!s.enabled)return {}
 const given=archivedLabGivenPatient(s.kind),record=s.target?localMeasureRecord(s.target,ARCHIVED_LAB_RECORD):undefined,quality=cihQualityReview.get()
 const registered=cihRegistrationStore.get().some(p=>p.chart===given.chart&&isPatientSaved(p.chart)&&archivedLabCandidateMatches({...p,...patientEdits(p.chart)},s.kind))
 const filedAnywhere=Object.values(cihReportMove.get().folders).some(folder=>Object.values(folder.records).some(row=>row.str_archived_lab_batch===ARCHIVED_LAB_BATCH))
 return {
  cihArchivedLabInterfacesSelected:s.selectedInterfaces.includes('NHA')&&s.selectedInterfaces.includes('EXC'),
  cihArchivedLabReceived:s.phase==='received',cihArchivedLabReceiptPrinted:s.printed&&s.receiptPdf.startsWith('%PDF-1.4'),
  cihArchivedLabUnmatched:s.phase==='received'&&s.status==='UNMATCHED',
  cihArchivedLabCandidateConfirmed:s.checked&&archivedLabCandidateMatches(s.candidate,s.kind),
  cihArchivedLabRegistered:s.kind==='registration'&&registered,
  cihArchivedLabProcessed:s.status==='PROCESSED'&&s.target===given.chart&&record?.str_archived_lab_batch===ARCHIVED_LAB_BATCH&&record?.id_chart===given.chart&&record?.str_report===ARCHIVED_LAB_REPORT,
  cihArchivedLabIgnored:s.kind==='outside-clinic'&&s.status==='IGNORED'&&!filedAnywhere,
  cihArchivedLabWorkspaceRetained:archivedLabWorkspaceRows('ws-measures').some(row=>row.chart===given.chart&&row.recordId==='archived-lab-'+ARCHIVED_LAB_RECORD&&row.report===ARCHIVED_LAB_REPORT&&row.test===''),
  cihArchivedLabQualityResolved:s.target===given.chart&&record?.str_description===ARCHIVED_LAB_TEST&&record?.str_order_by===ARCHIVED_LAB_AUTHOR&&quality.enabled&&quality.chart===given.chart&&quality.refreshes>0&&quality.errors===0&&quality.warnings===0,
 }
}

/** The actual received record projects into the existing Workspace Measures
 * folder. Its original received description remains unchanged after chart QA,
 * exactly as the historical16061339 guide distinguishes workspace and chart. */
export function archivedLabWorkspaceRows(folder:string):BasketRow[]{
 const s=cihArchivedLabs.get();if(folder!=='ws-measures'||!s.enabled||s.status!=='PROCESSED'||!s.target)return []
 const p=archivedLabGivenPatient(s.kind),record=localMeasureRecord(s.target,ARCHIVED_LAB_RECORD)
 if(!record||record.str_archived_lab_batch!==ARCHIVED_LAB_BATCH)return []
 return [{ra:'0',t:'A',patient:p.last+', '+p.first,age:'',chart:s.target,recordId:'archived-lab-'+ARCHIVED_LAB_RECORD,test:record.str_archived_received_description??'',by:'',collected:record.dtm_collect_date??'',date:record.dtm_collect_date??'',value:record.str_value??'',units:'',code:record.str_code??'',status:'F',ir:'',clip:'-',owners:CURRENT_USER.name,assignee:'',report:record.str_report??''}]
}
