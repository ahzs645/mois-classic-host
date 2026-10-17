import {createStore} from './sessionStore'
import {cihArchivedLabs} from './cih-archived-labs'
import {ARCHIVED_LAB_BATCH,ARCHIVED_LAB_DATE,ARCHIVED_LAB_REPORT,archivedLabGivenPatient} from './cih-archived-labs-contract'
import {trainingTextPdf} from './cih-patient-prescription-report'
import {workspaceStore} from './workspaceStore'
import {CURRENT_USER} from './tasks'

/** Exact2021 source84882890 filters/columns. Alias columns are source fields;
 * unprovided alias values are not copied from the private source patient. */
export type ArchivedLabListFilters={from:string;to:string;status:string;batch:string;patient:string;chart:string}
export type ArchivedLabListRow={id:string;patient:string;sex:string;dob:string;provider:string;alias01:string;alias01Value:string;alias02:string;alias02Value:string;status:string;msgs:string;chart:string}
type LocalOutput={kind:'list'|'all';pdf:string;recordIds:string[];filters:ArchivedLabListFilters}
const initialFilters=():ArchivedLabListFilters=>({from:ARCHIVED_LAB_DATE,to:ARCHIVED_LAB_DATE,status:'ALL',batch:'',patient:'',chart:''})
export const ARCHIVED_LAB_SOURCE_LINK='Lab Message - record id: archived-lab-packet'
export const ARCHIVED_LAB_TASK='REVIEW PROVIDED TRAINING LAB RECEIPT'
export const ARCHIVED_LAB_MESSAGE='Provided unmatched lab packet awaiting manual matching'
export const ARCHIVED_LAB_HANDOFF='Review the supplied fictional batch TRAINING-LAB-BATCH-20260918. Manual identity matching has not yet been performed. No clinical interpretation, outside notification or external interface request is made.'
export function archivedLabHandoffArgs(){
 const s=cihArchivedLabs.get(),p=archivedLabGivenPatient(s.kind)
 return {chart:s.status==='PROCESSED'?s.target:'',patient:p.last+', '+p.first,linkedTo:ARCHIVED_LAB_SOURCE_LINK,recordId:'archived-lab-packet',detail:''}
}
export const cihArchivedLabList=createStore(()=>({draft:initialFilters(),applied:initialFilters(),refreshes:0,outputs:[]as LocalOutput[],preview:null as LocalOutput|null}))
export function setArchivedLabListField(key:keyof ArchivedLabListFilters,value:string){
 cihArchivedLabList.set(s=>({...s,draft:{...s.draft,[key]:value}}))
}
function date(value:string):string|undefined {
 if(!value.trim())return ''
 const normalized=value.trim().replaceAll('/','.').replaceAll('-','.')
 if(!/^\d{4}\.\d{2}\.\d{2}$/.test(normalized))return undefined
 const iso=normalized.replaceAll('.','-'),parsed=new Date(iso+'T00:00:00Z')
 return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===iso?normalized:undefined
}
export function archivedLabListRows(filters:ArchivedLabListFilters=cihArchivedLabList.get().applied):ArchivedLabListRow[]{
 const s=cihArchivedLabs.get();if(!s.enabled||s.phase!=='received')return []
 const from=date(filters.from),to=date(filters.to)
 if(from===undefined||to===undefined||from&&to&&from>to||from&&ARCHIVED_LAB_DATE<from||to&&ARCHIVED_LAB_DATE>to)return []
 if(filters.status!=='ALL'&&filters.status!==s.status||filters.batch&&filters.batch!==ARCHIVED_LAB_BATCH)return []
 const p=archivedLabGivenPatient(s.kind),name=p.last+', '+p.first,chart=s.status==='PROCESSED'?s.target:''
 if(filters.patient.trim()&&!name.toUpperCase().includes(filters.patient.trim().toUpperCase()))return []
 if(filters.chart.trim()&&filters.chart.trim()!==chart)return []
 return [{id:'archived-lab-packet',patient:name,sex:p.gender,dob:p.dob,provider:'TRAINING CLINICIAN',alias01:'UNKNOWN',alias01Value:'',alias02:'INTNHA',alias02Value:p.chart?'TRAINING-'+p.chart:'',status:s.status,msgs:'1',chart}]
}
export function refreshArchivedLabList(){
 cihArchivedLabList.set(s=>({...s,applied:{...s.draft},refreshes:s.refreshes+1}))
 return archivedLabListRows()
}
/** One known local packet, not an inferred bulk-message contract. Print List
 * serializes actual filtered rows; Print ALL Reports serializes its neutral
 * report. Neither sends to a printer or changes the incoming source record. */
