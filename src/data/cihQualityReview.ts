import { createStore } from './sessionStore'
import { cihReportMove, emptyReportFolder, reportScope } from './cih-report-move'
import { localMeasureRecord, saveLocalMeasureRecord } from './cih-moved-measures'

/** Source222200535 local validation case. Incoming record content stays in
 * the private chart store; only counts/statuses enter the tutorial snapshot. */
export const CIH_QUALITY_DOCUMENT = 'cih-quality-document-1'
export const CIH_QUALITY_MEASURE = 'cih-quality-measure-1'
export const CIH_QUALITY_TEST = 'TRAINING LAB TEST'
export const CIH_QUALITY_NOTE = 'TRAINING QUALITY REVIEW DOCUMENT'
export const CIH_QUALITY_AUTHOR = 'TRAINING CLINICIAN'
export const CIH_QUALITY_REPORT = 'Fictional received report\nDocument date: 2026.09.18\nDocument type: PAPER FORM\nDocument description: TRAINING QUALITY REVIEW DOCUMENT\nAuthor: TRAINING CLINICIAN\nNo attachment. All facts are supplied by this fictional report.'
export const CIH_QUALITY_MEASURE_REPORT = 'Fictional received lab report\nCollected date: 2026.09.18\nTest Name: TRAINING LAB TEST\nOrdered By: TRAINING CLINICIAN\nSupplied value: TRAINING RESULT\nCode TRAIN-QUALITY-1 is explicitly fictional. No result interpretation or external feed is performed.'
export const cihQualityReview = createStore({ enabled:false, chart:'', kind:'document' as 'document'|'measure', from:'2026.09.18', to:'2026.09.18', errors:1, warnings:1, refreshes:0 })
export function seedCihQualityReview(chart:string,kind:'document'|'measure'='document') {
  cihQualityReview.set({ enabled:true, chart, kind, from:'2026.09.18', to:'2026.09.18', errors:1, warnings:1, refreshes:0 })
  if(kind==='measure') { saveLocalMeasureRecord(chart,{id_measure:CIH_QUALITY_MEASURE,id_chart:chart,dtm_collect_date:'2026.09.18',str_code:'TRAIN-QUALITY-1',str_description:'',str_order_by:'',str_value:'TRAINING RESULT',str_report:CIH_QUALITY_MEASURE_REPORT,num_attachments:'0'}); return }
  const scope=reportScope(chart,'documents')
  cihReportMove.set(previous=>({...previous,folders:{...previous.folders,[scope]:{...emptyReportFolder(),records:{[CIH_QUALITY_DOCUMENT]:{id_document:CIH_QUALITY_DOCUMENT,id_chart:chart,dtm_date:'2026.09.18',str_doc_type:'PAPER FORM',str_note:'',str_author:'',str_report:CIH_QUALITY_REPORT,str_source:'TRAINING RECEIVED',num_attachments:'0'}}}}}))
}
export function refreshCihQualityReview() {
  const state=cihQualityReview.get()
  if(!state.enabled)return
  const record=state.kind==='measure'?localMeasureRecord(state.chart,CIH_QUALITY_MEASURE):cihReportMove.get().folders[reportScope(state.chart,'documents')]?.records[CIH_QUALITY_DOCUMENT]
  const included=state.from<='2026.09.18'&&state.to>='2026.09.18'
  cihQualityReview.set(previous=>({...previous,errors:included&&!(state.kind==='measure'?record?.str_description:record?.str_note)?.trim()?1:0,warnings:included&&!(state.kind==='measure'?record?.str_order_by:record?.str_author)?.trim()?1:0,refreshes:previous.refreshes+1}))
}
export function cihQualityRecordResolved(){
 const fixed=cihQualityFixedFields();return fixed.errorFixed&&fixed.warningFixed
}
export function cihQualityFixedFields(){
 const state=cihQualityReview.get(),record=state.kind==='measure'?localMeasureRecord(state.chart,CIH_QUALITY_MEASURE):cihReportMove.get().folders[reportScope(state.chart,'documents')]?.records[CIH_QUALITY_DOCUMENT]
 return {errorFixed:state.kind==='measure'?record?.str_description===CIH_QUALITY_TEST:record?.str_note===CIH_QUALITY_NOTE,warningFixed:state.kind==='measure'?record?.str_order_by===CIH_QUALITY_AUTHOR:record?.str_author===CIH_QUALITY_AUTHOR}
}
