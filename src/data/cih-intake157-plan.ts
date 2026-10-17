import paper from './cih-intake157-plan-paper.json'
import type {MoisRecord} from './charts'
import type {ChartAttachment} from './charts/types'
import type {Patient} from './patients'
import {createStore} from './sessionStore'
import {cihDocuments,cihFileScan,cihUnfileScan} from './cih-document-session'
import {cihReportMove,emptyReportFolder,reportScope} from './cih-report-move'
import {documentAttachmentBinding,replaceDocumentAttachment,unlinkDocumentAttachment} from './cih-document-attachments'
export const INTAKE157_CHART='900227'
export const INTAKE157_FIXTURE='cih-intake157-plan-received'
export const INTAKE157_PAPER=paper
export const intake157Profile=createStore({enabled:false,chart:''})
export const intake157PaperFiles:Record<string,ChartAttachment>={[paper.filename]:{kind:'pdf',url:'data:application/pdf;base64,'+btoa(paper.bytes)}}
export const intake157Enabled=(chart:string)=>chart===INTAKE157_CHART&&intake157Profile.get().enabled&&intake157Profile.get().chart===chart
export function seedIntake157Plan(chart:string){intake157Profile.set({enabled:chart===INTAKE157_CHART,chart});if(chart!==INTAKE157_CHART)return;cihDocuments.set(s=>({...s,files:[{name:paper.filename,folder:'OneDrive',pages:1,owner:'TRAINING',rotation:0,attached:false},...s.files.filter(f=>f.name!==paper.filename)]}))}
export function intake157IdentityMatches(patient:Patient){return patient.chart===INTAKE157_CHART&&patient.first===paper.identity.first&&patient.last===paper.identity.last&&patient.middle===paper.identity.middle&&patient.dob===paper.identity.dob&&patient.gender===paper.identity.gender&&patient.insurance===paper.identity.insurance}
const id='intake157-provided-plan'
export function saveIntake157Plan(patient:Patient,chart:string,type:string,note:string,file:string,documentType:string,distribution:string){
 if(!intake157Enabled(patient.chart)||!intake157IdentityMatches(patient)||chart!==patient.chart||type!=='Document'||note!==paper.title||file!==paper.filename||documentType||distribution||intake157PaperFiles[file]?.url!=='data:application/pdf;base64,'+btoa(paper.bytes))return false
 const record:MoisRecord={id_document:id,id_chart:chart,str_type:'DOCUMENT',str_doc_type:'',str_note:note,str_description:note,str_link:file,dtm_date:'2026/10/13',num_attachments:'1',str_source:'LOCAL-PROVIDED',cih_source_page:'102204157',cih_provided_ccims:paper.identity.ccims,cih_provided_phn:paper.identity.insurance}
 cihReportMove.set(s=>{const key=reportScope(chart,'documents'),folder=s.folders[key]??emptyReportFolder();return {...s,folders:{...s.folders,[key]:{...folder,records:{...folder.records,[id]:record},removed:folder.removed.filter(x=>x!==id)}}}})
 replaceDocumentAttachment(chart,record,file,false);cihFileScan({file,chart,type,note,distribute:'',documentType:''});return true
}
export function undoIntake157Plan(chart:string,file:string){if(!intake157Enabled(chart)||file!==paper.filename)return false;const key=reportScope(chart,'documents'),folder=cihReportMove.get().folders[key],record=folder?.records[id];if(!record||documentAttachmentBinding(chart,record).file!==file)return false;unlinkDocumentAttachment(chart,record);cihReportMove.set(s=>({...s,folders:{...s.folders,[key]:{...s.folders[key]!,removed:[...new Set([...s.folders[key]!.removed,id])]}}}));cihUnfileScan(file);return true}
export function intake157PlanOutcomes(patient:Patient):Record<string,boolean|number>{if(!intake157Enabled(patient.chart))return{};const folder=cihReportMove.get().folders[reportScope(patient.chart,'documents')],record=folder?.records[id],bound=!!record&&!folder?.removed.includes(id)&&record.id_chart===patient.chart&&record.str_note===paper.title&&record.str_doc_type===''&&record.cih_provided_ccims===paper.identity.ccims&&record.cih_provided_phn===paper.identity.insurance&&documentAttachmentBinding(patient.chart,record).file===paper.filename&&intake157PaperFiles[paper.filename]?.url==='data:application/pdf;base64,'+btoa(paper.bytes),scan=cihDocuments.get().records.some(r=>r.chart===patient.chart&&r.file===paper.filename&&r.type==='Document'&&r.note===paper.title&&!r.documentType&&!r.distribute);return {cihIntake157IdentityMatched:intake157IdentityMatches(patient),cihIntake157PlanFiled:intake157IdentityMatches(patient)&&bound&&scan,cihIntake157PlanSubtypeUnprovided:!!record&&!record.str_doc_type,cihIntake157PlanUnfiled:!!record&&!!folder?.removed.includes(id)&&!documentAttachmentBinding(patient.chart,record).file,cihIntake157StagingRetained:cihDocuments.get().files.some(f=>f.name===paper.filename&&!f.attached),cihIntake157ExternalTransferConfirmed:false,cihIntake157AllergyDestinationKnown:false}}
