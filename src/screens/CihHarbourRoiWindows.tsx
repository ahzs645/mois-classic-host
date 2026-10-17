import {useEffect} from 'react'
import {usePatient,usePatientRoster} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {useCarePlanRecords} from '../data/carePlanRecords'
import {useSignatureHistory} from '../data/chart-basics-state'
import {useInvoices,useUnsentClaims} from '../data/billingStore'
import {cihReportMove} from '../data/cih-report-move'
import {harbourRoi,isHarbourRoi,captureHarbourRoiBaseline,harbourRoiSnapshot,markHarbourRoiRead,prepareHarbourRoiPrint,HARBOUR_ROI_SIGNATURE_KEY} from '../data/cih-harbour-roi-source'
import {HARBOUR_CHART} from '../data/cih-harbour-contract'
import {HARBOUR_ROI_FILE} from '../data/cih-harbour-roi-contract'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
export function CihHarbourRoiReporter(){const source=harbourRoi.use();cihReportMove.use();useCarePlanRecords(HARBOUR_CHART);useSignatureHistory(HARBOUR_ROI_SIGNATURE_KEY);const {state}=useInvoices(),roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>captureHarbourRoiBaseline(state,rows),[state,rows,source.enabled]);useScreenReport(harbourRoiSnapshot(state,rows));return null}
function HarbourRoiPaper({args,close}:AreaWindowProps){const chart=usePatient().chart,file=typeof args.file==='string'?args.file:HARBOUR_ROI_FILE,paper=useChartAttachment(chart,file),open=useOpenWindow(),{state}=useInvoices(),roster=usePatientRoster(),{rows}=useUnsentClaims(roster);useEffect(()=>{if(paper.status==='ready'&&paper.attachment.kind==='pdf')markHarbourRoiRead(chart,file,paper.attachment.url)},[chart,file,paper.status]);return <MoisViewerWindow form={file===HARBOUR_ROI_FILE?'Provided sensitive neutral Harbour record — local review only':'Provided fictional signed-consent facts — not an official legal form'} embedded={false} fileName={file} onClose={close} onPrint={file===HARBOUR_ROI_FILE&&isHarbourRoi(chart)?()=>{const page=prepareHarbourRoiPrint(chart,file,state,rows);if(page){close();open('print-preview',{title:'Harbour local release-ready print — NOT DELIVERED',bare:true,pages:[page]})}}:undefined}/>}
registerAreaWindow('cih-harbour-roi-paper',HarbourRoiPaper)

function HarbourRoiAttachments({close}:AreaWindowProps){const open=useOpenWindow();return <AttachmentListWindow target={HARBOUR_ROI_SIGNATURE_KEY} exported={0} boundFile={{file:HARBOUR_ROI_FILE,note:'Provided sensitive neutral record; no clinical findings.'}} onAddAttachment={()=>{}} onClose={close} onOpenFile={file=>{if(file!==HARBOUR_ROI_FILE)return false;close();open('cih-harbour-roi-paper',{file});return true}}/>}
registerAreaWindow('cih-harbour-roi-attachments',HarbourRoiAttachments)
