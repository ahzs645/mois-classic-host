import {useEffect} from 'react'
import {usePatient} from '../data/patient-context'
import {useChartAttachment} from '../data/charts/attachments'
import {useWorkspaceStore} from '../data/workspaceStore'
import {useWorkspaceExtras} from '../data/workspaceExtras'
import {cihReportMove} from '../data/cih-report-move'
import {useCihOrderSession} from '../data/cih-order-records'
import {harbourFax,harbourFaxSnapshot,markHarbourFaxRead} from '../data/cih-harbour-fax-source'
import {HARBOUR_FAX_RX,HARBOUR_FAX_CASES} from '../data/cih-harbour-fax-contract'
import {useMedSession,useMedRows} from './medication-model'
import {useScreenReport} from '../host/screen-state'
import {AttachmentListWindow} from './AttachmentListWindow'
import {MoisViewerWindow} from './MoisViewerWindow'
import {registerAreaWindow,useOpenWindow,type AreaWindowProps} from './areaWindowRegistry'
export function CihHarbourFaxReporter(){harbourFax.use();cihReportMove.use();useWorkspaceStore();useWorkspaceExtras();useCihOrderSession();useMedSession();useScreenReport(harbourFaxSnapshot());return null}
function HarbourFaxPaper({args,close}:AreaWindowProps){const chart=usePatient().chart,file=typeof args.file==='string'?args.file:'',paper=useChartAttachment(chart,file);useEffect(()=>{if(paper.status==='ready'&&paper.attachment.kind==='pdf')markHarbourFaxRead(chart,file,paper.attachment.url)},[chart,file,paper.status]);return <MoisViewerWindow form="Provided neutral documentary copy — clinical payload unprovided; not for dispensing" embedded={false} fileName={file} onClose={close}/>}
function HarbourFaxRxAttachments({close}:AreaWindowProps){const open=useOpenWindow(),rows=useMedRows('rx'),record=rows.find(m=>m.id===HARBOUR_FAX_RX),source=harbourFax.use(),file=record?.record?.str_link;if(!record||!file||file!==HARBOUR_FAX_CASES[source.kind].file)return null;return <AttachmentListWindow target={'rx:'+record.id} exported={0} boundFile={{file,note:'Provided neutral documentary copy; no medical content or real transmission.'}} onAddAttachment={()=>{}} onClose={close} onOpenFile={selected=>{if(selected!==file)return false;close();open('cih-harbour-fax-paper',{file});return true}}/>}
registerAreaWindow('cih-harbour-fax-paper',HarbourFaxPaper)
registerAreaWindow('cih-harbour-fax-rx-attachments',HarbourFaxRxAttachments)
