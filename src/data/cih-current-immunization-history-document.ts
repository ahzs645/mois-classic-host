import {createStore} from './sessionStore'
import {CURRENT_IMM_JOIN_CASES as CASES,CURRENT_IMM_JOIN_GIVEN as GIVEN} from './cih-current-immunization-documentary-joins-contract'
import {seedCensusEncounter,censusInitialEncounterSession,recordCensusEncounterSession} from './cih-census-encounters'
import {cihEncounterMetadata} from './cihEncounterMetadata'
import {cihMarSavedRecords} from './cihMarSaved'
import {MAR_DRUG_CODES,marDrugName} from './marDrugCodes'
import {cihDocuments,cihFileScan} from './cih-document-session'
import {cihReportMove,reportScope,emptyReportFolder} from './cih-report-move'
import {replaceDocumentAttachment,documentAttachmentBinding} from './cih-document-attachments'
import {trainingTextPdf} from './cih-patient-prescription-report'
import {SESSION_USER} from './session'
import type {MarEvent} from './marOrders'
import type {MoisRecord} from './charts'
import type {ChartAttachment} from './charts/types'
import type {ScreenReport} from '../host/screen-state'
import type {AttachmentListRow} from '../screens/AttachmentListWindow'
const C=CASES.historical,DOCUMENT='CURRENT-IMM-HISTORY-SUPPORT'
const HISTORICAL_AGENT=marDrugName(MAR_DRUG_CODES.find(row=>row.generic===GIVEN.historicalProduct&&row.system==='HISTORICAL')!)
export const currentImmHistoryDocument=createStore(()=>({enabled:false,duplicate:false,attachmentRows:{} as Record<string,AttachmentListRow[]>}))
export const currentImmHistoryPaperFiles:Record<string,ChartAttachment>={[GIVEN.supportingFile]:{kind:'pdf',url:'data:application/pdf;base64,'+btoa(trainingTextPdf('FICTIONAL PROVIDED HISTORICAL IMMUNIZATION PAPER\nChart: '+C.chart+'\nSupplied outside historical product: '+GIVEN.historicalProduct+'\nSupplied historical date: '+GIVEN.historicalDate+'\nDose, site, lot, route and numeric biological identifier unprovided.\nTraining paper only. Not an archived clinical PDF, administration, consent or eligibility decision.'))}}
/** A negative duplicate check is an explicit fictional prerequisite; this does not query Panorama. */
export function enableCurrentImmHistoryDocument(fixture:string){
 const enabled=fixture===C.fixture,duplicate=fixture==='cih-current-imm-history-existing-panorama-control'
 currentImmHistoryDocument.set({enabled:enabled||duplicate,duplicate,attachmentRows:{}})
 if(!enabled&&!duplicate)return
 const chart=duplicate?CASES.previousPanorama.chart:C.chart
 seedCensusEncounter(chart,'source','')
 const initial=censusInitialEncounterSession(chart)!
 recordCensusEncounterSession(chart,{...initial,saved:[]})
 if(enabled)cihDocuments.set(s=>({...s,files:[{name:GIVEN.supportingFile,folder:'OneDrive',pages:1,owner:'TRAINING',rotation:0,attached:false},...s.files.filter(f=>f.name!==GIVEN.supportingFile)]}))
}
export const isCurrentImmHistoryDocument=(chart:string)=>chart===C.chart&&currentImmHistoryDocument.get().enabled&&!currentImmHistoryDocument.get().duplicate
export const currentImmHistoryDuplicateBlocked=(chart:string)=>chart===CASES.previousPanorama.chart&&currentImmHistoryDocument.get().enabled&&currentImmHistoryDocument.get().duplicate
export function currentImmHistoryEncounter(chart:string){
 if(!isCurrentImmHistoryDocument(chart))return undefined
 const rows=censusInitialEncounterSession(chart)?.saved??[],r=rows[0]
 return rows.length===1&&r?.id&&r.date===GIVEN.documentationDate&&cihEncounterMetadata(chart,r.id)?.str_appt_note===GIVEN.historicalReason?r:undefined
}
export function validCurrentImmHistoryMar(chart:string,e:MarEvent){
 const parent=currentImmHistoryEncounter(chart),r=e.record
 return !!parent&&e.status==='OTHER PROVIDER'&&e.date===GIVEN.historicalDate&&!e.time&&e.med===HISTORICAL_AGENT&&e.generic===HISTORICAL_AGENT&&!e.dose&&!e.units&&!e.site&&!e.lot&&!e.series&&e.by===GIVEN.historicalProvider&&r?.id_encounter===parent.id&&r['ui:coded-medication-name']===HISTORICAL_AGENT&&!r.str_medication_code&&!r.str_medication_code_system&&r.str_date_accuracy==='Day'&&r.str_location===GIVEN.historicalLocation&&r.str_informed_consent==='UNKNOWN'&&!r.str_route&&!r.str_form_of_consent&&!r.str_consented_by&&!r.str_prep_note&&!r.str_consent_comment&&!r.str_reason_for_immun&&r.str_comment===GIVEN.supportingNote
}
export function currentImmHistoryMar(chart:string){const events=cihMarSavedRecords(chart);return events.length===1&&validCurrentImmHistoryMar(chart,events[0]!)?events[0]:undefined}
export function projectCurrentImmHistoryAttachmentLog(chart:string,target:string|null,rows:AttachmentListRow[]){
 if(!isCurrentImmHistoryDocument(chart)||!target?.startsWith('encounter:'))return
 currentImmHistoryDocument.set(s=>JSON.stringify(s.attachmentRows[target])===JSON.stringify(rows)?s:{...s,attachmentRows:{...s.attachmentRows,[target]:structuredClone(rows)}})
}
/** Called by the real native File-tab save, before its ordinary attachment count/log commit. */
export function fileCurrentImmHistoryDocument(chart:string,target:string|null|undefined,rows:{location:string;note:string}[],move:boolean){
 const parent=currentImmHistoryEncounter(chart),mar=currentImmHistoryMar(chart),available=cihDocuments.get().files.filter(f=>f.name===GIVEN.supportingFile&&!f.attached)
 if(!isCurrentImmHistoryDocument(chart)||!parent||!mar||target!=='encounter:'+parent.id||rows.length!==1||rows[0]?.location!==GIVEN.supportingFile||rows[0]?.note!==GIVEN.supportingNote||move||available.length!==1||cihDocuments.get().records.some(r=>r.chart===chart&&r.file===GIVEN.supportingFile))return false
 const record:MoisRecord={id_chart:chart,id_document:DOCUMENT,id_encounter:parent.id,dtm_date:GIVEN.documentationDate,dtm_finish_date:GIVEN.documentationDate,str_doc_type:'ATTACHMENT',str_description:GIVEN.supportingFile,str_note:GIVEN.supportingNote,str_author:SESSION_USER,str_link:GIVEN.supportingFile,num_attachments:'1',str_source:'LOCAL',cih_source_page:C.page,cih_source_version:C.version,cih_same_mar_event:mar.id}
 const scope=reportScope(chart,'documents')
 cihReportMove.set(s=>{const f=s.folders[scope]??emptyReportFolder();return{...s,folders:{...s.folders,[scope]:{...f,records:{...f.records,[DOCUMENT]:record}}}}})
 replaceDocumentAttachment(chart,record,GIVEN.supportingFile,false,'documents')
 cihFileScan({file:GIVEN.supportingFile,chart,type:'Document',documentType:'ATTACHMENT',note:GIVEN.supportingNote,distribute:''})
 return true
}
export function currentImmHistorySavedDocument(chart:string){
 const parent=currentImmHistoryEncounter(chart),mar=currentImmHistoryMar(chart),r=cihReportMove.get().folders[reportScope(chart,'documents')]?.records[DOCUMENT]
 const log=parent?currentImmHistoryDocument.get().attachmentRows['encounter:'+parent.id]??[]:[]
 const scans=cihDocuments.get().records.filter(r=>r.chart===chart&&r.file===GIVEN.supportingFile)
 return parent&&mar&&r?.id_chart===chart&&r.id_encounter===parent.id&&r.cih_same_mar_event===mar.id&&r.cih_source_page===C.page&&r.cih_source_version===C.version&&r.str_note===GIVEN.supportingNote&&r.str_author===SESSION_USER&&r.dtm_date===GIVEN.documentationDate&&r.str_link===GIVEN.supportingFile&&documentAttachmentBinding(chart,r).file===GIVEN.supportingFile&&scans.length===1&&scans[0]?.note===GIVEN.supportingNote&&cihDocuments.get().files.filter(f=>f.name===GIVEN.supportingFile&&f.attached).length===1&&log.length===1&&log[0]?.file===GIVEN.supportingFile&&log[0]?.note===GIVEN.supportingNote&&(censusInitialEncounterSession(chart)?.attachments['encounter:'+parent.id]??0)===1?r:undefined
}
export function currentImmHistoryDocumentOutcomes(chart:string):ScreenReport{
 if(!isCurrentImmHistoryDocument(chart))return{}
 return {currentImmHistoricalNegativePanoramaGiven:true,currentImmHistoricalNewEncounterSaved:!!currentImmHistoryEncounter(chart),currentImmHistoricalSameEncounterMarSaved:!!currentImmHistoryMar(chart),currentImmHistoricalSameEncounterDocumentSaved:!!currentImmHistorySavedDocument(chart),currentImmHistoricalExternalDelivered:false,currentImmHistoricalPanoramaQueried:false,currentImmHistoricalClinicalAssessmentPerformed:false}
}
