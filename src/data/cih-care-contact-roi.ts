import {createStore} from './sessionStore'
import {carePlanRecords} from './carePlanRecords'
import type {ChartAttachment} from './charts/types'
import {cihDocuments} from './cih-document-session'
import {CARE_CONTACT_PAPER_FILE,CARE_CONTACT_PAPER_SCOPE,CARE_CONTACT_CANONICAL_PDF} from './cih-care-contact-paper-contract'
export const CARE_CONTACT_ROI_CHART='900224'
export const CARE_CONTACT_ROI_FIXTURE='cih-care-contact-roi-source'
export const careContactRoiPaperFiles:Record<string,ChartAttachment>={[CARE_CONTACT_PAPER_FILE]:{kind:'pdf',url:'data:application/pdf;base64,'+btoa(CARE_CONTACT_CANONICAL_PDF)}}
export const careContactRoiBindings=createStore<Record<string,string[]>>({})
export function seedCareContactRoi(){cihDocuments.set(s=>({...s,files:[...s.files.filter(f=>f.name!==CARE_CONTACT_PAPER_FILE),{name:CARE_CONTACT_PAPER_FILE,folder:'OneDrive',pages:1,owner:'TRAINING',rotation:0,attached:false}]}))}
export function projectCareContactRoiAttachments(chart:string,target:string|null,rows:readonly {file:string}[]){if(chart!==CARE_CONTACT_ROI_CHART||!target?.startsWith('preference:'))return;const files=rows.filter(row=>row.file===CARE_CONTACT_PAPER_FILE).map(row=>row.file);if(JSON.stringify(careContactRoiBindings.get()[target]??[])!==JSON.stringify(files))careContactRoiBindings.set(s=>({...s,[target]:files}))}
export function careContactRoiSnapshot(chart:string):Record<string,boolean|number|string>{if(chart!==CARE_CONTACT_ROI_CHART)return {};const record=carePlanRecords(chart).preferences.find(p=>p.type.toUpperCase()==='DISCLOSURE'&&p.subject==='OTHER'&&p.identifiedBy==='Code'&&p.code==='03003'&&p.instruction==='ALLOW'&&p.instructionDetail===CARE_CONTACT_PAPER_SCOPE&&p.reason==='OTHER'&&p.start==='2026.10.13'&&p.end==='2027.10.13'&&p.showOnDemo&&!p.sensitive&&p.form==='PAPER'&&p.by==='CLIENT');return {cihCareContactRoiMetadataSaved:!!record,cihCareContactRoiPaperSaved:!!record&&careContactRoiBindings.get()['preference:'+record.id]?.includes(CARE_CONTACT_PAPER_FILE)===true&&careContactRoiPaperFiles[CARE_CONTACT_PAPER_FILE]?.url==='data:application/pdf;base64,'+btoa(CARE_CONTACT_CANONICAL_PDF),cihCareContactRoiExternalDelivered:false}}
