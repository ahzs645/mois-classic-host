import {documentAttachmentBinding} from './cih-document-attachments'
export const CIH_MEASURE_ANNOTATION='Fictional administrative annotation: supplied paper score transcribed; no clinical interpretation added.'
export function cihMeasuresSourceSnapshot(chart:string,rows:Record<string,string>[]){
 const own=rows.filter(row=>!row.chart||row.chart===chart),abi=own.filter(row=>row.code==='39984'),asq=own.find(row=>row.code==='74847'&&row.value==='10')
 const left=abi.find(row=>row.collectorNote?.toLowerCase()==='left leg'&&row.value==='1.0'),right=abi.find(row=>row.collectorNote?.toLowerCase()==='right leg'&&row.value==='1.1')
 return {cihAbiPairedSaved:chart==='900138'&&!!left?.id&&!!right?.id&&left.id!==right.id,cihAbiCollectorNotesSaved:chart==='900138'&&abi.some(row=>row.collectorNote?.toLowerCase()==='left leg')&&abi.some(row=>row.collectorNote?.toLowerCase()==='right leg'),cihAsqScoreSaved:chart==='900138'&&!!asq?.id,cihAsqPaperAttached:chart==='900138'&&!!asq?.id&&documentAttachmentBinding(chart,{id_measure:asq.id},undefined,'measures').file==='ASQ-PAPER-TRAINING.pdf',cihMeasureAnnotationSaved:chart==='900138'&&own.some(row=>row.comments===CIH_MEASURE_ANNOTATION)}
}
