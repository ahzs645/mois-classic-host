import {createStore} from './sessionStore'
import {seedCensusEncounter,censusInitialEncounterSession,recordCensusEncounterSession} from './cih-census-encounters'
import {cihEncounterMetadata,saveCihEncounterMetadata} from './cihEncounterMetadata'
import {cihRows} from '../screens/cih-demographics-session'
import {cihOrders} from './cih-order-records'
import {patientEdits} from './patient-edits'
import {cihDocuments} from './cih-document-session'
import {censusScanPaperFiles} from './cih-census-scanning'
import {trainingTextPdf} from './cih-patient-prescription-report'
import type {ChartAttachment} from './charts/types'
import type {EncounterSession} from '../host/encounterArea'
import type {ScreenReport} from '../host/screen-state'
import * as C from './cih-downtime563-recovery-contract'
export type Recovery563Log={file:string;note:string;docType:string}
export const recovery563=createStore(()=>({enabled:false,parents:'',initials:{}as Record<string,EncounterSession>,logs:{}as Record<string,Recovery563Log[]>,previousOpen:false,closedAfterSave:false,reopened:false,requested:null as {chart:string;target:string;file:string}|null,viewed:false}))
export const isRecovery563=(chart:string)=>recovery563.get().enabled&&(chart===C.REC563_CHART||chart===C.REC563_PEER)
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const files=[{chart:C.REC563_CHART,file:C.REC563_FILE,enc:C.REC563_ENC},{chart:C.REC563_PEER,file:C.REC563_PEER_FILE,enc:C.REC563_ENC}]
const pdfFor=(chart:string)=>trainingTextPdf(['FICTIONAL DOWNTIME ADMINISTRATIVE SUPPORTING PAPER','Source56362675 v23 / local documentary exercise','Supplied fictional chart: '+chart,'Supplied existing Encounter: '+C.REC563_ENC,'Supplied record date: '+C.REC563_DATE,'This neutral training page demonstrates a real local PDF attachment.','No patient observations, measures, medication orders, billing codes,','clinical assessment, signature or delivered care are supplied.','Retain the same provided Encounter and the unchanged original note.'].join('\n'))
export const recovery563PaperFiles:Record<string,ChartAttachment>=Object.fromEntries(files.map(row=>[row.file,{kind:'pdf' as const,url:'data:application/pdf;base64,'+btoa(pdfFor(row.chart))}]))
export const recovery563PaperFilesFor=(chart:string):Record<string,ChartAttachment>=>Object.fromEntries(files.filter(row=>row.chart===chart).map(row=>[row.file,recovery563PaperFiles[row.file]!]))
const fileValid=()=>recovery563PaperFiles[C.REC563_FILE]?.kind==='pdf'&&recovery563PaperFiles[C.REC563_FILE]?.url==='data:application/pdf;base64,'+btoa(pdfFor(C.REC563_CHART))&&censusScanPaperFiles[C.REC563_FILE]?.url===recovery563PaperFiles[C.REC563_FILE]?.url
const charts=[C.REC563_CHART,C.REC563_PEER]
const recordParents=()=>JSON.stringify(charts.map(chart=>({chart,demographics:patientEdits(chart),connections:cihRows(chart,'connection',[],true),episodes:cihRows(chart,'chart_service',[],true),events:cihRows(chart,'service_event',[],true),orders:cihOrders(null,chart)})))
export function enableRecovery563(){
 const initials:Record<string,EncounterSession>={}
 for(const chart of charts){
  seedCensusEncounter(chart,'source','PROVIDED DOWNTIME DOCUMENT FILING')
  const original=censusInitialEncounterSession(chart)!
  const session:EncounterSession={...original,saved:[{...original.saved[0]!,date:C.REC563_DATE,provider:'TECHNICAL SUPPORT',code:'',mode:'',reason:'PROVIDED DOWNTIME DOCUMENT FILING'},{...original.saved[0]!,id:C.REC563_OTHER_ENC,date:C.REC563_DATE,hr:'10',reason:'UNRELATED PROVIDED ADMINISTRATIVE RECORD'}],notes:{[C.REC563_ENC]:[{key:'recovery563-original-'+chart,author:'PROVIDED ORIGINAL AUTHOR',text:C.REC563_ORIGINAL,complete:false,createdBy:'PROVIDED ORIGINAL AUTHOR',created:C.REC563_DATE+' 09:00'}],[C.REC563_OTHER_ENC]:[{key:'recovery563-other-'+chart,author:'PROVIDED ORIGINAL AUTHOR',text:C.REC563_OTHER_ORIGINAL,complete:false,createdBy:'PROVIDED ORIGINAL AUTHOR',created:C.REC563_DATE+' 10:00'}]}}
  recordCensusEncounterSession(chart,session);initials[chart]=structuredClone(session)
  for(const id of[C.REC563_ENC,C.REC563_OTHER_ENC])saveCihEncounterMetadata(chart,id,{dtm_seen:'',num_seen_hr:'',num_seen_min:'',dtm_discharge:'',num_discharge_hr:'',num_discharge_min:'',num_duration_of_care:'',str_appt_note:session.saved.find(row=>row.id===id)!.reason})
 }
 for(const row of files)censusScanPaperFiles[row.file]=recovery563PaperFiles[row.file]!
 cihDocuments.set(state=>({...state,files:[...files.map(row=>({name:row.file,folder:'OneDrive'as const,pages:1,modified:'2019.10.17 09:00',owner:'TRAINING',rotation:0,attached:false})),...state.files.filter(row=>!files.some(p=>p.file===row.name))]}))
 recovery563.set({enabled:true,parents:recordParents(),initials,logs:{},previousOpen:false,closedAfterSave:false,reopened:false,requested:null,viewed:false})
}
export function recovery563ClinicalFactsBlank(){return charts.every(chart=>[C.REC563_ENC,C.REC563_OTHER_ENC].every(id=>{const r=cihEncounterMetadata(chart,id)??{};return Object.entries(r).every(([key,value])=>!(/^(dtm_seen|dtm_discharge|num_seen_|num_discharge_|num_duration_of_care|str_diag_code_|str_fee_code_)/.test(key))||!value)}))}
export function recovery563OriginalsRetained(){
 const s=recovery563.get();if(!s.enabled||s.parents!==recordParents()||!recovery563ClinicalFactsBlank())return false
 return charts.every(chart=>{const actual=censusInitialEncounterSession(chart),original=s.initials[chart];if(!actual||!original||!same(actual.saved,original.saved))return false
  const originalNotes=original.notes[C.REC563_ENC]??[],notes=actual.notes[C.REC563_ENC]??[]
  if(!originalNotes.every(note=>notes.some(value=>same(value,note))))return false
  if(!same(actual.notes[C.REC563_OTHER_ENC],original.notes[C.REC563_OTHER_ENC]))return false
  if(chart===C.REC563_PEER&&!same(actual.notes,original.notes))return false
  if(Object.keys(actual.notes).some(id=>!original.notes[id]))return false
  const additions=notes.filter(note=>!originalNotes.some(value=>value.key===note.key))
  if(chart===C.REC563_CHART&&(additions.length>1||additions.some(note=>note.text!==C.REC563_NOTE||note.complete||!note.author||!note.created||!note.createdBy)))return false
  const fixed=(session:EncounterSession)=>({measureLinks:session.measureLinks,orderLinks:session.orderLinks,reviews:session.reviews,measureRows:session.measureRows,wcbForms:session.wcbForms})
  if(!same(fixed(actual),fixed(original)))return false
  return Object.entries(actual.attachments).every(([target,count])=>chart===C.REC563_CHART&&target==='encounter:'+C.REC563_ENC?count>=0&&count<=1:count===0)
 })
}
export function recovery563ReferenceSaved(){const initial=recovery563.get().initials[C.REC563_CHART],actual=censusInitialEncounterSession(C.REC563_CHART);if(!initial||!actual)return false;const originalKeys=(initial.notes[C.REC563_ENC]??[]).map(n=>n.key),additions=(actual.notes[C.REC563_ENC]??[]).filter(n=>!originalKeys.includes(n.key));return recovery563OriginalsRetained()&&additions.length===1&&additions[0]!.text===C.REC563_NOTE&&!additions[0]!.complete&&!!additions[0]!.author&&!!additions[0]!.created&&!!additions[0]!.createdBy}
export function projectRecovery563Attachments(chart:string,target:string|null,rows:Recovery563Log[]){if(!isRecovery563(chart)||!target)return;const key=chart+':'+target,actual=rows.map(row=>({file:row.file,note:row.note,docType:row.docType}));if(!same(recovery563.get().logs[key]??[],actual))recovery563.set(state=>({...state,logs:{...state.logs,[key]:actual}}))}
export function recovery563FileBound(){const state=recovery563.get(),key=C.REC563_CHART+':encounter:'+C.REC563_ENC,rows=state.logs[key]??[],session=censusInitialEncounterSession(C.REC563_CHART);return recovery563ReferenceSaved()&&fileValid()&&session?.attachments['encounter:'+C.REC563_ENC]===1&&rows.length===1&&rows[0]?.file===C.REC563_FILE&&rows[0]?.docType==='ATTACHMENT'&&Object.entries(state.logs).every(([target,log])=>target===key||!log.length)}
export function projectRecovery563Encounter(chart:string,session:EncounterSession){if(!isRecovery563(chart)||chart!==C.REC563_CHART)return;const state=recovery563.get(),open=session.open.includes(C.REC563_ENC),closedAfterSave=state.closedAfterSave||state.previousOpen&&!open&&recovery563FileBound(),reopened=state.reopened||!state.previousOpen&&open&&closedAfterSave&&recovery563FileBound();if(open!==state.previousOpen||closedAfterSave!==state.closedAfterSave||reopened!==state.reopened)recovery563.set(value=>({...value,previousOpen:open,closedAfterSave,reopened}))}
export function openRecovery563Paper(chart:string,target:string|null,file:string){if(chart!==C.REC563_CHART||!isRecovery563(chart)||target!=='encounter:'+C.REC563_ENC||file!==C.REC563_FILE||!recovery563FileBound()||!recovery563.get().reopened)return false;recovery563.set(state=>({...state,requested:{chart,target,file},viewed:false}));return true}
export function observeRecovery563Paper(chart:string,file:string,url:string){const state=recovery563.get();if(chart!==C.REC563_CHART||!state.requested||state.requested.chart!==chart||state.requested.file!==file||state.requested.target!=='encounter:'+C.REC563_ENC||url!==recovery563PaperFiles[C.REC563_FILE]?.url||!recovery563FileBound())return false;if(!state.viewed)recovery563.set(value=>({...value,viewed:true}));return true}
export function recovery563Outcomes(chart:string):ScreenReport{if(!isRecovery563(chart)||chart!==C.REC563_CHART)return{};const state=recovery563.get(),retained=recovery563OriginalsRetained(),bound=recovery563FileBound();return{rec563OriginalsRetained:retained,rec563ReferenceNoteSaved:recovery563ReferenceSaved(),rec563ActualFileBytes:fileValid(),rec563SameEncounterFileBound:bound,rec563SavedReopened:bound&&state.reopened,rec563ActualPaperOpened:bound&&state.viewed,rec563RecoveryReady:retained&&bound&&state.reopened&&state.viewed,rec563PhysicalScanPerformed:false,rec563ClinicalFactsCreated:!recovery563ClinicalFactsBlank()}}

/** Actual pending-owner reviews; no source answer is written by a check. */
export function recovery563DraftReviews(chart:string,encounter:string,text:string,complete:boolean|null):ScreenReport{if(!isRecovery563(chart)||chart!==C.REC563_CHART)return{};const sameOwner=encounter===C.REC563_ENC&&recovery563OriginalsRetained();return{rec563ReferenceDraftLiteral:sameOwner&&text===C.REC563_NOTE,rec563ReferenceDraftIncomplete:sameOwner&&text===C.REC563_NOTE&&complete!==true}}
/** The native pending checkbox paints null as false. Only the exact supplied
 * neutral source note saves that untouched display as false; explicit true,
 * every other chart/owner/text and all ordinary native defaults are retained. */
export function recovery563PendingComplete(chart:string,encounter:string,text:string,value:boolean|null){return value===null&&isRecovery563(chart)&&chart===C.REC563_CHART&&encounter===C.REC563_ENC&&text===C.REC563_NOTE?false:value??true}
