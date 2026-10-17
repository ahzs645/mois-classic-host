import {useState} from 'react'
import {usePatient} from '../data/patient-context'
import {cihMultiReportRecord,cihMultiReportPriorAck,CIH_MULTI_ACK,CIH_MULTI_SOURCE_ID} from '../data/cih-multi-report-source'
import {cihReportMove} from '../data/cih-report-move'
import {MoisViewerWindow} from './MoisViewerWindow'
import {MoveReportPrintWindow} from './MoveReportPrintWindow'
import {WorkflowSummary,type WorkflowLine} from './RecordOptionWindows'
import {registerAreaWindow,type AreaWindowProps} from './areaWindowRegistry'
function Viewer({args,close}:AreaWindowProps){const patient=usePatient();const [printing,setPrinting]=useState(false);const file=String(args.file??'');const original=cihMultiReportRecord(patient.chart,'consults',CIH_MULTI_SOURCE_ID);const record={...original,cih_print_source_file:file,str_report:`Fictional supplied administrative attachment: ${file}. No clinical findings or signature.`};return <><MoisViewerWindow form="Fictional supplied administrative PDF attachment" fileName={file} embedded={false} onClose={close} onPrint={()=>setPrinting(true)}/>{printing&&<MoveReportPrintWindow node="consults" record={record} onClose={()=>setPrinting(false)}/>}</>}
function History({args,close}:AreaWindowProps){cihReportMove.use();const patient=usePatient();const node=String(args.node??''),record=cihMultiReportRecord(patient.chart,node,String(args.recordId??''));const lines:WorkflowLine[]=cihMultiReportPriorAck(record)?[{id:'cih-multi-ack',section:'acks',date:'2026.09.17',description:'TRAINING REVIEWER',status:'ACKNOWLEDGED',detail:CIH_MULTI_ACK}]:[];return <WorkflowSummary id="cih-multi-report-workflow" patient={patient} record={record?.str_note??record?.str_description??''} lines={lines} showEmpty report={items=>({dialog:'cih-multi-report-workflow',cihMultiReportPriorAckViewed:patient.chart==='900145'&&items.length===1})} onClose={close}/>}
registerAreaWindow('cih-multi-report-viewer',Viewer)
registerAreaWindow('cih-multi-report-workflow',History)