export function printArchivedLabList(kind:'list'|'all'):boolean{
 const rows=archivedLabListRows();if(!rows.length)return false
 const text=kind==='all'?ARCHIVED_LAB_REPORT:['LAB RESULTS LIST',ARCHIVED_LAB_DATE,ARCHIVED_LAB_BATCH,'Patient Name | Sex | DOB | Provider | Alias 01 | Alias 01 | Alias 02 | Alias 02 | Status | Msgs | Chart No.',...rows.map(row=>[row.patient,row.sex,row.dob,row.provider,row.alias01,row.alias01Value,row.alias02,row.alias02Value,row.status,row.msgs,row.chart].join(' | '))].join('\n')
 const output:LocalOutput={kind,pdf:trainingTextPdf(text),recordIds:rows.map(row=>row.id),filters:{...cihArchivedLabList.get().applied}}
 cihArchivedLabList.set(s=>({...s,outputs:[...s.outputs,output],preview:output}));return true
}
export function archivedLabListSnapshot():Record<string,boolean|number|string>{
 const s=cihArchivedLabs.get();if(!s.enabled)return {}
 const state=cihArchivedLabList.get(),rows=archivedLabListRows(),given=archivedLabGivenPatient(s.kind)
 const actualOutput=(kind:'list'|'all')=>state.outputs.some(output=>output.kind===kind&&output.pdf.startsWith('%PDF-1.4')&&output.recordIds.length===1&&output.recordIds[0]==='archived-lab-packet')
 const ws=workspaceStore.get(),expectedChart=s.status==='PROCESSED'?s.target:''
 return {cihArchivedLabListRows:rows.length,cihArchivedLabListRefreshed:state.refreshes>0,
  cihArchivedLabExactFiltersApplied:state.applied.from===ARCHIVED_LAB_DATE&&state.applied.to===ARCHIVED_LAB_DATE&&state.applied.batch===ARCHIVED_LAB_BATCH&&state.applied.patient===given.last&&state.applied.chart===(s.status==='PROCESSED'?given.chart:''),
  cihArchivedLabListPrinted:actualOutput('list'),cihArchivedLabAllReportsPrinted:actualOutput('all'),
  cihArchivedLabSourceTaskSaved:ws.tasks.some(row=>!!row.cihKey&&row.linkedTo===ARCHIVED_LAB_SOURCE_LINK&&row.chart===expectedChart&&row.patient===given.last+', '+given.first&&row.createdBy===CURRENT_USER.name&&row.created===ARCHIVED_LAB_DATE&&row.user===CURRENT_USER.name&&!row.team&&row.p==='M'&&row.due===ARCHIVED_LAB_DATE&&row.task===ARCHIVED_LAB_TASK&&row.detail===ARCHIVED_LAB_HANDOFF),
  cihArchivedLabSourceMessageSaved:ws.messages.some(row=>!!row.cihKey&&row.recordId==='archived-lab-packet'&&row.linkedTo===ARCHIVED_LAB_SOURCE_LINK&&row.chart===expectedChart&&row.patient===given.last+', '+given.first&&row.from===CURRENT_USER.name&&row.sent===ARCHIVED_LAB_DATE&&row.sentTo===CURRENT_USER.name&&row.subject===ARCHIVED_LAB_MESSAGE&&row.detail===ARCHIVED_LAB_HANDOFF)}
}
