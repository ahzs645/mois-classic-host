import type {MoisRecord} from './charts'
import type {BasketRow} from './basket'
import {CURRENT_USER} from './tasks'
import {cihReportMove,emptyReportFolder,reportScope} from './cih-report-move'
import {documentAttachmentBinding} from './cih-document-attachments'
import {workspaceExtras} from './workspaceExtras'
import {workspaceStore,basketKey} from './workspaceStore'
export function measureReportRecord(chart:string,row:Record<string,string>):MoisRecord {
 return {id_measure:row.reservedId??row.id,id_chart:chart,str_description:row.test,str_source:'LOCAL',str_code:row.code,str_value:row.value,dtm_collect_date:row.collected?.replaceAll('.','/'),str_units:row.units,str_abnormal:row.flag,str_result_status:row.status,str_class:row.category,str_normal_lower:row.lower,str_normal_high:row.upper,id_encounter:row.encounter,str_order_by:row.by,str_facility:row.facility,str_filler_ref_no:row.facilityReference,str_report:row.report,str_comment:row.comments,str_collector_note:row.collectorNote,num_attachments:row.clip==='-'?'0':row.clip??'0'}
}
export function saveMovedMeasure(chart:string,row:Record<string,string>,patient:string,age:string) {
 const record=measureReportRecord(chart,row),binding=documentAttachmentBinding(chart,record,undefined,'measures')
 if(!binding.file||!Object.values(cihReportMove.get().printed).some(p=>p.file===binding.file))return
 record.str_move_patient=patient;record.str_move_age=age
 cihReportMove.set(state=>{const scope=reportScope(chart,'measures'),saved=state.folders[scope]??emptyReportFolder();return {...state,folders:{...state.folders,[scope]:{...saved,records:{...saved.records,[String(record.id_measure)]:record}}}}})
}
export function movedMeasureRows(folder:string):BasketRow[] {
 if(folder!=='ws-measures')return []
 return Object.entries(cihReportMove.get().folders).filter(([scope])=>scope.endsWith(':measures')).flatMap(([scope,folder])=>Object.values(folder.records).filter(record=>!!record.str_move_patient&&!folder.removed.includes(String(record.id_measure))).map(record=>{
  const chart=scope.slice(0,-':measures'.length),binding=documentAttachmentBinding(chart,record,undefined,'measures')
  return {ra:'0',t:'A',patient:record.str_move_patient??'TRAINING PATIENT',age:record.str_move_age??'',recordId:'moved-measure-'+record.id_measure,chart,test:record.str_description??record.str_test_name??'',by:record.str_order_by??'',collected:record.dtm_collect_date??'',date:record.dtm_collect_date??'',value:record.str_value??'',units:'',code:record.str_code??'',status:'F',ir:'',clip:binding.file?'1':'-',assignee:'',owners:CURRENT_USER.name,report:record.str_report??'',comments:record.str_comment??'',facility:record.str_facility??'',facilityRef:record.str_filler_ref_no??''} as BasketRow
 }))
}
export function movedMeasureRowKey(folder:string,row:BasketRow):string {
 return String(row.recordId??'').startsWith('moved-measure-')?folder+':'+row.recordId:basketKey(folder,String(row.patient))
}
export function movedMeasureSnapshot() {
 const rows=movedMeasureRows('ws-measures'),state=cihReportMove.get(),ws=workspaceStore.get(),history=workspaceExtras.get().history
 const copied=rows.some(row=>{const source=Object.values(state.printed).find(p=>p.file===documentAttachmentBinding(String(row.chart),{id_measure:String(row.recordId).replace('moved-measure-','')},undefined,'measures').file)?.source;return !!source&&row.test===source.str_note&&row.by===source.str_author&&String(row.collected).replaceAll('.','/')===source.dtm_date?.replaceAll('.','/')&&row.facility===source.str_facility&&row.facilityRef===source.str_filler_ref_no&&row.report===source.str_comment})
 const routed=rows.filter(row=>ws.reassigned.includes(movedMeasureRowKey('ws-measures',row)))
 return {reportMoveMeasureSaved:rows.length>0,reportMoveMeasureFieldsCopied:copied,reportMoveMeasureAttached:rows.some(row=>row.clip==='1'),reportMoveMeasureReassigned:routed.length>0,reportMoveMeasureReassignmentHistory:routed.some(row=>history.some(item=>item.key===movedMeasureRowKey('ws-measures',row)&&item.action==='REASSIGNED'&&item.to.length>0)),reportMoveMeasureQueueRemaining:rows.filter(row=>!ws.reassigned.includes(movedMeasureRowKey('ws-measures',row))).length}
}

export function localMeasureRecords(chart:string):MoisRecord[] {
 const folder=cihReportMove.get().folders[reportScope(chart,'measures')]
 return folder?Object.values(folder.records).filter(record=>!folder.removed.includes(String(record.id_measure))):[]
}
export function localMeasureRecord(chart:string,id:string):MoisRecord|undefined {
 return localMeasureRecords(chart).find(record=>record.id_measure===id)
}
export function saveLocalMeasureRecord(chart:string,record:MoisRecord) {
 if(!record.id_measure)return
 cihReportMove.set(state=>{const scope=reportScope(chart,'measures'),saved=state.folders[scope]??emptyReportFolder();return {...state,folders:{...state.folders,[scope]:{...saved,records:{...saved.records,[record.id_measure!]:{...record,id_chart:chart,str_source:record.str_source??'LOCAL-QUALITY'}}}}}})
}
export function localMeasureRows(chart:string,overrides:Record<string,MoisRecord>={}):Record<string,string>[] {
 return localMeasureRecords(chart).map(saved=>overrides[String(saved.id_measure)]??saved).map(record=>({id:record.id_measure??'',collected:record.dtm_collect_date?.replaceAll('/','.')??'',by:record.str_order_by??'',code:record.str_code??'',test:record.str_description??record.str_test_name??'',value:record.str_value??'',units:record.str_units??'',flag:record.str_abnormal??'-',status:record.str_result_status??'F',clip:documentAttachmentBinding(chart,record,undefined,'measures').file?'1':'-',marker:'-',report:record.str_report??'',facility:record.str_facility??'',facilityReference:record.str_filler_ref_no??'',comments:record.str_comment??'',collectorNote:record.str_collector_note??'',lower:record.str_normal_lower??'',upper:record.str_normal_high??'',category:record.str_class??'',encounter:record.id_encounter??''}))
}
export function changeLocalMeasureField(chart:string,id:string,key:string,value:string) {
 const record=localMeasureRecord(chart,id);if(!record)return
 const mapping:Record<string,string>={test:'str_description',by:'str_order_by',collected:'dtm_collect_date',facility:'str_facility',facilityReference:'str_filler_ref_no',report:'str_report',comments:'str_comment'}
 const field=mapping[key];if(field)saveLocalMeasureRecord(chart,{...record,[field]:value})
}

export function localMeasureFieldPatch(key:string,value:string):Partial<MoisRecord> {
 const mapping:Record<string,string>={test:'str_description',by:'str_order_by',collected:'dtm_collect_date',facility:'str_facility',facilityReference:'str_filler_ref_no',report:'str_report',comments:'str_comment'}
 return mapping[key]?{[mapping[key]]:value}:{}
}
